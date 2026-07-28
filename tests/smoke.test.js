const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { execFileSync } = require("node:child_process");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const read = relative => fs.readFileSync(path.join(root, relative), "utf8");
const json = relative => JSON.parse(read(relative));

function loadBookScripts(bookId) {
  const context = { window: { GNOSTYK_BOOK_MODULES: {} } };
  vm.createContext(context);
  for (const file of ["coptic-data.js", "data.js"]) {
    vm.runInContext(read(`books/${bookId}/${file}`), context, { filename: file });
  }
  return context.window.GNOSTYK_BOOK_MODULES[bookId];
}

test("all JavaScript files have valid syntax", () => {
  const files = [];
  const walk = directory => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const full = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        if (!entry.name.startsWith(".") && entry.name !== "node_modules") walk(full);
      } else if (entry.name.endsWith(".js")) files.push(full);
    }
  };
  walk(root);
  for (const file of files) {
    execFileSync(process.execPath, ["--check", file], { stdio: "pipe" });
  }
  assert.ok(files.length >= 10, "expected the application JavaScript files");
});

test("settings controller owns normalization, DOM application and event binding", () => {
  const controller = require("../settings-controller.js");
  const settings = {
    language: "auto",
    theme: "sepia",
    fontSize: "large",
    lineHeight: "wide",
    width: "narrow",
    textAlignment: "center",
    bookJustify: true,
    interlinearExperimental: false,
    interlinearLayout: "grammatical",
    interlinearShowLemma: true,
    interlinearShowType: false,
    dictionaryScope: "library"
  };
  const attributes = {};
  const alignmentButton = {
    dataset: { textAlign: "center" },
    classList: { toggle(name, active) { attributes[name] = active; } },
    setAttribute(name, value) { attributes[name] = value; }
  };
  const elements = {
    languageSetting: {},
    themeSetting: {},
    fontSizeSetting: {},
    lineHeightSetting: {},
    widthSetting: {},
    textAlignControls: { setAttribute(name, value) { attributes[`controls:${name}`] = value; } },
    textAlignButtons: [alignmentButton],
    interlinearLayoutSetting: {},
    interlinearLemmaSetting: {},
    interlinearTypeSetting: {},
    dictionaryScopeSetting: {}
  };
  const documentRef = {
    documentElement: { dataset: {}, style: {} },
    body: { dataset: {} }
  };

  controller.apply(settings, elements, { document: documentRef, language: "pl" });

  assert.equal(settings.textAlignment, "center");
  assert.equal(settings.bookJustify, false);
  assert.equal(documentRef.documentElement.dataset.theme, "sepia");
  assert.equal(documentRef.body.dataset.fontSize, "large");
  assert.equal(documentRef.body.dataset.textAlign, "center");
  assert.equal(documentRef.body.dataset.interlinearLayout, "grammatical");
  assert.equal(elements.interlinearLayoutSetting.disabled, true);
  assert.equal(elements.dictionaryScopeSetting.value, "library");
  assert.equal(attributes["is-active"], true);
  assert.equal(attributes["aria-pressed"], "true");
  assert.equal(attributes["aria-label"], "Wyśrodkuj");
});

test("settings controller is loaded before the application and included offline", () => {
  const html = read("index.html");
  const serviceWorker = read("sw.js");
  const release = read("tools/release.py");
  const app = read("app.js");

  assert.ok(html.indexOf("settings-controller.js") > html.indexOf("state-store.js"));
  assert.ok(html.indexOf("settings-controller.js") < html.indexOf("book-loader.js"));
  assert.match(serviceWorker, /\.\/settings-controller\.js/);
  assert.match(release, /"settings-controller\.js"/);
  assert.match(app, /window\.GNOSTYK_SETTINGS_CONTROLLER/);
  assert.match(app, /settingsController\.apply\(state\.settings, els/);
  assert.match(app, /settingsController\.bind\(\{/);
  assert.doesNotMatch(app, /const map = \{\s*languageSetting:/);
});

test("library controller owns catalogue panels and book opening", () => {
  const factory = require("../library-controller.js");
  const elements = {};
  const panelScrolls = [];
  const toggleState = {};
  for (const section of factory.sections) {
    const panelKey = factory.panelKeys[section];
    const toggleKey = factory.toggleKeys[section];
    elements[panelKey] = {
      hidden: false,
      scrollIntoView() { panelScrolls.push(section); }
    };
    elements[toggleKey] = {
      classList: {
        toggle(name, active) { toggleState[`${section}:${name}`] = active; }
      },
      setAttribute(name, value) { toggleState[`${section}:${name}`] = value; }
    };
  }
  const state = { view: "library", settingsOpen: false };
  const updates = [];
  const windowRef = {
    location: { href: "https://example.test/index.html" },
    history: { replaceState(_state, _title, url) { windowRef.location.href = url; } }
  };
  const stateStore = {
    current() { return { reader: { lastWork: "gospel-of-thomas", activeBook: "pistis-sophia" } }; },
    bookState(bookId) { return { page: bookId === "gospel-of-thomas" ? 17 : 48 }; },
    updateReader(bookId, value) { updates.push(["reader", bookId, value]); },
    updateInterface(value) { updates.push(["interface", value]); }
  };
  const navigation = {
    normalizeBookId(value) { return value; },
    libraryUrl(section) { return new URL(`https://example.test/index.html?view=library&section=${section}`); },
    readerUrl({ bookId, page }) { return new URL(`https://example.test/index.html?book=${bookId}&view=reader&page=${page}`); }
  };
  const openedPages = [];
  const controller = factory.create({
    elements,
    state,
    stateStore,
    navigation,
    activeBookId: "gospel-of-thomas",
    defaultStartPageForBook(bookId) { return bookId === "pistis-sophia" ? 48 : 1; },
    setAppView(view) { state.view = view; },
    closeReaderPanels() {},
    closeMobileSheet() {},
    goToPage(page, options) { openedPages.push([page, options]); },
    updateVisitCounter() {},
    requestFrame(callback) { callback(); },
    documentRef: { querySelector() { return null; } },
    windowRef
  });

  controller.setSection("books");
  assert.equal(elements.libraryBooksPanel.hidden, false);
  assert.equal(elements.libraryHomePanel.hidden, true);
  assert.equal(toggleState["books:is-active"], true);
  assert.equal(toggleState["books:aria-expanded"], "true");
  assert.equal(panelScrolls.at(-1), "books");

  controller.setSection("settings");
  assert.equal(state.settingsOpen, true);
  assert.equal(elements.settingsPanel.hidden, false);

  controller.continueLastWork();
  assert.equal(state.view, "reader");
  assert.deepEqual(openedPages.at(-1), [17, { scrollToText: true }]);
  assert.match(windowRef.location.href, /book=gospel-of-thomas/);
  assert.deepEqual(updates.at(-2), ["reader", "gospel-of-thomas", {
    page: "17",
    activeBook: "gospel-of-thomas",
    lastWork: "gospel-of-thomas"
  }]);
});

test("library controller is loaded before the application and included offline", () => {
  const html = read("index.html");
  const serviceWorker = read("sw.js");
  const release = read("tools/release.py");
  const app = read("app.js");

  assert.ok(html.indexOf("library-controller.js") > html.indexOf("settings-controller.js"));
  assert.ok(html.indexOf("library-controller.js") < html.indexOf("book-loader.js"));
  assert.match(serviceWorker, /\.\/library-controller\.js/);
  assert.match(release, /"library-controller\.js"/);
  assert.match(app, /window\.GNOSTYK_LIBRARY_CONTROLLER/);
  assert.match(app, /libraryControllerFactory\.create\(\{/);
  assert.match(app, /libraryController\.setSection\(section\)/);
  assert.doesNotMatch(app, /const isBooks = section === "books"/);
});

test("reader controller owns page resolution, navigation state and navigation events", () => {
  const factory = require("../reader-controller.js");
  const state = { page: 20, tab: "chapters", pistisChapter: 3 };
  const attributes = {};
  const handlers = {};
  const button = name => ({
    disabled: false,
    setAttribute(attribute, value) { attributes[`${name}:${attribute}`] = value; }
  });
  const elements = {
    pageInput: {},
    focusPageInput: {},
    prev: button("prev"),
    next: button("next"),
    focusPrev: button("focusPrev"),
    focusNext: button("focusNext"),
    mobilePrev: button("mobilePrev"),
    mobileNext: button("mobileNext"),
    continue: {},
    mobileCurrentPage: {}
  };
  const calls = [];
  const engineContext = { window: {} };
  vm.createContext(engineContext);
  vm.runInContext(read("reader-engine.js"), engineContext, { filename: "reader-engine.js" });
  const readerEngine = engineContext.window.GNOSTYK_READER_ENGINE;
  const controller = factory.create({
    elements,
    state,
    data: { pages: [{ page: 10 }, { page: 20 }, { page: 40 }] },
    readerEngine,
    activeBookId: "pistis-sophia",
    setAppView(view) { calls.push(["view", view]); },
    closeReaderPanels() { calls.push(["close"]); },
    isMobileLayout() { return false; },
    saveReadingState() { calls.push(["save", state.page]); },
    renderReader() { calls.push(["reader", state.page]); },
    renderLists() { calls.push(["lists", state.page]); },
    setTab(tab) { calls.push(["tab", tab]); },
    scrollToReaderText() { calls.push(["scroll"]); },
    requestFrame(callback) { callback(); },
    listen(element, eventName, handler) { handlers[`${Object.keys(elements).find(key => elements[key] === element)}:${eventName}`] = handler; },
    continuedPage() { return 40; }
  });

  assert.equal(controller.resolvePage(26), 20);
  assert.equal(controller.adjacentPage("next"), 40);
  controller.updateNavigationControls();
  assert.equal(elements.prev.disabled, false);
  assert.equal(elements.next.disabled, false);
  assert.equal(attributes["prev:aria-disabled"], "false");

  controller.goToPage(10, { scrollToText: true });
  assert.equal(state.page, 10);
  assert.equal(state.pistisChapter, null);
  assert.deepEqual(calls.slice(-5), [
    ["save", 10],
    ["reader", 10],
    ["lists", 10],
    ["tab", "addenda"],
    ["scroll"]
  ]);

  controller.bindNavigation();
  handlers["next:click"]();
  assert.equal(state.page, 20);
  handlers["continue:click"]();
  assert.equal(state.page, 40);
  assert.equal(Object.keys(handlers).length, 10);
});

test("reader controller is loaded before the application and included offline", () => {
  const html = read("index.html");
  const serviceWorker = read("sw.js");
  const release = read("tools/release.py");
  const app = read("app.js");

  assert.ok(html.indexOf("reader-controller.js") > html.indexOf("notes-controller.js"));
  assert.ok(html.indexOf("reader-controller.js") < html.indexOf("book-loader.js"));
  assert.match(serviceWorker, /\.\/reader-controller\.js/);
  assert.match(release, /"reader-controller\.js"/);
  assert.match(app, /window\.GNOSTYK_READER_CONTROLLER/);
  assert.match(app, /readerControllerFactory\.create\(\{/);
  assert.match(app, /readerController\.bindNavigation\(\)/);
  assert.match(app, /readerController\.updateNavigationControls\(\)/);
  assert.doesNotMatch(app, /listen\(els\.pageInput, "change"/);
  assert.doesNotMatch(app, /function adjacentReaderPage\(/);
});

test("articles controller owns book-specific article opening and startup routing", () => {
  const factory = require("../articles-controller.js");
  const state = { page: 48, tab: "chapters", sidebarMode: "chapters" };
  const calls = [];
  const anchors = [];
  const handlers = {};
  const windowRef = {
    location: { href: "https://example.test/index.html?book=gospel-of-philip" }
  };
  const controller = factory.create({
    state,
    navigation: {
      articleUrl(bookId, articleId) {
        return new URL(`https://example.test/index.html?book=${bookId}&article=${articleId}`);
      }
    },
    activeBookId: "gospel-of-philip",
    setAppView(view) { calls.push(["view", view]); },
    closeReaderPanels() { calls.push(["panels"]); },
    closeMobileSheet() { calls.push(["mobile"]); },
    saveReadingState() { calls.push(["save"]); },
    renderReader() { calls.push(["reader"]); },
    renderLists() { calls.push(["lists"]); },
    setTab(tab) { calls.push(["tab", tab]); },
    requestFrame(callback) { callback(); },
    documentRef: {
      querySelector(selector) {
        return { scrollIntoView(options) { anchors.push([selector, options]); } };
      },
      addEventListener(name, handler) { handlers[name] = handler; }
    },
    windowRef
  });

  assert.equal(controller.open("philip-translation"), true);
  assert.equal(state.sidebarMode, "addenda");
  assert.equal(state.page, 1);
  assert.deepEqual(anchors.at(-1), [
    "#addenda-philip-translation",
    { behavior: "smooth", block: "start" }
  ]);

  assert.equal(controller.openStartup("thomas-translation"), false);
  assert.equal(controller.openStartup("philip-translation"), true);
  controller.open("thomas-translation");
  assert.match(windowRef.location.href, /book=gospel-of-thomas/);
  assert.match(windowRef.location.href, /article=thomas-translation/);

  controller.bind();
  let prevented = false;
  handlers.click({
    preventDefault() { prevented = true; },
    target: {
      closest() {
        return { dataset: { openArticle: "philip-translation" } };
      }
    }
  });
  assert.equal(prevented, true);
});

test("articles controller is loaded before the application and included offline", () => {
  const html = read("index.html");
  const serviceWorker = read("sw.js");
  const release = read("tools/release.py");
  const app = read("app.js");

  assert.ok(html.indexOf("articles-controller.js") > html.indexOf("reader-controller.js"));
  assert.ok(html.indexOf("articles-controller.js") < html.indexOf("book-loader.js"));
  assert.match(serviceWorker, /\.\/articles-controller\.js/);
  assert.match(release, /"articles-controller\.js"/);
  assert.match(app, /window\.GNOSTYK_ARTICLES_CONTROLLER/);
  assert.match(app, /articlesControllerFactory\.create\(\{/);
  assert.match(app, /articlesController\.bind\(\)/);
  assert.match(app, /articlesController\.openStartup\(startupRoute\.article\)/);
  assert.doesNotMatch(app, /function openPhilipTranslationArticle\(/);
  assert.doesNotMatch(app, /function navigateToThomasTranslationArticle\(/);
});

test("glossary controller owns normalized custom glosses and backup validation", () => {
  const factory = require("../glossary-controller.js");
  const state = { customGlosses: { "ⲡⲛⲉⲩⲙⲁ": "duch" } };
  const saved = [];
  let readerRenders = 0;
  const elements = {
    glossaryStatus: {},
    glossaryTokenInput: { value: "  ⲤⲰⲦⲎⲢ  " },
    glossaryGlossInput: { value: "  Zbawiciel  ", focus() {} },
    customGlossaryList: { innerHTML: "" }
  };
  const controller = factory.create({
    state,
    elements,
    stateStore: {
      saveCustomGlosses(glosses) { saved.push({ ...glosses }); }
    },
    libraryVersion: "1.7.97",
    translate: key => key === "customGlossCount" ? "{count} glosses" : key,
    cleanToken: token => String(token).trim(),
    escapeHtml: value => String(value),
    setText(element, value) { if (element) element.textContent = value; },
    setValue(element, value) { if (element) element.value = value; },
    renderReader() { readerRenders += 1; },
    windowRef: {},
    documentRef: {}
  });

  assert.equal(controller.saveFromForm(), true);
  assert.equal(state.customGlosses["ⲥⲱⲧⲏⲣ"], "Zbawiciel");
  assert.equal(readerRenders, 1);
  assert.deepEqual(saved.at(-1), state.customGlosses);

  controller.applyPayload({
    type: "gnostyk-interlinear-glossary",
    glosses: {
      "  ⲖⲞⲄⲞⲤ  ": "  Słowo  ",
      "": "ignored",
      "ⲕⲁⲕⲟⲥ": ""
    }
  });
  assert.deepEqual(state.customGlosses, { "ⲗⲟⲅⲟⲥ": "Słowo" });
  assert.equal(controller.payload().type, "gnostyk-interlinear-glossary");
  assert.throws(
    () => controller.applyPayload({ type: "gnostyk-interlinear-glossary", glosses: [] }),
    /Invalid glossary/
  );
});

test("glossary controller is loaded before the application and included offline", () => {
  const html = read("index.html");
  const serviceWorker = read("sw.js");
  const release = read("tools/release.py");
  const app = read("app.js");

  assert.ok(html.indexOf("glossary-controller.js") > html.indexOf("articles-controller.js"));
  assert.ok(html.indexOf("glossary-controller.js") < html.indexOf("book-loader.js"));
  assert.match(serviceWorker, /\.\/glossary-controller\.js/);
  assert.match(release, /"glossary-controller\.js"/);
  assert.match(app, /window\.GNOSTYK_GLOSSARY_CONTROLLER/);
  assert.match(app, /glossaryControllerFactory\.create\(\{/);
  assert.match(app, /glossaryController\.bind\(listen\)/);
  assert.doesNotMatch(app, /const GLOSSARY_BACKUP_FILE/);
  assert.doesNotMatch(app, /function applyGlossaryPayload/);
  assert.doesNotMatch(app, /function renderGlossaryPanel/);
});

test("notes controller owns book-scoped notes, bookmarks and backup validation", () => {
  const factory = require("../notes-controller.js");
  const state = {
    page: 3,
    notes: { 3: "Existing note" },
    marks: [1],
    settings: { theme: "dark" }
  };
  const saved = [];
  let readerRenders = 0;
  let listRenders = 0;
  const elements = {
    bookmark: { classList: { toggle() {} } },
    notes: {},
    marks: { innerHTML: "" },
    backupStatus: {},
    saveStatus: {}
  };
  const windowRef = {
    isSecureContext: false,
    indexedDB: null,
    clearTimeout() {},
    setTimeout() { return 1; }
  };
  const controller = factory.create({
    state,
    elements,
    stateStore: {
      saveBookmarks(bookId, marks) { saved.push(["marks", bookId, [...marks]]); },
      saveNotes(bookId, notes) { saved.push(["notes", bookId, { ...notes }]); }
    },
    activeBookId: "gospel-of-thomas",
    libraryVersion: "1.7.94",
    translate: key => key,
    setText(element, value) { if (element) element.textContent = value; },
    setValue(element, value) { if (element) element.value = value; },
    renderReader() { readerRenders += 1; },
    renderLists() { listRenders += 1; },
    renderMobileNavigation() {},
    markButtonHtml: page => `<button data-page="${page}">${page}</button>`,
    windowRef,
    documentRef: {}
  });

  controller.toggleBookmark();
  assert.deepEqual(state.marks, [1, 3]);
  assert.deepEqual(saved.at(-1), ["marks", "gospel-of-thomas", [1, 3]]);
  assert.equal(readerRenders, 1);

  controller.applyPayload({
    type: "gnostyk-notes-backup",
    notes: { 7: "Imported" },
    marks: [7, 7, "8", "invalid"]
  });
  assert.deepEqual(state.notes, { 7: "Imported" });
  assert.deepEqual(state.marks, [7, 8]);
  assert.equal(listRenders, 1);
  assert.equal(controller.payload().bookId, "gospel-of-thomas");
  assert.throws(() => controller.applyPayload({ type: "wrong" }), /Invalid backup/);
});

test("notes controller is loaded before the application and included offline", () => {
  const html = read("index.html");
  const serviceWorker = read("sw.js");
  const release = read("tools/release.py");
  const app = read("app.js");

  assert.ok(html.indexOf("notes-controller.js") > html.indexOf("library-controller.js"));
  assert.ok(html.indexOf("notes-controller.js") < html.indexOf("book-loader.js"));
  assert.match(serviceWorker, /\.\/notes-controller\.js/);
  assert.match(release, /"notes-controller\.js"/);
  assert.match(app, /window\.GNOSTYK_NOTES_CONTROLLER/);
  assert.match(app, /notesControllerFactory\.create\(\{/);
  assert.match(app, /notesController\.bind\(listen\)/);
  assert.doesNotMatch(app, /const NOTES_BACKUP_FILE/);
  assert.doesNotMatch(app, /function applyNotesBackup/);
});

test("Nag Hammadi codices stay sequential in the mobile DOM order", () => {
  const output = execFileSync(process.execPath, [path.join(root, "tools/check-codex-order.js")], {
    cwd: root,
    encoding: "utf8"
  });
  assert.match(output, /\[OK\] Strażnik kodeksów: kolejność I–XIII/);
  assert.equal(json("package.json").scripts["test:codex-order"], "node tools/check-codex-order.js");
  assert.match(read("tools/release.py"), /tools\/check-codex-order\.js/);
});

test("every application version source agrees with VERSION.json", () => {
  const version = json("VERSION.json").version;
  assert.equal(json("package.json").version, version);
  assert.equal(json("package-lock.json").version, version);
  assert.equal(json("package-lock.json").packages[""].version, version);
  assert.equal(json("library.json").version, version);
  assert.equal(json("library.json").library.version, version);
  assert.equal(json("books/index.json").version, version);
  assert.match(read("app.js"), new RegExp(`version:\\s*"${version.replaceAll(".", "\\.")}"`));
  assert.match(read("sw.js"), new RegExp(`CACHE_NAME.*v${version.replaceAll(".", "\\.")}`));
});

test("service-worker application shell contains only existing files", () => {
  const sw = read("sw.js");
  const block = sw.match(/const APP_SHELL = \[(.*?)\];/s);
  assert.ok(block, "APP_SHELL must exist");
  const items = [...block[1].matchAll(/"\.\/([^"?#]*)"/g)].map(match => match[1]);
  assert.ok(items.length >= 20, "APP_SHELL should contain the offline application files");
  for (const item of items.filter(Boolean)) {
    assert.ok(fs.existsSync(path.join(root, item)), `missing cached file: ${item}`);
  }
});

test("Thomas reading-room label uses scholarly abbreviations in both languages", () => {
  const index = read("index.html");
  assert.match(
    index,
    /id="thomasReadingRoomAbbreviation" data-i18n-en="Gos\. Thom\." data-i18n-pl="EwTm" title="Ewangelia Tomasza \/ Gospel of Thomas">EwTm<\/span>/,
  );
  const app = read("app.js");
  const localization = read("localization-controller.js");
  assert.match(localization, /setText\(thomasAbbreviation, english \? "Gos\. Thom\." : "EwTm"\)/);
  assert.doesNotMatch(localization, /setText\(thomasAbbreviation, english \? "Gospel of Thomas"/);
  assert.match(
    app,
    /const bookReturnLabel = isThomasBook\s+\? \(currentLanguage\(\) === "pl" \? "EwTm" : "Gos\. Thom\."\)/,
    "the visible return button in Thomas addenda must use abbreviations"
  );
  assert.doesNotMatch(
    app,
    /const bookReturnLabel = isThomasBook\s+\? \(currentLanguage\(\) === "pl" \? "Ewangelia Tomasza" : "Gospel of Thomas"\)/,
    "the Thomas addenda return button must not restore the full title"
  );
});

test("book registry and book metadata are complete and consistent", () => {
  const registry = json("books/index.json");
  assert.equal(registry.books.length, registry.availableBooks);
  assert.equal(registry.books.length, registry.preparedBooks);
  const ids = new Set();
  for (const metadataPath of registry.books) {
    const metadata = json(metadataPath);
    assert.ok(metadata.id && metadata.title && metadata.type, `${metadataPath}: basic metadata`);
    assert.ok(!ids.has(metadata.id), `duplicate book id: ${metadata.id}`);
    ids.add(metadata.id);
    for (const field of ["entry", "coptic"]) {
      if (metadata[field]) {
        const rootPath = path.join(root, metadata[field]);
        const bookPath = path.join(root, path.dirname(metadataPath), metadata[field]);
        assert.ok(fs.existsSync(rootPath) || fs.existsSync(bookPath), `${metadataPath}: missing ${field}`);
      }
    }
    if (metadata.themes) {
      assert.ok(fs.existsSync(path.join(root, path.dirname(metadataPath), metadata.themes)), `${metadataPath}: missing themes`);
    }
    const module = loadBookScripts(metadata.id);
    assert.ok(module, `${metadata.id}: module registration`);
    assert.equal(module.id, metadata.id);
    assert.ok(Array.isArray(module.data.pages) && module.data.pages.length > 0, `${metadata.id}: pages`);
    assert.ok(Array.isArray(module.data.chapters) && module.data.chapters.length > 0, `${metadata.id}: chapters`);
    assert.equal(module.data.pages.length, module.data.pageCount, `${metadata.id}: pageCount`);
  }
});

test("standalone book-data guard validates every registered module", () => {
  const output = execFileSync(process.execPath, [path.join(root, "tools/check-book-data.js")], {
    cwd: root,
    encoding: "utf8"
  });
  assert.match(output, /\[OK\] dane książek: 3 moduły/);
  assert.match(read("tools/release.py"), /tools\/check-book-data\.js/);
  assert.doesNotMatch(read("books/gospel-of-thomas/book.json"), /"notes"/);
});

test("standalone PWA guard validates the manifest and complete offline shell", () => {
  const output = execFileSync(process.execPath, [path.join(root, "tools/check-pwa.js")], {
    cwd: root,
    encoding: "utf8"
  });
  assert.match(output, /\[OK\] PWA: manifest, service worker/);
  assert.match(read("tools/release.py"), /tools\/check-pwa\.js/);
  assert.equal(json("package.json").scripts["test:pwa"], "node tools/check-pwa.js");
  for (const book of ["pistis-sophia", "gospel-of-thomas", "gospel-of-philip"]) {
    assert.ok(read("sw.js").includes(`./books/${book}/themes.json`), `${book}: themes missing from offline cache`);
  }
  assert.match(read("tools/check-pwa.js"), /loader ksiąg/);
  assert.match(read("tools/check-pwa.js"), /requiredOffline\.add\("app\.js"\)/);
});

test("performance guard enforces explicit startup asset budgets", () => {
  const output = execFileSync(process.execPath, [path.join(root, "tools/check-performance.js")], {
    cwd: root,
    encoding: "utf8"
  });
  assert.match(output, /\[OK\] Wydajność: \d+ zasobów startowych/);
  assert.match(output, /Najcięższy wariant księgi: pistis-sophia/);
  assert.match(output, /Start gospel-of-thomas:/);
  assert.match(output, /Start gospel-of-philip:/);
  const budgets = json("performance-budgets.json");
  for (const field of ["startupLocalRawBytes", "startupLocalGzipBytes", "largestStartupFileBytes", "appJavaScriptBytes", "stylesheetBytes"]) {
    assert.ok(Number.isInteger(budgets[field]) && budgets[field] > 0, `missing performance budget: ${field}`);
  }
  assert.match(read("tools/release.py"), /tools\/check-performance\.js/);
  assert.equal(json("package.json").scripts["test:performance"], "node tools/check-performance.js");
});

test("unused source assets are guarded and excluded from release packages", () => {
  const output = execFileSync(process.execPath, [path.join(root, "tools/check-release-assets.js")], {
    cwd: root,
    encoding: "utf8"
  });
  assert.match(output, /\[OK\] Zasoby wydania: 4 nieużywane pliki źródłowe poza ZIP/);
  const exclusions = json("release-exclusions.json").unusedSourceAssets;
  assert.equal(exclusions.length, 4);
  const release = read("tools/release.py");
  assert.match(release, /path\.relative_to\(ROOT\)\.as_posix\(\) not in excluded_files/);
  assert.match(release, /"excludedFiles": sorted\(excluded_files\)/);
  assert.equal(json("package.json").scripts["test:release-assets"], "node tools/check-release-assets.js");
});

test("final audit rebuilds and compares the release archive before publication", () => {
  const release = read("tools/release.py");
  assert.match(release, /def audit\(\) -> None:/);
  assert.match(release, /TemporaryDirectory\(prefix="gnostyk-release-audit-"\)/);
  assert.match(release, /first_digest != second_digest/);
  assert.match(release, /excluded_files & archived_names/);
  assert.match(release, /AUDYT KOŃCOWY: OK/);
  assert.match(read("RELEASE_WORKFLOW.md"), /python tools\/release\.py audit/);
});

test("release guard always runs the complete JavaScript test suite", () => {
  const release = read("tools/release.py");
  assert.match(release, /glob\("\*\.test\.js"\)/);
  assert.match(release, /\["node", "--test"/);
  assert.match(release, /Testy JavaScript/);
  assert.match(release, /pełny zestaw testów JavaScript/);
  assert.match(release, /"tests\/smoke\.test\.js"/);
});

test("release workflow provides guarded ZIP packaging with a SHA-256 checksum", () => {
  const release = read("tools/release.py");
  assert.match(release, /def package\(args: argparse\.Namespace\)/);
  assert.match(release, /zipfile\.ZipFile/);
  assert.match(release, /hashlib\.sha256/);
  for (const excluded of ["node_modules", "__pycache__", ".git", "dist"]) {
    assert.ok(release.includes(`"${excluded}"`), `package exclusion missing: ${excluded}`);
  }
  assert.match(read("RELEASE_WORKFLOW.md"), /python tools\/release\.py package/);
  assert.equal(json("package.json").scripts["package:release"], "python tools/release.py package");
});

test("release packaging verifies a temporary archive before publishing it", () => {
  const release = read("tools/release.py");
  assert.match(release, /temporary_archive = archive\.with_suffix/);
  assert.match(release, /bundle\.testzip\(\)/);
  assert.match(release, /missing_required = \[relative for relative in REQUIRED/);
  assert.match(release, /temporary_archive\.replace\(archive\)/);
  assert.match(release, /temporary_archive\.unlink\(missing_ok=True\)/);
  assert.ok(
    release.indexOf("bundle.testzip()") < release.indexOf("temporary_archive.replace(archive)"),
    "archive verification must happen before publication"
  );
  assert.match(read("RELEASE_WORKFLOW.md"), /Nieudane\s+pakowanie nie nadpisuje/);
});

test("release ZIP uses deterministic ordering, timestamps, and permissions", () => {
  const release = read("tools/release.py");
  assert.match(release, /def write_reproducible_zip\(target: Path, files: list\[Path\]\)/);
  assert.match(release, /sorted\(files, key=lambda item: item\.relative_to\(ROOT\)\.as_posix\(\)\)/);
  assert.match(release, /date_time=\(1980, 1, 1, 0, 0, 0\)/);
  assert.match(release, /info\.create_system = 3/);
  assert.match(release, /info\.external_attr = 0o100644 << 16/);
  assert.match(release, /bundle\.writestr\(info, path\.read_bytes\(\)/);
  assert.match(read("RELEASE_WORKFLOW.md"), /Archiwum jest deterministyczne/);
});

test("Philip is consistently presented as a complete PL/EN/COPT book", () => {
  const html = read("index.html");
  const app = read("app.js");
  const content = read("app-content.js");
  const localization = read("localization-controller.js");

  assert.doesNotMatch(html, /Ewangelia Filipa[^<]*<span class="status-badge inline available"[^>]*data-i18n-en="PL\/EN"/);
  assert.doesNotMatch(html, /Coptic prepared for import|koptyjski przygotowany do importu/i);
  assert.match(html, /Ewangelia Filipa <span class="status-badge inline available"[^>]*data-i18n-en="PL\/EN\/COPT"/);
  assert.match(app, /Ewangelia Filipa · pełny tekst PL\/EN\/COPT/);
  assert.match(content, /mobileMeta: "Pełny tekst PL\/EN\/COPT · NHC II,3"/);
  assert.match(localization, /activeBook\?\.id === "gospel-of-philip" \? philipAboutFields/);
  assert.match(localization, /const citationUnitLabel = isPhilipBook[\s\S]*?"Sekcja"[\s\S]*?"Section"[\s\S]*?: "Logion";/);
  assert.match(localization, /data-mobile-citation="mead"[\s\S]*?isLogionReader \? citationUnitLabel : "Mead"/);
  assert.match(localization, /data-mobile-citation="schwpet"[\s\S]*?isLogionReader \? citationSourceLabel : "Schw\.-Pet\."/);
});

test("Gospel of Philip about panel uses Philip-specific source and terminology", () => {
  const appContent = read("app-content.js");
  const localization = read("localization-controller.js");
  const philipStart = appContent.indexOf('"gospel-of-philip":');
  assert.notEqual(philipStart, -1);
  const philipBlock = appContent.slice(philipStart, appContent.indexOf("\n    en: {", philipStart));

  assert.match(philipBlock, /NHC II,3, 51,29–86,20/);
  assert.match(philipBlock, /Martijna Linssena\/TheoDoor/);
  assert.match(philipBlock, /terminologię sakramentalną Filipa/);
  assert.match(philipBlock, /odniesieniem do numeracji NHC II,3/);
  assert.doesNotMatch(philipBlock, /Schwartze-Petermann|MacDermot|Meada/);
  assert.match(localization, /const philipAboutFields = \[[\s\S]*?\["aboutTerminologyLabel", "aboutTerminologyValue"\]/);
});

test("unused about-panel rows cannot leak Pistis Sophia content into Thomas or Philip", () => {
  const app = read("app.js");
  const localization = read("localization-controller.js");
  const styles = read("styles.css");

  assert.match(app, /const bookId = activeBook\?\.id \|\| activeBookId;/);
  assert.match(app, /const pack = bookUiInfo\[bookId\];\s+if \(!pack\) return "";/);
  assert.match(
    localization,
    /if \(!field\) \{\s+setText\(item\.querySelector\("dt"\), ""\);\s+setText\(item\.querySelector\("dd"\), ""\);\s+return;/,
  );
  assert.match(styles, /#aboutPanel dl > div\[hidden\]\s*\{\s*display:\s*none !important;/);
  assert.match(localization, /const aboutFields = activeBook\?\.id === "pistis-sophia"\s+\? pistisAboutFields\s+: \(activeBook\?\.id === "gospel-of-philip" \? philipAboutFields : standardAboutFields\);/);
  assert.doesNotMatch(app, /bookUiInfo\[bookId\]\s*\|\|\s*bookUiInfo\["pistis-sophia"\]/);
});

test("release packaging writes a machine-readable manifest beside the ZIP", () => {
  const release = read("tools/release.py");
  assert.match(release, /manifest = archive\.with_suffix\(archive\.suffix \+ "\.release\.json"\)/);
  for (const field of ["schemaVersion", "version", "date", "currentWork", "archive", "sha256", "fileCount", "requiredFiles"]) {
    assert.ok(release.includes(`"${field}"`), `release manifest field missing: ${field}`);
  }
  assert.match(release, /"requiredFiles": sorted\(REQUIRED\)/);
  assert.match(release, /write\(manifest, json\.dumps\(manifest_data/);
  assert.match(read("RELEASE_WORKFLOW.md"), /\.release\.json/);
});

test("browser smoke test covers startup, reader modes, navigation, and book switching", () => {
  const browserRunner = read("tests/browser-smoke.js");
  const browserScenarios = read("tests/browser-scenarios.js");
  assert.match(browserRunner, /require\("playwright"\)/);
  assert.match(browserRunner, /require\("\.\/browser-scenarios"\)/);
  assert.match(browserScenarios, /book=pistis-sophia&view=reader&page=48/);
  for (const control of ["#sourceMode", "#copticMode", "#interlinearMode", "#polishMode", "#nextPage"]) {
    assert.ok(browserScenarios.includes(`"${control}"`), `browser test control missing: ${control}`);
  }
  assert.match(browserScenarios, /book=gospel-of-thomas&view=reader&page=1/);
  assert.doesNotMatch(browserScenarios, /[?&]view=home\b/, "browser test must use the real library view instead of a nonexistent home route");
  assert.match(browserScenarios, /page\.on\("pageerror"/);
  assert.match(browserScenarios, /#currentPageLabel/);
  assert.doesNotMatch(browserScenarios, /["']#currentPage["']/);
  assert.match(browserScenarios, /querySelector\("#pageInput"\)\?\.value === "48"/);
  assert.equal(json("package.json").scripts["test:browser"], "node tests/browser-smoke.js");
  assert.equal(json("package.json").devDependencies.playwright, "1.61.1");
  assert.equal(json("package-lock.json").packages[""].devDependencies.playwright, "1.61.1");
  assert.match(read("RELEASE_CHECKLIST.md"), /npm run test:browser/);
});

test("critical reader controls referenced by app.js exist in index.html", () => {
  const html = read("index.html");
  const ids = [
    "pageText", "pageInput", "prevPage", "nextPage", "polishMode", "sourceMode",
    "copticMode", "interlinearMode", "bookmarkButton", "citationFormat", "copyButton",
    "readerSidebar", "libraryHomePanel", "libraryBooksPanel", "libraryInfoPanel",
    "libraryChangesPanel", "libraryDictionaryPanel", "settingsPanel", "mobileSheet",
    "libraryVersion", "offlineNotice"
  ];
  const missing = ids.filter(id => !new RegExp(`id=["']${id}["']`).test(html));
  assert.deepEqual(missing, [], `missing HTML controls: ${missing.join(", ")}`);
});

test("reader modes and all three themes remain available", () => {
  const modeController = read("reader-mode-controller.js");
  assert.match(modeController, /readerEngine\.validReaderModes/);
  const html = read("index.html");
  for (const theme of ["dark", "light", "sepia"]) {
    assert.match(html, new RegExp(`<option value="${theme}"`));
  }
  for (const alignment of ["left", "justify", "center"]) {
    assert.match(html, new RegExp(`data-text-align="${alignment}"`));
  }
});

test("text alignment controls cover editorial articles in Addenda", () => {
  const styles = read("styles.css");
  for (const alignment of ["left", "center", "justify"]) {
    const rule = new RegExp(
      `body\\[data-text-align="${alignment}"\\] \\.translation-comparison-article \\.translation-article-lead[\\s\\S]*?` +
      `body\\[data-text-align="${alignment}"\\] \\.translation-comparison-article \\.translation-article-part > p[\\s\\S]*?` +
      `body\\[data-text-align="${alignment}"\\] \\.translation-comparison-article \\.translation-term-reason p[\\s\\S]*?` +
      `body\\[data-text-align="${alignment}"\\] \\.translation-comparison-article \\.translation-article-note\\s*\\{`,
    );
    assert.match(styles, rule, `editorial article is missing ${alignment} alignment coverage`);
  }
});

test("final browser gate exercises reader settings and the mobile layout", () => {
  const browserTest = read("tests/browser-scenarios.js");
  for (const marker of [
    "reader-and-settings", "#themeSetting", "data-text-align", ".translation-article-lead", "#citationFormat",
    "data-language-switch", "mobile-reader", ".mobile-bottom-nav", "#mobileSheet",
    "#mobileCopyButton"
  ]) {
    assert.ok(browserTest.includes(marker), `browser gate does not cover ${marker}`);
  }
  assert.match(browserTest, /width:\s*390,\s*height:\s*844/);
  assert.match(browserTest, /localStorage\.clear\(\)/, "every browser scenario must start with clean storage");
});

test("browser scenarios use isolated contexts and explicit initial state", () => {
  const browserTest = read("tests/browser-scenarios.js");
  assert.match(browserTest, /async function createScenarioPage/);
  assert.match(browserTest, /browser\.newContext\(/);
  assert.match(browserTest, /localStorage\.clear\(\)/);
  assert.match(browserTest, /await context\.close\(\)/);
  for (const scenario of ["reader-and-settings", "pistis-translation", "mobile-reader", "mobile-catalogue"]) {
    assert.ok(browserTest.includes(`"${scenario}"`), `independent browser scenario missing: ${scenario}`);
  }
  assert.doesNotMatch(
    browserTest,
    /localStorage\.removeItem\("ps\.view"\)/,
    "isolated scenarios must not repair state inherited from an earlier scenario"
  );
});

test("extracted Polish translations are lazy-loaded with Pistis Sophia and preserve the complete layer", () => {
  const loader = read("book-loader.js");
  const translationsScript = "books/pistis-sophia/polish-translations.js";
  assert.ok(loader.indexOf(translationsScript) > 0, "translation script must be in the Pistis asset group");
  assert.ok(loader.indexOf(translationsScript) < loader.indexOf('loadScript("app.js")'), "translations must load before app.js");

  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read(translationsScript), context, { filename: translationsScript });
  const translations = context.window.GNOSTYK_POLISH_TRANSLATIONS;
  assert.ok(translations && typeof translations === "object");
  assert.ok(Object.keys(translations).length >= 250, "expected the complete Pistis Sophia translation layer");
  for (const page of [1, 48, 100, 148, 200, 255]) {
    assert.ok(typeof translations[page] === "string" && translations[page].length > 20, `missing Polish page ${page}`);
  }
  assert.match(translations[48], /pięć Znamion/);
  assert.match(translations[48], /Po zmartwychwstaniu Jezus przez jedenaście lat rozmawiał ze swoimi uczniami/);
  assert.match(translations[48], /dwudziestego czwartego Misterium na zewnątrz i poniżej/);
  assert.doesNotMatch(translations[48], /dwudziestego czwartego Misterium od wewnątrz ku zewnętrzu/);
  assert.match(translations[49], /pięciu Znamionach/);
  assert.match(translations[49], /Bliźniaczego Zbawiciela/);
  assert.match(translations[50], /wszyscy trwali w głębokim milczeniu/);
  assert.match(translations[52], /wszystkie trzęsienia ziemi\?/);
  assert.match(translations[55], /otrzymam od Pierwszego Misterium polecenie/);
  assert.match(translations[56], /Misterium pięciu Znamion/);
  assert.match(translations[56], /Bliźniaczy Zbawiciel/);
  assert.match(translations[64], /w jaki sposób zostaną szybko oczyszczone/);
  assert.match(translations[73], /mój człowiek światłości/);
  assert.match(translations[85], /Filip wystąpił/);
  assert.match(translations[86], /Mój człowiek światłości/);
  assert.match(translations[94], /jej pokuta zostanie przyjęta/);
  assert.match(translations[102], /mam dla niej zrozumienie/);
  assert.match(translations[108], /zwodniczym językiem obmawiali mnie/);
  assert.match(translations[108], /lichwiarz zagarnie wszystko/);
  assert.match(translations[114], /jej pokuta została przyjęta/);
  assert.match(translations[117], /miej dla mnie cierpliwość/);
  assert.match(translations[126], /mówię do was\?/);
  assert.match(translations[130], /mój człowiek światłości/);
  assert.match(translations[145], /zbawiła mnie od was\?/);
  assert.match(translations[154], /w Królestwie Światłości\?/);
  assert.match(translations[155], /Bliźniaczy Zbawiciele/);
  assert.match(translations[155], /Bliźniaczych Zbawicieli/);
  assert.match(translations[157], /ochrzczą je/);
  assert.match(translations[158], /mój człowiek światłości/);
  assert.match(translations[160], /ponownie wystąpiła i zapytała/);
  assert.match(translations[164], /powstały gady/);
  assert.match(translations[168], /Bliźniaczy Zbawiciele/);
  assert.match(translations[169], /każdego, kto was usłucha/);
  assert.match(translations[176], /Bliźniaczymi Zbawicielami/);
  assert.match(translations[177], /Królestwa Światłości\?/);
  assert.match(translations[182], /jeden rok Światłości\?/);
  assert.match(translations[193], /misteriów drugiej przestrzeni\?/);
  assert.match(translations[196], /dokładnie i z całą pewnością/);
  assert.match(translations[201], /I stopniowo moc i dusza/);
  assert.match(translations[205], /Maryja ponownie wystąpiła/);
  assert.match(translations[209], /naprawdę badam dokładnie/);
  assert.match(translations[210], /miej cierpliwość, gdy cię pytam/);
  assert.match(translations[216], /misteriów Niewypowiadalnego/);
  assert.match(translations[217], /otrzyma wiele ciosów/);
  assert.match(translations[218], /Maryja ponownie wystąpiła/);
  assert.match(translations[221], /miej dla mnie cierpliwość/);
  assert.match(translations[222], /odziedziczyło Królestwo Światłości\?/);
  assert.match(translations[225], /zmiłuj się nade mną/);
  assert.match(translations[228], /dzikich zwierząt, i gadów/);
  assert.match(translations[229], /Salome wystąpiła/);
  assert.match(translations[231], /czy dzikich zwierząt, czy gadów/);
  assert.match(translations[233], /kto szuka prawdziwie/);
  assert.match(translations[235], /czy żadna dusza nie weszła do Światłości\?/);
  assert.match(translations[247], /jest prawdziwe Misterium chrztu/);
  const completePolishTranslation = Object.values(translations).join("\n");
  assert.doesNotMatch(completePolishTranslation, /wystąpił naprzód|wystąpiła naprzód/);
  assert.doesNotMatch(
    completePolishTranslation,
    /w jakim typie (?:będą|ustanowieni|więc \|298\. chrzty|Misterium chrztu|odpuszczają|jest zewnętrzna)/
  );
  assert.doesNotMatch(
    completePolishTranslation,
    /przyszła czynić pokutę|nie zawrócił ku pokucie|miłosiernie usposobione|otrzyma cierpienie w karaniach sądów/
  );
  assert.match(translations[219], /Jaka jest natura zewnętrznej ciemności/);
  assert.match(translations[214], /przyszła, aby pokutować/);
  assert.match(translations[216], /dozna w karach sądowych/);
  assert.match(translations[210], /Poznaliśmy już sposób, w jaki chrzty odpuszczają grzechy/);
  assert.match(translations[216], /lecz później zgrzeszył i nie zwrócił się ku pokucie/);
  assert.doesNotMatch(
    completePolishTranslation,
    /Oto jawnie poznaliśmy typ, w którym|miej dla mnie cierpliwość, gdy cię pytam|jako przekraczający/
  );
  assert.doesNotMatch(
    completePolishTranslation,
    /aż do krainy, aż do której otrzymał misteria|w prawdzie tęskni za Bogiem|prawdziwie tęskni za Bogiem|przepuśćcie (?:go|także)|w typie (?:\|303\. )?chrztów/
  );
  assert.match(translations[177], /krainy odpowiadającej otrzymanym misteriom/);
  assert.match(translations[194], /dopuśćcie go dalej/);
  assert.match(translations[210], /na sposób \|303\. chrztów/);
  assert.match(translations[215], /pozwól jej odziedziczyć Królestwo Światłości/);
  assert.match(translations[215], /znaczenie tego, co spotkało tę kobietę/);
  assert.match(translations[215], /zapowiedziałeś nam wcześniej w przypowieści/);
  assert.doesNotMatch(
    completePolishTranslation,
    /czyni swoje ciało bezpożytecznym|pozwoliłeś jej odziedziczyć|misteria rzeczy, które przypadły w udziale tej kobiecie/
  );
  assert.doesNotMatch(completePolishTranslation, /\bNiewysłowion(?:y|ego|ym)\b/);
  assert.match(translations[171], /dwanaście porządków Niewysłowionych/);
  assert.match(translations[64], /Maryja odpowiedziała do Jezusa/);
  assert.doesNotMatch(completePolishTranslation, /\bkrólestw(?:o|a|ie|em|u) Światłości/);
  assert.match(translations[190], /ponownie posłani ku światu/);
  assert.match(translations[190], /Miłujcie ludzi/);
  assert.match(translations[193], /zachowa przy Życiu i zbawi choćby jedną duszę/);
  assert.match(translations[195], /nie oszukuje, nie udaje ani nie kieruje nim ciekawość/);
  assert.match(translations[194], /odesłana z powrotem do świata znajdującego się wyżej/);
  assert.match(translations[196], /prowadził życie w wielkiej prawości oraz trwał w głębokiej pokucie/);
  assert.match(translations[216], /To wyższe Misterium przyjmie jego pokutę i odpuści mu grzechy/);
  assert.match(translations[255], /Wyruszyli trójkami ku czterem strefom nieba/);
  assert.doesNotMatch(completePolishTranslation, /odgrywani(?:e|a) roli|odgrywaj(?:ą|ąc)|odgrywali przed nami rolę/);
  assert.doesNotMatch(completePolishTranslation, /wielkim obywatelstwie|świat powyżej|ponownie posłana ku światu ludzi|to ostatnie dlatego/);
  assert.doesNotMatch(
    completePolishTranslation,
    /przekładu przekładu|prawdziwie w prawdzie|pośpieszą szybko|będzie nieistniejąca|jakichś takich misteriów/
  );
  assert.doesNotMatch(completePolishTranslation, /(?:kontynuowała|kontynuował) i rzekł[ae]?/);
  assert.match(translations[17], /przekładu dokonanego z innego przekładu/);
  assert.match(translations[196], /przestanie istnieć na wieki/);
  assert.match(translations[199], /dokonując tam jednego z takich misteriów/);
  assert.match(translations[216], /dwa lub trzy misteria \|315\. drugiej albo trzeciej przestrzeni/);
  assert.match(translations[242], /Jezus mówił dalej: „Czwarty porządek/);
  assert.doesNotMatch(completePolishTranslation, /(^|\s)'(?=\S)|(\S)'(?=$|\s)/m);
  assert.doesNotMatch(completePolishTranslation, / - /);
  assert.match(translations[190], /„Mówcie im: Miłujcie ludzi/);
  assert.match(read("app.js"), /const polishTranslations = window\.GNOSTYK_POLISH_TRANSLATIONS \|\| \{\};/);
});

test("application content is separated from logic and loads before app.js", () => {
  const html = read("index.html");
  assert.ok(html.indexOf("app-content.js") > 0);
  assert.ok(html.indexOf("app-content.js") < html.indexOf("book-loader.js"));
  assert.match(read("book-loader.js"), /loadScript\("app\.js"\)/);

  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("app-content.js"), context, { filename: "app-content.js" });
  const content = context.window.GNOSTYK_APP_CONTENT;
  assert.ok(content && typeof content === "object");
  assert.ok(content.bookUiInfo["pistis-sophia"]?.pl);
  assert.ok(content.bookUiInfo["gospel-of-thomas"]?.en);
  assert.ok(content.bookUiInfo["gospel-of-philip"]?.pl);
  assert.ok(Object.keys(content.uiText.pl).length >= 100);
  assert.ok(Object.keys(content.uiText.en).length >= 100);
  assert.ok(content.bookThemes["pistis-sophia"]?.length > 0);
  assert.ok(content.bookThemes["gospel-of-thomas"]?.length > 0);
  assert.equal(content.chapterRanges.length, 5);
  assert.equal(content.translationPrinciples.length, 8);
  assert.equal(Object.prototype.toString.call(content.translationReview.misalignedIntroPages), "[object Set]");

  const app = read("app.js");
  assert.match(app, /window\.GNOSTYK_APP_CONTENT\?\.bookUiInfo/);
  assert.doesNotMatch(app, /const uiText = \{\s*pl:/);
});

test("book loader starts only the selected book before the application", () => {
  const html = read("index.html");
  const loader = read("book-loader.js");
  assert.match(html, /src="book-loader\.js\?v=/);
  assert.doesNotMatch(html, /src="books\/(?:pistis-sophia|gospel-of-thomas|gospel-of-philip)\/(?:data|coptic-data)\.js/);
  assert.doesNotMatch(html, /src="app\.js/);
  for (const bookId of ["pistis-sophia", "gospel-of-thomas", "gospel-of-philip"]) {
    assert.match(loader, new RegExp(`"${bookId}"\\s*:`));
  }
  assert.match(loader, /BOOK_ASSETS\[bookId\][\s\S]*loadScript\("app\.js"\)/);
  assert.match(loader, /configureBooks\(Object\.keys\(BOOK_ASSETS\)\)/);
  assert.match(read("library-controller.js"), /navigation\.normalizeBookId\(workId\)/);
  assert.match(read("app.js"), /libraryController\.openWork\(workId, options\)/);
});

test("Coptic lookup configuration is separated and complete", () => {
  const html = read("index.html");
  assert.ok(html.indexOf("coptic-config.js") > 0);
  assert.ok(html.indexOf("coptic-config.js") < html.indexOf("book-loader.js"));

  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("coptic-config.js"), context, { filename: "coptic-config.js" });
  const config = context.window.GNOSTYK_COPTIC_CONFIG;
  assert.ok(config && typeof config === "object");
  assert.ok(Object.keys(config.copticTransliterationMap).length >= 30);
  assert.ok(Object.keys(config.copticGlosses).length >= 150);
  assert.ok(config.copticPrefixGlosses.length >= 10);
  assert.ok(config.copticLookupPrefixes.length >= 10);
  assert.ok(config.copticLookupSuffixes.length >= 5);
  for (const token of ["ⲡϫⲟⲉⲓⲥ", "ⲟⲩⲟⲉⲓⲛ", "ⲥⲟⲫⲓⲁ"]) {
    assert.ok(config.copticGlosses[token], `missing base gloss: ${token}`);
  }
  assert.match(read("app.js"), /window\.GNOSTYK_COPTIC_CONFIG \|\| \{\}/);
});

test("fallback changelog is generated outside app.js and matches the public history", () => {
  const html = read("index.html");
  assert.ok(html.indexOf("changelog-fallback.js") > 0);
  assert.ok(html.indexOf("changelog-fallback.js") < html.indexOf("book-loader.js"));

  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("changelog-fallback.js"), context, { filename: "changelog-fallback.js" });
  assert.equal(context.window.GNOSTYK_FALLBACK_CHANGELOG, read("PUBLIC_CHANGELOG.md"));
  const app = read("app.js");
  const controller = read("changelog-controller.js");
  assert.match(app, /window\.GNOSTYK_FALLBACK_CHANGELOG/);
  assert.match(controller, /fetchRef\("\.\/PUBLIC_CHANGELOG\.md"/);
  assert.doesNotMatch(controller, /fetchRef\("\.\/CHANGELOG\.md"/);
  assert.doesNotMatch(app, /const FALLBACK_CHANGELOG = "# Changelog\\n\\n##/);
});

test("storage facade preserves keys and survives blocked browser storage", () => {
  const html = read("index.html");
  assert.ok(html.indexOf("storage.js") > 0);
  assert.ok(html.indexOf("storage.js") < html.indexOf("book-loader.js"));

  const values = new Map();
  const nativeStorage = {
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key)
  };
  const context = { window: { localStorage: nativeStorage } };
  vm.createContext(context);
  vm.runInContext(read("storage.js"), context, { filename: "storage.js" });
  const storage = context.window.GNOSTYK_STORAGE;
  storage.setItem("ps.settings", '{"theme":"sepia"}');
  assert.equal(storage.getItem("ps.settings"), '{"theme":"sepia"}');
  storage.removeItem("ps.settings");
  assert.equal(storage.getItem("ps.settings"), null);

  const blocked = context.window.GNOSTYK_CREATE_STORAGE({
    getItem() { throw new Error("blocked"); },
    setItem() { throw new Error("blocked"); },
    removeItem() { throw new Error("blocked"); }
  });
  blocked.setItem("ps.view", "reader");
  assert.equal(blocked.getItem("ps.view"), "reader");
  blocked.removeItem("ps.view");
  assert.equal(blocked.getItem("ps.view"), null);

  const app = read("app.js");
  assert.match(app, /const appStorage = window\.GNOSTYK_STORAGE/);
  assert.doesNotMatch(app, /localStorage\.(?:getItem|setItem|removeItem)/);
});

test("versioned state store migrates legacy data safely and isolates books", () => {
  const html = read("index.html");
  assert.ok(html.indexOf("state-store.js") > html.indexOf("storage.js"));
  assert.ok(html.indexOf("state-store.js") < html.indexOf("book-loader.js"));

  const values = new Map([
    ["gnostyk.activeBook", "gospel-of-thomas"],
    ["gnostyk.lastWork", "gospel-of-thomas"],
    ["gnostyk.lastPage.gospel-of-thomas", "12"],
    ["ps.view", "reader"],
    ["ps.readerMode", "coptic"],
    ["ps.settings", '{"theme":"sepia"}'],
    ["ps.marks", "[1,2,2]"],
    ["ps.notes", '{"1":"Thomas note"}'],
    ["ps.copticGlosses", '{"ⲡⲉ":{"pl":"to"}}']
  ]);
  const nativeStorage = {
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: key => values.delete(key)
  };
  const context = { window: { localStorage: nativeStorage } };
  vm.createContext(context);
  vm.runInContext(read("storage.js"), context, { filename: "storage.js" });
  vm.runInContext(read("state-store.js"), context, { filename: "state-store.js" });
  const store = context.window.GNOSTYK_STATE_STORE;
  const migrated = store.load("gospel-of-thomas");

  assert.equal(migrated.schemaVersion, 2);
  assert.equal(migrated.interface.settings.theme, "sepia");
  assert.equal(store.bookState("gospel-of-thomas").page, 12);
  assert.deepEqual([...store.bookState("gospel-of-thomas").bookmarks], [1, 2]);
  assert.equal(store.bookState("gospel-of-thomas").notes["1"], "Thomas note");
  assert.deepEqual([...store.bookState("pistis-sophia").bookmarks], []);
  assert.equal(store.bookState("pistis-sophia").notes["1"], undefined);

  store.saveNotes("pistis-sophia", { 1: "Pistis note" });
  store.saveBookmarks("pistis-sophia", [48]);
  assert.equal(store.bookState("gospel-of-thomas").notes["1"], "Thomas note");
  assert.equal(store.bookState("pistis-sophia").notes["1"], "Pistis note");
  assert.deepEqual([...store.bookState("pistis-sophia").bookmarks], [48]);
  assert.ok(values.has("gnostyk.state.v2"));

  values.set("gnostyk.state.v2", "{broken");
  values.set("ps.settings", "{broken");
  values.set("ps.marks", "{broken");
  values.set("ps.notes", "[]");
  const repaired = context.window.GNOSTYK_CREATE_STATE_STORE(context.window.GNOSTYK_STORAGE);
  assert.doesNotThrow(() => repaired.load("gospel-of-philip"));
  assert.deepEqual({ ...repaired.current().interface.settings }, {});
  assert.deepEqual([...repaired.bookState("gospel-of-philip").bookmarks], []);
  assert.deepEqual({ ...repaired.bookState("gospel-of-philip").notes }, {});
});

test("changelog parser is independent, bilingual, ordered, and deduplicated", () => {
  const html = read("index.html");
  assert.ok(html.indexOf("changelog-tools.js") > 0);
  assert.ok(html.indexOf("changelog-tools.js") < html.indexOf("book-loader.js"));

  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("changelog-tools.js"), context, { filename: "changelog-tools.js" });
  const tools = context.window.GNOSTYK_CHANGELOG_TOOLS;
  const sample = [
    "## 1.4.10 - Newer",
    "### PL",
    "- Zmiana",
    "- Zmiana",
    "### EN",
    "- Change",
    "## 1.4.9 - Older",
    "- Shared"
  ].join("\n");
  const groups = tools.parseChangelogGroups(sample);
  assert.equal(groups.length, 2);
  assert.equal(groups[0].version, "1.4.10");
  assert.equal(groups[0].points.pl.length, 1);
  assert.equal(groups[0].points.pl[0], "Zmiana");
  assert.equal(groups[0].points.en[0], "Change");
  assert.equal(groups[1].points.all[0], "Shared");
  assert.ok(tools.compareVersionsDesc("1.4.10", "1.4.9") < 0);

  const actual = tools.parseChangelogGroups(read("CHANGELOG.md"));
  assert.equal(actual[0].version, json("VERSION.json").version);
  assert.ok(actual.length >= 25);
  const publicHistory = tools.parseChangelogGroups(read("PUBLIC_CHANGELOG.md"));
  assert.equal(publicHistory[0].version, json("VERSION.json").latestPublicVersion);
  assert.ok(publicHistory.length >= 8);
  assert.match(read("app.js"), /window\.GNOSTYK_CHANGELOG_TOOLS/);
});

test("changelog controller owns bilingual history rendering and version labels", async () => {
  const factory = require("../changelog-controller.js");
  const elements = {
    libraryVersion: {},
    libraryVersionFooter: {},
    libraryVersionFooterHome: {},
    homeRecentUpdates: {},
    libraryUpdates: {
      querySelectorAll() { return []; }
    }
  };
  const inlineVersion = {};
  const libraryMeta = { version: "1.7.109" };
  const state = {};
  const groups = [
    { version: "1.7.109", title: "", points: { pl: ["Polska zmiana"], en: ["English change"], all: [] } },
    { version: "1.7.108", title: "", points: { pl: ["Starsza zmiana"], en: ["Older change"], all: [] } }
  ];
  const controller = factory.create({
    elements,
    libraryMeta,
    state,
    currentLanguage: () => "en",
    translate: key => key,
    setText(element, value) { element.textContent = value; },
    escapeHtml: value => String(value),
    parseChangelogGroups() { return groups; },
    fallbackChangelog: "fallback",
    documentRef: { querySelectorAll() { return [inlineVersion]; } },
    locationRef: { protocol: "file:" }
  });

  await controller.load();
  assert.equal(state.changelogText, "fallback");
  assert.equal(elements.libraryVersion.textContent, "1.7.109");
  assert.equal(elements.libraryVersionFooter.textContent, "1.7.109");
  assert.equal(inlineVersion.textContent, "1.7.109");
  assert.match(elements.homeRecentUpdates.innerHTML, /English change/);
  assert.doesNotMatch(elements.homeRecentUpdates.innerHTML, /Polska zmiana/);
  assert.match(elements.libraryUpdates.innerHTML, /1\.7\.109/);
  assert.match(elements.libraryUpdates.innerHTML, /English change/);
});

test("changelog controller is loaded before the application and included offline", () => {
  const html = read("index.html");
  const serviceWorker = read("sw.js");
  const release = read("tools/release.py");
  const app = read("app.js");

  assert.ok(html.indexOf("changelog-controller.js") > html.indexOf("changelog-tools.js"));
  assert.ok(html.indexOf("changelog-controller.js") < html.indexOf("book-loader.js"));
  assert.match(serviceWorker, /\.\/changelog-controller\.js/);
  assert.match(release, /"changelog-controller\.js"/);
  assert.match(app, /window\.GNOSTYK_CHANGELOG_CONTROLLER/);
  assert.match(app, /changelogController\.refreshLanguage\(\)/);
  assert.match(app, /changelogController\.load\(\)/);
  assert.doesNotMatch(app, /function renderLibraryUpdatesFromChangelog/);
  assert.doesNotMatch(app, /function loadLibraryVersion/);
});

test("Coptic text tools normalize, transliterate, and rank searches independently", () => {
  const html = read("index.html");
  assert.ok(html.indexOf("coptic-config.js") < html.indexOf("coptic-text-tools.js"));
  assert.ok(html.indexOf("coptic-text-tools.js") < html.indexOf("book-loader.js"));

  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("coptic-config.js"), context, { filename: "coptic-config.js" });
  vm.runInContext(read("coptic-text-tools.js"), context, { filename: "coptic-text-tools.js" });
  const tools = context.window.GNOSTYK_COPTIC_TEXT_TOOLS;
  assert.equal(tools.cleanCopticToken("ⲡ̄ϫⲟⲉⲓⲥ,"), "ⲡϫⲟⲉⲓⲥ");
  assert.equal(tools.cleanCopticToken("(ⲥⲟⲫⲓⲁ)"), "ⲥⲟⲫⲓⲁ");
  assert.equal(tools.transliterateCoptic("ⲥⲟⲫⲓⲁ"), "sophia");
  assert.equal(tools.transliterateCoptic("ⲡϫⲟⲉⲓⲥ"), "pjoeis");
  assert.equal(tools.normalizeDictionarySearchText("  Światłość,  Misterium! "), "swiatłosc misterium");
  assert.equal(tools.dictionarySearchWordMatch("Sophia wisdom", "Sophia"), 80);
  assert.equal(tools.dictionarySearchWordMatch("Sophia", "sop"), 45);
  assert.equal(tools.dictionarySearchWordMatch("Pistis Sophia", "oph"), 20);
  assert.equal(tools.dictionarySearchWordMatch("Sophia", "chaos"), 0);
  assert.match(read("app.js"), /window\.GNOSTYK_COPTIC_TEXT_TOOLS/);
});

test("Coptic lookup resolves direct, prefixed, suffixed, and combined forms", () => {
  const html = read("index.html");
  assert.ok(html.indexOf("coptic-config.js") < html.indexOf("coptic-lookup.js"));
  assert.ok(html.indexOf("coptic-lookup.js") < html.indexOf("book-loader.js"));

  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("coptic-config.js"), context, { filename: "coptic-config.js" });
  vm.runInContext(read("coptic-lookup.js"), context, { filename: "coptic-lookup.js" });
  const lookup = context.window.GNOSTYK_COPTIC_LOOKUP;
  const direct = lookup.candidates("ⲡϫⲟⲉⲓⲥ");
  assert.equal(direct[0].type, "direct");
  assert.equal(direct[0].key, "ⲡϫⲟⲉⲓⲥ");

  const prefixed = lookup.candidates("ⲛⲁⲡϫⲟⲉⲓⲥ");
  assert.ok(prefixed.some(item => item.type === "prefix" && item.key === "ⲡϫⲟⲉⲓⲥ"));
  const suffixed = lookup.candidates("ⲡϫⲟⲉⲓⲥϥ");
  assert.ok(suffixed.some(item => item.type === "suffix" && item.key === "ⲡϫⲟⲉⲓⲥ"));
  const combined = lookup.candidates("ⲛⲁⲡϫⲟⲉⲓⲥϥ");
  assert.ok(combined.some(item => item.type === "prefix-suffix" && item.key === "ⲡϫⲟⲉⲓⲥ"));
  assert.equal(new Set(combined.map(item => item.key)).size, combined.length);

  const result = lookup.findEntry("ⲛⲁⲡϫⲟⲉⲓⲥ", {
    dictionary: { "ⲡϫⲟⲉⲓⲥ": { en: "Lord" } },
    overrides: { "ⲡϫⲟⲉⲓⲥ": "Pan" },
    manualGlosses: {}
  });
  assert.equal(result.key, "ⲡϫⲟⲉⲓⲥ");
  assert.equal(result.type, "prefix");
  assert.equal(result.polish, "Pan");
  assert.equal(lookup.findEntry("ⲭⲭⲭ", {}), null);
  assert.match(read("app.js"), /window\.GNOSTYK_COPTIC_LOOKUP/);
});

test("dictionary engine scores entries, cleans meanings, and classifies completeness", () => {
  const html = read("index.html");
  assert.ok(html.indexOf("coptic-text-tools.js") < html.indexOf("dictionary-engine.js"));
  assert.ok(html.indexOf("dictionary-engine.js") < html.indexOf("book-loader.js"));

  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("coptic-config.js"), context, { filename: "coptic-config.js" });
  vm.runInContext(read("coptic-text-tools.js"), context, { filename: "coptic-text-tools.js" });
  vm.runInContext(read("dictionary-engine.js"), context, { filename: "dictionary-engine.js" });
  const engine = context.window.GNOSTYK_DICTIONARY_ENGINE;
  const details = {
    token: "ⲥⲟⲫⲓⲁ",
    translit: "sophia",
    shortEnglish: "wisdom",
    shortPolish: "mądrość",
    english: "wisdom; insight",
    polish: "mądrość; poznanie",
    base: "ⲥⲟⲫⲓⲁ"
  };
  assert.equal(engine.scoreEntry(details, "ⲥⲟⲫⲓⲁ"), 220);
  assert.equal(engine.scoreEntry(details, "sophia"), 170);
  assert.equal(engine.scoreEntry(details, "wisdom"), 160);
  assert.equal(engine.scoreEntry(details, "chaos"), 0);

  const meanings = engine.splitMeanings("wisdom; insight; Wisdom; DDGLC ref: 123; CD 45a; 42", "wisdom");
  assert.deepEqual(Array.from(meanings), ["insight"]);
  assert.equal(engine.meaningCount("wisdom; insight; insight", "wisdom"), 2);
  assert.equal(engine.statusKey(details), "ready");
  assert.equal(engine.statusKey({ shortPolish: "mądrość" }), "basic");
  assert.equal(engine.statusKey({}), "pending");
  assert.match(read("app.js"), /window\.GNOSTYK_DICTIONARY_ENGINE/);
});

test("interlinear engine normalizes token variants and selects stable lookup keys", () => {
  const html = read("index.html");
  assert.ok(html.indexOf("coptic-text-tools.js") < html.indexOf("interlinear-engine.js"));
  assert.ok(html.indexOf("interlinear-engine.js") < html.indexOf("book-loader.js"));

  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("coptic-config.js"), context, { filename: "coptic-config.js" });
  vm.runInContext(read("coptic-text-tools.js"), context, { filename: "coptic-text-tools.js" });
  vm.runInContext(read("interlinear-engine.js"), context, { filename: "interlinear-engine.js" });
  const engine = context.window.GNOSTYK_INTERLINEAR_ENGINE;

  assert.deepEqual(
    { ...engine.normalizeToken({ text: "ⲡϫⲟⲉⲓⲥ", lemma: "ⲕⲩⲣⲓⲟⲥ", pos: "N", lang: "cop" }) },
    { surface: "ⲡϫⲟⲉⲓⲥ", lemma: "ⲕⲩⲣⲓⲟⲥ", type: "N", lang: "cop" }
  );
  assert.deepEqual(
    { ...engine.normalizeToken("ⲥⲟⲫⲓⲁ") },
    { surface: "ⲥⲟⲫⲓⲁ", lemma: "", type: "", lang: "" }
  );
  assert.equal(engine.lookupKey({ surface: "ⲡ̄ϫⲟⲉⲓⲥ,", lemma: "ⲕⲩⲣⲓⲟⲥ" }), "ⲕⲩⲣⲓⲟⲥ");
  assert.equal(engine.lookupKey({ surface: "ⲡ̄ϫⲟⲉⲓⲥ,", lemma: "·" }), "ⲡϫⲟⲉⲓⲥ");
  assert.deepEqual(Array.from(engine.lineTokens({ text: "ⲡⲓⲥⲧⲓⲥ  ⲥⲟⲫⲓⲁ" })), ["ⲡⲓⲥⲧⲓⲥ", "ⲥⲟⲫⲓⲁ"]);
  const explicit = [{ surface: "ⲥⲟⲫⲓⲁ" }];
  assert.equal(engine.lineTokens({ text: "ignored", tokens: explicit }), explicit);
  assert.match(read("app.js"), /window\.GNOSTYK_INTERLINEAR_ENGINE/);
});

test("citation engine preserves labels and formats for all three books", () => {
  const html = read("index.html");
  assert.ok(html.indexOf("citation-engine.js") > 0);
  assert.ok(html.indexOf("citation-engine.js") < html.indexOf("book-loader.js"));

  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("citation-engine.js"), context, { filename: "citation-engine.js" });
  const engine = context.window.GNOSTYK_CITATION_ENGINE;
  assert.equal(engine.referenceLabel({ kind: "logion", unitLabel: "Logion", pageNumber: 22 }), "Logion 22");
  assert.equal(
    engine.referenceLabel({ kind: "pistis", pageNumber: 100, chapterNumber: 51, chapterLabel: "rozdział", refs: ["123", "124"] }),
    "Mead s. 100 · rozdział 51 · Schw.-Pet. 123, 124"
  );

  assert.equal(
    engine.format({ kind: "pistis", locale: "pl", format: "simple", library: "Biblioteka Gnozy v1.4.99", pageNumber: 100, chapterPart: "rozdział 51", refs: ["123"] }),
    "Pistis Sophia, Mead s. 100, rozdział 51, Schw.-Pet. 123, Biblioteka Gnozy v1.4.99"
  );
  assert.equal(
    engine.format({ kind: "logion", locale: "en", format: "scholarly", library: "Gnostic Library v1.4.99", title: "Gospel of Thomas", unit: "logion", number: 1, bookId: "gospel-of-thomas", readerMode: "source" }),
    "Gospel of Thomas, logion 1, Nag Hammadi Codex II, text layer used: EN Mark M. Mattison, public domain, Gnostic Library v1.4.99."
  );
  assert.equal(
    engine.format({ kind: "logion", locale: "pl", format: "mead", library: "Biblioteka Gnozy v1.4.99", title: "Ewangelia Filipa", unit: "sekcja", number: 3, bookId: "gospel-of-philip", readerMode: "pl" }),
    "Ewangelia Filipa, sekcja 3, Nag Hammadi Codex II,3, Biblioteka Gnozy v1.4.99."
  );
  for (const format of ["simple", "scholarly", "mead", "schwpet"]) {
    assert.ok(engine.format({ kind: "pistis", locale: "en", format, library: "Gnostic Library v1.4.99", pageNumber: 48, chapterPart: "chapter 1", refs: [] }));
  }
  assert.match(read("citation-controller.js"), /citationEngine\.format/);
});

test("citation controller owns format synchronization and clipboard output", async () => {
  const factory = require("../citation-controller.js");
  const state = { page: 3, readerMode: "pl", citationFormat: "simple" };
  const updates = [];
  const copied = [];
  const formatSelect = { value: "" };
  const desktopFormat = {
    dataset: { mobileCitation: "simple" },
    classList: { toggle(_name, active) { this.active = active; } }
  };
  const scholarlyFormat = {
    dataset: { mobileCitation: "scholarly" },
    classList: { toggle(_name, active) { this.active = active; } }
  };
  const controller = factory.create({
    state,
    elements: {
      citationFormat: formatSelect,
      mobileCitationFormats: [desktopFormat, scholarlyFormat],
      pageText: null
    },
    citationEngine: {
      format(options) {
        return `${options.title}, ${options.unit} ${options.number}, ${options.format}`;
      }
    },
    stateStore: { updateInterface(value) { updates.push(value); } },
    activeBook: { id: "gospel-of-philip", type: "logion-reader" },
    libraryVersion: "1.7.98",
    translate: key => key,
    currentLanguage: () => "pl",
    localizedLibraryName: () => "Biblioteka Gnozy",
    logionBookTitle: () => "Ewangelia Filipa",
    logionUnitLabel: () => "Sekcja",
    manuscriptRefsForPage: () => [],
    pageByNumber: page => ({ page, text: "Treść sekcji" }),
    chapterForPage: () => null,
    currentPlainText: page => page.text,
    setText: (element, value) => { if (element) element.textContent = value; },
    setValue: (element, value) => { if (element) element.value = value; },
    windowRef: {
      isSecureContext: true,
      navigator: { clipboard: { async writeText(value) { copied.push(value); } } },
      setTimeout(callback) { callback(); },
      getSelection: () => null
    },
    documentRef: {}
  });

  controller.syncFormat("scholarly");
  assert.equal(state.citationFormat, "scholarly");
  assert.equal(formatSelect.value, "scholarly");
  assert.equal(desktopFormat.classList.active, false);
  assert.equal(scholarlyFormat.classList.active, true);
  assert.deepEqual(updates, [{ citationFormat: "scholarly" }]);

  const output = await controller.copyCurrentFragment();
  assert.equal(output, "[Ewangelia Filipa, sekcja 3, scholarly]\n\nTreść sekcji");
  assert.deepEqual(copied, [output]);

  const html = read("index.html");
  const serviceWorker = read("sw.js");
  const release = read("tools/release.py");
  assert.ok(html.indexOf("citation-controller.js") > html.indexOf("glossary-controller.js"));
  assert.ok(html.indexOf("citation-controller.js") < html.indexOf("book-loader.js"));
  assert.match(serviceWorker, /\.\/citation-controller\.js/);
  assert.match(release, /"citation-controller\.js"/);
  assert.doesNotMatch(read("app.js"), /async function copyCurrentFragment/);
});

test("dictionary controller owns search rendering and dictionary-card lifecycle", () => {
  const factory = require("../dictionary-controller.js");
  const elements = {
    dictionarySearchInput: { value: "duch", focusCalled: false, focus() { this.focusCalled = true; } },
    dictionarySearchClear: { hidden: true },
    dictionarySearchMeta: { textContent: "" },
    dictionarySearchResults: { innerHTML: "" }
  };
  const popup = { hidden: true, innerHTML: "", id: "", className: "" };
  const documentRef = {
    body: { appendChild() {} },
    querySelector(selector) { return selector === "#interlinearDictionaryPopup" && popup.id ? popup : null; },
    createElement() { return popup; }
  };
  const state = { activeDictionaryToken: null };
  const controller = factory.create({
    state,
    elements,
    translate(key) {
      return {
        dictionarySearchEmpty: "Wpisz",
        dictionarySearchCount: "Wyniki: {count}",
        dictionarySearchNoResults: "Brak"
      }[key] || key;
    },
    escapeHtml: value => String(value),
    setText(element, value) { element.textContent = value; },
    searchRows(query) { return query === "duch" ? [{ token: "ⲡⲛⲉⲩⲙⲁ" }] : []; },
    resultHtml(item) { return `<article>${item.token}</article>`; },
    detailsForToken(token) { return { token, translit: "pneuma" }; },
    cardHtml(details) { return `<div>${details.token}</div>`; },
    documentRef
  });

  controller.renderSearch();
  assert.equal(elements.dictionarySearchClear.hidden, false);
  assert.equal(elements.dictionarySearchMeta.textContent, "Wyniki: 1");
  assert.match(elements.dictionarySearchResults.innerHTML, /ⲡⲛⲉⲩⲙⲁ/);

  controller.showCard("ⲡⲛⲉⲩⲙⲁ");
  assert.equal(state.activeDictionaryToken, "ⲡⲛⲉⲩⲙⲁ");
  assert.equal(popup.hidden, false);
  assert.match(popup.innerHTML, /ⲡⲛⲉⲩⲙⲁ/);
  controller.hideCard();
  assert.equal(state.activeDictionaryToken, null);
  assert.equal(popup.hidden, true);

  controller.clearSearch();
  assert.equal(elements.dictionarySearchInput.value, "");
  assert.equal(elements.dictionarySearchInput.focusCalled, true);
});

test("dictionary controller is loaded before the application and included offline", () => {
  const html = read("index.html");
  const serviceWorker = read("sw.js");
  const release = read("tools/release.py");
  const app = read("app.js");

  assert.ok(html.indexOf("dictionary-controller.js") > html.indexOf("citation-controller.js"));
  assert.ok(html.indexOf("dictionary-controller.js") < html.indexOf("book-loader.js"));
  assert.match(serviceWorker, /\.\/dictionary-controller\.js/);
  assert.match(release, /"dictionary-controller\.js"/);
  assert.match(app, /window\.GNOSTYK_DICTIONARY_CONTROLLER/);
  assert.match(app, /dictionaryControllerFactory\.create\(\{/);
  assert.match(app, /dictionaryController\.bind\(listen\)/);
  assert.doesNotMatch(app, /function updateDictionarySearchClear/);
});

test("reader mode controller owns mode selection and control synchronization", () => {
  const factory = require("../reader-mode-controller.js");
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("reader-engine.js"), context, { filename: "reader-engine.js" });
  const listeners = [];
  const button = mode => ({
    dataset: { readerMode: mode, focusMode: mode },
    hidden: false,
    attributes: {},
    classList: {
      active: false,
      toggle(name, value) {
        if (name === "is-active") this.active = value;
      }
    },
    setAttribute(name, value) { this.attributes[name] = value; }
  });
  const polishMode = button("pl");
  const interlinearMode = button("interlinear");
  const focusMode = button("source");
  const state = { readerMode: "pl" };
  let saved = 0;
  let rendered = 0;
  const controller = factory.create({
    elements: {
      polishMode,
      interlinearMode,
      focusModeItems: [focusMode],
      focusModeToggle: { textContent: "", setAttribute() {} }
    },
    readerEngine: context.window.GNOSTYK_READER_ENGINE,
    activeBook: { readerModes: ["pl", "source", "coptic", "interlinear"] },
    getState: () => state,
    interlinearEnabled: () => false,
    saveReadingState: () => { saved += 1; },
    renderReader: () => { rendered += 1; },
    translate: key => key === "version" ? "Wersja" : key,
    setText(element, value) { element.textContent = value; },
    documentRef: {}
  });

  controller.syncControls();
  assert.equal(polishMode.classList.active, true);
  assert.equal(interlinearMode.hidden, true);
  assert.equal(focusMode.hidden, false);

  controller.bind((element, eventName, handler) => {
    if (element) listeners.push({ element, eventName, handler });
  });
  const sourceListener = listeners.find(item => item.element === focusMode && item.eventName === "click");
  sourceListener.handler({ stopPropagation() {} });
  assert.equal(state.readerMode, "source");
  assert.equal(saved, 1);
  assert.equal(rendered, 1);
});

test("reader mode controller is loaded before the application and included offline", () => {
  const html = read("index.html");
  const serviceWorker = read("sw.js");
  const release = read("tools/release.py");
  const app = read("app.js");

  assert.ok(html.indexOf("reader-mode-controller.js") > html.indexOf("dictionary-controller.js"));
  assert.ok(html.indexOf("reader-mode-controller.js") < html.indexOf("book-loader.js"));
  assert.match(serviceWorker, /\.\/reader-mode-controller\.js/);
  assert.match(release, /"reader-mode-controller\.js"/);
  assert.match(app, /window\.GNOSTYK_READER_MODE_CONTROLLER/);
  assert.match(app, /readerModeController\.syncControls\(\)/);
  assert.match(app, /readerModeController\.bind\(listen\)/);
  assert.doesNotMatch(app, /function setReaderMode/);
});

test("focus controller owns focus mode entry, exit, menu, and escape behavior", () => {
  const factory = require("../focus-controller.js");
  const listeners = [];
  const classes = new Set();
  const focus = { checked: false };
  const menu = { hidden: false };
  const toggle = {
    attributes: {},
    setAttribute(name, value) { this.attributes[name] = value; }
  };
  const documentRef = {
    body: {
      classList: {
        add(name) { classes.add(name); },
        remove(name) { classes.delete(name); },
        contains(name) { return classes.has(name); }
      }
    }
  };
  let appView = "";
  let readerPanelsClosed = 0;
  let mobileClosed = 0;
  let scrolled = 0;
  const controller = factory.create({
    elements: { focus, focusModeMenu: menu, focusModeToggle: toggle },
    setAppView(value) { appView = value; },
    closeReaderPanels() { readerPanelsClosed += 1; },
    closeMobileSheet() { mobileClosed += 1; },
    scrollToReaderText() { scrolled += 1; },
    isMobileLayout: () => true,
    documentRef,
    requestFrame(callback) { callback(); }
  });

  controller.bind((element, eventName, handler) => listeners.push({ element, eventName, handler }));
  controller.enter();
  assert.equal(appView, "reader");
  assert.equal(readerPanelsClosed, 1);
  assert.equal(focus.checked, true);
  assert.equal(classes.has("focus"), true);
  assert.equal(scrolled, 1);

  controller.handleEscape();
  assert.equal(focus.checked, false);
  assert.equal(classes.has("focus"), false);
  assert.equal(menu.hidden, true);
  assert.equal(toggle.attributes["aria-expanded"], "false");
  assert.equal(mobileClosed, 2);
  assert.equal(scrolled, 2);
  assert.ok(listeners.some(item => item.element === documentRef && item.eventName === "click"));
});

test("focus controller is loaded before the application and included offline", () => {
  const html = read("index.html");
  const serviceWorker = read("sw.js");
  const release = read("tools/release.py");
  const app = read("app.js");

  assert.ok(html.indexOf("focus-controller.js") > html.indexOf("reader-mode-controller.js"));
  assert.ok(html.indexOf("focus-controller.js") < html.indexOf("book-loader.js"));
  assert.match(serviceWorker, /\.\/focus-controller\.js/);
  assert.match(release, /"focus-controller\.js"/);
  assert.match(app, /window\.GNOSTYK_FOCUS_CONTROLLER/);
  assert.match(app, /focusController\.bind\(listen\)/);
  assert.match(app, /focusController\.handleEscape\(\)/);
  assert.doesNotMatch(app, /function enterFocusMode/);
  assert.doesNotMatch(app, /function exitFocusMode/);
});

test("localization controller owns settings labels and form placeholders", () => {
  const factory = require("../localization-controller.js");
  const option = value => ({ value, textContent: "" });
  const select = values => {
    const options = values.map(option);
    return {
      options,
      closest() { return null; },
      querySelector(selector) {
        const value = selector.match(/value="([^"]+)"/)?.[1];
        return options.find(item => item.value === value) || null;
      }
    };
  };
  const languageSetting = select(["auto", "pl", "en"]);
  const search = {};
  const notes = {};
  const languageAutoHint = {};
  let notesRefresh = 0;
  let glossaryRefresh = 0;
  let dictionaryRefresh = 0;
  const controller = factory.create({
    elements: { languageSetting, search, notes, languageAutoHint },
    currentLanguage: () => "en",
    translate: key => ({
      auto: "Auto",
      polish: "Polish",
      english: "English",
      notesPlaceholder: "Your note",
      autoLanguageHint: "Detected: {language}"
    })[key] || key,
    notesController: { refreshLanguage() { notesRefresh += 1; } },
    glossaryController: { refreshLanguage() { glossaryRefresh += 1; } },
    renderDictionarySearch() { dictionaryRefresh += 1; },
    navigatorRef: { languages: ["en-IE", "pl-PL"] }
  });

  controller.localizePlaceholders();
  controller.localizeSettings();
  assert.equal(search.placeholder, "light, Sophia, mystery");
  assert.equal(notes.placeholder, "Your note");
  assert.equal(languageSetting.options[2].textContent, "English");
  assert.equal(languageAutoHint.textContent, "Detected: en-IE, pl-PL");
  assert.equal(notesRefresh, 1);
  assert.equal(glossaryRefresh, 1);
  assert.equal(dictionaryRefresh, 1);
});

test("localization controller owns library information panels", () => {
  const factory = require("../localization-controller.js");
  const nodes = new Map();
  const node = selector => {
    const value = { textContent: "", innerHTML: "" };
    nodes.set(selector, value);
    return value;
  };
  node("#libraryInfoPanel .library-info-head h3");
  node("#libraryPrivacyPanel .library-prose > p:nth-of-type(1)");
  node("#libraryChangesPanel .library-info-head h3");
  node("#libraryToolsPanel .library-info-head h3");
  node("#dictionaryPanelTitle");
  const documentRef = {
    querySelector(selector) { return nodes.get(selector) || null; },
    querySelectorAll(selector) {
      const value = nodes.get(selector);
      return value ? [value] : [];
    },
    createElement() { return {}; },
    createTextNode(text) { return { textContent: text }; }
  };
  const controller = factory.create({
    translate: key => `translated:${key}`,
    documentRef,
    libraryVersion: "1.7.104"
  });

  controller.localizeInfoPanels();
  assert.equal(nodes.get("#libraryInfoPanel .library-info-head h3").textContent, "translated:infoTitle");
  assert.equal(nodes.get("#libraryPrivacyPanel .library-prose > p:nth-of-type(1)").innerHTML, "translated:privacyP1");
  assert.equal(nodes.get("#libraryChangesPanel .library-info-head h3").textContent, "translated:changesTitle");
  assert.equal(nodes.get("#libraryToolsPanel .library-info-head h3").textContent, "translated:toolsTitle");
  assert.equal(nodes.get("#dictionaryPanelTitle").textContent, "translated:dictionaryPanelTitle");
});

test("localization controller owns reader navigation and toolbar labels", () => {
  const factory = require("../localization-controller.js");
  const nodes = new Map();
  const node = selector => {
    const value = { textContent: "" };
    nodes.set(selector, value);
    return value;
  };
  node("#backToLibraryButton");
  node("#polishMode");
  node("#copyButton");
  node("#mobileFocusButton");
  node("#focusExit");
  const mobileSearchLabels = [{ textContent: "" }, { textContent: "" }];
  const mobileFieldLabels = [{ textContent: "" }, { textContent: "" }];
  const documentRef = {
    querySelectorAll(selector) {
      if (selector === ".mobile-panel label.mobile-search span") return mobileSearchLabels;
      if (selector === ".mobile-field > span") return mobileFieldLabels;
      const value = nodes.get(selector);
      return value ? [value] : [];
    }
  };
  const controller = factory.create({
    translate: key => `translated:${key}`,
    documentRef
  });

  controller.localizeReaderChrome();
  assert.equal(nodes.get("#backToLibraryButton").textContent, "translated:backLibrary");
  assert.equal(nodes.get("#polishMode").textContent, "translated:polishText");
  assert.equal(nodes.get("#copyButton").textContent, "translated:copyFragment");
  assert.equal(nodes.get("#mobileFocusButton").textContent, "translated:focusMode");
  assert.equal(nodes.get("#focusExit").textContent, "translated:exitFocus");
  assert.equal(mobileSearchLabels[0].textContent, "translated:searchChapters");
  assert.equal(mobileSearchLabels[1].textContent, "translated:searchAll");
  assert.equal(mobileFieldLabels[0].textContent, "translated:textMode");
  assert.equal(mobileFieldLabels[1].textContent, "translated:citationFormat");
});

test("localization controller owns global library, catalogue, settings, and footer labels", () => {
  const factory = require("../localization-controller.js");
  const nodes = new Map();
  const node = selector => {
    const value = { textContent: "" };
    nodes.set(selector, value);
    return value;
  };
  node(".library-home-copy h2");
  node("#libraryHomeToggle");
  node("#openWorkButton");
  node("#thomasDetailsPanel header h3");
  node("#settingsPanel .library-info-head h3");
  node("#exportNotesButton");
  node("#footerInfoButton");
  node(".site-footer.library-only > div:first-child p:not(.site-copyright)");
  const thomasDetailsPanel = {
    attributes: {},
    setAttribute(name, value) { this.attributes[name] = value; }
  };
  const documentRef = {
    querySelectorAll(selector) {
      const value = nodes.get(selector);
      return value ? [value] : [];
    }
  };
  const controller = factory.create({
    elements: { thomasDetailsPanel },
    translate: key => `translated:${key}`,
    documentRef
  });

  controller.localizeGlobalChrome();
  assert.equal(nodes.get(".library-home-copy h2").textContent, "translated:libraryTitle");
  assert.equal(nodes.get("#libraryHomeToggle").textContent, "translated:home");
  assert.equal(nodes.get("#openWorkButton").textContent, "translated:read");
  assert.equal(nodes.get("#thomasDetailsPanel header h3").textContent, "translated:nextTexts");
  assert.equal(nodes.get("#settingsPanel .library-info-head h3").textContent, "translated:settingsTitle");
  assert.equal(nodes.get("#exportNotesButton").textContent, "translated:exportNotes");
  assert.equal(nodes.get("#footerInfoButton").textContent, "translated:info");
  assert.equal(nodes.get(".site-footer.library-only > div:first-child p:not(.site-copyright)").textContent, "translated:footerLead");
  assert.equal(thomasDetailsPanel.attributes["aria-label"], "translated:thomasDetailsAria");
});

test("localization controller owns dynamic reader metadata, citation labels, and language switches", () => {
  const factory = require("../localization-controller.js");
  const option = value => ({ value, textContent: "" });
  const options = ["simple", "scholarly", "mead", "schwpet"].map(option);
  const citationFormat = {
    querySelector(selector) {
      const value = selector.match(/value="([^"]+)"/)?.[1];
      return options.find(item => item.value === value) || null;
    }
  };
  const nodes = new Map();
  const node = selector => {
    const value = { textContent: "", dataset: {}, querySelector() { return null; } };
    nodes.set(selector, value);
    return value;
  };
  node('[data-mobile-citation="mead"]');
  const abbreviation = node("#thomasReadingRoomAbbreviation");
  abbreviation.dataset = { i18nPl: "EwTm", i18nEn: "Gos. Thom." };
  const metaLabel = { textContent: "" };
  const metaValue = { textContent: "" };
  const meta = { querySelector(selector) { return selector === "span" ? metaLabel : metaValue; } };
  let switchesSynced = 0;
  const documentRef = {
    querySelector(selector) { return nodes.get(selector) || null; },
    querySelectorAll(selector) {
      if (selector === "[data-i18n-pl][data-i18n-en]") return [abbreviation];
      if (selector === ".work-meta article") return [meta];
      return [];
    }
  };
  const controller = factory.create({
    elements: { citationFormat },
    currentLanguage: () => "en",
    translate: key => `translated:${key}`,
    getActiveBook: () => ({ id: "gospel-of-philip", type: "logion-reader" }),
    getBookData: () => ({ pageCount: 18 }),
    bookInfo: key => `book:${key}`,
    syncLanguageSwitches() { switchesSynced += 1; },
    documentRef
  });

  controller.localizeDynamicReader();
  assert.equal(abbreviation.textContent, "Gos. Thom.");
  assert.equal(abbreviation.title, "Gospel of Thomas");
  assert.equal(metaLabel.textContent, "translated:status");
  assert.equal(metaValue.textContent, "book:status");
  assert.equal(options[2].textContent, "Section");
  assert.equal(nodes.get('[data-mobile-citation="mead"]').textContent, "Section");
  assert.equal(switchesSynced, 1);
});

test("localization controller owns active-book heading, layers, about fields, citations, and legal copy", () => {
  const factory = require("../localization-controller.js");
  const nodes = new Map();
  const node = selector => {
    const value = { textContent: "", innerHTML: "" };
    nodes.set(selector, value);
    return value;
  };
  [
    ".reader-hero h2",
    ".reader-hero .book-layer-label",
    ".mobile-book-head strong",
    "#aboutPanel h3:first-of-type",
    "#aboutPanel > p:nth-of-type(2)",
    ".legal-footer strong"
  ].forEach(node);
  const aboutRows = Array.from({ length: 8 }, () => {
    const dt = { textContent: "" };
    const dd = { textContent: "", innerHTML: "" };
    return {
      hidden: false,
      dt,
      dd,
      querySelector(selector) { return selector === "dt" ? dt : dd; }
    };
  });
  const documentRef = {
    querySelectorAll(selector) {
      if (selector === "#aboutPanel dl div") return aboutRows;
      const value = nodes.get(selector);
      return value ? [value] : [];
    }
  };
  const controller = factory.create({
    currentLanguage: () => "pl",
    translate: key => `translated:${key}`,
    getActiveBook: () => ({ id: "gospel-of-philip", title: "Ewangelia Filipa" }),
    getBookData: () => ({ title: "Fallback title" }),
    bookInfo: key => `book:${key}`,
    supportedReaderModes: () => ["pl", "source", "coptic"],
    libraryVersion: "1.7.108",
    documentRef
  });

  controller.localizeBookInfo();
  assert.equal(nodes.get(".reader-hero h2").textContent, "Ewangelia Filipa");
  assert.equal(nodes.get(".reader-hero .book-layer-label").textContent, "PL/EN/COPT");
  assert.equal(nodes.get(".mobile-book-head strong").textContent, "book:mobileMeta");
  assert.equal(nodes.get("#aboutPanel h3:first-of-type").textContent, "book:aboutTitle");
  assert.equal(aboutRows[3].dt.textContent, "book:aboutTerminologyLabel");
  assert.equal(aboutRows[3].dd.innerHTML, "book:aboutTerminologyValue");
  assert.equal(aboutRows[4].hidden, true);
  assert.equal(nodes.get("#aboutPanel > p:nth-of-type(2)").innerHTML, "book:citeSimple");
  assert.equal(nodes.get(".legal-footer strong").textContent, "book:legalTitle");
});

test("localization controller is loaded before the application and included offline", () => {
  const html = read("index.html");
  const serviceWorker = read("sw.js");
  const release = read("tools/release.py");
  const app = read("app.js");

  assert.ok(html.indexOf("localization-controller.js") > html.indexOf("focus-controller.js"));
  assert.ok(html.indexOf("localization-controller.js") < html.indexOf("book-loader.js"));
  assert.match(serviceWorker, /\.\/localization-controller\.js/);
  assert.match(release, /"localization-controller\.js"/);
  assert.match(app, /window\.GNOSTYK_LOCALIZATION_CONTROLLER/);
  assert.match(app, /localizationController\.localizeSettings\(\)/);
  assert.match(app, /localizationController\.localizePlaceholders\(\)/);
  assert.match(app, /localizationController\.localizeInfoPanels\(\)/);
  assert.match(app, /localizationController\.localizeReaderChrome\(\)/);
  assert.match(app, /localizationController\.localizeGlobalChrome\(\)/);
  assert.match(app, /localizationController\.localizeDynamicReader\(\)/);
  assert.match(app, /localizationController\.localizeBookInfo\(\)/);
  assert.doesNotMatch(app, /function localizeLibraryInfo/);
  assert.doesNotMatch(app, /function localizeContactInfo/);
  assert.doesNotMatch(app, /function localizePrivacyInfo/);
  assert.doesNotMatch(app, /function localizeDictionaryInfo/);
  assert.doesNotMatch(app, /function localizeSupportInfo/);
  assert.doesNotMatch(app, /function localizeMobileLabels/);
  assert.doesNotMatch(app, /function localizedPlaceholder/);
  assert.doesNotMatch(app, /function rawDetectedLanguage/);
  assert.doesNotMatch(app, /function localizeDataText/);
  assert.doesNotMatch(app, /function localizeMetaBlocks/);
  assert.doesNotMatch(app, /function localizeModeControls/);
  assert.doesNotMatch(app, /function localizeBookInfo/);
  assert.doesNotMatch(app, /function bookLayersLabel/);
});

test("reader engine resolves page bounds, chapters, ranges, and manuscript references", () => {
  const html = read("index.html");
  assert.ok(html.indexOf("reader-engine.js") > 0);
  assert.ok(html.indexOf("reader-engine.js") < html.indexOf("book-loader.js"));

  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("reader-engine.js"), context, { filename: "reader-engine.js" });
  const engine = context.window.GNOSTYK_READER_ENGINE;
  const data = {
    pages: [{ page: 1 }, { page: 2 }, { page: 3 }],
    chapters: [{ number: 1, page: 1 }, { number: 2, page: 3 }]
  };

  assert.equal(engine.defaultStartPage("pistis-sophia"), 48);
  assert.equal(engine.defaultStartPage("gospel-of-thomas"), 1);
  assert.equal(engine.pageByNumber(data, 0).page, 1);
  assert.equal(engine.pageByNumber(data, 99).page, 3);
  assert.equal(engine.pageByNumber(data, 2).page, 2);
  assert.equal(engine.chapterForPage(data, 2).number, 1);
  assert.equal(engine.chapterForPage(data, 3).number, 2);
  assert.equal(
    engine.rangeForChapter([{ from: 1, to: 4, title: "Range" }], { number: 3 }).title,
    "Range"
  );
  assert.deepEqual(Array.from(engine.manuscriptRefs({ text: "a |12. b |12 c |13" })), ["12", "13"]);
  assert.deepEqual(Array.from(engine.copticRefs({ page: 48, text: "opening" })), ["1"]);
  assert.deepEqual(Array.from(engine.copticRefs({ page: 22 }, true)), ["22"]);
  assert.match(read("app.js"), /window\.GNOSTYK_READER_ENGINE/);
});

test("reader navigation clamps invalid pages and stops at both book boundaries", () => {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("reader-engine.js"), context, { filename: "reader-engine.js" });
  const engine = context.window.GNOSTYK_READER_ENGINE;

  assert.equal(engine.clampPage(-8, 255), 1);
  assert.equal(engine.clampPage("12", 255), 12);
  assert.equal(engine.clampPage(12.9, 255), 12);
  assert.equal(engine.clampPage("not-a-page", 255), 1);
  assert.equal(engine.clampPage(999, 255), 255);
  assert.equal(engine.clampPage(4, 0), 1);
  assert.equal(engine.adjacentPage(1, 114, "previous"), 1);
  assert.equal(engine.adjacentPage(1, 114, "next"), 2);
  assert.equal(engine.adjacentPage(114, 114, "next"), 114);
  assert.equal(engine.adjacentPage(50, 114, -1), 49);

  const app = read("app.js");
  const controller = read("reader-controller.js");
  assert.match(app, /GNOSTYK_READER_ENGINE\.clampPage/);
  assert.match(controller, /readerEngine\.adjacentAvailablePage/);
});

test("reader mode rules reject unknown and unavailable text layers", () => {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("reader-engine.js"), context, { filename: "reader-engine.js" });
  const engine = context.window.GNOSTYK_READER_ENGINE;
  const book = { readerModes: ["pl", "source", "coptic", "interlinear", "unknown", "pl"] };

  assert.deepEqual(Array.from(engine.validReaderModes()), ["pl", "source", "coptic", "interlinear"]);
  assert.deepEqual(Array.from(engine.supportedReaderModes(book, false)), ["pl", "source", "coptic"]);
  assert.deepEqual(Array.from(engine.supportedReaderModes(book, true)), ["pl", "source", "coptic", "interlinear"]);
  assert.equal(engine.normalizeReaderMode("interlinear", book, false), "pl");
  assert.equal(engine.normalizeReaderMode("interlinear", book, true), "interlinear");
  assert.equal(engine.normalizeReaderMode("unknown", book, true), "pl");
  assert.equal(engine.normalizeReaderMode("pl", { readerModes: ["source"] }, false), "source");
  assert.equal(engine.normalizeReaderMode("source", { readerModes: [] }, false), "source");

  const app = read("app.js");
  assert.match(app, /GNOSTYK_READER_ENGINE\.supportedReaderModes/);
  assert.match(app, /GNOSTYK_READER_ENGINE\.normalizeReaderMode/);
});

test("interlinear mode renders only the active page instead of the whole book", () => {
  const app = read("app.js");
  const renderReader = app.match(/function renderReader\(\) \{[\s\S]*?\n\}\n\nfunction renderLists\(\)/)?.[0] || "";
  assert.ok(renderReader, "renderReader must exist");
  assert.doesNotMatch(renderReader, /renderThomasInterlinearContinuousText\(\)/);
  assert.doesNotMatch(renderReader, /renderPistisCopticContinuousText\(true\)/);
  assert.equal((renderReader.match(/body = interlinearPageText\(page\);/g) || []).length, 1);
  assert.match(renderReader, /plan === "active-interlinear"/);
  assert.doesNotMatch(app, /function renderThomasInterlinearContinuousText/);
  assert.doesNotMatch(app, /renderPistisCopticContinuousText\(interlinear/);
  assert.doesNotMatch(read("styles.css"), /thomas-interlinear-continuous/);
});

test("dictionary occurrences keep their book identity and route interlinear links to the correct reader", () => {
  const app = read("app.js");
  assert.match(app, /bookId:\s*source\.bookId/);
  assert.match(app, /data-occurrence-book="\$\{escapeHtml\(item\.bookId\)\}"/);
  assert.match(app, /const bookId = occurrenceButton\.dataset\.occurrenceBook \|\| activeBookId/);
  assert.match(app, /navigation\.readerUrl\(\{\s*bookId,\s*page,\s*mode: targetMode,\s*highlight: token/s);
  assert.match(app, /GNOSTYK_READER_ENGINE\.normalizeReaderMode\(\s*startupRoute\.mode \|\| persistedBookState\.mode/s);
  assert.match(app, /const startupHighlightToken = startupRoute\.highlight \|\| ""/);
});

test("reader render plan reserves interlinear mode for the active page", () => {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("reader-engine.js"), context, { filename: "reader-engine.js" });
  const plan = context.window.GNOSTYK_READER_ENGINE.renderPlan;

  for (const configuration of [
    { mode: "interlinear", isPistis: true, sidebarMode: "chapters" },
    { mode: "interlinear", isPistis: true, sidebarMode: "addenda" },
    { mode: "interlinear", isLogionReader: true },
    { mode: "interlinear" }
  ]) {
    assert.equal(plan(configuration), "active-interlinear");
  }
  assert.equal(plan({ mode: "pl", isPistis: true, sidebarMode: "addenda" }), "pistis-addenda-continuous");
  assert.equal(plan({ mode: "source", isPistis: true }), "pistis-text-continuous");
  assert.equal(plan({ mode: "coptic", isPistis: true }), "pistis-coptic-continuous");
  assert.equal(plan({ mode: "pl", isLogionReader: true }), "logion-text-continuous");
  assert.equal(plan({ mode: "coptic", isLogionReader: true }), "logion-coptic-continuous");
  assert.equal(plan({ mode: "coptic" }), "active-coptic");
  assert.equal(plan({ mode: "source" }), "active-text");
  assert.match(read("app.js"), /GNOSTYK_READER_ENGINE\.renderPlan/);
});

test("reader section rules keep Pistis Sophia addenda and chapters in sync with the page", () => {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("reader-engine.js"), context, { filename: "reader-engine.js" });
  const engine = context.window.GNOSTYK_READER_ENGINE;

  assert.equal(engine.isAddendaPage("pistis-sophia", 1), true);
  assert.equal(engine.isAddendaPage("pistis-sophia", 47), true);
  assert.equal(engine.isAddendaPage("pistis-sophia", 48), false);
  assert.equal(engine.isAddendaPage("gospel-of-thomas", 1), false);
  assert.equal(engine.tabForPage("chapters", "pistis-sophia", 20), "addenda");
  assert.equal(engine.tabForPage("addenda", "pistis-sophia", 48), "chapters");
  assert.equal(engine.tabForPage("themes", "pistis-sophia", 100), "themes");
  assert.equal(engine.tabForPage("marks", "gospel-of-thomas", 1), "marks");
  assert.equal(engine.tabForPage("chapters", "pistis-sophia", 10, 12), "addenda");
  assert.equal(engine.tabForPage("addenda", "pistis-sophia", 12, 12), "chapters");

  const app = read("app.js");
  const controller = read("reader-controller.js");
  assert.match(app, /GNOSTYK_READER_ENGINE\.isAddendaPage/);
  assert.match(controller, /readerEngine\.tabForPage/);
  assert.equal((app.match(/state\.tab = readerTabForPage\(\);/g) || []).length, 1);
  assert.match(controller, /state\.tab = tabForPage\(\)/);
});

test("reader boundary split preserves both halves of Pistis Sophia page 48", () => {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("reader-engine.js"), context, { filename: "reader-engine.js" });
  const split = context.window.GNOSTYK_READER_ENGINE.splitBoundaryText;

  const polish = split("Koniec wprowadzenia.\n\n[KSIĘGA PIERWSZA]\nPoczątek tekstu.", "[KSIĘGA PIERWSZA]");
  assert.equal(polish.introduction, "Koniec wprowadzenia.");
  assert.equal(polish.main, "[KSIĘGA PIERWSZA]\nPoczątek tekstu.");

  const english = split("End of introduction.\n[THE FIRST BOOK OF]\nOpening text.", "[THE FIRST BOOK OF]");
  assert.equal(english.introduction, "End of introduction.");
  assert.equal(english.main, "[THE FIRST BOOK OF]\nOpening text.");

  const missing = split("Complete text without a boundary", "[MISSING]");
  assert.equal(missing.introduction, "");
  assert.equal(missing.main, "Complete text without a boundary");
  const noMarker = split("Untouched text", "");
  assert.equal(noMarker.introduction, "");
  assert.equal(noMarker.main, "Untouched text");

  assert.match(read("app.js"), /GNOSTYK_READER_ENGINE\.splitBoundaryText/);
});

test("reader resolves sparse and unordered page data without relying on array indexes", () => {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("reader-engine.js"), context, { filename: "reader-engine.js" });
  const engine = context.window.GNOSTYK_READER_ENGINE;
  const data = {
    pages: [{ page: 40, text: "forty" }, { page: 10, text: "ten" }, { page: 20, text: "twenty" }],
    chapters: [{ number: 3, page: 30 }, { number: 1, page: 10 }, { number: 2, page: 20 }]
  };

  assert.equal(engine.pageByNumber(data, 20).text, "twenty");
  assert.equal(engine.pageByNumber(data, 1).text, "ten");
  assert.equal(engine.pageByNumber(data, 26).text, "twenty");
  assert.equal(engine.pageByNumber(data, 35).text, "forty");
  assert.equal(engine.pageByNumber(data, 999).text, "forty");
  assert.equal(engine.pageByNumber(data, "invalid").text, "ten");
  assert.equal(engine.chapterForPage(data, 25).number, 2);
  assert.equal(engine.chapterForPage(data, 35).number, 3);
  assert.equal(engine.chapterForPage(data, 5), null);
  assert.equal(engine.chapterForPage(data, "invalid"), null);

  const unnumbered = { pages: [{ text: "first" }, { text: "second" }] };
  assert.equal(engine.pageByNumber(unnumbered, 2).text, "second");
});

test("reader navigation moves through available sparse page numbers", () => {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("reader-engine.js"), context, { filename: "reader-engine.js" });
  const engine = context.window.GNOSTYK_READER_ENGINE;
  const data = { pages: [{ page: 40 }, { page: 10 }, { page: 20 }, { page: 20 }] };

  assert.deepEqual(Array.from(engine.availablePageNumbers(data)), [10, 20, 40]);
  assert.equal(engine.resolvePageNumber(data, 10), 10);
  assert.equal(engine.resolvePageNumber(data, 26), 20);
  assert.equal(engine.resolvePageNumber(data, 35), 40);
  assert.equal(engine.resolvePageNumber(data, "invalid"), 10);
  assert.equal(engine.adjacentAvailablePage(data, 10, "previous"), 10);
  assert.equal(engine.adjacentAvailablePage(data, 10, "next"), 20);
  assert.equal(engine.adjacentAvailablePage(data, 20, "next"), 40);
  assert.equal(engine.adjacentAvailablePage(data, 40, "next"), 40);
  assert.equal(engine.adjacentAvailablePage(data, 35, "previous"), 20);

  const controller = read("reader-controller.js");
  assert.match(controller, /readerEngine\.resolvePageNumber/);
  assert.match(controller, /readerEngine\.adjacentAvailablePage/);
  assert.match(controller, /state\.page = resolvePage\(page\)/);
});

test("reader navigation state disables controls at the first and last available page", () => {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read("reader-engine.js"), context, { filename: "reader-engine.js" });
  const navigationState = context.window.GNOSTYK_READER_ENGINE.navigationState;
  const data = { pages: [{ page: 40 }, { page: 10 }, { page: 20 }] };

  assert.deepEqual(
    JSON.parse(JSON.stringify(navigationState(data, 10))),
    { current: 10, previous: 10, next: 20, canPrevious: false, canNext: true }
  );
  assert.deepEqual(
    JSON.parse(JSON.stringify(navigationState(data, 20))),
    { current: 20, previous: 10, next: 40, canPrevious: true, canNext: true }
  );
  assert.deepEqual(
    JSON.parse(JSON.stringify(navigationState(data, 40))),
    { current: 40, previous: 20, next: 40, canPrevious: true, canNext: false }
  );
  assert.deepEqual(
    JSON.parse(JSON.stringify(navigationState({ pageCount: 3 }, 1))),
    { current: 1, previous: 1, next: 2, canPrevious: false, canNext: true }
  );

  const controller = read("reader-controller.js");
  assert.match(controller, /readerEngine\.navigationState/);
  for (const control of ["elements.prev", "elements.focusPrev", "elements.mobilePrev", "elements.next", "elements.focusNext", "elements.mobileNext"]) {
    assert.ok(controller.includes(control), `missing navigation state for ${control}`);
  }
  assert.match(controller, /aria-disabled/);
});

test("changelog starts at the current version and has no recent gaps", () => {
  const version = json("VERSION.json").version;
  const versions = [...read("CHANGELOG.md").matchAll(/^##\s+(\d+\.\d+\.\d+)\s+-/gm)].map(match => match[1]);
  assert.equal(versions[0], version);
  assert.equal(new Set(versions).size, versions.length, "duplicate changelog version");
  for (let i = 0; i < Math.min(24, versions.length - 1); i += 1) {
    const newer = versions[i].split(".").map(Number);
    const older = versions[i + 1].split(".").map(Number);
    if (newer[0] === older[0] && newer[1] === older[1]) {
      assert.equal(newer[2], older[2] + 1, `gap between ${versions[i]} and ${versions[i + 1]}`);
    }
  }
});

test("release workflow separates public milestones from the technical archive", () => {
  const release = read("tools/release.py");
  assert.match(release, /--release-type/);
  assert.match(release, /choices=\("public", "technical"\)/);
  assert.match(release, /if args\.release_type == "public"/);
  assert.match(release, /latestPublicVersion/);
  assert.match(release, /PUBLIC_CHANGELOG\.md/);
  assert.match(read("RELEASE_WORKFLOW.md"), /--release-type public/);
  const metadata = json("VERSION.json");
  assert.ok(["public", "technical"].includes(metadata.releaseType));
  assert.match(metadata.latestPublicVersion, /^\d+\.\d+\.\d+$/);
});

test("Pistis Sophia explains the Polish translation method to readers", () => {
  const html = read("index.html");
  const content = read("app-content.js");
  const app = read("app.js");
  const translation = read("books/pistis-sophia/polish-translations.js");
  const metadata = json("books/pistis-sophia/book.json");

  for (const label of ["Porównanie", "Metoda", "Kontrola terminologii"]) {
    assert.match(html, new RegExp(`<dt>${label}<\\/dt>`), `missing reader-facing section: ${label}`);
  }
  assert.match(html, /Violet MacDermot/);
  assert.match(html, /automatyczne testy pilnują zatwierdzonych form/i);
  assert.match(translation, /METODA POLSKIEGO PRZEKŁADU/);
  assert.match(translation, /automatycznie sprawdzane w kolejnych wersjach/);
  assert.match(metadata.translationBasis, /Mead.*MacDermot.*koptyjsk/i);
  assert.match(metadata.translationMethod, /automatycznie sprawdzane/i);
  assert.match(html, /O przekładzie <small>· pełny opis źródeł<\/small>/);
  assert.match(content, /aboutTitle: "O przekładzie · pełny opis źródeł"/);
  assert.match(content, /aboutComparisonLabel: "Porównanie"/);
  assert.match(content, /aboutTerminologyLabel: "Kontrola terminologii"/);
  assert.match(content, /Violet MacDermot/);
  assert.match(read("localization-controller.js"), /aboutComparisonLabel/);
  assert.match(read("localization-controller.js"), /aboutTerminologyLabel/);
  assert.match(read("URUCHOM_1.7.3_WINDOWS.cmd"), /%~dp0index\.html/);
});

test("Pistis Sophia addenda include the bilingual translation-comparison article", () => {
  const content = read("app-content.js");
  const app = read("app.js");
  const styles = read("styles.css");

  for (const required of [
    "Dlaczego przekłady Pistis Sophii różnią się od siebie?",
    "Why do translations of Pistis Sophia differ?",
    "Ciągłą podstawą naszej polskiej wersji jest publiczno-domenowe wydanie Meada z 1921 roku.",
    "Nie jest to niezależna edycja krytyczna tekstu koptyjskiego.",
    "Światłość",
    "Misterium",
    "Skarbiec Światłości",
    "Całość"
  ]) {
    assert.match(content, new RegExp(required.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }

  assert.match(app, /id="addenda-translation-comparison"/);
  assert.match(app, /editorialArticleButtonHtml\("translationComparisonArticle", "translation-comparison"\)/);
  assert.match(app, /translationComparisonArticleButtonHtml\(\)/);
  assert.match(app, /class="translation-term-list"/);
  assert.match(app, /class="translation-term-card"/);
  assert.match(app, /class="translation-term-choice"/);
  assert.match(app, /class="translation-term-reason"/);
  assert.doesNotMatch(app, /class="translation-comparison-table"/);
  assert.match(styles, /\.translation-term-list\s*\{[^}]*display:\s*grid/s);
  assert.match(styles, /\.translation-term-card\s*\{[^}]*border-radius:\s*12px/s);
  assert.match(styles, /\.translation-term-reason p\s*\{[^}]*overflow-wrap:\s*break-word/s);
});

test("Reading Room has its own navigation panel and Home shows only the newest article", () => {
  const html = read("index.html");
  const app = read("app.js");
  const articlesController = read("articles-controller.js");
  const libraryController = read("library-controller.js");
  const styles = read("styles.css");

  assert.match(html, /id="homeReadingRoomTitle"[^>]*>Czytelnia</);
  const readingRoomToggle = html.match(/<button[^>]+id="libraryReadingRoomToggle"[\s\S]*?<\/button>/)?.[0] || "";
  assert.match(readingRoomToggle, />Czytelnia<\/span>/);
  assert.doesNotMatch(readingRoomToggle, /material-symbols-rounded|menu_book/);
  assert.match(html, /id="libraryReadingRoomPanel"/);
  assert.match(html, /data-nav-section="reading-room"/);
  const homePanel = html.match(/id="libraryHomePanel"[\s\S]*?<\/section>\s*<section[^>]+id="libraryReadingRoomPanel"/)?.[0] || "";
  assert.match(homePanel, /data-open-article="philip-translation"/);
  assert.doesNotMatch(homePanel, /data-open-article="thomas-translation"/);
  assert.doesNotMatch(homePanel, /data-open-article="translation-comparison"/);
  const readingRoomPanel = html.match(/<section[^>]+id="libraryReadingRoomPanel"[\s\S]*?<\/section>/)?.[0] || "";
  assert.match(readingRoomPanel, /data-open-article="philip-translation"/);
  assert.match(readingRoomPanel, /data-open-article="thomas-translation"/);
  assert.match(readingRoomPanel, /data-open-article="translation-comparison"/);
  assert.equal((readingRoomPanel.match(/<span class="material-symbols-rounded">menu_book<\/span>/g) || []).length, 3);
  assert.doesNotMatch(readingRoomPanel, /<span class="material-symbols-rounded">history_edu<\/span>/);
  assert.ok(
    readingRoomPanel.indexOf('data-open-article="philip-translation"') < readingRoomPanel.indexOf('data-open-article="thomas-translation"')
      && readingRoomPanel.indexOf('data-open-article="thomas-translation"') < readingRoomPanel.indexOf('data-open-article="translation-comparison"'),
    "newest article must appear first in the Reading Room"
  );
  assert.match(libraryController, /"reading-room": "libraryReadingRoomPanel"/);
  assert.match(libraryController, /activeSection === "settings"/);
  assert.match(app, /libraryController\.setSection\(section\)/);
  assert.match(articlesController, /"translation-comparison": Object\.freeze\(\{\s*bookId: "pistis-sophia"/s);
  assert.match(articlesController, /navigation\.articleUrl\(article\.bookId, normalizedId/);
  assert.match(app, /articlesController\.openStartup\(startupRoute\.article\)/);
  assert.match(styles, /\.home-reading-room/);
  assert.match(styles, /\.home-article-card/);
  assert.match(styles, /\.reading-room-article-list/);
  assert.match(
    styles,
    /\.home-article-copy h4\s*\{[^}]*font-family:\s*"Segoe UI",\s*system-ui,\s*-apple-system,\s*BlinkMacSystemFont,\s*sans-serif;/s
  );
  assert.match(
    styles,
    /\.translation-comparison-article h2\s*\{[^}]*font-family:\s*"Segoe UI",\s*system-ui,\s*-apple-system,\s*BlinkMacSystemFont,\s*sans-serif;/s
  );
});

test("Gospel of Thomas has a bilingual translation article in Addenda and the Reading Room", () => {
  const content = read("app-content.js");
  const app = read("app.js");
  const articlesController = read("articles-controller.js");
  const html = read("index.html");

  for (const required of [
    "Między słowem a interpretacją. Jak tłumaczymy Ewangelię Tomasza",
    "Between wording and interpretation: How we translate the Gospel of Thomas",
    "Podstawą jest koptyjski tekst kodeksu",
    "pięć drzew w Raju",
    "Żyjący",
    "Całość",
    "Nie tłumaczyliśmy jednak polskiego tekstu z wersji angielskiej.",
    "Albertynę Dembską i ks. Wincentego Myszora",
    "Starowieyski był redaktorem tomu, nie tłumaczem tej Ewangelii",
    "Konkretne różnice na przykładzie polskich przekładów"
  ]) {
    assert.match(content, new RegExp(required.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }

  assert.match(html, /data-open-article="thomas-translation"/);
  assert.match(app, /id="addenda-thomas-translation"/);
  assert.match(app, /data-addenda-article="\$\{escapeHtml\(articleId\)\}"/);
  assert.match(articlesController, /"thomas-translation": Object\.freeze\(\{\s*bookId: "gospel-of-thomas"/s);
  assert.match(articlesController, /anchor: "#addenda-thomas-translation"/);
  assert.match(app, /articlesController\.openStartup\(startupRoute\.article\)/);
  assert.match(app, /return "thomas-addenda"/);
});

test("Gospel of Philip has a bilingual translation article with guarded book-specific routing", () => {
  const content = read("app-content.js");
  const app = read("app.js");
  const articlesController = read("articles-controller.js");
  const html = read("index.html");

  for (const required of [
    "Obraz, misterium i zjednoczenie. Jak tłumaczymy Ewangelię Filipa",
    "Image, mystery, and union: How we translate the Gospel of Philip",
    "NHC II,3, 51,29–86,20",
    "ⲧⲁⲙⲓⲉ",
    "ⲡⲉⲧⲟⲛϩ",
    "ⲛⲩⲙⲫⲱⲛ",
    "ⲭⲣⲉⲓⲥⲙⲁ",
    "ϩⲓⲕⲱⲛ",
    "ⲅⲛⲱⲥⲓⲥ",
    "Warstwa koptyjska i polski przekład są udostępniane na licencji CC BY-SA 4.0."
  ]) {
    assert.match(content, new RegExp(required.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }

  assert.match(html, /data-open-article="philip-translation"/);
  assert.match(app, /id="addenda-philip-translation"/);
  assert.match(app, /editorialArticleContent\("philipTranslationArticle"\)/);
  assert.match(articlesController, /"philip-translation": Object\.freeze\(\{\s*bookId: "gospel-of-philip"/s);
  assert.match(articlesController, /anchor: "#addenda-philip-translation"/);
  assert.match(app, /articlesController\.openStartup\(startupRoute\.article\)/);
  assert.match(app, /return "philip-addenda"/);
  assert.match(app, /activeBook\?\.id === "gospel-of-philip" \|\| activeBookId === "gospel-of-philip"/);
});

test("release guard runs the complete Pistis Sophia translation checker", () => {
  const guard = read("tools/check-pistis-translation.js");
  const release = read("tools/release.py");
  assert.match(guard, /source\.pageCount/);
  assert.match(guard, /polish-translations\.js/);
  assert.match(guard, /data-pistis-text-page/);
  assert.match(release, /check-pistis-translation\.js/);
  assert.match(read("package.json"), /test:translation/);
});

test("Gospel of Thomas importer preserves NHC II,2 manuscript page and line numbering", () => {
  const importer = read("books/gospel-of-thomas/coptic-data.js");
  assert.match(importer, /function manuscriptWordRefs\(doc\)/);
  assert.match(importer, /name === "pb"/);
  assert.match(importer, /name === "lb"/);
  assert.match(importer, /`NHC II,2 \$\{group\.manuscriptPage\},\$\{group\.line\}`/);
  assert.match(importer, /bookTitle: "Ewangelia Tomasza · Nag Hammadi Codex II,2"/);
  assert.match(importer, /const wordRefs = manuscriptWordRefs\(doc\)/);
  assert.match(importer, /sectionEntries\(section, n, wordRefs\)/);
});

test("Gospel of Philip has the complete Coptic NHC II,3 layer in all 18 sections", () => {
  const vm = require("node:vm");
  const context = { window: { GNOSTYK_BOOK_MODULES: {} } };
  vm.runInNewContext(read("books/gospel-of-philip/coptic-data.js"), context);
  const coptic = context.window.GNOSTYK_BOOK_MODULES["gospel-of-philip"].coptic;
  const entries = Object.values(coptic.pages).flat();
  const book = JSON.parse(read("books/gospel-of-philip/book.json"));

  assert.equal(Object.keys(coptic.pages).length, 18);
  assert.equal(entries.length, 1236);
  assert.equal(entries[0].ref, "NHC II,3 51,29");
  assert.equal(entries.at(-1).ref, "NHC II,3 86,20");
  assert.match(entries[0].text, /ⲟⲩϩⲉⲃⲣⲁⲓⲟⲥ/);
  assert.match(entries.at(-1).text, /ⲡⲕⲁⲧⲁ ⲫⲓⲗⲓⲡⲡⲟⲥ/);
  assert.deepEqual(Array.from(book.readerModes), ["pl", "source", "coptic", "interlinear"]);
  assert.match(coptic.meta.note, /Wszystkie 57 bloków różnic/);
  assert.match(coptic.meta.note, /9 miejsc literowych zweryfikowano/);
  assert.match(coptic.meta.license, /CC BY-SA 4\.0/);
  const verifiedReadings = new Map(entries.map((entry) => [entry.ref, entry.text]));
  assert.match(verifiedReadings.get("NHC II,3 56,2"), /ⲙ̅\?ⲡⲣ̅ϫⲓⲟⲩ<ⲉ>/);
  assert.match(verifiedReadings.get("NHC II,3 58,15"), /ⲉⲡ<ⲣ̅>ⲣⲟ/);
  assert.match(verifiedReadings.get("NHC II,3 62,3"), /ⲇ<ⲉ>/);
  assert.match(verifiedReadings.get("NHC II,3 62,21"), /<ⲁⲛ>/);
  assert.match(verifiedReadings.get("NHC II,3 66,6"), /ⲥⲛⲁⲟⲙ<ⲕ>ⲕ/);
  assert.match(verifiedReadings.get("NHC II,3 67,7"), /<ⲧⲉ>ϥ/);
  assert.match(verifiedReadings.get("NHC II,3 67,21"), /ⲁ<ⲛⲉⲛⲧⲁ>ⲩ/);
  assert.match(verifiedReadings.get("NHC II,3 72,34"), /ⲇⲓⲕ\(ⲁⲓ\)-/);
  assert.match(verifiedReadings.get("NHC II,3 80,5"), /ϩⲱⲥ <ⲥ>ⲙⲟⲕϩ/);
});

test("Gospel of Philip has a complete direct Polish translation from Coptic", () => {
  const context = { window: {} };
  vm.runInNewContext(read("books/gospel-of-philip/data.js"), context);
  const philip = context.window.GNOSTYK_BOOK_MODULES["gospel-of-philip"].data;
  const decisions = JSON.parse(read("books/gospel-of-philip/translation-decisions.json"));
  assert.equal(philip.pages.length, 18);
  assert.equal(decisions.status, "complete");
  for (const page of philip.pages) {
    assert.ok(page.polish.length > 100, `section ${page.page} has Polish text`);
    assert.match(page.source, /Przekład bezpośrednio z koptyjskiego NHC II,3/);
    assert.doesNotMatch(page.source, /oparty na wersji Mattisona/);
  }
  assert.doesNotMatch(philip.pages[15].polish, /\n\nPrzede wszystkim[\s\S]*\n\nPrzede wszystkim/);
  assert.match(philip.pages[17].polish, /Tu kończy się Ewangelia Filipa\./);
});

test("Gospel of Philip exposes separate PL, EN and COPT rights statements", () => {
  const context = { window: {} };
  vm.runInNewContext(read("books/gospel-of-philip/data.js"), context);
  const philip = context.window.GNOSTYK_BOOK_MODULES["gospel-of-philip"].data;
  const book = JSON.parse(read("books/gospel-of-philip/book.json"));
  const library = JSON.parse(read("library.json"));
  const catalogPhilip = library.works.find((item) => item.id === "gospel-of-philip");
  const appContent = read("app-content.js");

  assert.match(philip.metadata.polishSource, /Dariusz Kaniewski.*CC BY-SA 4\.0/);
  assert.match(philip.metadata.englishSource, /Mark M\. Mattison.*public-domain/);
  assert.match(philip.metadata.copticSource, /Martijn Linssen.*TheoDoor/);
  assert.equal(philip.metadata.copticLicense, "CC BY-SA 4.0");
  assert.equal(philip.metadata.status, "full-pl-en-coptic");
  assert.match(book.sourceRights, /PL:.*CC BY-SA 4\.0.*EN:.*domena publiczna.*COPT:.*CC BY-SA 4\.0/);
  assert.match(catalogPhilip.sourceRights, /PL: CC BY-SA 4\.0; EN.*domena publiczna; COPT.*CC BY-SA 4\.0/);
  assert.match(appContent, /PL i COPT: CC BY-SA 4\.0 · EN: domena publiczna/);
  assert.match(appContent, /PL and COPT: CC BY-SA 4\.0 · EN: public domain/);
  assert.match(read("PHILIP_RIGHTS_AND_ATTRIBUTION.md"), /Zalecana atrybucja/);
});

test("About translation controls scroll the opened panel to the start of its text", () => {
  const app = read("app.js");
  assert.match(app, /function scrollToAboutText\(\)\s*\{\s*els\.aboutPanel\?\.scrollIntoView\(\{\s*behavior: "smooth",\s*block: "start"/s);
  assert.match(app, /listen\(els\.aboutToggle, "click", \(\) => \{\s*setReaderPanel\("about"\);\s*if \(state\.aboutOpen\) requestAnimationFrame\(scrollToAboutText\);/s);
  assert.match(app, /listen\(els\.mobileAbout, "click", \(\) => \{\s*closeMobileSheet\(\);\s*setReaderPanel\("about"\);\s*if \(state\.aboutOpen\) requestAnimationFrame\(scrollToAboutText\);/s);
});
