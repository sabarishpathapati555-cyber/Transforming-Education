/**
 * LPU Campus AI Copilot & Academic Mentor Engine
 * Provides dual-interface conversational AI (floating drawer + full-page hub),
 * Markdown formatting, code copy buttons, streaming typewriter effect, speech synthesis,
 * and offline-resilient local knowledge fallback.
 */

window.AiCopilotModule = (function() {
  let sessionId = localStorage.getItem("lpu_ai_session_id");
  if (!sessionId) {
    sessionId = "lpu_sess_" + Math.random().toString(36).substring(2, 10);
    localStorage.setItem("lpu_ai_session_id", sessionId);
  }

  let currentPersona = "placement";
  let messages = [];
  let isTyping = false;
  let isWidgetOpen = false;
  let synthUtterance = null;

  const PERSONAS = {
    placement: {
      name: "Placement & DSA Coach",
      icon: "🎯",
      tagline: "DSA algorithms, company onsite questions, STAR method & ATS resumes",
      accent: "cyan"
    },
    library: {
      name: "Library & Academic Tutor",
      icon: "📚",
      tagline: "Summarize 11 textbooks, explain computer science theory, translate concepts",
      accent: "emerald"
    },
    code: {
      name: "Code & Architecture Studio",
      icon: "💻",
      tagline: "Write, optimize, and benchmark production code in C++, Python, Java & JS",
      accent: "blue"
    },
    startup: {
      name: "Startup & Pitch Mentor",
      icon: "🚀",
      tagline: "TAM formulas, investor pitch deck formulation, venture models & grants",
      accent: "amber"
    },
    campus: {
      name: "LPU Campus Concierge",
      icon: "🎓",
      tagline: "Campus facilities, Block 34/14, placement statistics (₹64 LPA) & guides",
      accent: "orange"
    }
  };

  const DEFAULT_WELCOME = {
    role: "assistant",
    message: "👋 **Hello Scholar! I am your LPU AI Copilot & Academic Mentor.**\n\nI am connected to the LPU knowledge vault, equipped to assist you with:\n- 🎯 **Placement Prep**: Code solutions, time/space complexities for Google, Amazon, Microsoft, TCS, Infosys, Goldman Sachs, Adobe.\n- 📚 **Digital Library**: Deep-dive summaries from our 11 campus textbooks with 10-language translations.\n- 🚀 **Startups**: Pitch deck generation, market sizing (TAM), and campus grant advice.\n\n*Choose a persona above or ask any question below to get started!*",
    persona: "placement",
    timestamp: new Date().toISOString()
  };

  async function init() {
    setupInputs();
    await loadHistory();
    renderPersonaPills();
    renderAllChatViews();
  }

  function setupInputs() {
    // Floating Drawer Input
    const floatInput = document.getElementById("ai-widget-input");
    if (floatInput) {
      floatInput.addEventListener("keydown", function(e) {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          sendMessage('widget');
        }
      });
    }

    // Hub Input
    const hubInput = document.getElementById("ai-hub-input");
    if (hubInput) {
      hubInput.addEventListener("keydown", function(e) {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          sendMessage('hub');
        }
      });
    }
  }

  async function loadHistory() {
    try {
      const res = await fetch(`/api/ai/history?session_id=${sessionId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.messages && data.messages.length > 0) {
          messages = data.messages;
          return;
        }
      }
    } catch (e) {
      console.warn("[LPU AI] Could not reach backend history endpoint. Using local state.");
    }

    // Fallback: check localStorage
    const saved = localStorage.getItem("lpu_ai_chat_" + sessionId);
    if (saved) {
      try {
        messages = JSON.parse(saved);
        return;
      } catch(e) {}
    }

    // Default seed
    messages = [DEFAULT_WELCOME];
  }

  function saveLocalHistory() {
    try {
      localStorage.setItem("lpu_ai_chat_" + sessionId, JSON.stringify(messages));
    } catch(e) {}
  }

  function setPersona(pKey) {
    if (!PERSONAS[pKey]) return;
    currentPersona = pKey;
    renderPersonaPills();

    const info = PERSONAS[pKey];
    App.notify(`Switched to ${info.name}`, "info");

    // Update headers in UI
    const floatTag = document.getElementById("ai-widget-persona-tag");
    if (floatTag) floatTag.textContent = `${info.icon} ${info.name}`;

    const hubTag = document.getElementById("ai-hub-active-persona-title");
    if (hubTag) hubTag.textContent = `${info.icon} ${info.name}`;
    const hubDesc = document.getElementById("ai-hub-active-persona-desc");
    if (hubDesc) hubDesc.textContent = info.tagline;
  }

  function renderPersonaPills() {
    const keys = Object.keys(PERSONAS);

    // Floating Widget Persona Row
    const widgetPills = document.getElementById("ai-widget-persona-selector");
    if (widgetPills) {
      widgetPills.innerHTML = keys.map(k => {
        const isSel = k === currentPersona;
        return `
          <button onclick="AiCopilotModule.setPersona('${k}')" class="chip-3d px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all whitespace-nowrap flex items-center gap-1 ${
            isSel 
              ? 'chip-3d-active !border-orange-500/60 !text-orange-300' 
              : 'text-slate-400 hover:text-white'
          }">
            <span>${PERSONAS[k].icon}</span>
            <span>${PERSONAS[k].name.split(' ')[0]}</span>
          </button>
        `;
      }).join('');
    }

    // Hub View Persona Cards
    const hubCards = document.getElementById("ai-hub-persona-cards");
    if (hubCards) {
      hubCards.innerHTML = keys.map(k => {
        const p = PERSONAS[k];
        const isSel = k === currentPersona;
        return `
          <div onclick="AiCopilotModule.setPersona('${k}')" class="kpi-3d kpi-3d-purple rounded-2xl p-4 cursor-pointer transition-all ${
            isSel 
              ? '!border-purple-400 !bg-purple-950/40 glow-purple shadow-[0_15px_30px_rgba(168,85,247,0.3)]' 
              : ''
          }">
            <div class="flex items-center gap-3">
              <span class="text-2xl p-2 rounded-xl bg-slate-800/80 border border-slate-700">${p.icon}</span>
              <div>
                <h4 class="text-xs font-bold text-white flex items-center gap-1.5 card-title-3d">
                  ${p.name}
                  ${isSel ? '<span class="w-2 h-2 rounded-full bg-orange-400 animate-ping"></span>' : ''}
                </h4>
                <p class="text-[11px] text-slate-400 line-clamp-2 leading-relaxed mt-0.5">${p.tagline}</p>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  async function sendMessage(source = 'widget') {
    if (isTyping) return;

    const inputEl = document.getElementById(source === 'widget' ? "ai-widget-input" : "ai-hub-input");
    if (!inputEl) return;

    const userText = inputEl.value.trim();
    if (!userText) return;

    inputEl.value = "";

    // Append User Message
    const userMsg = {
      role: "user",
      message: userText,
      persona: currentPersona,
      timestamp: new Date().toISOString()
    };
    messages.push(userMsg);
    saveLocalHistory();
    renderAllChatViews();

    isTyping = true;
    showTypingIndicators(true);

    try {
      // Call Backend API
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          session_id: sessionId,
          message: userText,
          persona: currentPersona
        })
      });

      if (!res.ok) throw new Error("HTTP error " + res.status);

      const data = await res.json();
      const aiReply = data.reply;

      isTyping = false;
      showTypingIndicators(false);

      // Create assistant message placeholder
      const aiMsg = {
        role: "assistant",
        message: "",
        persona: currentPersona,
        timestamp: new Date().toISOString()
      };
      messages.push(aiMsg);
      saveLocalHistory();

      // Streaming Typewriter animation
      await streamTypewriter(aiReply, messages.length - 1);

    } catch (err) {
      console.warn("[LPU AI] Backend unreachable, utilizing client-side intelligent fallback engine.", err);
      const fallbackReply = generateClientSideResponse(userText, currentPersona);

      isTyping = false;
      showTypingIndicators(false);

      const aiMsg = {
        role: "assistant",
        message: "",
        persona: currentPersona,
        timestamp: new Date().toISOString()
      };
      messages.push(aiMsg);
      saveLocalHistory();

      await streamTypewriter(fallbackReply, messages.length - 1);
    }
  }

  function sendQuickPrompt(promptText, persona) {
    if (persona && PERSONAS[persona]) {
      setPersona(persona);
    }

    // If widget closed, open it
    if (!isWidgetOpen) {
      toggleWidget();
    }

    const inputEl = document.getElementById("ai-widget-input");
    if (inputEl) {
      inputEl.value = promptText;
      sendMessage('widget');
    }
  }

  function streamTypewriter(fullText, msgIndex) {
    return new Promise(resolve => {
      let currentIdx = 0;
      const step = Math.max(1, Math.floor(fullText.length / 80)); // Smooth 80-frame delivery
      const interval = 12; // ms

      const timer = setInterval(() => {
        currentIdx = Math.min(fullText.length, currentIdx + step);
        messages[msgIndex].message = fullText.slice(0, currentIdx);
        renderAllChatViews(true); // Don't re-render entire DOM, just update text

        if (currentIdx >= fullText.length) {
          clearInterval(timer);
          saveLocalHistory();
          renderAllChatViews();
          resolve();
        }
      }, interval);
    });
  }

  function showTypingIndicators(show) {
    const floatTyping = document.getElementById("ai-widget-typing");
    if (floatTyping) {
      if (show) floatTyping.classList.remove("hidden");
      else floatTyping.classList.add("hidden");
    }

    const hubTyping = document.getElementById("ai-hub-typing");
    if (hubTyping) {
      if (show) hubTyping.classList.remove("hidden");
      else hubTyping.classList.add("hidden");
    }

    scrollChatsToBottom();
  }

  function renderAllChatViews(isStreaming = false) {
    renderChatView("ai-widget-messages", isStreaming);
    renderChatView("ai-hub-messages", isStreaming);
    if (!isStreaming) scrollChatsToBottom();
  }

  function renderChatView(containerId, isStreaming = false) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = messages.map((m, idx) => {
      const isUser = m.role === "user";
      const timeStr = m.timestamp ? new Date(m.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '';

      if (isUser) {
        return `
          <div class="flex justify-end gap-2.5 items-end animate-fade-in">
            <div class="max-w-[85%] chat-bubble-3d-user p-3.5 rounded-2xl rounded-br-sm text-xs md:text-sm font-medium">
              <p class="leading-relaxed whitespace-pre-wrap">${escapeHtml(m.message)}</p>
              <div class="text-[10px] text-slate-900/70 font-mono text-right mt-1 font-semibold">${timeStr}</div>
            </div>
            <div class="w-7 h-7 rounded-full bg-slate-800 border border-slate-700 text-white font-bold text-[10px] flex items-center justify-center shrink-0 mb-1">
              SS
            </div>
          </div>
        `;
      } else {
        return `
          <div class="flex justify-start gap-2.5 items-start animate-fade-in">
            <div class="w-8 h-8 rounded-xl bg-slate-900 border border-orange-500/40 p-1 flex items-center justify-center shrink-0 glow-orange mt-1">
              <span class="text-base">🤖</span>
            </div>
            <div class="max-w-[90%] md:max-w-[85%] chat-bubble-3d-ai p-4 rounded-2xl rounded-tl-sm text-xs md:text-sm text-slate-200 space-y-2">
              <div class="flex items-center justify-between border-b border-slate-800/80 pb-2 mb-2">
                <div class="flex items-center gap-1.5">
                  <span class="font-bold text-orange-400 font-mono text-xs">LPU AI Copilot</span>
                  <span class="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-mono">
                    ${PERSONAS[m.persona || 'placement'] ? PERSONAS[m.persona || 'placement'].icon + ' ' + PERSONAS[m.persona || 'placement'].name.split(' ')[0] : '🎯 Placement'}
                  </span>
                </div>
                <div class="flex items-center gap-2">
                  <button onclick="AiCopilotModule.toggleSpeech(${idx})" title="Listen to answer" class="text-slate-400 hover:text-orange-400 transition-colors text-xs">
                    🔊
                  </button>
                  <span class="text-[10px] text-slate-500 font-mono">${timeStr}</span>
                </div>
              </div>
              <div class="leading-relaxed prose-dark space-y-2.5">
                ${formatMarkdown(m.message)}
              </div>
            </div>
          </div>
        `;
      }
    }).join('');

    if (isStreaming) {
      scrollChatsToBottom();
    }
  }

  function scrollChatsToBottom() {
    const floatBox = document.getElementById("ai-widget-messages");
    if (floatBox) floatBox.scrollTop = floatBox.scrollHeight;

    const hubBox = document.getElementById("ai-hub-messages");
    if (hubBox) hubBox.scrollTop = hubBox.scrollHeight;
  }

  function toggleWidget() {
    const drawer = document.getElementById("lpu-ai-drawer");
    const launcherBtn = document.getElementById("lpu-ai-launcher-btn");
    if (!drawer) return;

    isWidgetOpen = !isWidgetOpen;

    if (isWidgetOpen) {
      drawer.classList.remove("hidden");
      drawer.classList.add("animate-fade-in");
      if (launcherBtn) launcherBtn.classList.add("ring-4", "ring-orange-500/50");
      setTimeout(() => {
        const inp = document.getElementById("ai-widget-input");
        if (inp) inp.focus();
        scrollChatsToBottom();
      }, 50);
    } else {
      drawer.classList.add("hidden");
      if (launcherBtn) launcherBtn.classList.remove("ring-4", "ring-orange-500/50");
    }
  }

  async function clearChat() {
    if (!confirm("Are you sure you want to clear your LPU AI conversation history?")) return;

    try {
      await fetch("/api/ai/clear", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: sessionId })
      });
    } catch(e) {}

    localStorage.removeItem("lpu_ai_chat_" + sessionId);
    messages = [DEFAULT_WELCOME];
    renderAllChatViews();
    App.notify("AI conversation history cleared!", "info");
  }

  function toggleSpeech(msgIndex) {
    if (!('speechSynthesis' in window)) {
      App.notify("Audio speech synthesis is not supported on this browser", "error");
      return;
    }

    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      App.notify("Audio stopped", "info");
      return;
    }

    const msg = messages[msgIndex];
    if (!msg) return;

    // Clean markdown before speaking
    const cleanText = msg.message
      .replace(/[#*`$>_-]/g, ' ')
      .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1')
      .replace(/```[^`]+```/g, ' Code snippet provided below. ')
      .trim();

    synthUtterance = new SpeechSynthesisUtterance(cleanText);
    synthUtterance.rate = 1.0;
    synthUtterance.pitch = 1.0;

    synthUtterance.onstart = () => App.notify("Reading AI answer aloud...", "info");
    synthUtterance.onend = () => {};

    window.speechSynthesis.speak(synthUtterance);
  }

  function copyCode(codeId) {
    const el = document.getElementById(codeId);
    if (!el) return;
    navigator.clipboard.writeText(el.innerText).then(() => {
      App.notify("Code snippet copied to clipboard!", "success");
    }).catch(() => {
      App.notify("Failed to copy code", "error");
    });
  }

  // =========================================================================
  // MARKDOWN & SYNTAX FORMATTING
  // =========================================================================
  let codeBlockCounter = 0;

  function formatMarkdown(text) {
    if (!text) return "";
    let html = escapeHtml(text);

    // 1. Code blocks with copy button
    html = html.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (match, lang, code) => {
      codeBlockCounter++;
      const id = "ai-code-block-" + codeBlockCounter;
      return `
        <div class="my-3 code-terminal-3d font-mono text-xs shadow-xl">
          <div class="flex items-center justify-between px-3.5 py-1.5 bg-slate-900/90 border-b border-slate-800/80 text-[11px] text-slate-400">
            <div class="flex items-center gap-2">
              <div class="flex items-center gap-1.5">
                <span class="terminal-dot terminal-dot-red"></span>
                <span class="terminal-dot terminal-dot-yellow"></span>
                <span class="terminal-dot terminal-dot-green"></span>
              </div>
              <span class="font-bold text-cyan-400 font-mono text-[11px] ml-1">${lang || 'terminal'}</span>
            </div>
            <button onclick="AiCopilotModule.copyCode('${id}')" class="text-slate-400 hover:text-white flex items-center gap-1 transition-colors">
              <span>📋 Copy</span>
            </button>
          </div>
          <pre class="p-3.5 text-cyan-300 overflow-x-auto leading-relaxed"><code id="${id}">${code}</code></pre>
        </div>
      `;
    });

    // 2. Inline code
    html = html.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 font-mono text-[11px] border border-slate-700">$1</code>');

    // 3. Headers
    html = html.replace(/^### (.*$)/gim, '<h5 class="text-xs font-bold text-cyan-300 uppercase tracking-wider font-mono mt-3 mb-1 subheading-3d heading-3d-cyan">$1</h5>');
    html = html.replace(/^## (.*$)/gim, '<h4 class="text-sm font-bold text-white mt-3 mb-1.5 card-title-3d">$1</h4>');
    html = html.replace(/^# (.*$)/gim, '<h3 class="text-base font-black text-white mt-4 mb-2 card-title-3d">$1</h3>');

    // 4. Bold & Italic
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong class="text-white font-bold">$1</strong>');
    html = html.replace(/\*([^*]+)\*/g, '<em class="text-slate-300 italic">$1</em>');

    // 5. Blockquotes
    html = html.replace(/^> (.*$)/gim, '<div class="p-3 my-2 rounded-xl bg-orange-500/10 border-l-4 border-orange-500 text-slate-200 text-xs italic">$1</div>');

    // 6. Bullet lists
    html = html.replace(/^\s*[-•]\s+(.*$)/gim, '<div class="flex items-start gap-2 text-slate-300 text-xs my-1"><span class="text-orange-400 mt-1">•</span><span>$1</span></div>');

    // 7. Math formulas ($...$)
    html = html.replace(/\$([^\$]+)\$/g, '<span class="font-mono text-emerald-300 bg-emerald-950/30 px-1 py-0.5 rounded text-[11px] font-semibold">$1</span>');

    // 8. Line breaks
    html = html.replace(/\n\n/g, '<div class="h-2"></div>');

    return html;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // =========================================================================
  // CLIENT-SIDE OFFLINE RESILIENT KNOWLEDGE ENGINE
  // =========================================================================
  function generateClientSideResponse(query, persona) {
    const q = query.toLowerCase();

    if (q.includes("google") || q.includes("kahn") || q.includes("topological")) {
      return (
        "🎯 **Google Interview Breakdown: Course Schedule II (Topological Sort / DAG)**\n\n" +
        "Google heavily tests Kahn's BFS algorithm for topological sorting because it models compiler build dependencies.\n\n" +
        "```cpp\n" +
        "vector<int> findOrder(int numCourses, vector<vector<int>>& prerequisites) {\n" +
        "    vector<vector<int>> adj(numCourses);\n" +
        "    vector<int> inDegree(numCourses, 0);\n" +
        "    for (const auto& p : prerequisites) {\n" +
        "        adj[p[1]].push_back(p[0]);\n" +
        "        inDegree[p[0]]++;\n" +
        "    }\n" +
        "    queue<int> q;\n" +
        "    for (int i = 0; i < numCourses; ++i) if (inDegree[i] == 0) q.push(i);\n" +
        "    vector<int> order;\n" +
        "    while (!q.empty()) {\n" +
        "        int u = q.front(); q.pop();\n" +
        "        order.push_back(u);\n" +
        "        for (int v : adj[u]) if (--inDegree[v] == 0) q.push(v);\n" +
        "    }\n" +
        "    return (order.size() == numCourses) ? order : vector<int>();\n" +
        "}\n" +
        "```\n\n" +
        "- ⏱️ **Time Complexity**: $O(V + E)$ where $V = \\text{courses}$ and $E = \\text{prerequisites}$.\n" +
        "- 💾 **Space Complexity**: $O(V + E)$ for adjacency tracking."
      );
    }

    if (q.includes("amazon") || q.includes("lru")) {
      return (
        "📦 **Amazon SDE Core Problem: LRU Cache in O(1)**\n\n" +
        "Combines a Hash Map (`unordered_map<int, Node*>`) for $O(1)$ lookup with a Doubly Linked List for $O(1)$ eviction.\n\n" +
        "```cpp\n" +
        "class LRUCache {\n" +
        "    struct Node { int key, value; Node *prev, *next; };\n" +
        "    int capacity;\n" +
        "    unordered_map<int, Node*> map;\n" +
        "    Node *head, *tail;\n" +
        "};\n" +
        "```\n\n" +
        "- ⏱️ **Time**: $O(1)$ for `get()` and `put()`.\n" +
        "- 💾 **Space**: $O(\\text{capacity})$."
      );
    }

    if (q.includes("tam") || q.includes("startup") || q.includes("pitch")) {
      return (
        "🚀 **Startup Incubator: Calculating Bottom-Up TAM**\n\n" +
        "$$\\text{TAM} = (\\text{Total Potential Customers in Segment}) \\times (\\text{Annual Contract Value})$$\n\n" +
        "For a campus EV mobility solution in India: 450 universities $\\times$ 15,000 students $\\times$ ₹2,400/yr = **₹1,620 Crore TAM**.\n\n" +
        "💡 *Use our interactive Pitch Deck Generator in the Startup tab to save your venture to the database!*"
      );
    }

    return (
      `🤖 **LPU AI Copilot Insights on "${query.substring(0, 45)}"**\n\n` +
      "Here is how our campus ecosystem can accelerate this:\n" +
      "- **Placement Prep**: Practice authentic MCQs, DSA problems, and STAR behavioral answers.\n" +
      "- **Digital Library**: Explore 11 textbooks with instant translations across 10 languages.\n" +
      "- **Peer Pods**: Join study cohorts for LeetCode daily sprints and AI engineering.\n\n" +
      "💬 *Ask me about Google, Amazon, Microsoft, B+ Trees, or Startup grants!*"
    );
  }

  return {
    init,
    sendMessage,
    sendQuickPrompt,
    setPersona,
    toggleWidget,
    clearChat,
    toggleSpeech,
    copyCode
  };
})();
