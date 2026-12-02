/**
 * LPU University Portal - Student Executive Dashboard Module
 * Coordinates student analytics, today's schedule, placement readiness radar,
 * live SQLite database KPIs, and one-click quick actions.
 */

window.DashboardModule = (function() {
  let stats = {
    totalQuizzes: 0,
    averageScore: 85,
    borrowedCount: 3,
    startupsCount: 1,
    ideasCount: 1,
    discussionsCount: 0
  };

  async function init() {
    await refreshStats();
    renderDashboard();
  }

  async function refreshStats() {
    try {
      if (window.DB) {
        const scores = await window.DB.getQuizScores();
        if (scores && scores.length > 0) {
          stats.totalQuizzes = scores.length;
          const sum = scores.reduce((acc, curr) => acc + (curr.percentage || 0), 0);
          stats.averageScore = Math.round(sum / scores.length);
        } else {
          stats.totalQuizzes = 6;
          stats.averageScore = 84;
        }

        const books = await window.DB.getBorrowedBooks();
        stats.borrowedCount = books ? books.length : 3;

        const startups = await window.DB.getStartups();
        stats.startupsCount = startups ? startups.length : 4;

        const ideas = await window.DB.getIdeas();
        stats.ideasCount = ideas ? ideas.length : 2;
      }
    } catch (e) {
      console.warn("[Dashboard] Error fetching DB stats:", e);
    }
  }

  function renderDashboard() {
    renderKPIs();
    renderSchedule();
    renderReadiness();
    renderRecentActivity();
  }

  function renderKPIs() {
    // 1. Placement KPI
    const pScoreEl = document.getElementById("dash-kpi-placement-score");
    if (pScoreEl) pScoreEl.textContent = `${stats.averageScore}%`;
    const pSubEl = document.getElementById("dash-kpi-placement-sub");
    if (pSubEl) pSubEl.textContent = `${stats.totalQuizzes} Tests Logged • Dream Tier Ready`;

    // 2. Library KPI
    const libCountEl = document.getElementById("dash-kpi-library-count");
    if (libCountEl) libCountEl.textContent = `${stats.borrowedCount} Volumes`;

    // 3. Startups KPI
    const stCountEl = document.getElementById("dash-kpi-startup-count");
    if (stCountEl) stCountEl.textContent = `${stats.ideasCount} Blueprint${stats.ideasCount > 1 ? 's' : ''}`;
  }

  function renderSchedule() {
    const container = document.getElementById("dash-schedule-timeline");
    if (!container) return;

    const scheduleItems = [
      {
        time: "09:30 AM - 11:00 AM",
        code: "CS402",
        title: "Distributed Systems & Cloud Architecture",
        location: "Block 34 • Hall 201",
        faculty: "Prof. Rajesh K. Sharma",
        status: "completed",
        badge: "Completed",
        badgeClass: "bg-slate-800 text-slate-400 border-slate-700"
      },
      {
        time: "11:30 AM - 01:00 PM",
        code: "CSE316",
        title: "Operating Systems Core & Concurrency",
        location: "Block 32 • Lab 4",
        faculty: "Dr. Ananya Sen",
        status: "completed",
        badge: "Completed",
        badgeClass: "bg-slate-800 text-slate-400 border-slate-700"
      },
      {
        time: "02:00 PM - 03:45 PM",
        code: "CS428",
        title: "Full-Stack System Design & Microservices Lab",
        location: "Block 36 • Innovation Mac Lab",
        faculty: "Er. Gurpreet Singh",
        status: "in-progress",
        badge: "In Progress",
        badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 animate-pulse"
      },
      {
        time: "04:30 PM - 05:45 PM",
        code: "T&P 2026",
        title: "Google SDE On-Campus Technical Mock Assessment",
        location: "Uni-Mall Placement Cell • Block 30",
        faculty: "Senior Technical Recruiter Mentors",
        status: "upcoming",
        badge: "Upcoming",
        badgeClass: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
      },
      {
        time: "06:30 PM - 07:45 PM",
        code: "POD-01",
        title: "Peer Study Pod: Graph Algorithms & Dynamic Programming",
        location: "Central Library Room 402 / Discord Voice",
        faculty: "Moderated by Vikram Malhotra (Top Peer)",
        status: "upcoming",
        badge: "Upcoming",
        badgeClass: "bg-purple-500/20 text-purple-300 border-purple-500/40"
      }
    ];

    container.innerHTML = scheduleItems.map((item, idx) => `
      <div class="flex items-start gap-4 p-3.5 rounded-2xl card-3d-elevated ${item.status === 'in-progress' ? 'bg-emerald-950/25 border-emerald-500/40 glow-emerald' : 'bg-slate-950/40 border-slate-800/80'} transition-all">
        <div class="flex flex-col items-center">
          <div class="timeline-node-3d ${item.status === 'in-progress' ? 'border-emerald-400 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.4)]' : item.status === 'completed' ? 'border-slate-700 text-slate-500' : 'border-cyan-500/40 text-cyan-300'}">
            ${idx + 1}
          </div>
          ${idx < scheduleItems.length - 1 ? '<div class="w-0.5 h-6 bg-slate-800 mt-1"></div>' : ''}
        </div>

        <div class="flex-1">
          <div class="flex items-center justify-between flex-wrap gap-2 mb-1">
            <div class="flex items-center gap-2">
              <span class="text-xs font-mono font-bold text-orange-400">${item.code}</span>
              <span class="text-xs font-bold text-white">${item.title}</span>
            </div>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded-full border ${item.badgeClass} font-bold">
              ${item.badge}
            </span>
          </div>

          <div class="flex items-center justify-between text-xs text-slate-400 flex-wrap gap-2 mt-1 font-mono">
            <div class="flex items-center gap-3">
              <span>⏰ ${item.time}</span>
              <span>•</span>
              <span class="text-slate-300">📍 ${item.location}</span>
            </div>
            <div class="text-[11px] text-slate-400">👤 ${item.faculty}</div>
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderReadiness() {
    const competencies = [
      { name: "Quantitative Aptitude & Logic", pct: 92, status: "Mastery", color: "from-cyan-500 to-blue-500", text: "text-cyan-300" },
      { name: "DSA: Trees, Graphs & DP", pct: 86, status: "Interview Ready", color: "from-emerald-500 to-teal-500", text: "text-emerald-300" },
      { name: "Core CS: OS, DBMS & Networks", pct: 84, status: "High Proficiency", color: "from-purple-500 to-indigo-500", text: "text-purple-300" },
      { name: "System Design & Cloud Basics", pct: 78, status: "Intermediate", color: "from-amber-500 to-orange-500", text: "text-amber-300" },
      { name: "HR STAR Behavioral Competency", pct: 90, status: "Outstanding", color: "from-orange-500 to-rose-500", text: "text-orange-300" }
    ];

    const container = document.getElementById("dash-competency-list");
    if (!container) return;

    container.innerHTML = competencies.map(c => `
      <div class="space-y-1.5">
        <div class="flex items-center justify-between text-xs">
          <span class="font-bold text-slate-200">${c.name}</span>
          <div class="flex items-center gap-2 font-mono">
            <span class="text-[11px] ${c.text} font-semibold">${c.status}</span>
            <span class="font-bold text-white">${c.pct}%</span>
          </div>
        </div>
        <div class="stat-meter-3d">
          <div class="stat-fill-3d bg-gradient-to-r ${c.color}" style="width: ${c.pct}%"></div>
        </div>
      </div>
    `).join('');
  }

  async function renderRecentActivity() {
    const container = document.getElementById("dash-recent-activity-list");
    if (!container) return;

    let activities = [];

    try {
      if (window.DB) {
        const scores = await window.DB.getQuizScores();
        if (scores && scores.length > 0) {
          scores.slice(-3).reverse().forEach(s => {
            activities.push({
              icon: "📝",
              type: "Assessment Completed",
              title: `${s.category || 'Placement Quiz'}: Score ${s.score}/${s.total} (${s.percentage}%)`,
              time: s.created_at ? new Date(s.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Recently",
              tag: "Saved to SQLite",
              color: s.percentage >= 70 ? "text-emerald-400" : "text-amber-400"
            });
          });
        }
      }
    } catch (e) {
      console.warn(e);
    }

    // Add standard recent campus updates if few
    if (activities.length < 4) {
      activities.push(
        {
          icon: "📚",
          type: "Digital Library Borrowed",
          title: "Designing Data-Intensive Applications (English / Hindi)",
          time: "Today, 10:15 AM",
          tag: "Digital Copy Active",
          color: "text-cyan-400"
        },
        {
          icon: "🚀",
          type: "AI Studio Blueprint",
          title: "Created 'SmartExam Proctor AI' 4-Week Sprint Plan",
          time: "Yesterday, 04:30 PM",
          tag: "Feasibility 96%",
          color: "text-orange-400"
        },
        {
          icon: "👥",
          type: "Peer Discussion Upvoted",
          title: "Upvoted 'Goldman Sachs 25 Horses 5 Tracks Puzzle'",
          time: "2 days ago",
          tag: "Doubt Solved",
          color: "text-purple-400"
        }
      );
    }

    container.innerHTML = activities.map(a => `
      <div class="p-3 bg-slate-950/40 rounded-xl border border-slate-800/80 flex items-center justify-between gap-3 text-xs hover:border-slate-700 transition-colors">
        <div class="flex items-center gap-3">
          <span class="text-lg p-1.5 bg-slate-900 rounded-lg border border-slate-800">${a.icon}</span>
          <div>
            <div class="font-bold text-white">${a.title}</div>
            <div class="text-[10px] text-slate-400 font-mono">${a.type} • ${a.time}</div>
          </div>
        </div>
        <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 ${a.color} font-semibold shrink-0">
          ${a.tag}
        </span>
      </div>
    `).join('');
  }

  // Quick Action Jump Helpers
  function quickLaunch(tab, action) {
    App.switchTab(tab);
    if (tab === 'placement' && action === 'quiz') {
      setTimeout(() => {
        if (window.PlacementModule) {
          PlacementModule.setupQuiz('all');
          PlacementModule.startLiveQuiz();
        }
      }, 150);
    } else if (tab === 'library' && action === 'ddia') {
      setTimeout(() => {
        if (window.LibraryModule) {
          LibraryModule.openReader(1);
        }
      }, 150);
    } else if (tab === 'ai-copilot' && action) {
      setTimeout(() => {
        if (window.AiCopilotModule) {
          AiCopilotModule.sendQuickPrompt(action, 'placement');
        }
      }, 150);
    }
  }

  return {
    init,
    refresh: init,
    quickLaunch
  };
})();
