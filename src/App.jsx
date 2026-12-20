:root {
  --bg: #0b0c10;
  --surface: #16181d;
  --surface-hover: #1f2229;
  --border: #2a2e37;
  --border-hover: #3f4450;
  --text: #e6e8ee;
  --text-dim: #9aa0ae;
  --text-muted: #6b7280;
  --primary: #6366f1;
  --primary-hover: #818cf8;
  --success: #10b981;
  --danger: #ef4444;
  --warning: #f59e0b;
  --radius: 14px;
  --radius-sm: 10px;
  --transition: 0.18s cubic-bezier(0.4, 0, 0.2, 1);
}

[data-theme="light"] {
  --bg: #f4f4f6;
  --surface: #ffffff;
  --surface-hover: #f0f0f3;
  --border: #e4e4e7;
  --border-hover: #d4d4d8;
  --text: #18181b;
  --text-dim: #52525b;
  --text-muted: #71717a;
  --primary: #4f46e5;
  --primary-hover: #6366f1;
}

[data-theme="nord"] {
  --bg: #2e3440;
  --surface: #3b4252;
  --surface-hover: #434c5e;
  --border: #4c566a;
  --border-hover: #5e6b84;
  --text: #eceff4;
  --text-dim: #d8dee9;
  --text-muted: #a3abbc;
  --primary: #88c0d0;
  --primary-hover: #8fbcbb;
}

[data-theme="solarized"] {
  --bg: #fdf6e3;
  --surface: #fffbf0;
  --surface-hover: #f5efdc;
  --border: #e6dfc8;
  --border-hover: #d4ccb0;
  --text: #073642;
  --text-dim: #586e75;
  --text-muted: #93a1a1;
  --primary: #268bd2;
  --primary-hover: #2aa198;
}

[data-theme="cyberpunk"] {
  --bg: #0a0014;
  --surface: #14052a;
  --surface-hover: #1e083d;
  --border: #3b0f6b;
  --border-hover: #59189c;
  --text: #f0e6ff;
  --text-dim: #c7a6ff;
  --text-muted: #8b6bbd;
  --primary: #ff2a85;
  --primary-hover: #ff5ca1;
}

* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }

body {
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  transition: background 0.2s ease, color 0.2s ease;
}

.app {
  max-width: 960px;
  margin: 0 auto;
  padding: 32px 20px 80px;
}

/* ===== Header ===== */
.header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 24px;
}

.header-actions {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

.header-text h1 {
  font-size: 28px;
  font-weight: 800;
  margin: 0 0 4px;
}

.header-text p {
  margin: 0;
  font-size: 14px;
  color: var(--text-muted);
}

.date-chip {
  font-size: 13px;
  color: var(--text-muted);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 8px 14px;
  white-space: nowrap;
}

/* ===== Hero Card ===== */
.hero-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  margin-bottom: 24px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.15);
}

.hero-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  gap: 12px;
  flex-wrap: wrap;
}

.hero-level {
  font-size: 16px;
  font-weight: 800;
  color: #fff;
  background: var(--primary);
  padding: 4px 12px;
  border-radius: 8px;
}

.hero-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--primary);
  background: rgba(99, 102, 241, 0.12);
  padding: 4px 10px;
  border-radius: 8px;
  border: 1px solid rgba(99, 102, 241, 0.25);
}

.hero-stats {
  display: flex;
  gap: 10px;
  font-size: 14px;
  font-weight: 600;
}

.hero-stats span {
  background: var(--surface-hover);
  padding: 5px 10px;
  border-radius: 8px;
  border: 1px solid var(--border);
}

.hero-streak,
.hero-coins {
  font-size: 14px;
  font-weight: 700;
  padding: 5px 10px;
  border-radius: 8px;
  color: var(--warning);
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.25);
}

.bar-wrap { margin-bottom: 12px; }

.bar-label {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-dim);
  margin-bottom: 5px;
}

.bar {
  height: 8px;
  background: var(--surface-hover);
  border-radius: 99px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 99px;
  transition: width 0.4s ease;
}

.bar-xp { background: linear-gradient(90deg, #6366f1, #a855f7); }
.bar-stamina { background: linear-gradient(90deg, #10b981, #34d399); }

.hero-extra {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  font-size: 12px;
  color: var(--text-dim);
  margin-top: 10px;
}

.inventory {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px dashed var(--border);
}

.inv-label {
  font-size: 12px;
  color: var(--text-muted);
  text-transform: uppercase;
  font-weight: 600;
}

.inv-item {
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 99px;
  background: rgba(99, 102, 241, 0.12);
  border: 1px solid rgba(99, 102, 241, 0.25);
  color: var(--primary);
}

/* ===== Tabs ===== */
.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  margin-bottom: 24px;
  width: fit-content;
}

.tab {
  border: none;
  background: transparent;
  color: var(--text-dim);
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 600;
  border-radius: 10px;
  cursor: pointer;
  transition: all var(--transition);
}

.tab:hover { color: var(--text); }

.tab-active {
  background: var(--primary);
  color: #fff;
}

/* ===== Forms & Inputs ===== */
.task-form,
.goal-card,
.quests-card,
.achievements-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px;
  margin-bottom: 20px;
}

.task-form {
  display: grid;
  gap: 12px;
}

.input {
  background: var(--surface-hover);
  border: 1px solid var(--border);
  color: var(--text);
  border-radius: var(--radius-sm);
  padding: 10px 12px;
  font-size: 14px;
  width: 100%;
  outline: none;
  transition: border-color var(--transition), box-shadow var(--transition);
  font-family: inherit;
}

.input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
}

.input::placeholder { color: var(--text-muted); }
.input-title { font-size: 15px; padding: 12px; }

.form-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.form-row > * { flex: 1 1 120px; }
.input-min { flex: 0 1 100px; }
.input-date { flex: 0 1 160px; }

textarea.input {
  resize: vertical;
  min-height: 60px;
  font-family: inherit;
}

/* ===== Buttons ===== */
.btn {
  cursor: pointer;
  border: 1px solid var(--border);
  background: var(--surface-hover);
  color: var(--text);
  padding: 9px 16px;
  font-size: 14px;
  font-weight: 600;
  border-radius: var(--radius-sm);
  transition: all var(--transition);
  user-select: none;
  font-family: inherit;
}

.btn:hover:not(:disabled) {
  background: var(--border);
  border-color: var(--border-hover);
}

.btn:active:not(:disabled) { transform: scale(0.97); }

.btn:disabled {
  opacity: 0.4;
  cursor: default;
}

.btn-primary {
  background: var(--primary);
  border-color: var(--primary);
  color: #fff;
}

.btn-primary:hover:not(:disabled) {
  background: var(--primary-hover);
  border-color: var(--primary-hover);
}

.btn-success {
  background: rgba(16, 185, 129, 0.15);
  border-color: rgba(16, 185, 129, 0.4);
  color: #10b981;
}

.btn-success:hover:not(:disabled) { background: rgba(16, 185, 129, 0.25); }

.btn-danger {
  background: rgba(239, 68, 68, 0.15);
  border-color: rgba(239, 68, 68, 0.4);
  color: #ef4444;
}

.btn-danger:hover:not(:disabled) { background: rgba(239, 68, 68, 0.25); }

.btn-ghost {
  background: transparent;
  border-color: transparent;
  color: var(--text-muted);
}

.btn-ghost:hover {
  color: var(--text);
  background: var(--surface-hover);
}

/* ===== Custom Select ===== */
.cselect {
  position: relative;
  flex: 1 1 160px;
  min-width: 140px;
}

.cselect-trigger {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  background: var(--surface-hover);
  border: 1px solid var(--border);
  color: var(--text);
  border-radius: var(--radius-sm);
  padding: 10px 12px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition);
  text-align: left;
}

.cselect-trigger:hover { border-color: var(--border-hover); }

.cselect-open,
.cselect-trigger:focus-visible {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.25);
  outline: none;
}

.cselect-value {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cselect-arrow {
  font-size: 12px;
  color: var(--text-muted);
  transition: transform 0.2s ease;
}

.cselect-open .cselect-arrow {
  transform: rotate(180deg);
  color: var(--primary);
}

.cselect-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 100;
  background: #14161b;
  border: 1px solid var(--border-hover);
  border-radius: var(--radius-sm);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
  padding: 6px;
  max-height: 260px;
  overflow-y: auto;
  animation: dropIn 0.16s cubic-bezier(0.4, 0, 0.2, 1);
}

[data-theme="light"] .cselect-menu,
[data-theme="solarized"] .cselect-menu {
  background: var(--surface);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
}

@keyframes dropIn {
  from { opacity: 0; transform: translateY(-6px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.cselect-option {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: none;
  color: var(--text);
  padding: 8px 10px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  text-align: left;
  transition: background var(--transition), color var(--transition), transform var(--transition);
}

.cselect-option:hover {
  background: rgba(99, 102, 241, 0.16);
  color: var(--text);
}

.cselect-option:active { transform: scale(0.98); }

.cselect-selected {
  background: rgba(99, 102, 241, 0.22);
  color: var(--primary);
  font-weight: 600;
}

.cselect-check {
  color: var(--primary);
  font-weight: 800;
}

.cselect-menu::-webkit-scrollbar { width: 8px; }
.cselect-menu::-webkit-scrollbar-track { background: transparent; }
.cselect-menu::-webkit-scrollbar-thumb {
  background: rgba(99, 102, 241, 0.45);
  border-radius: 99px;
  border: 2px solid var(--surface);
}

.cselect-menu::-webkit-scrollbar-thumb:hover {
  background: rgba(99, 102, 241, 0.75);
}

/* ===== Task List ===== */
.task-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 12px;
}

.task-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px;
  transition: border-color var(--transition);
}

.task-card:hover { border-color: var(--border-hover); }
.task-done { opacity: 0.65; border-color: rgba(16, 185, 129, 0.3); }
.task-failed { border-color: rgba(239, 68, 68, 0.3); }

.task-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 6px;
}

.task-title { font-size: 16px; font-weight: 600; }

.badge {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  padding: 3px 8px;
  border-radius: 99px;
}

.badge-planned { background: rgba(99, 102, 241, 0.15); color: var(--primary); }
.badge-done { background: rgba(16, 185, 129, 0.15); color: #10b981; }
.badge-failed { background: rgba(239, 68, 68, 0.15); color: #ef4444; }

.task-meta {
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: 12px;
}

.task-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}

.fail-box {
  background: rgba(239, 68, 68, 0.06);
  border: 1px solid rgba(239, 68, 68, 0.2);
  border-radius: var(--radius-sm);
  padding: 12px;
  display: grid;
  gap: 10px;
  margin-top: 10px;
}

.task-fail-reason {
  margin-top: 8px;
  font-size: 13px;
  color: #ef4444;
  background: rgba(239, 68, 68, 0.08);
  padding: 6px 10px;
  border-radius: 8px;
  display: inline-block;
}

.task-note {
  margin-top: 8px;
  font-size: 13px;
  color: var(--text-dim);
  background: var(--surface-hover);
  padding: 6px 10px;
  border-radius: 8px;
  display: inline-block;
}

.task-delete { margin-top: 10px; font-size: 12px; }

.timer-text {
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  color: var(--primary);
  font-size: 14px;
}

/* ===== Empty ===== */
.empty {
  text-align: center;
  padding: 48px 16px;
  color: var(--text-muted);
}

.empty-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-dim);
  margin: 0 0 6px;
}

.empty-sub { margin: 0; font-size: 13px; }

/* ===== Advice ===== */
.advice {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px 20px;
  margin-bottom: 20px;
}

.advice-title {
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--primary);
  margin-bottom: 8px;
}

.advice p { margin: 0 0 8px; font-size: 14px; }
.advice ul { margin: 0; padding-left: 18px; font-size: 13px; color: var(--text-dim); }
.advice li { margin-bottom: 4px; }

.advice-streak {
  margin-top: 8px !important;
  padding-top: 8px;
  border-top: 1px dashed var(--border);
  font-size: 13px;
  color: var(--warning) !important;
  font-weight: 600;
}

/* ===== Quests / Goal / Achievements ===== */
.quests-title,
.goal-title,
.achievements-title {
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--text-dim);
  margin-bottom: 12px;
}

.quests-list { display: grid; gap: 8px; }

.quest-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  background: var(--surface-hover);
  border: 1px solid var(--border);
  font-size: 13px;
}

.quest-done {
  border-color: rgba(16, 185, 129, 0.4);
  background: rgba(16, 185, 129, 0.08);
}

.quest-progress { font-weight: 700; color: var(--text-dim); }

.goal-form {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}

.goal-progress-text {
  font-size: 13px;
  color: var(--text-dim);
  margin-bottom: 8px;
}

.achievements-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 10px;
}

@media (min-width: 800px) {
  .achievements-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.ach-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface-hover);
  opacity: 0.6;
  transition: all var(--transition);
}

.ach-unlocked {
  opacity: 1;
  border-color: rgba(99, 102, 241, 0.45);
  background: rgba(99, 102, 241, 0.1);
}

.ach-icon {
  font-size: 22px;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: var(--border);
  flex-shrink: 0;
}

.ach-content { flex: 1; }

.ach-name {
  font-size: 14px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 2px;
}

.ach-desc { font-size: 12px; color: var(--text-muted); }

.ach-status {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  padding: 3px 8px;
  border-radius: 99px;
  background: var(--border);
  color: var(--text-muted);
  white-space: nowrap;
}

.ach-unlocked .ach-status {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}

/* ===== Bosses ===== */
.boss-panel {
  display: grid;
  gap: 14px;
  margin-bottom: 20px;
}

.boss-card {
  background: var(--surface);
  border: 1px solid rgba(239, 68, 68, 0.35);
  border-radius: var(--radius);
  padding: 18px 20px;
  box-shadow: 0 4px 20px rgba(239, 68, 68, 0.08);
}

.boss-defeated {
  border-color: rgba(16, 185, 129, 0.45);
  box-shadow: 0 4px 20px rgba(16, 185, 129, 0.12);
}

.boss-rage {
  border-color: rgba(239, 68, 68, 0.8);
  box-shadow: 0 0 24px rgba(239, 68, 68, 0.35);
}

.boss-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
  flex-wrap: wrap;
  gap: 8px;
}

.boss-title {
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  color: #f87171;
  letter-spacing: 0.5px;
}

.boss-defeated .boss-title { color: #34d399; }

.boss-name {
  font-size: 16px;
  font-weight: 800;
  color: var(--text);
}

.boss-desc {
  font-size: 13px;
  color: var(--text-dim);
  margin-bottom: 12px;
}

.boss-rage-tag {
  color: #f87171;
  font-weight: 700;
  animation: pulseRage 1s infinite alternate;
}

@keyframes pulseRage {
  from { opacity: 0.5; }
  to { opacity: 1; }
}

.boss-hp-bar {
  height: 10px;
  background: var(--surface-hover);
  border-radius: 99px;
  overflow: hidden;
  margin-bottom: 8px;
}

.boss-hp-fill {
  height: 100%;
  background: linear-gradient(90deg, #ef4444, #f97316);
  border-radius: 99px;
  transition: width 0.4s ease;
}

.boss-defeated .boss-hp-fill {
  background: linear-gradient(90deg, #10b981, #34d399);
}

.boss-footer {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-dim);
  font-weight: 600;
}

/* ===== CheckIn ===== */
.checkin-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 14px 18px;
  margin-bottom: 20px;
}

.checkin-title {
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--primary);
  margin-bottom: 8px;
}

.checkin-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.checkin-done { font-size: 13px; color: var(--text-dim); }

/* ===== Shop / Skills / Chronicle / Tomorrow / Pomodoro ===== */
.shop-card,
.skills-card,
.chronicle-card,
.tomorrow-card,
.pomodoro-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px 20px;
  margin-bottom: 20px;
}

.shop-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.shop-title,
.skills-title,
.chronicle-title,
.tomorrow-title,
.pomodoro-title {
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--text-dim);
}

.shop-coins { font-weight: 800; color: var(--warning); }

.shop-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
}

.shop-item {
  background: var(--surface-hover);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 14px;
  display: grid;
  gap: 6px;
}

.shop-name { font-weight: 700; font-size: 14px; }
.shop-desc { font-size: 12px; color: var(--text-muted); }

.skills-grid {
  display: grid;
  gap: 16px;
  margin-top: 12px;
}

.skill-branch { display: grid; gap: 8px; }

.skill-branch-title {
  font-size: 14px;
  font-weight: 700;
}

.skill-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  background: var(--surface-hover);
  border: 1px solid var(--border);
}

.skill-learned {
  border-color: rgba(16, 185, 129, 0.4);
  background: rgba(16, 185, 129, 0.08);
}

.skill-name { font-weight: 700; font-size: 13px; }
.skill-desc { font-size: 12px; color: var(--text-muted); }

.chronicle-list {
  list-style: none;
  padding: 0;
  margin: 10px 0 0;
  display: grid;
  gap: 6px;
  max-height: 320px;
  overflow-y: auto;
}

.chronicle-item {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--surface-hover);
  font-size: 13px;
}

.chronicle-icon { font-size: 16px; }
.chronicle-text { flex: 1; }
.chronicle-date {
  font-size: 11px;
  color: var(--text-muted);
  white-space: nowrap;
}

.chronicle-fail { border-left: 3px solid #ef4444; }
.chronicle-done { border-left: 3px solid #10b981; }
.chronicle-achievement { border-left: 3px solid #f59e0b; }
.chronicle-shop { border-left: 3px solid var(--primary); }
.chronicle-skill { border-left: 3px solid #14b8a6; }
.chronicle-boss { border-left: 3px solid #f97316; }

.chronicle-empty {
  font-size: 13px;
  color: var(--text-muted);
  margin-top: 8px;
}

.tomorrow-list {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 10px;
}

.tomorrow-item {
  background: var(--surface-hover);
  border: 1px solid var(--border);
  border-radius: 99px;
  padding: 6px 14px;
  font-size: 13px;
  cursor: pointer;
  color: var(--text);
  transition: all var(--transition);
}

.tomorrow-item:hover { border-color: var(--primary); }

.tomorrow-active {
  background: rgba(99, 102, 241, 0.2);
  border-color: var(--primary);
  color: var(--primary);
}

.pomodoro-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.pomodoro-info { font-size: 13px; color: var(--text-dim); }

.pomodoro-ring {
  position: relative;
  width: 160px;
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pomodoro-time {
  position: absolute;
  font-size: 28px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.pomodoro-controls { display: flex; gap: 8px; }
.pomodoro-cycles { font-size: 12px; color: var(--text-muted); }

/* ===== Weekly Challenge ===== */
.challenge-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px 20px;
  margin-bottom: 20px;
}

.challenge-done {
  border-color: rgba(16, 185, 129, 0.45);
  background: rgba(16, 185, 129, 0.06);
}

.challenge-title {
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--text-dim);
  margin-bottom: 6px;
}

.challenge-label { font-size: 14px; font-weight: 600; margin-bottom: 10px; }

.challenge-footer {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-dim);
  margin-top: 6px;
}

/* ===== Focus Mode ===== */
.focus-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(6px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.focus-box {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 24px;
  max-width: 560px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
}

.focus-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.focus-sub {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 16px;
}

.focus-empty { font-size: 13px; color: var(--text-muted); }

.focus-task {
  background: var(--surface-hover);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 12px;
  margin-bottom: 10px;
  display: grid;
  gap: 8px;
}

.focus-actions { display: flex; gap: 8px; }
.focus-fail { display: grid; gap: 8px; }

/* ===== Export ===== */
.export-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

/* ===== Retrospective ===== */
.retro { display: grid; gap: 20px; }

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.stat-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px;
  text-align: center;
}

.stat-value {
  font-size: 28px;
  font-weight: 800;
  color: var(--text);
  line-height: 1.1;
}

.stat-label {
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 4px;
  text-transform: uppercase;
}

.stat-success .stat-value { color: #10b981; }
.stat-danger .stat-value { color: #ef4444; }
.stat-primary .stat-value { color: var(--primary); }

.chart-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.chart-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px;
  min-height: 320px;
  display: flex;
  flex-direction: column;
}

.chart-card h3 {
  margin: 0 0 12px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-dim);
  text-transform: uppercase;
}

.chart-wide { grid-column: 1 / -1; }
.chart-empty { margin: auto; color: var(--text-muted); font-size: 13px; }

.recommendations {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px;
}

.recommendations h3 {
  margin: 0 0 12px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-dim);
  text-transform: uppercase;
}

.rec-item {
  padding: 10px 0;
  border-top: 1px solid var(--border);
}

.rec-item:first-of-type { border-top: none; }
.rec-item strong { font-size: 14px; color: #ef4444; }
.rec-item ul {
  margin: 6px 0 0;
  padding-left: 18px;
  font-size: 13px;
  color: var(--text-dim);
}

/* ===== Animations ===== */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ===== Mobile ===== */
@media (max-width: 700px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .chart-grid { grid-template-columns: 1fr; }
  .header { flex-direction: column; }
  .form-row > * { flex: 1 1 100%; }
  .tabs { width: 100%; }
  .tab { flex: 1; text-align: center; }
}
