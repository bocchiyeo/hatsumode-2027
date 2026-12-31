# Hatsumōde Kuji 2027 (令和九年 初詣籤)

A frontend-only Japanese New Year *omikuji* and 2027 fortune almanac built with React, TypeScript, Vite, Tailwind CSS, and Vitest. Everything runs privately in the browser with zero servers or tracking.

**Live Site:** [https://bocchiyeo.github.io/hatsumode-2027/](https://bocchiyeo.github.io/hatsumode-2027/)

## Features

- **Interactive Wooden *Omikuji* Box** with procedural Web Audio foley (wood rattle, bamboo stick draw, *suzu* bell chime, knot tie) and a mute toggle.
- **Hybrid 2027 Fortune Engine (`src/engine/`):**
  - **Nine Star Ki (九星気学)** with astronomical **立春 (Risshun)** year cutoffs across 1900 to 2027 (including Feb 3 and all 38 Feb 5 years).
  - **2027 丁未 (Hinoto-Hitsuji) Eto Affinity** (`年男・年女`, `三合`, `支合`, `冲`, `害`, `破・刑`).
  - **Yakudoshi (厄年)** check by *kazoe-doshi* (optional gender).
  - **576-Way 最強運 Ranking** combining 12 Zodiac signs, 12 Eto branches, and 4 blood types (optional blood type).
  - **Weighted Omikuji Draw** with deterministic seed reconstruction, *waka*-style verse, 8 shrine clauses, and URL hash sharing (`#kuji=...`).
- **Promoted 2027 Compatibility Checker (`相性占い`)** comparing Eto and Five-Element (*Gogyō*) synergy right below the unfolded slip.
- **Interactive 2027 Almanac:**
  - **2027 Profile** and complete 9-star ranking ladder.
  - **South-Up Nine-Palace Compass (`方位盤`)** showing personal *Kippōi*, universal afflictions (`五黄殺`, `暗剣殺`, `歳破`), and the 2027 *Ehō* (`345°` NNW) dial.
  - **Algorithmically Derived 2027 *Kaiunbi* Calendar** with all 6 *Tenshanichi*, the 3 Super Lucky Days (Jul 14, Sep 26, Dec 11), all 6 *Tsuchinoto-mi* wealth days, and *Ichiryūmanbaibi* highlights.
  - **Persistent *Musubidokoro* (`結び所`) Tying Rack** stored in `localStorage`, plus a clickable shortcut in the header.
- **High-DPI PNG Keepsake Export** rendered client-side on HTML5 Canvas with all 8 clauses.
- **Custom Daylight Shrine Date Picker** styled with warm *washi* paper, vermilion highlights, and a solid opaque calendar popover.

## Architecture

```text
src/
├── engine/          # Pure, zero-UI TypeScript fortune engine (unit-tested with Vitest)
│   └── __tests__/   # 17 deterministic tests covering Risshun, Kyūsei, Eto, Kanshi, and codec logic
├── utils/           # Procedural Web Audio, Canvas PNG exporter, validated localStorage
└── components/      # Daylight Shrine Craft React UI
```

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm test         # Run Vitest unit tests
npm run build    # Type-check and build dist/
npm run preview  # Preview the production bundle locally
```
