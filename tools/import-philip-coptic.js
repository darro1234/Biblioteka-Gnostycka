#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const input = path.resolve(root, "..", "philip-extract", "Gospel_of_Philip_NHC_II_3_Marcion.msql");
const output = path.join(root, "books", "gospel-of-philip", "coptic-data.js");

const letterMap = {
  A: "ⲁ", B: "ⲃ", G: "ⲅ", D: "ⲇ", E: "ⲉ", Z: "ⲍ", H: "ⲏ", Q: "ⲑ",
  I: "ⲓ", K: "ⲕ", L: "ⲗ", M: "ⲙ", N: "ⲛ", C: "ⲝ", O: "ⲟ", P: "ⲡ",
  R: "ⲣ", S: "ⲥ", T: "ⲧ", U: "ⲩ", F: "ⲫ", X: "ⲭ", Y: "ⲯ", W: "ⲱ",
  s: "ϣ", f: "ϥ", h: "ϩ", j: "ϫ", g: "ϭ", t: "ϯ", x: "⳨"
};

// Boundaries follow the eighteen editorial sections already used by the reader.
// Each boundary was matched to the opening Coptic clause, not split by equal size.
const sectionStarts = [
  [1, 51, 29], [2, 52, 25], [3, 53, 23], [4, 54, 31],
  [5, 55, 23], [6, 56, 3], [7, 56, 15], [8, 57, 28],
  [9, 58, 17], [10, 60, 15], [11, 61, 12], [12, 64, 31],
  [13, 65, 27], [14, 68, 22], [15, 73, 1], [16, 79, 18],
  [17, 82, 26], [18, 85, 32]
];

function position(page, line) {
  return page * 100 + line;
}

function sectionFor(page, line) {
  const current = position(page, line);
  let section = 1;
  for (const [number, startPage, startLine] of sectionStarts) {
    if (current >= position(startPage, startLine)) section = number;
  }
  return section;
}

function convertEditorialText(source) {
  return source
    .replace(/\\\\/g, "\\")
    .replace(/%14/g, "¶ ")
    .replace(/%82/g, "·")
    .replace(/@10/g, "")
    .replace(/\[2---\]2/g, "[---]")
    .replace(/\[2([^\]]*)\]2/g, "[$1]")
    .replace(/\\([A-Zsfhjqgtx])/g, (_, char) => `${letterMap[char] || char}\u0305`)
    .replace(/[A-Zsfhjqgtx]/g, char => letterMap[char] || char)
    .replace(/\+/g, "\u0308")
    .replace(/\s+/g, " ")
    .trim();
}

const sql = fs.readFileSync(input, "utf8");
const rowPattern = /values \(108,(\d+),(\d+),'((?:[^']|'')*)'\)/g;
const rows = [];
let match;
while ((match = rowPattern.exec(sql))) {
  rows.push({
    manuscriptPage: Number(match[1]),
    line: Number(match[2]),
    source: match[3].replace(/''/g, "'")
  });
}

if (rows.length !== 1236) {
  throw new Error(`Expected 1236 Philip lines, received ${rows.length}.`);
}
if (rows[0].manuscriptPage !== 51 || rows[0].line !== 29 ||
    rows.at(-1).manuscriptPage !== 86 || rows.at(-1).line !== 20) {
  throw new Error("Unexpected NHC II,3 manuscript range.");
}

const pages = {};
for (const row of rows) {
  const section = sectionFor(row.manuscriptPage, row.line);
  pages[section] = pages[section] || [];
  pages[section].push({
    page: String(section),
    ref: `NHC II,3 ${row.manuscriptPage},${row.line}`,
    text: convertEditorialText(row.source),
    sourceText: row.source,
    manuscriptPage: row.manuscriptPage,
    line: row.line,
    bookTitle: "Ewangelia Filipa · Nag Hammadi Codex II,3"
  });
}

const payload = `window.GNOSTYK_BOOK_MODULES = window.GNOSTYK_BOOK_MODULES || {};
(function () {
  const bookId = "gospel-of-philip";
  const module = window.GNOSTYK_BOOK_MODULES[bookId] || (window.GNOSTYK_BOOK_MODULES[bookId] = {});
  module.coptic = ${JSON.stringify({
    meta: {
      title: "Ewangelia Filipa — tekst koptyjski",
      status: "Kompletna robocza warstwa NHC II,3: 51,29–86,20",
      source: "Marcion, NagHammadi.msql: The Gospel of Philip (book 108), na podstawie Nag Hammadi Codex II,3.",
      note: "1236 wierszy przekonwertowanych z zapisu Marciona do koptyjskiego Unicode i przypisanych do sekcji 1–18. Zachowano numery stron, wierszy, luki, rekonstrukcje oraz oryginalny zapis źródłowy. Warstwa wymaga jeszcze kolacji ze skanami kodeksu.",
      license: "Dane źródłowe Marcion — status redystrybucji transkrypcji wymaga ostatecznego potwierdzenia przed wydaniem publicznym.",
      citation: "Nag Hammadi Codex II,3, 51,29–86,20; Marcion NagHammadi.msql, book 108."
    },
    pages,
    loaded: true,
    loading: false,
    error: null
  }, null, 2)};
})();
`;

fs.writeFileSync(output, payload);
console.log(`Imported ${rows.length} lines into ${Object.keys(pages).length} sections: ${output}`);
