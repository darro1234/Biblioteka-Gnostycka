(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GNOSTYK_NOTES_CONTROLLER = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const BACKUP_FILE = "gnostyk-notes-backup.json";
  const DB_NAME = "gnostyk-notes-backup";
  const STORE_NAME = "handles";
  const HANDLE_KEY = "notesDirectory";

  function create(options) {
    const {
      state,
      elements,
      stateStore,
      activeBookId,
      libraryVersion,
      translate,
      setText,
      setValue,
      renderReader,
      renderLists,
      renderMobileNavigation,
      markButtonHtml,
      onSettingsImported,
      onMobileBookmark,
      windowRef = window,
      documentRef = document
    } = options;
    let backupTimer = null;
    let backupStatusKey = "backupStatusLocal";

    function supportsFolderBackup() {
      return Boolean(windowRef.showDirectoryPicker && windowRef.isSecureContext && windowRef.indexedDB);
    }

    function openBackupDb() {
      return new Promise((resolve, reject) => {
        const request = windowRef.indexedDB.open(DB_NAME, 1);
        request.onupgradeneeded = () => request.result.createObjectStore(STORE_NAME);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
    }

    async function getStoredDirectoryHandle() {
      if (!supportsFolderBackup()) return null;
      const db = await openBackupDb();
      return new Promise((resolve, reject) => {
        const request = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(HANDLE_KEY);
        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () => reject(request.error);
      });
    }

    async function storeDirectoryHandle(handle) {
      const db = await openBackupDb();
      return new Promise((resolve, reject) => {
        const request = db.transaction(STORE_NAME, "readwrite").objectStore(STORE_NAME).put(handle, HANDLE_KEY);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
    }

    async function verifyDirectoryPermission(handle, mode = "readwrite") {
      if (!handle) return false;
      const permission = { mode };
      if ((await handle.queryPermission(permission)) === "granted") return true;
      return (await handle.requestPermission(permission)) === "granted";
    }

    function payload() {
      return {
        type: "gnostyk-notes-backup",
        version: libraryVersion,
        savedAt: new Date().toISOString(),
        bookId: activeBookId,
        notes: state.notes,
        marks: state.marks,
        lastPage: state.page,
        settings: state.settings
      };
    }

    function setBackupStatus(key) {
      backupStatusKey = key;
      setText(elements.backupStatus, translate(key));
    }

    function saveMarks() {
      stateStore.saveBookmarks(activeBookId, state.marks);
    }

    function saveNotes() {
      stateStore.saveNotes(activeBookId, state.notes);
      scheduleBackup();
    }

    function applyPayload(imported) {
      if (!imported || imported.type !== "gnostyk-notes-backup") throw new Error("Invalid backup");
      state.notes = imported.notes && typeof imported.notes === "object" && !Array.isArray(imported.notes)
        ? imported.notes
        : {};
      state.marks = Array.isArray(imported.marks)
        ? [...new Set(imported.marks.map(Number).filter(Number.isFinite))]
        : state.marks;
      if (imported.settings && typeof imported.settings === "object" && !Array.isArray(imported.settings)) {
        Object.assign(state.settings, imported.settings);
        onSettingsImported?.();
      }
      saveMarks();
      stateStore.saveNotes(activeBookId, state.notes);
      renderReader();
      renderLists();
    }

    async function writeBackupToDirectory(handle) {
      if (!handle || !(await verifyDirectoryPermission(handle))) return false;
      const fileHandle = await handle.getFileHandle(BACKUP_FILE, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(JSON.stringify(payload(), null, 2));
      await writable.close();
      setBackupStatus("backupStatusSaved");
      windowRef.setTimeout(() => setBackupStatus("backupStatusReady"), 1400);
      return true;
    }

    function scheduleBackup() {
      windowRef.clearTimeout(backupTimer);
      backupTimer = windowRef.setTimeout(async () => {
        try {
          const handle = await getStoredDirectoryHandle();
          if (handle) await writeBackupToDirectory(handle);
        } catch {
          setBackupStatus("backupStatusError");
        }
      }, 700);
    }

    async function chooseBackupFolder() {
      if (!supportsFolderBackup()) {
        setBackupStatus("backupStatusUnsupported");
        return;
      }
      try {
        const handle = await windowRef.showDirectoryPicker({ mode: "readwrite" });
        if (!(await verifyDirectoryPermission(handle))) return;
        await storeDirectoryHandle(handle);
        await writeBackupToDirectory(handle);
        setBackupStatus("backupStatusReady");
      } catch (error) {
        if (error?.name !== "AbortError") setBackupStatus("backupStatusError");
      }
    }

    function exportBackup() {
      const blob = new Blob([JSON.stringify(payload(), null, 2)], { type: "application/json" });
      const link = documentRef.createElement("a");
      const url = URL.createObjectURL(blob);
      link.href = url;
      link.download = BACKUP_FILE;
      documentRef.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setBackupStatus("backupStatusSaved");
    }

    function importBackupFile(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          applyPayload(JSON.parse(reader.result));
          setBackupStatus("backupStatusRestored");
          scheduleBackup();
        } catch {
          setBackupStatus("backupStatusError");
        }
      };
      reader.onerror = () => setBackupStatus("backupStatusError");
      reader.readAsText(file);
    }

    async function restoreStoredBackup() {
      if (Object.keys(state.notes || {}).length) {
        setBackupStatus(supportsFolderBackup() ? "backupStatusLocal" : "backupStatusUnsupported");
        return;
      }
      try {
        const handle = await getStoredDirectoryHandle();
        if (!handle || !(await verifyDirectoryPermission(handle, "read"))) {
          setBackupStatus(supportsFolderBackup() ? "backupStatusLocal" : "backupStatusUnsupported");
          return;
        }
        const fileHandle = await handle.getFileHandle(BACKUP_FILE);
        const file = await fileHandle.getFile();
        applyPayload(JSON.parse(await file.text()));
        setBackupStatus("backupStatusRestored");
      } catch {
        setBackupStatus(supportsFolderBackup() ? "backupStatusLocal" : "backupStatusUnsupported");
      }
    }

    function toggleBookmark() {
      state.marks = state.marks.includes(state.page)
        ? state.marks.filter(page => page !== state.page)
        : [...state.marks, state.page];
      saveMarks();
      renderReader();
      renderMarks();
      renderMobileNavigation();
    }

    function updateNote(value) {
      state.notes[state.page] = value;
      saveNotes();
      setText(elements.saveStatus, translate("saved"));
      windowRef.setTimeout(() => setText(elements.saveStatus, translate("localSave")), 900);
    }

    function clearNote() {
      delete state.notes[state.page];
      saveNotes();
      setValue(elements.notes, "");
    }

    function renderPageState() {
      elements.bookmark?.classList.toggle("is-active", state.marks.includes(state.page));
      setValue(elements.notes, state.notes[state.page] || "");
    }

    function renderMarks() {
      const marks = [...state.marks].sort((a, b) => a - b);
      if (elements.marks) {
        elements.marks.innerHTML = marks.map(markButtonHtml).join("")
          || `<div class="empty">${translate("noBookmarks")}</div>`;
      }
    }

    function refreshLanguage() {
      setBackupStatus(backupStatusKey);
    }

    function bind(listen) {
      listen(elements.chooseBackupFolder, "click", chooseBackupFolder);
      listen(elements.exportNotes, "click", exportBackup);
      listen(elements.importNotes, "click", () => elements.restoreNotesInput?.click());
      listen(elements.restoreNotesInput, "change", event => {
        importBackupFile(event.target.files?.[0]);
        event.target.value = "";
      });
      listen(elements.bookmark, "click", toggleBookmark);
      listen(elements.mobileBookmark, "click", () => {
        toggleBookmark();
        onMobileBookmark?.();
      });
      listen(elements.notes, "input", event => updateNote(event.target.value));
      listen(elements.clearNote, "click", clearNote);
    }

    return Object.freeze({
      applyPayload,
      bind,
      exportBackup,
      importBackupFile,
      payload,
      refreshLanguage,
      renderMarks,
      renderPageState,
      restoreStoredBackup,
      saveMarks,
      saveNotes,
      scheduleBackup,
      supportsFolderBackup,
      toggleBookmark
    });
  }

  return Object.freeze({ create });
});
