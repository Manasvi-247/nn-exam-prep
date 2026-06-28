# Neural Networks — Revision Console

Interactive revision notes + self-test quizzes for **Deep Learning I: Neural Networks**
(Scaler School of Technology, Week 3). Pure HTML/CSS/JS — **no build step, no dependencies.**

## Run it

**Option 1 — just open it.** Double-click `index.html` (opens in your browser).
Everything works over `file://` because the scripts are plain (non-module) and
nothing uses `fetch`. The only thing fetched is Google Fonts, so keep internet on
for the nicest typography (it still works offline, just with fallback fonts).

**Option 2 — VS Code Live Server (recommended while editing).**
1. Open this folder in VS Code (`File > Open Folder`).
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` → **Open with Live Server**. It auto-reloads on save.

## Project structure

```
nn-revision-console/
├── index.html        # all page content (modules, topics, quiz mount points, sidebar)
├── css/
│   └── styles.css    # all styling (dark theme, layout, quiz/card styles, animations)
└── js/
    ├── data.js       # ALL question data  ← edit this to add/change questions
    └── app.js        # rendering + interaction engine (rarely needs editing)
```

`data.js` loads before `app.js`, so the question arrays are globals the engine reads.

## How to add / edit questions (edit `js/data.js` only)

Per-module quizzes live in `QUESTIONS`, `QUESTIONS2` … `QUESTIONS5`.
The question bank lives in `BANK_MCQ`, `BANK_MSQ`, `BANK_DESC`, `BANK_CODE`.

Question shapes:

```js
// single correct (radio, auto-graded)
{ type:'single',  q:"...", opts:["A","B","C","D"], a:0, why:"explanation shown after answering" }

// select-all (checkbox + Check button, auto-graded)
{ type:'multi',   q:"...", opts:["A","B","C","D","E"], a:[0,2,3], why:"..." }

// numeric / formula (radio, auto-graded)
{ type:'formula', q:"...", opts:["2","0.5","1","..."], a:0, why:"..." }

// descriptive (reveal a model answer; answer may contain HTML like <b>)
{ type:'descriptive', q:"...", answer:"Your <b>model</b> answer ..." }

// coding — fill in the blank (shows starter with ____, reveals solution)
{ type:'coding', mode:'fib',  q:"...", starter:"x = ____", answer:"x = 42" }

// coding — write from scratch (reveals solution only)
{ type:'coding', mode:'write', q:"...", answer:"def f():\n    return 42" }
```

**House rule:** keep the **longest option a wrong/distractor**, never the correct answer.
Make multi-selects mix correct + incorrect so they can't be solved by counting.

## How to add a whole new module (e.g. Module 6)

1. **`index.html`** — copy an existing module block and bump the ids. A module is:
   - a `<div class="modbar" id="m6">…</div>` banner,
   - a `<section class="notes">` of `<div class="topic">` accordion cards
     (each card header has `onclick="toggle(this)"`),
   - a `<div class="quiz-head" id="m6q">…</div>` + a `.scorebar` with ids
     `scoreVal6 / ansVal6 / totVal6`,
   - a mount point `<div id="quiz6"></div>`.
2. **Sidebar** — add two `<button class="navlink … spy" data-target="m6">` /
   `data-target="m6q"` entries (the nav uses `data-target`, not `href`, on purpose —
   hash links trigger a sandbox warning in some embeds).
3. **`js/data.js`** — add a `const QUESTIONS6 = [ … ];` array.
4. **`js/app.js`** — add one line at the bottom:
   `renderQuiz(QUESTIONS6, 'quiz6', {val:'scoreVal6', ans:'ansVal6', tot:'totVal6'});`

That's it — refresh the page.

## Light / dark theme
The console ships in dark mode but has a **light mode**. Use the sun/moon button
in the top-right corner to switch. On first load it follows your OS
`prefers-color-scheme`, and your manual choice is remembered via `localStorage`
(key `nnTheme`). Theming is driven entirely by CSS custom properties in
`css/styles.css` — the dark palette lives in `:root`, the light palette in
`:root[data-theme="light"]`, so adding/adjusting colors means editing those two
blocks, not the component rules.

## Notes
- The only `localStorage` use is the theme choice (`nnTheme`); quiz scores still
  reset on refresh by design. It's wrapped in `try/catch` so sandboxed embeds
  that block storage degrade gracefully (theme just won't persist).
- Engine functions (`toggle`, `renderQuiz`, `renderReveal`) are intentionally global
  because the HTML uses inline `onclick` handlers.
