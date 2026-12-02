/**
 * "Ideas into Reality" Studio Module with Dark Glassmorphism Styling
 */

window.IdeaToRealityModule = (function() {
  let currentStep = 1;
  let currentIdeaData = {
    title: "",
    domain: "EdTech & Education",
    problem: "",
    solution: "",
    targetAudience: "",
    techStack: [],
    architecture: "",
    sprintPlan: [],
    completedTasks: {}
  };

  function init() {
    setupDomainDropdown();
    setupEventListeners();
    updateStepUI();
  }

  function setupDomainDropdown() {
    const select = document.getElementById("idea-domain-select");
    if (!select) return;

    const domains = window.APP_DATA.ideaToRealityEngine.domains;
    select.innerHTML = domains.map(d => `<option value="${d}">${d}</option>`).join('');
  }

  function setupEventListeners() {
    const generateBtn = document.getElementById("generate-blueprint-btn");
    if (generateBtn) {
      generateBtn.addEventListener("click", processIdeaStep1);
    }
  }

  function prefillIdea(title, problem) {
    const titleInput = document.getElementById("idea-title-input");
    const problemInput = document.getElementById("idea-problem-input");
    if (titleInput) titleInput.value = title;
    if (problemInput) problemInput.value = problem;
    goToStep(1);
    App.notify("Idea loaded into the incubator! Customize details and generate your blueprint.", "info");
  }

  async function processIdeaStep1() {
    const title = document.getElementById("idea-title-input")?.value.trim();
    const domain = document.getElementById("idea-domain-select")?.value;
    const problem = document.getElementById("idea-problem-input")?.value.trim();
    const solution = document.getElementById("idea-solution-input")?.value.trim();
    const audience = document.getElementById("idea-audience-input")?.value.trim();

    if (!title || !problem) {
      App.notify("Please provide at least an Idea Title and Problem Statement.", "warning");
      return;
    }

    currentIdeaData.title = title;
    currentIdeaData.domain = domain;
    currentIdeaData.problem = problem;
    currentIdeaData.solution = solution || "A modern digital solution eliminating manual bottlenecks through smart automation.";
    currentIdeaData.targetAudience = audience || "University students and faculty";

    const engineRec = window.APP_DATA.ideaToRealityEngine.recommendations[domain] || 
                      window.APP_DATA.ideaToRealityEngine.recommendations["Default"];

    currentIdeaData.techStack = engineRec.techStack;
    currentIdeaData.architecture = engineRec.architecture;
    currentIdeaData.sprintPlan = engineRec.sprintPlan;

    if (window.DB) {
      await window.DB.saveIdea({
        title: currentIdeaData.title,
        domain: currentIdeaData.domain,
        problem: currentIdeaData.problem,
        solution: currentIdeaData.solution,
        target_audience: currentIdeaData.targetAudience,
        tech_stack: currentIdeaData.techStack,
        architecture: currentIdeaData.architecture,
        sprint_plan: currentIdeaData.sprintPlan
      });
    }

    renderBlueprint();
    renderSprintRoadmap();
    renderResourcesKit();
    goToStep(2);
    App.notify("AI Blueprint generated & stored in database!", "success");
  }

  function goToStep(step) {
    currentStep = step;
    updateStepUI();
  }

  function updateStepUI() {
    for (let i = 1; i <= 5; i++) {
      const stepIndicator = document.getElementById(`wizard-step-ind-${i}`);
      const stepPanel = document.getElementById(`wizard-panel-step-${i}`);

      if (stepIndicator) {
        if (i === currentStep) {
          stepIndicator.className = "wizard-step active flex items-center gap-2 text-cyan-400 font-bold text-xs cursor-pointer";
          const circle = stepIndicator.querySelector("span");
          if (circle) circle.className = "w-7 h-7 rounded-full bg-cyan-400 text-slate-950 flex items-center justify-center text-xs font-bold glow-cyan";
        } else if (i < currentStep) {
          stepIndicator.className = "wizard-step completed flex items-center gap-2 text-emerald-400 font-medium text-xs cursor-pointer";
          const circle = stepIndicator.querySelector("span");
          if (circle) circle.className = "w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center text-xs font-bold";
        } else {
          stepIndicator.className = "wizard-step flex items-center gap-2 text-slate-500 text-xs cursor-pointer";
          const circle = stepIndicator.querySelector("span");
          if (circle) circle.className = "w-7 h-7 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center text-xs";
        }
      }

      if (stepPanel) {
        if (i === currentStep) {
          stepPanel.classList.remove("hidden");
          stepPanel.classList.add("animate-fade-in");
        } else {
          stepPanel.classList.add("hidden");
          stepPanel.classList.remove("animate-fade-in");
        }
      }
    }
  }

  function renderBlueprint() {
    const container = document.getElementById("blueprint-output-container");
    if (!container) return;

    container.innerHTML = `
      <div class="glass-card rounded-2xl p-6 shadow-xl mb-6">
        <div class="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono">Generated System Architecture</span>
              <span class="text-[10px] bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded-full font-mono font-bold">💾 Saved in SQLite</span>
            </div>
            <h3 class="text-xl font-bold text-white card-title-3d">${currentIdeaData.title}</h3>
            <span class="text-xs text-slate-400 font-mono">Domain: <strong class="text-slate-200">${currentIdeaData.domain}</strong> • Target: <strong class="text-slate-200">${currentIdeaData.targetAudience}</strong></span>
          </div>
          <span class="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold font-mono">
            Feasibility: 96%
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div class="p-4 rounded-xl bg-slate-950/60 border border-orange-500/30">
            <h4 class="text-xs font-bold text-orange-400 uppercase tracking-wider mb-2 font-mono subheading-3d heading-3d-orange">🎯 Problem Statement</h4>
            <p class="text-xs text-slate-300 leading-relaxed">${currentIdeaData.problem}</p>
          </div>
          <div class="p-4 rounded-xl bg-slate-950/60 border border-cyan-500/30">
            <h4 class="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 font-mono subheading-3d heading-3d-cyan">💡 Unique Value Proposition</h4>
            <p class="text-xs text-slate-300 leading-relaxed">${currentIdeaData.solution}</p>
          </div>
        </div>

        <!-- Tech Stack Recommendations -->
        <div class="mb-6">
          <h4 class="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 font-mono subheading-3d">🛠️ Recommended Technical Stack</h4>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            ${currentIdeaData.techStack.map(tech => `
              <div class="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800 flex items-center gap-2">
                <span class="text-sm text-cyan-400">⚡</span>
                <span class="text-xs font-mono font-semibold text-slate-200">${tech}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- System Architecture Flow -->
        <div class="p-4 bg-slate-950 rounded-xl text-slate-100 font-mono text-xs overflow-x-auto border border-slate-800">
          <div class="text-slate-500 text-[10px] mb-2 font-bold uppercase tracking-wider">// High-Level Architecture Flowchart</div>
          <div class="p-3 bg-slate-900/90 rounded-lg text-emerald-400 leading-relaxed border border-slate-800/80">
            ${currentIdeaData.architecture}
          </div>
        </div>
      </div>
    `;
  }

  function renderSprintRoadmap() {
    const container = document.getElementById("sprint-roadmap-container");
    if (!container) return;

    container.innerHTML = `
      <div class="glass-card rounded-2xl p-6 shadow-xl mb-6">
        <div class="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
          <div>
            <h3 class="text-base md:text-lg font-bold text-white card-title-3d">4-Week Agile Execution Sprint</h3>
            <p class="text-xs text-slate-400">Check off milestone tasks as you build your prototype.</p>
          </div>
          <div class="text-right">
            <span class="text-[10px] text-slate-500 font-mono block">Sprint Goal</span>
            <span class="text-xs font-bold text-cyan-400 font-mono">Production Ready MVP in 30 Days</span>
          </div>
        </div>

        <div class="space-y-4">
          ${currentIdeaData.sprintPlan.map((sprint, idx) => `
            <div class="p-4 rounded-xl border border-slate-800 hover:border-cyan-500/40 transition-colors bg-slate-950/40">
              <div class="flex items-center justify-between mb-2">
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-xs font-bold flex items-center justify-center font-mono">
                    ${sprint.week}
                  </span>
                  <h4 class="text-xs font-bold text-white card-title-3d">Week ${sprint.week}: ${sprint.focus}</h4>
                </div>
                <span class="text-[10px] text-slate-500 font-mono font-medium">Sprint Phase ${idx + 1}/4</span>
              </div>
              
              <div class="space-y-2 mt-3">
                ${sprint.tasks.map((task, tIdx) => {
                  const taskId = `task-${sprint.week}-${tIdx}`;
                  const isChecked = !!currentIdeaData.completedTasks[taskId];
                  return `
                    <label class="flex items-start gap-2.5 p-2 bg-slate-900/80 rounded-lg border border-slate-800 cursor-pointer hover:bg-slate-850 transition-colors">
                      <input type="checkbox" id="${taskId}" ${isChecked ? 'checked' : ''} onchange="IdeaToRealityModule.toggleSprintTask('${taskId}')" class="mt-0.5 text-cyan-400 rounded border-slate-700 bg-slate-800 focus:ring-cyan-400 w-4 h-4">
                      <span class="text-xs ${isChecked ? 'line-through text-slate-500' : 'text-slate-300 font-medium'}">${task}</span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function toggleSprintTask(taskId) {
    currentIdeaData.completedTasks[taskId] = !currentIdeaData.completedTasks[taskId];
    renderSprintRoadmap();
    App.notify("Sprint milestone updated!", "info");
  }

  function renderResourcesKit() {
    const container = document.getElementById("resources-kit-container");
    if (!container) return;

    const domain = currentIdeaData.domain;
    const engineRec = window.APP_DATA.ideaToRealityEngine.recommendations[domain] || 
                      window.APP_DATA.ideaToRealityEngine.recommendations["Default"];
    const tools = engineRec.curatedTools || [];

    container.innerHTML = `
      <div class="glass-card rounded-2xl p-6 shadow-xl mb-6">
        <h3 class="text-lg font-bold text-white mb-1 card-title-3d">Curated Developer & Founder Toolkit</h3>
        <p class="text-xs text-slate-400 mb-4 font-mono">Recommended free tier tools, templates, and libraries tailored for ${currentIdeaData.domain}.</p>

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-6">
          ${tools.map(tool => `
            <div class="p-3.5 bg-slate-950/60 rounded-xl border border-slate-800">
              <span class="text-xs font-bold text-cyan-400 block mb-1">🚀 ${tool.name}</span>
              <p class="text-xs text-slate-400 leading-relaxed">${tool.purpose}</p>
            </div>
          `).join('')}
          <div class="p-3.5 bg-slate-950/60 rounded-xl border border-slate-800">
            <span class="text-xs font-bold text-orange-400 block mb-1">📦 GitHub Student Pack</span>
            <p class="text-xs text-slate-400 leading-relaxed">Free domain name, cloud credits, and developer tools with university email.</p>
          </div>
        </div>
      </div>
    `;
  }

  async function convertToCampusProject() {
    if (!currentIdeaData.title) return;

    const newProject = {
      id: `proj-${Date.now()}`,
      title: currentIdeaData.title,
      domain: currentIdeaData.domain,
      stage: "Incubator Phase 1",
      team: ["You (Founder / Tech Lead)"],
      tags: currentIdeaData.techStack.slice(0, 4),
      lookingFor: ["Frontend Engineer", "Backend Contributor", "UI/UX Designer"],
      github: "https://github.com",
      demoUrl: "https://lpu-incubator.edu",
      upvotes: 1,
      description: `${currentIdeaData.problem} Solution: ${currentIdeaData.solution}`
    };

    if (window.DB) {
      await window.DB.saveProject(newProject);
    }
    await window.ProjectsModule.init();
    App.notify(`🎉 "${currentIdeaData.title}" is saved in DB and published as a live Campus Project!`, "success");
    App.switchTab('projects');
  }

  async function convertToStartup() {
    if (!currentIdeaData.title) return;

    const newStartup = {
      id: `startup-${Date.now()}`,
      name: currentIdeaData.title,
      tagline: currentIdeaData.solution,
      founder: "Student Founder & Team",
      stage: "Idea Validation (Incubator Studio)",
      traction: "Blueprint drafted, recruitment open",
      category: currentIdeaData.domain,
      lookingFor: ["Technical Co-Founder", "Growth Hacker"],
      description: currentIdeaData.problem
    };

    if (window.DB) {
      await window.DB.saveStartup(newStartup);
    }
    await window.StartupModule.addStartupToList(newStartup);
    App.notify(`🚀 "${currentIdeaData.title}" registered in DB with Campus Startup Incubator!`, "success");
    App.switchTab('startup');
  }

  function exportBlueprintMarkdown() {
    let md = `# Execution Blueprint: ${currentIdeaData.title}\n\n`;
    md += `**Domain:** ${currentIdeaData.domain}\n`;
    md += `**Target Users:** ${currentIdeaData.targetAudience}\n\n`;
    md += `## 1. Problem Statement\n${currentIdeaData.problem}\n\n`;
    md += `## 2. Solution & Value Proposition\n${currentIdeaData.solution}\n\n`;
    md += `## 3. Recommended Tech Stack\n${currentIdeaData.techStack.map(t => `- ${t}`).join('\n')}\n\n`;
    md += `## 4. System Architecture\n\`\`\`\n${currentIdeaData.architecture}\n\`\`\`\n\n`;
    md += `## 5. 4-Week Milestone Execution Sprint\n`;
    currentIdeaData.sprintPlan.forEach(s => {
      md += `### Week ${s.week}: ${s.focus}\n`;
      s.tasks.forEach(t => {
        md += `- [ ] ${t}\n`;
      });
    });

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentIdeaData.title.toLowerCase().replace(/\\s+/g, '_')}_blueprint.md`;
    a.click();
    URL.revokeObjectURL(url);
    App.notify("Execution blueprint downloaded as Markdown file!", "success");
  }

  return {
    init,
    prefillIdea,
    goToStep,
    toggleSprintTask,
    convertToCampusProject,
    convertToStartup,
    exportBlueprintMarkdown
  };
})();
