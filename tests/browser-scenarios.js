"use strict";

const assert = require("node:assert/strict");

const defaultState = {
  "ps.settings": JSON.stringify({ interlinearExperimental: true }),
  "ps.readerMode": "interlinear"
};

async function createScenarioPage(browser, options = {}) {
  const context = await browser.newContext({
    serviceWorkers: "block",
    viewport: options.viewport
  });
  const initialState = { ...defaultState, ...(options.initialState || {}) };
  await context.addInitScript(state => {
    localStorage.clear();
    Object.entries(state).forEach(([key, value]) => localStorage.setItem(key, value));
  }, initialState);

  const page = await context.newPage();
  const runtimeErrors = [];
  page.on("pageerror", error => runtimeErrors.push(`pageerror: ${error.message}`));
  page.on("console", message => {
    if (message.type() === "error") runtimeErrors.push(`console: ${message.text()}`);
  });
  return { context, page, runtimeErrors };
}

async function waitForBookLoad(page) {
  await page.evaluate(() => window.GNOSTYK_BOOK_LOAD_PROMISE);
}

async function readerAndSettings({ browser, baseUrl, trace }) {
  const { context, page, runtimeErrors } = await createScenarioPage(browser, {
    initialState: {
      "gnostyk.activeBook": "gospel-of-thomas",
      "ps.marks": "[1]",
      "ps.notes": JSON.stringify({ 1: "Legacy Thomas note" })
    }
  });
  try {
    await page.goto(`${baseUrl}/?book=gospel-of-thomas&view=reader&page=1`, {
      waitUntil: "load", timeout: 20000
    });
    trace("reader: thomas-committed");
    await page.waitForSelector('body[data-view="reader"]', { timeout: 60000 });
    trace("reader: thomas-rendered");
    assert.match(await page.locator("#currentPageLabel").innerText(), /1/);
    assert.ok((await page.locator("#pageText").innerText()).includes("Logion 1"));
    assert.ok((await page.locator("#pageText").innerText()).trim().length > 100);
    assert.equal(await page.locator("#notesInput").inputValue(), "Legacy Thomas note");
    assert.equal(await page.locator("#bookmarkButton").evaluate(button => button.classList.contains("is-active")), true);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.evaluate(() => document.querySelector("#aboutToggle")?.click());
    await page.waitForFunction(
      () => {
        const panel = document.querySelector("#aboutPanel");
        if (!panel || panel.hidden) return false;
        const panelTop = window.scrollY + panel.getBoundingClientRect().top;
        const maximumScroll = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const reachablePanelTop = Math.min(panelTop, maximumScroll);
        return Math.abs(window.scrollY - reachablePanelTop) <= 2;
      },
      null,
      { timeout: 5000 }
    );
    assert.equal(await page.locator("#aboutPanel").getAttribute("hidden"), null);
    const migratedState = await page.evaluate(() => JSON.parse(localStorage.getItem("gnostyk.state.v2")));
    assert.equal(migratedState.schemaVersion, 2);
    assert.equal(migratedState.userData.notesByBook["gospel-of-thomas"]["1"], "Legacy Thomas note");
    assert.deepEqual(migratedState.userData.bookmarksByBook["gospel-of-thomas"], [1]);
    assert.equal(migratedState.userData.notesByBook["pistis-sophia"], undefined);

    await page.locator("[data-go-home]").first().click();
    await page.waitForSelector('body[data-view="library"]', { timeout: 5000 });
    await page.locator("#librarySettingsToggle").click();
    await page.waitForFunction(
      () => document.querySelector("#settingsPanel")?.hidden === false,
      null,
      { timeout: 5000 }
    );
    for (const theme of ["light", "sepia", "dark"]) {
      await page.locator("#themeSetting").selectOption(theme);
      await page.waitForFunction(
        selected => document.documentElement.dataset.theme === selected
          && document.body.dataset.theme === selected,
        theme,
        { timeout: 5000 }
      );
    }

    await page.goto(`${baseUrl}/?book=gospel-of-thomas&view=reader&page=1`, {
      waitUntil: "load", timeout: 20000
    });
    await page.waitForSelector('body[data-view="reader"]', { timeout: 60000 });
    for (const alignment of ["left", "center", "justify"]) {
      await page.locator(`[data-text-align="${alignment}"]`).click();
      await page.waitForFunction(
        selected => document.body.dataset.textAlign === selected,
        alignment,
        { timeout: 5000 }
      );
    }
    await page.goto(`${baseUrl}/?book=gospel-of-thomas&view=reader&page=1&article=thomas-translation`, {
      waitUntil: "load", timeout: 20000
    });
    await page.waitForSelector(".translation-article-lead", { state: "visible", timeout: 60000 });
    for (const alignment of ["left", "center", "justify"]) {
      await page.locator(`[data-text-align="${alignment}"]`).click();
      await page.waitForFunction(
        selected => {
          const articleLead = document.querySelector(".translation-article-lead");
          return document.body.dataset.textAlign === selected
            && articleLead
            && getComputedStyle(articleLead).textAlign === selected;
        },
        alignment,
        { timeout: 5000 }
      );
    }
    await page.locator("#citationFormat").selectOption("scholarly");
    assert.equal(await page.locator("#citationFormat").inputValue(), "scholarly");
    await page.locator('[data-language-switch="en"]').first().click();
    await page.waitForFunction(
      () => localStorage.getItem("ps.interfaceLanguage") === "en"
        && document.documentElement.lang === "en",
      null,
      { timeout: 5000 }
    );
    await page.locator('[data-language-switch="pl"]').first().click();
    await page.waitForFunction(
      () => localStorage.getItem("ps.interfaceLanguage") === "pl"
        && document.documentElement.lang === "pl",
      null,
      { timeout: 5000 }
    );

    for (const [selector, pressedMode] of [
      ["#sourceMode", "source"], ["#copticMode", "coptic"],
      ["#interlinearMode", "interlinear"], ["#polishMode", "pl"]
    ]) {
      trace(`reader: mode-${pressedMode}`);
      await page.locator(selector).click({ timeout: 5000 });
      await page.waitForFunction(
        ({ target, mode }) => document.querySelector(target)?.getAttribute("aria-pressed") === "true"
          && localStorage.getItem("ps.readerMode") === mode,
        { target: selector, mode: pressedMode },
        { timeout: 5000 }
      );
      assert.ok((await page.locator("#pageText").innerText()).trim().length > 20, `${pressedMode}: empty reader`);
    }

    await page.locator("#nextPage").click();
    await page.waitForFunction(() => document.querySelector("#pageInput")?.value === "2", null, { timeout: 5000 });
    assert.match(await page.locator("#currentPageLabel").innerText(), /2/);

    await page.locator("#interlinearMode").click();
    await page.waitForFunction(() => localStorage.getItem("ps.readerMode") === "interlinear", null, { timeout: 5000 });
    await page.goto(`${baseUrl}/?book=pistis-sophia&view=reader&page=48`, {
      waitUntil: "load", timeout: 20000
    });
    trace("reader: pistis-committed");
    await page.waitForSelector('body[data-view="reader"]', { timeout: 60000 });
    await page.waitForFunction(
      () => document.querySelector("#pageInput")?.value === "48"
        && /48/.test(document.querySelector("#currentPageLabel")?.textContent || ""),
      null,
      { timeout: 60000 }
    );
    trace("reader: pistis-rendered");
    assert.equal(await page.locator("#interlinearMode").getAttribute("aria-pressed"), "true");
    assert.ok((await page.locator("#pageText").innerText()).trim().length > 20);
    await page.locator("#nextPage").click();
    await page.waitForFunction(() => document.querySelector("#pageInput")?.value === "49", null, { timeout: 5000 });
    assert.deepEqual(runtimeErrors, [], runtimeErrors.join("\n"));
  } finally {
    await context.close();
  }
}

async function pistisTranslation({ browser, baseUrl, trace, lightMode }) {
  if (lightMode) {
    trace("translation: skipped in light mode");
    return;
  }
  const { context, page, runtimeErrors } = await createScenarioPage(browser, {
    initialState: { "ps.readerMode": "pl" }
  });
  try {
    await page.goto(`${baseUrl}/?book=pistis-sophia&view=reader&page=48`, {
      waitUntil: "load", timeout: 20000
    });
    await page.waitForSelector('body[data-view="reader"]', { timeout: 60000 });
    trace("translation: pistis-255-pages");
    const result = await page.evaluate(() => {
      const normalize = value => String(value || "").replace(/\s+/g, " ").trim().toLowerCase();
      const missingMain = [];
      for (let number = 49; number <= 255; number += 1) {
        const rendered = polishProseHtml(window.GNOSTYK_POLISH_TRANSLATIONS[number]);
        if (typeof rendered !== "string" || normalize(rendered).length < 20 || rendered.includes("\uFFFD")) {
          missingMain.push(number);
        }
      }
      const missingAddenda = [];
      for (let number = 1; number <= 47; number += 1) {
        const rendered = highlight(window.GNOSTYK_POLISH_TRANSLATIONS[number]);
        if (typeof rendered !== "string" || normalize(rendered).length < 20 || rendered.includes("\uFFFD")) {
          missingAddenda.push(number);
        }
      }
      const split = splitPistisPage48Text(window.GNOSTYK_POLISH_TRANSLATIONS[48], "pl");
      const page48Complete = normalize(`${split.introduction} ${split.main}`)
        === normalize(window.GNOSTYK_POLISH_TRANSLATIONS[48]);
      return { missingMain, missingAddenda, page48Complete };
    });
    assert.deepEqual(result.missingMain, [], `pages rejected by the Polish rendering pipeline: ${result.missingMain.join(", ")}`);
    assert.deepEqual(result.missingAddenda, [], `addenda pages rejected by the Polish rendering pipeline: ${result.missingAddenda.join(", ")}`);
    assert.equal(result.page48Complete, true, "page 48 split is not fully represented by the rendering pipeline");
    assert.deepEqual(runtimeErrors, [], runtimeErrors.join("\n"));
    console.log("[OK] Widoczność przekładu: 255/255 polskich stron");
  } finally {
    await context.close();
  }
}

async function mobileReader({ browser, baseUrl, trace }) {
  const { context, page, runtimeErrors } = await createScenarioPage(browser, {
    viewport: { width: 390, height: 844 }
  });
  try {
    await page.goto(`${baseUrl}/?book=gospel-of-thomas&view=reader&page=1`, {
      waitUntil: "load", timeout: 20000
    });
    await page.waitForSelector('body[data-view="reader"]', { timeout: 60000 });
    assert.equal(await page.locator(".mobile-bottom-nav").isVisible(), true);
    await page.waitForFunction(
      () => (document.querySelector("#pageText")?.textContent || "").trim().length > 20,
      null,
      { timeout: 5000 }
    );
    await page.locator('[data-mobile-panel="more"]').click();
    await page.waitForFunction(
      () => document.querySelector("#mobileSheet")?.getAttribute("aria-hidden") === "false",
      null,
      { timeout: 5000 }
    );
    assert.equal(await page.locator("#mobileCopyButton").isVisible(), true);
    assert.deepEqual(runtimeErrors, [], runtimeErrors.join("\n"));
    trace("mobile-reader: passed");
  } finally {
    await context.close();
  }
}

async function mobileCatalogue({ browser, baseUrl, trace }) {
  const { context, page, runtimeErrors } = await createScenarioPage(browser, {
    viewport: { width: 390, height: 844 },
    initialState: { "ps.readerMode": "pl" }
  });
  try {
    await page.goto(`${baseUrl}/`, { waitUntil: "domcontentloaded", timeout: 20000 });
    await waitForBookLoad(page);
    await page.waitForSelector('body[data-view="library"]', { timeout: 10000 });
    await page.waitForSelector("#browseBooksButton", { timeout: 60000 });
    await page.locator("#browseBooksButton").click();
    await page.waitForSelector("#libraryBooksPanel:not([hidden])", { state: "visible", timeout: 10000 });
    await page.waitForSelector(".codex-grid > details", { state: "visible", timeout: 10000 });
    const mobileCodices = await page.locator(".codex-grid > details > summary").evaluateAll(items =>
      items.map(item => ({
        label: (item.childNodes[0]?.textContent || "").trim(),
        top: item.getBoundingClientRect().top,
        column: getComputedStyle(item.parentElement).gridTemplateColumns
      }))
    );
    assert.equal(mobileCodices.length, 13, "mobile catalogue does not contain all 13 codices");
    assert.equal(
      mobileCodices[0]?.column?.trim().split(/\s+/).length,
      1,
      `mobile codex grid is not one column: ${mobileCodices[0]?.column || "missing"}`
    );
    assert.deepEqual(
      mobileCodices.map(item => item.label),
      ["Codex I", "Codex II", "Codex III", "Codex IV", "Codex V", "Codex VI", "Codex VII", "Codex VIII", "Codex IX", "Codex X", "Codex XI", "Codex XII", "Codex XIII"],
      "mobile codices are not in manuscript order"
    );
    assert.equal(
      mobileCodices.every((item, index) => index === 0 || item.top > mobileCodices[index - 1].top),
      true,
      "mobile codices are not laid out as one sequential column"
    );
    assert.deepEqual(runtimeErrors, [], runtimeErrors.join("\n"));
    trace("mobile-catalogue: passed");
  } finally {
    await context.close();
  }
}

module.exports = [
  ["reader-and-settings", readerAndSettings],
  ["pistis-translation", pistisTranslation],
  ["mobile-reader", mobileReader],
  ["mobile-catalogue", mobileCatalogue]
];
