(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GNOSTYK_READER_MODE_CONTROLLER = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  function create(options = {}) {
    const {
      elements = {},
      readerEngine,
      activeBook = {},
      getState = () => null,
      interlinearEnabled = () => false,
      saveReadingState = () => {},
      renderReader = () => {},
      translate = key => key,
      setText = (element, value) => {
        if (element) element.textContent = value;
      },
      setHidden = (element, hidden) => {
        if (element) element.hidden = hidden;
      },
      documentRef = typeof document !== "undefined" ? document : null
    } = options;

    if (!readerEngine) {
      throw new Error("Reader mode controller requires readerEngine");
    }

    const validModes = readerEngine.validReaderModes();

    function supportedModes() {
      return readerEngine.supportedReaderModes(activeBook, interlinearEnabled());
    }

    function normalizeMode(mode) {
      return readerEngine.normalizeReaderMode(mode, activeBook, interlinearEnabled());
    }

    function updateButton(button, mode, modes, activeMode) {
      if (!button) return;
      button.hidden = !modes.includes(mode);
      button.classList.toggle("is-active", activeMode === mode);
      button.setAttribute("aria-pressed", String(activeMode === mode));
    }

    function syncControls() {
      const state = getState();
      if (!state) return;
      const modes = supportedModes();
      [
        [elements.polishMode, "pl"],
        [elements.sourceMode, "source"],
        [elements.copticMode, "coptic"],
        [elements.interlinearMode, "interlinear"],
        [elements.mobilePolishMode, "pl"],
        [elements.mobileSourceMode, "source"],
        [elements.mobileCopticMode, "coptic"],
        [elements.mobileInterlinearMode, "interlinear"]
      ].forEach(([button, mode]) => updateButton(button, mode, modes, state.readerMode));

      setText(elements.focusModeToggle, translate("version"));
      elements.focusModeItems?.forEach(button => {
        const mode = button.dataset.focusMode;
        button.hidden = !modes.includes(mode);
        button.classList.toggle("is-active", mode === state.readerMode);
      });
    }

    function setMode(mode) {
      const state = getState();
      if (!state) return null;
      state.readerMode = normalizeMode(mode);
      saveReadingState();
      renderReader();
      return state.readerMode;
    }

    function closeFocusMenu() {
      setHidden(elements.focusModeMenu, true);
      elements.focusModeToggle?.setAttribute("aria-expanded", "false");
    }

    function bind(listen) {
      [
        [elements.polishMode, "pl"],
        [elements.sourceMode, "source"],
        [elements.copticMode, "coptic"],
        [elements.interlinearMode, "interlinear"],
        [elements.mobilePolishMode, "pl"],
        [elements.mobileSourceMode, "source"],
        [elements.mobileCopticMode, "coptic"],
        [elements.mobileInterlinearMode, "interlinear"]
      ].forEach(([button, mode]) => listen(button, "click", () => setMode(mode)));

      listen(elements.focusModeToggle, "click", event => {
        event.stopPropagation();
        const isOpen = !elements.focusModeMenu?.hidden;
        setHidden(elements.focusModeMenu, isOpen);
        elements.focusModeToggle?.setAttribute("aria-expanded", String(!isOpen));
      });
      elements.focusModeItems?.forEach(button => {
        listen(button, "click", event => {
          event.stopPropagation();
          setMode(button.dataset.focusMode);
          closeFocusMenu();
        });
      });

      listen(documentRef, "click", event => {
        const button = event.target?.closest?.("[data-reader-mode]");
        if (!button || !validModes.includes(button.dataset.readerMode)) return;
        event.preventDefault();
        setMode(button.dataset.readerMode);
      });
    }

    return Object.freeze({
      bind,
      closeFocusMenu,
      normalizeMode,
      setMode,
      supportedModes,
      syncControls
    });
  }

  return Object.freeze({ create });
});
