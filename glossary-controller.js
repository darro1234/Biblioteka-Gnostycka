(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GNOSTYK_GLOSSARY_CONTROLLER = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const BACKUP_FILE = "gnostyk-interlinear-glossary.json";
  const PAYLOAD_TYPE = "gnostyk-interlinear-glossary";

  function create(options) {
    const {
      state,
      elements,
      stateStore,
      libraryVersion,
      translate,
      cleanToken,
      escapeHtml,
      setText,
      setValue,
      renderReader,
      windowRef = window,
      documentRef = document,
      fileReaderFactory = () => new FileReader()
    } = options;
    let statusKey = "glossaryStatusEmpty";

    function save() {
      stateStore.saveCustomGlosses(state.customGlosses);
    }

    function setStatus(key) {
      statusKey = key;
      const count = Object.keys(state.customGlosses || {}).length;
      setText(elements.glossaryStatus, translate(key).replace("{count}", count));
    }

    function payload() {
      return {
        type: PAYLOAD_TYPE,
        version: libraryVersion,
        savedAt: new Date().toISOString(),
        glosses: state.customGlosses
      };
    }

    function render() {
      const entries = Object.entries(state.customGlosses || {}).sort(([a], [b]) => a.localeCompare(b));
      const nextStatus = entries.length && statusKey === "glossaryStatusEmpty"
        ? "customGlossCount"
        : statusKey;
      setStatus(nextStatus);
      if (!elements.customGlossaryList) return;
      elements.customGlossaryList.innerHTML = entries.length
        ? entries.map(([token, gloss]) => `
            <button class="custom-gloss-item" data-gloss-token="${escapeHtml(token)}" type="button">
              <bdi>${escapeHtml(token)}</bdi>
              <span>${escapeHtml(gloss)}</span>
            </button>
          `).join("")
        : `<p>${escapeHtml(translate("noCustomGlosses"))}</p>`;
    }

    function applyPayload(imported) {
      if (
        !imported
        || imported.type !== PAYLOAD_TYPE
        || !imported.glosses
        || typeof imported.glosses !== "object"
        || Array.isArray(imported.glosses)
      ) {
        throw new Error("Invalid glossary");
      }
      state.customGlosses = Object.fromEntries(
        Object.entries(imported.glosses)
          .map(([token, gloss]) => [cleanToken(token).toLowerCase(), String(gloss || "").trim()])
          .filter(([token, gloss]) => token && gloss)
      );
      save();
      render();
      renderReader();
    }

    function saveFromForm() {
      const token = cleanToken(elements.glossaryTokenInput?.value || "").toLowerCase();
      const gloss = (elements.glossaryGlossInput?.value || "").trim();
      if (!token || !gloss) {
        setStatus("glossaryStatusError");
        return false;
      }
      state.customGlosses[token] = gloss;
      save();
      setValue(elements.glossaryTokenInput, "");
      setValue(elements.glossaryGlossInput, "");
      statusKey = "glossaryStatusSaved";
      render();
      renderReader();
      return true;
    }

    function clear() {
      state.customGlosses = {};
      save();
      statusKey = "glossaryStatusCleared";
      render();
      renderReader();
    }

    function exportGlossary() {
      const blob = new Blob([JSON.stringify(payload(), null, 2)], { type: "application/json" });
      const link = documentRef.createElement("a");
      const url = windowRef.URL.createObjectURL(blob);
      link.href = url;
      link.download = BACKUP_FILE;
      documentRef.body.appendChild(link);
      link.click();
      link.remove();
      windowRef.URL.revokeObjectURL(url);
      statusKey = "glossaryStatusExported";
      render();
    }

    function importFile(file) {
      if (!file) return;
      const reader = fileReaderFactory();
      reader.onload = () => {
        try {
          applyPayload(JSON.parse(reader.result));
          statusKey = "glossaryStatusImported";
          render();
        } catch {
          setStatus("glossaryStatusError");
        }
      };
      reader.onerror = () => setStatus("glossaryStatusError");
      reader.readAsText(file);
    }

    function selectToken(token, options = {}) {
      const normalized = cleanToken(token || "").toLowerCase();
      if (!normalized || !elements.glossaryTokenInput) return false;
      setValue(elements.glossaryTokenInput, normalized);
      setValue(elements.glossaryGlossInput, state.customGlosses[normalized] || "");
      if (options.focus !== false) elements.glossaryGlossInput?.focus();
      if (options.resetStatus) {
        statusKey = "glossaryStatusEmpty";
        render();
      }
      return true;
    }

    function refreshLanguage() {
      render();
    }

    function bind(listen) {
      listen(elements.saveGloss, "click", saveFromForm);
      listen(elements.clearGlossary, "click", clear);
      listen(elements.exportGlossary, "click", exportGlossary);
      listen(elements.importGlossary, "click", () => elements.restoreGlossaryInput?.click());
      listen(elements.restoreGlossaryInput, "change", event => {
        importFile(event.target.files?.[0]);
        event.target.value = "";
      });
      listen(elements.customGlossaryList, "click", event => {
        const target = event.target instanceof Element ? event.target : event.target?.parentElement;
        const item = target?.closest(".custom-gloss-item");
        if (item) selectToken(item.dataset.glossToken);
      });
    }

    return Object.freeze({
      applyPayload,
      bind,
      clear,
      exportGlossary,
      importFile,
      payload,
      refreshLanguage,
      render,
      saveFromForm,
      selectToken
    });
  }

  return Object.freeze({ create });
});
