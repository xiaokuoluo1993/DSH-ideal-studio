window.__ModuleLoader__.load({
  id: 'dsh-theme-liquid-glass',
  factory(require) {
    const React = require('react')

    // Dev-only: post a class-only DOM outline to the host probe route.
    const DEV_PROBE = false

    const tokens = {
      '--dsw-alias-bg-base': { light: '#E9ECF1', dark: '#0A0C0F' },
      '--dsw-alias-bg-layer-1': { light: 'rgba(255, 255, 255, 0.62)', dark: 'rgba(28, 31, 37, 0.62)' },
      '--dsw-alias-bg-layer-2': { light: 'rgba(255, 255, 255, 0.48)', dark: 'rgba(36, 40, 47, 0.55)' },
      '--dsw-alias-bg-overlay': { light: 'rgba(250, 251, 253, 0.72)', dark: 'rgba(26, 29, 35, 0.72)' },
      '--dsw-alias-border-l1': { light: 'rgba(16, 24, 40, 0.06)', dark: 'rgba(255, 255, 255, 0.08)' },
      '--dsw-alias-border-l2': { light: 'rgba(16, 24, 40, 0.11)', dark: 'rgba(255, 255, 255, 0.14)' },
      '--dsw-alias-brand-primary': { light: '#16181D', dark: '#F4F6FA' },
      '--dsw-alias-label-primary': { light: '#14171C', dark: '#F3F5F9' },
      '--dsw-alias-label-secondary': { light: '#5A616C', dark: '#A2A9B5' },
      '--dsw-alias-state-error-primary': { light: '#E0464B', dark: '#FF6B70' },
      '--dsw-alias-state-idle-primary': { light: '#A3A9B4', dark: '#6E7683' },
      '--dsw-alias-state-success-primary': { light: '#1F9D63', dark: '#5BD69A' },
      '--dsw-alias-state-warn-primary': { light: '#B8730D', dark: '#E8B45C' },
      '--dsw-specific-sidebar-fill': { light: 'rgba(255, 255, 255, 0.34)', dark: 'rgba(14, 16, 20, 0.42)' },
    }

    const css = `
/* ============================================================
   LIQUID GLASS - DeepSeek Harness
   One material, one accent, deep quiet.
   ============================================================ */

:root {
  --lg-ink: #16181d;
  --lg-ink-soft: #5a616c;
  --lg-rim: rgba(255, 255, 255, 0.86);
  --lg-rim-soft: rgba(255, 255, 255, 0.42);
  --lg-line: rgba(16, 24, 40, 0.07);
  --lg-shadow-lg: 0 32px 80px -32px rgba(16, 24, 40, 0.34), 0 10px 26px -18px rgba(16, 24, 40, 0.18);
  --lg-shadow-md: 0 18px 44px -24px rgba(16, 24, 40, 0.3), 0 4px 12px -8px rgba(16, 24, 40, 0.12);
  --lg-glass: rgba(255, 255, 255, 0.52);
  --lg-glass-strong: rgba(253, 254, 255, 0.74);
  --lg-mx: 50%;
  --lg-my: 0%;
  --lg-glow: 0;
  --lg-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --lg-iridescent: linear-gradient(120deg, #5b8def 0%, #a78bfa 34%, #f0a6c8 68%, #f5c08a 100%);

  /* larger, softer radius scale */
  --dsw-radius-xs: 6px;
  --dsw-radius-sm: 10px;
  --dsw-radius-md: 14px;
  --dsw-radius-lg: 20px;
  --dsw-radius-xl: 24px;
  --dsw-radius-panel: 30px;

  /* deeper, more diffuse elevation */
  --dsw-shadow-lv1: 0 2px 6px rgba(16, 24, 40, 0.05);
  --dsw-shadow-lv1-blur: 0 6px 16px rgba(16, 24, 40, 0.05);
  --dsw-shadow-lv2: 0 8px 24px -10px rgba(16, 24, 40, 0.14), 0 2px 8px rgba(16, 24, 40, 0.05);
  --dsw-shadow-lv3: 0 2px 6px rgba(16, 24, 40, 0.06), 0 20px 48px -16px rgba(16, 24, 40, 0.24);
  --dsw-menu-backdrop-filter: blur(24px) saturate(165%);
  --dsw-mask-blur: blur(8px);
}

body, body *:not(svg):not(svg *) {
  --dsw-elevation-stroke-color: rgba(255, 255, 255, 0.42);
  --dsw-elevation-stroke: 0 0 0 0.5px rgba(16, 24, 40, 0.08);
  --dsw-elevation-panel:
    0 0 0 0.5px rgba(16, 24, 40, 0.07),
    0 10px 30px -14px rgba(16, 24, 40, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 0.72);
  --dsw-elevation-prominent:
    0 0 0 0.5px rgba(16, 24, 40, 0.08),
    0 18px 44px -18px rgba(16, 24, 40, 0.26),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
  --dsw-elevation-soft:
    0 0 0 0.5px rgba(16, 24, 40, 0.06),
    0 8px 26px -16px rgba(16, 24, 40, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.66);
}

/* ---------- ground ---------- */

html {
  background: #e7eaf0;
}

body {
  --dsw-menu-surface-fill: rgba(250, 252, 255, 0.66);
}

body {
  font-family: -apple-system, "SF Pro Display", "SF Pro Text", "Segoe UI Variable Display",
    "Segoe UI", "HarmonyOS Sans SC", "PingFang SC", "Microsoft YaHei", "Helvetica Neue", sans-serif !important;
  --dsh-font-family-text-default: -apple-system, BlinkMacSystemFont, "Segoe UI", "HarmonyOS Sans SC",
    "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif !important;
  --dsw-font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "HarmonyOS Sans SC", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif !important;
  --dsh-font-family-code-default: "SF Mono", "JetBrains Mono", "Fira Code", Consolas, "Liberation Mono", Menlo,
    Courier, "HarmonyOS Sans SC", "PingFang SC", "Microsoft YaHei" !important;
  letter-spacing: -0.006em;
  background-color: #e8ecf3 !important;
  background-image:
    radial-gradient(1000px 680px at 12% -8%, rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0) 62%),
    radial-gradient(820px 640px at 94% 106%, rgba(150, 178, 230, 0.24), rgba(150, 178, 230, 0) 66%),
    linear-gradient(162deg, #f4f7fb 0%, #e7ecf3 58%, #dfe5ee 100%) !important;
  background-size: auto, auto, auto !important;
  background-attachment: fixed !important;
}

/* ---------- shell ---------- */

[class*="_frame"],
[class*="_centerCol"],
[class*="_mainPanel"],
[class*="_bottomRow"] {
  background: transparent !important;
}

[class*="_sidebarCol"] {
  margin: 10px 0 10px 10px !important;
  border-radius: 26px !important;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.54), rgba(240, 245, 252, 0.30)) !important;
  -webkit-backdrop-filter: blur(20px) saturate(165%);
  backdrop-filter: blur(20px) saturate(165%);
  border-right: 0 !important;
  overflow: hidden !important;
  box-shadow:
    0 0 0 0.5px rgba(16, 24, 40, 0.08),
    0 34px 76px -34px rgba(16, 24, 40, 0.42),
    0 10px 24px -16px rgba(16, 24, 40, 0.18),
    inset 0 1px 0 rgba(255, 255, 255, 0.94),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.5) !important;
}

[class*="_mainPanel"] {
  position: relative !important;
  margin: 10px 10px 10px 2px !important;
  border: 0 !important;
  border-radius: 30px !important;
  background: rgba(255, 255, 255, 0.72) !important;
  -webkit-backdrop-filter: blur(18px) saturate(150%);
  backdrop-filter: blur(18px) saturate(150%);
  box-shadow:
    0 0 0 0.5px rgba(16, 24, 40, 0.07),
    0 40px 90px -40px rgba(16, 24, 40, 0.45),
    0 14px 34px -22px rgba(16, 24, 40, 0.22),
    inset 0 1px 0 rgba(255, 255, 255, 0.92),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.5) !important;
  overflow: hidden !important;
}

/* pointer-following specular sheen */
[class*="_mainPanel"]::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 60;
  pointer-events: none;
  border-radius: inherit;
  background: radial-gradient(
    620px 340px at var(--lg-mx) var(--lg-my),
    rgba(255, 255, 255, 0.22),
    rgba(255, 255, 255, 0) 62%
  );
  opacity: var(--lg-glow);
  transition: opacity 900ms ease;
}

[class*="wtg9ga_root"] {
  background: transparent !important;
  width: 100% !important;
}

[class*="wtg9ga_newSession"] {
  background: rgba(255, 255, 255, 0.66) !important;
  border-radius: 999px !important;
  box-shadow:
    0 8px 20px -12px rgba(16, 24, 40, 0.28),
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.6) !important;
}

[class*="wtg9ga_panelRow"]:hover,
[class*="wtg9ga_panelEntryActive"] [class*="wtg9ga_panelRow"] {
  background: rgba(255, 255, 255, 0.46) !important;
}

[class*="wtg9ga_panelEntry"] {
  border-radius: 12px !important;
}

[class*="an3WzG_titleRow"] {
  font-weight: 600;
  letter-spacing: -0.012em;
}

pre {
  background: rgba(255, 255, 255, 0.52) !important;
  border: 0 !important;
  border-radius: 16px !important;
  box-shadow: inset 0 0 0 0.5px rgba(16, 24, 40, 0.08) !important;
}

/* the session view paints the base colour over the glass; lift it */
[class*="an3WzG_root"] {
  background: transparent !important;
}

[class*="an3WzG_composerSeat"] {
  background: none !important;
}

/* composer: a floating glass capsule */
[class*="GRgSLq_card"] {
  background: rgba(255, 255, 255, 0.46) !important;
  -webkit-backdrop-filter: blur(18px) saturate(150%) !important;
  backdrop-filter: blur(18px) saturate(150%) !important;
  border-radius: 28px !important;
  box-shadow:
    0 24px 56px -26px rgba(16, 24, 40, 0.38),
    0 6px 16px -10px rgba(16, 24, 40, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.55) !important;
}

[class*="GRgSLq_card"]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background:
    radial-gradient(210px 86px at 92% 58%, color-mix(in srgb, var(--lg-accent) 24%, transparent), transparent 72%),
    radial-gradient(190px 82px at 78% 44%, color-mix(in srgb, var(--lg-accent-2) 20%, transparent), transparent 72%),
    radial-gradient(170px 76px at 66% 68%, color-mix(in srgb, var(--lg-accent-3) 13%, transparent), transparent 72%),
    linear-gradient(135deg, rgba(255, 255, 255, 0.46) 0%, rgba(255, 255, 255, 0) 36%),
    linear-gradient(315deg, color-mix(in srgb, var(--lg-accent-2) 9%, transparent) 0%, rgba(255, 255, 255, 0) 42%);
}

[class*="GRgSLq_primary"] {
  background: var(--lg-ink) !important;
  color: #ffffff !important;
  box-shadow:
    0 12px 30px -8px rgba(110, 140, 240, 0.42),
    0 10px 24px -10px rgba(16, 24, 40, 0.65),
    inset 0 1px 0 rgba(255, 255, 255, 0.24) !important;
}

[class*="GRgSLq_primary"]:hover:not(:disabled) {
  background: #24272e !important;
}

[class*="an3WzG_header"] {
  margin: 10px 12px 0 !important;
  border: 0 !important;
  border-radius: 999px !important;
  background: rgba(255, 255, 255, 0.32) !important;
  -webkit-backdrop-filter: blur(14px) saturate(150%);
  backdrop-filter: blur(14px) saturate(150%);
  box-shadow:
    0 14px 34px -22px rgba(16, 24, 40, 0.34),
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.46) !important;
}

/* ---------- surfaces: menus, dialogs, tooltips ---------- */

[role="menu"],
[role="listbox"],
[role="dialog"],
[class*="_dialog"],
[class*="_menu"],
[data-menu-material] {
  background: var(--lg-glass-strong) !important;
  -webkit-backdrop-filter: blur(24px) saturate(165%) !important;
  backdrop-filter: blur(24px) saturate(165%) !important;
  border: 0 !important;
  border-radius: 22px !important;
  box-shadow:
    0 26px 64px -20px rgba(16, 24, 40, 0.32),
    0 3px 10px -4px rgba(16, 24, 40, 0.10),
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.42) !important;
}

[role="menuitem"],
[role="option"] {
  border-radius: 12px !important;
}

[role="dialog"] [role="button"],
[role="menu"] [role="button"] {
  border-radius: 999px !important;
}

/* tooltips stay dark smoked glass — the app's label token is near-white */
[role="tooltip"] {
  background: rgba(28, 32, 38, 0.88) !important;
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
  color: var(--dsw-alias-tooltip-label) !important;
  border-radius: 12px !important;
  padding: 5px 10px !important;
  font-size: 12px !important;
  line-height: 18px !important;
  box-shadow:
    0 16px 36px -14px rgba(0, 0, 0, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.14),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.08) !important;
}

/* ---------- controls ---------- */

button,
[role="button"],
[role="tab"] {
  border-radius: 999px !important;
  transition:
    transform 220ms var(--lg-ease),
    background-color 200ms var(--lg-ease),
    box-shadow 220ms var(--lg-ease),
    border-color 200ms var(--lg-ease);
}

@media (hover: hover) {
  button:not(:disabled):hover,
  [role="button"]:hover,
  [role="tab"]:hover {
    transform: translateY(-1px);
  }
}

button:not(:disabled):active,
[role="button"]:active,
[role="tab"]:active {
  transform: scale(0.975);
}

input,
textarea {
  border-radius: 12px !important;
}

/* ---------- conversation ---------- */

[class*="_bubble"]:not([role="tooltip"]) {
  border: 0 !important;
  border-radius: 20px !important;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.80), rgba(238, 243, 255, 0.64)) !important;
  box-shadow:
    0 10px 26px -18px rgba(16, 24, 40, 0.24),
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.5) !important;
}

[class*="userBubble"],
[class*="UserBubble"],
[data-role="user"] [class*="_bubble"]:not([role="tooltip"]) {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.72), rgba(235, 240, 252, 0.62)) !important;
}

/* brand sits neutral at rest (accent shows only on hover, see v1.11 rule) */
[class*="brandMark"],
[class*="brandIdentity"] {
  filter: none;
}

/* ---------- dark ---------- */

body[data-ds-dark-theme] {
  --dsw-menu-surface-fill: rgba(34, 38, 46, 0.68);
  background-color: #0a0c0f !important;
  background-image:
    radial-gradient(1000px 520px at 8% -10%, rgba(64, 78, 108, 0.30), rgba(64, 78, 108, 0) 62%),
    radial-gradient(900px 520px at 96% 108%, rgba(96, 78, 132, 0.26), rgba(96, 78, 132, 0) 62%),
    linear-gradient(155deg, #0c0e12 0%, #090a0d 60%, #0b0d11 100%) !important;
  background-size: auto, auto, auto !important;
}

body[data-ds-dark-theme] [class*="_sidebarCol"] {
  background: linear-gradient(180deg, rgba(22, 25, 31, 0.62), rgba(12, 14, 18, 0.32)) !important;
}

body[data-ds-dark-theme] [class*="_mainPanel"] {
  background: rgba(24, 27, 33, 0.55) !important;
  box-shadow:
    0 40px 90px -36px rgba(0, 0, 0, 0.9),
    0 10px 26px -18px rgba(0, 0, 0, 0.6),
    inset 0 1px 0 rgba(255, 255, 255, 0.10),
    inset 0 0 0 1px rgba(255, 255, 255, 0.06) !important;
}

body[data-ds-dark-theme] [class*="_mainPanel"]::after {
  background: radial-gradient(
    620px 340px at var(--lg-mx) var(--lg-my),
    rgba(255, 255, 255, 0.08),
    rgba(255, 255, 255, 0) 62%
  );
}

body[data-ds-dark-theme] header {
  border-bottom-color: rgba(255, 255, 255, 0.07) !important;
}

body[data-ds-dark-theme] [role="menu"],
body[data-ds-dark-theme] [role="listbox"],
body[data-ds-dark-theme] [role="dialog"],
body[data-ds-dark-theme] [class*="_dialog"],
body[data-ds-dark-theme] [class*="_menu"],
body[data-ds-dark-theme] [data-menu-material] {
  background: rgba(30, 33, 40, 0.74) !important;
  box-shadow:
    0 30px 70px -24px rgba(0, 0, 0, 0.85),
    0 4px 12px -6px rgba(0, 0, 0, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.10),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.08) !important;
}

body[data-ds-dark-theme] [class*="_bubble"]:not([role="tooltip"]) {
  background: rgba(255, 255, 255, 0.06) !important;
  box-shadow:
    0 10px 26px -20px rgba(0, 0, 0, 0.7),
    inset 0 1px 0 rgba(255, 255, 255, 0.10) !important;
}

body[data-ds-dark-theme] [class*="GRgSLq_card"] {
  background: rgba(31, 35, 42, 0.62) !important;
  box-shadow:
    0 26px 60px -26px rgba(0, 0, 0, 0.85),
    0 6px 18px -10px rgba(0, 0, 0, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.12),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.08) !important;
}

body[data-ds-dark-theme] [class*="GRgSLq_primary"] {
  background: #f4f6fa !important;
  color: #14161b !important;
  box-shadow:
    0 10px 30px -12px rgba(180, 200, 255, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.9) !important;
}

body[data-ds-dark-theme] [class*="GRgSLq_primary"]:hover:not(:disabled) {
  background: #e7eaf1 !important;
}

body[data-ds-dark-theme] [class*="userBubble"],
body[data-ds-dark-theme] [class*="UserBubble"],
body[data-ds-dark-theme] [data-role="user"] [class*="_bubble"]:not([role="tooltip"]) {
  background: linear-gradient(180deg, rgba(82, 98, 140, 0.42), rgba(58, 70, 104, 0.30)) !important;
}

/* ---------- preferences ---------- */

@media (prefers-reduced-transparency: reduce) {
  [class*="_mainPanel"],
  [class*="_sidebarCol"],
  [role="menu"],
  [role="dialog"] {
    background: #f7f8fa !important;
    -webkit-backdrop-filter: none !important;
    backdrop-filter: none !important;
  }
}

@media (prefers-reduced-motion: reduce) {
  [class*="_mainPanel"]::after {
    display: none;
  }
  button,
  [role="button"],
  [role="tab"] {
    transition: none;
  }
}

/* ---------- dock card: tokens, balance, sound ---------- */

.lg-dock {
  position: relative;
  width: 100%;
  max-width: var(--dsh-composer-card-max-width, 720px);
  margin: 8px auto 2px;
  padding: 0 var(--dsh-composer-side-clearance, 12px);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/*
 * Keep the glass detail card above the studio toolbar that shares this dock row.
 * Only an active dock needs its own stacking context: raising it permanently
 * would cover the toolbar's downward panels while the detail card is closed.
 */
.lg-dock:hover,
.lg-dock:focus-within,
.lg-dock[data-open="true"],
.lg-dock[data-panels-open="true"] {
  z-index: 80;
}

.lg-dock-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  min-height: 42px;
  padding: 5px 6px 5px 11px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.52);
  -webkit-backdrop-filter: blur(16px) saturate(145%);
  backdrop-filter: blur(16px) saturate(145%);
  box-shadow:
    0 12px 28px -20px rgba(16, 24, 40, 0.32),
    inset 0 1px 0 rgba(255, 255, 255, 0.92),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.52);
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
}

body[data-ds-dark-theme] .lg-dock-card {
  background: rgba(32, 36, 43, 0.62);
  box-shadow:
    0 14px 32px -22px rgba(0, 0, 0, 0.8),
    inset 0 1px 0 rgba(255, 255, 255, 0.10),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.07);
}

.lg-ring {
  flex: none;
  width: 22px;
  height: 22px;
  display: grid;
  place-items: center;
}

.lg-ring svg {
  width: 22px;
  height: 22px;
  transform: rotate(-90deg);
}

.lg-ring circle {
  fill: none !important;
  stroke-width: 2.6;
}

/* the dock card replaces the native token footer row */
[class*="hNGZaa_anchor"],
[class*="A6Bq1a_root"] {
  display: none !important;
}

.lg-ring .lg-ring-track {
  stroke: rgba(16, 24, 40, 0.12);
}

.lg-ring .lg-ring-fill {
  stroke: var(--lg-ink);
  stroke-linecap: round;
  transition: stroke-dasharray 420ms var(--lg-ease), stroke 300ms ease;
}

body[data-ds-dark-theme] .lg-ring .lg-ring-track {
  stroke: rgba(255, 255, 255, 0.14);
}

.lg-dock-meta {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 7px;
  min-width: 0;
  cursor: pointer;
  user-select: none;
}

.lg-dock-line {
  display: flex;
  align-items: baseline;
  gap: 6px;
  white-space: nowrap;
}

.lg-dock-strong {
  font-weight: 620;
  letter-spacing: -0.01em;
}

.lg-dock-muted {
  color: var(--dsw-alias-label-secondary);
  font-size: 10.5px;
  letter-spacing: 0.01em;
}

.lg-bar {
  display: flex;
  align-items: stretch;
  width: 92px;
  height: 4px;
  border-radius: 999px;
  overflow: hidden;
  background: rgba(16, 24, 40, 0.08);
}

.lg-bar > i {
  display: block;
  height: 100%;
}

.lg-bar-in {
  background: rgba(22, 24, 29, 0.62);
}

.lg-bar-cache {
  background: #7f9cf5;
}

.lg-bar-out {
  background: #e7a6c8;
}

.lg-dock-spacer {
  flex: 1;
  min-width: 8px;
}

.lg-sys {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-right: 2px;
  opacity: 0.86;
}

.lg-sys-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10px;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.lg-sys-label {
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.06em;
  opacity: 0.75;
}

.lg-sys-track {
  display: block;
  width: 26px;
  height: 3px;
  border-radius: 999px;
  background: rgba(16, 24, 40, 0.10);
  overflow: hidden;
}

.lg-sys-track i {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--lg-ink);
  transition: width 520ms var(--lg-ease), background 300ms ease;
}

.lg-sys-track i.lg-sys-hot {
  background: #c77b18;
}

.lg-sys-val {
  width: 24px;
  text-align: right;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}

body[data-ds-dark-theme] .lg-sys-track {
  background: rgba(255, 255, 255, 0.14);
}

body[data-ds-dark-theme] .lg-sys-track i {
  background: #e8ecf3;
}

.lg-dock-balance {
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.lg-dock-balance b {
  font-weight: 650;
  letter-spacing: -0.012em;
  font-size: 12.5px;
}

.lg-balance-stack {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1px;
  min-width: 0;
}

.lg-balance-row {
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.lg-spend-line {
  display: flex;
  align-items: baseline;
  gap: 3px;
  white-space: nowrap;
  font-size: 9.5px;
  line-height: 1.15;
  letter-spacing: 0.01em;
  color: var(--dsw-alias-label-secondary);
}

.lg-spend-line b {
  font-weight: 650;
  font-size: 10px;
  color: var(--lg-ink);
}

.lg-dock-topup {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  text-decoration: none;
  color: var(--dsw-alias-label-secondary);
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.55);
  box-shadow: inset 0 0 0 0.5px rgba(16, 24, 40, 0.08);
  font-size: 10.5px;
  transition: background 180ms ease, color 180ms ease;
}

.lg-dock-topup:hover {
  color: var(--lg-ink);
  background: #fff;
}

body[data-ds-dark-theme] .lg-dock-topup {
  background: rgba(255, 255, 255, 0.07);
  box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.10);
}

body[data-ds-dark-theme] .lg-dock-topup:hover {
  background: rgba(255, 255, 255, 0.14);
  color: #fff;
}

.lg-icon-btn {
  flex: none;
  width: 28px;
  height: 28px;
  border: 0;
  padding: 0;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: transparent;
  color: inherit;
  cursor: pointer;
  transition: background 180ms ease, transform 180ms var(--lg-ease);
}

.lg-icon-btn:hover {
  background: rgba(255, 255, 255, 0.6);
}

.lg-icon-btn:active {
  transform: scale(0.94);
}

body[data-ds-dark-theme] .lg-icon-btn:hover {
  background: rgba(255, 255, 255, 0.10);
}

.lg-detail {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  padding: 10px 12px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.40);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
  backdrop-filter: blur(14px) saturate(145%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.8),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.4);
}

body[data-ds-dark-theme] .lg-detail {
  background: rgba(30, 34, 41, 0.5);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.06);
}

.lg-dock-pop {
  position: absolute;
  left: 50%;
  bottom: calc(100% + 8px);
  width: min(480px, calc(100vw - 32px));
  box-sizing: border-box;
  padding: 11px 14px 10px;
  border-radius: 22px;
  background: rgba(253, 253, 255, 0.97);
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  box-shadow:
    0 24px 60px -20px rgba(16, 24, 40, 0.32),
    0 6px 18px -10px rgba(16, 24, 40, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.55);
  color: var(--dsw-alias-label-primary);
  font-size: 10.5px;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translate(-50%, 6px) scale(0.985);
  transform-origin: 50% 100%;
  transition: opacity 170ms ease, transform 200ms cubic-bezier(0.2, 0.7, 0.2, 1), visibility 0s linear 170ms;
  z-index: 45;
}

.lg-dock-pop::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -14px;
  height: 14px;
}

.lg-dock:hover .lg-dock-pop,
.lg-dock[data-open="true"] .lg-dock-pop {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translate(-50%, 0) scale(1);
  transition-delay: 0s, 0s, 0s;
}

.lg-dock[data-panels-open="true"] .lg-dock-pop {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

body[data-ds-dark-theme] .lg-dock-pop {
  background: rgba(28, 32, 38, 0.96);
  box-shadow:
    0 26px 54px -20px rgba(0, 0, 0, 0.8),
    inset 0 1px 0 rgba(255, 255, 255, 0.10),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.07);
}

.lg-pop-title {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 4px;
}

.lg-pop-title > span:first-child {
  font-size: 11.5px;
  font-weight: 650;
  letter-spacing: -0.01em;
}

.lg-pop-title-sub {
  font-size: 9px;
  color: var(--dsw-alias-label-secondary);
  opacity: 0.72;
}

.lg-pop-row {
  display: flex;
  align-items: baseline;
  gap: 7px;
  white-space: nowrap;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}

.lg-pop-context-pct {
  font-size: 15px;
  font-weight: 650;
  letter-spacing: -0.02em;
  color: var(--lg-ink);
}

.lg-pop-muted {
  color: var(--dsw-alias-label-secondary);
}

.lg-pop-right {
  margin-left: auto;
}

.lg-pop-label {
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--dsw-alias-label-secondary);
  opacity: 0.62;
}

.lg-pop-bar {
  width: 100%;
  height: 3px;
  margin: 4px 0 6px;
}

.lg-pop-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  margin: 2px 0 5px;
  padding: 6px 0;
  border-top: 1px solid rgba(16, 24, 40, 0.08);
  border-bottom: 1px solid rgba(16, 24, 40, 0.08);
}

body[data-ds-dark-theme] .lg-pop-grid {
  border-color: rgba(255, 255, 255, 0.10);
}

.lg-pop-item {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.lg-pop-item span {
  font-size: 9px;
  color: var(--dsw-alias-label-secondary);
}

.lg-pop-item b {
  font-size: 11.5px;
  font-weight: 620;
  font-variant-numeric: tabular-nums;
}

.lg-pop-foot {
  margin-top: 5px;
  font-size: 9px;
  color: var(--dsw-alias-label-secondary);
  opacity: 0.75;
}

.lg-detail-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.lg-detail-item span {
  font-size: 10px;
  letter-spacing: 0.02em;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}

.lg-detail-item b {
  font-size: 12.5px;
  font-weight: 620;
  letter-spacing: -0.01em;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.lg-sound-pop {
  position: absolute;
  right: 4px;
  bottom: calc(100% + 10px);
  width: 238px;
  padding: 12px 12px 10px;
  border-radius: 20px;
  background: rgba(252, 253, 255, 0.97) !important;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  box-shadow:
    0 26px 54px -22px rgba(16, 24, 40, 0.38),
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.55);
  z-index: 40;
}

body[data-ds-dark-theme] .lg-sound-pop {
  background: rgba(28, 32, 38, 0.96) !important;
  box-shadow:
    0 26px 54px -20px rgba(0, 0, 0, 0.8),
    inset 0 1px 0 rgba(255, 255, 255, 0.10),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.07);
}

.lg-sound-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: -0.01em;
  margin-bottom: 6px;
}

.lg-sound-range {
  width: 100%;
  margin: 2px 0 8px;
  accent-color: #16181d;
}

.lg-sound-foot {
  display: flex;
  justify-content: space-between;
  font-size: 10.5px;
  color: var(--dsw-alias-label-secondary);
  margin-bottom: 4px;
}

.lg-sound-boost {
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 0 0 5px;
  font-size: 10px;
  line-height: 1.35;
  letter-spacing: -0.005em;
  color: var(--dsw-alias-label-secondary);
}

.lg-sound-boost::before {
  content: "";
  flex: none;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--lg-accent);
  box-shadow: 0 0 6px var(--lg-accent);
}

.lg-cue-badge {
  display: inline-block;
  margin-left: 5px;
  padding: 1px 5px;
  border-radius: 999px;
  font-style: normal;
  font-size: 9px;
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: 0.02em;
  vertical-align: 1px;
  background: color-mix(in srgb, var(--lg-accent) 30%, transparent);
}

.lg-sound-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 0;
  border-top: 0.5px solid rgba(16, 24, 40, 0.06);
}

body[data-ds-dark-theme] .lg-sound-row {
  border-top-color: rgba(255, 255, 255, 0.07);
}

.lg-sound-row > span {
  flex: 1;
  font-size: 12px;
}

.lg-switch {
  flex: none;
  width: 32px;
  height: 18px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  position: relative;
  background: rgba(16, 24, 40, 0.16);
  cursor: pointer;
  transition: background 200ms ease;
}

.lg-switch[data-on="true"] {
  background: var(--lg-ink);
}

.lg-switch::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
  transition: transform 200ms var(--lg-ease);
}

.lg-switch[data-on="true"]::after {
  transform: translateX(14px);
}

.lg-sound-preview {
  flex: none;
  width: 22px;
  height: 22px;
  border: 0;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: rgba(16, 24, 40, 0.06);
  color: inherit;
  cursor: pointer;
}

.lg-sound-preview:hover {
  background: rgba(16, 24, 40, 0.12);
}

.lg-sound-sub {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--dsw-alias-label-secondary);
  margin: 10px 0 6px;
}

.lg-packs {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.lg-pack {
  border: 0;
  cursor: pointer;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
  background: rgba(16, 24, 40, 0.05);
  transition: background 180ms ease, color 180ms ease;
}

.lg-pack:hover {
  background: rgba(16, 24, 40, 0.1);
}

.lg-pack-tag {
  display: inline-block;
  margin-left: 4px;
  font-style: normal;
  font-size: 8.5px;
  font-weight: 650;
  letter-spacing: 0.02em;
  opacity: 0.76;
}

.lg-pack[data-on="true"] {
  background: var(--lg-ink);
  color: #fff;
}

body[data-ds-dark-theme] .lg-pack {
  background: rgba(255, 255, 255, 0.07);
}

body[data-ds-dark-theme] .lg-pack[data-on="true"] {
  background: #f4f6fa;
  color: #14161b;
}

.lg-pack-hint {
  font-size: 10px;
  color: var(--dsw-alias-label-secondary);
  margin-top: 5px;
  opacity: 0.8;
}

.lg-ver-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.lg-ver-current {
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.lg-ver-btn,
.lg-ver-restore {
  border: 0;
  cursor: pointer;
  border-radius: 999px;
  padding: 3px 9px;
  font-size: 10.5px;
  background: rgba(16, 24, 40, 0.06);
  color: var(--dsw-alias-label-secondary);
}

.lg-ver-btn:hover,
.lg-ver-restore:hover {
  background: rgba(16, 24, 40, 0.12);
  color: var(--lg-ink);
}

.lg-ver-list {
  margin-top: 6px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.lg-ver-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10.5px;
  color: var(--dsw-alias-label-secondary);
}

.lg-ver-name {
  font-variant-numeric: tabular-nums;
}

.lg-ver-tag {
  margin-left: auto;
  font-size: 10px;
  opacity: 0.7;
}

.lg-ver-restore {
  margin-left: auto;
}

.lg-verbtn {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: 0;
  cursor: pointer;
  border-radius: 999px;
  padding: 4px 9px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.02em;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary);
  background: transparent;
  transition: background 180ms ease, color 180ms ease;
}

.lg-verbtn:hover,
.lg-verbtn[aria-expanded="true"] {
  background: rgba(255, 255, 255, 0.72);
  color: var(--lg-ink);
}

.lg-verbtn-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: rgba(16, 24, 40, 0.32);
}

body[data-ds-dark-theme] .lg-verbtn:hover,
body[data-ds-dark-theme] .lg-verbtn[aria-expanded="true"] {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.lg-ver-pop {
  width: 278px;
}

.lg-ver-hero {
  font-size: 24px;
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin: 2px 0 8px;
  font-variant-numeric: tabular-nums;
}

.lg-ver-list {
  max-height: 216px;
  overflow-y: auto;
  margin-top: 4px;
  gap: 6px;
}

.lg-ver-row {
  padding: 4px 0;
}

.lg-ver-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.lg-ver-note {
  font-size: 10px;
  line-height: 14px;
  opacity: 0.72;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 165px;
}

.lg-ver-loading {
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
  padding: 6px 0;
}

.lg-ver-foot {
  margin-top: 8px;
  padding-top: 7px;
  border-top: 0.5px solid rgba(16, 24, 40, 0.08);
  font-size: 10px;
  line-height: 15px;
  color: var(--dsw-alias-label-secondary);
  opacity: 0.85;
}

.lg-ver-restore.lg-confirm {
  background: #e0464b !important;
  color: #fff !important;
}

body[data-ds-dark-theme] .lg-ver-foot {
  border-top-color: rgba(255, 255, 255, 0.1);
}

/* the popover may grow with packs + versions */
.lg-sound-pop {
  max-height: min(74vh, 620px);
  overflow-y: auto;
  width: 252px;
}

/* ---------- running aurora ---------- */

.GRgSLq_card::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background:
    radial-gradient(226px 136px at 84% 52%, color-mix(in srgb, var(--lg-accent) 22%, transparent), transparent 72%),
    radial-gradient(196px 118px at 68% 70%, color-mix(in srgb, var(--lg-accent-2) 18%, transparent), transparent 72%),
    radial-gradient(206px 128px at 90% 26%, color-mix(in srgb, var(--lg-accent-3) 16%, transparent), transparent 72%);
  background-size: 146% 146%, 138% 138%, 158% 158%;
  background-position: 82% 50%, 28% 50%, 96% 24%;
  transition: opacity 600ms ease;
}

body[data-lg-running="true"] .GRgSLq_card::after {
  opacity: 0.70;
}

body[data-lg-running="true"] .lg-ring-fill {
  animation: lg-pulse 1.8s ease-in-out 2;
}

@keyframes lg-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}

@media (prefers-reduced-motion: reduce) {
  body[data-lg-running="true"] .GRgSLq_card::after,
  body[data-lg-running="true"] .lg-ring-fill {
    animation: none;
  }
}

/* ============================================================
   plugin manager (V7pFBG_) + plugin market (nUhMVa_) skin
   ============================================================ */

[class~="nUhMVa_title"] {
  font-size: 20px !important;
  font-weight: 650 !important;
  letter-spacing: -0.02em !important;
  line-height: 28px !important;
}

[class~="nUhMVa_sub"] {
  font-size: 12.5px !important;
  color: var(--dsw-alias-label-secondary) !important;
}

[class~="nUhMVa_submitLink"] {
  color: var(--dsw-alias-label-secondary) !important;
  font-size: 12px !important;
}

[class~="nUhMVa_sponsorSlot"] {
  opacity: 0.72;
  transition: opacity 200ms ease;
}

[class~="nUhMVa_sponsorSlot"]:hover {
  opacity: 1;
}

[class~="nUhMVa_panelHost"] > [class~="nUhMVa_root"] {
  background: #ffffff !important;
  border-radius: 24px;
}

[class~="nUhMVa_head"] {
  background: #ffffff !important;
}

[class~="nUhMVa_stickyHead"] {
  background: #ffffff !important;
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  border-bottom: 0.5px solid rgba(16, 24, 40, 0.06);
  padding-top: 8px !important;
  padding-bottom: 4px !important;
}

[class~="nUhMVa_tabs"] {
  gap: 6px !important;
  margin-left: 0 !important;
}

[class~="nUhMVa_tab"] {
  padding: 5px 12px !important;
  border-radius: 999px !important;
  font-size: 13px !important;
  color: var(--dsw-alias-label-secondary) !important;
  transition: background 180ms ease, color 180ms ease, box-shadow 180ms ease;
}

[class~="nUhMVa_tab"]:hover {
  background: rgba(255, 255, 255, 0.45) !important;
  color: var(--lg-ink) !important;
}

[class~="nUhMVa_tab"][class~="nUhMVa_on"] {
  background: var(--lg-ink) !important;
  color: #fff !important;
  font-weight: 600 !important;
  box-shadow:
    0 10px 22px -12px rgba(16, 24, 40, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
}

[class~="nUhMVa_tab"][class~="nUhMVa_on"]::after {
  display: none !important;
}

[class~="nUhMVa_searchField"] .dqzJAG_wrap {
  height: 42px !important;
  border-radius: 999px !important;
  border: 0 !important;
  padding: 0 12px !important;
  background: rgba(255, 255, 255, 0.94) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    inset 0 0 0 1px rgba(16, 24, 40, 0.10),
    0 10px 24px -16px rgba(16, 24, 40, 0.30) !important;
}

[class~="nUhMVa_searchField"] input {
  height: 40px !important;
  border: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  color: var(--dsw-alias-label-primary) !important;
  font-size: 13px !important;
}

[class~="nUhMVa_searchField"] input::placeholder {
  color: var(--dsw-alias-label-secondary) !important;
  opacity: 0.82;
}

[class~="nUhMVa_cats"] {
  margin: 4px 0 2px !important;
}

[class~="nUhMVa_cats"] .a1E3zG_pill {
  border-radius: 999px !important;
  border: 0 !important;
  background: rgba(255, 255, 255, 0.92) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 0 0 0.5px rgba(16, 24, 40, 0.08) !important;
  padding: 4px 11px !important;
  font-size: 12px !important;
  color: var(--dsw-alias-label-secondary) !important;
}

[class~="nUhMVa_cats"] .a1E3zG_pill:hover {
  background: rgba(255, 255, 255, 0.72) !important;
  color: var(--lg-ink) !important;
}

[class~="nUhMVa_cats"] .a1E3zG_active {
  background: var(--lg-ink) !important;
  color: #fff !important;
  font-weight: 600 !important;
  box-shadow:
    0 8px 18px -10px rgba(16, 24, 40, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.16) !important;
}

[class~="nUhMVa_card"],
[class~="nUhMVa_recentTile"] {
  background: rgba(255, 255, 255, 0.52) !important;
  background-image: none !important;
  border: 0 !important;
  border-radius: 24px !important;
  box-shadow:
    0 22px 52px -30px rgba(16, 24, 40, 0.38),
    inset 0 1px 0 rgba(255, 255, 255, 0.92),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.5) !important;
  transition: transform 220ms var(--lg-ease), box-shadow 220ms ease, background 220ms ease !important;
}

[class~="nUhMVa_card"]:hover,
[class~="nUhMVa_recentTile"]:hover {
  background: rgba(255, 255, 255, 0.68) !important;
  background-image: none !important;
  transform: translateY(-2px);
  box-shadow:
    0 30px 60px -30px rgba(16, 24, 40, 0.42),
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.55) !important;
}

[class~="nUhMVa_desc"][class~="nUhMVa_descClamp"],
[class~="nUhMVa_desc"][class~="nUhMVa_descClamp3"] {
  -webkit-line-clamp: 2 !important;
  position: static !important;
  padding-bottom: 0 !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  overflow-wrap: anywhere;
}

[class~="nUhMVa_desc"][class~="nUhMVa_descClamp"]::after,
[class~="nUhMVa_desc"][class~="nUhMVa_descClamp3"]::after {
  content: none !important;
  display: none !important;
}

[class~="nUhMVa_card"] [class~="nUhMVa_desc"],
[class~="nUhMVa_recentTile"] [class~="nUhMVa_desc"],
[class~="nUhMVa_recentDesc"] {
  font-size: 12.5px !important;
  line-height: 19px !important;
  color: var(--dsw-alias-label-secondary) !important;
}

/* Keep each card a calm summary: the compatibility range and version/download/
   star stats are reference data, not the headline. Stats unfold on hover or
   keyboard focus; an incompatible host warning always stays visible. */
[class~="nUhMVa_card"] [class~="nUhMVa_hostRequirement"]:not([class~="nUhMVa_hostRequirementBad"]) {
  display: none !important;
}

[class~="nUhMVa_card"] [class~="nUhMVa_cardStats"] {
  max-height: 0 !important;
  margin-top: 0 !important;
  overflow: hidden;
  opacity: 0;
  transition: max-height 200ms var(--lg-ease), margin-top 200ms var(--lg-ease), opacity 160ms ease;
}

[class~="nUhMVa_card"]:hover [class~="nUhMVa_cardStats"],
[class~="nUhMVa_card"]:focus-within [class~="nUhMVa_cardStats"] {
  max-height: 24px !important;
  margin-top: 2px !important;
  opacity: 1;
}

[class~="nUhMVa_installBtn"] {
  border-radius: 999px !important;
  border: 0 !important;
  background: rgba(255, 255, 255, 0.7) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 0 0 0.5px rgba(16, 24, 40, 0.09),
    0 6px 14px -10px rgba(16, 24, 40, 0.3) !important;
  font-size: 12px !important;
  padding: 0 14px !important;
}

[class~="nUhMVa_installBtn"]:hover:not(:disabled) {
  background: var(--lg-ink) !important;
  color: #fff !important;
}

[class~="nUhMVa_cardShot"] {
  border: 0 !important;
  border-radius: 14px !important;
  box-shadow: inset 0 0 0 0.5px rgba(16, 24, 40, 0.08) !important;
}

[class~="nUhMVa_owner"],
[class~="nUhMVa_meta"],
[class~="nUhMVa_metaInline"] {
  color: var(--dsw-alias-label-secondary) !important;
}

[class~="nUhMVa_card"] [class~="nUhMVa_tag"] {
  border-radius: 999px !important;
  background: rgba(255, 255, 255, 0.52) !important;
  box-shadow: inset 0 0 0 0.5px rgba(16, 24, 40, 0.06) !important;
  font-size: 11px !important;
  padding: 2px 8px !important;
  color: var(--dsw-alias-label-secondary) !important;
}

/* plugin manager page */
[class~="V7pFBG_pageTitle"] {
  font-size: 22px !important;
  font-weight: 650 !important;
  letter-spacing: -0.02em !important;
}

[class~="V7pFBG_pageIntro"] {
  color: var(--dsw-alias-label-secondary) !important;
  font-size: 12.5px !important;
}

[class~="V7pFBG_sectionTitle"],
[class~="V7pFBG_groupTitle"] {
  font-size: 15px !important;
  font-weight: 600 !important;
  letter-spacing: -0.01em !important;
}

[class~="V7pFBG_row"] {
  border-bottom: 0 !important;
  border-radius: 16px !important;
  padding: 12px 12px !important;
  transition: background 180ms ease;
}

[class~="V7pFBG_row"]:hover {
  background: rgba(255, 255, 255, 0.45) !important;
}

[class~="V7pFBG_card"] {
  border-radius: 22px !important;
  transition: background 180ms ease;
}

[class~="V7pFBG_card"]:hover {
  background: rgba(255, 255, 255, 0.45) !important;
}

[class~="V7pFBG_cardDesc"] {
  color: var(--dsw-alias-label-secondary) !important;
}

/* discover / plugin market inside the plugin manager (m2i3Fa_) */
[class~="m2i3Fa_card"] {
  background: rgba(255, 255, 255, 0.52) !important;
  border: 0 !important;
  border-radius: 22px !important;
  box-shadow:
    0 18px 44px -28px rgba(16, 24, 40, 0.34),
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.5) !important;
}

[class~="m2i3Fa_card"]:hover {
  background: rgba(255, 255, 255, 0.68) !important;
}

[class~="m2i3Fa_description"] {
  display: -webkit-box !important;
  -webkit-box-orient: vertical !important;
  -webkit-line-clamp: 2 !important;
  overflow: hidden !important;
  color: var(--dsw-alias-label-secondary) !important;
}

body[data-ds-dark-theme] [class~="nUhMVa_card"],
body[data-ds-dark-theme] [class~="nUhMVa_recentTile"],
body[data-ds-dark-theme] [class~="m2i3Fa_card"] {
  background: rgba(32, 36, 44, 0.6) !important;
  box-shadow:
    0 22px 52px -30px rgba(0, 0, 0, 0.8),
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.07) !important;
}

body[data-ds-dark-theme] [class~="nUhMVa_tab"][class~="nUhMVa_on"] {
  background: var(--lg-accent-ink) !important;
  color: #fff !important;
}

body[data-ds-dark-theme] [class~="nUhMVa_panelHost"] > [class~="nUhMVa_root"],
body[data-ds-dark-theme] [class~="nUhMVa_head"],
body[data-ds-dark-theme] [class~="nUhMVa_stickyHead"] {
  background: #0f1217 !important;
}

body[data-ds-dark-theme] [class~="nUhMVa_cats"] .a1E3zG_pill {
  background: rgba(255, 255, 255, 0.10) !important;
  color: rgba(255, 255, 255, 0.82) !important;
  box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.12) !important;
}

body[data-ds-dark-theme] [class~="nUhMVa_cats"] .a1E3zG_active {
  background: var(--lg-accent-ink) !important;
  color: #fff !important;
}

body[data-ds-dark-theme] [class~="nUhMVa_searchField"] .dqzJAG_wrap {
  background: rgba(255, 255, 255, 0.08) !important;
}

body[data-ds-dark-theme] [class~="nUhMVa_searchField"] input {
  background: rgba(255, 255, 255, 0.08) !important;
}

body[data-ds-dark-theme] [class~="nUhMVa_installBtn"] {
  background: rgba(255, 255, 255, 0.1) !important;
}

/* ============================================================
   v1.6: dock groups, Pantone accent, living motion
   ============================================================ */

:root {
  --lg-accent: #85ced1;
  --lg-accent-ink: #1b8a92;
  --lg-accent-2: #9fa8ff;
  --lg-accent-3: #ffb7c9;
  --lg-accent-fill: var(--lg-accent-ink);
  --lg-accent-on: #fff;
  --lg-accent-dark-fill: var(--lg-accent);
  --lg-accent-dark-on: #062023;
}

.lg-group {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.lg-sep {
  flex: none;
  width: 1px;
  height: 20px;
  border-radius: 1px;
  background: rgba(16, 24, 40, 0.10);
  margin: 5px 1px 0;
  align-self: flex-start;
}

body[data-ds-dark-theme] .lg-sep {
  background: rgba(255, 255, 255, 0.12);
}

.lg-group-label {
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--dsw-alias-label-secondary);
  opacity: 0.62;
  white-space: nowrap;
}

.lg-ring-fill {
  stroke: var(--lg-accent-ink) !important;
  animation: lg-breathe 4.8s ease-in-out infinite;
}

.lg-dock-strong {
  color: var(--lg-accent-ink);
}

.lg-verbtn-dot {
  background: var(--lg-accent) !important;
  box-shadow: 0 0 0 1.5px color-mix(in srgb, var(--lg-accent) 26%, transparent);
}

.lg-dock-topup:hover {
  color: var(--lg-accent-ink);
}

@keyframes lg-breathe {
  0%, 100% { opacity: 0.82; }
  50% { opacity: 1; }
}

body[data-lg-running="true"] .lg-accentbtn-dot {
  animation: lg-breathe 1.6s ease-in-out 2;
}

.lg-accentbtn {
  flex: none;
  width: 28px;
  height: 28px;
  border: 0;
  padding: 0;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: transparent;
  cursor: pointer;
  transition: background 180ms ease, transform 180ms var(--lg-ease);
}

.lg-accentbtn:hover {
  background: rgba(255, 255, 255, 0.6);
}

.lg-accentbtn[aria-expanded="true"] {
  background: rgba(255, 255, 255, 0.72);
}

.lg-accentbtn:active {
  transform: scale(0.94);
}

.lg-accentbtn-dot {
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: var(--lg-accent);
  box-shadow:
    inset 0 0 0 1px rgba(16, 24, 40, 0.14),
    0 0 0 2px color-mix(in srgb, var(--lg-accent) 22%, transparent);
}

body[data-ds-dark-theme] .lg-accentbtn:hover {
  background: rgba(255, 255, 255, 0.1);
}

body[data-ds-dark-theme] .lg-accentbtn[aria-expanded="true"] {
  background: rgba(255, 255, 255, 0.14);
}

.lg-accent-pop {
  width: 268px;
}

.lg-accent-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 2px;
}

.lg-accent-item {
  display: flex;
  align-items: center;
  gap: 10px;
  border: 0;
  background: transparent;
  cursor: pointer;
  padding: 6px 8px;
  border-radius: 14px;
  text-align: left;
  color: inherit;
  transition: background 180ms ease;
}

.lg-accent-item:hover {
  background: rgba(16, 24, 40, 0.05);
}

.lg-accent-item[data-on="true"] {
  background: rgba(16, 24, 40, 0.06);
}

.lg-accent-swatch {
  flex: none;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  box-shadow:
    inset 0 0 0 1px rgba(16, 24, 40, 0.12),
    0 2px 6px -2px rgba(16, 24, 40, 0.25);
}

.lg-accent-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.lg-accent-text b {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.lg-accent-text span {
  font-size: 10px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.lg-accent-item::after {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: transparent;
  flex: none;
}

.lg-accent-item[data-on="true"]::after {
  background: var(--lg-accent-ink);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--lg-accent) 30%, transparent);
}

body[data-ds-dark-theme] .lg-accent-item:hover {
  background: rgba(255, 255, 255, 0.06);
}

body[data-ds-dark-theme] .lg-accent-item[data-on="true"] {
  background: rgba(255, 255, 255, 0.09);
}

/* accent reaches the market's active controls */
[class~="nUhMVa_root"] {
  /* dshmarket paints links, hover outlines and badges with these two tokens.
     Re-point them to the active theme accent only inside the market, leaving
     the quieter ink brand used by the rest of DSH untouched. */
  --dsw-alias-brand-primary: var(--lg-accent-ink) !important;
  --dsw-alias-state-business-primary: var(--lg-accent-ink) !important;
}

[class~="nUhMVa_tab"][class~="nUhMVa_on"] {
  background: var(--lg-accent-ink) !important;
}

[class~="nUhMVa_cats"] .a1E3zG_active {
  background: var(--lg-accent-ink) !important;
}

[class~="nUhMVa_installBtn"]:hover:not(:disabled) {
  background: var(--lg-accent-ink) !important;
}

@media (prefers-reduced-motion: reduce) {
  .lg-ring-fill,
  body[data-lg-running="true"] .lg-ring-fill,
  body[data-lg-running="true"] .lg-accentbtn-dot {
    animation: none;
  }
}

/* ============================================================
   v1.7: one-hue context bar + a wider accent presence
   ============================================================ */

/* composition bar: three shades of the accent, no second bright hue */
.lg-bar .lg-bar-in {
  background: color-mix(in srgb, var(--lg-accent-ink) 30%, transparent) !important;
}

.lg-bar .lg-bar-cache {
  background: var(--lg-accent-ink) !important;
}

.lg-bar .lg-bar-out {
  background: color-mix(in srgb, var(--lg-accent-ink) 15%, transparent) !important;
}

/* the primary action carries the accent */
[class*="GRgSLq_primary"] {
  background: var(--lg-accent-fill) !important;
  color: var(--lg-accent-on) !important;
  box-shadow:
    0 12px 30px -8px color-mix(in srgb, var(--lg-accent-fill) 50%, transparent),
    0 10px 24px -10px rgba(16, 24, 40, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.28) !important;
}

[class*="GRgSLq_primary"]:hover:not(:disabled) {
  background: color-mix(in srgb, var(--lg-accent-fill) 82%, #000) !important;
}

body[data-ds-dark-theme] [class*="GRgSLq_primary"] {
  background: var(--lg-accent-dark-fill) !important;
  color: var(--lg-accent-dark-on) !important;
}

body[data-ds-dark-theme] [class*="GRgSLq_primary"]:hover:not(:disabled) {
  background: color-mix(in srgb, var(--lg-accent-dark-fill) 82%, #fff) !important;
}

/* pointer sheen picks up the accent */
[class*="_mainPanel"]::after {
  background: radial-gradient(
    620px 340px at var(--lg-mx) var(--lg-my),
    color-mix(in srgb, var(--lg-accent) 15%, transparent),
    transparent 62%
  ) !important;
}

/* brand: the accent wash + halo only appear while hovering the logo */
[class*="brandIdentity"] {
  border-radius: 14px;
  transition: background 260ms ease, box-shadow 260ms ease, filter 260ms ease;
}

[class*="brandIdentity"]:hover,
[class*="brandIdentity"]:focus-visible {
  background: color-mix(in srgb, var(--lg-accent) 15%, transparent) !important;
  box-shadow: 0 10px 26px -18px color-mix(in srgb, var(--lg-accent) 55%, transparent);
  filter: drop-shadow(0 6px 18px color-mix(in srgb, var(--lg-accent) 42%, transparent));
}

/* sound panel controls follow the accent too */
.lg-switch[data-on="true"] {
  background: var(--lg-accent-ink) !important;
}

.lg-pack[data-on="true"] {
  background: var(--lg-accent-ink) !important;
  color: #fff !important;
}

.lg-verbtn:hover,
.lg-verbtn[aria-expanded="true"] {
  color: var(--lg-accent-ink) !important;
}

/* top-up pill + active sidebar entry */
.lg-dock-topup {
  color: var(--lg-accent-ink) !important;
}

.lg-dock-topup:hover {
  background: color-mix(in srgb, var(--lg-accent) 18%, #fff) !important;
}

[class~="wtg9ga_panelEntryActive"] {
  background: color-mix(in srgb, var(--lg-accent-ink) 9%, transparent) !important;
  box-shadow: inset 2px 0 0 var(--lg-accent-ink);
}

/* ============================================================
   v1.8: brand / tech accents + typing shimmer
   ============================================================ */

.lg-accent-group {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.05em;
  color: var(--dsw-alias-label-secondary);
  opacity: 0.75;
  padding: 8px 8px 3px;
}

.lg-accent-list {
  max-height: 330px;
  overflow-y: auto;
  padding-right: 2px;
}

body[data-lg-typing="true"] .GRgSLq_card::before {
  animation: lg-typing 1.2s ease-out 1;
}

@keyframes lg-typing {
  0%, 100% {
    opacity: 0.95;
  }
  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  body[data-lg-typing="true"] .GRgSLq_card::before {
    animation: none;
  }
}

/* ============================================================
   v1.11: the Windows collapse toggle moves beside the logo
   (the app's fixed top-left seat overlapped the wordmark)
   ============================================================ */

html[data-windows-titlebar] [class*="wtg9ga_root"]:not([class*="wtg9ga_collapsed"]) [class*="wtg9ga_logoRow"] [class*="wtg9ga_toggle"] {
  position: static !important;
  top: auto !important;
  left: auto !important;
  z-index: 1 !important;
  -webkit-app-region: no-drag !important;
}

/* ============================================================
   v1.12: a visible "restore sidebar" button on the collapsed rail
   ============================================================ */

.lg-restore {
  display: none;
  position: fixed;
  left: 10px;
  top: 70px;
  z-index: 9990;
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  border-radius: 12px;
  background: color-mix(in srgb, var(--lg-accent) 26%, #fff);
  color: var(--lg-accent-ink);
  box-shadow:
    0 8px 18px -12px color-mix(in srgb, var(--lg-accent-ink) 55%, transparent),
    inset 0 0 0 1px color-mix(in srgb, var(--lg-accent) 36%, transparent);
  cursor: pointer;
  transition: background 180ms ease, transform 180ms ease;
  font-family: inherit;
}

html[data-windows-titlebar]:has([data-sidebar-collapsed='true']) .lg-restore {
  display: inline-flex;
}

.lg-restore:hover {
  background: color-mix(in srgb, var(--lg-accent) 42%, #fff);
}

.lg-restore:active {
  transform: scale(0.94);
}

.lg-restore:focus-visible {
  outline: 2px solid var(--lg-accent-ink);
  outline-offset: 2px;
}

.lg-restore svg {
  display: block;
}

.lg-restore-label {
  display: none;
  position: absolute;
  left: calc(100% + 8px);
  top: 50%;
  transform: translateY(-50%);
  padding: 6px 10px;
  border-radius: 10px;
  background: rgba(22, 24, 29, 0.86);
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  pointer-events: none;
  box-shadow: 0 8px 20px -12px rgba(0, 0, 0, 0.5);
}

.lg-restore:hover .lg-restore-label,
.lg-restore:focus-visible .lg-restore-label {
  display: block;
}

body[data-ds-dark-theme] .lg-restore {
  background: color-mix(in srgb, var(--lg-accent-ink) 34%, #11151a);
  color: #fff;
}

/* ============================================================
   v1.13: shortcut settings, low-balance cue, live network speed
   ============================================================ */

.lg-shortcut-pop {
  width: 318px;
}

.lg-sc-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 2px;
}

.lg-sc-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lg-sc-label {
  flex: 1;
  min-width: 0;
  font-size: 12px;
  font-weight: 500;
}

.lg-sc-key {
  flex: none;
  height: 26px;
  padding: 0 9px;
  border: 0;
  border-radius: 9px;
  background: rgba(16, 24, 40, 0.06);
  color: inherit;
  font: inherit;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
  cursor: pointer;
  white-space: nowrap;
}

.lg-sc-key:hover {
  background: rgba(16, 24, 40, 0.1);
}

.lg-sc-key.lg-sc-recording {
  background: color-mix(in srgb, var(--lg-accent) 30%, transparent);
  box-shadow: inset 0 0 0 1px var(--lg-accent-ink);
  color: var(--lg-accent-ink);
}

.lg-sc-key.lg-sc-empty {
  color: var(--dsw-alias-label-secondary);
}

.lg-sc-clear {
  flex: none;
  width: 22px;
  height: 22px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  font-size: 14px;
  line-height: 1;
}

.lg-sc-clear:hover {
  background: rgba(16, 24, 40, 0.06);
}

.lg-sc-note {
  margin-top: 10px;
  font-size: 10px;
  line-height: 1.5;
  color: var(--dsw-alias-label-secondary);
}

.lg-sc-fixed {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid rgba(16, 24, 40, 0.07);
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
}

.lg-sc-fixed b {
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
  font-size: 11px;
}

.lg-linkbtn {
  margin-top: 8px;
  padding: 4px 0;
  border: 0;
  background: transparent;
  color: var(--lg-accent-ink);
  font: inherit;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

body[data-ds-dark-theme] .lg-sc-key {
  background: rgba(255, 255, 255, 0.08);
}

body[data-ds-dark-theme] .lg-sc-key:hover {
  background: rgba(255, 255, 255, 0.14);
}

body[data-ds-dark-theme] .lg-sc-clear:hover {
  background: rgba(255, 255, 255, 0.08);
}

body[data-ds-dark-theme] .lg-sc-fixed {
  border-top-color: rgba(255, 255, 255, 0.1);
}

.lg-cue-note {
  margin-top: 2px;
  margin-bottom: 6px;
  font-size: 10px;
  line-height: 1.4;
  color: var(--dsw-alias-label-secondary);
  opacity: 0.8;
}

.lg-sys-stack {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.lg-sys-stack .lg-sys {
  margin-right: 0;
}

.lg-net {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 9px;
  line-height: 1.25;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  opacity: 0.88;
}

.lg-net-item {
  display: inline-flex;
}

.lg-group-sys .lg-sys {
  gap: 8px;
}

.lg-group-sys .lg-sys-track {
  width: 22px;
}

.lg-global-wrap {
  margin: 4px 0 2px;
}

.lg-global-key {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 44px;
  border: 0;
  border-radius: 12px;
  background: color-mix(in srgb, var(--lg-accent) 18%, rgba(255, 255, 255, 0.5));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lg-accent) 30%, transparent);
  color: var(--lg-accent-ink);
  font: inherit;
  font-size: 16px;
  font-weight: 650;
  letter-spacing: 0.04em;
  cursor: pointer;
  font-variant-numeric: tabular-nums;
  transition: background 180ms ease;
}

.lg-global-key:hover {
  background: color-mix(in srgb, var(--lg-accent) 28%, rgba(255, 255, 255, 0.5));
}

.lg-global-key.lg-sc-recording {
  background: color-mix(in srgb, var(--lg-accent) 30%, transparent);
  box-shadow: inset 0 0 0 1.5px var(--lg-accent-ink);
}

.lg-sc-sub {
  margin-top: 14px;
  padding-top: 10px;
  border-top: 1px solid rgba(16, 24, 40, 0.07);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.05em;
  color: var(--dsw-alias-label-secondary);
  opacity: 0.75;
}

body[data-ds-dark-theme] .lg-global-key {
  background: color-mix(in srgb, var(--lg-accent-ink) 26%, rgba(255, 255, 255, 0.04));
  color: #fff;
}

body[data-ds-dark-theme] .lg-sc-sub {
  border-top-color: rgba(255, 255, 255, 0.1);
}

/* global summon: a brief focus glow on the chat composer */
.GRgSLq_card.lg-summon-pulse {
  outline: 2px solid transparent;
  outline-offset: 2px;
  animation: lg-summon-pulse 950ms ease-out;
}

@keyframes lg-summon-pulse {
  0% { outline-color: color-mix(in srgb, var(--lg-accent) 70%, transparent); }
  100% { outline-color: transparent; }
}

/* ============================================================
   v1.21: main signals first, hover details more readable
   ============================================================ */

.lg-dock-meta { font-variant-numeric: tabular-nums; }
.lg-dock-meta-warn .lg-dock-strong { color: #ad6c0d; }
.lg-dock-meta-hot .lg-dock-strong { color: #c77b18; }

.lg-dock-chevron {
  font-size: 13px;
  line-height: 1;
  opacity: 0.42;
  margin-left: -3px;
  transition: opacity 160ms ease, transform 160ms ease;
}

.lg-dock:hover .lg-dock-chevron,
.lg-dock-meta:hover .lg-dock-chevron {
  opacity: 0.85;
  transform: translateX(1px);
}

.lg-dock-topup { display: none; }
.lg-dock:hover .lg-dock-topup,
.lg-dock:focus-within .lg-dock-topup,
.lg-dock-topup-low { display: inline-flex; }
.lg-dock-topup-low {
  color: #8a5700 !important;
  background: rgba(255, 203, 92, 0.23) !important;
  box-shadow: inset 0 0 0 0.5px rgba(178, 116, 12, 0.36) !important;
}

.lg-verbtn { min-width: 28px; justify-content: center; }
.lg-verbtn-label { display: none; }
.lg-dock:hover .lg-verbtn-label,
.lg-verbtn:focus-visible .lg-verbtn-label,
.lg-verbtn[aria-expanded="true"] .lg-verbtn-label { display: inline; }

.lg-dock-meta:focus-visible,
.lg-dock .lg-verbtn:focus-visible,
.lg-dock .lg-accentbtn:focus-visible,
.lg-dock .lg-icon-btn:focus-visible,
.lg-dock .lg-dock-topup:focus-visible {
  outline: 2px solid var(--lg-accent-ink);
  outline-offset: 2px;
}

.lg-dock-pop { width: min(500px, calc(100vw - 32px)); font-size: 12px; }
.lg-pop-title > span:first-child { font-size: 12.5px; }
.lg-pop-title-sub { font-size: 10px; opacity: 0.8; }
.lg-pop-row { font-size: 11.5px; line-height: 20px; }
.lg-pop-context-pct { font-size: 16px; }
.lg-pop-label { font-size: 10px; opacity: 0.74; }
.lg-pop-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 18px;
  row-gap: 4px;
}
.lg-pop-item {
  flex-direction: row;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
.lg-pop-item span { font-size: 10.5px; }
.lg-pop-item b { font-size: 12.5px; }
.lg-pop-foot { font-size: 10px; opacity: 0.82; }
.lg-pop-item b, .lg-pop-row b { font-variant-numeric: tabular-nums; }

.lg-dock-pop {
  transition: opacity 160ms ease, transform 180ms cubic-bezier(0.2, 0.7, 0.2, 1), visibility 0s linear 160ms;
  transition-delay: 0s, 0s, 160ms;
}
.lg-dock:hover .lg-dock-pop,
.lg-dock[data-open="true"] .lg-dock-pop {
  transition-delay: 120ms, 120ms, 120ms;
}

@media (prefers-reduced-motion: reduce) {
  .lg-dock-pop { transition: none; }
  .lg-dock-chevron { transition: none; }
  .lg-dock:hover .lg-dock-chevron { transform: none; }
}

/* ============================================================
   v1.27: one unified status dock, saved tokens made legible
   The save-token strip hooks into the same composer dock as our
   controls. When present, the row becomes one continuous glass
   surface: context/account on the left, the token-saver metric
   as the accented hero on the right (with two quiet details
   underneath). Without the strip the original pill is untouched.
   ============================================================ */

[data-composer-dock]:has(.st-strip) {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  width: 100%;
  max-width: var(--dsh-composer-card-max-width, 720px);
  min-height: 44px;
  box-sizing: border-box;
  margin: 8px auto 2px;
  padding: 4px 10px 4px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.52);
  -webkit-backdrop-filter: blur(16px) saturate(145%);
  backdrop-filter: blur(16px) saturate(145%);
  box-shadow:
    0 12px 28px -20px rgba(16, 24, 40, 0.32),
    inset 0 1px 0 rgba(255, 255, 255, 0.92),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.52);
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
}

body[data-ds-dark-theme] [data-composer-dock]:has(.st-strip) {
  background: rgba(32, 36, 43, 0.62);
  box-shadow:
    0 14px 32px -22px rgba(0, 0, 0, 0.8),
    inset 0 1px 0 rgba(255, 255, 255, 0.10),
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.07);
}

/* Keep the detail popovers above the studio toolbar only while active. */
[data-composer-dock]:has(.st-strip):hover,
[data-composer-dock]:has(.st-strip):focus-within,
[data-composer-dock]:has(.st-strip):has(.lg-dock[data-open="true"]),
[data-composer-dock]:has(.st-strip):has(.lg-dock[data-panels-open="true"]) {
  z-index: 80;
}

/* Dissolve our old wrapper/card glass so both live on the shared surface. */
[data-composer-dock]:has(.st-strip) .lg-dock {
  display: contents;
}

[data-composer-dock]:has(.st-strip) .lg-dock > .lg-dock-card {
  flex: 1 1 auto;
  width: auto;
  min-width: 0;
  margin: 0;
  padding: 0;
  border-radius: 0;
  background: none;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  box-shadow: none;
}

/* The token-saver strip stops being a second pill: it becomes a compact,
   two-line information cluster inside the same glass row. */
[data-composer-dock]:has(.st-strip) .st-strip {
  position: static;
  flex: none;
  display: grid;
  grid-template-columns: auto auto;
  align-items: center;
  justify-content: start;
  justify-items: start;
  column-gap: 7px;
  row-gap: 1px;
  width: max-content;
  max-width: none;
  margin: 0 0 0 auto;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: none;
  box-shadow: none;
  color: var(--dsw-alias-label-secondary);
  font-size: 9.5px;
  line-height: 1.25;
  white-space: nowrap;
}

[data-composer-dock]:has(.st-strip) .st-strip > span:first-child {
  grid-column: 1;
  grid-row: 1;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  opacity: 0.62;
}

[data-composer-dock]:has(.st-strip) .st-strip > span:nth-child(2) {
  grid-column: 2;
  grid-row: 1;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-weight: 500;
  letter-spacing: -0.005em;
}

[data-composer-dock]:has(.st-strip) .st-strip > span:nth-child(2)::before {
  content: "";
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--lg-accent);
  box-shadow: 0 0 0 2.5px color-mix(in srgb, var(--lg-accent) 24%, transparent);
}

[data-composer-dock]:has(.st-strip) .st-strip > span:nth-child(2) b {
  font-size: 12.5px;
  font-weight: 680;
  letter-spacing: -0.01em;
  color: var(--lg-accent-ink);
  font-variant-numeric: tabular-nums;
}

[data-composer-dock]:has(.st-strip) .st-strip > span:nth-child(3),
[data-composer-dock]:has(.st-strip) .st-strip > span:nth-child(4) {
  grid-row: 2;
  font-size: 9.5px;
  letter-spacing: 0.01em;
  opacity: 0.68;
}

[data-composer-dock]:has(.st-strip) .st-strip > span:nth-child(3) {
  grid-column: 1;
}

[data-composer-dock]:has(.st-strip) .st-strip > span:nth-child(4) {
  grid-column: 2;
}

[data-composer-dock]:has(.st-strip) .st-strip > span:nth-child(4)::before {
  content: "·";
  margin-right: 4px;
  opacity: 0.55;
}

@media (prefers-reduced-transparency: reduce) {
  [data-composer-dock]:has(.st-strip) {
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    background: rgba(250, 251, 253, 0.96);
  }
  body[data-ds-dark-theme] [data-composer-dock]:has(.st-strip) {
    background: rgba(28, 32, 38, 0.96);
  }
}

/* ---------- v1.31 · only animate what someone is looking at ---------- */

/* js sets html[data-lg-view] to active | blurred | hidden.
   While the page is hidden or the DSH window is in the background:
   - freeze every running CSS animation (themes, spinners, shimmer, aurora);
   - skip transition work so streamed updates snap to their final state.
   Nothing is removed or remounted; focus simply resumes in place. */
html[data-lg-view="blurred"] *,
html[data-lg-view="blurred"] *::before,
html[data-lg-view="blurred"] *::after,
html[data-lg-view="hidden"] *,
html[data-lg-view="hidden"] *::before,
html[data-lg-view="hidden"] *::after {
  animation-play-state: paused !important;
  transition: none !important;
  transition-delay: 0s !important;
}

html[data-lg-view="hidden"] {
  scroll-behavior: auto !important;
}
`

    function outline(root) {
      const lines = []
      let count = 0
      const skip = new Set(['script', 'style', 'svg', 'path', 'defs', 'symbol', 'use'])
      function walk(el, depth) {
        if (count++ > 12000 || depth > 42) return
        const tag = String(el.tagName || '').toLowerCase()
        if (!tag || skip.has(tag)) return
        let cls = ''
        if (typeof el.className === 'string') {
          cls = el.className.trim().split(/\s+/).filter(Boolean).slice(0, 4).join('.')
        }
        const attrs = []
        for (const name of ['role', 'id', 'type', 'contenteditable', 'aria-label', 'data-testid']) {
          const value = el.getAttribute && el.getAttribute(name)
          if (value) attrs.push(name + '="' + String(value).slice(0, 40) + '"')
        }
        lines.push('  '.repeat(depth) + tag + (cls ? '.' + cls : '') + (attrs.length ? ' [' + attrs.join(' ') + ']' : ''))
        for (const child of el.children) walk(child, depth + 1)
      }
      walk(root, 0)
      return lines.join('\n')
    }

    function dump() {
      const root = document.querySelector('[class*="_mainPanel"]')
      if (!root || root.childElementCount === 0) return false
      const text = outline(root) + '\n=====DIAG=====\n' + JSON.stringify(diag(), null, 2)
      fetch('/dsh-theme-liquid-glass/dom', {
        method: 'POST',
        headers: { 'content-type': 'text/plain;charset=utf-8' },
        body: text,
        credentials: 'same-origin',
      }).catch(() => {})
      return true
    }

    function diag() {
      const selectors = [
        '[class*="_mainPanel"]',
        '[class*="_centerCol"]',
        '[class*="an3WzG_root"]',
        '[class*="GRgSLq_card"]',
        '[class*="_sidebarCol"]',
        '[class*="wtg9ga_root"]',
        '[class*="_bubble"]',
        'header',
      ]
      const items = selectors.map((selector) => {
        const el = document.querySelector(selector)
        if (!el) return { selector, found: false }
        const cs = getComputedStyle(el)
        const r = el.getBoundingClientRect()
        return {
          selector,
          found: true,
          classes: String(el.className).slice(0, 160),
          rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
          background: cs.backgroundColor,
          backgroundImage: cs.backgroundImage.slice(0, 100),
          radius: cs.borderRadius,
          backdrop: cs.backdropFilter,
          margin: cs.margin,
          overflow: cs.overflow,
        }
      })
      const chainAt = (x, y) => {
        const el = document.elementFromPoint(x, y)
        if (!el) return null
        const chain = []
        let node = el
        for (let i = 0; i < 4 && node; i += 1) {
          const cls = typeof node.className === 'string' ? node.className.trim().split(/\s+/).slice(0, 3).join('.') : ''
          chain.push(node.tagName.toLowerCase() + (cls ? '.' + cls : ''))
          node = node.parentElement
        }
        return chain
      }
      const floating = []
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect()
        if (r.width > 280 && r.width < 420 && r.height > 180 && r.height < 320 && r.left > 120 && r.left < 220 && r.top > 60 && r.top < 140) {
          const cs = getComputedStyle(el)
          floating.push({
            tag: el.tagName,
            cls: String(el.className).slice(0, 120),
            rect: [r.left, r.top, r.width, r.height].map(Math.round),
            position: cs.position,
            zIndex: cs.zIndex,
            pointerEvents: cs.pointerEvents,
          })
        }
      }
      return {
        items,
        floatingCandidates: floating.slice(0, 12),
        bottomCenter: chainAt(window.innerWidth / 2, window.innerHeight - 6),
        bottomLeft: chainAt(40, window.innerHeight - 6),
        topRight: chainAt(window.innerWidth - 40, 10),
        meterLeft: chainAt(458, 775),
        meterRight: chainAt(1065, 775),
        floatingPanel: chainAt(340, 120),
      }
    }

    const h = React.createElement
    // dock card + cue wiring
    // version-panel build
    // market probe marker
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

    function num(value) {
      const n = Number(value)
      return Number.isFinite(n) ? n : 0
    }

    function compact(value) {
      const n = num(value)
      if (n >= 1000000) return (n / 1000000).toFixed(n >= 10000000 ? 0 : 1).replace(/\.0$/, '') + 'M'
      if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'k'
      return String(n)
    }

    function money(value, currency) {
      const n = Number(value)
      const symbol = currency === 'CNY' ? '¥' : currency === 'USD' ? '$' : ''
      if (!Number.isFinite(n)) return symbol + String(value)
      return symbol + n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    }

    function speed(value) {
      const n = Number(value)
      if (!Number.isFinite(n) || n < 0) return '—'
      if (n < 1024) return Math.round(n) + 'B/s'
      if (n < 1048576) return (n / 1024).toFixed(n < 10240 ? 1 : 0) + 'K/s'
      return (n / 1048576).toFixed(1) + 'M/s'
    }

    function readPref(key, fallback) {
      try {
        const value = window.localStorage.getItem(key)
        return value === null ? fallback : value
      } catch {
        return fallback
      }
    }

    function writePref(key, value) {
      try {
        window.localStorage.setItem(key, String(value))
      } catch {}
    }

    // v1.31: one view-state broadcast shared by the stylesheet, the dock
    // pollers and the pointer sheen. "active" means visible AND focused:
    // a visible window behind another app is still being painted, so it is
    // treated like a background window until focus comes back.
    const viewWatchers = new Set()
    let viewState = ''

    function readViewState() {
      if (document.visibilityState === 'hidden') return 'hidden'
      return document.hasFocus() ? 'active' : 'blurred'
    }

    function syncViewState(force) {
      const next = readViewState()
      if (!force && next === viewState) return next
      viewState = next
      document.documentElement.setAttribute('data-lg-view', next)
      for (const listener of Array.from(viewWatchers)) {
        try {
          listener(next)
        } catch {}
      }
      return next
    }

    function isViewActive() {
      return readViewState() === 'active'
    }

    function onViewChange(listener) {
      viewWatchers.add(listener)
      return () => viewWatchers.delete(listener)
    }

    let sharedAudio = null

    function ensureAudio() {
      if (!sharedAudio) {
        const AudioCtor = window.AudioContext || window.webkitAudioContext
        if (AudioCtor) sharedAudio = new AudioCtor()
      }
      if (sharedAudio && sharedAudio.state === 'suspended') {
        void sharedAudio.resume().catch(() => {})
      }
      return sharedAudio
    }

    // v1.28: every voice runs through one mastered bus. A fast soft-knee
    // compressor leans on stacked notes, then a modest makeup gain lifts the
    // whole cue above the ambient mix without letting overlapping voices clip.
    // The 0–100% volume slider stays the single user-facing level control.
    const audioBuses = new WeakMap()

    function outputBus(audio) {
      let bus = audioBuses.get(audio)
      if (bus) return bus
      const input = audio.createGain()
      input.gain.value = 1
      let tail = input
      let compressed = false
      if (typeof audio.createDynamicsCompressor === 'function') {
        const compressor = audio.createDynamicsCompressor()
        compressor.threshold.value = -20
        compressor.knee.value = 14
        compressor.ratio.value = 4
        compressor.attack.value = 0.003
        compressor.release.value = 0.16
        tail.connect(compressor)
        tail = compressor
        compressed = true
      }
      const master = audio.createGain()
      master.gain.value = compressed ? 2.1 : 1.8
      tail.connect(master)
      master.connect(audio.destination)
      bus = { input, master }
      audioBuses.set(audio, bus)
      return bus
    }

    function scheduleVoice(audio, frequency, glideTo, at, duration, level, type) {
      const osc = audio.createOscillator()
      osc.type = type
      osc.frequency.setValueAtTime(frequency, at)
      if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, at + duration)
      const gain = audio.createGain()
      gain.gain.setValueAtTime(0.0001, at)
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, level), at + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, at + duration)
      osc.connect(gain)
      gain.connect(outputBus(audio).input)
      osc.start(at)
      osc.stop(at + duration + 0.03)
    }

    function tone(audio, frequency, at, duration, level, type = 'sine', glideTo) {
      scheduleVoice(audio, frequency, glideTo, at, duration, level, type)
      // A quiet octave partial gives pure sine cues a clearer attack and a
      // fuller tail. It follows the same glide at twice the frequency.
      if (type === 'sine') {
        scheduleVoice(audio, frequency * 2, glideTo ? glideTo * 2 : undefined, at, duration, level * 0.17, 'sine')
      }
    }

    const noiseBuffers = new WeakMap()

    function noiseSwell(audio, at, duration, level, type, frequency, q = 0.8) {
      let buffer = noiseBuffers.get(audio)
      if (!buffer) {
        const length = Math.floor(audio.sampleRate * 2)
        buffer = audio.createBuffer(1, length, audio.sampleRate)
        const data = buffer.getChannelData(0)
        for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1
        noiseBuffers.set(audio, buffer)
      }
      const source = audio.createBufferSource()
      source.buffer = buffer
      source.loop = true
      const filter = audio.createBiquadFilter()
      filter.type = type
      filter.frequency.setValueAtTime(frequency, at)
      filter.Q.value = q
      const gain = audio.createGain()
      gain.gain.setValueAtTime(0.0001, at)
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, level), at + Math.min(0.2, duration * 0.3))
      gain.gain.exponentialRampToValueAtTime(0.0001, at + duration)
      source.connect(filter)
      filter.connect(gain)
      gain.connect(outputBus(audio).input)
      source.start(at)
      source.stop(at + duration + 0.06)
    }

    // v1.29: a weighted felt-piano voice. Instead of one triangle beep, every
    // key has stretched, independently decaying partials, a slowly beating
    // pair of strings in its lower harmonics and a brief filtered hammer
    // transient. The low strings (and their sub-octave reinforcement) enter a
    // piano-only low-shelf before the shared mastering bus, so the bass is
    // audibly warmer and heavier without changing the other six sound sets or
    // the single volume slider. No samples or network requests are added.
    // The two trims were balanced in an offline render against v1.28: keep the
    // chord audible, leave the bass clearly forward, and stay below 0 dBFS.
    const PIANO_OUTPUT_TRIM = 0.66
    const PIANO_BASS_TRIM = 0.19
    const PIANO_BUS_BOOST_DB = 6
    const PIANO_LOW_SHELF_HZ = 165
    const PIANO_HARMONICS = [
      [1, 1, 1, 1.8],
      [2.003, 0.52, 0.80, 1.35],
      [3.008, 0.32, 0.63, 0.85],
      [4.017, 0.19, 0.50, 0],
      [5.032, 0.12, 0.40, 0],
      [6.052, 0.075, 0.32, 0],
      [7.078, 0.048, 0.255, 0],
      [8.112, 0.032, 0.205, 0],
      [9.154, 0.022, 0.165, 0],
      [10.2, 0.015, 0.135, 0],
      [11.25, 0.010, 0.11, 0],
      [12.32, 0.007, 0.09, 0],
    ]
    const PIANO_BASS_HARMONICS = [
      [1, 1.25, 1.08, 1.6],
      [2.003, 0.42, 0.86, 1.1],
      [3.009, 0.18, 0.62, 0.6],
      [4.022, 0.08, 0.44, 0],
      [5.039, 0.04, 0.32, 0],
      [6.062, 0.018, 0.24, 0],
      [7.09, 0.008, 0.18, 0],
      [8.12, 0.004, 0.13, 0],
    ]
    const PIANO = {
      A1: 55, Bb1: 58.27, C2: 65.41, D2: 73.42, E2: 82.41, G2: 98, A2: 110,
      G3: 196, Bb3: 233.08, C4: 261.63, D4: 293.66, Eb4: 311.13, E4: 329.63,
      F4: 349.23, Fsharp4: 369.99, G4: 392, Gsharp4: 415.3, A4: 440, B4: 493.88,
      Csharp5: 554.37, D5: 587.33, E5: 659.25,
    }
    const pianoBuses = new WeakMap()

    function pianoOutput(audio) {
      let bus = pianoBuses.get(audio)
      if (bus) return bus
      const input = audio.createGain()
      input.gain.value = 1
      const shelf = audio.createBiquadFilter()
      shelf.type = 'lowshelf'
      shelf.frequency.value = PIANO_LOW_SHELF_HZ
      shelf.gain.value = PIANO_BUS_BOOST_DB
      const sub = audio.createBiquadFilter()
      sub.type = 'peaking'
      sub.frequency.value = 78
      sub.Q.value = 0.8
      sub.gain.value = 2.5
      input.connect(shelf)
      shelf.connect(sub)
      sub.connect(outputBus(audio).input)
      bus = { input, shelf, sub }
      pianoBuses.set(audio, bus)
      return bus
    }

    function pianoKey(audio, frequency, at, duration, level, deep = false) {
      if (!(frequency > 0) || !(duration > 0) || !(level > 0)) return
      level *= PIANO_OUTPUT_TRIM * (deep ? PIANO_BASS_TRIM : 1)
      const bus = pianoOutput(audio)
      const partials = deep ? PIANO_BASS_HARMONICS : PIANO_HARMONICS
      const nyquist = (audio.sampleRate || 48000) * 0.45
      for (const [ratio, amplitude, decay, cents] of partials) {
        const partialFrequency = frequency * ratio
        if (partialFrequency > nyquist) break
        const span = Math.max(0.085, duration * decay)
        const strings = cents > 0 ? [-cents, cents] : [0]
        const attackEnd = at + 0.004
        const kneeAt = Math.min(at + span * 0.62, at + 0.034 + 0.056 * decay)
        for (const detune of strings) {
          const osc = audio.createOscillator()
          osc.type = 'sine'
          osc.frequency.setValueAtTime(partialFrequency, at)
          if (detune) osc.detune.setValueAtTime(detune, at)
          const gain = audio.createGain()
          const peak = Math.max(0.0002, level * amplitude / strings.length)
          gain.gain.setValueAtTime(0.0001, at)
          gain.gain.exponentialRampToValueAtTime(peak, attackEnd)
          if (kneeAt > attackEnd + 0.001) {
            gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak * 0.33), kneeAt)
          }
          gain.gain.exponentialRampToValueAtTime(0.0001, at + span)
          osc.connect(gain)
          gain.connect(bus.input)
          osc.start(at)
          osc.stop(at + span + 0.04)
        }
      }
      // Felt-soft hammer: a very short band-limited brush, pitched with the key.
      noiseSwell(audio, at, 0.032, level * (deep ? 0.6 : 1.05), 'bandpass', Math.min(5200, Math.max(1100, frequency * 6)), 0.72)
      // Extra low-octave weight only under the low strings. It stays mono and
      // feeds through the shelf, then the usual shared compressor/limiter bus.
      if (deep) {
        const subFrequency = frequency / 2
        if (subFrequency >= 27.5) {
          const subOsc = audio.createOscillator()
          subOsc.type = 'sine'
          subOsc.frequency.setValueAtTime(subFrequency, at)
          const subGain = audio.createGain()
          const subSpan = Math.max(0.18, duration * 0.88)
          const subPeak = Math.max(0.0002, level * 0.28)
          subGain.gain.setValueAtTime(0.0001, at)
          subGain.gain.exponentialRampToValueAtTime(subPeak, at + 0.008)
          subGain.gain.exponentialRampToValueAtTime(subPeak * 0.38, at + 0.11)
          subGain.gain.exponentialRampToValueAtTime(0.0001, at + subSpan)
          subOsc.connect(subGain)
          subGain.connect(bus.input)
          subOsc.start(at)
          subOsc.stop(at + subSpan + 0.05)
        }
      }
    }

    // The seventh set is voiced for a warm grand piano with a generous low
    // register. Bright cues climb in D major / A major while failure falls
    // through G minor; the two-voice parallel cues keep their paired lines.
    const SOUND_PACKS = [
      {
        id: 'glass',
        name: '玻璃',
        hint: '通透合成音',
        start(a, t, v) {
          tone(a, 523.25, t, 0.34, 0.10 * v)
          tone(a, 783.99, t + 0.10, 0.38, 0.07 * v)
        },
        approval(a, t, v) {
          tone(a, 329.63, t, 0.34, 0.05 * v)
          tone(a, 659.25, t, 0.26, 0.10 * v)
          tone(a, 987.77, t + 0.14, 0.36, 0.075 * v)
        },
        done(a, t, v) {
          tone(a, 523.25, t, 0.30, 0.078 * v)
          tone(a, 659.25, t + 0.09, 0.34, 0.078 * v)
          tone(a, 783.99, t + 0.18, 0.52, 0.09 * v)
        },
        // v1.30: 「生成完成」— a bright D-major glass sparkle, quick three-
        // step rise answered by a high ringing bell and a quiet low halo.
        // Deliberately not the main-task completion melody (C–E–G).
        generation(a, t, v) {
          tone(a, 587.33, t, 0.24, 0.052 * v)
          tone(a, 739.99, t + 0.085, 0.28, 0.056 * v)
          tone(a, 880, t + 0.17, 0.32, 0.06 * v)
          tone(a, 1174.66, t + 0.27, 0.64, 0.07 * v)
          tone(a, 293.66, t + 0.02, 0.46, 0.028 * v)
        },
        fail(a, t, v) {
          tone(a, 392, t, 0.28, 0.075 * v)
          tone(a, 293.66, t + 0.12, 0.32, 0.08 * v)
          tone(a, 246.94, t + 0.26, 0.46, 0.075 * v)
        },
        low(a, t, v) {
          tone(a, 659.25, t, 0.26, 0.07 * v)
          tone(a, 493.88, t + 0.2, 0.44, 0.085 * v)
        },
        // Parallel signature: two glass voices ring in parallel fifths,
        // stepping up together instead of the single-line main-task melody.
        parallel(a, t, v) {
          tone(a, 739.99, t, 0.28, 0.085 * v)
          tone(a, 1108.73, t, 0.30, 0.07 * v)
          tone(a, 880, t + 0.14, 0.36, 0.08 * v)
          tone(a, 1318.51, t + 0.14, 0.40, 0.062 * v)
          tone(a, 1318.51, t + 0.30, 0.42, 0.04 * v)
        },
        parallelDone(a, t, v) {
          tone(a, 1318.51, t, 0.24, 0.062 * v)
          tone(a, 987.77, t + 0.02, 0.26, 0.07 * v)
          tone(a, 880, t + 0.15, 0.50, 0.08 * v)
          tone(a, 1174.66, t + 0.15, 0.48, 0.062 * v)
        },
        parallelFail(a, t, v) {
          tone(a, 659.25, t, 0.24, 0.07 * v)
          tone(a, 587.33, t, 0.26, 0.052 * v)
          tone(a, 493.88, t + 0.14, 0.30, 0.07 * v)
          tone(a, 440, t + 0.14, 0.32, 0.052 * v)
          tone(a, 329.63, t + 0.32, 0.48, 0.058 * v)
        },
      },
      {
        id: 'forest',
        name: '晨林',
        hint: '林间鸟鸣',
        start(a, t, v) {
          tone(a, 1900, t, 0.09, 0.06 * v, 'sine', 2500)
          tone(a, 2200, t + 0.14, 0.10, 0.05 * v, 'sine', 2900)
        },
        approval(a, t, v) {
          tone(a, 880, t, 0.14, 0.09 * v, 'triangle', 660)
          tone(a, 880, t + 0.20, 0.16, 0.08 * v, 'triangle', 640)
          noiseSwell(a, t, 0.5, 0.022 * v, 'bandpass', 2600)
        },
        done(a, t, v) {
          tone(a, 1700, t, 0.08, 0.055 * v, 'sine', 2300)
          tone(a, 1900, t + 0.10, 0.08, 0.055 * v, 'sine', 2600)
          tone(a, 2100, t + 0.22, 0.12, 0.06 * v, 'sine', 3000)
          tone(a, 440, t + 0.05, 0.5, 0.035 * v)
        },
        // v1.30: 「生成完成」— a three-syllable dawn call that turns back
        // down, with a quiet low bird underneath and leaves shimmering.
        generation(a, t, v) {
          tone(a, 1320, t, 0.13, 0.052 * v, 'sine', 1650)
          tone(a, 1650, t + 0.115, 0.14, 0.05 * v, 'sine', 1980)
          tone(a, 1650, t + 0.255, 0.36, 0.046 * v, 'sine', 1100)
          tone(a, 330, t + 0.04, 0.5, 0.03 * v)
          noiseSwell(a, t, 0.5, 0.018 * v, 'bandpass', 2400)
        },
        fail(a, t, v) {
          tone(a, 660, t, 0.16, 0.075 * v, 'triangle', 520)
          tone(a, 520, t + 0.18, 0.24, 0.07 * v, 'triangle', 380)
          noiseSwell(a, t, 0.35, 0.018 * v, 'bandpass', 1200)
        },
        low(a, t, v) {
          tone(a, 1040, t, 0.12, 0.05 * v, 'sine', 780)
          tone(a, 760, t + 0.18, 0.3, 0.055 * v, 'sine', 520)
          noiseSwell(a, t, 0.4, 0.02 * v, 'bandpass', 1700)
        },
        // Parallel: two birds answer in rising pairs — a duet, not the solo
        // triplet used by the main-task cues.
        parallel(a, t, v) {
          tone(a, 1300, t, 0.10, 0.055 * v, 'sine', 1550)
          tone(a, 1950, t + 0.02, 0.11, 0.05 * v, 'sine', 2400)
          tone(a, 1480, t + 0.12, 0.10, 0.055 * v, 'sine', 1780)
          tone(a, 2240, t + 0.14, 0.11, 0.05 * v, 'sine', 2720)
          tone(a, 1680, t + 0.25, 0.17, 0.055 * v, 'sine', 2000)
          tone(a, 2500, t + 0.27, 0.18, 0.048 * v, 'sine', 3050)
        },
        parallelDone(a, t, v) {
          tone(a, 2400, t, 0.11, 0.05 * v, 'sine', 1980)
          tone(a, 1880, t + 0.025, 0.12, 0.048 * v, 'sine', 1560)
          tone(a, 1780, t + 0.15, 0.13, 0.05 * v, 'sine', 1500)
          tone(a, 1400, t + 0.175, 0.14, 0.046 * v, 'sine', 1180)
          tone(a, 880, t + 0.05, 0.55, 0.032 * v)
        },
        parallelFail(a, t, v) {
          tone(a, 1500, t, 0.12, 0.055 * v, 'triangle', 1100)
          tone(a, 1200, t + 0.03, 0.14, 0.048 * v, 'triangle', 860)
          tone(a, 880, t + 0.2, 0.22, 0.055 * v, 'triangle', 660)
          noiseSwell(a, t, 0.35, 0.02 * v, 'bandpass', 1300)
        },
      },
      {
        id: 'creek',
        name: '溪滴',
        hint: '山涧水滴',
        start(a, t, v) {
          tone(a, 700, t, 0.12, 0.07 * v, 'sine', 1500)
          tone(a, 900, t + 0.16, 0.12, 0.06 * v, 'sine', 1800)
        },
        approval(a, t, v) {
          tone(a, 520, t, 0.14, 0.08 * v, 'sine', 1200)
          tone(a, 620, t + 0.18, 0.14, 0.07 * v, 'sine', 1400)
        },
        done(a, t, v) {
          tone(a, 1100, t, 0.12, 0.06 * v, 'sine', 1800)
          tone(a, 900, t + 0.12, 0.12, 0.06 * v, 'sine', 1500)
          tone(a, 700, t + 0.24, 0.14, 0.06 * v, 'sine', 1200)
          tone(a, 523.25, t + 0.28, 0.5, 0.035 * v)
        },
        // v1.30: 「生成完成」— three droplets skipping uphill, then a small
        // two-note pebble chord that lets the pool settle.
        generation(a, t, v) {
          tone(a, 780, t, 0.11, 0.058 * v, 'sine', 1560)
          tone(a, 1170, t + 0.07, 0.11, 0.055 * v, 'sine', 2340)
          tone(a, 1560, t + 0.14, 0.13, 0.05 * v, 'sine', 2340)
          tone(a, 1040, t + 0.28, 0.36, 0.05 * v, 'sine', 780)
          tone(a, 659.25, t + 0.3, 0.5, 0.042 * v)
          tone(a, 880, t + 0.3, 0.44, 0.034 * v)
        },
        fail(a, t, v) {
          tone(a, 620, t, 0.16, 0.07 * v, 'sine', 420)
          tone(a, 420, t + 0.16, 0.28, 0.06 * v, 'sine', 280)
        },
        low(a, t, v) {
          tone(a, 600, t, 0.16, 0.07 * v, 'sine', 300)
          tone(a, 420, t + 0.2, 0.4, 0.05 * v, 'sine', 240)
        },
        // Parallel: paired water drops leap together in octaves — two streaks
        // crossing the creek at once.
        parallel(a, t, v) {
          tone(a, 660, t, 0.11, 0.07 * v, 'sine', 1320)
          tone(a, 990, t + 0.035, 0.12, 0.06 * v, 'sine', 1980)
          tone(a, 880, t + 0.17, 0.11, 0.07 * v, 'sine', 1760)
          tone(a, 1320, t + 0.205, 0.12, 0.06 * v, 'sine', 2640)
        },
        parallelDone(a, t, v) {
          tone(a, 1320, t, 0.12, 0.065 * v, 'sine', 990)
          tone(a, 990, t + 0.035, 0.13, 0.058 * v, 'sine', 742)
          tone(a, 660, t + 0.16, 0.5, 0.045 * v, 'sine', 620)
          tone(a, 523.25, t + 0.2, 0.5, 0.045 * v)
          tone(a, 659.25, t + 0.22, 0.45, 0.036 * v)
        },
        parallelFail(a, t, v) {
          tone(a, 740, t, 0.14, 0.065 * v, 'sine', 560)
          tone(a, 560, t + 0.04, 0.16, 0.058 * v, 'sine', 400)
          tone(a, 440, t + 0.2, 0.3, 0.06 * v, 'sine', 280)
          tone(a, 330, t + 0.24, 0.34, 0.05 * v, 'sine', 220)
        },
      },
      {
        id: 'rain',
        name: '雨竹',
        hint: '细雨敲竹',
        start(a, t, v) {
          noiseSwell(a, t, 0.45, 0.045 * v, 'highpass', 1800)
          tone(a, 330, t + 0.05, 0.12, 0.05 * v, 'triangle')
        },
        approval(a, t, v) {
          tone(a, 300, t, 0.14, 0.07 * v, 'triangle')
          tone(a, 300, t + 0.16, 0.14, 0.06 * v, 'triangle')
          noiseSwell(a, t, 0.6, 0.035 * v, 'highpass', 1500)
        },
        done(a, t, v) {
          noiseSwell(a, t, 0.9, 0.04 * v, 'highpass', 2200)
          tone(a, 660, t + 0.1, 0.45, 0.055 * v)
        },
        // v1.30: 「生成完成」— a wider, brighter rain hush with two soft
        // bamboo taps climbing a fourth and a clear high ring above them.
        generation(a, t, v) {
          noiseSwell(a, t, 1.15, 0.042 * v, 'highpass', 2600)
          tone(a, 587.33, t, 0.28, 0.06 * v, 'triangle')
          tone(a, 880, t + 0.13, 0.34, 0.055 * v, 'triangle')
          tone(a, 1318.51, t + 0.31, 0.52, 0.038 * v, 'sine')
          tone(a, 293.66, t + 0.03, 0.46, 0.028 * v)
        },
        fail(a, t, v) {
          noiseSwell(a, t, 0.55, 0.035 * v, 'lowpass', 1100)
          tone(a, 380, t, 0.2, 0.06 * v, 'triangle')
          tone(a, 285, t + 0.16, 0.32, 0.06 * v, 'triangle')
        },
        low(a, t, v) {
          noiseSwell(a, t, 0.55, 0.04 * v, 'highpass', 1400)
          tone(a, 390, t + 0.06, 0.3, 0.055 * v, 'triangle')
          tone(a, 294, t + 0.26, 0.5, 0.055 * v, 'triangle')
        },
        // Parallel: two bamboo pitches tap a counter-rhythm inside a wider
        // rain hush, so the double pattern reads as "two tasks in flight".
        parallel(a, t, v) {
          noiseSwell(a, t, 0.7, 0.04 * v, 'highpass', 2300)
          tone(a, 520, t, 0.16, 0.065 * v, 'triangle')
          tone(a, 780, t + 0.06, 0.12, 0.045 * v, 'triangle')
          tone(a, 520, t + 0.16, 0.16, 0.055 * v, 'triangle')
          tone(a, 780, t + 0.22, 0.26, 0.04 * v, 'triangle')
        },
        parallelDone(a, t, v) {
          noiseSwell(a, t, 0.9, 0.038 * v, 'highpass', 2500)
          tone(a, 780, t, 0.28, 0.05 * v, 'triangle')
          tone(a, 520, t + 0.02, 0.32, 0.05 * v, 'triangle')
          tone(a, 1040, t + 0.2, 0.45, 0.04 * v, 'sine')
        },
        parallelFail(a, t, v) {
          noiseSwell(a, t, 0.5, 0.03 * v, 'lowpass', 1000)
          tone(a, 460, t, 0.2, 0.06 * v, 'triangle')
          tone(a, 390, t + 0.04, 0.22, 0.05 * v, 'triangle')
          tone(a, 330, t + 0.2, 0.34, 0.055 * v, 'triangle')
        },
      },
      {
        id: 'wood',
        name: '木铃',
        hint: '空山木鱼铃',
        start(a, t, v) {
          tone(a, 440, t, 0.5, 0.08 * v, 'triangle')
          tone(a, 880, t, 0.18, 0.028 * v)
        },
        approval(a, t, v) {
          tone(a, 587.33, t, 0.6, 0.085 * v, 'triangle')
          tone(a, 880, t + 0.16, 0.6, 0.06 * v, 'triangle')
        },
        done(a, t, v) {
          tone(a, 523.25, t, 0.4, 0.075 * v, 'triangle')
          tone(a, 659.25, t + 0.12, 0.5, 0.075 * v, 'triangle')
          tone(a, 880, t + 0.24, 0.7, 0.07 * v, 'triangle')
        },
        // v1.30: 「生成完成」— four warm wooden strokes climbing to a
        // ringing high overtone, instead of the three-step main phrase.
        generation(a, t, v) {
          tone(a, 440, t, 0.3, 0.065 * v, 'triangle')
          tone(a, 587.33, t + 0.09, 0.32, 0.062 * v, 'triangle')
          tone(a, 739.99, t + 0.18, 0.4, 0.06 * v, 'triangle')
          tone(a, 1174.66, t + 0.29, 0.62, 0.052 * v, 'triangle')
          tone(a, 2349.32, t + 0.29, 0.24, 0.02 * v)
        },
        fail(a, t, v) {
          tone(a, 392, t, 0.34, 0.07 * v, 'triangle')
          tone(a, 293.66, t + 0.14, 0.46, 0.07 * v, 'triangle')
        },
        low(a, t, v) {
          tone(a, 392, t, 0.46, 0.08 * v, 'triangle')
          tone(a, 294, t + 0.18, 0.7, 0.08 * v, 'triangle')
        },
        // Parallel: two wooden bells answer each other in parallel fifths —
        // the only cue where every stroke rings as a pair.
        parallel(a, t, v) {
          tone(a, 493.88, t, 0.42, 0.075 * v, 'triangle')
          tone(a, 739.99, t + 0.015, 0.46, 0.06 * v, 'triangle')
          tone(a, 987.77, t, 0.2, 0.03 * v)
          tone(a, 587.33, t + 0.17, 0.38, 0.065 * v, 'triangle')
          tone(a, 880, t + 0.185, 0.46, 0.055 * v, 'triangle')
        },
        parallelDone(a, t, v) {
          tone(a, 587.33, t, 0.3, 0.06 * v, 'triangle')
          tone(a, 880, t, 0.3, 0.045 * v, 'triangle')
          tone(a, 739.99, t + 0.14, 0.55, 0.065 * v, 'triangle')
          tone(a, 1479.98, t + 0.14, 0.2, 0.028 * v)
        },
        parallelFail(a, t, v) {
          tone(a, 493.88, t, 0.3, 0.065 * v, 'triangle')
          tone(a, 369.99, t, 0.3, 0.06 * v, 'triangle')
          tone(a, 329.63, t + 0.16, 0.36, 0.065 * v, 'triangle')
          tone(a, 246.94, t + 0.16, 0.36, 0.06 * v, 'triangle')
          tone(a, 196, t + 0.34, 0.5, 0.055 * v, 'triangle')
        },
      },
      {
        id: 'sea',
        name: '海风',
        hint: '潮汐与风',
        start(a, t, v) {
          noiseSwell(a, t, 1.1, 0.055 * v, 'lowpass', 420)
          tone(a, 110, t, 0.9, 0.045 * v)
        },
        approval(a, t, v) {
          noiseSwell(a, t, 0.8, 0.05 * v, 'lowpass', 380)
          tone(a, 220, t + 0.1, 0.5, 0.055 * v)
        },
        done(a, t, v) {
          noiseSwell(a, t, 1.4, 0.05 * v, 'lowpass', 500)
          tone(a, 330, t, 0.6, 0.045 * v)
          tone(a, 440, t + 0.2, 0.9, 0.045 * v)
        },
        // v1.30: 「生成完成」— a short bright spray opening into a warm
        // G-major swell: a new tide arriving, not the single main wave.
        generation(a, t, v) {
          noiseSwell(a, t, 0.75, 0.034 * v, 'highpass', 700)
          noiseSwell(a, t + 0.1, 1.15, 0.046 * v, 'lowpass', 620)
          tone(a, 392, t + 0.05, 0.52, 0.05 * v)
          tone(a, 493.88, t + 0.15, 0.6, 0.046 * v)
          tone(a, 587.33, t + 0.26, 0.95, 0.05 * v)
        },
        fail(a, t, v) {
          noiseSwell(a, t, 0.8, 0.04 * v, 'lowpass', 280)
          tone(a, 246.94, t, 0.4, 0.045 * v, 'sine', 185)
          tone(a, 185, t + 0.18, 0.7, 0.05 * v, 'sine', 140)
        },
        low(a, t, v) {
          noiseSwell(a, t, 0.9, 0.045 * v, 'lowpass', 300)
          tone(a, 246.94, t, 0.5, 0.05 * v, 'sine', 185)
          tone(a, 185, t + 0.22, 0.7, 0.05 * v, 'sine', 150)
        },
        // Parallel: two overlapping swells breathe in a fifth — a double tide
        // instead of the single wave of the main-task cues.
        parallel(a, t, v) {
          noiseSwell(a, t, 1.0, 0.05 * v, 'lowpass', 560)
          noiseSwell(a, t + 0.14, 1.05, 0.04 * v, 'lowpass', 760)
          tone(a, 164.81, t, 0.9, 0.05 * v)
          tone(a, 246.94, t + 0.06, 0.9, 0.042 * v)
          tone(a, 440, t + 0.3, 0.55, 0.028 * v, 'sine', 330)
        },
        parallelDone(a, t, v) {
          noiseSwell(a, t, 1.2, 0.045 * v, 'lowpass', 620)
          tone(a, 196, t, 0.7, 0.052 * v)
          tone(a, 293.66, t + 0.05, 0.7, 0.046 * v)
          tone(a, 392, t + 0.26, 0.9, 0.042 * v)
        },
        parallelFail(a, t, v) {
          noiseSwell(a, t, 0.9, 0.045 * v, 'lowpass', 260)
          tone(a, 185, t, 0.5, 0.052 * v, 'sine', 150)
          tone(a, 146.83, t + 0.04, 0.5, 0.046 * v, 'sine', 120)
          tone(a, 123.47, t + 0.26, 0.7, 0.05 * v, 'sine', 98)
        },
      },
      {
        id: 'piano',
        name: '钢琴',
        tag: '重低音',
        hint: '重低音钢琴 · 低音弦加厚，双弦泛音与柔和击弦',
        start(a, t, v) {
          pianoKey(a, PIANO.D2, t, 1.08, 0.165 * v, true)
          pianoKey(a, PIANO.A2, t + 0.012, 0.94, 0.043 * v, true)
          pianoKey(a, PIANO.D4, t + 0.018, 0.66, 0.071 * v)
          pianoKey(a, PIANO.A4, t + 0.135, 0.88, 0.061 * v)
        },
        approval(a, t, v) {
          pianoKey(a, PIANO.A1, t, 1.18, 0.17 * v, true)
          pianoKey(a, PIANO.A2, t + 0.012, 1.04, 0.045 * v, true)
          pianoKey(a, PIANO.E4, t + 0.012, 0.67, 0.064 * v)
          pianoKey(a, PIANO.Gsharp4, t + 0.108, 0.76, 0.053 * v)
          pianoKey(a, PIANO.B4, t + 0.205, 0.98, 0.051 * v)
        },
        done(a, t, v) {
          pianoKey(a, PIANO.D2, t, 1.52, 0.17 * v, true)
          pianoKey(a, PIANO.A2, t + 0.02, 1.34, 0.043 * v, true)
          pianoKey(a, PIANO.D4, t + 0.012, 0.55, 0.06 * v)
          pianoKey(a, PIANO.Fsharp4, t + 0.088, 0.66, 0.063 * v)
          pianoKey(a, PIANO.A4, t + 0.166, 0.82, 0.063 * v)
          pianoKey(a, PIANO.D5, t + 0.252, 1.08, 0.059 * v)
        },
        // v1.30: 「生成完成」— a five-note E-minor bloom rising over a deep
        // E2 + G3, with evenly spaced notes landing on a high E5. It is
        // neither the four-note D-major main arpeggio nor a paired-line cue.
        generation(a, t, v) {
          pianoKey(a, PIANO.E2, t, 1.22, 0.15 * v, true)
          pianoKey(a, PIANO.G3, t + 0.014, 1.02, 0.045 * v, true)
          pianoKey(a, PIANO.E4, t + 0.012, 0.5, 0.055 * v)
          pianoKey(a, PIANO.G4, t + 0.078, 0.55, 0.055 * v)
          pianoKey(a, PIANO.B4, t + 0.148, 0.66, 0.057 * v)
          pianoKey(a, PIANO.D5, t + 0.222, 0.8, 0.058 * v)
          pianoKey(a, PIANO.E5, t + 0.312, 1.05, 0.052 * v)
        },
        fail(a, t, v) {
          pianoKey(a, PIANO.D2, t, 0.86, 0.155 * v, true)
          pianoKey(a, PIANO.Bb1, t + 0.17, 0.96, 0.162 * v, true)
          pianoKey(a, PIANO.G2, t + 0.27, 0.98, 0.044 * v, true)
          pianoKey(a, PIANO.F4, t + 0.014, 0.58, 0.062 * v)
          pianoKey(a, PIANO.D4, t + 0.128, 0.65, 0.066 * v)
          pianoKey(a, PIANO.Bb3, t + 0.252, 0.83, 0.064 * v)
          pianoKey(a, PIANO.G3, t + 0.395, 1.02, 0.061 * v)
        },
        low(a, t, v) {
          pianoKey(a, PIANO.C2, t, 1.16, 0.31 * v, true)
          pianoKey(a, PIANO.G2, t + 0.018, 1.0, 0.09 * v, true)
          pianoKey(a, PIANO.G4, t + 0.012, 0.57, 0.063 * v)
          pianoKey(a, PIANO.Eb4, t + 0.185, 0.74, 0.06 * v)
          pianoKey(a, PIANO.C4, t + 0.335, 0.92, 0.052 * v)
        },
        // Parallel: two right-hand voices climb together in thirds over a deep
        // A1 — paired notes instead of the single-line main-task arpeggios.
        parallel(a, t, v) {
          pianoKey(a, PIANO.A1, t, 1.14, 0.18 * v, true)
          pianoKey(a, PIANO.E2, t + 0.014, 0.98, 0.044 * v, true)
          pianoKey(a, PIANO.Fsharp4, t + 0.012, 0.52, 0.052 * v)
          pianoKey(a, PIANO.A4, t + 0.012, 0.52, 0.047 * v)
          pianoKey(a, PIANO.Gsharp4, t + 0.116, 0.61, 0.053 * v)
          pianoKey(a, PIANO.B4, t + 0.116, 0.61, 0.047 * v)
          pianoKey(a, PIANO.A4, t + 0.23, 0.91, 0.053 * v)
          pianoKey(a, PIANO.Csharp5, t + 0.23, 0.96, 0.049 * v)
        },
        parallelDone(a, t, v) {
          pianoKey(a, PIANO.A1, t, 1.27, 0.18 * v, true)
          pianoKey(a, PIANO.E2, t + 0.018, 1.12, 0.045 * v, true)
          pianoKey(a, PIANO.E4, t + 0.012, 0.52, 0.052 * v)
          pianoKey(a, PIANO.Csharp5, t + 0.012, 0.52, 0.047 * v)
          pianoKey(a, PIANO.Fsharp4, t + 0.098, 0.62, 0.053 * v)
          pianoKey(a, PIANO.D5, t + 0.098, 0.62, 0.047 * v)
          pianoKey(a, PIANO.A4, t + 0.19, 1.03, 0.054 * v)
          pianoKey(a, PIANO.E5, t + 0.19, 1.08, 0.05 * v)
        },
        parallelFail(a, t, v) {
          pianoKey(a, PIANO.D2, t, 0.85, 0.158 * v, true)
          pianoKey(a, PIANO.C2, t + 0.13, 0.92, 0.145 * v, true)
          pianoKey(a, PIANO.Bb1, t + 0.275, 1.13, 0.17 * v, true)
          pianoKey(a, PIANO.F4, t + 0.012, 0.52, 0.054 * v)
          pianoKey(a, PIANO.A4, t + 0.012, 0.52, 0.047 * v)
          pianoKey(a, PIANO.E4, t + 0.131, 0.58, 0.054 * v)
          pianoKey(a, PIANO.G4, t + 0.131, 0.58, 0.047 * v)
          pianoKey(a, PIANO.D4, t + 0.277, 1.02, 0.057 * v)
          pianoKey(a, PIANO.F4, t + 0.277, 1.02, 0.05 * v)
        },
      },
    ]

    // v1.28: pick the cue earned by one polling snapshot of the parallel task
    // board. Only real transitions count: a first sighting (or any task that
    // predates this observer) never rings. One cue per snapshot at most, and a
    // fresh launch wins over a finish absorbed in the same polling window.
    function parallelTaskCue(before, after) {
      const active = status => status === 'running' || status === 'starting'
      const terminal = status => status === 'completed' || status === 'failed' || status === 'interrupted'
      let launched = false
      let settled = ''
      after.forEach((status, id) => {
        const old = before.get(id)
        if (old === undefined) {
          if (active(status)) launched = true
          return
        }
        if (status === old) return
        if (active(status) && !active(old)) {
          launched = true
        } else if (old !== '' && terminal(status) && !terminal(old) && old !== 'canceled') {
          settled = status === 'completed' ? 'parallelDone' : 'parallelFail'
        }
      })
      return launched ? 'parallel' : settled
    }

    function playCue(kind, volume, packId) {
      const level = clamp(Number(volume) || 0, 0, 1)
      if (level <= 0) return
      const audio = ensureAudio()
      if (!audio) return
      const pack = SOUND_PACKS.find(item => item.id === packId) || SOUND_PACKS[0]
      const cue = pack[kind]
      if (typeof cue === 'function') cue(audio, audio.currentTime + 0.02, level)
    }

    // Pantone Color of the Year 2023–2027 + luxury fashion and brand / tech accents.
    const ACCENTS = [
      { id: 'ming', group: 'orient', name: '明黄', en: 'Ming Yellow', sub: '明黄 · 东方亮色', hex: '#FFD60A', ink: '#6B4F00', aux1: '#FF9F1C', aux2: '#FF7A59', fill: '#FFD60A', on: '#241B00' },
      { id: 'aqua', group: 'pantone', year: 2027, name: '水漾蓝', en: 'Aqua Splash', sub: '2027 · PANTONE 14-4812', hex: '#85CED1', ink: '#1B8A92', aux1: '#9FA8FF', aux2: '#FFB7C9' },
      { id: 'cloud', group: 'pantone', year: 2026, name: '云舞白', en: 'Cloud Dancer', sub: '2026 · PANTONE 11-4201', hex: '#F0EEE9', ink: '#8B8375', aux1: '#F1C7BC', aux2: '#E8D59A' },
      { id: 'mocha', group: 'pantone', year: 2025, name: '摩卡慕斯', en: 'Mocha Mousse', sub: '2025 · PANTONE 17-1230', hex: '#A47864', ink: '#8A5B47', aux1: '#E3B48A', aux2: '#D9A5B0' },
      { id: 'peach', group: 'pantone', year: 2024, name: '柔和桃', en: 'Peach Fuzz', sub: '2024 · PANTONE 13-1023', hex: '#FFBE98', ink: '#BF6A3F', aux1: '#FF9BB0', aux2: '#FFE08A' },
      { id: 'magenta', group: 'pantone', year: 2023, name: '非凡洋红', en: 'Viva Magenta', sub: '2023 · PANTONE 18-1750', hex: '#BE3455', ink: '#BE3455', aux1: '#FF7E9D', aux2: '#FFB35C' },
      { id: 'hermes', group: 'brand', name: '爱马仕橙', en: 'Hermès Orange', sub: '经典皮革橙 · 时尚', hex: '#F37021', ink: '#C45000', aux1: '#FFC15A', aux2: '#FF8E72' },
      { id: 'oppo', group: 'brand', name: '欧泊绿', en: 'OPPO Green', sub: 'OPPO 品牌绿', hex: '#1AAE5A', ink: '#0F8B49', aux1: '#9BE564', aux2: '#4FD8E0' },
      { id: 'netease', group: 'brand', name: '云音乐红', en: 'NetEase Red', sub: '网易云音乐红', hex: '#C20C0C', ink: '#C20C0C', aux1: '#FF7A45', aux2: '#FF6FA5' },
      { id: 'volt', group: 'brand', name: '电光紫', en: 'Electric Violet', sub: '电光紫 · 科技', hex: '#7C5CFF', ink: '#6547E8', aux1: '#FF6BD6', aux2: '#4AD8FF' },
      { id: 'hyper', group: 'brand', name: '极客蓝', en: 'Hyper Blue', sub: '极客蓝 · 科技', hex: '#2F6BFF', ink: '#255EE0', aux1: '#5CD6FF', aux2: '#8B7BFF' },
      { id: 'lime', group: 'brand', name: '赛博青柠', en: 'Cyber Lime', sub: '赛博青柠 · 科技', hex: '#B7E735', ink: '#5E7A00', aux1: '#3FE0B0', aux2: '#FFE14D' },
    ]

    // Bright colors such as 明黄 are better as button fills than as small
    // text. Optional `fill` / `on` override the theme-aware primary controls
    // while `ink` remains the readable tone for links, icons, and tinted text.
    const paintAccent = (rootStyle, palette) => {
      rootStyle.setProperty('--lg-accent', palette.hex)
      rootStyle.setProperty('--lg-accent-ink', palette.ink)
      rootStyle.setProperty('--lg-accent-2', palette.aux1)
      rootStyle.setProperty('--lg-accent-3', palette.aux2)
      if (palette.fill) {
        rootStyle.setProperty('--lg-accent-fill', palette.fill)
        rootStyle.setProperty('--lg-accent-on', palette.on || '#241B00')
        rootStyle.setProperty('--lg-accent-dark-fill', palette.fill)
        rootStyle.setProperty('--lg-accent-dark-on', palette.on || '#241B00')
      } else {
        rootStyle.removeProperty('--lg-accent-fill')
        rootStyle.removeProperty('--lg-accent-on')
        rootStyle.removeProperty('--lg-accent-dark-fill')
        rootStyle.removeProperty('--lg-accent-dark-on')
      }
    }

    const SHORTCUT_DEFAULTS = {
      shortcut: 'Ctrl+Alt+K',
      accent: 'Ctrl+Alt+C',
      sound: 'Ctrl+Alt+S',
      version: 'Ctrl+Alt+V',
    }

    const SHORTCUT_ROWS = [
      { id: 'shortcut', label: '呼出快捷键设置' },
      { id: 'accent', label: '主题色面板' },
      { id: 'sound', label: '提示音面板' },
      { id: 'version', label: '版本与回档' },
    ]

    const LOW_BALANCE = 5

    function chordFromEvent(event) {
      const key = event.key
      if (!key || key === 'Control' || key === 'Alt' || key === 'Shift' || key === 'Meta' || key === 'AltGraph') return ''
      const parts = []
      if (event.ctrlKey) parts.push('Ctrl')
      if (event.altKey) parts.push('Alt')
      if (event.shiftKey) parts.push('Shift')
      if (event.metaKey) parts.push('Meta')
      let name = key === ' ' ? 'Space' : key
      if (name.length === 1) name = name.toUpperCase()
      parts.push(name)
      return parts.join('+')
    }

    function readShortcuts() {
      try {
        const parsed = JSON.parse(readPref('lg-shortcuts:v1', '{}'))
        const result = { ...SHORTCUT_DEFAULTS }
        for (const id of Object.keys(SHORTCUT_DEFAULTS)) {
          if (typeof parsed[id] === 'string') result[id] = parsed[id]
        }
        return result
      } catch {
        return { ...SHORTCUT_DEFAULTS }
      }
    }

    function icon(paths, size = 16) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        paths.map((d, i) => h('path', { key: i, d })),
      )
    }

    function DockCard(props) {
      const usage = props.useProjection('tokenUsage') || {}
      const pressure = props.useProjection('contextPressure') || {}
      const runningValue = props.useSession ? props.useSession(snapshot => snapshot.running) : false
      const running = typeof runningValue === 'boolean' ? runningValue : Boolean(runningValue?.running)
      // The latest closed turn decides whether a stop was a failure, a user
      // cancellation, or a normal completion. Keep it as a stable primitive so
      // the chat store only re-renders the dock when the turn boundary changes.
      const turnEndSignal = props.useChat
        ? props.useChat(snapshot => {
            const turns = snapshot && snapshot.timeline && snapshot.timeline.turns
            let newest = null
            if (turns && typeof turns.forEach === 'function') {
              turns.forEach(turn => {
                const end = turn && turn.end
                if (!end) return
                if (!newest || (Number(end.seq) || 0) > (Number(newest.seq) || 0)) newest = end
              })
            }
            if (!newest) return ''
            const reason = newest.data && newest.data.reason
            return (Number(newest.seq) || 0) + ':' + ((reason && reason.kind) || 'unknown')
          })
        : ''

      const [account, setAccount] = React.useState(null)
      const [open, setOpen] = React.useState(false)
      const [soundOpen, setSoundOpen] = React.useState(false)
      const [versionOpen, setVersionOpen] = React.useState(false)
      const [confirmVersion, setConfirmVersion] = React.useState(null)
      const [accentOpen, setAccentOpen] = React.useState(false)
      const [accent, setAccent] = React.useState(() => {
        const saved = readPref('lg-accent:theme:v2', 'aqua')
        return ACCENTS.some(item => item.id === saved) ? saved : 'aqua'
      })
      const [shortcutOpen, setShortcutOpen] = React.useState(false)
      const [shortcuts, setShortcuts] = React.useState(readShortcuts)
      const [recording, setRecording] = React.useState(null)
      const [globalHotkey, setGlobalHotkey] = React.useState('Alt+Space')
      const [hotkeyStatus, setHotkeyStatus] = React.useState(null)
      const [volume, setVolume] = React.useState(() => clamp(Number(readPref('lg-sound:volume', '0.7')) || 0, 0, 1))
      const [muted, setMuted] = React.useState(() => readPref('lg-sound:muted', 'false') === 'true')
      const [cues, setCues] = React.useState(() => {
        const defaults = { start: true, approval: true, done: true, generation: true, fail: true, parallel: true, low: true }
        try {
          const parsed = JSON.parse(readPref('lg-sound:cues', JSON.stringify(defaults))) || {}
          const next = {}
          for (const key of Object.keys(defaults)) next[key] = parsed[key] !== false
          return next
        } catch {
          return defaults
        }
      })
      const [pack, setPack] = React.useState(() => {
        const saved = readPref('lg-sound:pack', 'glass')
        return SOUND_PACKS.some(item => item.id === saved) ? saved : 'glass'
      })
      const [versions, setVersions] = React.useState(null)
      const [sys, setSys] = React.useState(null)
      const [spend, setSpend] = React.useState(null)
      React.useEffect(() => {
        let alive = true
        let timer = 0
        const stop = () => {
          if (timer) window.clearInterval(timer)
          timer = 0
        }
        const load = async () => {
          if (!alive || !isViewActive()) return
          try {
            const query = props.sessionId ? '?session=' + encodeURIComponent(props.sessionId) : ''
            const response = await fetch('/dsh-theme-liquid-glass/spend' + query, {
              credentials: 'same-origin',
              cache: 'no-store',
            })
            if (!response.ok) return
            const value = await response.json()
            if (alive && isViewActive()) setSpend(value)
          } catch {}
        }
        const sync = () => {
          if (!alive) return
          if (!isViewActive()) return stop()
          if (timer) return
          void load()
          timer = window.setInterval(load, 20000)
        }
        const offView = onViewChange(sync)
        sync()
        return () => {
          alive = false
          offView()
          stop()
        }
      }, [props.sessionId])

      const cfg = React.useRef({ volume, muted, cues, pack })
      const rootRef = React.useRef(null)
      const previousRunning = React.useRef(running)
      const turnEndRef = React.useRef(turnEndSignal || '')
      // If the dock mounted while a turn was already in flight, its running
      // flag may never flip to true in this component's lifetime. Keep the
      // existing "finish sounds even after a remount" behaviour by seeding
      // the pending flag from the current running state.
      const awaitingOutcome = React.useRef(running)

      cfg.current = { volume, muted, cues, pack }

      const applyGlobalKey = async combo => {
        setHotkeyStatus(previous => ({ ...(previous || {}), loading: true }))
        try {
          const response = await fetch('/dsh-theme-liquid-glass/hotkey', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ combo }),
          })
          const value = await response.json().catch(() => null)
          if (response.ok && value) {
            setGlobalHotkey(value.combo || combo)
            setHotkeyStatus({ ...value, loading: false })
          } else {
            setHotkeyStatus({ combo, loading: false, ok: false, error: (value && value.error) || ('HTTP ' + response.status) })
          }
        } catch (error) {
          setHotkeyStatus({ combo, loading: false, ok: false, error: String((error && error.message) || error) })
        }
      }

      React.useEffect(() => {
        writePref('lg-sound:volume', volume)
        writePref('lg-sound:muted', muted ? 'true' : 'false')
        writePref('lg-sound:cues', JSON.stringify(cues))
        writePref('lg-sound:pack', pack)
      }, [volume, muted, cues, pack])

      React.useEffect(() => {
        const palette = ACCENTS.find(item => item.id === accent) || ACCENTS[0]
        const rootStyle = document.documentElement.style
        paintAccent(rootStyle, palette)
        writePref('lg-accent:theme:v2', accent)
        fetch('/dsh-theme-liquid-glass/hotkey', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ accent: { hex: palette.hex, ink: palette.ink, aux1: palette.aux1, aux2: palette.aux2 } }),
        }).catch(() => {})
        // The accent is global: keep the vars on <html> while other views
        // (plugin market, plugins, tasks…) are open. The app-level effect in
        // apply() owns the cleanup when the plugin itself is disabled.
      }, [accent])

      React.useEffect(() => {
        writePref('lg-shortcuts:v1', JSON.stringify(shortcuts))
      }, [shortcuts])

      React.useEffect(() => {
        if (!shortcutOpen) return
        let alive = true
        setHotkeyStatus(previous => ({ ...(previous || {}), loading: true }))
        fetch('/dsh-theme-liquid-glass/hotkey', { credentials: 'same-origin', cache: 'no-store' })
          .then(response => (response.ok ? response.json() : null))
          .then(value => {
            if (!alive) return
            if (value) {
              setGlobalHotkey(value.combo || 'Alt+Space')
              setHotkeyStatus({ ...value, loading: false })
            } else {
              setHotkeyStatus({ loading: false, ok: false, error: '无法读取全局热键状态' })
            }
          })
          .catch(error => {
            if (alive) setHotkeyStatus({ loading: false, ok: false, error: String((error && error.message) || error) })
          })
        return () => {
          alive = false
        }
      }, [shortcutOpen])

      React.useEffect(() => {
        const onKeyDown = event => {
          if (recording) {
            if (event.key === 'Escape') {
              event.preventDefault()
              event.stopPropagation()
              setRecording(null)
              return
            }
            if (recording === 'global') {
              if (event.key === 'Backspace' || event.key === 'Delete') {
                event.preventDefault()
                event.stopPropagation()
                setRecording(null)
                void applyGlobalKey('Alt+Space')
                return
              }
              const chord = chordFromEvent(event)
              if (!chord) return
              if (!event.ctrlKey && !event.altKey && !event.metaKey) return
              event.preventDefault()
              event.stopPropagation()
              setRecording(null)
              void applyGlobalKey(chord)
              return
            }
            if (event.key === 'Backspace' || event.key === 'Delete') {
              event.preventDefault()
              event.stopPropagation()
              setShortcuts(previous => ({ ...previous, [recording]: '' }))
              setRecording(null)
              return
            }
            const chord = chordFromEvent(event)
            if (!chord) return
            if (!event.ctrlKey && !event.altKey && !event.metaKey) return
            event.preventDefault()
            event.stopPropagation()
            setShortcuts(previous => ({ ...previous, [recording]: chord }))
            setRecording(null)
            return
          }
          if (event.defaultPrevented || event.repeat) return
          const chord = chordFromEvent(event)
          if (!chord) return
          const row = SHORTCUT_ROWS.find(item => shortcuts[item.id] === chord)
          if (!row) return
          event.preventDefault()
          if (row.id === 'shortcut') {
            setShortcutOpen(value => !value)
            setAccentOpen(false)
            setSoundOpen(false)
            setVersionOpen(false)
            setConfirmVersion(null)
          } else if (row.id === 'accent') {
            setAccentOpen(value => !value)
            setShortcutOpen(false)
            setSoundOpen(false)
            setVersionOpen(false)
            setConfirmVersion(null)
          } else if (row.id === 'sound') {
            setSoundOpen(value => !value)
            setShortcutOpen(false)
            setAccentOpen(false)
            setVersionOpen(false)
            setConfirmVersion(null)
          } else if (row.id === 'version') {
            setVersionOpen(value => !value)
            setShortcutOpen(false)
            setAccentOpen(false)
            setSoundOpen(false)
            setConfirmVersion(null)
          }
        }
        window.addEventListener('keydown', onKeyDown, true)
        return () => window.removeEventListener('keydown', onKeyDown, true)
      }, [recording, shortcuts])

      React.useEffect(() => {
        let alive = true
        fetch('/dsh-theme-liquid-glass/versions', { credentials: 'same-origin', cache: 'no-store' })
          .then(response => (response.ok ? response.json() : null))
          .then(value => {
            if (alive && value) setVersions(value)
          })
          .catch(() => {})
        return () => {
          alive = false
        }
      }, [])

      React.useEffect(() => {
        const unlock = () => {
          ensureAudio()
        }
        window.addEventListener('pointerdown', unlock, { capture: true })
        window.addEventListener('keydown', unlock, { capture: true })
        return () => {
          window.removeEventListener('pointerdown', unlock, { capture: true })
          window.removeEventListener('keydown', unlock, { capture: true })
        }
      }, [])

      const fire = React.useCallback(kind => {
        const current = cfg.current
        if (current.muted) return
        // One 「并行任务」 switch owns the whole parallel-task family:
        // launch, completion and failure flavors all honor the same toggle.
        const gate = kind === 'parallelDone' || kind === 'parallelFail' ? 'parallel' : kind
        if (current.cues && current.cues[gate] === false) return
        playCue(kind, current.volume, current.pack)
      }, [])

      React.useEffect(() => {
        const next = turnEndSignal || ''
        if (next === turnEndRef.current) return
        turnEndRef.current = next
        if (!awaitingOutcome.current) return
        const kind = next.slice(next.lastIndexOf(':') + 1)
        awaitingOutcome.current = false
        // The new timeline boundary is the single source of truth. Do not
        // sound from `running: true -> false` alone: that flag can flip before
        // the boundary is published, and a user stop also flips it. Only DSH's
        // own terminal kinds map to cues; stopped, interrupted, blocked and
        // other non-error endings stay silent.
        if (kind === 'error') fire('fail')
        else if (kind === 'completed') fire('done')
      }, [turnEndSignal, fire])

      React.useEffect(() => {
        if (previousRunning.current === running) return
        previousRunning.current = running
        if (running) {
          awaitingOutcome.current = true
          fire('start')
        }
      }, [running, fire])

      // v1.28: dedicated cues for the parallel task board. The board keeps its
      // own task state per parent session; this read-only observer watches that
      // public snapshot for status transitions. Mounting or switching sessions
      // only records a baseline, so old events are never replayed.
      React.useEffect(() => {
        const sessionId = props.sessionId
        if (!sessionId) return undefined
        let alive = true
        let inFlight = false
        let failures = 0
        let timer = 0
        let previous = null
        const schedule = delay => {
          if (!alive || document.hidden) return
          window.clearTimeout(timer)
          timer = window.setTimeout(poll, delay)
        }
        const poll = async () => {
          if (!alive || inFlight) return
          if (document.hidden) {
            schedule(1600)
            return
          }
          inFlight = true
          let delay = 1600
          try {
            const response = await fetch('/api/parallel-tasks?action=state&sessionId=' + encodeURIComponent(String(sessionId)), {
              credentials: 'same-origin',
              cache: 'no-store',
            })
            const value = response.ok ? await response.json().catch(() => null) : null
            if (!value || value.ok !== true || !Array.isArray(value.tasks)) {
              failures += 1
              previous = null
              delay = Math.min(15000, 1600 * Math.pow(2, Math.min(4, failures)))
            } else {
              failures = 0
              const snapshot = new Map()
              for (const task of value.tasks) {
                if (task && task.id !== undefined && task.id !== null) snapshot.set(String(task.id), String(task.status || ''))
              }
              const before = previous
              previous = snapshot
              if (before && alive) {
                const cue = parallelTaskCue(before, snapshot)
                if (cue) fire(cue)
              }
            }
          } catch {
            failures += 1
            previous = null
            delay = Math.min(15000, 1600 * Math.pow(2, Math.min(4, failures)))
          } finally {
            inFlight = false
            if (alive) schedule(delay)
          }
        }
        const onVisible = () => {
          if (document.hidden || !alive) return
          window.clearTimeout(timer)
          void poll()
        }
        document.addEventListener('visibilitychange', onVisible)
        window.addEventListener('focus', onVisible)
        void poll()
        return () => {
          alive = false
          window.clearTimeout(timer)
          document.removeEventListener('visibilitychange', onVisible)
          window.removeEventListener('focus', onVisible)
        }
      }, [props.sessionId, fire])

      // v1.30: 「生成完成」has its own cue. The workbench plugin dispatches one
      // window event per polling snapshot in which local media jobs just
      // reached done (images, videos, upscales, restores, training, film
      // renders). It is independent of the main task's turn-end 'done' sound,
      // and fire() applies the usual mute / volume / per-cue switch.
      React.useEffect(() => {
        const onGenerationDone = event => {
          const detail = event && event.detail
          if (!detail || !detail.count) return
          fire('generation')
        }
        window.addEventListener('dsh-workbench-generation-complete', onGenerationDone)
        return () => window.removeEventListener('dsh-workbench-generation-complete', onGenerationDone)
      }, [fire])

      React.useEffect(() => {
        document.body.dataset.lgRunning = running ? 'true' : 'false'
        return () => {
          delete document.body.dataset.lgRunning
        }
      }, [running])

      React.useEffect(() => {
        if (!soundOpen && !versionOpen) return
        let alive = true
        fetch('/dsh-theme-liquid-glass/versions', { credentials: 'same-origin', cache: 'no-store' })
          .then(response => (response.ok ? response.json() : null))
          .then(value => {
            if (alive && value) setVersions(value)
          })
          .catch(() => {})
        return () => {
          alive = false
        }
      }, [soundOpen, versionOpen])

      React.useEffect(() => {
        const readKeys = () =>
          new Set(
            Array.from(document.querySelectorAll('[data-approval-key]')).map(el => el.getAttribute('data-approval-key')),
          )
        let seen = readKeys()
        const observer = new MutationObserver(() => {
          const next = readKeys()
          let added = false
          next.forEach(key => {
            if (!seen.has(key)) added = true
          })
          seen = next
          if (added) fire('approval')
        })
        observer.observe(document.body, { childList: true, subtree: true })
        return () => observer.disconnect()
      }, [fire])

      React.useEffect(() => {
        let alive = true
        let timer = 0
        const stop = () => {
          if (timer) window.clearInterval(timer)
          timer = 0
        }
        const load = async () => {
          if (!alive || !isViewActive()) return
          try {
            const response = await fetch('/dsh-theme-liquid-glass/account', {
              credentials: 'same-origin',
              cache: 'no-store',
            })
            if (!response.ok) {
              if (alive && isViewActive()) setAccount(null)
              return
            }
            const value = await response.json()
            if (alive && isViewActive()) setAccount(value)
          } catch {}
        }
        const sync = () => {
          if (!alive) return
          if (!isViewActive()) return stop()
          if (timer) return
          void load()
          timer = window.setInterval(load, 60000)
        }
        const offView = onViewChange(sync)
        sync()
        return () => {
          alive = false
          offView()
          stop()
        }
      }, [])

      React.useEffect(() => {
        let alive = true
        let timer = 0
        const stop = () => {
          if (timer) window.clearInterval(timer)
          timer = 0
        }
        const load = async () => {
          if (!alive || !isViewActive()) return
          try {
            const response = await fetch('/dsh-theme-liquid-glass/sys', {
              credentials: 'same-origin',
              cache: 'no-store',
            })
            if (!response.ok) return
            const value = await response.json()
            if (alive && isViewActive()) setSys(value)
          } catch {}
        }
        const sync = () => {
          if (!alive) return
          if (!isViewActive()) return stop()
          if (timer) return
          void load()
          timer = window.setInterval(load, 2500)
        }
        const offView = onViewChange(sync)
        sync()
        return () => {
          alive = false
          offView()
          stop()
        }
      }, [])

      React.useEffect(() => {
        if (!soundOpen && !versionOpen && !accentOpen && !shortcutOpen) return
        const onDown = event => {
          if (!rootRef.current?.contains(event.target)) {
            setSoundOpen(false)
            setVersionOpen(false)
            setAccentOpen(false)
            setShortcutOpen(false)
            setRecording(null)
            setConfirmVersion(null)
          }
        }
        const onKey = event => {
          if (event.key === 'Escape') {
            setSoundOpen(false)
            setVersionOpen(false)
            setAccentOpen(false)
            setShortcutOpen(false)
            setRecording(null)
            setConfirmVersion(null)
          }
        }
        document.addEventListener('pointerdown', onDown)
        document.addEventListener('keydown', onKey)
        return () => {
          document.removeEventListener('pointerdown', onDown)
          document.removeEventListener('keydown', onKey)
        }
      }, [soundOpen, versionOpen, accentOpen, shortcutOpen])

      const inputTokens = num(usage.uncachedInputTokens)
      const outputTokens = num(usage.outputTokens)
      const cacheRead = num(usage.cacheReadTokens)
      const cacheWrite = num(usage.cacheWriteTokens)
      const total = inputTokens + outputTokens + cacheRead + cacheWrite
      const contextWindow = num(pressure.contextWindow)
      const projected = num(pressure.projectedTokens ?? pressure.pressureTokens)
      const percent = contextWindow > 0 ? clamp(Math.round((projected / contextWindow) * 100), 0, 100) : 0
      const hitBase = cacheRead + inputTokens
      const hitRate = hitBase > 0 ? Math.round((cacheRead / hitBase) * 1000) / 10 : 0
      const contextWarn = contextWindow > 0 && percent >= 70
      const contextHot = contextWindow > 0 && percent >= 85
      const contextRemaining = contextWindow > 0 ? Math.max(0, contextWindow - projected) : 0

      const radius = 9
      const circumference = 2 * Math.PI * radius
      const dash = (percent / 100) * circumference

      const wallets = account?.balance?.status === 'ready' ? account.balance.value : []
      const balanceText = wallets.length > 0
        ? wallets.map(wallet => money(wallet.balance, wallet.currency)).join(' / ')
        : '—'
      const topUp = account?.state?.links?.topUpUrl || 'https://platform.deepseek.com/top_up'
      const spendOk = Boolean(spend && spend.ok)
      const projectSpendText = spendOk && spend.project ? money(spend.project.cost, 'CNY') : '—'
      const sessionSpendText = spendOk && spend.session ? money(spend.session.cost, 'CNY') : '—'
      const spendTitle = spendOk && spend.project
        ? '项目消费（当前工作区全部会话）' + projectSpendText + ' · 本次 ' + sessionSpendText +
          '\n' + (spend.project.sessions || 0) + ' 个会话 · ' + (spend.project.calls || 0) + ' 次模型调用 · ' + (spend.project.turns || 0) + ' 轮' +
          '\n按 DeepSeek 官方公开价估算（含北京时间峰谷，不含法定节假日）；实际扣费以平台账单为准'
        : '正在统计项目消费…'
      const spendClock = spendOk && spend.at
        ? new Date(spend.at).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false })
        : ''
      const spendShare = spendOk && spend.project && spend.session && Number(spend.project.cost) > 0
        ? Math.round((Number(spend.session.cost) / Number(spend.project.cost)) * 100)
        : null

      const lowBalance = wallets.some(wallet => (Number(wallet.balance) || 0) < (wallet.currency === 'CNY' ? LOW_BALANCE : 1))
      const lowBalanceArmed = React.useRef(false)
      React.useEffect(() => {
        if (lowBalance && !lowBalanceArmed.current) {
          lowBalanceArmed.current = true
          fire('low')
        } else if (!lowBalance) {
          lowBalanceArmed.current = false
        }
      }, [lowBalance, fire])

      const segment = (tokens, className) =>
        h('i', {
          key: className,
          className,
          style: { width: total > 0 ? (tokens / total) * 100 + '%' : '0%' },
        })

      const speaker = icon([
        'M4 9.5v5h3l5 4V5.5l-5 4H4z',
        muted ? 'M16.5 9.5l4 5' : 'M16.5 8.5a4.6 4.6 0 010 7',
        muted ? 'M20.5 9.5l-4 5' : 'M19 6.6a8 8 0 010 10.8',
      ])

      const shortcutIcon = icon([
        'M4.5 8.5a2 2 0 012-2h11a2 2 0 012 2v7a2 2 0 01-2 2h-11a2 2 0 01-2-2v-7z',
        'M7.5 10h.01M10 10h.01M12.5 10h.01M15 10h.01M16.5 10h.01M8.5 14h7',
      ])

      const cueRow = (kind, label, badge, hint) =>
        h(
          'div',
          { className: 'lg-sound-row', key: kind, 'data-cue': kind, title: hint || undefined },
          h('button', {
            className: 'lg-switch',
            type: 'button',
            'data-on': cues[kind] ? 'true' : 'false',
            'aria-label': label,
            'aria-pressed': cues[kind] ? 'true' : 'false',
            onClick: () => setCues(previous => ({ ...previous, [kind]: !previous[kind] })),
          }),
          h('span', null, label, badge ? h('i', { className: 'lg-cue-badge' }, badge) : null),
          h(
            'button',
            {
              className: 'lg-sound-preview',
              type: 'button',
              'aria-label': '试听' + label,
              onClick: () => {
                playCue(kind, muted ? 0 : volume, pack)
              },
            },
            h('svg', { width: 10, height: 10, viewBox: '0 0 10 10', 'aria-hidden': 'true' }, h('path', { d: 'M2.5 1.5l6 3.5-6 3.5z', fill: 'currentColor' })),
          ),
        )

      const refreshVersions = async () => {
        try {
          const response = await fetch('/dsh-theme-liquid-glass/versions', { credentials: 'same-origin', cache: 'no-store' })
          if (response.ok) setVersions(await response.json())
        } catch {}
      }

      const backupVersion = async () => {
        try {
          const response = await fetch('/dsh-theme-liquid-glass/versions/backup', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ note: '手动备份' }),
          })
          if (response.ok) setVersions(await response.json())
        } catch {}
      }

      const restoreVersion = async version => {
        try {
          const response = await fetch('/dsh-theme-liquid-glass/versions/restore', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ version }),
          })
          if (!response.ok) return
          const value = await response.json()
          setVersions(previous => ({ ...(previous || {}), current: value.current, versions: value.versions }))
        } catch {}
      }

      const packBlock = h(
        React.Fragment,
        null,
        h('div', { className: 'lg-sound-sub' }, '音色库'),
        h(
          'div',
          { className: 'lg-packs' },
          SOUND_PACKS.map(item =>
            h(
              'button',
              {
                key: item.id,
                type: 'button',
                className: 'lg-pack',
                title: item.hint,
                'data-on': item.id === pack ? 'true' : 'false',
                'aria-pressed': item.id === pack ? 'true' : 'false',
                onClick: () => {
                  setPack(item.id)
                  playCue('start', muted ? 0 : volume, item.id)
                },
              },
              item.name,
              item.tag ? h('i', { className: 'lg-pack-tag' }, item.tag) : null,
            ),
          ),
        ),
        h('div', { className: 'lg-pack-hint' }, (SOUND_PACKS.find(item => item.id === pack) || SOUND_PACKS[0]).hint),
      )

      const versionPanel = versionOpen
        ? h(
            'div',
            { className: 'lg-sound-pop lg-ver-pop', role: 'dialog', 'aria-label': '版本与回档' },
            h(
              'div',
              { className: 'lg-sound-title' },
              h('span', null, '版本与回档'),
              h('button', { className: 'lg-ver-btn', type: 'button', onClick: backupVersion }, '备份当前'),
            ),
      h('div', { className: 'lg-ver-hero' }, 'v' + ((versions && versions.current) || '1.31.0')),
            versions && Array.isArray(versions.versions)
              ? h(
                  'div',
                  { className: 'lg-ver-list' },
                  versions.versions
                    .slice()
                    .reverse()
                    .map(item =>
                      h(
                        'div',
                        { className: 'lg-ver-row', key: item.version },
                        h(
                          'div',
                          { className: 'lg-ver-main' },
                          h('span', { className: 'lg-ver-name' }, 'v' + item.version),
                          item.note ? h('span', { className: 'lg-ver-note', title: item.note }, item.note) : null,
                        ),
                        item.version === versions.current
                          ? h('span', { className: 'lg-ver-tag' }, '当前')
                          : h(
                              'button',
                              {
                                className: 'lg-ver-restore' + (confirmVersion === item.version ? ' lg-confirm' : ''),
                                type: 'button',
                                onClick: () => {
                                  if (confirmVersion === item.version) {
                                    setConfirmVersion(null)
                                    void restoreVersion(item.version)
                                  } else {
                                    setConfirmVersion(item.version)
                                  }
                                },
                              },
                              confirmVersion === item.version ? '确认回档' : '回档',
                            ),
                      ),
                    ),
                )
              : h('div', { className: 'lg-ver-loading' }, '读取版本…'),
            h('div', { className: 'lg-ver-foot' }, '备份会把当前界面另存为新版本；回档会还原该版本的样式与设置。'),
          )
        : null

      const accentCurrent = ACCENTS.find(item => item.id === accent) || ACCENTS[0]

      const accentRow = item =>
        h(
          'button',
          {
            key: item.id,
            type: 'button',
            className: 'lg-accent-item',
            title: item.en + ' · ' + item.sub,
            'data-on': item.id === accent ? 'true' : 'false',
            'aria-pressed': item.id === accent ? 'true' : 'false',
            onClick: () => setAccent(item.id),
          },
          h('span', { className: 'lg-accent-swatch', style: { background: item.hex } }),
          h(
            'span',
            { className: 'lg-accent-text' },
            h('b', null, item.name),
            h('span', null, item.sub),
          ),
        )

      const accentPanel = accentOpen
        ? h(
            'div',
            { className: 'lg-sound-pop lg-accent-pop', role: 'dialog', 'aria-label': '年度主题色' },
            h(
              'div',
              { className: 'lg-sound-title' },
              h('span', null, '主题色'),
              h('span', { className: 'lg-accent-cur' }, accentCurrent.year ? accentCurrent.year + ' · ' + accentCurrent.name : accentCurrent.name),
            ),
            h(
              'div',
              { className: 'lg-accent-list' },
              h('div', { className: 'lg-accent-group' }, '东方色谱 · 传统色'),
              ACCENTS.filter(item => item.group === 'orient').map(accentRow),
              h('div', { className: 'lg-accent-group' }, '潘通年度色 2023–2027'),
              ACCENTS.filter(item => item.group === 'pantone').map(accentRow),
              h('div', { className: 'lg-accent-group' }, '品牌 · 时尚 · 科技'),
              ACCENTS.filter(item => item.group === 'brand').map(accentRow),
            ),
            h('div', { className: 'lg-ver-foot' }, '潘通年度代表色（Color of the Year，2023–2027）、品牌时尚 / 科技灵感色与东方传统色；只用于关键信息与焦点。'),
          )
        : null

      const shortcutPanel = shortcutOpen
        ? h(
            'div',
            { className: 'lg-sound-pop lg-shortcut-pop', role: 'dialog', 'aria-label': '快速呼出与快捷键' },
            h(
              'div',
              { className: 'lg-sound-title' },
              h('span', null, '快速呼出'),
              h('span', { className: 'lg-accent-cur' }, recording === 'global' ? '按下组合键…' : (hotkeyStatus && hotkeyStatus.ok ? '全局已启用' : '全局热键')),
            ),
            h(
              'div',
              { className: 'lg-global-wrap' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'lg-global-key' + (recording === 'global' ? ' lg-sc-recording' : ''),
                  'aria-label': '设置全局呼出快捷键',
                  onClick: () => setRecording(value => (value === 'global' ? null : 'global')),
                },
                recording === 'global' ? '按下组合键…' : globalHotkey,
              ),
            ),
            h(
              'div',
              { className: 'lg-sc-note' },
              recording === 'global'
                ? '直接按 Ctrl / Alt / Shift + 键；Esc 取消，Backspace 恢复 Alt+Space。'
                : (hotkeyStatus && hotkeyStatus.ok
                  ? '系统级热键已注册：在任意应用里按下，会把 DeepSeek Harness 窗口带到前台。'
                  : (hotkeyStatus && hotkeyStatus.loading
                    ? '正在读取全局热键状态…'
                    : '全局热键未启用' + (hotkeyStatus && hotkeyStatus.error ? '：' + hotkeyStatus.error : ''))),
            ),
            h('div', { className: 'lg-sc-sub' }, '局内面板快捷键'),
            h(
              'div',
              { className: 'lg-sc-list' },
              SHORTCUT_ROWS.map(row =>
                h(
                  'div',
                  { className: 'lg-sc-row', key: row.id },
                  h('span', { className: 'lg-sc-label' }, row.label),
                  h(
                    'button',
                    {
                      className: 'lg-sc-key' + (recording === row.id ? ' lg-sc-recording' : '') + (!shortcuts[row.id] ? ' lg-sc-empty' : ''),
                      type: 'button',
                      'aria-label': '设置「' + row.label + '」的快捷键',
                      onClick: () => setRecording(value => (value === row.id ? null : row.id)),
                    },
                    recording === row.id ? '按下组合键…' : (shortcuts[row.id] || '未设置'),
                  ),
                  h(
                    'button',
                    {
                      className: 'lg-sc-clear',
                      type: 'button',
                      'aria-label': '清除「' + row.label + '」的快捷键',
                      title: '清除',
                      onClick: () => {
                        setShortcuts(previous => ({ ...previous, [row.id]: '' }))
                        setRecording(null)
                      },
                    },
                    '×',
                  ),
                ),
              ),
            ),
            h('div', { className: 'lg-sc-note' }, '点击键位后按下 Ctrl / Alt + 组合键；Esc 取消，Backspace 清除。'),
            h('div', { className: 'lg-sc-fixed' }, h('span', null, '插件市场搜索'), h('b', null, '/')),
            h('div', { className: 'lg-ver-foot' }, '全局热键在任何应用中生效；局内快捷键在输入框里也生效。'),
            h(
              'button',
              {
                className: 'lg-linkbtn',
                type: 'button',
                onClick: () => {
                  setShortcuts({ ...SHORTCUT_DEFAULTS })
                  setRecording(null)
                  void applyGlobalKey('Alt+Space')
                },
              },
              '恢复默认',
            ),
          )
        : null

      const soundPanel = soundOpen
        ? h(
            'div',
            { className: 'lg-sound-pop', role: 'dialog', 'aria-label': '提示音设置' },
            h(
              'div',
              { className: 'lg-sound-title' },
              h('span', null, '提示音'),
              h('button', {
                className: 'lg-icon-btn',
                type: 'button',
                'aria-label': muted ? '取消静音' : '静音',
                onClick: () => setMuted(value => !value),
              }, speaker),
            ),
            h('input', {
              className: 'lg-sound-range',
              type: 'range',
              min: 0,
              max: 1,
              step: 0.05,
              value: muted ? 0 : volume,
              'aria-label': '音量',
              onChange: event => {
                const next = clamp(Number(event.target.value) || 0, 0, 1)
                setVolume(next)
                if (next > 0) setMuted(false)
              },
            }),
            h('div', { className: 'lg-sound-foot' }, h('span', null, muted ? '已静音' : '音量'), h('span', null, Math.round((muted ? 0 : volume) * 100) + '%')),
            h('div', {
              className: 'lg-sound-boost',
              title: '提示音经统一母带增益与动态压缩，并加入柔和八度泛音',
            }, '存在感增强 · 起音更清晰 · 尾音更饱满'),
            cueRow('start', '任务开始'),
            cueRow('approval', '需要审批'),
            cueRow('done', '任务完成'),
            cueRow('generation', '生成完成', '新声', '工作台的图片、视频、放大、修复、训练或导演成片成功完成时提醒；与主任务「任务完成」不同的独立音型'),
            cueRow('fail', '任务失败'),
            cueRow('parallel', '并行任务', '双声', '并行任务启动、完成或失败时提醒；与主任务提示音不同的双声部音型'),
            cueRow('low', '余额不足'),
            h('div', { className: 'lg-cue-note' }, '余额低于 ' + (LOW_BALANCE) + ' 元时自动提醒'),
            packBlock,
          )
        : null

      const detail = h(
        'div',
        { className: 'lg-dock-pop', id: 'lg-dock-detail', role: 'group', 'aria-label': '用量与技术明细' },
        h(
          'div',
          { className: 'lg-pop-title' },
          h('span', null, '用量明细'),
          h('span', { className: 'lg-pop-title-sub' }, (spendClock ? '更新于 ' + spendClock + ' · ' : '') + '点击用量可固定'),
        ),
        h(
          'div',
          { className: 'lg-pop-row' },
          h('b', { className: 'lg-pop-context-pct' }, contextWindow > 0 ? percent + '%' : '—'),
          h('span', { className: 'lg-pop-muted' }, '上下文'),
          h('span', { className: 'lg-pop-muted' }, contextWindow > 0 ? compact(projected) + ' / ' + compact(contextWindow) : '等待数据'),
          contextWindow > 0 ? h('span', { className: 'lg-pop-muted' }, '余 ' + compact(contextRemaining)) : null,
          h('span', { className: 'lg-pop-muted lg-pop-right' }, '缓存 ' + (hitRate > 0 ? hitRate + '%' : '—')),
        ),
        h('div', { className: 'lg-bar lg-pop-bar' }, [
          segment(inputTokens, 'lg-bar-in'),
          segment(cacheRead + cacheWrite, 'lg-bar-cache'),
          segment(outputTokens, 'lg-bar-out'),
        ]),
        h(
          'div',
          { className: 'lg-pop-grid' },
          [
            ['输入', compact(inputTokens)],
            ['输出', compact(outputTokens)],
            ['缓存读取', compact(cacheRead)],
            ['缓存写入', compact(cacheWrite)],
          ].map(([label, value]) =>
            h('div', { className: 'lg-pop-item', key: label }, h('span', null, label), h('b', null, value)),
          ),
        ),
        h(
          'div',
          { className: 'lg-pop-row' },
          h('span', { className: 'lg-pop-label' }, '系统'),
          h('span', null, 'CPU ' + (sys && typeof sys.cpu === 'number' ? sys.cpu + '%' : '—')),
          h('span', null, 'GPU ' + (sys && typeof sys.gpu === 'number' ? sys.gpu + '%' : '—')),
          h('span', { className: 'lg-pop-muted lg-pop-right' }, '↑' + speed(sys && sys.netTx) + ' ↓' + speed(sys && sys.netRx)),
        ),
        h(
          'div',
          { className: 'lg-pop-row' },
          h('span', { className: 'lg-pop-label' }, '消费'),
          h('span', null, '项目 ', h('b', null, '≈' + projectSpendText), ' · 本次 ', h('b', null, '≈' + sessionSpendText)),
          spendShare !== null ? h('span', { className: 'lg-pop-muted lg-pop-right' }, '占 ' + spendShare + '%') : null,
        ),
        h('div', { className: 'lg-pop-foot' }, '按 DeepSeek 官方公开价估算，含北京时间峰谷；实际扣费以平台账单为准。'),
      )

      return h(
        'div',
        {
          className: 'lg-dock',
          ref: rootRef,
          'data-open': open ? 'true' : undefined,
          'data-panels-open': soundOpen || versionOpen || accentOpen || shortcutOpen ? 'true' : undefined,
          onKeyDown: event => {
            if (event.key === 'Escape' && open) setOpen(false)
          },
        },
        h(
          'div',
          { className: 'lg-dock-card' },
          h(
            'span',
            { className: 'lg-ring', 'aria-hidden': 'true' },
            h(
              'svg',
              { viewBox: '0 0 22 22' },
              h('circle', { className: 'lg-ring-track', cx: 11, cy: 11, r: radius, fill: 'none' }),
              h('circle', {
                className: 'lg-ring-fill',
                cx: 11,
                cy: 11,
                r: radius,
                fill: 'none',
                strokeDasharray: dash + ' ' + circumference,
              }),
            ),
          ),
          h(
            'div',
            {
              className: 'lg-dock-meta' + (contextHot ? ' lg-dock-meta-hot' : contextWarn ? ' lg-dock-meta-warn' : ''),
              role: 'button',
              tabIndex: 0,
              title: open ? '收起明细' : '悬停查看用量明细',
              'aria-expanded': open ? 'true' : 'false',
              'aria-controls': 'lg-dock-detail',
              onClick: () => setOpen(value => !value),
              onKeyDown: event => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setOpen(value => !value)
                }
              },
            },
            h('span', { className: 'lg-dock-strong' }, contextWindow > 0 ? percent + '%' : '—'),
            h('span', { className: 'lg-dock-muted' }, contextHot ? '即将压缩' : '上下文'),
            h('span', { className: 'lg-dock-chevron', 'aria-hidden': 'true' }, '›'),
          ),
          h(
            'div',
            { className: 'lg-dock-balance lg-group' },
            h('span', { className: 'lg-group-label' }, '账户'),
            h('b', null, balanceText),
            h('a', {
              className: 'lg-dock-topup' + (lowBalance ? ' lg-dock-topup-low' : ''),
              href: topUp,
              target: '_blank',
              rel: 'noreferrer',
              title: lowBalance ? '余额偏低，点击充值' : '充值',
            }, '充值'),
          ),
          h('span', { className: 'lg-dock-spacer' }),
          h(
            'button',
            {
              className: 'lg-verbtn',
              type: 'button',
              'aria-label': '版本与回档',
              'aria-expanded': versionOpen ? 'true' : 'false',
              onClick: () => {
                setVersionOpen(value => !value)
                setSoundOpen(false)
                setAccentOpen(false)
                setShortcutOpen(false)
                setRecording(null)
                setConfirmVersion(null)
              },
            },
            h('span', { className: 'lg-verbtn-dot' }),
      h('span', { className: 'lg-verbtn-label' }, 'v' + ((versions && versions.current) || '1.31.0')),
          ),
          h(
            'button',
            {
              className: 'lg-accentbtn',
              type: 'button',
              'aria-label': '年度主题色',
              'aria-expanded': accentOpen ? 'true' : 'false',
              title: accentCurrent.year
                ? '年度主题色 · ' + accentCurrent.year + ' ' + accentCurrent.name
                : '主题色 · ' + accentCurrent.name + ' · ' + accentCurrent.en,
              onClick: () => {
                setAccentOpen(value => !value)
                setSoundOpen(false)
                setVersionOpen(false)
                setShortcutOpen(false)
                setRecording(null)
                setConfirmVersion(null)
              },
            },
            h('span', { className: 'lg-accentbtn-dot' }),
          ),
          h(
            'button',
            {
              className: 'lg-icon-btn',
              type: 'button',
              'aria-label': '快速呼出',
              'aria-expanded': shortcutOpen ? 'true' : 'false',
              title: '快速呼出 · ' + globalHotkey,
              onClick: () => {
                setShortcutOpen(value => !value)
                setSoundOpen(false)
                setVersionOpen(false)
                setAccentOpen(false)
                setConfirmVersion(null)
                setRecording(null)
              },
            },
            shortcutIcon,
          ),
          h(
            'button',
            {
              className: 'lg-icon-btn',
              type: 'button',
              'aria-label': '提示音设置',
              'aria-expanded': soundOpen ? 'true' : 'false',
              onClick: () => {
                setSoundOpen(value => !value)
                setVersionOpen(false)
                setAccentOpen(false)
                setShortcutOpen(false)
                setRecording(null)
              },
            },
            speaker,
          ),
          soundPanel,
          versionPanel,
          accentPanel,
          shortcutPanel,
        ),
        detail,
      )
    }

    return {
      inject: ['theme', 'slots'],
      apply(ctx) {
        ctx.effect(() => ctx.theme.overrideTokens('dsh-theme-liquid-glass', tokens))

        ctx.effect(() => {
          const style = document.createElement('style')
          style.id = 'dsh-theme-liquid-glass-style'
          style.textContent = css
          document.head.appendChild(style)
          return () => style.remove()
        })

        // v1.31: broadcast whether this page is actually being looked at.
        // The CSS pause, the poller stop/resume and the sheen all subscribe.
        ctx.effect(() => {
          const root = document.documentElement
          const events = [
            [document, 'visibilitychange'],
            [document, 'freeze'],
            [document, 'resume'],
            [window, 'focus'],
            [window, 'blur'],
            [window, 'pageshow'],
            [window, 'pagehide'],
          ]
          let alive = true
          let queued = false
          const queue = () => {
            if (!alive || queued) return
            queued = true
            queueMicrotask(() => {
              queued = false
              if (alive) syncViewState(false)
            })
          }
          for (const [target, name] of events) target.addEventListener(name, queue)
          syncViewState(true)
          return () => {
            alive = false
            for (const [target, name] of events) target.removeEventListener(name, queue)
            viewState = ''
            root.removeAttribute('data-lg-view')
          }
        })

        // The accent lives on <html>, not inside the conversation Dock: it must
        // follow the user into Plugins / Plugin market and any other route.
        ctx.effect(() => {
          const saved = readPref('lg-accent:theme:v2', 'aqua')
          const palette = ACCENTS.find(item => item.id === saved) || ACCENTS[0]
          const rootStyle = document.documentElement.style
          paintAccent(rootStyle, palette)
          return () => {
            rootStyle.removeProperty('--lg-accent')
            rootStyle.removeProperty('--lg-accent-ink')
            rootStyle.removeProperty('--lg-accent-2')
            rootStyle.removeProperty('--lg-accent-3')
            rootStyle.removeProperty('--lg-accent-fill')
            rootStyle.removeProperty('--lg-accent-on')
            rootStyle.removeProperty('--lg-accent-dark-fill')
            rootStyle.removeProperty('--lg-accent-dark-on')
          }
        })

        // Floating quick-input window: deliver a submitted message into the chat composer.
        ctx.effect(() => {
          const staleDebug = document.getElementById('lg-quick-debug')
          if (staleDebug) staleDebug.remove()
          let lastId = ''
          try {
            lastId = window.localStorage.getItem('lg-quick:last') || ''
          } catch {}
          let alive = true
          let timer = 0
          let pulseTimer = 0
          const deliver = text => {
            const card = document.querySelector('[class*="GRgSLq_card"]')
            const editable = card && card.querySelector('[contenteditable="true"]')
            if (!editable || !card) return
            try {
              editable.focus()
              const range = document.createRange()
              range.selectNodeContents(editable)
              const selection = window.getSelection()
              if (selection) {
                selection.removeAllRanges()
                selection.addRange(range)
              }
              document.execCommand('insertText', false, text)
            } catch {}
            card.classList.add('lg-summon-pulse')
            window.clearTimeout(pulseTimer)
            pulseTimer = window.setTimeout(() => card.classList.remove('lg-summon-pulse'), 950)
            window.setTimeout(() => {
              const button = card.querySelector('[class*="GRgSLq_primary"]')
              if (!button) return
              const label = button.getAttribute('aria-label') || button.getAttribute('title') || ''
              if (!/停止|取消/.test(label)) button.click()
            }, 160)
          }
          const poll = async () => {
            if (!alive || !isViewActive()) return
            try {
              const response = await fetch('/dsh-theme-liquid-glass/sys', { credentials: 'same-origin', cache: 'no-store' })
              if (!response.ok) return
              const value = await response.json()
              if (!alive || !isViewActive()) return
              const quick = value.quick
              if (quick && typeof quick.id === 'string' && quick.id !== lastId) {
                lastId = quick.id
                try {
                  window.localStorage.setItem('lg-quick:last', lastId)
                } catch {}
                if (typeof quick.text === 'string' && quick.text.trim()) deliver(quick.text.trim())
              }
            } catch {}
          }
          const stop = () => {
            if (timer) window.clearInterval(timer)
            timer = 0
          }
          const sync = () => {
            if (!alive) return
            if (!isViewActive()) return stop()
            if (timer) return
            void poll()
            timer = window.setInterval(poll, 600)
          }
          const offView = onViewChange(sync)
          sync()
          return () => {
            alive = false
            offView()
            stop()
            window.clearTimeout(pulseTimer)
          }
        })

        // A visible "restore sidebar" button for the collapsed Windows rail.
        ctx.effect(() => {
          const button = document.createElement('button')
          button.type = 'button'
          button.className = 'lg-restore'
          button.setAttribute('aria-label', '恢复侧边栏')
          button.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M9.5 4.8v14.4"/></svg><span class="lg-restore-label">恢复侧边栏</span>'
          const onClick = () => {
            const toggle = document.querySelector('[data-sidebar-toggle]')
            if (toggle && typeof toggle.click === 'function') toggle.click()
          }
          button.addEventListener('click', onClick)
          document.body.appendChild(button)
          return () => {
            button.removeEventListener('click', onClick)
            button.remove()
          }
        })

        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'liquid-glass-dock',
          order: 6,
        }, DockCard))

        if (DEV_PROBE) {
          // Continuously post a class-only DOM outline while probing.
          ctx.effect(() => {
            const timer = window.setInterval(() => dump(), 1600)
            return () => {
              window.clearInterval(timer)
            }
          })
        }

        // "/" focuses the plugin-market search field.
        ctx.effect(() => {
          const onKey = event => {
            if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return
            if (event.key !== '/') return
            const target = event.target
            const tag = target && target.tagName ? String(target.tagName).toLowerCase() : ''
            if (tag === 'input' || tag === 'textarea' || tag === 'select' || (target && target.isContentEditable)) return
            const input = document.querySelector('[class~="nUhMVa_searchField"] input')
            if (!input) return
            event.preventDefault()
            input.focus()
            if (typeof input.select === 'function') input.select()
          }
          window.addEventListener('keydown', onKey)
          return () => window.removeEventListener('keydown', onKey)
        })

        // typing shimmer: flag the composer while text is entering
        ctx.effect(() => {
          let timer = 0
          const onInput = event => {
            const target = event.target
            if (!target || !target.closest || !target.closest('[class*="GRgSLq_card"]')) return
            document.body.dataset.lgTyping = 'true'
            window.clearTimeout(timer)
            timer = window.setTimeout(() => {
              delete document.body.dataset.lgTyping
            }, 900)
          }
          window.addEventListener('input', onInput, true)
          return () => {
            window.removeEventListener('input', onInput, true)
            window.clearTimeout(timer)
            delete document.body.dataset.lgTyping
          }
        })

        // Liquid sheen follows the pointer.
        ctx.effect(() => {
          if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
          const root = document.documentElement
          let raf = 0
          let idle = 0
          let pending = false
          let lastX = 0
          let lastY = 0
          const flush = () => {
            raf = 0
            if (!pending || !isViewActive()) return
            pending = false
            root.style.setProperty('--lg-mx', lastX + 'px')
            root.style.setProperty('--lg-my', lastY + 'px')
            root.style.setProperty('--lg-glow', '0.30')
            window.clearTimeout(idle)
            idle = window.setTimeout(() => root.style.setProperty('--lg-glow', '0'), 650)
          }
          const onMove = (event) => {
            if (!isViewActive()) return
            lastX = event.clientX
            lastY = event.clientY
            pending = true
            if (!raf) {
              raf = window.requestAnimationFrame(flush)
            }
          }
          const onLeave = () => {
            pending = false
            if (raf) window.cancelAnimationFrame(raf)
            raf = 0
            window.clearTimeout(idle)
            idle = 0
            root.style.setProperty('--lg-glow', '0')
          }
          window.addEventListener('pointermove', onMove, { passive: true })
          window.addEventListener('pointerleave', onLeave)
          const offView = onViewChange(state => {
            if (state !== 'active') onLeave()
          })
          return () => {
            offView()
            window.removeEventListener('pointermove', onMove)
            window.removeEventListener('pointerleave', onLeave)
            if (raf) window.cancelAnimationFrame(raf)
            window.clearTimeout(idle)
            root.style.removeProperty('--lg-mx')
            root.style.removeProperty('--lg-my')
            root.style.removeProperty('--lg-glow')
          }
        })
      },
    }
  },
})

// build: v1.31.0
