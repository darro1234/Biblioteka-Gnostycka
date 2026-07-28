(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GNOSTYK_READER_CONTROLLER = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  function create(options = {}) {
    const {
      elements = {},
      state,
      data,
      readerEngine,
      activeBookId = "pistis-sophia",
      pistisTextStartPage = 48,
      isPistisBook = () => activeBookId === "pistis-sophia",
      isMobileLayout = () => false,
      setAppView = () => {},
      closeReaderPanels = () => {},
      saveReadingState = () => {},
      renderReader = () => {},
      renderLists = () => {},
      setTab = () => {},
      scrollToReaderText = () => {},
      requestFrame = callback => callback(),
      listen = (element, eventName, handler) => element?.addEventListener?.(eventName, handler),
      continuedPage = () => state.page
    } = options;

    if (!state || !readerEngine) {
      throw new Error("Reader controller requires state and readerEngine");
    }

    function resolvePage(page) {
      return readerEngine.resolvePageNumber(data, page);
    }

    function adjacentPage(direction) {
      return readerEngine.adjacentAvailablePage(data, state.page, direction);
    }

    function tabForPage() {
      return readerEngine.tabForPage(
        state.tab,
        activeBookId,
        state.page,
        pistisTextStartPage
      );
    }

    function updateNavigationControls() {
      const navigation = readerEngine.navigationState(data, state.page);
      [elements.prev, elements.focusPrev, elements.mobilePrev].filter(Boolean).forEach(button => {
        button.disabled = !navigation.canPrevious;
        button.setAttribute("aria-disabled", String(!navigation.canPrevious));
      });
      [elements.next, elements.focusNext, elements.mobileNext].filter(Boolean).forEach(button => {
        button.disabled = !navigation.canNext;
        button.setAttribute("aria-disabled", String(!navigation.canNext));
      });
      return navigation;
    }

    function goToPage(page, navigationOptions = {}) {
      setAppView("reader");
      const mobile = isMobileLayout();
      if (mobile) closeReaderPanels();
      state.page = resolvePage(page);
      if (isPistisBook() && !navigationOptions.keepChapterSelection) {
        state.pistisChapter = null;
      }
      state.tab = tabForPage();
      saveReadingState();
      renderReader();
      renderLists();
      setTab(state.tab);
      if (navigationOptions.scrollToText || mobile) {
        requestFrame(scrollToReaderText);
      }
      return state.page;
    }

    function bindNavigation() {
      listen(elements.pageInput, "change", event => goToPage(event.target.value));
      listen(elements.focusPageInput, "change", event => goToPage(event.target.value));
      listen(elements.prev, "click", () => goToPage(adjacentPage("previous"), { scrollToText: true }));
      listen(elements.next, "click", () => goToPage(adjacentPage("next"), { scrollToText: true }));
      listen(elements.focusPrev, "click", () => goToPage(adjacentPage("previous"), { scrollToText: true }));
      listen(elements.focusNext, "click", () => goToPage(adjacentPage("next"), { scrollToText: true }));
      listen(elements.continue, "click", () => goToPage(continuedPage() || state.page, { scrollToText: true }));
      listen(elements.mobilePrev, "click", () => goToPage(adjacentPage("previous"), { scrollToText: true }));
      listen(elements.mobileNext, "click", () => goToPage(adjacentPage("next"), { scrollToText: true }));
      listen(elements.mobileCurrentPage, "click", scrollToReaderText);
    }

    return {
      resolvePage,
      adjacentPage,
      updateNavigationControls,
      goToPage,
      bindNavigation
    };
  }

  return { create };
});
