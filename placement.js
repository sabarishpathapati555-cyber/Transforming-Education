/**
 * Placement Preparation Module with Ultra-Modern Dark Glassmorphism Styling & Database Persistence
 */

window.PlacementModule = (function() {
  let currentQuestions = [];
  let currentQuestionIndex = 0;
  let userAnswers = {};
  let quizTimer = null;
  let timeRemaining = 300; // 5 minutes in seconds
  let quizActive = false;

  // New Sub-module States
  let currentPlacementSubTab = 'quiz';
  let aptitudeAnswers = {};
  let aptitudeHintStates = {};
  let currentAptitudeFilter = 'all';
  let programmingAnswers = {};
  let currentProgrammingFilter = 'all';
  let technicalRevealed = {};
  let technicalChecked = {};
  let currentTechnicalFilter = 'all';
  let currentHrQuestionId = 'hr-1';
  let activeCompanyId = null;
  let activeCompanyRoundFilter = 'all';
  let companySolutionStates = {};

  async function init() {
    renderCompanyTracks();
    setupQuiz();
    setupResumeChecker();
    renderStats();
    await renderPastAttempts();
    renderAptitudeSection('all');
    renderProgrammingSection('all');
    renderTechnicalSection('all');
    renderHrSection('hr-1');
  }

  function renderStats() {
    const stats = window.APP_DATA.placement.stats;
    const statsContainer = document.getElementById("placement-stats-grid");
    if (!statsContainer) return;
    
    statsContainer.innerHTML = `
      <div class="p-4 kpi-3d kpi-3d-orange rounded-2xl flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/20 flex items-center justify-center font-bold text-xl shadow-md glow-orange">
          🎯
        </div>
        <div>
          <div class="text-[11px] text-slate-400 font-medium">Placement Rate</div>
          <div class="text-2xl font-black text-white font-mono">${stats.placementRate}</div>
        </div>
      </div>
      <div class="p-4 kpi-3d kpi-3d-emerald rounded-2xl flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold text-xl shadow-md glow-emerald">
          💰
        </div>
        <div>
          <div class="text-[11px] text-slate-400 font-medium">Highest Package</div>
          <div class="text-2xl font-black text-emerald-400 font-mono">${stats.highestPackage}</div>
        </div>
      </div>
      <div class="p-4 kpi-3d kpi-3d-cyan rounded-2xl flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center justify-center font-bold text-xl shadow-md glow-cyan">
          📈
        </div>
        <div>
          <div class="text-[11px] text-slate-400 font-medium">Avg Dream CTC</div>
          <div class="text-2xl font-black text-cyan-300 font-mono">${stats.averagePackage}</div>
        </div>
      </div>
      <div class="p-4 kpi-3d kpi-3d-purple rounded-2xl flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 flex items-center justify-center font-bold text-xl shadow-md glow-purple">
          📚
        </div>
        <div>
          <div class="text-[11px] text-slate-400 font-medium">Practice Bank</div>
          <div class="text-2xl font-black text-purple-300 font-mono">${stats.totalQuestions}+ MCQs</div>
        </div>
      </div>
    `;
  }

  function renderCompanyTracks() {
    const container = document.getElementById("company-tracks-grid");
    if (!container) return;

    const companies = window.APP_DATA.placement.companies;
    container.innerHTML = companies.map(company => {
      const compQuestions = (window.APP_DATA.placement.companyQuestions && window.APP_DATA.placement.companyQuestions[company.id]) || [];
      const qCount = compQuestions.length;

      return `
        <div class="card-3d-elevated company-3d-card rounded-2xl p-6 flex flex-col justify-between group">
          <div>
            <div class="flex items-start justify-between mb-4">
              <div class="flex items-center gap-3">
                <span class="text-3xl p-2 bg-slate-800/80 rounded-xl border border-slate-700">${company.logo}</span>
                <div>
                  <h3 class="text-base font-bold text-white group-hover:text-cyan-400 transition-colors card-title-3d">${company.name}</h3>
                  <div class="flex items-center gap-1.5 mt-0.5">
                    <span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${company.tier === 'Dream Tier' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'}">
                      ${company.tier}
                    </span>
                    ${qCount > 0 ? `
                      <span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-orange-500/15 text-orange-400 border border-orange-500/30">
                        🎯 ${qCount} Questions
                      </span>
                    ` : ''}
                  </div>
                </div>
              </div>
              <div class="text-right">
                <span class="text-[10px] text-slate-400 block font-mono">CTC Package</span>
                <span class="text-xs font-bold text-emerald-400 font-mono">${company.package}</span>
              </div>
            </div>
            
            <p class="text-xs text-slate-400 mb-4 leading-relaxed">${company.description}</p>
            
            <div class="mb-4 p-3 rounded-xl bg-slate-950/40 border border-slate-800">
              <span class="text-[11px] font-semibold text-slate-300 block mb-1">Key Interview Rounds:</span>
              <ul class="space-y-1">
                ${company.hiringRounds.map(round => `
                  <li class="text-[11px] text-slate-400 flex items-center gap-1.5">
                    <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    ${round}
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>

          <div>
            <div class="flex flex-wrap gap-1.5 mb-4">
              ${company.focusTopics.map(topic => `
                <span class="text-[10px] bg-slate-800/80 text-slate-300 px-2 py-0.5 rounded font-mono border border-slate-700">${topic}</span>
              `).join('')}
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button onclick="PlacementModule.openCompanyQuestionsModal('${company.id}')" class="py-2.5 px-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 text-cyan-300 border border-cyan-500/40 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 glow-cyan">
                <span>🎯 Questions (${qCount || 'Bank'})</span>
              </button>
              <button onclick="PlacementModule.startCompanyMock('${company.id}')" class="py-2.5 px-3 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-slate-950 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 shadow-md shadow-orange-500/20">
                <span>⚡ Mock Quiz</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function setupQuiz(filterCategory = 'all') {
    const allQuestions = window.APP_DATA.placement.quizQuestions;
    currentQuestions = filterCategory === 'all' 
      ? allQuestions 
      : allQuestions.filter(q => q.category === filterCategory);
    
    currentQuestionIndex = 0;
    userAnswers = {};
    timeRemaining = currentQuestions.length * 90;
    quizActive = false;
    clearInterval(quizTimer);

    renderQuizUI();
  }

  function renderQuizUI() {
    const quizCard = document.getElementById("quiz-card-container");
    if (!quizCard) return;

    if (!quizActive) {
      quizCard.innerHTML = `
        <div class="p-8 text-center glass-card rounded-2xl">
          <div class="w-16 h-16 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-2xl mx-auto flex items-center justify-center text-3xl mb-4 glow-cyan">
            ⏱️
          </div>
          <h3 class="text-xl font-bold text-white mb-2">Campus Placement Mock Assessment</h3>
          <p class="text-xs text-slate-400 max-w-md mx-auto mb-6 leading-relaxed">
            Test your problem solving with authentic interview questions. Instant scoring, step-by-step solutions, and persistent database tracking.
          </p>
          <div class="flex items-center justify-center gap-3 mb-6 flex-wrap">
            <div class="text-xs bg-slate-800/80 border border-slate-700 px-3 py-1.5 rounded-xl font-medium text-slate-300">
              📝 ${currentQuestions.length} Questions
            </div>
            <div class="text-xs bg-slate-800/80 border border-slate-700 px-3 py-1.5 rounded-xl font-medium text-slate-300">
              ⏳ ${Math.ceil(timeRemaining / 60)} Minutes
            </div>
            <div class="text-xs bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-xl font-medium text-emerald-400">
              💾 Stored in Database
            </div>
          </div>
          <button onclick="PlacementModule.startLiveQuiz()" class="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black rounded-xl shadow-lg shadow-cyan-500/20 transition-all text-xs uppercase tracking-wider">
            Begin Practice Test Now
          </button>
        </div>
      `;
      return;
    }

    const q = currentQuestions[currentQuestionIndex];
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    quizCard.innerHTML = `
      <div class="deck-3d rounded-2xl p-6 md:p-8 shadow-2xl">
        <!-- Quiz Header -->
        <div class="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div>
            <span class="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono">Question ${currentQuestionIndex + 1} of ${currentQuestions.length}</span>
            <h4 class="text-base md:text-lg font-bold text-white mt-0.5 card-title-3d">${q.title}</h4>
          </div>
          <div class="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl font-mono text-xs font-bold border border-cyan-500/40 text-cyan-300 glow-cyan">
            <span>⏱️</span>
            <span id="quiz-timer-display">${formattedTime}</span>
          </div>
        </div>

        <!-- Question Body -->
        <div class="mb-6">
          <p class="text-slate-200 text-xs md:text-sm leading-relaxed font-medium mb-4">${q.question}</p>
          
          ${q.codeSnippet ? `
            <div class="my-4 code-terminal-3d font-mono text-xs shadow-xl">
              <div class="flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-900/90 border-b border-slate-800/80">
                <span class="terminal-dot terminal-dot-red"></span>
                <span class="terminal-dot terminal-dot-yellow"></span>
                <span class="terminal-dot terminal-dot-green"></span>
                <span class="text-[10px] font-mono text-cyan-400 ml-2">code snippet</span>
              </div>
              <pre class="p-3.5 text-cyan-300 overflow-x-auto"><code>${escapeHtml(q.codeSnippet)}</code></pre>
            </div>
          ` : ''}

          <!-- Options -->
          <div class="space-y-3">
            ${q.options.map((opt, optIdx) => {
              const isSelected = userAnswers[currentQuestionIndex] === optIdx;
              return `
                <div onclick="PlacementModule.selectOption(${optIdx})" class="option-3d p-3.5 rounded-xl flex items-center gap-3.5 ${isSelected ? 'option-3d-selected' : 'text-slate-300'}">
                  <div class="badge-3d ${isSelected ? 'badge-3d-selected' : ''}">
                    ${String.fromCharCode(65 + optIdx)}
                  </div>
                  <span class="text-xs md:text-sm font-medium leading-relaxed">${escapeHtml(opt)}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Quiz Navigation Controls -->
        <div class="flex items-center justify-between pt-4 border-t border-slate-800">
          <button onclick="PlacementModule.prevQuestion()" ${currentQuestionIndex === 0 ? 'disabled' : ''} class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
            ← Previous
          </button>
          
          <div class="flex items-center gap-2">
            ${currentQuestionIndex === currentQuestions.length - 1 ? `
              <button onclick="PlacementModule.submitQuiz()" class="px-6 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 shadow-lg shadow-emerald-500/20 transition-all">
                Submit Test & Save Score
              </button>
            ` : `
              <button onclick="PlacementModule.nextQuestion()" class="px-6 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/20 transition-all">
                Next Question →
              </button>
            `}
          </div>
        </div>
      </div>
    `;
  }

  function startLiveQuiz() {
    quizActive = true;
    renderQuizUI();
    
    clearInterval(quizTimer);
    quizTimer = setInterval(() => {
      timeRemaining--;
      const timerDisplay = document.getElementById("quiz-timer-display");
      if (timerDisplay) {
        const minutes = Math.floor(timeRemaining / 60);
        const seconds = timeRemaining % 60;
        timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
      }

      if (timeRemaining <= 0) {
        clearInterval(quizTimer);
        submitQuiz();
        App.notify("Time's up! Quiz auto-submitted.", "warning");
      }
    }, 1000);
  }

  function selectOption(index) {
    userAnswers[currentQuestionIndex] = index;
    renderQuizUI();
  }

  function nextQuestion() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
      currentQuestionIndex++;
      renderQuizUI();
    }
  }

  function prevQuestion() {
    if (currentQuestionIndex > 0) {
      currentQuestionIndex--;
      renderQuizUI();
    }
  }

  async function submitQuiz() {
    clearInterval(quizTimer);
    quizActive = false;

    let score = 0;
    currentQuestions.forEach((q, idx) => {
      if (userAnswers[idx] === q.correctIndex) {
        score++;
      }
    });

    const percent = Math.round((score / currentQuestions.length) * 100);

    if (window.DB) {
      await window.DB.saveQuizScore({
        student_name: "Student Scholar",
        category: "Placement Mock Test",
        score: score,
        total_questions: currentQuestions.length,
        percentage: percent
      });
      await renderPastAttempts();
    }

    const quizCard = document.getElementById("quiz-card-container");
    if (!quizCard) return;

    quizCard.innerHTML = `
      <div class="deck-3d rounded-2xl p-8 shadow-2xl">
        <div class="text-center max-w-lg mx-auto mb-8">
          <div class="w-20 h-20 rounded-full mx-auto flex items-center justify-center text-4xl mb-4 ${percent >= 70 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 glow-emerald' : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'}">
            ${percent >= 70 ? '🎉' : '📖'}
          </div>
          <h3 class="text-2xl font-bold text-white mb-1 card-title-3d">Assessment Complete!</h3>
          <p class="text-xs text-slate-400">You scored <strong class="text-white">${score}</strong> out of <strong class="text-white">${currentQuestions.length}</strong> (${percent}%)</p>
          
          <div class="mt-3 flex items-center justify-center gap-2">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${percent >= 70 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'}">
              ${percent >= 70 ? 'Interview Ready' : 'Review Recommended'}
            </span>
            <span class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              💾 Saved in SQLite DB
            </span>
          </div>
        </div>

        <h4 class="text-sm font-bold text-white border-b border-slate-800 pb-3 mb-4 subheading-3d heading-3d-cyan">Detailed Question Review</h4>
        
        <div class="space-y-4">
          ${currentQuestions.map((q, idx) => {
            const userAns = userAnswers[idx];
            const isCorrect = userAns === q.correctIndex;
            return `
              <div class="p-4 rounded-xl border ${isCorrect ? 'border-emerald-500/30 bg-emerald-950/20' : 'border-rose-500/30 bg-rose-950/20'} text-xs">
                <div class="flex items-start justify-between gap-2 mb-2">
                  <span class="font-bold text-white">Q${idx + 1}. ${q.question}</span>
                  <span class="px-2 py-0.5 rounded text-[11px] font-bold ${isCorrect ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}">
                    ${isCorrect ? 'Correct ✓' : 'Incorrect ✗'}
                  </span>
                </div>
                <div class="text-slate-400 mb-1">
                  <strong>Your Answer:</strong> <span class="text-slate-200">${userAns !== undefined ? q.options[userAns] : 'Not Attempted'}</span>
                </div>
                <div class="text-emerald-400 font-semibold mb-2">
                  <strong>Correct Answer:</strong> ${q.options[q.correctIndex]}
                </div>
                <div class="p-3 bg-slate-950 rounded-lg border border-slate-800 text-slate-300 leading-relaxed">
                  <span class="font-semibold text-cyan-400">Explanation:</span> ${q.explanation}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="mt-8 flex justify-center gap-4">
          <button onclick="PlacementModule.setupQuiz('all')" class="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold rounded-xl text-xs transition-all shadow-lg shadow-cyan-500/20">
            Retake Quiz
          </button>
        </div>
      </div>
    `;

    App.notify(`Score saved to database! You scored ${percent}%`, percent >= 70 ? "success" : "info");
  }

  async function renderPastAttempts() {
    const container = document.getElementById("past-attempts-container");
    if (!container || !window.DB) return;

    const scores = await window.DB.getQuizScores();
    if (!scores || scores.length === 0) {
      container.innerHTML = `
        <div class="p-4 text-center text-xs text-slate-500 bg-slate-950/40 rounded-xl border border-slate-800">
          No past quiz attempts recorded in database yet. Complete your first mock quiz above!
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="space-y-2">
        ${scores.slice(0, 5).map(s => `
          <div class="flex items-center justify-between p-3 bg-slate-900/60 rounded-xl border border-slate-800 text-xs">
            <div class="flex items-center gap-3">
              <span class="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${s.percentage >= 70 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}">
                ${s.percentage}%
              </span>
              <div>
                <div class="font-bold text-white">${s.category || 'Placement Assessment'}</div>
                <div class="text-[11px] text-slate-500 font-mono">${s.timestamp ? new Date(s.timestamp).toLocaleDateString() : 'Recent'}</div>
              </div>
            </div>
            <div class="font-semibold text-slate-300 font-mono">
              ${s.score}/${s.total_questions} Correct
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function startCompanyMock(companyId) {
    const comp = window.APP_DATA.placement.companies.find(c => c.id === companyId);
    if (!comp) return;

    closeCompanyQuestionsModal();
    switchPlacementTab('quiz');

    const compQuestions = (window.APP_DATA.placement.companyQuestions && window.APP_DATA.placement.companyQuestions[companyId]) || [];

    if (compQuestions.length > 0) {
      currentQuestions = compQuestions.map((q, idx) => {
        const correctOpt = `${q.timeComplexity} & ${q.spaceComplexity}`;
        const distractors = [
          "O(N²) brute-force quadratic search with nested iteration",
          "O(2ⁿ) backtracking with exponential state explosion",
          "O(N log N) sorting with O(N) auxiliary overhead"
        ];
        const options = [correctOpt, ...distractors].sort(() => 0.5 - Math.random());
        const correctIndex = options.indexOf(correctOpt);

        return {
          id: `mock-${q.id}`,
          category: companyId,
          title: `[${comp.name}] ${q.title} (${q.round})`,
          question: `${q.problem}\n\nBased on ${comp.name} hiring rubrics, what is the optimal Time & Space Complexity achievable for this problem?`,
          options: options,
          correctIndex: correctIndex,
          explanation: `${q.explanation}\n\n💡 Recruiter Pro-Tip: ${q.recruiterProTip}`,
          codeSnippet: q.codeSnippet
        };
      });

      currentQuestionIndex = 0;
      userAnswers = {};
      timeRemaining = currentQuestions.length * 90;
      quizActive = false;
      clearInterval(quizTimer);
      renderQuizUI();
      startLiveQuiz();
      App.notify(`Loaded ${currentQuestions.length} authentic ${comp.name} interview questions! Assessment started.`, "success");
    } else {
      setupQuiz('all');
      startLiveQuiz();
      App.notify(`Starting mock interview assessment for ${comp.name}`, "info");
    }

    const quizEl = document.getElementById("placement-quiz-section");
    if (quizEl) quizEl.scrollIntoView({ behavior: 'smooth' });
  }

  // =========================================================================
  // COMPANY-SPECIFIC QUESTIONS EXPLORER MODAL CONTROLLER
  // =========================================================================
  function openCompanyQuestionsModal(companyId) {
    const comp = window.APP_DATA.placement.companies.find(c => c.id === companyId);
    if (!comp) return;

    activeCompanyId = companyId;
    activeCompanyRoundFilter = 'all';
    companySolutionStates = {};

    const modal = document.getElementById("company-questions-modal");
    if (!modal) return;

    // Fill Header
    const logoEl = document.getElementById("company-modal-logo");
    const nameEl = document.getElementById("company-modal-name");
    const tierEl = document.getElementById("company-modal-tier");
    const pkgEl = document.getElementById("company-modal-package");
    const startBtn = document.getElementById("company-modal-start-btn");

    if (logoEl) logoEl.textContent = comp.logo;
    if (nameEl) nameEl.textContent = comp.name;
    if (tierEl) {
      tierEl.textContent = comp.tier;
      tierEl.className = `px-2.5 py-0.5 rounded-full text-xs font-semibold ${
        comp.tier === 'Dream Tier' 
          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' 
          : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
      }`;
    }
    if (pkgEl) pkgEl.textContent = `CTC Package: ${comp.package}`;
    if (startBtn) {
      startBtn.onclick = () => PlacementModule.startCompanyMock(companyId);
    }

    // Render Rounds Journey Filter Bar
    renderCompanyRoundsFilter(comp);

    // Render Questions List
    renderCompanyModalQuestions();

    // Show modal and prevent background scroll
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function renderCompanyRoundsFilter(comp) {
    const roundsContainer = document.getElementById("company-modal-rounds");
    if (!roundsContainer) return;

    const allQuestions = (window.APP_DATA.placement.companyQuestions && window.APP_DATA.placement.companyQuestions[comp.id]) || [];

    let roundsHtml = `
      <button onclick="PlacementModule.filterCompanyRound('all')" class="chip-3d px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap ${
        activeCompanyRoundFilter === 'all' 
          ? 'chip-3d-active' 
          : 'text-slate-400 hover:text-white'
      }">
        All Questions (${allQuestions.length})
      </button>
    `;

    comp.hiringRounds.forEach(roundName => {
      const isSelected = activeCompanyRoundFilter === roundName;
      roundsHtml += `
        <button onclick="PlacementModule.filterCompanyRound('${escapeHtml(roundName)}')" class="chip-3d px-3.5 py-2 rounded-xl text-xs whitespace-nowrap flex items-center gap-1.5 ${
          isSelected 
            ? 'chip-3d-active !border-orange-500/60 !text-orange-300' 
            : 'text-slate-400 hover:text-white font-medium'
        }">
          <span class="w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-orange-400' : 'bg-slate-500'}"></span>
          <span>${roundName}</span>
        </button>
      `;
    });

    roundsContainer.innerHTML = roundsHtml;
  }

  function filterCompanyRound(roundKeyword) {
    activeCompanyRoundFilter = roundKeyword;
    const comp = window.APP_DATA.placement.companies.find(c => c.id === activeCompanyId);
    if (comp) {
      renderCompanyRoundsFilter(comp);
    }
    renderCompanyModalQuestions();
  }

  function closeCompanyQuestionsModal() {
    const modal = document.getElementById("company-questions-modal");
    if (modal) modal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function toggleCompanySolution(questionId) {
    companySolutionStates[questionId] = !companySolutionStates[questionId];
    const box = document.getElementById(`comp-solution-box-${questionId}`);
    const btnText = document.getElementById(`comp-solution-btn-text-${questionId}`);
    if (box) {
      if (companySolutionStates[questionId]) {
        box.classList.remove("hidden");
      } else {
        box.classList.add("hidden");
      }
    }
    if (btnText) {
      btnText.textContent = companySolutionStates[questionId] 
        ? "✕ Hide Optimal Solution" 
        : "💡 Reveal Optimal Solution & Complexity Analysis";
    }
  }

  function copyCodeSnippet(id) {
    const codeEl = document.getElementById(`code-snippet-${id}`);
    if (codeEl) {
      navigator.clipboard.writeText(codeEl.textContent).then(() => {
        App.notify("Code snippet copied to clipboard!", "success");
      }).catch(() => {
        App.notify("Failed to copy code snippet", "error");
      });
    }
  }

  function renderCompanyModalQuestions() {
    const container = document.getElementById("company-modal-questions-list");
    if (!container) return;

    if (!activeCompanyId) {
      container.innerHTML = `<div class="text-center text-slate-500 py-10">No company selected.</div>`;
      return;
    }

    const allQuestions = (window.APP_DATA.placement.companyQuestions && window.APP_DATA.placement.companyQuestions[activeCompanyId]) || [];
    
    let filteredQuestions = allQuestions;
    if (activeCompanyRoundFilter !== 'all') {
      filteredQuestions = allQuestions.filter(q => {
        const rLower = (q.round || "").toLowerCase();
        const targetLower = activeCompanyRoundFilter.toLowerCase();
        return rLower.includes(targetLower.split(" ")[0]) || targetLower.includes(rLower.split(" ")[0]);
      });
      if (filteredQuestions.length === 0) {
        filteredQuestions = allQuestions;
      }
    }

    if (filteredQuestions.length === 0) {
      container.innerHTML = `
        <div class="text-center py-12 glass-card rounded-2xl p-6">
          <span class="text-4xl block mb-2">🎯</span>
          <h4 class="text-base font-bold text-white mb-1">Company Questions Updating</h4>
          <p class="text-xs text-slate-400">Our placement training cell is verifying recent onsite questions for this tier. Try our timed mock quiz!</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filteredQuestions.map((q, idx) => {
      const isExpanded = !!companySolutionStates[q.id];

      let diffBadge = "bg-amber-500/20 text-amber-300 border-amber-500/30";
      if (q.difficulty.toLowerCase().includes("hard")) diffBadge = "bg-rose-500/20 text-rose-300 border-rose-500/30";
      else if (q.difficulty.toLowerCase().includes("easy")) diffBadge = "bg-emerald-500/20 text-emerald-300 border-emerald-500/30";

      return `
        <div class="card-3d-elevated rounded-2xl p-6 space-y-4 hover:border-slate-700 transition-all">
          <!-- Question Header Badges -->
          <div class="flex items-start justify-between gap-3 flex-wrap">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                ${q.round}
              </span>
              <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-purple-500/15 text-purple-300 border border-purple-500/30">
                ${q.type}
              </span>
              <span class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${diffBadge}">
                ${q.difficulty}
              </span>
            </div>
            ${q.frequency ? `
              <span class="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-orange-500/15 text-orange-400 border border-orange-500/30 flex items-center gap-1">
                <span>🔥</span> ${q.frequency}
              </span>
            ` : ''}
          </div>

          <!-- Problem Title & Statement -->
          <div>
            <h4 class="text-base font-bold text-white mb-2 flex items-center gap-2 card-title-3d">
              <span class="text-cyan-400 font-mono text-sm">#${idx + 1}</span>
              ${q.title}
            </h4>
            <div class="text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-4 rounded-xl border border-slate-800/80 font-normal">
              ${escapeHtml(q.problem)}
            </div>
          </div>

          <!-- Recruiter Pro-Tip Callout -->
          ${q.recruiterProTip ? `
            <div class="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs flex items-start gap-2.5">
              <span class="text-base leading-none mt-0.5">💡</span>
              <div class="text-amber-200 leading-relaxed">
                <strong class="text-amber-400 font-semibold font-mono text-[11px] block uppercase tracking-wide">Recruiter Insider Pro-Tip:</strong>
                ${q.recruiterProTip}
              </div>
            </div>
          ` : ''}

          <!-- Solution Toggle Action Button -->
          <div class="pt-1 flex items-center justify-between gap-3">
            <button onclick="PlacementModule.toggleCompanySolution('${q.id}')" class="px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 text-cyan-300 border border-cyan-500/40 rounded-xl text-xs font-bold transition-all flex items-center gap-2 glow-cyan">
              <span id="comp-solution-btn-text-${q.id}">${isExpanded ? '✕ Hide Optimal Solution' : '💡 Reveal Optimal Solution & Complexity Analysis'}</span>
            </button>
            <span class="text-[11px] text-slate-400 font-mono hidden sm:inline-block">Tested in Campus Drives</span>
          </div>

          <!-- Solution Drawer (Collapsible) -->
          <div id="comp-solution-box-${q.id}" class="${isExpanded ? '' : 'hidden'} mt-3 space-y-3 p-5 rounded-2xl bg-slate-950/90 border border-slate-800 animate-fade-in">
            <!-- Complexity Metrics -->
            <div class="flex items-center gap-3 flex-wrap">
              <div class="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold">
                <span>⏱️</span>
                <span>${q.timeComplexity}</span>
              </div>
              <div class="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 text-xs font-mono font-bold">
                <span>💾</span>
                <span>${q.spaceComplexity}</span>
              </div>
            </div>

            <!-- Code Snippet -->
            ${q.codeSnippet ? `
              <div class="relative">
                <div class="flex items-center justify-between text-[11px] font-mono text-slate-400 bg-slate-900/90 px-3.5 py-1.5 rounded-t-xl border border-b-0 border-slate-800">
                  <span>Optimal Solution Code</span>
                  <button onclick="PlacementModule.copyCodeSnippet('${q.id}')" class="hover:text-cyan-300 flex items-center gap-1">
                    <span>📋 Copy</span>
                  </button>
                </div>
                <pre class="bg-slate-900 text-cyan-300 p-4 rounded-b-xl text-xs font-mono overflow-x-auto border border-slate-800 leading-relaxed"><code id="code-snippet-${q.id}">${escapeHtml(q.codeSnippet)}</code></pre>
              </div>
            ` : ''}

            <!-- Approach Explanation -->
            <div class="text-xs text-slate-300 leading-relaxed bg-slate-900/50 p-4 rounded-xl border border-slate-800">
              <span class="font-bold text-white block mb-1 text-xs">Interview Rubric & Key Insights:</span>
              ${q.explanation}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function setupResumeChecker() {
    const container = document.getElementById("ats-checklist-items");
    if (!container) return;

    const checklist = [
      { id: "ats-1", text: "Resume fits strictly onto exactly 1 single page", weight: 20 },
      { id: "ats-2", text: "Bullet points follow Google's 'Accomplished [X] as measured by [Y] by doing [Z]' format", weight: 25 },
      { id: "ats-3", text: "Live deployed links and active GitHub repository links provided", weight: 20 },
      { id: "ats-4", text: "Clean single-column ATS format (no graphics, icons, or complex tables)", weight: 15 },
      { id: "ats-5", text: "Listed relevant core technical skills matching job description keywords", weight: 20 }
    ];

    container.innerHTML = checklist.map(item => `
      <label class="flex items-start gap-3 p-3 bg-slate-900/50 hover:bg-slate-800/80 rounded-xl cursor-pointer transition-colors border border-slate-800">
        <input type="checkbox" onchange="PlacementModule.calculateAtsScore()" data-weight="${item.weight}" class="mt-0.5 w-4 h-4 text-cyan-500 rounded border-slate-700 bg-slate-800 focus:ring-cyan-500">
        <span class="text-xs text-slate-300 font-medium">${item.text}</span>
      </label>
    `).join('');
  }

  function calculateAtsScore() {
    const checkboxes = document.querySelectorAll("#ats-checklist-items input[type='checkbox']");
    let totalScore = 0;
    checkboxes.forEach(cb => {
      if (cb.checked) {
        totalScore += parseInt(cb.getAttribute("data-weight") || "0", 10);
      }
    });

    const scoreDisplay = document.getElementById("ats-score-number");
    const scoreBar = document.getElementById("ats-score-bar");
    if (scoreDisplay) scoreDisplay.textContent = `${totalScore}%`;
    if (scoreBar) {
      scoreBar.style.width = `${totalScore}%`;
      scoreBar.className = `h-2.5 rounded-full transition-all duration-500 ${totalScore >= 75 ? 'bg-emerald-400 glow-emerald' : totalScore >= 45 ? 'bg-amber-400' : 'bg-rose-400'}`;
    }
  }

  // =========================================================================
  // SUB-TAB SWITCHING LOGIC
  // =========================================================================
  function switchPlacementTab(tabId) {
    currentPlacementSubTab = tabId;
    const subtabs = ['quiz', 'aptitude', 'programming', 'technical', 'hr', 'tracks', 'resume'];
    
    subtabs.forEach(id => {
      const btn = document.getElementById(`subtab-btn-${id}`);
      const panel = document.getElementById(`placement-panel-${id}`);
      if (btn) {
        if (id === tabId) {
          btn.className = "placement-subtab-btn tab-3d tab-3d-active flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap";
        } else {
          btn.className = "placement-subtab-btn tab-3d flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white whitespace-nowrap";
        }
      }
      if (panel) {
        if (id === tabId) {
          panel.classList.remove('hidden');
        } else {
          panel.classList.add('hidden');
        }
      }
    });

    if (tabId === 'aptitude') renderAptitudeSection(currentAptitudeFilter);
    if (tabId === 'programming') renderProgrammingSection(currentProgrammingFilter);
    if (tabId === 'technical') renderTechnicalSection(currentTechnicalFilter);
    if (tabId === 'hr') renderHrSection(currentHrQuestionId);
  }

  // =========================================================================
  // 1. APTITUDE TEST BANK ENGINE
  // =========================================================================
  function filterAptitude(section) {
    currentAptitudeFilter = section;
    renderAptitudeSection(section);
  }

  function renderAptitudeSection(sectionFilter = 'all') {
    const container = document.getElementById("placement-aptitude-container");
    if (!container) return;

    // Update filter buttons
    const btns = document.querySelectorAll("#aptitude-filter-buttons .apt-btn");
    btns.forEach(b => {
      if (b.getAttribute("data-sec") === sectionFilter) {
        b.className = "apt-btn chip-3d chip-3d-active px-3 py-1.5 rounded-lg font-bold text-xs";
      } else {
        b.className = "apt-btn chip-3d px-3 py-1.5 rounded-lg font-medium text-xs text-slate-300 hover:text-white";
      }
    });

    const allApt = window.APP_DATA.placement.aptitudeTests || [];
    const questions = sectionFilter === 'all' 
      ? allApt 
      : allApt.filter(q => q.section.toLowerCase() === sectionFilter.toLowerCase());

    if (questions.length === 0) {
      container.innerHTML = `<div class="p-8 text-center text-slate-400 glass-card rounded-2xl">No questions found in this category.</div>`;
      return;
    }

    container.innerHTML = questions.map((q, idx) => {
      const userChoice = aptitudeAnswers[q.id];
      const hasAnswered = userChoice !== undefined;
      const isCorrect = userChoice === q.correctIndex;
      const showHint = aptitudeHintStates[`${q.id}-hint`];
      const showShortcut = aptitudeHintStates[`${q.id}-shortcut`];

      return `
        <div class="card-3d-elevated rounded-2xl p-5 md:p-6 space-y-4">
          <div class="flex items-start justify-between flex-wrap gap-2 mb-3">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                ${q.section}
              </span>
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-mono text-slate-300 bg-slate-800/80 border border-slate-700">
                ${q.topic}
              </span>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold ${q.difficulty === 'Hard' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'}">
                ${q.difficulty}
              </span>
            </div>
            ${hasAnswered ? `
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold font-mono ${isCorrect ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 glow-emerald' : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'}">
                ${isCorrect ? '✓ Correct Answer' : '✗ Incorrect'}
              </span>
            ` : ''}
          </div>

          <p class="text-xs md:text-sm font-medium text-white leading-relaxed mb-4 whitespace-pre-line">${q.question}</p>

          <!-- Options Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            ${q.options.map((opt, optIdx) => {
              let optClass = "option-3d text-slate-300";
              let badgeClass = "badge-3d";
              if (hasAnswered) {
                if (optIdx === q.correctIndex) {
                  optClass = "option-3d option-3d-correct";
                  badgeClass = "badge-3d badge-3d-correct";
                } else if (optIdx === userChoice) {
                  optClass = "option-3d option-3d-wrong";
                  badgeClass = "badge-3d badge-3d-wrong";
                } else {
                  optClass = "option-3d opacity-35 pointer-events-none text-slate-500";
                  badgeClass = "badge-3d opacity-50";
                }
              }

              return `
                <div onclick="PlacementModule.answerAptitude('${q.id}', ${optIdx})" class="${optClass} p-3 rounded-xl flex items-center gap-3">
                  <div class="${badgeClass}">
                    ${String.fromCharCode(65 + optIdx)}
                  </div>
                  <span class="text-xs font-medium leading-relaxed">${escapeHtml(opt)}</span>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Formula & Shortcut Accordion Toggles -->
          <div class="flex items-center gap-2 flex-wrap pt-3 border-t border-slate-800/80">
            <button onclick="PlacementModule.toggleAptitudeAccordion('${q.id}', 'hint')" class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800/80 hover:bg-slate-700 text-cyan-300 border border-slate-700/60 transition-colors flex items-center gap-1.5">
              <span>💡 ${showHint ? 'Hide Formula Hint' : 'Show Formula Hint'}</span>
            </button>
            <button onclick="PlacementModule.toggleAptitudeAccordion('${q.id}', 'shortcut')" class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800/80 hover:bg-slate-700 text-amber-300 border border-slate-700/60 transition-colors flex items-center gap-1.5">
              <span>⚡ ${showShortcut ? 'Hide Shortcut Trick' : '30-Sec Shortcut Trick'}</span>
            </button>
          </div>

          <!-- Revealed Formula Hint Box -->
          ${showHint ? `
            <div class="mt-3 p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/30 text-xs text-cyan-200">
              <strong class="text-cyan-300 block mb-1 font-mono">Formula & Concept:</strong>
              ${q.formulaHint}
            </div>
          ` : ''}

          <!-- Revealed Shortcut Box -->
          ${showShortcut ? `
            <div class="mt-3 p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 text-xs text-amber-200">
              <strong class="text-amber-300 block mb-1 font-mono">⚡ Speed Shortcut:</strong>
              ${q.shortcut}
            </div>
          ` : ''}

          <!-- Answer Explanation Box -->
          ${hasAnswered ? `
            <div class="mt-3 p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 space-y-1">
              <span class="font-bold text-emerald-400 block font-mono">Detailed Step-by-Step Solution:</span>
              <p class="leading-relaxed whitespace-pre-line">${q.explanation}</p>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  }

  function answerAptitude(questionId, optIndex) {
    aptitudeAnswers[questionId] = optIndex;
    renderAptitudeSection(currentAptitudeFilter);
  }

  function toggleAptitudeAccordion(questionId, type) {
    const key = `${questionId}-${type}`;
    aptitudeHintStates[key] = !aptitudeHintStates[key];
    renderAptitudeSection(currentAptitudeFilter);
  }

  // =========================================================================
  // 2. PROGRAMMING QUESTION QUIZ ENGINE
  // =========================================================================
  function filterProgramming(lang) {
    currentProgrammingFilter = lang;
    renderProgrammingSection(lang);
  }

  function renderProgrammingSection(langFilter = 'all') {
    const container = document.getElementById("placement-programming-container");
    if (!container) return;

    // Update filter buttons
    const btns = document.querySelectorAll("#programming-filter-buttons .prog-btn");
    btns.forEach(b => {
      if (b.getAttribute("data-lang") === langFilter) {
        b.className = "prog-btn chip-3d chip-3d-active !border-emerald-500/60 !text-emerald-300 px-3 py-1.5 rounded-lg font-bold text-xs";
      } else {
        b.className = "prog-btn chip-3d px-3 py-1.5 rounded-lg font-medium text-xs text-slate-300 hover:text-white";
      }
    });

    const allProg = window.APP_DATA.placement.programmingQuestions || [];
    const questions = langFilter === 'all' 
      ? allProg 
      : allProg.filter(q => q.language.toLowerCase() === langFilter.toLowerCase());

    if (questions.length === 0) {
      container.innerHTML = `<div class="p-8 text-center text-slate-400 glass-card rounded-2xl">No programming questions found for this language.</div>`;
      return;
    }

    container.innerHTML = questions.map((q, idx) => {
      const userChoice = programmingAnswers[q.id];
      const hasAnswered = userChoice !== undefined;
      const isCorrect = userChoice === q.correctIndex;

      return `
        <div class="card-3d-elevated rounded-2xl p-6 space-y-4">
          <div class="flex items-start justify-between flex-wrap gap-2">
            <div>
              <div class="flex items-center gap-2 mb-1.5 flex-wrap">
                <span class="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  ${q.language}
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-mono text-slate-300 bg-slate-800 border border-slate-700">
                  ${q.type}
                </span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold ${q.difficulty === 'Hard' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'}">
                  ${q.difficulty}
                </span>
              </div>
              <h3 class="text-base font-bold text-white card-title-3d">${q.title}</h3>
            </div>

            <!-- Complexity Pills -->
            <div class="flex items-center gap-2">
              <span class="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-cyan-300">
                ⏱️ ${q.timeComplexity}
              </span>
              <span class="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-purple-300">
                💾 ${q.spaceComplexity}
              </span>
            </div>
          </div>

          <p class="text-xs md:text-sm text-slate-300 leading-relaxed">${q.question}</p>

          <!-- Syntax Formatted Code Terminal Window -->
          ${q.codeSnippet ? `
            <div class="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
              <div class="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
                <div class="flex items-center gap-1.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                  <span class="ml-2 text-slate-300 font-semibold">${q.language} Code Snippet</span>
                </div>
                <span>dry_run.${q.language.toLowerCase() === 'c++' ? 'cpp' : q.language.toLowerCase() === 'python' ? 'py' : q.language.toLowerCase() === 'javascript' ? 'js' : 'txt'}</span>
              </div>
              <pre class="p-4 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed"><code>${escapeHtml(q.codeSnippet)}</code></pre>
            </div>
          ` : ''}

          <!-- Options Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${q.options.map((opt, optIdx) => {
              let optClass = "option-3d text-slate-300";
              let badgeClass = "badge-3d";
              if (hasAnswered) {
                if (optIdx === q.correctIndex) {
                  optClass = "option-3d option-3d-correct";
                  badgeClass = "badge-3d badge-3d-correct";
                } else if (optIdx === userChoice) {
                  optClass = "option-3d option-3d-wrong";
                  badgeClass = "badge-3d badge-3d-wrong";
                } else {
                  optClass = "option-3d opacity-35 pointer-events-none text-slate-500";
                  badgeClass = "badge-3d opacity-50";
                }
              }

              return `
                <div onclick="PlacementModule.answerProgramming('${q.id}', ${optIdx})" class="${optClass} p-3.5 rounded-xl flex items-center gap-3">
                  <div class="${badgeClass}">
                    ${String.fromCharCode(65 + optIdx)}
                  </div>
                  <span class="text-xs font-mono font-medium">${escapeHtml(opt)}</span>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Explanation & Dry Run Trace -->
          ${hasAnswered ? `
            <div class="p-4 rounded-xl bg-slate-950/80 border ${isCorrect ? 'border-emerald-500/30' : 'border-rose-500/30'} text-xs text-slate-300 space-y-1">
              <div class="flex items-center gap-2 mb-1">
                <span class="px-2 py-0.5 rounded text-[10px] font-bold font-mono ${isCorrect ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}">
                  ${isCorrect ? '✓ Correct Logic' : '✗ Solution Trace'}
                </span>
                <span class="font-bold text-white font-mono">Execution Dry Run & Explanation:</span>
              </div>
              <p class="leading-relaxed whitespace-pre-line">${q.explanation}</p>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  }

  function answerProgramming(questionId, optIndex) {
    programmingAnswers[questionId] = optIndex;
    renderProgrammingSection(currentProgrammingFilter);
  }

  // =========================================================================
  // 3. TECHNICAL INTERVIEW SIMULATOR
  // =========================================================================
  function filterTechnical(subject) {
    currentTechnicalFilter = subject;
    renderTechnicalSection(subject);
  }

  function renderTechnicalSection(subjectFilter = 'all') {
    const container = document.getElementById("placement-technical-container");
    if (!container) return;

    // Update filter buttons
    const btns = document.querySelectorAll("#technical-filter-buttons .tech-btn");
    btns.forEach(b => {
      if (b.getAttribute("data-sub") === subjectFilter) {
        b.className = "tech-btn chip-3d chip-3d-active !border-purple-500/60 !text-purple-300 px-3 py-1.5 rounded-lg font-bold text-xs";
      } else {
        b.className = "tech-btn chip-3d px-3 py-1.5 rounded-lg font-medium text-xs text-slate-300 hover:text-white";
      }
    });

    const allTech = window.APP_DATA.placement.technicalInterviewQuestions || [];
    const questions = subjectFilter === 'all' 
      ? allTech 
      : allTech.filter(q => q.subject.toLowerCase() === subjectFilter.toLowerCase());

    if (questions.length === 0) {
      container.innerHTML = `<div class="p-8 text-center text-slate-400 glass-card rounded-2xl">No technical questions found for this subject.</div>`;
      return;
    }

    container.innerHTML = questions.map((q, idx) => {
      const isRevealed = technicalRevealed[q.id];
      const checkedSet = technicalChecked[q.id] || [];

      return `
        <div class="card-3d-elevated rounded-2xl p-6 space-y-4">
          <div class="flex items-start justify-between flex-wrap gap-2">
            <div>
              <div class="flex items-center gap-2 mb-1.5 flex-wrap">
                <span class="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-purple-500/15 text-purple-300 border border-purple-500/30">
                  ${q.subject}
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono text-amber-300 bg-amber-500/10 border border-amber-500/20">
                  🔥 ${q.frequency}
                </span>
              </div>
              <h3 class="text-base md:text-lg font-bold text-white card-title-3d">${q.title}</h3>
            </div>

            <!-- Company Hiring Tags -->
            <div class="flex items-center gap-1.5 flex-wrap">
              ${q.companyTags.map(comp => `
                <span class="text-[10px] bg-slate-800/80 text-cyan-300 px-2.5 py-1 rounded-lg font-mono border border-slate-700">
                  ${comp}
                </span>
              `).join('')}
            </div>
          </div>

          <div class="p-4 bg-slate-900/60 rounded-xl border border-slate-800 text-xs md:text-sm text-slate-200 leading-relaxed font-medium">
            <span class="text-purple-400 font-bold block mb-1 font-mono">Interview Prompt:</span>
            ${q.question}
          </div>

          <!-- Recruiter Rubrics Self-Checklist -->
          <div class="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2">
            <div class="flex items-center justify-between text-xs text-slate-300">
              <span class="font-bold text-cyan-300 font-mono flex items-center gap-1.5">
                <span>🎯 Recruiter Rubric Checklist</span>
                <span class="text-[10px] text-slate-400 font-normal">(Tick points you covered in your verbal answer)</span>
              </span>
              <span class="text-xs font-mono text-emerald-400">
                ${checkedSet.length}/${q.keyPoints.length} Points Covered
              </span>
            </div>
            <div class="space-y-1.5 pt-1">
              ${q.keyPoints.map((pt, ptIdx) => {
                const isChecked = checkedSet.includes(ptIdx);
                return `
                  <label class="flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-900/80 cursor-pointer text-xs text-slate-300 transition-colors">
                    <input type="checkbox" onchange="PlacementModule.toggleTechnicalCheck('${q.id}', ${ptIdx})" ${isChecked ? 'checked' : ''} class="mt-0.5 w-3.5 h-3.5 text-cyan-500 rounded border-slate-700 bg-slate-800">
                    <span class="${isChecked ? 'text-emerald-300 font-medium' : 'text-slate-300'}">${pt}</span>
                  </label>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Reveal Model Answer Toggle -->
          <div>
            <button onclick="PlacementModule.toggleTechnicalAnswer('${q.id}')" class="px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-all flex items-center gap-2">
              <span>📖 ${isRevealed ? 'Hide Model Answer' : 'Reveal Model Answer & Architecture'}</span>
            </button>
          </div>

          <!-- Model Answer Drawer -->
          ${isRevealed ? `
            <div class="p-5 rounded-2xl bg-slate-950 border border-purple-500/30 text-xs text-slate-200 space-y-3 glow-purple">
              <div class="flex items-center justify-between border-b border-slate-800 pb-2">
                <span class="font-bold text-purple-300 font-mono text-xs uppercase tracking-wider">🌟 Ideal Recruiter Model Answer</span>
                <span class="text-[10px] text-emerald-400 font-mono">Tier-1 Interview Ready</span>
              </div>
              <p class="leading-relaxed whitespace-pre-line text-slate-300">${q.modelAnswer}</p>

              <!-- Follow-up Questions -->
              ${q.followUpQuestions && q.followUpQuestions.length > 0 ? `
                <div class="mt-3 pt-3 border-t border-slate-800 space-y-2">
                  <span class="font-bold text-amber-300 text-xs font-mono block">⚠️ Likely Recruiter Follow-up Questions:</span>
                  <ul class="space-y-1 pl-2">
                    ${q.followUpQuestions.map(f => `
                      <li class="text-xs text-slate-400 flex items-start gap-2">
                        <span class="text-amber-400 mt-0.5">↳</span>
                        <span>${f}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
              ` : ''}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  }

  function toggleTechnicalAnswer(questionId) {
    technicalRevealed[questionId] = !technicalRevealed[questionId];
    renderTechnicalSection(currentTechnicalFilter);
  }

  function toggleTechnicalCheck(questionId, pointIdx) {
    if (!technicalChecked[questionId]) technicalChecked[questionId] = [];
    const idx = technicalChecked[questionId].indexOf(pointIdx);
    if (idx > -1) {
      technicalChecked[questionId].splice(idx, 1);
    } else {
      technicalChecked[questionId].push(pointIdx);
    }
    renderTechnicalSection(currentTechnicalFilter);
  }

  // =========================================================================
  // 4. HR & BEHAVIORAL INTERVIEW SIMULATOR (STAR METHOD)
  // =========================================================================
  function selectHrQuestion(id) {
    currentHrQuestionId = id;
    renderHrSection(id);
  }

  function renderHrSection(selectedId = null) {
    const container = document.getElementById("placement-hr-container");
    if (!container) return;

    if (selectedId) currentHrQuestionId = selectedId;
    const allHr = window.APP_DATA.placement.hrInterviewQuestions || [];
    const q = allHr.find(item => item.id === currentHrQuestionId) || allHr[0];
    if (!q) return;

    // Load any saved draft from localStorage
    const savedDraft = JSON.parse(localStorage.getItem(`lpu_star_${q.id}`) || '{}');

    container.innerHTML = `
      <div class="space-y-6">
        <!-- Question Tabs Selector -->
        <div class="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          ${allHr.map(item => `
            <button onclick="PlacementModule.selectHrQuestion('${item.id}')" class="tab-3d ${item.id === q.id ? 'tab-3d-active !border-amber-500/60 !text-amber-300' : 'text-slate-400 hover:text-white'} px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap">
              ${item.title}
            </button>
          `).join('')}
        </div>

        <!-- Question Overview Card -->
        <div class="card-3d-elevated rounded-2xl p-6 space-y-4">
          <div class="flex items-start justify-between flex-wrap gap-2">
            <div>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 mb-2 inline-block">
                ${q.category}
              </span>
              <h3 class="text-xl font-bold text-white card-title-3d">${q.title}</h3>
            </div>
            <span class="px-3 py-1 rounded-xl text-xs font-mono bg-slate-900 border border-slate-800 text-slate-300">
              Target Time: 90 - 120 secs
            </span>
          </div>

          <div class="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-200 text-sm font-medium">
            <span class="text-amber-400 font-bold block mb-1 font-mono">Question:</span>
            "${q.question}"
          </div>

          <!-- Recruiter Intent -->
          <div class="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 text-xs text-cyan-200 space-y-1">
            <strong class="text-cyan-300 font-mono block">🎯 What the Recruiter is Really Evaluating:</strong>
            <p class="leading-relaxed">${q.recruiterIntent}</p>
          </div>

          <!-- Do's and Don'ts -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-xs text-emerald-200 space-y-2">
              <span class="font-bold font-mono text-emerald-300 uppercase tracking-wider block">✓ Do's:</span>
              <ul class="space-y-1.5">
                ${q.dosAndDonts.dos.map(d => `<li class="flex items-start gap-1.5"><span class="text-emerald-400">●</span><span>${d}</span></li>`).join('')}
              </ul>
            </div>
            <div class="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 text-xs text-rose-200 space-y-2">
              <span class="font-bold font-mono text-rose-300 uppercase tracking-wider block">✗ Don'ts:</span>
              <ul class="space-y-1.5">
                ${q.dosAndDonts.donts.map(d => `<li class="flex items-start gap-1.5"><span class="text-rose-400">●</span><span>${d}</span></li>`).join('')}
              </ul>
            </div>
          </div>

          <!-- STAR Framework Formula Breakdown -->
          <div class="space-y-2 pt-2">
            <h4 class="text-xs font-bold text-white uppercase tracking-wider font-mono subheading-3d heading-3d-orange">STAR Framework Blueprint for this Question:</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div class="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                <strong class="text-cyan-400 block mb-1 font-mono">S - Situation (15%):</strong>
                <p class="text-slate-300">${q.starFramework.situation}</p>
              </div>
              <div class="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                <strong class="text-amber-400 block mb-1 font-mono">T - Task (15%):</strong>
                <p class="text-slate-300">${q.starFramework.task}</p>
              </div>
              <div class="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                <strong class="text-purple-400 block mb-1 font-mono">A - Action (50%):</strong>
                <p class="text-slate-300">${q.starFramework.action}</p>
              </div>
              <div class="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                <strong class="text-emerald-400 block mb-1 font-mono">R - Result (20%):</strong>
                <p class="text-slate-300">${q.starFramework.result}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Interactive STAR Response Builder & Real-time AI Evaluator -->
        <div class="glass-card rounded-2xl p-6 md:p-8 border border-slate-800/80 shadow-2xl space-y-6">
          <div class="border-b border-slate-800 pb-4">
            <span class="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">AI Response Evaluation Engine</span>
            <h3 class="text-lg md:text-xl font-bold text-white mt-0.5 card-title-3d">Practice Your STAR Answer & Receive Instant Scoring</h3>
            <p class="text-xs text-slate-400 mt-1">Draft your response section by section. Our analyzer inspects your power verbs, metrics, and structural balance.</p>
          </div>

          <!-- STAR Input Sections -->
          <div class="space-y-4">
            <div>
              <div class="flex items-center justify-between mb-1.5">
                <label class="text-xs font-bold text-cyan-300 font-mono">1. Situation (Context & Setup):</label>
                <span class="text-[10px] text-slate-500 font-mono">Target: 30-50 words</span>
              </div>
              <textarea id="star-input-s" rows="2" placeholder="e.g. During my summer internship, our payment gateway service experienced a 30% surge in latency during flash sales..." class="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/20 transition-all">${savedDraft.s || ''}</textarea>
            </div>

            <div>
              <div class="flex items-center justify-between mb-1.5">
                <label class="text-xs font-bold text-amber-300 font-mono">2. Task (Your Direct Challenge):</label>
                <span class="text-[10px] text-slate-500 font-mono">Target: 20-40 words</span>
              </div>
              <textarea id="star-input-t" rows="2" placeholder="e.g. I was tasked with identifying the database deadlock bottleneck and reducing transaction response time to under 150ms..." class="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/20 transition-all">${savedDraft.t || ''}</textarea>
            </div>

            <div>
              <div class="flex items-center justify-between mb-1.5">
                <label class="text-xs font-bold text-purple-300 font-mono">3. Action (Concrete Steps & Engineering Actions):</label>
                <span class="text-[10px] text-slate-500 font-mono">Target: 60-120 words (Most critical!)</span>
              </div>
              <textarea id="star-input-a" rows="4" placeholder="e.g. I profiled slow SQL queries with EXPLAIN ANALYZE, discovered missing composite indexes, implemented a Redis cache layer for read queries, and refactored connection pooling..." class="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400/20 transition-all">${savedDraft.a || ''}</textarea>
            </div>

            <div>
              <div class="flex items-center justify-between mb-1.5">
                <label class="text-xs font-bold text-emerald-300 font-mono">4. Result (Quantifiable Numbers & Key Learnings):</label>
                <span class="text-[10px] text-slate-500 font-mono">Target: 30-60 words (Must have metrics!)</span>
              </div>
              <textarea id="star-input-r" rows="2" placeholder="e.g. Decreased p99 latency by 58% from 320ms down to 135ms, handled 15,000 concurrent requests with zero failures, and won 2nd place in the company hackathon..." class="w-full px-4 py-2.5 bg-slate-900/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/20 transition-all">${savedDraft.r || ''}</textarea>
            </div>
          </div>

          <div class="flex items-center gap-3 flex-wrap pt-2">
            <button onclick="PlacementModule.evaluateStarResponse('${q.id}')" class="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-bold rounded-xl text-xs shadow-lg shadow-amber-500/25 transition-all flex items-center gap-2">
              <span>⚡ Evaluate & Score My Response</span>
            </button>
            <button onclick="PlacementModule.toggleHrModelAnswer('${q.id}')" class="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold border border-slate-700 transition-all">
              <span>📖 Compare with Model Answer</span>
            </button>
          </div>

          <!-- Evaluation Results Box -->
          <div id="star-eval-results" class="hidden"></div>

          <!-- Expandable Sample Answer Box -->
          <div id="hr-model-answer-box" class="hidden p-5 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-2">
            <div class="flex items-center justify-between border-b border-slate-800 pb-2">
              <span class="font-bold text-amber-300 font-mono text-xs uppercase tracking-wider">🌟 Benchmark Recruiter Response</span>
              <span class="text-[10px] text-emerald-400 font-mono">100% Score Benchmark</span>
            </div>
            <p class="leading-relaxed whitespace-pre-line text-slate-200">${q.sampleAnswer}</p>
          </div>
        </div>
      </div>
    `;
  }

  function evaluateStarResponse(questionId) {
    const s = document.getElementById("star-input-s")?.value.trim() || "";
    const t = document.getElementById("star-input-t")?.value.trim() || "";
    const a = document.getElementById("star-input-a")?.value.trim() || "";
    const r = document.getElementById("star-input-r")?.value.trim() || "";

    // Save to localStorage
    localStorage.setItem(`lpu_star_${questionId}`, JSON.stringify({ s, t, a, r }));

    const wordCount = (str) => str ? str.split(/\s+/).filter(Boolean).length : 0;
    const sCount = wordCount(s);
    const tCount = wordCount(t);
    const aCount = wordCount(a);
    const rCount = wordCount(r);
    const totalWords = sCount + tCount + aCount + rCount;

    const fullText = `${s} ${t} ${a} ${r}`.toLowerCase();

    // Scan for action power verbs
    const powerVerbs = [
      "spearheaded", "engineered", "optimized", "refactored", "architected",
      "implemented", "designed", "resolved", "automated", "reduced",
      "increased", "improved", "achieved", "developed", "collaborated",
      "led", "built", "solved", "executed", "analyzed", "profiled",
      "migrated", "deployed", "scaled", "debugged", "formulated"
    ];
    const detectedVerbs = powerVerbs.filter(v => fullText.includes(v));

    // Scan for quantifiable metrics
    const metricRegex = /\b(\d+%|\d+\s*(ms|seconds|minutes|hours|days|weeks|users|requests|queries|x|lpa|k|lakhs|crores|teams))\b|\b\d{2,}\b/gi;
    const detectedMetrics = fullText.match(metricRegex) || [];

    // Calculate Scores:
    let structureScore = 0;
    if (sCount >= 15) structureScore += 10;
    if (tCount >= 10) structureScore += 10;
    if (aCount >= 25) structureScore += 10;
    if (rCount >= 15) structureScore += 10;

    const verbScore = Math.min(30, detectedVerbs.length * 10);
    const metricScore = Math.min(30, detectedMetrics.length * 10);
    const totalScore = structureScore + verbScore + metricScore;

    const resultsEl = document.getElementById("star-eval-results");
    if (!resultsEl) return;
    resultsEl.classList.remove("hidden");

    let gradeTitle = "";
    if (totalScore >= 80) {
      gradeTitle = "🌟 Exceptional Response - Placement Ready!";
    } else if (totalScore >= 55) {
      gradeTitle = "👍 Good Structure - Refine Metrics & Verbs";
    } else {
      gradeTitle = "📝 Draft Incomplete - Follow All 4 STAR Steps";
    }

    resultsEl.innerHTML = `
      <div class="p-6 rounded-2xl bg-slate-950 border border-slate-800 shadow-xl space-y-4">
        <div class="flex items-center justify-between flex-wrap gap-3 border-b border-slate-800 pb-3">
          <div>
            <span class="text-xs font-mono font-bold text-slate-400 block">STAR Evaluation Analysis</span>
            <h4 class="text-base font-bold text-white card-title-3d">${gradeTitle}</h4>
          </div>
          <div class="text-right">
            <span class="text-2xl font-black text-amber-400 font-mono">${totalScore}/100</span>
            <span class="text-[10px] text-slate-400 block font-mono">STAR Score</span>
          </div>
        </div>

        <!-- 3 Breakdown Bars -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div class="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
            <div class="flex justify-between text-xs mb-1">
              <span class="text-slate-400">Structure & Length:</span>
              <span class="font-bold text-cyan-300 font-mono">${structureScore}/40</span>
            </div>
            <div class="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div class="h-1.5 rounded-full bg-cyan-400" style="width: ${(structureScore/40)*100}%"></div>
            </div>
            <span class="text-[10px] text-slate-500 block mt-1">Total words: ${totalWords}</span>
          </div>

          <div class="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
            <div class="flex justify-between text-xs mb-1">
              <span class="text-slate-400">Power Action Verbs:</span>
              <span class="font-bold text-purple-300 font-mono">${verbScore}/30</span>
            </div>
            <div class="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div class="h-1.5 rounded-full bg-purple-400" style="width: ${(verbScore/30)*100}%"></div>
            </div>
            <span class="text-[10px] text-slate-500 block mt-1">${detectedVerbs.length} verbs detected</span>
          </div>

          <div class="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
            <div class="flex justify-between text-xs mb-1">
              <span class="text-slate-400">Quantifiable Metrics:</span>
              <span class="font-bold text-emerald-300 font-mono">${metricScore}/30</span>
            </div>
            <div class="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div class="h-1.5 rounded-full bg-emerald-400" style="width: ${(metricScore/30)*100}%"></div>
            </div>
            <span class="text-[10px] text-slate-500 block mt-1">${detectedMetrics.length} metrics detected</span>
          </div>
        </div>

        <!-- Detected Power Verbs Pills -->
        ${detectedVerbs.length > 0 ? `
          <div class="text-xs">
            <span class="text-slate-400 block mb-1">Detected Action Verbs:</span>
            <div class="flex flex-wrap gap-1.5">
              ${detectedVerbs.map(v => `<span class="px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30 font-mono text-[10px] font-semibold">${v}</span>`).join('')}
            </div>
          </div>
        ` : `
          <div class="text-xs text-amber-400 bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20">
            ⚠️ Tip: Use strong action verbs like "engineered", "optimized", "architected", "resolved" in your Action section.
          </div>
        `}

        <!-- Detected Metrics Pills -->
        ${detectedMetrics.length > 0 ? `
          <div class="text-xs">
            <span class="text-slate-400 block mb-1">Detected Numbers & Metrics:</span>
            <div class="flex flex-wrap gap-1.5">
              ${detectedMetrics.map(m => `<span class="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono text-[10px] font-semibold">${m}</span>`).join('')}
            </div>
          </div>
        ` : `
          <div class="text-xs text-rose-400 bg-rose-500/10 p-2.5 rounded-xl border border-rose-500/20">
            ⚠️ Missing Quantifiable Metrics: Top recruiters want exact numbers in your Result (e.g., "reduced latency by 40%", "served 5,000 users").
          </div>
        `}
      </div>
    `;

    App.notify(`STAR Response evaluated! You scored ${totalScore}/100`, totalScore >= 70 ? "success" : "info");
  }

  function toggleHrModelAnswer(questionId) {
    const box = document.getElementById("hr-model-answer-box");
    if (!box) return;
    box.classList.toggle("hidden");
  }

  function escapeHtml(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  return {
    init,
    startLiveQuiz,
    selectOption,
    nextQuestion,
    prevQuestion,
    submitQuiz,
    setupQuiz,
    startCompanyMock,
    calculateAtsScore,
    renderPastAttempts,
    switchPlacementTab,
    filterAptitude,
    renderAptitudeSection,
    answerAptitude,
    toggleAptitudeAccordion,
    filterProgramming,
    renderProgrammingSection,
    answerProgramming,
    filterTechnical,
    renderTechnicalSection,
    toggleTechnicalAnswer,
    toggleTechnicalCheck,
    selectHrQuestion,
    renderHrSection,
    evaluateStarResponse,
    toggleHrModelAnswer,
    openCompanyQuestionsModal,
    closeCompanyQuestionsModal,
    filterCompanyRound,
    toggleCompanySolution,
    renderCompanyModalQuestions,
    copyCodeSnippet
  };
})();
