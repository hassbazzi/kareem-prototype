/* ==========================================================================
   Kareem Task Manager — Agent Reference Stylesheet (Living)
   --------------------------------------------------------------------------
   Purpose:
   - A stable set of design tokens + base components an AI coding agent can
     reference while iterating on UI prototypes.
   - Keep this file "living": add tokens/components as needed, avoid hard
     coupling to specific layouts or screens.
   - Align with PharmaForce look/feel (Montserrat, soft neutrals, PF purple).
   ========================================================================== */

/* -----------------------------
   1) Design Tokens
   ----------------------------- */
:root {
  /* Typography */
  --font-sans: "Montserrat", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;

  /* Core brand */
  --brand-500: #702c62;      /* PharmaForce purple */
  --brand-600: #5c2351;
  --brand-100: rgba(112, 44, 98, 0.12);

  /* Neutrals */
  --bg-0: #ffffff;
  --bg-1: #f7f7f7;
  --bg-2: #fefefe;

  --text-900: #212529;
  --text-700: #2a2a2a;
  --text-600: #333333;
  --text-500: #757575;
  --text-400: #808080;
  --text-300: #9e9e9e;
  --text-0: #ffffff;

  /* Borders */
  --border-100: #e6e6e6;
  --border-200: #dadada;
  --border-300: #919191;
  --border-alpha: #0000002d;

  /* Status/utility */
  --info-500: #0d6efd;
  --success-500: #198754;
  --warn-500: #ffc107;
  --danger-500: #dc3545;

  /* Radii */
  --radius-1: 6px;
  --radius-2: 8px;
  --radius-pill: 999px;

  /* Shadows (PharmaForce-like) */
  --shadow-1: 0 0 8px rgba(0, 0, 0, 0.25);

  /* Spacing scale */
  --s-1: 4px;
  --s-2: 8px;
  --s-3: 12px;
  --s-4: 16px;
  --s-5: 20px;
  --s-6: 24px;
  --s-7: 32px;

  /* Sizing */
  --topbar-h: 56px;
  --sidebar-w: 320px;
  --panel-w: 340px;

  /* Motion */
  --ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  --dur-1: 150ms;
  --dur-2: 220ms;

  /* Focus ring */
  --focus-ring: 0 0 0 3px rgba(112, 44, 98, 0.15);
}

/* -----------------------------
   2) Base / Reset
   ----------------------------- */
* { box-sizing: border-box; }

html, body {
  height: 100%;
  margin: 0;
  font-family: var(--font-sans);
  color: var(--text-900);
  background: var(--bg-1);
}

img { display: block; max-width: 100%; }

button, input, textarea, select {
  font: inherit;
  color: inherit;
}

a { color: var(--info-500); text-decoration: none; }
a:hover { text-decoration: underline; }

:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
}

/* Optional utility: reduce motion */
@media (prefers-reduced-motion: reduce) {
  * { transition: none !important; animation: none !important; scroll-behavior: auto !important; }
}

/* -----------------------------
   3) Layout Primitives
   ----------------------------- */
.surface {
  background: var(--bg-0);
  border: 1px solid var(--border-100);
  border-radius: var(--radius-1);
  box-shadow: var(--shadow-1);
}

.hr {
  border: 0;
  border-top: 1px solid var(--border-100);
  margin: var(--s-4) 0;
}

.stack { display: flex; flex-direction: column; gap: var(--s-3); }
.row { display: flex; align-items: center; gap: var(--s-3); }
.row-between { display: flex; align-items: center; justify-content: space-between; gap: var(--s-3); }

.muted { color: var(--text-500); }
.small { font-size: 12px; line-height: 18px; }
.label { font-size: 12px; font-weight: 700; color: var(--text-500); letter-spacing: 0.2px; }
.title { font-size: 18px; font-weight: 800; }
.subtitle { font-size: 13px; color: var(--text-500); line-height: 1.35; }

/* -----------------------------
   4) Top Bar (PharmaForce-style)
   ----------------------------- */
.topbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: var(--topbar-h);
  background: var(--bg-0);
  border-bottom: 1px solid var(--border-100);
  box-shadow: var(--shadow-1);
  z-index: 1051;
  display: flex;
  align-items: center;
}

.topbar__inner {
  width: 100%;
  padding: 0 var(--s-3);
  display: flex;
  align-items: center;
  gap: var(--s-3);
}

.topbar__brand {
  display: inline-flex;
  align-items: center;
  gap: var(--s-3);
}

.topbar__logo {
  height: 40px;
  width: auto;
}

.topbar__spacer { flex: 1; }

.iconbtn {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-100);
  background: var(--bg-1);
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: background var(--dur-1) var(--ease), border-color var(--dur-1) var(--ease), transform var(--dur-1) var(--ease);
}

.iconbtn:hover {
  background: var(--bg-2);
  border-color: var(--border-200);
}

.iconbtn:active { transform: translateY(1px); }

/* -----------------------------
   5) Buttons
   ----------------------------- */
.btn {
  border: 1px solid transparent;
  border-radius: var(--radius-1);
  padding: 10px 12px;
  cursor: pointer;
  font-weight: 800;
  font-size: 13px;
  transition: background var(--dur-1) var(--ease), border-color var(--dur-1) var(--ease), transform var(--dur-1) var(--ease);
}

.btn:active { transform: translateY(1px); }

.btn--primary {
  background: var(--brand-500);
  color: var(--text-0);
}
.btn--primary:hover { background: var(--brand-600); }

.btn--outline {
  background: var(--bg-0);
  color: var(--text-900);
  border-color: var(--border-200);
}
.btn--outline:hover { background: var(--bg-2); border-color: var(--border-300); }

.btn--ghost {
  background: transparent;
  border-color: transparent;
  color: var(--text-900);
}
.btn--ghost:hover { background: rgba(0,0,0,0.04); }

/* Small icon-only action (e.g., plus) */
.btn-icon {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-1);
  border: 1px solid var(--border-100);
  background: var(--bg-0);
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: background var(--dur-1) var(--ease), border-color var(--dur-1) var(--ease);
}
.btn-icon:hover { background: var(--bg-2); border-color: var(--border-200); }
.btn-icon__glyph { color: var(--brand-500); font-weight: 900; font-size: 18px; line-height: 1; }

/* -----------------------------
   6) Inputs
   ----------------------------- */
.input {
  width: 100%;
  padding: 12px 12px;
  border: 1px solid var(--border-200);
  border-radius: var(--radius-1);
  background: var(--bg-0);
  font-size: 14px;
}

.input:focus {
  border-color: var(--brand-500);
  box-shadow: var(--focus-ring);
}

.input::placeholder { color: var(--text-300); }

/* -----------------------------
   7) Pills / Badges
   ----------------------------- */
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-200);
  background: var(--bg-2);
  color: var(--text-500);
  font-size: 12px;
  font-weight: 700;
}

.badge--brand {
  border-color: rgba(112, 44, 98, 0.35);
  background: var(--brand-100);
  color: var(--brand-500);
}

/* -----------------------------
   8) List Items (sidebar lists)
   ----------------------------- */
.list {
  display: flex;
  flex-direction: column;
  gap: var(--s-2);
  overflow: auto;
  padding-right: 4px;
}

.list-item {
  border: 1px solid var(--border-100);
  border-radius: var(--radius-1);
  background: var(--bg-0);
  padding: 10px 12px;
  cursor: pointer;
  transition: border-color var(--dur-1) var(--ease), transform var(--dur-1) var(--ease);
}

.list-item:hover {
  border-color: var(--border-200);
  transform: translateY(-1px);
}

.list-item.is-active {
  border-color: var(--brand-500);
  box-shadow: var(--focus-ring);
}

.list-item__title { font-weight: 700; font-size: 14px; }
.list-item__meta { margin-top: 4px; font-size: 12px; color: var(--text-500); }

/* -----------------------------
   9) Chat / Message Blocks
   ----------------------------- */

/* Chat Container */
.content-body {
  background: #fefefe;
  color: var(--text-900);
  font-family: var(--font-sans);
  font-size: 14px;
  line-height: 1.6;
  padding: 32px 48px;
  overflow-x: hidden;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-top: 1px solid var(--border-100);
}

/* Date Separator */
.chat-date-separator {
  text-align: center;
  color: var(--text-500);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  padding: 16px 0 24px 0;
  margin: 0;
}

/* Thread Container */
.thread {
  display: flex;
  flex-direction: column;
  gap: 0;
  max-width: 800px;
  width: 100%;
}

/* User Messages (Right-aligned, Brand Color) */
.chat-message-user {
  display: flex;
  flex-direction: row-reverse;
  align-items: flex-start;
  gap: 0;
  padding: 0;
  clear: both;
  margin-bottom: 20px;
}

.chat-message-user .chat-bubble {
  max-width: 70%;
  background: var(--brand-500);       /* Purple brand color */
  color: var(--text-0);               /* White text */
  float: right;
  margin: 0 8px;
  padding: 12px 16px;
  border-radius: 16px 16px 4px 16px;  /* Softer corners with tail */
  font-size: 14px;
  line-height: 1.6;
  box-shadow: 0 1px 2px rgba(112, 44, 98, 0.15);
}

.chat-message-user .chat-bubble p {
  margin: 0;
}

/* Bot Messages (Left-aligned, Open Layout) */
.chat-message-bot {
  width: 100%;
  display: flex;
  clear: both;
  margin-top: 0;
  margin-bottom: 20px;
  padding-top: 0;
}

.chat-message-bot .chat-avatar {
  width: 36px;
  height: 36px;
  display: block;
  align-self: flex-start;
  margin-bottom: 8px;
  object-fit: contain;
  flex-shrink: 0;
}

.chat-message-bot .chat-content {
  width: 100%;
  padding-left: 16px;
  color: var(--text-900);
  font-size: 14px;
  line-height: 1.6;
}

.chat-message-bot .chat-content p {
  margin: 0 0 12px 0;
}

/* Rich Content: Lists */
.chat-message-bot .chat-content ul {
  margin: 8px 0 16px 0;
  padding-left: 0;
  margin-left: 20px;
  list-style-type: disc;
}

.chat-message-bot .chat-content ul li {
  list-style-type: disc;
  margin-bottom: 6px;
  line-height: 1.5;
}

.chat-message-bot .chat-content ul ul {
  list-style-type: circle;
  margin: 8px 0 8px 20px;
}

.chat-message-bot .chat-content strong {
  font-weight: 700;
}

/* Rich Content: Tables (horizontally scrollable) */
/* Wrap tables in <div class="table-wrapper"> for horizontal scroll */
.chat-message-bot .chat-content .table-wrapper {
  margin: 16px 0;
  overflow-x: auto;
  border: 1px solid var(--border-100);
  border-radius: var(--radius-1);
}

.chat-message-bot .chat-content table {
  border-collapse: collapse;
  width: 100%;
  font-size: 13px;
  white-space: nowrap;
}

.chat-message-bot .chat-content table th {
  background: var(--bg-1);
  color: var(--text-900);
  font-weight: 600;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  text-align: left;
  padding: 10px 12px;
  border-bottom: 1px solid var(--border-100);
}

.chat-message-bot .chat-content table td {
  padding: 10px 12px;
  border-bottom: 1px solid var(--border-100);
  vertical-align: top;
}

.chat-message-bot .chat-content table tr:last-child td {
  border-bottom: none;
}

.chat-message-bot .chat-content table tr:hover {
  background: rgba(0, 0, 0, 0.02);
}

/* Action Buttons - Hidden until icons implemented */
.chat-actions {
  display: none;
}

/* -----------------------------
   Action Indicators
   Shows what Kareem is doing or has done during a response.
   ----------------------------- */

/* Two variants:
   - .action-complete: Completed action (card with icon, text, chevron)
   - .action-loading: Current/in-progress action (spinning icon, italic text)
*/

.action-indicator {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  margin: 12px 0;
  border-radius: 8px;
  font-size: 13px;
}

/* Completed Action - Card style with border */
.action-indicator.action-complete {
  background: var(--pf-bg);
  border: 1px solid var(--pf-border);
  cursor: pointer;
}

.action-indicator.action-complete:hover {
  background: #f0f0f0;
}

.action-indicator .action-icon {
  color: var(--pf-muted);
  font-size: 16px;
  flex-shrink: 0;
}

.action-indicator .action-text {
  flex: 1;
  color: var(--pf-text);
}

.action-indicator .action-chevron {
  color: var(--pf-muted);
  font-size: 16px;
  flex-shrink: 0;
}

/* Loading/Current Action - No border, italic text, spinning icon */
.action-indicator.action-loading {
  background: transparent;
  border: none;
  padding: 10px 0;
}

.action-indicator.action-loading .action-text {
  font-style: italic;
  color: var(--pf-muted);
}

.action-indicator .action-icon-spinner {
  width: 20px;
  height: 20px;
  animation: spin 1.5s linear infinite;
  flex-shrink: 0;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* HTML Structure Examples:

Completed action:
<div class="action-indicator action-complete">
  <iconify-icon icon="lucide:database" class="action-icon"></iconify-icon>
  <span class="action-text">Checking the status of your data feeds</span>
  <iconify-icon icon="lucide:chevron-down" class="action-chevron"></iconify-icon>
</div>

Loading/current action:
<div class="action-indicator action-loading">
  <img src="./PharmaForce icon.svg" alt="" class="action-icon-spinner" />
  <span class="action-text">Analyzing claim fallout...</span>
</div>

Icon suggestions:
- lucide:database - Data feed operations
- lucide:bar-chart-3 - Analysis operations
- lucide:table - Table/query operations
- lucide:activity - Generic action
*/

/* Legacy message styles (for backward compatibility) */
.msg {
  max-width: 780px;
  border: 1px solid var(--border-100);
  border-radius: var(--radius-1);
  background: var(--bg-0);
  padding: 10px 12px;
}

.msg--assistant { border-left: 4px solid var(--brand-500); }
.msg--user { margin-left: auto; border-left: 4px solid var(--info-500); }

.msg__role { font-size: 12px; font-weight: 800; color: var(--text-500); }
.msg__text { margin-top: 6px; font-size: 14px; line-height: 1.5; color: var(--text-900); }

/* -----------------------------
   10) Steps (task progress list)
   ----------------------------- */
.steps { display: flex; flex-direction: column; gap: var(--s-2); }

.step {
  display: flex;
  gap: var(--s-3);
  align-items: flex-start;
  border: 1px solid var(--border-100);
  border-radius: var(--radius-1);
  background: var(--bg-0);
  padding: 10px;
  cursor: pointer;
}

.step__check {
  width: 18px;
  height: 18px;
  border-radius: 5px;
  border: 1px solid var(--border-200);
  display: grid;
  place-items: center;
  margin-top: 1px;
  flex: 0 0 auto;
}

.step.is-done .step__check {
  background: var(--brand-100);
  border-color: rgba(112, 44, 98, 0.35);
}

.step__check span {
  font-size: 12px;
  color: var(--brand-500);
  font-weight: 900;
}

.step__text { font-size: 13px; line-height: 1.35; font-weight: 700; }
.step__meta { margin-top: 2px; font-size: 12px; color: var(--text-500); }

/* -----------------------------
   11) Files List
   ----------------------------- */
.files { display: flex; flex-direction: column; gap: var(--s-2); }

.file-row {
  display: flex;
  justify-content: space-between;
  gap: var(--s-3);
  border: 1px solid var(--border-100);
  border-radius: var(--radius-1);
  background: var(--bg-0);
  padding: 10px;
}

.file-row__name { font-size: 13px; font-weight: 800; }
.file-row__type { font-size: 12px; color: var(--text-500); }

/* -----------------------------
   12) Optional: Segmented Toggle
   ----------------------------- */
.segmented {
  display: flex;
  background: var(--bg-2);
  border: 1px solid var(--border-200);
  border-radius: calc(var(--radius-1) + 2px);
  overflow: hidden;
}

.segmented__btn {
  flex: 1;
  border: none;
  padding: 10px 12px;
  background: transparent;
  cursor: pointer;
  font-weight: 800;
  color: var(--text-500);
  transition: background var(--dur-1) var(--ease), color var(--dur-1) var(--ease);
}

.segmented__btn.is-active {
  background: var(--brand-500);
  color: var(--text-0);
}

/* -----------------------------
   13) Panel Slide Helper
   ----------------------------- */
/*
  Intended pattern:
  - Apply a class on <body> like .mode-tasks
  - The panel can slide using transform/opacity and pointer-events
*/
.slide-panel {
  transform: translateX(calc(100% + 30px));
  opacity: 0;
  pointer-events: none;
  transition: transform var(--dur-2) var(--ease), opacity var(--dur-2) var(--ease);
}

.mode-tasks .slide-panel {
  transform: translateX(0);
  opacity: 1;
  pointer-events: auto;
}

/* -----------------------------
   14) Collapsible Sections (Task Sidebar)
   ----------------------------- */

/*
  Two-level collapsible hierarchy for organizing tasks:
  - .task-section: Product-level grouping (Contract Pharmacy, Split Billing, ClaimsConnect)
  - .task-subsection: Status-level grouping (New, In-Progress, Completed)

  Both levels use:
  - Header button with chevron, label, and count
  - .is-expanded class toggles visibility
  - Chevron rotates -90deg when collapsed
  - max-height animation for smooth expand/collapse

  Design tokens used:
  - --pf-bg, --pf-border, --pf-radius for section header
  - --pf-primary for section icon color
  - --pf-muted for chevrons and status labels
*/

/* Product Section */
.task-section {
  margin-bottom: 8px;
}

.task-section-header {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  background: var(--pf-bg);
  border: 1px solid var(--pf-border);
  border-radius: var(--pf-radius);
  cursor: pointer;
  font-size: 13px;
  font-weight: 700;
  color: var(--pf-text);
}

.task-section-header.is-expanded .section-chevron {
  transform: rotate(0deg);
}

.task-section-header:not(.is-expanded) .section-chevron {
  transform: rotate(-90deg);
}

/* Status Sub-section */
.task-subsection {
  margin: 4px 0 4px 16px;
}

.task-subsection-header {
  font-size: 12px;
  font-weight: 600;
  color: var(--pf-muted);
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

/*
  HTML Structure Example:

  <div class="task-section" data-section="contract-pharmacy">
    <button class="task-section-header is-expanded">
      <iconify-icon icon="lucide:chevron-down" class="section-chevron"></iconify-icon>
      <iconify-icon icon="lucide:building-2" class="section-icon"></iconify-icon>
      <span class="section-label">Contract Pharmacy</span>
      <span class="section-count">5</span>
    </button>
    <div class="task-section-content">
      <div class="task-subsection" data-section="contract-pharmacy" data-status="new">
        <button class="task-subsection-header is-expanded">
          <iconify-icon icon="lucide:chevron-down" class="subsection-chevron"></iconify-icon>
          <span class="subsection-label">New</span>
          <span class="subsection-count">2</span>
        </button>
        <div class="task-subsection-content">
          <div class="list-item" data-task-id="cp-n1">
            <div class="list-title">Task title</div>
            <div class="list-meta">High priority</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  Icon suggestions for product sections:
  - lucide:building-2 - Contract Pharmacy
  - lucide:receipt - Split Billing
  - lucide:link - ClaimsConnect
*/
