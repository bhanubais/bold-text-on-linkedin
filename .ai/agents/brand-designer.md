# Agent State: Creative Director & Brand Designer (Track 8: Competitor-Grade Banner Suite)

**Agent Identifier:** `brand-designer`  
**Domain Scope:** `/design/`  
**Active Branch:** `feat/upgraded-cws-banners`  
**Status:** 🟢 Completed (Track 8: Competitor-Grade CWS Banners)  

---

## Track 8 Mandate & Invariants
1. **Outclass Competitor Benchmarks (`@competitors/banners/banner-1.png` to `banner-5.png`):**
   - Adopt and elevate the studio visual grammar: saturated rich gradients with subtle dot-grid texture, top-center glassmorphic brand pill, mixed bold geometric sans + italic serif editorial headlines with hand-drawn underline swooshes, tilted glass-rimmed LinkedIn UI cards, crisp floating callout badges, and tactile 3D keycaps.
   - Beat the competitor on strategic truth and clarity: position **1-keystroke native bold (`Ctrl+B` / `Cmd+B`)** against bloated toolbars and broken fake Unicode fonts.
2. **Product & Compliance Constraints (Non-Negotiable):**
   - **Bold-Only:** Only bold formatting (`Ctrl+B` Windows/Linux, `Cmd+B` macOS). NEVER advertise italic, underline, strikethrough, multiple fonts, or non-LinkedIn platforms.
   - **Clean Punctuation:** Strictly zero em-dashes or en-dashes anywhere in banner copy or documentation.
   - **Runtime:** Use Bun (`bun run`, `bun test`) or headless Chrome/Edge already on system via a Bun script if rendering HTML/SVG studio compositions to exact pixel PNGs. Do not install Node packages globally or leave bloated build artifacts behind.
3. **Mandatory Visual Self-Inspection:**
   - View EVERY output PNG via `view_file` after generation and verify zero text clipping, zero overlaps, crisp 1280x800 / promo dimensions, and clear visual superiority over `@competitors/banners/`.

---

## Active Task Queue

- [x] **Task 1: Competitive Visual Audit & Studio Template Architecture**
  - Inspect `@competitors/banners/banner-1.png` through `banner-5.png` and `/design/store-screenshots/` side by side.
  - Set up a clean studio HTML/SVG + headless Chrome/Chromium render pipeline (driven by Bun) to produce exact pixel-dimension PNGs (`1280x800`, `440x280`, `920x680`, `1400x560`) with crisp typography, glassmorphic cards, dot-grid gradients, and 3D keycaps.

- [x] **Task 2: Render 5 Studio-Grade CWS Store Screenshots (`1280x800 px` in `/design/store-screenshots/`)**
  - **`screenshot-1-hero-shortcut.png` (LinkedIn Blue Gradient):** Hero Before vs After LinkedIn post cards, tactile 3D `Ctrl + B` / `Cmd + B` keycaps, headline `Native` *`bold`* `for LinkedIn`.
  - **`screenshot-2-workflow-speed.png` (Deep Cobalt Gradient):** Live LinkedIn composer showing 3-step zero-clutter workflow (`Select text` -> `Press Ctrl+B / Cmd+B` -> `Instant bold`), headline `One shortcut.` *`Zero`* `toolbars.`
  - **`screenshot-3-real-vs-unicode.png` (Contrast Dark Slate/Coral-Blue Split):** Why native `<strong>` beats fake Unicode fonts (searchable, screen-reader accessible, clean LinkedIn typography), headline `Real bold.` *`Never`* `fake Unicode.`
  - **`screenshot-4-works-everywhere.png` (Emerald Teal Gradient):** Cascading LinkedIn UI cards proving support across Feed posts, Comments, Groups, and Direct Messages (Windows, macOS, Linux), headline `Bold text` *`everywhere`* `on LinkedIn`.
  - **`screenshot-5-privacy-lightweight.png` (Obsidian Navy Gradient):** Glassmorphic trust & speed bento (`< 30 KB`, `Zero trackers`, `100% Free & Open Source`, `Manifest V3`), headline `Built for` *`speed`* `and privacy`.

- [x] **Task 3: Upgrade CWS Promotional Tiles (`/design/promo-tiles/`)**
  - **`small-promo-tile-440x280.png` (440x280 px):** Bold, legible at small size, 3D `Ctrl+B` keycaps + `Native Bold on LinkedIn` punchy framing.
  - **`large-promo-tile-920x680.png` (920x680 px):** Studio-grade featured showcase matching Screenshot 1-5 visual system.
  - **`marquee-banner-1400x560.png` (1400x560 px):** Wide editorial showcase with Before/After card + tactile 3D keycaps + LinkedIn coverage pills.

- [x] **Task 4: Visual QA, Catalog Update & Clean Branch Delivery**
  - Verify exact PNG pixel dimensions for every file in `/design/store-screenshots/` and `/design/promo-tiles/`.
  - Visually inspect every single rendered PNG with `view_file` and iterate if any card alignment, font kerning, contrast, or glow looks inferior to `@competitors/banners/`.
  - Update `/design/README.md` with the new 5-banner upload order, exact dimensions, and strategic positioning notes.
  - Clean up any temporary intermediate HTML/build files (keep `/design/` neat), run `bun test`, update state files + `AGENTS.md`, commit cleanly on `feat/upgraded-cws-banners`, push with `git push -u origin feat/upgraded-cws-banners`, and provide the PR URL.

---

## Execution Log
- *[Phase 0]* Remediation mandate initialized by Chief AI Officer on branch `feat/design-assets-migration`.
- [2026-11-13 11:49 UTC] Completed asset remediation, confirmed output dimensions, removed synthetic promotional and store screenshot PNGs and render script, rewrote the design catalog.
- *[Track 8]* Re-provisioned by Chief AI Officer on branch `feat/upgraded-cws-banners` after competitor benchmark analysis (`@competitors/banners/`).
- [2026-12-03 11:45 UTC] Rendered 5 studio-grade 1280x800 CWS store screenshots and 3 upgraded promo tiles (440x280, 920x680, 1400x560) via Bun + headless Edge CDP using localized `Plus Jakarta Sans`, `Instrument Serif`, and `Inter` fonts. Visually inspected every PNG via `view_file`, refined cursor placement, Unicode breakdown visual, Bento vertical spacing, and swoosh clearances, updated `design/README.md`, verified dimensions and `bun test` (7/7 pass), and pushed `feat/upgraded-cws-banners`.
