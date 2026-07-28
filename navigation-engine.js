(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GNOSTYK_NAVIGATION = api;
}(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const DEFAULT_BOOK = "pistis-sophia";
  const MANAGED_PARAMS = ["book", "view", "page", "mode", "article", "highlight", "section"];
  let bookIds = new Set([DEFAULT_BOOK]);

  function configureBooks(ids) {
    const valid = Array.from(ids || []).filter(id => typeof id === "string" && id.trim());
    bookIds = new Set(valid.length ? valid : [DEFAULT_BOOK]);
    if (!bookIds.has(DEFAULT_BOOK)) bookIds.add(DEFAULT_BOOK);
    return availableBooks();
  }

  function availableBooks() {
    return Array.from(bookIds);
  }

  function normalizeBookId(bookId, fallback = DEFAULT_BOOK) {
    if (bookIds.has(bookId)) return bookId;
    return bookIds.has(fallback) ? fallback : DEFAULT_BOOK;
  }

  function asUrl(input, base) {
    if (input instanceof URL) return new URL(input.toString());
    const fallbackBase = base
      || (typeof window !== "undefined" ? window.location.href : "https://gnostyk.local/index.html");
    return new URL(input || fallbackBase, fallbackBase);
  }

  function cleanManagedParams(url) {
    MANAGED_PARAMS.forEach(key => url.searchParams.delete(key));
    return url;
  }

  function readerUrl(route = {}, currentUrl) {
    const url = cleanManagedParams(asUrl(currentUrl));
    const book = normalizeBookId(route.bookId || route.book);
    url.searchParams.set("book", book);
    url.searchParams.set("view", "reader");
    if (route.page !== undefined && route.page !== null && route.page !== "") {
      url.searchParams.set("page", String(route.page));
    }
    if (route.mode) url.searchParams.set("mode", String(route.mode));
    if (route.article) url.searchParams.set("article", String(route.article));
    if (route.highlight) url.searchParams.set("highlight", String(route.highlight));
    return url;
  }

  function articleUrl(bookId, articleId, currentUrl) {
    return readerUrl({ bookId, page: 1, article: articleId }, currentUrl);
  }

  function libraryUrl(section = "home", currentUrl) {
    const url = cleanManagedParams(asUrl(currentUrl));
    url.searchParams.set("view", "library");
    if (section && section !== "home") url.searchParams.set("section", String(section));
    return url;
  }

  function parseReaderRoute(input, base) {
    const url = asUrl(input, base);
    const requestedBook = url.searchParams.get("book") || "";
    const view = url.searchParams.get("view");
    return {
      view: view === "reader" || requestedBook ? "reader" : "library",
      bookId: normalizeBookId(requestedBook),
      page: url.searchParams.get("page"),
      mode: url.searchParams.get("mode"),
      article: url.searchParams.get("article"),
      highlight: url.searchParams.get("highlight"),
      section: url.searchParams.get("section") || "home"
    };
  }

  return Object.freeze({
    DEFAULT_BOOK,
    configureBooks,
    availableBooks,
    normalizeBookId,
    readerUrl,
    articleUrl,
    libraryUrl,
    parseReaderRoute
  });
}));
