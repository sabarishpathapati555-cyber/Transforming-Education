/**
 * Projects Hub Module with Dark Glassmorphism Styling
 */

window.ProjectsModule = (function() {
  let campusProjects = [];
  let ideasBank = [];

  async function init() {
    if (window.DB) {
      campusProjects = await window.DB.getProjects();
    }
    if (!campusProjects || campusProjects.length === 0) {
      campusProjects = [...window.APP_DATA.projects.campusProjects];
    }
    ideasBank = [...window.APP_DATA.projects.ideasBank];
    
    renderProjects();
    renderIdeasBank();
    setupProjectSubmission();
  }

  function renderProjects(filtered = null) {
    const container = document.getElementById("campus-projects-grid");
    if (!container) return;

    const list = filtered || campusProjects;
    container.innerHTML = list.map(p => {
      const teamList = Array.isArray(p.team) ? p.team : (typeof p.team === 'string' ? p.team.split(',') : []);
      const tagsList = Array.isArray(p.tags) ? p.tags : (typeof p.tags === 'string' ? p.tags.split(',') : []);
      const lookingRoles = Array.isArray(p.lookingFor) ? p.lookingFor : (typeof p.looking_for === 'string' ? p.looking_for.split(',') : (p.lookingFor || []));

      return `
        <div class="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div class="flex items-start justify-between mb-3">
              <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono">
                ${p.domain}
              </span>
              <div class="flex items-center gap-1.5 text-xs font-bold text-slate-300 bg-slate-950/60 px-2.5 py-1 rounded-lg border border-slate-800">
                <button onclick="ProjectsModule.upvoteProject('${p.id}')" class="text-rose-400 hover:scale-110 transition-transform">❤️</button>
                <span id="proj-upvotes-${p.id}" class="font-mono">${p.upvotes}</span>
              </div>
            </div>

            <h3 class="text-base font-bold text-white mb-2 card-title-3d">${p.title}</h3>
            <p class="text-xs text-slate-400 mb-4 leading-relaxed">${p.description}</p>

            <div class="mb-4">
              <span class="text-[11px] font-semibold text-slate-400 block mb-1">Team Members:</span>
              <div class="flex flex-wrap gap-1">
                ${teamList.map(m => `
                  <span class="text-[11px] bg-slate-800/80 text-slate-300 px-2.5 py-0.5 rounded font-medium border border-slate-700">${m.trim()}</span>
                `).join('')}
              </div>
            </div>

            <div class="p-3 bg-slate-950/60 border border-amber-500/30 rounded-xl mb-4 text-xs">
              <span class="font-bold text-amber-400 block mb-1">🤝 Open Teammate Roles:</span>
              <div class="flex flex-wrap gap-1">
                ${lookingRoles.map(role => `
                  <span class="bg-amber-500/10 text-amber-300 px-2 py-0.5 rounded font-semibold border border-amber-500/30 text-[11px]">${role.trim()}</span>
                `).join('')}
              </div>
            </div>
          </div>

          <div>
            <div class="flex flex-wrap gap-1.5 mb-4">
              ${tagsList.map(t => `
                <span class="text-[10px] bg-slate-800/80 text-slate-400 px-2 py-0.5 rounded font-mono border border-slate-700">#${t.trim()}</span>
              `).join('')}
            </div>

            <div class="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
              <a href="${p.github || 'https://github.com'}" target="_blank" class="py-2 bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white rounded-xl text-xs font-semibold text-center transition-colors border border-slate-700">
                GitHub Repo
              </a>
              <button onclick="ProjectsModule.applyToJoin('${p.title}')" class="py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-slate-950 font-bold rounded-xl text-xs transition-colors shadow-md">
                Join Team
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  async function upvoteProject(id) {
    const p = campusProjects.find(item => item.id == id);
    if (!p) return;
    p.upvotes++;
    const el = document.getElementById(`proj-upvotes-${id}`);
    if (el) el.textContent = p.upvotes;
    
    if (window.DB) {
      await window.DB.upvoteProject(id);
    }
    App.notify("Project upvote stored in database!", "info");
  }

  function applyToJoin(projectTitle) {
    App.notify(`Join request submitted for "${projectTitle}"! Project lead will contact you.`, "success");
  }

  function renderIdeasBank() {
    const container = document.getElementById("project-ideas-bank-grid");
    if (!container) return;

    container.innerHTML = ideasBank.map(idea => `
      <div class="p-5 glass-card glass-card-hover rounded-2xl flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded font-mono ${idea.difficulty === 'Advanced' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'}">
              ${idea.difficulty}
            </span>
            <span class="text-xs text-slate-400 font-mono font-medium">⏳ ${idea.timeEstimate}</span>
          </div>

          <h4 class="text-sm font-bold text-white mb-2 card-title-3d">${idea.title}</h4>
          <p class="text-xs text-slate-400 mb-3 leading-relaxed">${idea.summary}</p>
          
          <div class="mb-4">
            <span class="text-[11px] text-slate-400 block mb-1 font-mono">Recommended Tech Stack:</span>
            <div class="flex flex-wrap gap-1">
              ${idea.techStack.map(t => `
                <span class="text-[10px] bg-slate-800/80 text-cyan-300 px-2 py-0.5 rounded font-mono border border-slate-700">${t}</span>
              `).join('')}
            </div>
          </div>
        </div>

        <button onclick="ProjectsModule.portIdeaToReality('${escapeHtml(idea.title)}', '${escapeHtml(idea.summary)}')" class="w-full py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-orange-600/20">
          <span>⚡ Incubate in "Idea-to-Reality" Studio →</span>
        </button>
      </div>
    `).join('');
  }

  function generateRandomIdea() {
    const randomIndex = Math.floor(Math.random() * ideasBank.length);
    const chosen = ideasBank[randomIndex];
    App.notify(`Idea picked: "${chosen.title}"! Porting to incubator...`, "info");
    portIdeaToReality(chosen.title, chosen.summary);
  }

  function portIdeaToReality(title, summary) {
    App.switchTab('idea-to-reality');
    window.IdeaToRealityModule.prefillIdea(title, summary);
  }

  function setupProjectSubmission() {
    const form = document.getElementById("new-project-form");
    if (!form) return;

    form.addEventListener("submit", async function(e) {
      e.preventDefault();
      const title = document.getElementById("new-proj-title")?.value;
      const domain = document.getElementById("new-proj-domain")?.value;
      const desc = document.getElementById("new-proj-desc")?.value;
      const lookingFor = document.getElementById("new-proj-looking")?.value;

      if (!title || !desc) return;

      const newProj = {
        id: `proj-${Date.now()}`,
        title: title,
        domain: domain || "General Engineering",
        stage: "Student Project",
        team: ["You (Project Lead)"],
        tags: ["CampusInnovation", "OpenSource"],
        lookingFor: lookingFor ? lookingFor.split(',').map(s => s.trim()) : ["Collaborators"],
        github: "https://github.com",
        demoUrl: "https://demo.lpu.edu",
        upvotes: 1,
        description: desc
      };

      if (window.DB) {
        await window.DB.saveProject(newProj);
      }

      campusProjects.unshift(newProj);
      renderProjects();
      form.reset();
      
      const modal = document.getElementById("post-project-modal");
      if (modal) modal.classList.add("hidden");
      
      App.notify("Project published and persisted to database!", "success");
    });
  }

  function escapeHtml(text) {
    return text.replace(/'/g, "\\'").replace(/"/g, '&quot;');
  }

  return {
    init,
    upvoteProject,
    applyToJoin,
    generateRandomIdea,
    portIdeaToReality
  };
})();
