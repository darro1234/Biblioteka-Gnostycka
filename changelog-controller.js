(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GNOSTYK_CHANGELOG_CONTROLLER = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  function create(options = {}) {
    const {
      elements = {},
      libraryMeta,
      state,
      currentLanguage = () => "pl",
      translate = key => key,
      setText = (element, value) => {
        if (element) element.textContent = value;
      },
      escapeHtml = value => String(value || ""),
      parseChangelogGroups,
      fallbackChangelog = "# Changelog\n",
      documentRef = typeof document !== "undefined" ? document : null,
      locationRef = typeof location !== "undefined" ? location : { protocol: "" },
      fetchRef = typeof fetch === "function" ? fetch.bind(globalThis) : null
    } = options;

    function setVersion(version) {
      libraryMeta.version = version;
      setText(elements.libraryVersion, version);
      setText(elements.libraryVersionFooter, version);
      setText(elements.libraryVersionFooterHome, version);
      documentRef?.querySelectorAll(".inline-library-version").forEach(item => setText(item, version));
    }

    function pointsForGroup(group, wantedLocale) {
      const directPoints = group.points[wantedLocale] || [];
      const allPoints = group.points.all || [];
      const fallbackLocale = wantedLocale === "en" ? "pl" : "en";
      const fallbackPoints = group.points[fallbackLocale] || [];
      const points = directPoints.length ? directPoints : (allPoints.length ? allPoints : fallbackPoints);
      if (!points.length && group.title) return [group.title];
      return points;
    }

    function renderHomeUpdates(groups) {
      if (!elements.homeRecentUpdates) return;
      const wantedLocale = currentLanguage() === "en" ? "en" : "pl";
      const items = [];
      for (const group of groups) {
        const points = pointsForGroup(group, wantedLocale);
        if (!points.length) continue;
        items.push({ version: group.version, point: points[0] });
        if (items.length >= 3) break;
      }
      if (!items.length) return;
      elements.homeRecentUpdates.innerHTML = items.map(item => `
        <li>
          <strong>${escapeHtml(item.version)}</strong>
          <span>${escapeHtml(String(item.point || ""))}</span>
        </li>
      `).join("");
    }

    function localizeRenderedUpdates() {
      if (!elements.libraryUpdates) return;
      elements.libraryUpdates.querySelectorAll("[data-localize]").forEach(item => {
        const key = item.dataset.localize;
        if (key) setText(item, translate(key));
      });
    }

    function render(text) {
      const wantedLocale = currentLanguage() === "en" ? "en" : "pl";
      const groups = parseChangelogGroups(text);
      renderHomeUpdates(groups);
      if (!elements.libraryUpdates) {
        localizeRenderedUpdates();
        return;
      }

      const renderedGroups = [];
      for (const group of groups) {
        const points = pointsForGroup(group, wantedLocale);
        if (!points.length) continue;
        renderedGroups.push({ version: group.version, points });
        if (renderedGroups.length >= 25) break;
      }

      const rendered = renderedGroups.map(group => `
        <li class="library-update-group">
          <strong>${escapeHtml(group.version)}</strong>
          <ul>
            ${group.points.map(point => `<li>${escapeHtml(String(point || ""))}</li>`).join("")}
          </ul>
        </li>
      `);
      if (rendered.length) elements.libraryUpdates.innerHTML = rendered.join("");
      localizeRenderedUpdates();
    }

    function refreshLanguage() {
      if (state.changelogText) render(state.changelogText);
      else localizeRenderedUpdates();
    }

    async function load() {
      setVersion(libraryMeta.version);
      if (locationRef.protocol === "file:") {
        state.changelogText = fallbackChangelog;
        render(fallbackChangelog);
        return;
      }
      if (!fetchRef) return;
      try {
        const response = await fetchRef("./PUBLIC_CHANGELOG.md", { cache: "no-store" });
        if (!response.ok) return;
        state.changelogText = await response.text();
        render(state.changelogText);
      } catch {
        setVersion(libraryMeta.version);
      }
    }

    return {
      load,
      localizeRenderedUpdates,
      pointsForGroup,
      refreshLanguage,
      render,
      setVersion
    };
  }

  return { create };
});
