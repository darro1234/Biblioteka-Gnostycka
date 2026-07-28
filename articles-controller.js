(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GNOSTYK_ARTICLES_CONTROLLER = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const ARTICLES = Object.freeze({
    "translation-comparison": Object.freeze({
      bookId: "pistis-sophia",
      anchor: "#addenda-translation-comparison"
    }),
    "thomas-translation": Object.freeze({
      bookId: "gospel-of-thomas",
      anchor: "#addenda-thomas-translation"
    }),
    "philip-translation": Object.freeze({
      bookId: "gospel-of-philip",
      anchor: "#addenda-philip-translation"
    })
  });

  function normalizeArticleId(articleId) {
    return Object.prototype.hasOwnProperty.call(ARTICLES, articleId)
      ? articleId
      : "translation-comparison";
  }

  function create(options) {
    const {
      state,
      navigation,
      activeBookId,
      setAppView,
      closeReaderPanels,
      closeMobileSheet,
      saveReadingState,
      renderReader,
      renderLists,
      setTab,
      requestFrame = callback => requestAnimationFrame(callback),
      documentRef = document,
      windowRef = window
    } = options;

    function navigate(articleId) {
      const normalizedId = normalizeArticleId(articleId);
      const article = ARTICLES[normalizedId];
      state.sidebarMode = "addenda";
      state.tab = "chapters";
      state.page = 1;
      saveReadingState();
      renderReader();
      renderLists();
      setTab(state.tab);
      requestFrame(() => {
        documentRef.querySelector(article.anchor)?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      });
      return normalizedId;
    }

    function open(articleId) {
      const normalizedId = normalizeArticleId(articleId);
      const article = ARTICLES[normalizedId];
      if (activeBookId !== article.bookId) {
        const targetUrl = navigation.articleUrl(article.bookId, normalizedId, windowRef.location.href);
        windowRef.location.href = targetUrl.toString();
        return false;
      }
      setAppView("reader");
      closeReaderPanels();
      closeMobileSheet();
      navigate(normalizedId);
      return true;
    }

    function openStartup(articleId) {
      if (!articleId) return false;
      const normalizedId = normalizeArticleId(articleId);
      const article = ARTICLES[normalizedId];
      if (normalizedId !== articleId || activeBookId !== article.bookId) return false;
      navigate(normalizedId);
      return true;
    }

    function bind(documentTarget = documentRef) {
      documentTarget.addEventListener("click", event => {
        const articleLink = event.target.closest("[data-open-article]");
        if (!articleLink) return;
        event.preventDefault();
        open(articleLink.dataset.openArticle || "");
      });
    }

    return Object.freeze({
      navigate,
      open,
      openStartup,
      bind
    });
  }

  return Object.freeze({
    articles: ARTICLES,
    normalizeArticleId,
    create
  });
});
