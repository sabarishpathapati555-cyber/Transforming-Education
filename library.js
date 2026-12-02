/**
 * Digital Library Module with Dark Glassmorphism Styling
 */

window.LibraryModule = (function() {
  let books = [];
  let currentBook = null;
  let currentLanguage = 'en';
  let readerFontSize = 14;
  let isSpeaking = false;

  function init() {
    books = [...window.APP_DATA.library.books];
    renderLanguagesSelector();
    renderBooks();
  }

  function renderLanguagesSelector() {
    const selector = document.getElementById("library-global-lang");
    if (!selector) return;

    const langs = window.APP_DATA.library.languages;
    selector.innerHTML = langs.map(l => `
      <option value="${l.code}" ${l.code === currentLanguage ? 'selected' : ''}>
        ${l.flag} ${l.name}
      </option>
    `).join('');

    selector.addEventListener("change", (e) => {
      currentLanguage = e.target.value;
      if (currentBook) {
        updateReaderContent();
      }
      App.notify(`Language changed to ${langs.find(l => l.code === currentLanguage)?.name}`, "info");
    });
  }

  function renderBooks(filteredBooks = null) {
    const container = document.getElementById("library-books-grid");
    if (!container) return;

    const list = filteredBooks !== null ? filteredBooks : books;

    // Update book counter text if present
    const counterEl = document.getElementById("library-book-counter");
    if (counterEl) {
      counterEl.innerHTML = `Showing <strong class="text-emerald-400 font-bold">${list.length}</strong> of ${books.length} textbooks`;
    }

    if (list.length === 0) {
      container.innerHTML = `
        <div class="col-span-full text-center py-12 glass-card rounded-2xl">
          <div class="text-4xl mb-2">🔍</div>
          <h4 class="text-base font-bold text-white">No textbooks found</h4>
          <p class="text-xs text-slate-400 mt-1">Try changing your search keywords or choosing "All Books".</p>
          <button onclick="LibraryModule.filterBooksByCategory('all')" class="mt-4 px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 rounded-xl text-xs font-bold transition-all">
            Show All 11 Textbooks
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(b => {
      const trans = b.translations[currentLanguage] || b.translations['en'];
      return `
        <div class="book-3d-card rounded-2xl overflow-hidden flex flex-col justify-between group">
          <div>
            <div class="h-48 overflow-hidden relative bg-slate-950">
              <img src="${b.coverImage}" alt="${b.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100">
              <div class="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-bold text-amber-400 border border-slate-700 shadow">
                ⭐ ${b.rating}
              </div>
              <div class="absolute bottom-3 left-3 bg-slate-950/90 backdrop-blur-md text-emerald-300 border border-slate-800 px-2.5 py-1 rounded-lg text-[11px] font-mono">
                ${b.category}
              </div>
            </div>

            <div class="p-6">
              <h3 class="text-base font-bold text-white mb-1 group-hover:text-emerald-400 transition-colors card-title-3d">${b.title}</h3>
              <p class="text-xs text-slate-400 mb-3">By ${b.author}</p>
              
              <p class="text-xs text-slate-300 line-clamp-3 mb-4 leading-relaxed">
                ${trans.summary}
              </p>

              <div class="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80 text-[11px] text-slate-400 space-y-1 mb-4">
                <div class="flex items-center justify-between">
                  <span>📍 Location:</span>
                  <span class="font-medium text-slate-200 font-mono">${b.shelfLocation}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span>📖 Status:</span>
                  <span class="font-semibold text-emerald-400">${b.status}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="p-6 pt-0">
            <button onclick="LibraryModule.openReader('${b.id}')" class="w-full py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-slate-950 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20">
              <span>🌐 Open Digital Reader & Translate</span>
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  function filterBooksByCategory(category) {
    // Update active button styling
    const btns = document.querySelectorAll(".lib-cat-btn");
    btns.forEach(btn => {
      const catVal = btn.getAttribute("data-cat");
      if (catVal === category) {
        btn.className = "lib-cat-btn chip-3d chip-3d-active !border-emerald-500/60 !text-emerald-300 px-3.5 py-1.5 rounded-xl text-xs font-bold";
      } else {
        btn.className = "lib-cat-btn chip-3d px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white";
      }
    });

    // Clear search input if category is clicked
    const searchInput = document.getElementById("library-search-input");
    if (searchInput && category !== 'all') {
      searchInput.value = "";
    }

    if (category === 'all') {
      renderBooks(books);
    } else {
      const filtered = books.filter(b => b.category.toLowerCase().includes(category.toLowerCase()));
      renderBooks(filtered);
    }
  }

  function searchBooks(query) {
    const q = query.toLowerCase().trim();
    if (!q) {
      renderBooks(books);
      return;
    }
    const filtered = books.filter(b => {
      const trans = b.translations[currentLanguage] || b.translations['en'];
      return (
        b.title.toLowerCase().includes(q) || 
        b.author.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        (trans && trans.summary && trans.summary.toLowerCase().includes(q))
      );
    });
    renderBooks(filtered);
  }

  function openReader(bookId) {
    const b = books.find(item => item.id === bookId);
    if (!b) return;
    currentBook = b;

    const modal = document.getElementById("book-reader-modal");
    if (!modal) return;

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    updateReaderContent();
  }

  function closeReader() {
    stopSpeech();
    const modal = document.getElementById("book-reader-modal");
    if (modal) modal.classList.add("hidden");
    document.body.style.overflow = "auto";
  }

  function updateReaderContent() {
    if (!currentBook) return;

    const titleEl = document.getElementById("reader-book-title");
    const authorEl = document.getElementById("reader-book-author");
    const trans = currentBook.translations[currentLanguage] || currentBook.translations['en'];

    if (titleEl) titleEl.textContent = currentBook.title;
    if (authorEl) authorEl.textContent = `By ${currentBook.author} • ${currentBook.pages} Pages`;

    const langBadge = document.getElementById("reader-current-language-badge");
    const langObj = window.APP_DATA.library.languages.find(l => l.code === currentLanguage);
    if (langBadge && langObj) {
      langBadge.textContent = `${langObj.flag} Translated in ${langObj.name}`;
    }

    const summaryContent = document.getElementById("reader-summary-content");
    if (summaryContent) {
      summaryContent.textContent = trans.summary;
      summaryContent.style.fontSize = `${readerFontSize}px`;
    }

    const takeawaysContent = document.getElementById("reader-takeaways-content");
    if (takeawaysContent) {
      takeawaysContent.innerHTML = (trans.keyTakeaways || []).map(item => `
        <li class="flex items-start gap-2 text-slate-200" style="font-size: ${readerFontSize}px">
          <span class="text-cyan-400 font-bold">✓</span>
          <span>${item}</span>
        </li>
      `).join('');
    }

    const excerptContent = document.getElementById("reader-excerpt-content");
    if (excerptContent) {
      excerptContent.textContent = trans.chapterExcerpt;
      excerptContent.style.fontSize = `${readerFontSize}px`;
    }

    const readerLangSelect = document.getElementById("reader-lang-select");
    if (readerLangSelect) {
      readerLangSelect.value = currentLanguage;
    }
  }

  function changeLanguageInReader(langCode) {
    currentLanguage = langCode;
    stopSpeech();
    updateReaderContent();
    App.notify(`Content translated into ${window.APP_DATA.library.languages.find(l => l.code === langCode)?.name}!`, "success");
  }

  function changeFontSize(delta) {
    readerFontSize = Math.max(12, Math.min(22, readerFontSize + delta));
    updateReaderContent();
  }

  function toggleSpeech() {
    if (!('speechSynthesis' in window)) {
      App.notify("Speech synthesis is not supported on this browser.", "warning");
      return;
    }

    if (isSpeaking) {
      stopSpeech();
    } else {
      startSpeech();
    }
  }

  function startSpeech() {
    if (!currentBook) return;
    const trans = currentBook.translations[currentLanguage] || currentBook.translations['en'];
    const textToRead = `${currentBook.title}. Summary: ${trans.summary}. Excerpt: ${trans.chapterExcerpt}`;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(textToRead);

    const voiceLocales = {
      en: 'en-US',
      hi: 'hi-IN',
      pa: 'pa-IN',
      ta: 'ta-IN',
      te: 'te-IN',
      es: 'es-ES',
      fr: 'fr-FR',
      de: 'de-DE',
      ja: 'ja-JP',
      ar: 'ar-SA'
    };

    utterance.lang = voiceLocales[currentLanguage] || 'en-US';
    utterance.rate = 0.95;

    utterance.onstart = () => {
      isSpeaking = true;
      const btn = document.getElementById("reader-tts-btn");
      if (btn) btn.innerHTML = `<span>⏹️ Stop Voice Narration</span>`;
      App.notify("Audio playback started in selected language!", "info");
    };

    utterance.onend = () => {
      stopSpeech();
    };

    utterance.onerror = () => {
      stopSpeech();
    };

    window.speechSynthesis.speak(utterance);
  }

  function stopSpeech() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    isSpeaking = false;
    const btn = document.getElementById("reader-tts-btn");
    if (btn) btn.innerHTML = `<span>🔊 Listen Audio Narration</span>`;
  }

  async function borrowDigitalBook() {
    if (!currentBook) return;
    
    if (window.DB) {
      await window.DB.saveBorrowedBook(currentBook.id, currentBook.title);
    }
    
    App.notify(`"${currentBook.title}" borrowed & recorded in database! Valid for 14 days.`, "success");
  }

  return {
    init,
    renderBooks,
    filterBooksByCategory,
    searchBooks,
    openReader,
    closeReader,
    changeLanguageInReader,
    changeFontSize,
    toggleSpeech,
    borrowDigitalBook
  };
})();
