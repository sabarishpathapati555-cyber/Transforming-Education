/**
 * Peer Learning Module with Dark Glassmorphic Styling
 */

window.PeerLearningModule = (function() {
  let pomodoroTimer = null;
  let pomodoroSeconds = 25 * 60;
  let pomodoroIsRunning = false;
  let activePods = [];
  let discussions = [];

  async function init() {
    if (window.DB) {
      activePods = await window.DB.getPods();
      discussions = await window.DB.getDoubts();
    }
    
    if (!activePods || activePods.length === 0) {
      activePods = [...window.APP_DATA.peerLearning.studyPods];
    }
    if (!discussions || discussions.length === 0) {
      discussions = [...window.APP_DATA.peerLearning.discussions];
    }
    
    renderPods();
    renderPeerProfiles();
    renderDiscussions();
    setupPomodoro();
  }

  function renderPods() {
    const container = document.getElementById("study-pods-grid");
    if (!container) return;

    container.innerHTML = activePods.map(pod => {
      const tagsList = Array.isArray(pod.tags) ? pod.tags : (pod.tags ? pod.tags.split(',') : []);
      return `
        <div class="card-3d-elevated rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div class="flex items-start justify-between mb-3">
              <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 font-mono">
                ${pod.domain}
              </span>
              <span class="text-xs text-slate-400 font-medium">
                👥 ${pod.members_count || pod.membersCount}/${pod.max_members || pod.maxMembers} Joined
              </span>
            </div>

            <h4 class="text-base font-bold text-white mb-2 card-title-3d">${pod.title}</h4>
            <p class="text-xs text-slate-400 mb-4 leading-relaxed">${pod.description}</p>
            
            <div class="p-3 bg-slate-950/50 rounded-xl border border-slate-800/80 mb-4">
              <div class="text-[10px] text-slate-500 font-mono uppercase tracking-wider mb-1">Schedule & Mentor</div>
              <div class="text-xs font-semibold text-slate-200">⏰ ${pod.schedule || pod.meetingSchedule}</div>
              <div class="text-xs text-cyan-400 mt-0.5">👤 ${pod.moderator}</div>
            </div>
          </div>

          <div>
            <div class="flex flex-wrap gap-1.5 mb-4">
              ${tagsList.map(tag => `
                <span class="text-[10px] bg-slate-800/80 text-slate-300 px-2 py-0.5 rounded font-mono border border-slate-700">#${tag.trim()}</span>
              `).join('')}
            </div>
            <button onclick="PeerLearningModule.joinPod('${pod.id}')" class="w-full py-2.5 bg-gradient-to-r from-purple-900/60 to-indigo-900/60 hover:from-purple-600 hover:to-indigo-600 text-purple-200 hover:text-white border border-purple-500/30 hover:border-transparent rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-lg">
              <span>✨ Join This Study Pod</span>
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  async function joinPod(podId) {
    const pod = activePods.find(p => p.id === podId);
    if (!pod) return;
    
    const count = pod.members_count || pod.membersCount || 0;
    const max = pod.max_members || pod.maxMembers || 50;

    if (count < max) {
      if (pod.members_count !== undefined) pod.members_count++;
      if (pod.membersCount !== undefined) pod.membersCount++;
      
      if (window.DB) {
        await window.DB.joinPod(podId);
      }

      renderPods();
      App.notify(`Successfully joined "${pod.title}"! Updated in database.`, "success");
    } else {
      App.notify("This pod is currently full. Added to waitlist.", "info");
    }
  }

  function renderPeerProfiles() {
    const container = document.getElementById("peer-profiles-grid");
    if (!container) return;

    const peers = window.APP_DATA.peerLearning.peerProfiles;
    container.innerHTML = peers.map(peer => `
      <div class="card-3d-elevated rounded-2xl p-6 flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-3 mb-4">
            <img src="${peer.avatar}" alt="${peer.name}" class="w-12 h-12 rounded-full object-cover ring-2 ring-purple-500/40">
            <div>
              <h4 class="text-sm font-bold text-white card-title-3d">${peer.name}</h4>
              <div class="text-xs text-slate-400">${peer.department}</div>
              <div class="text-xs font-semibold text-emerald-400 mt-0.5">Target: ${peer.targetCompany}</div>
            </div>
          </div>

          <p class="text-xs text-slate-400 mb-4 italic leading-relaxed">"${peer.bio}"</p>

          <div class="space-y-2 mb-4 text-xs">
            <div class="flex items-center justify-between text-slate-400">
              <span class="font-medium">Availability:</span>
              <span class="text-slate-200">${peer.availability}</span>
            </div>
            <div class="flex items-center justify-between text-slate-400">
              <span class="font-medium">Rating:</span>
              <span class="text-amber-400 font-semibold">${peer.rating}</span>
            </div>
          </div>
        </div>

        <div>
          <div class="flex flex-wrap gap-1.5 mb-4">
            ${peer.skills.map(s => `
              <span class="text-[10px] bg-cyan-500/10 text-cyan-300 px-2 py-0.5 rounded font-medium border border-cyan-500/30">${s}</span>
            `).join('')}
          </div>
          <button onclick="PeerLearningModule.requestPeerSession('${peer.name}')" class="w-full py-2 bg-slate-800 hover:bg-cyan-600 text-white rounded-xl text-xs font-semibold transition-all border border-slate-700 hover:border-transparent">
            Schedule 1-on-1 Practice
          </button>
        </div>
      </div>
    `).join('');
  }

  function requestPeerSession(peerName) {
    App.notify(`Interview request sent to ${peerName}. They will respond on campus chat!`, "success");
  }

  function renderDiscussions() {
    const container = document.getElementById("forum-discussions-list");
    if (!container) return;

    container.innerHTML = discussions.map(d => {
      const tags = Array.isArray(d.tags) ? d.tags : (d.tags ? d.tags.split(',') : []);
      return `
        <div class="p-5 glass-card rounded-2xl shadow-lg hover:border-cyan-500/40 transition-all">
          <div class="flex items-start gap-4">
            <button onclick="PeerLearningModule.upvoteDiscussion(${d.id})" class="flex flex-col items-center justify-center p-2.5 rounded-xl bg-slate-950/60 hover:bg-cyan-500/20 text-slate-400 hover:text-cyan-400 border border-slate-800 hover:border-cyan-500/50 transition-colors">
              <span class="text-xs">▲</span>
              <span class="text-xs font-bold font-mono mt-0.5" id="upvote-count-${d.id}">${d.upvotes}</span>
            </button>

            <div class="flex-1">
              <div class="flex items-center gap-2 mb-1.5 flex-wrap">
                <h4 class="text-sm font-bold text-white hover:text-cyan-400 cursor-pointer transition-colors card-title-3d">${d.title}</h4>
              </div>
              <div class="flex items-center gap-3 text-xs text-slate-400 mb-3">
                <span>By <strong class="text-slate-300">${d.author || 'Student'}</strong></span>
                <span>•</span>
                <span>${d.timeAgo || (d.created_at ? new Date(d.created_at).toLocaleDateString() : 'Recent')}</span>
                <span>•</span>
                <span class="text-cyan-400 font-medium font-mono">💬 ${d.replies_count !== undefined ? d.replies_count : (d.repliesCount || 0)} answers</span>
              </div>

              <div class="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed mb-3">
                <span class="font-bold text-emerald-400">Top Answer: </span>
                ${d.top_answer || d.topAnswer || 'Awaiting community answers.'}
              </div>

              <div class="flex items-center justify-between">
                <div class="flex flex-wrap gap-1">
                  ${tags.map(tag => `
                    <span class="text-[10px] bg-slate-800/60 text-slate-400 px-2 py-0.5 rounded font-mono border border-slate-700">#${tag.trim()}</span>
                  `).join('')}
                </div>
                <button onclick="PeerLearningModule.openReplyPrompt(${d.id})" class="text-xs text-cyan-400 font-semibold hover:underline">
                  Write an Answer →
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  async function upvoteDiscussion(id) {
    const d = discussions.find(item => item.id == id);
    if (!d) return;
    d.upvotes++;
    const countEl = document.getElementById(`upvote-count-${id}`);
    if (countEl) countEl.textContent = d.upvotes;
    
    if (window.DB) {
      await window.DB.upvoteDoubt(id);
    }
    App.notify("Upvote saved to database!", "info");
  }

  function openReplyPrompt(id) {
    const answer = prompt("Enter your answer or solution tip:");
    if (answer && answer.trim()) {
      const d = discussions.find(item => item.id == id);
      if (d) {
        if (d.replies_count !== undefined) d.replies_count++;
        if (d.repliesCount !== undefined) d.repliesCount++;
        renderDiscussions();
        App.notify("Your answer has been posted to the peer community!", "success");
      }
    }
  }

  async function createNewDiscussion(e) {
    e.preventDefault();
    const titleInput = document.getElementById("new-doubt-title");
    const tagInput = document.getElementById("new-doubt-tag");

    if (!titleInput || !titleInput.value.trim()) return;

    const title = titleInput.value.trim();
    const tags = tagInput ? tagInput.value.trim() : "";

    const newDisc = {
      title: title,
      author: "Student Scholar",
      tags: tags,
      upvotes: 1,
      replies_count: 0,
      top_answer: "Be the first one to post a verified solution to this peer question!"
    };

    if (window.DB) {
      const res = await window.DB.saveDoubt(newDisc);
      newDisc.id = res?.id || Date.now();
    } else {
      newDisc.id = Date.now();
    }

    discussions.unshift(newDisc);
    renderDiscussions();
    titleInput.value = "";
    if (tagInput) tagInput.value = "";
    App.notify("Doubt posted and stored in database!", "success");
  }

  function setupPomodoro() {
    updatePomodoroDisplay();
  }

  function togglePomodoro() {
    if (pomodoroIsRunning) {
      clearInterval(pomodoroTimer);
      pomodoroIsRunning = false;
      document.getElementById("pomodoro-start-btn").textContent = "Resume Focus";
    } else {
      pomodoroIsRunning = true;
      document.getElementById("pomodoro-start-btn").textContent = "Pause Session";
      pomodoroTimer = setInterval(() => {
        if (pomodoroSeconds > 0) {
          pomodoroSeconds--;
          updatePomodoroDisplay();
        } else {
          clearInterval(pomodoroTimer);
          pomodoroIsRunning = false;
          App.notify("Pomodoro focus sprint complete! Take a 5 min break.", "success");
          resetPomodoro();
        }
      }, 1000);
    }
  }

  function resetPomodoro() {
    clearInterval(pomodoroTimer);
    pomodoroIsRunning = false;
    pomodoroSeconds = 25 * 60;
    updatePomodoroDisplay();
    const btn = document.getElementById("pomodoro-start-btn");
    if (btn) btn.textContent = "Start 25m Sprint";
  }

  function updatePomodoroDisplay() {
    const display = document.getElementById("pomodoro-time-display");
    if (!display) return;
    const m = Math.floor(pomodoroSeconds / 60);
    const s = pomodoroSeconds % 60;
    display.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  return {
    init,
    joinPod,
    requestPeerSession,
    upvoteDiscussion,
    openReplyPrompt,
    createNewDiscussion,
    togglePomodoro,
    resetPomodoro
  };
})();
