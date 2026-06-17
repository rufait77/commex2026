# EX NOBO SHONGJOG · COMEX 2026 — Command Center

A military command-center themed dashboard portraying **Exercise NOBO SHONGJOG (COMEX 2026)**,
the communication exercise of **11 Signal Battalion (Radio Relay)**.

Built as a single-purpose briefing / ops-room tool: a geographic operational picture, live
participation and equipment readiness, and the limitations register — all in a "Tactical Phosphor"
console aesthetic.

> **Exercise material — not real-world.** Figures are notional defaults and fully editable in-app.
> Map locations are depicted / approximate, not survey-accurate.

## Sections

- **Overview** — exercise identity, headline stats, equipment-readiness gauge, radar sweep.
- **COMPLAN** — geographic Bangladesh map of the 3 RR Long Link axes, the NTTN optical-fiber
  backbone and hybrid (OF / L3 Harris RR / SATCOM) terminals. Toggle layers, select a node to
  inspect and set link status (UP / DEGRADED / DOWN), and read each axis's relay chain.
- **Manpower** — editable Participation State table (Tech / W Sig / Dvr / Other Trade) with
  auto-computed % and totals.
- **Equipment** — editable Equipment State across Main / Short MW / Optical Fiber, with readiness.
- **Limitations** — the exercise risk register.

## Editing & persistence

Every numeric cell is editable; values persist to `localStorage`. Use **Export** (top bar) to
download the current figures as JSON, and **Reset** to restore defaults.

## Tech

Vite + React + TypeScript, no backend. Fonts (`Saira Condensed`, `JetBrains Mono`) are bundled
offline via `@fontsource`. The map uses a bundled simplified outline and a tiny custom projection —
no mapping library.

## Develop

```bash
npm install
npm run dev      # start the dev server (Vite prints the localhost URL)
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## Source

Content is derived from the briefing deck `EX NOBO SHONGJOG - 131112 Jun 26`. Original briefing
files (`*.pptx`, `*.docx`) are intentionally excluded from the repository via `.gitignore`.
