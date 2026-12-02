# CampusSphere (LPU Student Success & Innovation Platform)

An all-in-one web ecosystem built for university students with a **dual-layer database architecture (SQLite 3 + IndexedDB)** to accelerate **Placement Preparation**, **Peer Learning**, **Campus Startups**, **Multilingual Library Access**, **Project Collaboration**, and turning **Ideas into Reality**.

---

## 💾 Database Architecture

CampusSphere supports **dual-mode database persistence**:

### Mode 1: SQLite Relational Database (via Python REST API)
- **Engine**: SQLite 3 (`backend/campus_hub.db`)
- **Server**: Lightweight Python 3 REST API (`backend/server.py`) with zero external pip dependencies.
- **Relational Tables**:
  - `quiz_scores`: Test scores, percentage, categories, and timestamps.
  - `forum_doubts`: Peer Q&A discussions, upvotes, and verified answers.
  - `study_pods`: Cohort groups, schedules, moderators, and member counts.
  - `startups`: Student venture directory, stages, traction, and co-founder roles.
  - `pitch_decks`: Executive investor decks with problem, solution, TAM, and ask.
  - `borrowed_books`: Digital library loans with 14-day due dates.
  - `projects`: Campus engineering projects, team lists, GitHub repos, and demo URLs.
  - `idea_blueprints`: Generated system architectures, recommended tech stacks, and 4-week agile sprint plans.

### Mode 2: Client-Side IndexedDB Storage
- When opening `index.html` standalone via file explorer or offline, the site automatically routes all database operations to the browser's native **IndexedDB** (`CampusSphere_DB`).
- All queries, saves, and upvotes persist reliably across page reloads.

### Database Management Console
- Click the **`● SQLite DB Connected`** / **`● IndexedDB Storage`** badge in the top navigation bar or the **Database Console** in the sidebar.
- Monitor real-time record counts for all 8 tables.
- One-click **JSON Backup Export** of the entire database.
- One-click **Reset & Re-seed Database** option.

---

## 🌟 Modules & Features

### 1. 🎯 Placement Preparation
- **Interactive Timed Practice & Mock Tests**: MCQs with code snippets, countdown timer, question navigator, and instant score breakdown with explanations. All test attempts are permanently saved in the database.
- **Company Hiring Tracks**: Tailored roadmaps and interview questions for Google, Amazon, Microsoft, TCS, and Infosys.
- **ATS Resume Checker**: Interactive checklist calculating ATS readiness score and showcasing Google's XYZ formula.

### 2. 👥 Peer Learning & Pods
- **Cohort-Based Study Pods**: Join or create focused study groups (LeetCode 75, Next.js, GATE, AI Research) with database member counters.
- **Peer 1-on-1 Matchmaker**: Connect with peers targeting similar companies for mock interviews.
- **Campus Q&A Doubt Forum**: Post doubts with tags, upvote solutions, and share knowledge directly in the database.
- **Virtual Pomodoro Focus Sprint**: 25-minute focus timer with distraction-free tracking.

### 3. 🚀 Startup & Incubator
- **Campus Startup Directory**: Explore student ventures, traction metrics, and open founding team roles.
- **Executive Pitch Deck Builder**: Generate, save to database, and export/print professional pitch decks.
- **Mentorship & Grants**: Book 30-min office hours with mentors and apply for equity-free grants.

### 4. 📚 Digital Library with Multilingual Translation
- **Multilingual Reader**: Read book summaries, key takeaways, and chapter excerpts translated instantly into **10+ languages**:
  - English (🇬🇧), Hindi (🇮🇳), Punjabi (🇮🇳), Tamil (🇮🇳), Telugu (🇮🇳), Spanish (🇪🇸), French (🇫🇷), German (🇩🇪), Japanese (🇯🇵), Arabic (🇸🇦).
- **Text-to-Speech (TTS) Voice Narration**: In-app audio player that speaks the book summary in the chosen language.
- **Digital Borrowing**: Records book loans in the database with 14-day renewal dates.

### 5. 💻 Projects Hub
- **Campus Project Showcase**: Filter by domain (AI, Web3, IoT), view GitHub repos, live demos, and open roles.
- **Collaborator Recruitment**: Post open roles and apply to join teams with persistence in the database.
- **Project Ideas Bank & Surprise Me**: Curated project concepts with difficulty levels and recommended tech stacks.

### 6. 💡 "Ideas into Reality" Studio (Flagship Feature)
- **Interactive 5-Step Transformation Pipeline**:
  1. **Idea Framing**: Define problem statement, target audience, and solution concept.
  2. **AI System Blueprint**: Automatically generates tech stack recommendation and high-level architecture diagram.
  3. **4-Week Milestone Agile Sprint Plan**: Week-by-week execution roadmap with interactive progress checkboxes.
  4. **Developer & Founder Toolkit**: Curated free tools, APIs, and cloud resources.
  5. **1-Click Launch Actions**: Convert idea directly into a **Campus Project** or **Incubated Startup**, or download the blueprint as a Markdown file.

---

## 🚀 How to Run with Database

### Quickest (Windows 1-Click Launch)
Double-click **`start_server.bat`**. This starts the Python SQLite REST server on `http://localhost:8000` and automatically opens your browser!

### Manual Terminal Run
```powershell
python backend/server.py 8000
```
Then visit `http://localhost:8000`.

### Standalone (Offline / File Explorer)
Simply double-click `index.html` in your file explorer. It will automatically operate with the browser-native **IndexedDB database**!
