/**
 * CampusSphere Unified Database Layer
 * Supports active SQLite backend over REST API with automatic IndexedDB client-side persistence fallback.
 */

window.DB = (function() {
  const API_BASE = window.location.origin.includes("http") ? window.location.origin : "http://localhost:8000";
  let mode = "unknown"; // "sqlite" or "indexeddb"
  let idb = null;
  const DB_NAME = "CampusSphere_DB";
  const DB_VERSION = 1;

  // Initialize DB
  async function init() {
    try {
      // 1. Try pinging SQLite REST backend
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 1200);

      const res = await fetch(`${API_BASE}/api/health`, {
        signal: controller.signal,
        headers: { 'Accept': 'application/json' }
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        mode = "sqlite";
        console.log("[DB] Connected to SQLite Backend REST API at", API_BASE);
        updateStatusBadge();
        return;
      }
    } catch (e) {
      // Backend not running on this origin/port
    }

    // 2. Fallback to browser-native IndexedDB
    mode = "indexeddb";
    console.log("[DB] Using Browser Native IndexedDB Storage");
    await initIndexedDB();
    updateStatusBadge();
  }

  function getMode() {
    return mode;
  }

  function updateStatusBadge() {
    const badge = document.getElementById("db-status-badge");
    if (!badge) return;

    if (mode === "sqlite") {
      badge.innerHTML = `
        <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span class="text-emerald-700 font-bold">SQLite DB Connected</span>
      `;
      badge.className = "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 border border-emerald-200 cursor-pointer hover:bg-emerald-100 transition-colors";
    } else {
      badge.innerHTML = `
        <span class="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
        <span class="text-blue-700 font-bold">IndexedDB Storage</span>
      `;
      badge.className = "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 border border-blue-200 cursor-pointer hover:bg-blue-100 transition-colors";
    }
  }

  // --- IndexedDB Implementation ---
  function initIndexedDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        console.warn("[DB] IndexedDB not supported in this environment");
        return resolve();
      }

      const req = indexedDB.open(DB_NAME, DB_VERSION);

      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        
        // Create object stores
        if (!db.objectStoreNames.contains("quiz_scores")) {
          db.createObjectStore("quiz_scores", { keyPath: "id", autoIncrement: true });
        }
        if (!db.objectStoreNames.contains("forum_doubts")) {
          db.createObjectStore("forum_doubts", { keyPath: "id", autoIncrement: true });
        }
        if (!db.objectStoreNames.contains("study_pods")) {
          db.createObjectStore("study_pods", { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains("startups")) {
          db.createObjectStore("startups", { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains("pitch_decks")) {
          db.createObjectStore("pitch_decks", { keyPath: "id", autoIncrement: true });
        }
        if (!db.objectStoreNames.contains("borrowed_books")) {
          db.createObjectStore("borrowed_books", { keyPath: "id", autoIncrement: true });
        }
        if (!db.objectStoreNames.contains("projects")) {
          db.createObjectStore("projects", { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains("idea_blueprints")) {
          db.createObjectStore("idea_blueprints", { keyPath: "id", autoIncrement: true });
        }
      };

      req.onsuccess = async (e) => {
        idb = e.target.result;
        await seedIndexedDBIfEmpty();
        resolve();
      };

      req.onerror = (e) => {
        console.error("[DB] IndexedDB error", e);
        reject(e);
      };
    });
  }

  async function seedIndexedDBIfEmpty() {
    if (!idb) return;
    const podsCount = await idbCount("study_pods");
    if (podsCount === 0 && window.APP_DATA) {
      // Seed pods
      for (const p of window.APP_DATA.peerLearning.studyPods) {
        await idbAdd("study_pods", p);
      }
      // Seed doubts
      for (const d of window.APP_DATA.peerLearning.discussions) {
        await idbAdd("forum_doubts", d);
      }
      // Seed startups
      for (const s of window.APP_DATA.startup.incubatedStartups) {
        await idbAdd("startups", s);
      }
      // Seed projects
      for (const proj of window.APP_DATA.projects.campusProjects) {
        await idbAdd("projects", proj);
      }
      console.log("[DB] IndexedDB seeded with initial campus records");
    }
  }

  function idbGet(storeName, key) {
    return new Promise((resolve) => {
      const tx = idb.transaction(storeName, "readonly");
      const store = tx.objectStore(storeName);
      const req = store.get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
  }

  function idbGetAll(storeName) {
    return new Promise((resolve) => {
      if (!idb) return resolve([]);
      const tx = idb.transaction(storeName, "readonly");
      const store = tx.objectStore(storeName);
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  }

  function idbAdd(storeName, item) {
    return new Promise((resolve, reject) => {
      if (!idb) return resolve();
      const tx = idb.transaction(storeName, "readwrite");
      const store = tx.objectStore(storeName);
      const req = store.add(item);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function idbPut(storeName, item) {
    return new Promise((resolve, reject) => {
      if (!idb) return resolve();
      const tx = idb.transaction(storeName, "readwrite");
      const store = tx.objectStore(storeName);
      const req = store.put(item);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function idbCount(storeName) {
    return new Promise((resolve) => {
      if (!idb) return resolve(0);
      const tx = idb.transaction(storeName, "readonly");
      const store = tx.objectStore(storeName);
      const req = store.count();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(0);
    });
  }

  // --- CRUD API Methods ---

  // 1. Placement Quiz Scores
  async function saveQuizScore(record) {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/quiz-scores`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record)
        });
        return await res.json();
      } catch (e) { console.error(e); }
    }
    return await idbAdd("quiz_scores", { ...record, timestamp: new Date().toISOString() });
  }

  async function getQuizScores() {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/quiz-scores`);
        return await res.json();
      } catch (e) { console.error(e); }
    }
    return await idbGetAll("quiz_scores");
  }

  // 2. Peer Doubts & Forum
  async function saveDoubt(doubt) {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/doubts`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(doubt)
        });
        return await res.json();
      } catch (e) { console.error(e); }
    }
    return await idbAdd("forum_doubts", {
      ...doubt,
      upvotes: doubt.upvotes || 1,
      replies_count: 0,
      created_at: new Date().toISOString()
    });
  }

  async function getDoubts() {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/doubts`);
        return await res.json();
      } catch (e) { console.error(e); }
    }
    return await idbGetAll("forum_doubts");
  }

  async function upvoteDoubt(id) {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/doubts/${id}/upvote`, { method: "POST" });
        return await res.json();
      } catch (e) { console.error(e); }
    }
    const item = await idbGet("forum_doubts", id);
    if (item) {
      item.upvotes = (item.upvotes || 0) + 1;
      await idbPut("forum_doubts", item);
    }
  }

  // 3. Study Pods
  async function getPods() {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/pods`);
        const rows = await res.json();
        // Parse comma-separated tags back to array if needed
        return rows.map(r => ({
          ...r,
          tags: typeof r.tags === 'string' ? r.tags.split(',').map(s=>s.trim()) : r.tags
        }));
      } catch (e) { console.error(e); }
    }
    return await idbGetAll("study_pods");
  }

  async function joinPod(id) {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/pods/${id}/join`, { method: "POST" });
        return await res.json();
      } catch (e) { console.error(e); }
    }
    const pod = await idbGet("study_pods", id);
    if (pod && pod.members_count < pod.max_members) {
      pod.members_count++;
      await idbPut("study_pods", pod);
    }
  }

  // 4. Startups
  async function saveStartup(startup) {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/startups`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: {
            ...startup,
            looking_for: Array.isArray(startup.looking_for) ? startup.looking_for.join(', ') : startup.looking_for
          }
        });
        return await res.json();
      } catch (e) { console.error(e); }
    }
    return await idbAdd("startups", startup);
  }

  async function getStartups() {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/startups`);
        const rows = await res.json();
        return rows.map(r => ({
          ...r,
          lookingFor: typeof r.looking_for === 'string' ? r.looking_for.split(',').map(s=>s.trim()) : (r.lookingFor || [])
        }));
      } catch (e) { console.error(e); }
    }
    const startups = await idbGetAll("startups");
    return startups.map(r => ({
      ...r,
      lookingFor: r.lookingFor || (typeof r.looking_for === 'string' ? r.looking_for.split(',').map(s=>s.trim()) : [])
    }));
  }

  // 5. Pitch Decks
  async function savePitchDeck(deck) {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/pitch-decks`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(deck)
        });
        return await res.json();
      } catch (e) { console.error(e); }
    }
    return await idbAdd("pitch_decks", { ...deck, created_at: new Date().toISOString() });
  }

  async function getPitchDecks() {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/pitch-decks`);
        return await res.json();
      } catch (e) { console.error(e); }
    }
    return await idbGetAll("pitch_decks");
  }

  // 6. Borrowed Books
  async function saveBorrowedBook(bookId, bookTitle) {
    const record = { book_id: bookId, book_title: bookTitle };
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/borrowed-books`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record)
        });
        return await res.json();
      } catch (e) { console.error(e); }
    }
    return await idbAdd("borrowed_books", {
      ...record,
      borrowed_date: new Date().toISOString(),
      due_date: new Date(Date.now() + 14 * 86400000).toISOString(),
      status: "Active (14 Days)"
    });
  }

  async function getBorrowedBooks() {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/borrowed-books`);
        return await res.json();
      } catch (e) { console.error(e); }
    }
    return await idbGetAll("borrowed_books");
  }

  // 7. Projects
  async function saveProject(project) {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/projects`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...project,
            team: Array.isArray(project.team) ? project.team.join(', ') : project.team,
            tags: Array.isArray(project.tags) ? project.tags.join(', ') : project.tags,
            looking_for: Array.isArray(project.lookingFor) ? project.lookingFor.join(', ') : project.looking_for
          })
        });
        return await res.json();
      } catch (e) { console.error(e); }
    }
    return await idbAdd("projects", project);
  }

  async function getProjects() {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/projects`);
        const rows = await res.json();
        return rows.map(r => ({
          ...r,
          team: typeof r.team === 'string' ? r.team.split(',').map(s=>s.trim()) : (r.team || []),
          tags: typeof r.tags === 'string' ? r.tags.split(',').map(s=>s.trim()) : (r.tags || []),
          lookingFor: typeof r.looking_for === 'string' ? r.looking_for.split(',').map(s=>s.trim()) : (r.lookingFor || [])
        }));
      } catch (e) { console.error(e); }
    }
    const projects = await idbGetAll("projects");
    return projects.map(r => ({
      ...r,
      team: r.team || [],
      tags: r.tags || [],
      lookingFor: r.lookingFor || []
    }));
  }

  async function upvoteProject(id) {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/projects/${id}/upvote`, { method: "POST" });
        return await res.json();
      } catch (e) { console.error(e); }
    }
    const proj = await idbGet("projects", id);
    if (proj) {
      proj.upvotes = (proj.upvotes || 0) + 1;
      await idbPut("projects", proj);
    }
  }

  // 8. Ideas into Reality
  async function saveIdea(idea) {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/ideas`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(idea)
        });
        return await res.json();
      } catch (e) { console.error(e); }
    }
    return await idbAdd("idea_blueprints", { ...idea, created_at: new Date().toISOString() });
  }

  async function getIdeas() {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/ideas`);
        return await res.json();
      } catch (e) { console.error(e); }
    }
    return await idbGetAll("idea_blueprints");
  }

  // Stats & Management
  async function getStats() {
    if (mode === "sqlite") {
      try {
        const res = await fetch(`${API_BASE}/api/stats`);
        const json = await res.json();
        return json.counts;
      } catch (e) { console.error(e); }
    }
    const tables = ["quiz_scores", "forum_doubts", "study_pods", "startups", "pitch_decks", "borrowed_books", "projects", "idea_blueprints"];
    const counts = {};
    for (const t of tables) {
      counts[t] = await idbCount(t);
    }
    return counts;
  }

  async function exportAllData() {
    if (mode === "sqlite") {
      const res = await fetch(`${API_BASE}/api/db/export`);
      return await res.json();
    }
    const tables = ["quiz_scores", "forum_doubts", "study_pods", "startups", "pitch_decks", "borrowed_books", "projects", "idea_blueprints"];
    const out = {};
    for (const t of tables) {
      out[t] = await idbGetAll(t);
    }
    return { engine: "IndexedDB", timestamp: new Date().toISOString(), data: out };
  }

  async function resetAllData() {
    if (mode === "sqlite") {
      await fetch(`${API_BASE}/api/db/reset`, { method: "POST" });
      return;
    }
    if (idb) {
      const tables = ["quiz_scores", "forum_doubts", "study_pods", "startups", "pitch_decks", "borrowed_books", "projects", "idea_blueprints"];
      for (const t of tables) {
        const tx = idb.transaction(t, "readwrite");
        tx.objectStore(t).clear();
      }
      await seedIndexedDBIfEmpty();
    }
  }

  return {
    init,
    getMode,
    getStats,
    saveQuizScore,
    getQuizScores,
    saveDoubt,
    getDoubts,
    upvoteDoubt,
    getPods,
    joinPod,
    saveStartup,
    getStartups,
    savePitchDeck,
    getPitchDecks,
    saveBorrowedBook,
    getBorrowedBooks,
    saveProject,
    getProjects,
    upvoteProject,
    saveIdea,
    getIdeas,
    exportAllData,
    resetAllData
  };
})();
