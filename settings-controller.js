(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GNOSTYK_SETTINGS_CONTROLLER = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const ALIGNMENTS = new Set(["left", "justify", "center"]);
  const SELECT_SETTING_KEYS = Object.freeze({
    languageSetting: "language",
    themeSetting: "theme",
    fontSizeSetting: "fontSize",
    lineHeightSetting: "lineHeight",
    widthSetting: "width",
    interlinearLayoutSetting: "interlinearLayout",
    dictionaryScopeSetting: "dictionaryScope"
  });
  const CHECKBOX_SETTING_KEYS = Object.freeze({
    bookJustifySetting: "bookJustify",
    interlinearExperimentalSetting: "interlinearExperimental",
    interlinearLemmaSetting: "interlinearShowLemma",
    interlinearTypeSetting: "interlinearShowType"
  });

  function normalizeAlignment(settings) {
    const alignment = ALIGNMENTS.has(settings.textAlignment)
      ? settings.textAlignment
      : (settings.bookJustify === false ? "left" : "justify");
    settings.textAlignment = alignment;
    settings.bookJustify = alignment === "justify";
    return alignment;
  }

  function setValue(element, value) {
    if (element) element.value = value;
  }

  function apply(settings, elements, options = {}) {
    const documentRef = options.document || document;
    const language = options.language === "en" ? "en" : "pl";
    const alignment = normalizeAlignment(settings);
    const rootElement = documentRef.documentElement;
    const body = documentRef.body;

    rootElement.lang = language;
    rootElement.dataset.theme = settings.theme;
    rootElement.style.backgroundColor = settings.theme === "light"
      ? "#f8f5ee"
      : (settings.theme === "sepia" ? "#e8dcc5" : "#090806");
    rootElement.style.colorScheme = settings.theme === "dark" ? "dark" : "light";
    body.dataset.theme = settings.theme;
    body.dataset.fontSize = settings.fontSize;
    body.dataset.lineHeight = settings.lineHeight;
    body.dataset.width = settings.width;
    body.dataset.textAlign = alignment;
    body.dataset.bookJustify = alignment === "justify" ? "true" : "false";
    body.dataset.interlinearLayout = settings.interlinearLayout || "classic";

    setValue(elements.languageSetting, settings.language);
    setValue(elements.themeSetting, settings.theme);
    setValue(elements.fontSizeSetting, settings.fontSize);
    setValue(elements.lineHeightSetting, settings.lineHeight);
    setValue(elements.widthSetting, settings.width);
    if (elements.bookJustifySetting) elements.bookJustifySetting.checked = alignment === "justify";

    const alignmentLabels = language === "pl"
      ? { left: "Wyrównaj do lewej", justify: "Wyjustuj", center: "Wyśrodkuj" }
      : { left: "Align left", justify: "Justify", center: "Center" };
    elements.textAlignControls?.setAttribute("aria-label", language === "pl" ? "Wyrównanie tekstu" : "Text alignment");
    elements.textAlignButtons?.forEach(button => {
      const active = button.dataset.textAlign === alignment;
      const label = alignmentLabels[button.dataset.textAlign] || "";
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
    });

    if (elements.interlinearExperimentalSetting) {
      elements.interlinearExperimentalSetting.checked = settings.interlinearExperimental === true;
    }
    setValue(elements.interlinearLayoutSetting, settings.interlinearLayout || "classic");
    const interlinearEnabled = settings.interlinearExperimental === true;
    [elements.interlinearLayoutSetting, elements.interlinearLemmaSetting, elements.interlinearTypeSetting]
      .filter(Boolean)
      .forEach(control => {
        control.disabled = !interlinearEnabled;
      });
    if (elements.interlinearLemmaSetting) elements.interlinearLemmaSetting.checked = settings.interlinearShowLemma !== false;
    if (elements.interlinearTypeSetting) elements.interlinearTypeSetting.checked = settings.interlinearShowType === true;
    setValue(elements.dictionaryScopeSetting, settings.dictionaryScope || "current");
  }

  function bind(options) {
    const {
      elements,
      settings,
      listen,
      commit,
      clearSessionLanguage,
      leaveInterlinearMode,
      setInterfaceLanguage
    } = options;

    elements.textAlignButtons?.forEach(button => {
      listen(button, "click", () => {
        const alignment = button.dataset.textAlign;
        if (!ALIGNMENTS.has(alignment)) return;
        settings.textAlignment = alignment;
        settings.bookJustify = alignment === "justify";
        commit();
      });
    });

    Object.keys(SELECT_SETTING_KEYS).map(key => elements[key]).filter(Boolean).forEach(control => {
      listen(control, "change", event => {
        const key = SELECT_SETTING_KEYS[event.target.id];
        if (!key) return;
        settings[key] = event.target.value;
        if (event.target.id === "languageSetting") clearSessionLanguage();
        commit({ feedback: true });
      });
    });

    Object.keys(CHECKBOX_SETTING_KEYS).map(key => elements[key]).filter(Boolean).forEach(control => {
      listen(control, "change", event => {
        const key = CHECKBOX_SETTING_KEYS[event.target.id];
        if (!key) return;
        settings[key] = Boolean(event.target.checked);
        if (event.target.id === "bookJustifySetting") {
          settings.textAlignment = event.target.checked ? "justify" : "left";
        }
        if (event.target.id === "interlinearExperimentalSetting" && !settings.interlinearExperimental) {
          leaveInterlinearMode();
        }
        commit({ feedback: true });
      });
    });

    listen(elements.saveSettingsButton, "click", () => commit({ feedback: true }));
    elements.languageSwitchButtons?.forEach(button => {
      listen(button, "click", () => setInterfaceLanguage(button.dataset.languageSwitch));
    });
  }

  return Object.freeze({
    apply,
    bind,
    normalizeAlignment,
    selectSettingKeys: SELECT_SETTING_KEYS,
    checkboxSettingKeys: CHECKBOX_SETTING_KEYS
  });
});
