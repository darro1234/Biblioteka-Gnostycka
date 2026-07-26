const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const styles = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const grid = html.match(/<div class="codex-grid">([\s\S]*?)<\/div>\s*<\/details>/);

if (!grid) {
  throw new Error("Strażnik kodeksów: nie znaleziono katalogu Nag Hammadi.");
}

if (/class="codex-column"/.test(grid[1])) {
  throw new Error("Strażnik kodeksów: ręczny podział na kolumny psuje kolejność mobilną.");
}

const order = [...grid[1].matchAll(/<details><summary>Codex ([IVX]+)\b/g)]
  .map(match => match[1]);
const expected = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII"];

if (order.length !== expected.length || order.some((value, index) => value !== expected[index])) {
  throw new Error(`Strażnik kodeksów: oczekiwano ${expected.join("–")}, znaleziono ${order.join(", ") || "brak"}.`);
}

if (!/@media \(max-width: 820px\)[\s\S]*?\.codex-grid\s*\{[\s\S]*?grid-template-columns:\s*(?:minmax\(0,\s*1fr\)|1fr)[\s\S]*?grid-auto-flow:\s*row/.test(styles)) {
  throw new Error("Strażnik kodeksów: brak jednokolumnowego układu mobilnego.");
}

if (!/@media \(max-width: 820px\)[\s\S]*?\.codex-grid\s*>\s*details\s*\{[\s\S]*?grid-column:\s*1/.test(styles)) {
  throw new Error("Strażnik kodeksów: elementy nie są przypięte do jednej kolumny mobilnej.");
}

console.log("[OK] Strażnik kodeksów: kolejność I–XIII i wymuszony układ mobilny są chronione.");
