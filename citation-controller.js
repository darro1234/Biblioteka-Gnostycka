(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GNOSTYK_CITATION_CONTROLLER = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function create(options) {
    const {
      state,
      elements,
      citationEngine,
      stateStore,
      activeBook,
      libraryVersion,
      translate,
      currentLanguage,
      localizedLibraryName,
      logionBookTitle,
      logionUnitLabel,
      manuscriptRefsForPage,
      pageByNumber,
      chapterForPage,
      currentPlainText,
      setText,
      setValue,
      windowRef = window,
      documentRef = document,
      resetDelay = 1100
    } = options;

    function formattedCitation(page, chapter) {
      const library = `${localizedLibraryName()} v${libraryVersion}`;
      if (activeBook?.type === "logion-reader") {
        return citationEngine.format({
          kind: "logion",
          locale: currentLanguage(),
          format: state.citationFormat,
          library,
          title: logionBookTitle(),
          unit: logionUnitLabel().toLowerCase(),
          number: page?.page || chapter?.number || state.page,
          bookId: activeBook?.id,
          readerMode: state.readerMode
        });
      }
      return citationEngine.format({
        kind: "pistis",
        locale: currentLanguage(),
        format: state.citationFormat,
        library,
        pageNumber: page.page,
        chapterPart: chapter ? `${translate("chapter")} ${chapter.number}` : translate("introMaterial"),
        refs: manuscriptRefsForPage(page)
      });
    }

    function selectedReaderText() {
      const selection = windowRef.getSelection?.();
      if (!selection || selection.isCollapsed || !elements.pageText) return "";
      const textBody = elements.pageText.querySelector(".page-prose, .coptic-text, .interlinear-text");
      if (!textBody) return "";
      const pieces = [];
      for (let index = 0; index < selection.rangeCount; index += 1) {
        const range = selection.getRangeAt(index);
        if (!range.intersectsNode(textBody)) continue;
        const fragment = range.cloneContents();
        const wrapper = documentRef.createElement("div");
        wrapper.appendChild(fragment);
        wrapper.querySelectorAll(".reference-strip, .coptic-source-note").forEach(item => item.remove());
        const text = wrapper.textContent.replace(/\s+/g, " ").trim();
        if (text) pieces.push(text);
      }
      return pieces.join("\n\n").trim();
    }

    function textForClipboard() {
      const page = pageByNumber(state.page);
      const chapter = chapterForPage(state.page);
      const text = selectedReaderText() || currentPlainText(page, chapter);
      return `[${formattedCitation(page, chapter)}]\n\n${text}`;
    }

    async function copyCurrentFragment() {
      const text = textForClipboard();
      if (windowRef.navigator?.clipboard && windowRef.isSecureContext) {
        await windowRef.navigator.clipboard.writeText(text);
        return text;
      }
      const helper = documentRef.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.left = "-9999px";
      documentRef.body.appendChild(helper);
      helper.select();
      documentRef.execCommand("copy");
      helper.remove();
      return text;
    }

    function syncFormat(format) {
      state.citationFormat = format;
      setValue(elements.citationFormat, format);
      elements.mobileCitationFormats?.forEach(button => {
        button.classList.toggle("is-active", button.dataset.mobileCitation === format);
      });
      stateStore.updateInterface({ citationFormat: format });
    }

    async function copyWithFeedback(button, resetKey) {
      await copyCurrentFragment();
      setText(button, translate("copied"));
      windowRef.setTimeout(() => setText(button, translate(resetKey)), resetDelay);
    }

    function bind(listen) {
      listen(elements.citationFormat, "change", event => syncFormat(event.target.value));
      listen(elements.copy, "click", () => copyWithFeedback(elements.copy, "copyFragment"));
      listen(elements.mobileCopy, "click", () => copyWithFeedback(elements.mobileCopy, "copyQuote"));
      elements.mobileCitationFormats?.forEach(button => {
        listen(button, "click", () => syncFormat(button.dataset.mobileCitation));
      });
    }

    return Object.freeze({
      bind,
      copyCurrentFragment,
      formattedCitation,
      selectedReaderText,
      syncFormat,
      textForClipboard
    });
  }

  return Object.freeze({ create });
});
