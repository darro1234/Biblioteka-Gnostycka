(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GNOSTYK_DICTIONARY_CONTROLLER = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function create(options) {
    const {
      state,
      elements,
      translate,
      escapeHtml,
      setText,
      searchRows,
      resultHtml,
      detailsForToken,
      cardHtml,
      documentRef = document
    } = options;

    function updateSearchClear() {
      if (!elements.dictionarySearchClear || !elements.dictionarySearchInput) return;
      elements.dictionarySearchClear.hidden = !String(elements.dictionarySearchInput.value || "").trim();
    }

    function renderSearch() {
      if (!elements.dictionarySearchResults || !elements.dictionarySearchInput) return;
      const query = elements.dictionarySearchInput.value || "";
      updateSearchClear();
      const rows = searchRows(query);
      if (String(query).trim().length < 2) {
        setText(elements.dictionarySearchMeta, translate("dictionarySearchEmpty"));
        elements.dictionarySearchResults.innerHTML = "";
        return;
      }
      setText(
        elements.dictionarySearchMeta,
        translate("dictionarySearchCount").replace("{count}", rows.length)
      );
      elements.dictionarySearchResults.innerHTML = rows.length
        ? rows.slice(0, 30).map(resultHtml).join("")
        : `<p class="dictionary-search-empty">${escapeHtml(translate("dictionarySearchNoResults"))}</p>`;
    }

    function clearSearch() {
      if (!elements.dictionarySearchInput) return;
      elements.dictionarySearchInput.value = "";
      renderSearch();
      elements.dictionarySearchInput.focus();
    }

    function popupElement() {
      let popup = documentRef.querySelector("#interlinearDictionaryPopup");
      if (popup) return popup;
      popup = documentRef.createElement("div");
      popup.id = "interlinearDictionaryPopup";
      popup.className = "dictionary-popup";
      popup.hidden = true;
      documentRef.body.appendChild(popup);
      return popup;
    }

    function showCard(token) {
      state.activeDictionaryToken = token;
      const details = detailsForToken(token);
      const popup = popupElement();
      popup.innerHTML = cardHtml(details, token);
      popup.hidden = false;
    }

    function hideCard() {
      state.activeDictionaryToken = null;
      const popup = documentRef.querySelector("#interlinearDictionaryPopup");
      if (popup) popup.hidden = true;
    }

    function rerenderOpenCard() {
      const popup = documentRef.querySelector("#interlinearDictionaryPopup");
      if (!popup || popup.hidden || !state.activeDictionaryToken) return;
      showCard(state.activeDictionaryToken);
    }

    function bind(listen) {
      listen(elements.dictionarySearchInput, "input", renderSearch);
      listen(elements.dictionarySearchClear, "click", clearSearch);
      listen(elements.dictionarySearchResults, "click", event => {
        const target = event.target instanceof Element ? event.target : event.target?.parentElement;
        const button = target?.closest("[data-dictionary-open]");
        if (button) showCard(button.dataset.dictionaryOpen || "");
      });
      listen(documentRef, "click", event => {
        const target = event.target instanceof Element ? event.target : event.target?.parentElement;
        if (target?.closest("[data-dictionary-close]")) hideCard();
      });
      listen(documentRef, "keydown", event => {
        if (event.key === "Escape") hideCard();
      });
    }

    return Object.freeze({
      bind,
      clearSearch,
      hideCard,
      renderSearch,
      rerenderOpenCard,
      showCard,
      updateSearchClear
    });
  }

  return Object.freeze({ create });
});
