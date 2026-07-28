(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GNOSTYK_FOCUS_CONTROLLER = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  function create(options = {}) {
    const {
      elements = {},
      setAppView = () => {},
      closeReaderPanels = () => {},
      closeMobileSheet = () => {},
      scrollToReaderText = () => {},
      isMobileLayout = () => false,
      setChecked = (element, checked) => {
        if (element) element.checked = checked;
      },
      setHidden = (element, hidden) => {
        if (element) element.hidden = hidden;
      },
      documentRef = typeof document !== "undefined" ? document : null,
      requestFrame = callback => requestAnimationFrame(callback)
    } = options;

    function closeModeMenu() {
      setHidden(elements.focusModeMenu, true);
      elements.focusModeToggle?.setAttribute("aria-expanded", "false");
    }

    function enter() {
      setAppView("reader");
      closeReaderPanels();
      closeMobileSheet();
      setChecked(elements.focus, true);
      documentRef?.body?.classList.add("focus");
      requestFrame(scrollToReaderText);
    }

    function exit() {
      setChecked(elements.focus, false);
      closeModeMenu();
      documentRef?.body?.classList.remove("focus");
      if (isMobileLayout()) {
        closeMobileSheet();
        requestFrame(scrollToReaderText);
      }
    }

    function handleEscape() {
      closeModeMenu();
      if (documentRef?.body?.classList.contains("focus")) exit();
    }

    function bind(listen) {
      listen(elements.mobileFocus, "click", enter);
      listen(elements.focus, "change", event => {
        if (event.target.checked) enter();
        else exit();
      });
      listen(elements.focusExit, "click", exit);
      listen(documentRef, "click", event => {
        if (elements.focusModeMenu?.hidden) return;
        if (event.target.closest(".focus-mode-field")) return;
        closeModeMenu();
      });
    }

    return {
      bind,
      enter,
      exit,
      closeModeMenu,
      handleEscape
    };
  }

  return { create };
});
