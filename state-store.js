(function initializeStateStore(global) {
  const SCHEMA_VERSION = 2;
  const STATE_KEY = "gnostyk.state.v2";
  const DEFAULT_BOOK = "pistis-sophia";

  function isObject(value) {
    return Boolean(value) && typeof value === "object" && !Array.isArray(value);
  }

  function safeJsonRead(storage, key, fallback, validator = () => true) {
    try {
      const raw = storage.getItem(key);
      if (raw === null || raw === "") return fallback;
      const parsed = JSON.parse(raw);
      return validator(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function numericPage(value, fallback = 1) {
    const page = Number(value);
    return Number.isFinite(page) && page > 0 ? page : fallback;
  }

  function normalizeMarks(value) {
    if (!Array.isArray(value)) return [];
    return [...new Set(value.map(item => Number(item)).filter(item => Number.isFinite(item) && item > 0))];
  }

  function normalizeNotes(value) {
    if (!isObject(value)) return {};
    return Object.fromEntries(
      Object.entries(value)
        .filter(([, note]) => typeof note === "string")
        .map(([page, note]) => [String(page), note])
    );
  }

  function defaultState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      interface: {
        view: "library",
        language: null,
        settings: {},
        citationFormat: "simple"
      },
      reader: {
        activeBook: DEFAULT_BOOK,
        lastWork: DEFAULT_BOOK,
        lastPageByBook: {},
        modeByBook: {}
      },
      userData: {
        bookmarksByBook: {},
        notesByBook: {},
        customGlosses: {}
      }
    };
  }

  function normalizeState(value) {
    const base = defaultState();
    if (!isObject(value)) return base;
    const interfaceState = isObject(value.interface) ? value.interface : {};
    const reader = isObject(value.reader) ? value.reader : {};
    const userData = isObject(value.userData) ? value.userData : {};
    const lastPageByBook = isObject(reader.lastPageByBook) ? reader.lastPageByBook : {};
    const modeByBook = isObject(reader.modeByBook) ? reader.modeByBook : {};
    const bookmarksByBook = isObject(userData.bookmarksByBook) ? userData.bookmarksByBook : {};
    const notesByBook = isObject(userData.notesByBook) ? userData.notesByBook : {};

    return {
      schemaVersion: SCHEMA_VERSION,
      interface: {
        view: ["library", "reader"].includes(interfaceState.view) ? interfaceState.view : base.interface.view,
        language: ["pl", "en"].includes(interfaceState.language) ? interfaceState.language : null,
        settings: isObject(interfaceState.settings) ? interfaceState.settings : {},
        citationFormat: typeof interfaceState.citationFormat === "string"
          ? interfaceState.citationFormat
          : base.interface.citationFormat
      },
      reader: {
        activeBook: typeof reader.activeBook === "string" ? reader.activeBook : base.reader.activeBook,
        lastWork: typeof reader.lastWork === "string" ? reader.lastWork : base.reader.lastWork,
        lastPageByBook: Object.fromEntries(
          Object.entries(lastPageByBook).map(([bookId, page]) => [bookId, numericPage(page)])
        ),
        modeByBook: Object.fromEntries(
          Object.entries(modeByBook).filter(([, mode]) => typeof mode === "string")
        )
      },
      userData: {
        bookmarksByBook: Object.fromEntries(
          Object.entries(bookmarksByBook).map(([bookId, marks]) => [bookId, normalizeMarks(marks)])
        ),
        notesByBook: Object.fromEntries(
          Object.entries(notesByBook).map(([bookId, notes]) => [bookId, normalizeNotes(notes)])
        ),
        customGlosses: isObject(userData.customGlosses) ? userData.customGlosses : {}
      }
    };
  }

  function migrateLegacy(storage, activeBookId) {
    const bookId = activeBookId || storage.getItem("gnostyk.activeBook") || DEFAULT_BOOK;
    const migrated = defaultState();
    const settings = safeJsonRead(storage, "ps.settings", {}, isObject);
    const marks = safeJsonRead(storage, "ps.marks", [], Array.isArray);
    const notes = safeJsonRead(storage, "ps.notes", {}, isObject);
    const glosses = safeJsonRead(storage, "ps.copticGlosses", {}, isObject);
    const language = storage.getItem("ps.interfaceLanguage");
    const view = storage.getItem("ps.view");
    const mode = storage.getItem("ps.readerMode");
    const lastWork = storage.getItem("gnostyk.lastWork") || bookId;
    const legacyPage = storage.getItem(`gnostyk.lastPage.${bookId}`)
      || storage.getItem("ps.lastPage");

    migrated.interface.view = ["library", "reader"].includes(view) ? view : "library";
    migrated.interface.language = ["pl", "en"].includes(language) ? language : null;
    migrated.interface.settings = settings;
    migrated.interface.citationFormat = storage.getItem("ps.citationFormat") || "simple";
    migrated.reader.activeBook = bookId;
    migrated.reader.lastWork = lastWork;
    if (legacyPage !== null) migrated.reader.lastPageByBook[bookId] = numericPage(legacyPage);
    if (mode) migrated.reader.modeByBook[bookId] = mode;
    if (marks.length) migrated.userData.bookmarksByBook[bookId] = normalizeMarks(marks);
    if (Object.keys(notes).length) migrated.userData.notesByBook[bookId] = normalizeNotes(notes);
    migrated.userData.customGlosses = glosses;
    return migrated;
  }

  function createStateStore(storage) {
    let state = null;

    function write() {
      storage.setItem(STATE_KEY, JSON.stringify(state));
    }

    function load(activeBookId) {
      const stored = safeJsonRead(
        storage,
        STATE_KEY,
        null,
        value => isObject(value) && value.schemaVersion === SCHEMA_VERSION
      );
      state = stored ? normalizeState(stored) : migrateLegacy(storage, activeBookId);
      write();
      return state;
    }

    function current() {
      return state || load();
    }

    function bookState(bookId) {
      const value = current();
      return {
        page: value.reader.lastPageByBook[bookId],
        mode: value.reader.modeByBook[bookId],
        bookmarks: [...(value.userData.bookmarksByBook[bookId] || [])],
        notes: { ...(value.userData.notesByBook[bookId] || {}) }
      };
    }

    function updateInterface(patch) {
      state.interface = { ...current().interface, ...patch };
      if (patch.view !== undefined) storage.setItem("ps.view", patch.view);
      if (patch.language !== undefined) {
        if (patch.language) storage.setItem("ps.interfaceLanguage", patch.language);
        else storage.removeItem("ps.interfaceLanguage");
      }
      if (patch.settings !== undefined) storage.setItem("ps.settings", JSON.stringify(state.interface.settings));
      if (patch.citationFormat !== undefined) storage.setItem("ps.citationFormat", patch.citationFormat);
      write();
    }

    function updateReader(bookId, patch) {
      const value = current();
      if (patch.page !== undefined) value.reader.lastPageByBook[bookId] = numericPage(patch.page);
      if (patch.mode !== undefined) value.reader.modeByBook[bookId] = patch.mode;
      if (patch.activeBook) value.reader.activeBook = patch.activeBook;
      if (patch.lastWork) value.reader.lastWork = patch.lastWork;
      if (patch.page !== undefined) {
        storage.setItem(`gnostyk.lastPage.${bookId}`, String(value.reader.lastPageByBook[bookId]));
        storage.setItem("ps.lastPage", String(value.reader.lastPageByBook[bookId]));
      }
      if (patch.mode !== undefined) storage.setItem("ps.readerMode", patch.mode);
      if (patch.activeBook) storage.setItem("gnostyk.activeBook", patch.activeBook);
      if (patch.lastWork) storage.setItem("gnostyk.lastWork", patch.lastWork);
      write();
    }

    function saveBookmarks(bookId, marks) {
      current().userData.bookmarksByBook[bookId] = normalizeMarks(marks);
      storage.setItem("ps.marks", JSON.stringify(current().userData.bookmarksByBook[bookId]));
      write();
    }

    function saveNotes(bookId, notes) {
      current().userData.notesByBook[bookId] = normalizeNotes(notes);
      storage.setItem("ps.notes", JSON.stringify(current().userData.notesByBook[bookId]));
      write();
    }

    function saveCustomGlosses(glosses) {
      current().userData.customGlosses = isObject(glosses) ? glosses : {};
      storage.setItem("ps.copticGlosses", JSON.stringify(current().userData.customGlosses));
      write();
    }

    return {
      key: STATE_KEY,
      schemaVersion: SCHEMA_VERSION,
      safeJsonRead: (key, fallback, validator) => safeJsonRead(storage, key, fallback, validator),
      load,
      current,
      bookState,
      updateInterface,
      updateReader,
      saveBookmarks,
      saveNotes,
      saveCustomGlosses
    };
  }

  global.GNOSTYK_CREATE_STATE_STORE = createStateStore;
  global.GNOSTYK_STATE_STORE = createStateStore(global.GNOSTYK_STORAGE);
})(window);
