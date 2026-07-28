"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const navigation = require("../navigation-engine.js");

const BOOKS = ["pistis-sophia", "gospel-of-thomas", "gospel-of-philip"];
navigation.configureBooks(BOOKS);

test("central routing round-trips every registered book and reader layer", () => {
  for (const bookId of BOOKS) {
    for (const mode of ["pl", "source", "coptic", "interlinear"]) {
      const url = navigation.readerUrl({
        bookId,
        page: bookId === "pistis-sophia" ? 48 : 1,
        mode,
        highlight: mode === "interlinear" ? "ⲡⲛⲉⲩⲙⲁ" : ""
      }, "https://example.test/library/index.html?legacy=kept");
      const route = navigation.parseReaderRoute(url);
      assert.equal(route.view, "reader");
      assert.equal(route.bookId, bookId);
      assert.equal(route.mode, mode);
      assert.equal(url.searchParams.get("legacy"), "kept");
      if (mode === "interlinear") assert.equal(route.highlight, "ⲡⲛⲉⲩⲙⲁ");
    }
  }
});

test("central routing validates books and creates article and library routes", () => {
  assert.equal(navigation.normalizeBookId("missing-book"), "pistis-sophia");

  const article = navigation.articleUrl(
    "gospel-of-thomas",
    "thomas-translation",
    "https://example.test/index.html?book=pistis-sophia&mode=coptic"
  );
  assert.deepEqual(navigation.parseReaderRoute(article), {
    view: "reader",
    bookId: "gospel-of-thomas",
    page: "1",
    mode: null,
    article: "thomas-translation",
    highlight: null,
    section: "home"
  });

  const library = navigation.libraryUrl("books", article);
  assert.equal(library.searchParams.get("view"), "library");
  assert.equal(library.searchParams.get("section"), "books");
  for (const key of ["book", "page", "mode", "article", "highlight"]) {
    assert.equal(library.searchParams.has(key), false);
  }
});
