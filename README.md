# Hatsumōde Kuji 2027 (令和九年 初詣籤)

A frontend-only Japanese New Year *omikuji* ritual and 2027 (Reiwa 9) fortune almanac grounded in traditional Japanese calendars and New Year pop traditions. Everything runs privately inside your browser with zero servers, zero accounts, and zero tracking.

**Live Site:** [https://bocchiyeo.github.io/hatsumode-2027/](https://bocchiyeo.github.io/hatsumode-2027/)  
**Repository:** [https://github.com/bocchiyeo/hatsumode-2027](https://github.com/bocchiyeo/hatsumode-2027)  
**Stack:** React 19 · TypeScript 5.8 · Vite 6 · Tailwind CSS v4 · Vitest 3 · Web Audio API · HTML5 Canvas

---

## 2027 (Reiwa 9 / 丁未) Almanac Overview

The engine models verified traditional rules for **2027 (令和9年)** rather than generic horoscope copy:

| System | 2027 Value / Rule |
| :--- | :--- |
| **Sexagenary Year (*Eto* / 干支)** | **丁未** (*Hinoto-Hitsuji*, Yin Fire Goat). Top harmonies: **卯** (Rabbit) & **亥** (Boar) (*Sangō* 三合), **午** (Horse) (*Shigō* 支合). Tension signs: **丑** (Ox, *Chū* 冲), **子** (Rat, *Gai* 害), **戌** (Dog, *Ha/Kei* 破・刑). |
| **Nine Star Ki (*Kyūsei Kigaku* / 九星気学)** | **九紫火星** (Nine Purple Fire) sits in the Center Palace (*Chūgū* 中宮, *Happō-fusagari* 八方塞がり). Ranked #1 **八白土星** through #9 **五黄土星**. Turns at *Risshun* (**Feb 4, 2027 at 10:46 JST**). |
| **Universal Unlucky Directions** | **五黄殺** (*Goōsatsu*, North), **暗剣殺** (*Ankensatsu*, South), **歳破** (*Saiha*, Northeast opposite `未`). |
| **2027 Lucky Direction (*Ehō* / 恵方)** | **北北西やや北** (NNW slightly North, **345°**, 15° west of due North for Heavenly Stem `丁`). |
| **Super Lucky Days (*Saikyō Kaiunbi* / 最強開運日)** | **Jul 14** (*Tenshanichi* + *Ichiryūmanbaibi*; *Butsumetsu* note), **Sep 26** (*Tenshanichi* `戊申` + *Ichiryūmanbaibi* + *Kamikichi*; *Fujōjubi* / *Senpu* caveat), **Dec 11** (#1 pick: *Tenshanichi* + *Ichiryūmanbaibi* + *Kōshi-no-hi* `甲子の日` + *Ten'on-nichi*; *Shakkō* noon peak 11:00 to 13:00 JST). |
| **Calamity Years (*Yakudoshi* / 厄年)** | Computed via *kazoe-doshi* (`2027 - birthYear + 1`). Men: **25**, **42** (*Taiyaku* 大厄), **61** (*Kanreki*). Women: **19**, **33** (*Taiyaku* 大厄), **37**, **61** (*Kanreki*). Includes *Mae-yaku* (before) and *Ato-yaku* (after). |
| **New Year Pop Ranking (*Saikyō-un* / 最強運)** | Deterministic 576-way ranking across **12 Western Zodiac × 12 Eto × 4 Blood Types** inspired by Japanese New Year morning TV specials. |

---

## User Flow & Features

1. **Entry Sanctuary (`EntrySanctuary.tsx`)**
   - Custom *washi* `Year | Month | Day` birthdate selector (`1900 to 2027`) with an opaque calendar popover (zero native browser date picker chrome).
   - Optional **Gender** chips (unlocks exact *Yakudoshi*) and optional **Blood Type** chips (unlocks 576-way *Saikyō-un* rank).
   - Live **立春 (*Risshun*) cutoff notice** whenever a birthdate falls in January or early February (including Feb 3 and Feb 5 astronomical years).
   - Quick sample presets to preview pre-Risshun, *Sangō*, and *Taiyaku* edge cases right away.

2. **Interactive Wooden *Omikuji* Box (`OmikujiShaker.tsx`)**
   - Tap the hexagonal wooden SVG *omikuji-bako* (`御神籤`) three times to shake, or use **Quick Draw** for reduced motion.
   - Procedural Web Audio foley synthesizes wood rattles, bamboo stick sliding, and a *suzu* shrine bell chime (with a persistent mute toggle in the header).
   - Hybrid probabilities gently nudge authentic shrine proportions (~16% 大吉, ~20% 中吉, ~20% 小吉, ~20% 吉, ~14% 末吉, ~8% 凶, ~2% 大凶) using your 2027 Nine Star Ki rank and 丁未 affinity.

3. **Unfolded 2027 Slip & Keepsakes (`OmikujiSlip.tsx`)**
   - Traditional *washi* slip with vertical kanji tier, official `初詣 2027` vermilion *hanko* stamp on your first draw per birthdate, stick number (`#1 to #100`), *waka*-inspired verse, 8 classic shrine clauses (`願望`, `恋愛`, `学問`, `商売`, `病気`, `旅行`, `失物`, `待人`), and lucky color, charm, and direction.
   - **Tie to *Musubidokoro* (`結ぶ`):** Save and tie slips (especially *Kyō* / *Daikyō*) onto the virtual shrine rack, with a direct shortcut button (`結び所`) in the top navigation bar.
   - **Save Keepsake PNG:** High-DPI vertical card rendered client-side via HTML5 Canvas with all 8 clauses, *hanko* seal, and personal 2027 badges.
   - **Copy Share Link:** Compact `#kuji=...` URL hash codec so friends see the exact same slip with zero backend.
   - **Check Compatibility ↓:** Jumps directly to the promoted next-step Compatibility section right below the slip.

4. **Promoted Compatibility Checker (`CompatibilityTab.tsx`)**
   - Immediately visible beneath the unfolded slip so comparing with a friend, partner, or teammate feels natural without hunting for a tab.
   - Matching read-only and interactive custom date selectors, explicit **Check 2027 Compatibility** / **Update Compatibility** CTA, Eto bond + Five-Element (*Gogyō*) synergy breakdown, 0 to 100 score, and 2027 shared ritual advice.

5. **4-Tab Interactive 2027 Almanac (`AlmanacDashboard.tsx`)**
   - **2027 Profile (`運勢`):** Nine Star Ki card & full 9-star ladder, 丁未 Eto affinity, *Yakudoshi* status & *yakuyoke* tips, and 576-way rank with inline optional updates.
   - **Compass (`方位盤`):** Traditional **South-up** 3×3 Nine-Palace Lo Shu board highlighting personal *Kippōi* (`相生` / `比和`), universal afflictions (`五黄殺`, `暗剣殺`, `歳破`), personal *Honmeisatsu/Tekisatsu*, and a separate North-up **345° *Ehō* dial**.
   - **Lucky Days (`開運日`):** Hero cards for the 3 Super Lucky Days plus month and category filters (`Super Lucky`, `Tenshanichi`, `Wealth / 己巳`, `Grain Multiplied`, `Tiger Day`).
   - **Tying Rack (`結び所`):** Swaying knotted paper strips on a wooden shrine rack and saved draw history persisted in `localStorage` (up to 60 entries).

---

## Architecture & Engineering Highlights

The app separates a **pure, zero-UI TypeScript domain engine** from browser side effects and React presentation:

```text
src/
├── engine/              # Pure deterministic fortune engine (zero DOM/React imports)
│   ├── risshun.ts       # Strict YYYY-MM-DD parsing, Feb 3/4/5 Risshun cutoffs, date clamping
│   ├── kyusei.ts        # Honmeisei formula, 2027 Chūgū Lo Shu board, Kippōi derivation
│   ├── eto.ts           # 60-year Sexagenary calculator & 2027 丁未 affinities
│   ├── yakudoshi.ts     # Kazoe-doshi calamity years, Kanreki, and Risshun cohort notes
│   ├── saikyoRank.ts    # Collision-free deterministic 576-way ranking (1 to 576)
│   ├── omikuji.ts       # Weighted hybrid draw & seeded deterministic slip reconstruction
│   ├── kaiunCalendar.ts # Algorithmic daily kanshi & exact 2027 JST setsuiri calendar
│   ├── compatibility.ts # Eto + Five-Element (Gogyō) compatibility scoring
│   ├── shareCodec.ts    # Base64url #kuji= encoder/decoder with strict runtime validation
│   ├── types.ts         # Shared domain types
│   ├── index.ts         # computeFull2027Profile orchestrator & exports
│   └── __tests__/       # 17 deterministic Vitest unit tests
├── utils/
│   ├── shrineAudio.ts   # Procedural Web Audio synthesizer (zero external audio files)
│   ├── cardCanvas.ts    # High-DPI HTML5 Canvas PNG keepsake exporter (waits for fonts)
│   └── storage.ts       # Schema-validated localStorage wrapper (MAX_STORED_DRAWS = 60)
└── components/          # Daylight Shrine Craft React UI & custom ShrineDatePicker
```

### Notable Implementation Details
- **Timezone-safe date math:** Birthdates are parsed directly as integer `(year, month, day)` tuples instead of `new Date('YYYY-MM-DD')` to eliminate UTC midnight shifts across timezones.
- **Astronomical *Risshun* accuracy (`1900 to 2027`):** Covers standard Feb 4 cutoffs, Feb 3 years (`2021`, `2025`), and all 38 Feb 5 years (`1902 to 1984`).
- **Algorithmic 2027 *Kaiunbi* calendar:** Daily *kanshi* derives from epoch `2000-01-01 = 戊午` paired with exact 2027 JST *setsuiri* boundaries (including `立冬` on `2027-11-08 00:38 JST`), avoiding hand-typed transcription errors.
- **Accessible custom date picker (`ShrineDatePicker.tsx`):** Pairs custom single-line *washi* displays and a solid opaque calendar popover with invisible-overlay native `<select>` elements (`16px` font size to prevent iOS zoom, full keyboard and OS picker support, scoped `Escape` and `focusout` dismissal).
- **Resilient client state:** `sanitizeStoredDraws` rejects corrupted `localStorage` payloads, a top-level `ErrorBoundary` offers one-click recovery, and `hashchange` keeps shared links synced with browser navigation.
- **Accessibility & visual polish:** Warm *washi*/vermilion/sumi palette verified against WCAG AA contrast, roving APG tab keyboard navigation (`ArrowLeft`/`ArrowRight`), `prefers-reduced-motion` support, and responsive layouts tested from `390px` mobile to desktop.

---

## Testing & Local Development

### Prerequisites
- Node.js 20+ (tested on Node 22 in CI and Node 24 locally)
- npm

### Commands
```bash
npm install
npm run dev      # Start local Vite dev server
npm test         # Run 17 Vitest unit tests
npm run build    # Type-check with tsc -b and build static dist/
npm run preview  # Preview the built production bundle locally
```

The unit test suite ([`src/engine/__tests__/engine.test.ts`](src/engine/__tests__/engine.test.ts)) covers *Risshun* Feb 3/4/5 boundaries, leap-year and range clamping, all 9 *Honmeisei* placements and 2027 *Kippōi* sets, 60-year *Eto* affinities, *Yakudoshi* cohorts, collision-free `1 to 576` rankings with valid `Top 1% to 100%` percentiles, seeded *omikuji* reconstruction, algorithmic *kanshi* invariants across every 2027 calendar entry, compatibility scoring, strict share codec validation, and `localStorage` sanitization.

---

## Deployment

Pushes to `main` trigger [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which runs `npm ci`, `npm test`, and `npm run build` (with `base: './'` in `vite.config.ts`), uploads `dist/`, and deploys directly to **GitHub Pages** with least-privilege permissions (`contents: read`, `pages: write`, `id-token: write`).

---

## Privacy & Cultural Note

- **Privacy:** All calculations run locally in your browser. Saved draws and audio preferences stay in `localStorage`. Only if you explicitly click **Copy Share Link** are your birthdate and optional gender/blood type encoded into the client-side URL hash (`#kuji=...`) so a recipient can view your exact reading. No server ever receives or stores this data.
- **Cultural note:** Traditional fortune concepts (*Kyūsei Kigaku*, *Eto*, *Yakudoshi*, *Kaiunbi*, and *omikuji*) are presented for cultural appreciation, fun, and personal reflection.
