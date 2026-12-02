/**
 * Startup & Entrepreneurship Module with Dark Glassmorphism Styling
 */

window.StartupModule = (function() {
  let startups = [];

  async function init() {
    if (window.DB) {
      startups = await window.DB.getStartups();
    }
    if (!startups || startups.length === 0) {
      startups = [...window.APP_DATA.startup.incubatedStartups];
    }
    renderStartups();
    renderMentors();
    renderGrants();
    setupPitchDeckBuilder();
  }

  function renderStartups() {
    const container = document.getElementById("startups-directory-grid");
    if (!container) return;

    container.innerHTML = startups.map(s => {
      const roles = Array.isArray(s.lookingFor) ? s.lookingFor : (typeof s.looking_for === 'string' ? s.looking_for.split(',') : []);
      return `
        <div class="card-3d-elevated rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div class="flex items-start justify-between mb-3">
              <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono">
                ${s.stage}
              </span>
              <span class="text-xs text-slate-400 font-medium">
                ${s.category}
              </span>
            </div>

            <h3 class="text-base font-bold text-white mb-1 card-title-3d">${s.name}</h3>
            <p class="text-xs text-orange-400 font-medium mb-3">${s.tagline}</p>
            <p class="text-xs text-slate-400 mb-4 leading-relaxed">${s.description}</p>

            <div class="space-y-2 mb-4 p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-xs">
              <div class="flex justify-between">
                <span class="text-slate-500">Founders:</span>
                <span class="font-semibold text-slate-200">${s.founder}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-500">Traction:</span>
                <span class="font-semibold text-emerald-400 font-mono">${s.traction}</span>
              </div>
            </div>
          </div>

          <div>
            <div class="mb-4">
              <span class="text-[11px] font-bold text-slate-300 block mb-1.5">🚀 Currently Recruiting:</span>
              <div class="flex flex-wrap gap-1.5">
                ${roles.map(role => `
                  <span class="text-[10px] bg-orange-500/10 text-orange-300 px-2.5 py-1 rounded-lg border border-orange-500/30 font-medium">${role.trim()}</span>
                `).join('')}
              </div>
            </div>
            
            <button onclick="StartupModule.applyForStartupRole('${s.name}')" class="w-full py-2.5 bg-gradient-to-r from-slate-800 to-slate-700 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 border border-slate-600 hover:border-transparent shadow-md">
              <span>Apply to Join Founder Team</span>
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  function applyForStartupRole(startupName) {
    App.notify(`Application submitted to ${startupName}! The founders have received your campus profile.`, "success");
  }

  function renderMentors() {
    const container = document.getElementById("incubator-mentors-grid");
    if (!container) return;

    const mentors = window.APP_DATA.startup.mentors;
    container.innerHTML = mentors.map(m => `
      <div class="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-4 mb-4">
            <img src="${m.image}" alt="${m.name}" class="w-14 h-14 rounded-2xl object-cover ring-2 ring-orange-500/30">
            <div>
              <h4 class="text-sm font-bold text-white card-title-3d">${m.name}</h4>
              <div class="text-xs text-orange-400 font-medium">${m.role}</div>
            </div>
          </div>
          
          <div class="text-xs text-slate-300 mb-1.5">
            <strong class="text-slate-400">Domain:</strong> ${m.expertise}
          </div>
          <div class="text-xs text-slate-400 mb-4 font-mono">
            <strong>Office Hours:</strong> ${m.availability}
          </div>
        </div>

        <button onclick="StartupModule.bookMentorSession('${m.name}')" class="w-full py-2 bg-slate-800 hover:bg-orange-600 text-slate-200 hover:text-white border border-slate-700 hover:border-transparent rounded-xl text-xs font-semibold transition-all">
          Book 30-min Office Hours
        </button>
      </div>
    `).join('');
  }

  function bookMentorSession(mentorName) {
    App.notify(`Mentorship slot reserved with ${mentorName}! Calendar link sent.`, "success");
  }

  function renderGrants() {
    const container = document.getElementById("grants-list-container");
    if (!container) return;

    const grants = window.APP_DATA.startup.grants;
    container.innerHTML = grants.map(g => `
      <div class="p-5 glass-card rounded-2xl hover:border-emerald-500/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div class="flex items-center gap-2 mb-1">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono">Active Grant</span>
            <h4 class="text-base font-bold text-white card-title-3d">${g.title}</h4>
          </div>
          <div class="text-xs text-slate-400 mb-2">${g.body}</div>
          <div class="flex items-center gap-4 text-xs font-mono">
            <span class="text-slate-300">Funding: <strong class="text-emerald-400 font-bold">${g.amount}</strong></span>
            <span class="text-slate-600">•</span>
            <span class="text-slate-300">Deadline: <strong class="text-orange-400 font-bold">${g.deadline}</strong></span>
          </div>
        </div>
        <button onclick="StartupModule.applyGrant('${g.title}')" class="px-5 py-2.5 bg-gradient-to-r from-slate-800 to-slate-700 hover:from-emerald-600 hover:to-teal-600 text-white rounded-xl text-xs font-semibold transition-all whitespace-nowrap border border-slate-600 hover:border-transparent">
          Apply Through Incubator
        </button>
      </div>
    `).join('');
  }

  function applyGrant(title) {
    App.notify(`Drafting application for ${title} via Campus Innovation Portal...`, "info");
  }

  function setupPitchDeckBuilder() {
    const form = document.getElementById("pitch-deck-form");
    if (!form) return;

    form.addEventListener("submit", async function(e) {
      e.preventDefault();
      await generatePitchDeck();
    });
  }

  async function generatePitchDeck() {
    const name = document.getElementById("deck-name")?.value || "My Startup";
    const problem = document.getElementById("deck-problem")?.value || "Problem not specified";
    const solution = document.getElementById("deck-solution")?.value || "Solution not specified";
    const market = document.getElementById("deck-market")?.value || "Market size not specified";
    const revenue = document.getElementById("deck-revenue")?.value || "Monetization not specified";
    const ask = document.getElementById("deck-ask")?.value || "Grant/Investment ask";

    const deckData = { name, problem, solution, market, revenue, ask };

    if (window.DB) {
      await window.DB.savePitchDeck(deckData);
    }

    const previewContainer = document.getElementById("pitch-deck-preview");
    if (!previewContainer) return;

    previewContainer.innerHTML = `
      <div id="printable-area" class="glass-card rounded-2xl border-2 border-orange-500/30 p-6 md:p-8 shadow-2xl">
        <div class="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div>
            <span class="text-xs font-bold text-orange-400 uppercase tracking-widest font-mono">Executive Pitch Deck</span>
            <h2 class="text-2xl font-black text-white mt-0.5 card-title-3d heading-3d-emerald">${name}</h2>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-[11px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-lg font-mono font-semibold">
              💾 Saved in SQLite
            </span>
            <button onclick="window.print()" class="no-print px-4 py-2 bg-slate-800 hover:bg-orange-600 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 border border-slate-700">
              <span>🖨️ Print / Export PDF</span>
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div class="p-4 rounded-xl bg-rose-950/30 border border-rose-500/30">
            <span class="text-xs font-bold text-rose-400 uppercase tracking-wider block mb-1">1. The Problem</span>
            <p class="text-xs text-slate-300 leading-relaxed">${problem}</p>
          </div>
          <div class="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30">
            <span class="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">2. Our Solution</span>
            <p class="text-xs text-slate-300 leading-relaxed">${solution}</p>
          </div>
          <div class="p-4 rounded-xl bg-blue-950/30 border border-blue-500/30">
            <span class="text-xs font-bold text-blue-400 uppercase tracking-wider block mb-1">3. Market Opportunity (TAM)</span>
            <p class="text-xs text-slate-300 leading-relaxed">${market}</p>
          </div>
          <div class="p-4 rounded-xl bg-purple-950/30 border border-purple-500/30">
            <span class="text-xs font-bold text-purple-400 uppercase tracking-wider block mb-1">4. Business & Revenue Model</span>
            <p class="text-xs text-slate-300 leading-relaxed">${revenue}</p>
          </div>
        </div>

        <div class="p-4 rounded-xl bg-amber-950/30 border border-amber-500/30 mb-6">
          <span class="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">5. The Ask & Roadmap</span>
          <p class="text-xs text-slate-300 leading-relaxed">${ask}</p>
        </div>

        <div class="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800 pt-3 font-mono">
          <span class="flex items-center gap-1.5"><img src="lpu_logo.png" alt="LPU Logo" class="w-3.5 h-3.5 inline object-contain"> LPU University Innovation & Startup Studio</span>
          <span class="text-emerald-400">Verified LPU Venture</span>
        </div>
      </div>
    `;

    App.notify("Pitch Deck generated & saved to database!", "success");
    previewContainer.scrollIntoView({ behavior: 'smooth' });
  }

  async function addStartupToList(startupObj) {
    if (window.DB) {
      await window.DB.saveStartup(startupObj);
    }
    startups.unshift(startupObj);
    renderStartups();
  }

  return {
    init,
    applyForStartupRole,
    bookMentorSession,
    applyGrant,
    generatePitchDeck,
    addStartupToList
  };
})();
