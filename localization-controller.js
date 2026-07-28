(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GNOSTYK_LOCALIZATION_CONTROLLER = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  const PLACEHOLDERS = {
    search: {
      pl: "światło, Sophia, mystery",
      en: "light, Sophia, mystery"
    },
    chapterSearch: {
      pl: "Sophia, światłość, misterium",
      en: "Sophia, light, mystery"
    },
    fullSearch: {
      pl: "Wpisz motyw lub słowo",
      en: "Enter a theme or word"
    }
  };

  function create(options = {}) {
    const {
      elements = {},
      currentLanguage = () => "pl",
      translate = key => key,
      setText = (element, value) => {
        if (element) element.textContent = value;
      },
      notesController = null,
      glossaryController = null,
      renderDictionarySearch = () => {},
      navigatorRef = typeof navigator !== "undefined" ? navigator : {},
      documentRef = typeof document !== "undefined" ? document : null,
      libraryVersion = "",
      getActiveBook = () => null,
      getBookData = () => ({}),
      bookInfo = key => key,
      supportedReaderModes = () => [],
      syncLanguageSwitches = () => {}
    } = options;

    function setTextForAll(selector, key, value = null) {
      const text = value === null ? translate(key) : value;
      documentRef?.querySelectorAll(selector).forEach(element => setText(element, text));
    }

    function setHtmlForAll(selector, key, value = null) {
      const html = String(value === null ? translate(key) : value).replace("{version}", libraryVersion);
      documentRef?.querySelectorAll(selector).forEach(element => {
        if (element) element.innerHTML = html;
      });
    }

    function setSelectLabels(select, labels) {
      if (!select) return;
      Object.entries(labels).forEach(([value, label]) => {
        const option = select.querySelector(`option[value="${value}"]`);
        if (option) option.textContent = label;
      });
    }

    function setFieldLabel(control, label) {
      const field = control?.closest("label");
      if (field?.firstChild) field.firstChild.textContent = `${label}\n              `;
    }

    function placeholder(key) {
      return PLACEHOLDERS[key]?.[currentLanguage()] || "";
    }

    function detectedLanguages() {
      const languages = navigatorRef.languages?.length
        ? navigatorRef.languages
        : [navigatorRef.language || "pl"];
      return languages.filter(Boolean).map(language => String(language)).join(", ") || "pl";
    }

    function localizePlaceholders() {
      if (elements.search) elements.search.placeholder = placeholder("search");
      if (elements.mobileChapterSearch) elements.mobileChapterSearch.placeholder = placeholder("chapterSearch");
      if (elements.mobileSearch) elements.mobileSearch.placeholder = placeholder("fullSearch");
      if (elements.notes) elements.notes.placeholder = translate("notesPlaceholder");
    }

    function localizeSettings() {
      const english = currentLanguage() === "en";
      setFieldLabel(elements.languageSetting, translate("language"));
      setFieldLabel(elements.themeSetting, translate("theme"));
      setFieldLabel(elements.fontSizeSetting, translate("fontSize"));
      setFieldLabel(elements.lineHeightSetting, translate("lineHeight"));
      setFieldLabel(elements.widthSetting, translate("columnWidth"));
      setFieldLabel(elements.interlinearLayoutSetting, english ? "Interlinear mode" : "Tryb interlinii");
      setFieldLabel(elements.dictionaryScopeSetting, english ? "Dictionary occurrences" : "Wystąpienia w słowniku");
      setText(elements.interlinearLemmaSetting?.closest("label")?.querySelector("span"), english ? "Show lemma" : "Pokazuj lemat");
      setText(elements.interlinearTypeSetting?.closest("label")?.querySelector("span"), english ? "Show grammatical type" : "Pokazuj typ gramatyczny");
      setFieldLabel(elements.glossaryTokenInput, translate("glossaryToken"));
      setFieldLabel(elements.glossaryGlossInput, translate("glossaryGloss"));
      setSelectLabels(elements.languageSetting, { auto: translate("auto"), pl: translate("polish"), en: translate("english") });
      setSelectLabels(elements.themeSetting, { sepia: translate("sepia"), light: translate("light"), dark: translate("dark") });
      setSelectLabels(elements.fontSizeSetting, { small: translate("small"), medium: translate("medium"), large: translate("large") });
      setSelectLabels(elements.lineHeightSetting, { compact: translate("compact"), normal: translate("normal"), wide: translate("wide") });
      setSelectLabels(elements.widthSetting, { standard: translate("standard"), narrow: translate("narrow"), wide: translate("wide") });
      setSelectLabels(elements.interlinearLayoutSetting, {
        compact: english ? "Compact" : "Kompaktowa",
        classic: english ? "Classic" : "Klasyczna",
        grammatical: english ? "Grammatical" : "Gramatyczna",
        expanded: english ? "Expanded" : "Rozszerzona"
      });
      setSelectLabels(elements.dictionaryScopeSetting, {
        current: english ? "Active book only" : "Tylko aktywna księga",
        library: english ? "Whole library" : "Cała biblioteka"
      });
      setText(elements.languageAutoHint, translate("autoLanguageHint").replace("{language}", detectedLanguages()));
      notesController?.refreshLanguage();
      glossaryController?.refreshLanguage();
      renderDictionarySearch();
    }

    function localizeLibraryInfo() {
      setTextForAll("#libraryInfoPanel .library-info-head span", "infoKicker");
      setTextForAll("#libraryInfoPanel .library-info-head h3", "infoTitle");
      setTextForAll("#libraryInfoPanel .library-info-head p", "infoLead");
      setTextForAll("#libraryInfoPanel .library-prose h4", "infoHeading");
      ["infoP1", "infoP2", "infoP3"].forEach((key, index) => {
        setHtmlForAll(`#libraryInfoPanel .library-prose > p:nth-of-type(${index + 1})`, key);
      });
      const labels = ["infoScopeLabel", "infoFormLabel", "infoApparatusLabel", "infoDataLabel", "infoModeLabel"];
      const values = ["infoScopeValue", "infoFormValue", "infoApparatusValue", "infoDataValue", "infoModeValue"];
      documentRef?.querySelectorAll("#libraryInfoPanel .library-info-strip span").forEach((item, index) => {
        item.innerHTML = `<strong>${translate(labels[index])}</strong>${translate(values[index])}`;
      });
    }

    function localizeContactInfo() {
      setTextForAll("#libraryContactPanel .library-info-head span", "contactKicker");
      setTextForAll("#libraryContactPanel .library-info-head h3", "contactTitle");
      setTextForAll("#libraryContactPanel .library-info-head p", "contactLead");
      setTextForAll("#libraryContactPanel .library-prose > p:nth-of-type(1)", "contactP1");
      const emailParagraph = documentRef?.querySelector("#libraryContactPanel .library-prose > p:nth-of-type(2)");
      if (emailParagraph) {
        const link = emailParagraph.querySelector("a");
        emailParagraph.replaceChildren();
        const strong = documentRef.createElement("strong");
        strong.textContent = translate("contactEmailLabel");
        emailParagraph.append(strong, " ");
        if (link) emailParagraph.append(link);
      }
      setTextForAll("#libraryContactPanel .library-prose > p:nth-of-type(3)", "contactP3");
      elements.libraryContactPanel?.setAttribute("aria-label", translate("contact"));
    }

    function localizePrivacyInfo() {
      setTextForAll("#libraryPrivacyPanel .library-info-head span", "privacyKicker");
      setTextForAll("#libraryPrivacyPanel .library-info-head h3", "privacyTitle");
      setTextForAll("#libraryPrivacyPanel .library-info-head p", "privacyLead");
      ["privacyP1", "privacyP2", "privacyP3", "privacyP4", "privacyP5"].forEach((key, index) => {
        setHtmlForAll(`#libraryPrivacyPanel .library-prose > p:nth-of-type(${index + 1})`, key);
      });
    }

    function localizeDictionaryInfo() {
      [
        ["#dictionaryKicker", "dictionaryKicker"],
        ["#dictionaryPanelTitle", "dictionaryPanelTitle"],
        ["#dictionaryPanelLead", "dictionaryPanelLead"],
        ["#dictionaryBrowserTitle", "dictionaryBrowserTitle"],
        ["#dictionaryBrowserLead", "dictionaryBrowserLead"]
      ].forEach(([selector, key]) => setText(documentRef?.querySelector(selector), translate(key)));
      const dictionarySearchLabel = documentRef?.querySelector("#dictionarySearchLabel");
      if (dictionarySearchLabel) {
        const control = dictionarySearchLabel.querySelector(".dictionary-search-control");
        dictionarySearchLabel.replaceChildren(documentRef.createTextNode(translate("dictionarySearchLabel")), control);
      }
      if (elements.dictionarySearchInput) elements.dictionarySearchInput.placeholder = translate("dictionarySearchPlaceholder");
      if (elements.dictionarySearchClear) {
        const clearLabel = translate("dictionarySearchClear");
        elements.dictionarySearchClear.setAttribute("aria-label", clearLabel);
        elements.dictionarySearchClear.title = clearLabel;
      }
    }

    function localizeSupportInfo() {
      setTextForAll("#librarySupportPanel .library-info-head span", "supportKicker");
      setTextForAll("#librarySupportPanel .library-info-head h3", "supportTitle");
      setTextForAll("#librarySupportPanel .library-info-head p", "supportLead");
      setTextForAll("#librarySupportPanel .support-prose > p:nth-of-type(1)", "supportP1");
      setTextForAll("#librarySupportPanel .support-prose > p:nth-of-type(2)", "supportP2");
      setTextForAll("#librarySupportPanel .support-help-box strong", "supportHelpTitle");
      const items = translate("supportHelpItems") || [];
      documentRef?.querySelectorAll("#librarySupportPanel .support-help-box li").forEach((item, index) => {
        setText(item, items[index] || "");
      });
      setTextForAll("#supportPaypalButton span:last-child", "supportPaypal");
      elements.librarySupportPanel?.setAttribute("aria-label", translate("support"));
      elements.supportPaypalButton?.setAttribute("aria-label", translate("supportPaypal"));
    }

    function localizeInfoPanels() {
      localizeLibraryInfo();
      localizeContactInfo();
      localizePrivacyInfo();
      setTextForAll("#libraryChangesPanel .library-info-head span", "changesKicker");
      setTextForAll("#libraryChangesPanel .library-info-head h3", "changesTitle");
      setTextForAll("#libraryChangesPanel .library-info-head p", "changesLead");
      localizeDictionaryInfo();
      setTextForAll("#libraryToolsPanel .library-info-head span", "toolsKicker");
      setTextForAll("#libraryToolsPanel .library-info-head h3", "toolsTitle");
      setTextForAll("#libraryToolsPanel .library-info-head p", "toolsLead");
      localizeSupportInfo();
    }

    function localizeReaderChrome() {
      [
        [".brand p", "librarySubtitle"],
        ["#backToLibraryButton", "backLibrary"],
        [".search span", "search"],
        ['[data-tab="chapters"]', "chapters"],
        ['[data-tab="themes"]', "themes"],
        ['[data-tab="marks"]', "bookmarks"],
        ['[data-tab="addenda"]', "addendaSection"],
        ["#continueButton", "continue"],
        [".page-jump span", "page"],
        ["#polishMode", "polishText"],
        ["#sourceMode", "source"],
        ["#copticMode", "coptic"],
        ["#interlinearMode", "interlinear"],
        ["#copyButton", "copyFragment"],
        ["#addendaSidebarToggle", "showAddenda"],
        ["#aboutToggle", "aboutTranslation"],
        ["#bookmarkButton", "bookmarks"],
        [".reader-focus-toggle span", "focusMode"],
        [".notes h3", "notes"],
        ["#clearNote", "clear"],
        ["#saveStatus", "localSave"],
        ["#offlineNotice", "offline"],
        ["#mobileBackToLibraryButton", "backLibrary"],
        ["#mobileCopyButton", "copyQuote"],
        ["#mobileAboutButton", "aboutTranslation"],
        ["#mobileSettingsButton", "settings"],
        ["#mobileFocusButton", "focusMode"],
        ["#mobileClose", "close"],
        ["#mobilePolishMode", "polishText"],
        ["#mobileSourceMode", "source"],
        ["#mobileCopticMode", "coptic"],
        ["#mobileInterlinearMode", "interlinear"],
        ['[data-mobile-panel="toc"]', "mobileToc"],
        ['[data-mobile-panel="search"]', "mobileSearch"],
        ['[data-mobile-panel="marks"]', "bookmarks"],
        ['[data-mobile-panel="more"]', "mobileMore"],
        ["#focusExit", "exitFocus"],
        [".focus-page-field span", "page"]
      ].forEach(([selector, key]) => setTextForAll(selector, key));

      documentRef?.querySelectorAll(".mobile-panel label.mobile-search span").forEach((item, index) => {
        setText(item, index === 0 ? translate("searchChapters") : translate("searchAll"));
      });
      documentRef?.querySelectorAll(".mobile-field > span").forEach((item, index) => {
        setText(item, index === 0 ? translate("textMode") : translate("citationFormat"));
      });
    }

    function localizeGlobalChrome() {
      [
        [".library-home-copy h2", "libraryTitle"],
        [".library-home-copy > p:not(.eyebrow)", "libraryLead"],
        ["#libraryHomeToggle", "home"],
        ["#libraryBooksToggle", "books"],
        ["#libraryInfoToggle", "info"],
        ["#libraryContactToggle", "contact"],
        ["#libraryPrivacyToggle", "privacy"],
        ["#libraryChangesToggle", "changes"],
        ["#libraryHelpToggle", "help"],
        ["#libraryDictionaryToggle", "dictionary"],
        ["#libraryToolsToggle", "tools"],
        ["#librarySettingsToggle", "settings"],
        ["#librarySupportToggle span:last-child", "support"],
        [".library-card .eyebrow", "currentWorkKicker"],
        [".library-card p", "workSidebarDescription"],
        ["#openWorkButton", "read"],
        [".work-tile.is-available span", "workStatus"],
        [".work-tile.is-available p", "workDescription"],
        [".work-tile.is-planned span", "planned"],
        [".work-tile.is-planned h3", "nextTexts"],
        [".work-tile.is-planned p", "nextTextsNote"],
        ["#thomasDetailsToggle", "details"],
        ["#thomasDetailsPanel header span", "planned"],
        ["#thomasDetailsPanel header h3", "nextTexts"],
        ["#thomasDetailsPanel header p", "thomasDetailsLead"],
        ["#thomasDetailsPanel .planned-work-grid div:nth-child(1) strong", "thomasStatusLabel"],
        ["#thomasDetailsPanel .planned-work-grid div:nth-child(1) span", "thomasStatusValue"],
        ["#thomasDetailsPanel .planned-work-grid div:nth-child(2) strong", "thomasSourceLabel"],
        ["#thomasDetailsPanel .planned-work-grid div:nth-child(2) span", "thomasSourceValue"],
        ["#thomasDetailsPanel .planned-work-grid div:nth-child(3) strong", "thomasFormLabel"],
        ["#thomasDetailsPanel .planned-work-grid div:nth-child(3) span", "thomasFormValue"],
        ["#thomasDetailsPanel .planned-work-grid div:nth-child(4) strong", "thomasNextLabel"],
        ["#thomasDetailsPanel .planned-work-grid div:nth-child(4) span", "thomasNextValue"],
        ["#settingsPanel .library-info-head span", "settingsKicker"],
        ["#settingsPanel .library-info-head h3", "settingsTitle"],
        ["#settingsPanel .library-info-head p", "settingsLead"],
        [".backup-settings strong", "backupTitle"],
        [".glossary-settings strong", "glossaryTitle"],
        ["#chooseBackupFolder", "chooseBackupFolder"],
        ["#exportNotesButton", "exportNotes"],
        ["#importNotesButton", "importNotes"],
        ["#saveGlossButton", "saveGloss"],
        ["#clearGlossButton", "clearGlossary"],
        ["#exportGlossaryButton", "exportGlossary"],
        ["#importGlossaryButton", "importGlossary"],
        ["#footerInfoButton", "info"],
        ["#footerContactButton", "contact"],
        ["#footerPrivacyButton", "privacy"],
        ["#footerChangesButton", "changes"],
        ["#footerSupportButton span:last-child", "support"],
        [".site-footer.library-only > div:first-child > strong", "libraryTitle"],
        [".site-footer.library-only > div:first-child p:not(.site-copyright)", "footerLead"]
      ].forEach(([selector, key]) => setTextForAll(selector, key));
      elements.thomasDetailsPanel?.setAttribute("aria-label", translate("thomasDetailsAria"));
    }

    function localizeDataText() {
      const english = currentLanguage() === "en";
      documentRef?.querySelectorAll("[data-i18n-pl][data-i18n-en]").forEach(item => {
        const value = english ? item.dataset.i18nEn : item.dataset.i18nPl;
        if (typeof value === "string") setText(item, value);
      });
      const thomasAbbreviation = documentRef?.querySelector("#thomasReadingRoomAbbreviation");
      if (thomasAbbreviation) {
        setText(thomasAbbreviation, english ? "Gos. Thom." : "EwTm");
        thomasAbbreviation.title = english ? "Gospel of Thomas" : "Ewangelia Tomasza";
      }
    }

    function localizeBookMeta() {
      const data = getBookData() || {};
      documentRef?.querySelectorAll(".work-meta article").forEach((item, index) => {
        const labels = ["status", "sourceBase", "pagination", "rights"];
        const values = [bookInfo("status"), bookInfo("sourceShort"), bookInfo("pagination"), bookInfo("rightsShort")];
        setText(item.querySelector("span"), translate(labels[index]));
        setText(item.querySelector("strong"), values[index]);
      });
      documentRef?.querySelectorAll(".hero-stats span").forEach((item, index) => {
        const strong = item.querySelector("strong")?.outerHTML || "";
        if (index === 0) item.innerHTML = `${strong} ${Number(data.pageCount) === 1 ? bookInfo("statUnitSingular") : bookInfo("statUnitPlural")}`;
        if (index === 1) item.innerHTML = `${strong} ${bookInfo("structureLabel")}`;
        if (index === 2) item.innerHTML = `${strong} ${translate("libraryVersionLabel")}`;
      });
    }

    function bookLayersLabel() {
      const modes = supportedReaderModes(getActiveBook(), true);
      const labels = ["PL"];
      if (modes.includes("source")) labels.push("EN");
      if (modes.includes("coptic")) labels.push("COPT");
      return labels.join("/");
    }

    function localizeBookInfo() {
      const activeBook = getActiveBook();
      const data = getBookData() || {};
      const bookTitle = activeBook?.title || data.title || "Pistis Sophia";
      setTextForAll(".reader-hero .eyebrow", null, bookInfo("eyebrow"));
      setTextForAll(".reader-hero h2", null, bookTitle);
      setTextForAll(".reader-hero .book-layer-label", null, bookLayersLabel());
      setTextForAll(".reader-hero .hero-subtitle", null, bookInfo("subtitle"));
      setTextForAll(".mobile-book-head div > span", null, bookTitle);
      setTextForAll(".mobile-book-head strong", null, bookInfo("mobileMeta"));
      setTextForAll(".library-card h2", null, bookTitle);
      setTextForAll(".library-card p", null, bookInfo("sidebarDescription"));
      setTextForAll("#aboutPanel h3:first-of-type", null, bookInfo("aboutTitle"));
      setHtmlForAll("#aboutPanel > p:first-of-type", null, bookInfo("aboutLead"));
      const standardAboutFields = [
        ["aboutSourceLabel", "aboutSourceValue"],
        ["aboutCopticLabel", "aboutCopticValue"],
        ["aboutMethodLabel", "aboutMethodValue"],
        ["aboutApparatusLabel", "aboutApparatusValue"],
        ["aboutRightsLabel", "aboutRightsValue"]
      ];
      const philipAboutFields = [
        ["aboutSourceLabel", "aboutSourceValue"],
        ["aboutCopticLabel", "aboutCopticValue"],
        ["aboutMethodLabel", "aboutMethodValue"],
        ["aboutTerminologyLabel", "aboutTerminologyValue"]
      ];
      const pistisAboutFields = [
        ["aboutSourceLabel", "aboutSourceValue"],
        ["aboutComparisonLabel", "aboutComparisonValue"],
        ["aboutProcessLabel", "aboutProcessValue"],
        ["aboutCopticLabel", "aboutCopticValue"],
        ["aboutMethodLabel", "aboutMethodValue"],
        ["aboutTerminologyLabel", "aboutTerminologyValue"],
        ["aboutApparatusLabel", "aboutApparatusValue"],
        ["aboutRightsLabel", "aboutRightsValue"]
      ];
      const aboutFields = activeBook?.id === "pistis-sophia"
        ? pistisAboutFields
        : (activeBook?.id === "gospel-of-philip" ? philipAboutFields : standardAboutFields);
      documentRef?.querySelectorAll("#aboutPanel dl div").forEach((item, index) => {
        const field = aboutFields[index];
        item.hidden = !field;
        if (!field) {
          setText(item.querySelector("dt"), "");
          setText(item.querySelector("dd"), "");
          return;
        }
        setText(item.querySelector("dt"), bookInfo(field[0]));
        const value = item.querySelector("dd");
        if (value) value.innerHTML = bookInfo(field[1]);
      });
      setTextForAll("#aboutPanel h3:nth-of-type(2)", "citeTitle");
      setHtmlForAll("#aboutPanel > p:nth-of-type(2)", null, bookInfo("citeSimple").replace("{version}", libraryVersion));
      setHtmlForAll("#aboutPanel > p:nth-of-type(3)", null, bookInfo("citeScholarly"));
      setTextForAll(".legal-footer strong", null, bookInfo("legalTitle"));
      setHtmlForAll(".legal-footer p:nth-of-type(1)", null, bookInfo("legalP1"));
      setHtmlForAll(".legal-footer p:nth-of-type(2)", null, bookInfo("legalP2"));
      setHtmlForAll(".legal-footer p:nth-of-type(3)", null, bookInfo("legalP3"));
    }

    function localizeModeControls() {
      const activeBook = getActiveBook();
      const isLogionReader = activeBook?.type === "logion-reader";
      const isPhilipBook = activeBook?.id === "gospel-of-philip";
      const citationUnitLabel = isPhilipBook
        ? (currentLanguage() === "pl" ? "Sekcja" : "Section")
        : "Logion";
      const citationSourceLabel = currentLanguage() === "pl" ? "Źródła" : "Sources";
      setText(documentRef?.querySelector('[data-focus-mode="pl"]'), translate("polishText"));
      setText(documentRef?.querySelector('[data-focus-mode="source"]'), translate("source"));
      setText(documentRef?.querySelector('[data-focus-mode="coptic"]'), translate("coptic"));
      setText(documentRef?.querySelector('[data-focus-mode="interlinear"]'), translate("interlinear"));
      setSelectLabels(elements.citationFormat, {
        simple: translate("simpleCitation"),
        scholarly: translate("scholarlyCitation"),
        mead: isLogionReader ? citationUnitLabel : "Mead",
        schwpet: isLogionReader ? citationSourceLabel : "Schw.-Pet."
      });
      setText(documentRef?.querySelector('[data-mobile-citation="simple"]'), translate("simpleCitation"));
      setText(documentRef?.querySelector('[data-mobile-citation="scholarly"]'), translate("scholarlyCitation"));
      setText(documentRef?.querySelector('[data-mobile-citation="mead"]'), isLogionReader ? citationUnitLabel : "Mead");
      setText(documentRef?.querySelector('[data-mobile-citation="schwpet"]'), isLogionReader ? citationSourceLabel : "Schw.-Pet.");
    }

    function localizeDynamicReader() {
      localizeDataText();
      localizeBookMeta();
      localizeModeControls();
      syncLanguageSwitches();
    }

    return {
      localizeDynamicReader,
      localizeBookInfo,
      localizeGlobalChrome,
      localizeInfoPanels,
      localizePlaceholders,
      localizeReaderChrome,
      localizeSettings,
      placeholder
    };
  }

  return { create };
});
