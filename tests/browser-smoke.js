#!/usr/bin/env node
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");
const scenarios = require("./browser-scenarios");

const root = path.resolve(__dirname, "..");
const trace = message => process.stderr.write(`[browser] ${message}\n`);
const mimeTypes = {
  ".css": "text/css; charset=utf-8", ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8", ".png": "image/png",
  ".webmanifest": "application/manifest+json; charset=utf-8"
};

function staticServer() {
  return http.createServer((request, response) => {
    const requestUrl = new URL(request.url, "http://127.0.0.1");
    const relative = decodeURIComponent(requestUrl.pathname === "/" ? "/index.html" : requestUrl.pathname);
    const target = path.resolve(root, `.${relative}`);
    if (!target.startsWith(`${root}${path.sep}`) || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
      response.writeHead(404).end("Not found");
      return;
    }
    if (process.env.GNOSTYK_LIGHT_BROWSER_TEST === "1" && path.extname(target).toLowerCase() === ".png") {
      response.writeHead(204, { "cache-control": "no-store" }).end();
      return;
    }
    if (process.env.GNOSTYK_LIGHT_BROWSER_TEST === "1" && relative === "/coptic-dictionary.js") {
      response.writeHead(200, { "cache-control": "no-store", "content-type": mimeTypes[".js"] });
      response.end("window.COPTIC_DICTIONARY={};");
      return;
    }
    if (process.env.GNOSTYK_LIGHT_BROWSER_TEST === "1" && relative === "/books/pistis-sophia/data.js") {
      response.writeHead(200, { "cache-control": "no-store", "content-type": mimeTypes[".js"] });
      response.end("window.PISTIS_SOPHIA_DATA={title:'Pistis Sophia',source:'browser fixture',pageCount:2,chapters:[{number:1,page:48,title:'Chapter 1',subtitle:''},{number:2,page:49,title:'Chapter 2',subtitle:''}],pages:[{page:48,text:'Introduction. [THE FIRST BOOK OF] Browser fixture page forty eight with enough source text for the reader smoke test.'},{page:49,text:'Browser fixture page forty nine with enough source text for navigation verification.'}]};window.GNOSTYK_BOOK_MODULES=window.GNOSTYK_BOOK_MODULES||{};window.GNOSTYK_BOOK_MODULES['pistis-sophia']={id:'pistis-sophia',title:'Pistis Sophia',status:'fixture',type:'page-reader',language:'pl',sourceLanguageLayers:['en','cop'],data:window.PISTIS_SOPHIA_DATA,coptic:window.PISTIS_SOPHIA_COPTIC||{meta:{},pages:{}}};");
      return;
    }
    if (process.env.GNOSTYK_LIGHT_BROWSER_TEST === "1" && relative === "/books/pistis-sophia/polish-translations.js") {
      response.writeHead(200, { "cache-control": "no-store", "content-type": mimeTypes[".js"] });
      response.end("window.GNOSTYK_POLISH_TRANSLATIONS={48:'Wprowadzenie. [KSIĘGA PIERWSZA] Próbny tekst strony czterdziestej ósmej dla testu przeglądarkowego.',49:'Próbny tekst strony czterdziestej dziewiątej dla testu nawigacji.'};");
      return;
    }
    if (process.env.GNOSTYK_LIGHT_BROWSER_TEST === "1" && relative === "/books/gospel-of-thomas/data.js") {
      response.writeHead(200, { "cache-control": "no-store", "content-type": mimeTypes[".js"] });
      response.end("window.GNOSTYK_BOOK_MODULES=window.GNOSTYK_BOOK_MODULES||{};window.GNOSTYK_BOOK_MODULES['gospel-of-thomas']={id:'gospel-of-thomas',title:'Ewangelia Tomasza',status:'fixture',type:'logion-reader',language:'pl/en/cop',readerModes:['pl','source','coptic','interlinear'],unitName:'logion',data:{title:'Ewangelia Tomasza',source:'browser fixture',pageCount:2,chapters:[{number:1,page:1,title:'Logion 1',subtitle:''},{number:2,page:2,title:'Logion 2',subtitle:''}],pages:[{page:1,text:'These are the hidden sayings for the browser smoke test.',en:'These are the hidden sayings for the browser smoke test.',polish:'To są ukryte słowa przygotowane dla testu przeglądarkowego.'},{page:2,text:'The second browser fixture logion.',en:'The second browser fixture logion.',polish:'Drugi próbny logion testu przeglądarkowego.'}]},coptic:{meta:{},pages:{}}};");
      return;
    }
    if (process.env.GNOSTYK_LIGHT_BROWSER_TEST === "1" && relative === "/books/gospel-of-thomas/coptic-data.js") {
      response.writeHead(200, { "cache-control": "no-store", "content-type": mimeTypes[".js"] });
      response.end("window.GNOSTYK_BOOK_MODULES['gospel-of-thomas'].coptic={meta:{source:'browser fixture'},pages:{'1':[{page:'1',ref:'1/1',bookTitle:'Ewangelia Tomasza',text:'ⲡⲓⲥⲧⲓⲥ ⲥⲟⲫⲓⲁ'}],'2':[{page:'2',ref:'2/1',bookTitle:'Ewangelia Tomasza',text:'ⲡⲛⲉⲩⲙⲁ'}]}};");
      return;
    }
    if (process.env.GNOSTYK_LIGHT_BROWSER_TEST === "1" && relative === "/books/gospel-of-philip/data.js") {
      response.writeHead(200, { "cache-control": "no-store", "content-type": mimeTypes[".js"] });
      response.end("window.GNOSTYK_BOOK_MODULES=window.GNOSTYK_BOOK_MODULES||{};window.GNOSTYK_BOOK_MODULES['gospel-of-philip']={id:'gospel-of-philip',title:'Ewangelia Filipa',status:'fixture',type:'logion-reader',language:'pl/en',readerModes:['pl','source'],unitName:'section',data:{title:'Ewangelia Filipa',source:'browser fixture',pageCount:1,chapters:[{number:1,page:1,title:'Sekcja 1',subtitle:''}],pages:[{page:1,text:'Philip browser fixture.',en:'Philip browser fixture.',polish:'Próbny tekst Filipa.'}]},coptic:{meta:{},pages:{}}};");
      return;
    }
    if (process.env.GNOSTYK_LIGHT_BROWSER_TEST === "1" && relative === "/books/pistis-sophia/coptic-data.js") {
      response.writeHead(200, { "cache-control": "no-store", "content-type": mimeTypes[".js"] });
      response.end("window.PISTIS_SOPHIA_COPTIC={meta:{},pages:{}};if(window.GNOSTYK_BOOK_MODULES?.['pistis-sophia'])window.GNOSTYK_BOOK_MODULES['pistis-sophia'].coptic=window.PISTIS_SOPHIA_COPTIC;");
      return;
    }
    response.writeHead(200, {
      "cache-control": "no-store",
      "content-type": mimeTypes[path.extname(target).toLowerCase()] || "application/octet-stream"
    });
    fs.createReadStream(target).pipe(response);
  });
}

async function launchBrowser() {
  const executablePath = process.env.GNOSTYK_BROWSER_EXECUTABLE || undefined;
  let args = ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"];
  if (process.env.GNOSTYK_SERVERLESS_CHROMIUM === "1") {
    args = [
      "--no-sandbox", "--no-zygote", "--disable-dev-shm-usage",
      "--disable-gpu", "--use-gl=disabled", "--disable-software-rasterizer", "--disable-hang-monitor"
    ];
  }
  return chromium.launch({ executablePath, headless: true, args });
}

async function main() {
  const server = staticServer();
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const port = server.address().port;
  let browser;
  try {
    trace("launch");
    browser = await launchBrowser();
    const baseUrl = `http://127.0.0.1:${port}`;
    for (const [name, run] of scenarios) {
      trace(`scenario:${name}:start`);
      await run({
        browser,
        baseUrl,
        trace,
        lightMode: process.env.GNOSTYK_LIGHT_BROWSER_TEST === "1"
      });
      trace(`scenario:${name}:passed`);
    }
    console.log("[OK] Chromium: 4 niezależne scenariusze przeszły");
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
}

main().catch(error => {
  console.error(`[X] Test przeglądarkowy: ${error.stack || error.message}`);
  process.exit(1);
});
