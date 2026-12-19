<div align="center">

<img src="./assets/og-banner.png" alt="OOP2 C# — Interactive Learning & Quiz Preparation Hub" width="100%" />

# OOP2 C# — Complete Interactive Learning & Quiz Preparation Hub

**A premium, bilingual (English + বাংলা) interactive study & exam preparation platform for Object Oriented Programming 2 (C#), grounded 100% in all 4 official lecture decks (103 slides).**

`Pure HTML5` · `CSS3` · `Vanilla JavaScript` · `Zero Frameworks` · `Offline PWA` · `Progress Backup` · `Dark & Light Themes` · `EN / বাংলা` · `Vercel Live`

**[Live Site](https://oop2-csharp-quiz-hub.vercel.app)** · **[GitHub Repository](https://github.com/ta-syn/oop2-csharp-quiz-hub)**

</div>

---

## Why This Platform?

Built specifically for **AIUB OOP2 (C#)** (`CSC 2210` / `CSC 3115`) university quiz preparation, this platform turns 103 lecture slides into an interactive, exam-focused workspace—combining structured bilingual lessons, four dedicated practice labs, a timed mixed mock exam, and last-minute flashcards with zero framework overhead and instant offline-capable loading.

| Metric | Coverage |
|---|---|
| **Source Lecture Decks** | 4 PowerPoint Decks (**103 / 103 slides** mapped in [`SLIDE_COVERAGE.md`](./SLIDE_COVERAGE.md)) |
| **Interactive Lessons** | **16 Complete Bilingual Lessons** (EN + বাংলা explanations, C# syntax, line-by-line walkthroughs, exam notes & checks) |
| **MCQ Practice Bank** | **40 Verified MCQs** across 6 modes & 3 difficulty tiers |
| **Code Writing Lab** | **12 C# Coding Challenges** in an IDE-style editor with progressive hints & complete solutions |
| **Output Tracing Lab** | **12 Execution Drills** with exact output validation & step-by-step variable traces |
| **Error Tracing Lab** | **12 Bug-Hunting Drills** with clickable lines, diagnosis, corrected code & exam tips |
| **Revision Center** | **4 Lecture Summaries**, **6 Confused Concepts**, **6 Syntax Cheat Sheets** & **12 Flashcards** |

---

## Platform Modules

### 1. Learning Analytics Dashboard (`index.html`)
- Real `localStorage`-backed progress tracking (zero fake stats)
- Quiz Readiness progress ring, topic completion breakdown, and practice accuracy metrics
- **4 Core Practice Cards**, **Continue Learning**, **Recommended Topic**, **Weak Topics** detector, **Recent Activity** feed, and **`⌘K` / `Ctrl+K` Global Search**

### 2. Complete Learning Center (`pages/learn.html`)
- Follows the exact university lecture sequence across Weeks 06, 10–11, 12, and 13
- Every lesson includes: Introduction, Beginner-Friendly English Explanation, Natural বাংলা Explanation (C# keywords & code preserved verbatim), Technical Details, Syntax-Highlighted C# Code with Line-by-Line EN/BN Walkthrough, Practical Understanding, Exam Preparation Notes, Interactive Knowledge Check, and Revision Summary

### 3. Four Independent Practice Labs
1. **MCQ Practice (`pages/mcq.html`)** — Topic-wise, Slide-wise, Mixed, Random, Incorrect Only, and Bookmarked Revision modes with Easy/Medium/Hard filters and instant bilingual explanations.
2. **Code Writing Lab (`pages/code-writing.html`)** — Line-numbered C# code editor with Tab indentation, progressive hints, complete verified solutions, Honest Manual Validation Mode, and optional user-configured Judge0 CE cloud compiler support (no hardcoded API keys).
3. **Output Tracing Lab (`pages/output-tracing.html`)** — Predict exact console/runtime output, compare against verified output, and inspect step-by-step execution traces.
4. **Error Tracing Lab (`pages/error-tracing.html`)** — Click the exact buggy line in C# code, diagnose compile-time/runtime/architectural bugs, and review the verified fix.

### 4. Timed Mixed Mock Exam (`pages/mock-exam.html`)
- Simulates a real university quiz combining **MCQ + Output Tracing + Error Tracing + Code Writing** under a live countdown timer
- Includes a clickable question palette, mark-for-review flags, auto-grading + honest code rubric, and a full Results Dashboard

### 5. Last-Minute Revision Center (`pages/revision.html`)
- Condensed summaries for all 4 decks, high-yield C# syntax cheat sheets, frequently confused concepts (`var` vs `dynamic`, Tiers vs Layers, `Copy()` vs `Clone()`, `ExecuteReader` vs `ExecuteNonQuery` vs `ExecuteScalar`), and interactive Rapid Revision Flashcards

---

## 103-Slide Curriculum Coverage

| Deck | Lecture / Week | Slides | Key Topics Covered | Lessons |
|---|---|---:|---|---:|
| **Deck 1** | Week 06 — C# Core & Types | 29 | Abstraction, Abstract Class & Method, `Nullable<T>`, `HasValue`/`Value`/`GetValueOrDefault()`, `int?`, `??`, `var` rules, `dynamic`, 3-slide `var` vs `dynamic` table | 5 |
| **Deck 2** | Week 10–11 — Windows Forms | 27 | WinForms IDE & Designer, Events (`TextChanged`, `Leave`, `Click`), Basic & Advanced Controls (`TextBox` to `DataGridView`, `Timer`, `MenuStrip`, `TabControl`), User Defined Events, User Controls, Multiple Forms + decoded Slide 20 & 22 OLE VS demos | 5 |
| **Deck 3** | Week 12 — Database (ADO.NET) | 19 | ADO.NET Architecture, Connected vs Disconnected, `DataSet` properties/methods, `SqlConnection`, `SqlCommand` (`ExecuteReader`/`ExecuteNonQuery`/`ExecuteScalar`/`ExecuteXMLReader`), `SqlDataReader`, `SqlDataAdapter`, Full CRUD & GridView Binding | 3 |
| **Deck 4** | Week 13 — Layered Architecture | 28 | Layered Architecture, Tiers vs Layers, Monolithic (`N=1`), DAL/BLL/Service/Presentation Layers, Pros & Cons, VS Multi-Project Setup, Reference Chain Rules, Project Proposal Form | 3 |
| **Total** | **All 4 Official Decks** | **103** | **100% readable slide content mapped** | **16** |

> See [`SLIDE_COVERAGE.md`](./SLIDE_COVERAGE.md) for the complete slide-by-slide inventory, exercise ID mapping, and source audit report.

---

## Project Architecture

<details>
<summary><strong>Click to expand full directory structure</strong></summary>

```text
opp2-quiz/
├── index.html                           # Main Analytics Dashboard
├── README.md                            # Project & deployment guide
├── SLIDE_COVERAGE.md                    # Complete 103-slide topic & exercise audit
├── vercel.json                          # Vercel static hosting, headers & caching
├── site.webmanifest                     # PWA & favicon.io manifest
├── favicon.ico                          # Multi-size browser favicon
├── robots.txt                           # Search engine crawler directives
├── sitemap.xml                          # Full 8-page XML sitemap
├── .gitignore                           # Clean Git exclusions
├── .github/
│   └── workflows/
│       └── ci-quality-check.yml         # Automated CI (JS syntax, HTML links, SEO & Vercel config)
├── assets/
│   ├── favicon.svg                      # Scalable vector brand icon
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png             # 180x180 iOS home screen icon
│   ├── android-chrome-192x192.png       # PWA icon
│   ├── android-chrome-512x512.png       # High-res PWA icon
│   └── og-banner.png                    # 1200x630 Open Graph / social preview banner
├── pages/
│   ├── learn.html                       # 16-Lesson Bilingual Learning Center
│   ├── mcq.html                         # 40-Question MCQ Practice Center
│   ├── code-writing.html                # 12-Challenge C# Code Writing Lab
│   ├── output-tracing.html              # 12-Drill Output Tracing Lab
│   ├── error-tracing.html               # 12-Drill Error Tracing Lab
│   ├── mock-exam.html                   # Timed Mixed Mock Exam
│   └── revision.html                    # Cheat Sheets & Rapid Revision Flashcards
├── css/
│   ├── style.css                        # Design tokens, Dark/Light themes, typography
│   ├── components.css                   # Buttons, cards, modals, badges, search modal
│   ├── dashboard.css                    # Hero, analytics grid, progress ring
│   ├── learning.css                     # Lesson layout, code blocks, bilingual tabs
│   └── practice.css                     # Quiz engine, code editor, tracing & flashcards
├── js/
│   ├── app.js                           # Dashboard controller & Cmd+K global search
│   ├── navigation.js                    # Shared sidebar, mobile drawer & active routes
│   ├── theme.js                         # Dark/Light theme switcher with localStorage
│   ├── language.js                      # Global EN/বাংলা switcher (preserves C# code)
│   ├── highlighter.js                   # Lightweight C# syntax highlighter & inline code chips
│   ├── progress.js                      # Centralized localStorage progress & analytics engine
│   ├── lessons.js                       # Learning Center controller
│   ├── mcq.js                           # MCQ engine (6 modes, bookmarks, retry wrong)
│   ├── code-writing.js                  # IDE editor, hints, validation & optional Judge0 hook
│   ├── output-tracing.js                # Output validation & trace reveal controller
│   ├── error-tracing.js                 # Clickable buggy-line engine
│   ├── mock-exam.js                     # Countdown timer, palette & scoring dashboard
│   └── revision.js                      # Summaries, cheat sheets & flip flashcards
└── data/
    ├── lessons-data.js                  # 16 bilingual lessons
    ├── mcq-data.js                      # 40 bilingual MCQs
    ├── code-writing-data.js             # 12 C# coding labs
    ├── output-tracing-data.js           # 12 output tracing drills
    ├── error-tracing-data.js            # 12 error tracing drills
    └── revision-data.js                 # Revision summaries, cheat sheets & 12 flashcards
```

</details>

---

## Run Locally

No build step or `npm install` required. Serve directly with Python's built-in server:

```bash
cd "/Users/nishan/opp2 quiz"
python3 -m http.server 8080
```

Then open **`http://localhost:8080`** in your browser.

---

## Push to GitHub & Deploy on Vercel

### Step 1 — Push to GitHub

Create a new empty repository on GitHub (e.g., `oop2-csharp-quiz-hub`), then run:

```bash
cd "/Users/nishan/opp2 quiz"
git init
git add .
git commit -m "feat: complete OOP2 C# Quiz Prep Platform with SEO, favicons, CI & Vercel config"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

Every push and pull request automatically triggers **GitHub Actions** (`.github/workflows/ci-quality-check.yml`) to verify:
- JavaScript syntax across all **19** `.js` files
- Internal link integrity across all **8** HTML pages
- Required SEO, Open Graph, Twitter Card, and favicon tags
- Valid JSON in `vercel.json` and `site.webmanifest`

### Step 2 — Deploy on Vercel (Zero-Config)

1. Open your **Vercel Dashboard** and click **Add New → Project**.
2. Import your GitHub repository (`<your-repo-name>`).
3. Keep the default static settings:
   - **Framework Preset:** `Other`
   - **Root Directory:** `./`
   - **Build Command:** *(leave empty)*
   - **Output Directory:** *(leave empty)*
4. Click **Deploy** — Vercel automatically applies `vercel.json` security headers, asset caching, favicons, and `og-banner.png` social share previews.

---

## Source Fidelity & Academic Transparency

- **100% Slide-Grounded:** Every readable topic across all 103 slides (Weeks 06, 10–11, 12, and 13) is mapped in [`SLIDE_COVERAGE.md`](./SLIDE_COVERAGE.md).
- **Clearly Labeled Supplementary Material:** Concepts listed on slides without full code (`abstract` method syntax, custom `delegate` + `event` publisher/subscriber example, `this.Da` `DataAccess` wrapper internals, and parameterized query security notes) are explicitly marked as **Supplementary Knowledge** inside the UI.
- **Decoded OLE Visual Demos:** Week 10–11 Slides 20 & 22 contained embedded Windows binary OLE objects (`oleObject1.bin` — 92-slide Visual Studio Registration & Login app; `oleObject2.bin` — 12-slide `UserControl1.cs` Toolbox reuse walkthrough) that do not play in browsers or macOS Keynote. Both nested decks were extracted, decoded, and documented in **Lesson 10 (`pages/learn.html`)** and **`SLIDE_COVERAGE.md`**.
