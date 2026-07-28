(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GNOSTYK_LIBRARY_CONTROLLER = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const SECTIONS = Object.freeze([
    "home",
    "reading-room",
    "books",
    "info",
    "contact",
    "privacy",
    "changes",
    "help",
    "dictionary",
    "tools",
    "settings",
    "support"
  ]);

  const PANEL_KEYS = Object.freeze({
    home: "libraryHomePanel",
    "reading-room": "libraryReadingRoomPanel",
    books: "libraryBooksPanel",
    info: "libraryInfoPanel",
    contact: "libraryContactPanel",
    privacy: "libraryPrivacyPanel",
    changes: "libraryChangesPanel",
    help: "libraryHelpPanel",
    dictionary: "libraryDictionaryPanel",
    tools: "libraryToolsPanel",
    settings: "settingsPanel",
    support: "librarySupportPanel"
  });

  const TOGGLE_KEYS = Object.freeze({
    home: "libraryHomeToggle",
    "reading-room": "libraryReadingRoomToggle",
    books: "libraryBooksToggle",
    info: "libraryInfoToggle",
    contact: "libraryContactToggle",
    privacy: "libraryPrivacyToggle",
    changes: "libraryChangesToggle",
    help: "libraryHelpToggle",
    dictionary: "libraryDictionaryToggle",
    tools: "libraryToolsToggle",
    settings: "librarySettingsToggle",
    support: "librarySupportToggle"
  });

  function normalizeSection(section) {
    return SECTIONS.includes(section) ? section : "home";
  }

  function create(options) {
    const {
      elements,
      state,
      stateStore,
      navigation,
      activeBookId,
      defaultStartPageForBook,
      setAppView,
      closeReaderPanels,
      closeMobileSheet,
      goToPage,
      updateVisitCounter,
      requestFrame = callback => requestAnimationFrame(callback),
      documentRef = document,
      windowRef = window
    } = options;

    function setSection(section) {
      const activeSection = normalizeSection(section);
      for (const name of SECTIONS) {
        const active = name === activeSection;
        const panel = elements[PANEL_KEYS[name]];
        const toggle = elements[TOGGLE_KEYS[name]];
        if (panel) panel.hidden = !active;
        toggle?.classList.toggle("is-active", active);
        toggle?.setAttribute("aria-expanded", String(active));
      }
      state.settingsOpen = activeSection === "settings";
      const target = elements[PANEL_KEYS[activeSection]];
      if (state.view !== "reader") {
        requestFrame(() => target?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
      }
      return activeSection;
    }

    function returnToLibrary() {
      windowRef.history.replaceState({}, "", navigation.libraryUrl("books", windowRef.location.href).toString());
      setAppView("library");
      closeReaderPanels();
      closeMobileSheet();
      setSection("books");
      documentRef.querySelector(".library-home")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function goHome() {
      windowRef.history.replaceState({}, "", navigation.libraryUrl("home", windowRef.location.href).toString());
      setAppView("library");
      closeReaderPanels();
      closeMobileSheet();
      setSection("home");
      updateVisitCounter();
      documentRef.querySelector(".library-home")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function openWork(workId = "pistis-sophia", openOptions = {}) {
      const moduleId = navigation.normalizeBookId(workId);
      const targetPage = openOptions.preservePage
        ? String(stateStore.bookState(moduleId).page || 1)
        : String(defaultStartPageForBook(moduleId));
      stateStore.updateReader(moduleId, {
        page: targetPage,
        activeBook: moduleId,
        lastWork: moduleId
      });
      stateStore.updateInterface({ view: "reader" });
      const targetUrl = navigation.readerUrl({ bookId: moduleId, page: targetPage }, windowRef.location.href);
      if (moduleId !== activeBookId) {
        windowRef.location.href = targetUrl.toString();
        return;
      }
      windowRef.history.replaceState({}, "", targetUrl.toString());
      setAppView("reader");
      goToPage(Number(targetPage) || 1, { scrollToText: true });
    }

    function continueLastWork() {
      const current = stateStore.current();
      const lastWork = current.reader.lastWork || current.reader.activeBook || "pistis-sophia";
      openWork(lastWork, { preservePage: true });
    }

    return Object.freeze({
      setSection,
      returnToLibrary,
      goHome,
      openWork,
      continueLastWork
    });
  }

  return Object.freeze({
    create,
    normalizeSection,
    sections: SECTIONS,
    panelKeys: PANEL_KEYS,
    toggleKeys: TOGGLE_KEYS
  });
});
