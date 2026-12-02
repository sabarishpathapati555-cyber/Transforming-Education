/**
 * UniSphere / LPU Hub - Master Application Controller with Database Support
 * Handles routing, notifications, mobile menu, search, database inspector, and module coordination.
 */

window.App = (function() {
  let activeTab = 'dashboard';

  async function init() {
    setupNavigation();
    setupMobileMenu();
    setupGlobalSearch();

    // 1. Initialize Database First
    if (window.DB) {
      await window.DB.init();
    }

    // 2. Initialize individual modules
    if (window.DashboardModule) await window.DashboardModule.init();
    if (window.PlacementModule) await window.PlacementModule.init();
    if (window.PeerLearningModule) await window.PeerLearningModule.init();
    if (window.StartupModule) await window.StartupModule.init();
    if (window.LibraryModule) await window.LibraryModule.init();
    if (window.ProjectsModule) await window.ProjectsModule.init();
    if (window.IdeaToRealityModule) await window.IdeaToRealityModule.init();
    if (window.AiCopilotModule) await window.AiCopilotModule.init();

    // Check URL hash for initial tab
    const hash = window.location.hash.replace('#', '');
    if (['dashboard', 'ai-copilot', 'placement', 'peer-learning', 'startup', 'library', 'projects', 'idea-to-reality'].includes(hash)) {
      switchTab(hash);
    } else {
      switchTab('dashboard');
    }
  }

  function setupNavigation() {
    const navItems = document.querySelectorAll("[data-tab-target]");
    navItems.forEach(item => {
      item.addEventListener("click", function(e) {
        e.preventDefault();
        const target = this.getAttribute("data-tab-target");
        switchTab(target);
      });
    });
  }

  function switchTab(tabId) {
    activeTab = tabId;
    window.location.hash = tabId;

    // Update active state on nav links
    document.querySelectorAll("[data-tab-target]").forEach(btn => {
      const target = btn.getAttribute("data-tab-target");
      if (target === tabId) {
        btn.classList.add("bg-orange-500/15", "text-orange-400", "font-bold", "border", "border-orange-500/30", "shadow-md");
        btn.classList.remove("text-slate-400", "hover:bg-slate-800/60");
      } else {
        btn.classList.remove("bg-orange-500/15", "text-orange-400", "font-bold", "border", "border-orange-500/30", "shadow-md");
        btn.classList.add("text-slate-400", "hover:bg-slate-800/60");
      }
    });

    // Toggle tab panels
    document.querySelectorAll(".tab-view-panel").forEach(panel => {
      if (panel.id === `view-${tabId}`) {
        panel.classList.remove("hidden");
        panel.classList.add("animate-fade-in");
      } else {
        panel.classList.add("hidden");
        panel.classList.remove("animate-fade-in");
      }
    });

    // Close mobile menu if open
    const mobileSidebar = document.getElementById("mobile-sidebar");
    if (mobileSidebar && !mobileSidebar.classList.contains("hidden")) {
      mobileSidebar.classList.add("hidden");
    }

    if (tabId === 'dashboard' && window.DashboardModule) {
      window.DashboardModule.refresh();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setupMobileMenu() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const closeBtn = document.getElementById("mobile-menu-close");
    const mobileSidebar = document.getElementById("mobile-sidebar");

    if (toggleBtn && mobileSidebar) {
      toggleBtn.addEventListener("click", () => {
        mobileSidebar.classList.remove("hidden");
      });
    }

    if (closeBtn && mobileSidebar) {
      closeBtn.addEventListener("click", () => {
        mobileSidebar.classList.add("hidden");
      });
    }
  }

  function setupGlobalSearch() {
    const searchInput = document.getElementById("global-search-input");
    if (!searchInput) return;

    searchInput.addEventListener("input", function(e) {
      const query = e.target.value.toLowerCase().trim();
      if (!query) return;

      if (activeTab === 'library' && window.LibraryModule) {
        window.LibraryModule.searchBooks(query);
      }
    });

    searchInput.addEventListener("keydown", function(e) {
      if (e.key === 'Enter') {
        const query = e.target.value.toLowerCase().trim();
        if (!query) return;

        if (query.includes("book") || query.includes("algorithm") || query.includes("read") || query.includes("author")) {
          switchTab('library');
          window.LibraryModule.searchBooks(query);
        } else if (query.includes("job") || query.includes("placement") || query.includes("google") || query.includes("dsa")) {
          switchTab('placement');
        } else if (query.includes("startup") || query.includes("pitch") || query.includes("grant")) {
          switchTab('startup');
        } else if (query.includes("peer") || query.includes("study") || query.includes("doubt")) {
          switchTab('peer-learning');
        } else if (query.includes("idea") || query.includes("reality") || query.includes("incubator")) {
          switchTab('idea-to-reality');
        } else {
          switchTab('projects');
        }
      }
    });
  }

  // --- Database Admin Console Modal ---
  async function openDbConsole() {
    const modal = document.getElementById("db-management-modal");
    if (!modal) return;

    modal.classList.remove("hidden");
    await refreshDbConsoleStats();
  }

  function closeDbConsole() {
    const modal = document.getElementById("db-management-modal");
    if (modal) modal.classList.add("hidden");
  }

  async function refreshDbConsoleStats() {
    if (!window.DB) return;
    const stats = await window.DB.getStats();
    const mode = window.DB.getMode();

    const modeDisplay = document.getElementById("db-console-mode");
    if (modeDisplay) {
      modeDisplay.textContent = mode === "sqlite" ? "SQLite 3 (Backend API)" : "IndexedDB (Browser Native)";
    }

    const tableListContainer = document.getElementById("db-console-tables-list");
    if (!tableListContainer) return;

    tableListContainer.innerHTML = `
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div class="p-3 glass-card rounded-xl border border-slate-800">
          <span class="text-[11px] text-slate-400 font-medium block font-mono">🎯 Quiz Scores</span>
          <span class="text-xl font-black text-orange-400 font-mono">${stats?.quiz_scores || 0}</span>
        </div>
        <div class="p-3 glass-card rounded-xl border border-slate-800">
          <span class="text-[11px] text-slate-400 font-medium block font-mono">👥 Peer Doubts</span>
          <span class="text-xl font-black text-purple-400 font-mono">${stats?.forum_doubts || 0}</span>
        </div>
        <div class="p-3 glass-card rounded-xl border border-slate-800">
          <span class="text-[11px] text-slate-400 font-medium block font-mono">🚀 Startups</span>
          <span class="text-xl font-black text-amber-400 font-mono">${stats?.startups || 0}</span>
        </div>
        <div class="p-3 glass-card rounded-xl border border-slate-800">
          <span class="text-[11px] text-slate-400 font-medium block font-mono">📚 Borrowed Books</span>
          <span class="text-xl font-black text-emerald-400 font-mono">${stats?.borrowed_books || 0}</span>
        </div>
        <div class="p-3 glass-card rounded-xl border border-slate-800">
          <span class="text-[11px] text-slate-400 font-medium block font-mono">💻 Projects</span>
          <span class="text-xl font-black text-cyan-400 font-mono">${stats?.projects || 0}</span>
        </div>
        <div class="p-3 glass-card rounded-xl border border-slate-800">
          <span class="text-[11px] text-slate-400 font-medium block font-mono">💡 Idea Blueprints</span>
          <span class="text-xl font-black text-orange-400 font-mono">${stats?.idea_blueprints || 0}</span>
        </div>
        <div class="p-3 glass-card rounded-xl border border-slate-800">
          <span class="text-[11px] text-slate-400 font-medium block font-mono">👥 Study Pods</span>
          <span class="text-xl font-black text-blue-400 font-mono">${stats?.study_pods || 0}</span>
        </div>
        <div class="p-3 glass-card rounded-xl border border-slate-800">
          <span class="text-[11px] text-slate-400 font-medium block font-mono">📑 Pitch Decks</span>
          <span class="text-xl font-black text-teal-400 font-mono">${stats?.pitch_decks || 0}</span>
        </div>
      </div>
    `;
  }

  async function exportDatabaseJSON() {
    if (!window.DB) return;
    const dump = await window.DB.exportAllData();
    const blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `campus_sphere_db_dump_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify("Database successfully exported as JSON backup!", "success");
  }

  async function resetDatabase() {
    if (!confirm("Are you sure you want to reset and re-seed the database to default records?")) return;
    if (window.DB) {
      await window.DB.resetAllData();
      await refreshDbConsoleStats();
      // Re-init modules
      if (window.PlacementModule) await window.PlacementModule.init();
      if (window.PeerLearningModule) await window.PeerLearningModule.init();
      if (window.StartupModule) await window.StartupModule.init();
      if (window.ProjectsModule) await window.ProjectsModule.init();
      notify("Database has been reset and re-seeded!", "success");
    }
  }

  // Toast Notification System
  function notify(message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    const icons = {
      success: "✅",
      warning: "⚠️",
      info: "ℹ️",
      error: "❌"
    };

    const bgColors = {
      success: "bg-emerald-900/90 text-white border-emerald-700",
      warning: "bg-amber-900/90 text-white border-amber-700",
      info: "bg-slate-900/90 text-white border-slate-700",
      error: "bg-rose-900/90 text-white border-rose-700"
    };

    toast.className = `flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-md shadow-2xl text-xs font-semibold transform transition-all duration-300 translate-y-2 opacity-0 ${bgColors[type] || bgColors.info}`;
    toast.innerHTML = `
      <span class="text-sm">${icons[type] || "ℹ️"}</span>
      <span class="flex-1">${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.remove("translate-y-2", "opacity-0");
      toast.classList.add("translate-y-0", "opacity-100");
    }, 10);

    setTimeout(() => {
      toast.classList.add("translate-y-2", "opacity-0");
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // --- User Authentication Management ---
  let currentUser = JSON.parse(localStorage.getItem("campussphere_user") || "null");

  function updateAuthUI() {
    const userBadgeName = document.getElementById("header-user-name");
    const userBadgeRole = document.getElementById("header-user-role");
    const userAvatar = document.getElementById("header-user-avatar");
    const authActionBtn = document.getElementById("header-auth-btn");

    if (currentUser) {
      if (userBadgeName) userBadgeName.textContent = currentUser.full_name || currentUser.username;
      if (userBadgeRole) userBadgeRole.textContent = `● Student ID: ${currentUser.student_id || 'LPU-2026'}`;
      if (userAvatar) userAvatar.textContent = (currentUser.username || "ST").substring(0, 2).toUpperCase();
      if (authActionBtn) {
        authActionBtn.textContent = "Logout";
        authActionBtn.onclick = logout;
      }
    } else {
      if (userBadgeName) userBadgeName.textContent = "Guest Scholar";
      if (userBadgeRole) userBadgeRole.textContent = "● Not Logged In";
      if (userAvatar) userAvatar.textContent = "GS";
      if (authActionBtn) {
        authActionBtn.textContent = "Sign In / Register";
        authActionBtn.onclick = () => openAuthModal('login');
      }
    }
  }

  function openAuthModal(mode = 'login') {
    const modal = document.getElementById("auth-modal");
    if (!modal) return;
    modal.classList.remove("hidden");
    setAuthMode(mode);
  }

  function closeAuthModal() {
    const modal = document.getElementById("auth-modal");
    if (modal) modal.classList.add("hidden");
  }

  function setAuthMode(mode) {
    const isRegister = mode === 'register';
    const titleEl = document.getElementById("auth-modal-title");
    const submitBtn = document.getElementById("auth-submit-btn");
    const togglePrompt = document.getElementById("auth-toggle-prompt");
    const regFields = document.getElementById("auth-register-fields");

    if (titleEl) titleEl.textContent = isRegister ? "Create Campus Student Account" : "Student Sign In";
    if (submitBtn) submitBtn.textContent = isRegister ? "Register Account" : "Sign In";
    if (regFields) {
      if (isRegister) regFields.classList.remove("hidden");
      else regFields.classList.add("hidden");
    }
    if (togglePrompt) {
      togglePrompt.innerHTML = isRegister
        ? `Already have an account? <button type="button" onclick="App.setAuthMode('login')" class="text-orange-600 font-bold hover:underline">Sign In</button>`
        : `Don't have an account? <button type="button" onclick="App.setAuthMode('register')" class="text-orange-600 font-bold hover:underline">Register now</button>`;
    }
  }

  async function submitAuthForm(e) {
    e.preventDefault();
    const regFields = document.getElementById("auth-register-fields");
    const isRegister = regFields && !regFields.classList.contains("hidden");

    const username = document.getElementById("auth-username")?.value.trim();
    const password = document.getElementById("auth-password")?.value;
    const email = document.getElementById("auth-email")?.value.trim();
    const fullName = document.getElementById("auth-fullname")?.value.trim();
    const studentId = document.getElementById("auth-studentid")?.value.trim();

    if (!username || !password) {
      notify("Please fill in all required fields.", "warning");
      return;
    }

    const endpoint = isRegister ? "/api/auth/register" : "/api/auth/login";
    const payload = isRegister 
      ? { username, email: email || `${username}@lpu.edu`, password, full_name: fullName || username, student_id: studentId || "LPU-2026" }
      : { username_or_email: username, password };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (res.ok && data.status === "success") {
        currentUser = data.user;
        localStorage.setItem("campussphere_user", JSON.stringify(currentUser));
        localStorage.setItem("campussphere_token", data.token);
        updateAuthUI();
        closeAuthModal();
        notify(`Welcome, ${currentUser.full_name || currentUser.username}! Authenticated with SQLite backend.`, "success");
      } else {
        notify(data.error || "Authentication failed", "error");
      }
    } catch (err) {
      // Local fallback
      currentUser = { username, full_name: username, student_id: "LPU-2026", role: "student" };
      localStorage.setItem("campussphere_user", JSON.stringify(currentUser));
      updateAuthUI();
      closeAuthModal();
      notify(`Signed in locally as ${username}!`, "info");
    }
  }

  function logout() {
    currentUser = null;
    localStorage.removeItem("campussphere_user");
    localStorage.removeItem("campussphere_token");
    updateAuthUI();
    notify("You have signed out.", "info");
  }

  return {
    init,
    switchTab,
    notify,
    openDbConsole,
    closeDbConsole,
    exportDatabaseJSON,
    resetDatabase,
    openAuthModal,
    closeAuthModal,
    setAuthMode,
    submitAuthForm,
    logout,
    updateAuthUI
  };
})();

document.addEventListener("DOMContentLoaded", () => {
  window.App.init();
  if (window.App.updateAuthUI) window.App.updateAuthUI();
});
