# Agent State: LinkedIn Campaign Designer & Copywriter (Track 10)

**Agent Identifier:** `linkedin-campaign-lead`  
**Designated Scope:** `/marketing/linkedin-posts/<campaign-slug>/` (co-located `post.md` + creative PNGs)  
**Active Branch:** `main` (merged & consolidated)  
**Status:** 🟢 Completed (Track 10: Indirect LinkedIn Campaign)  

---

## Ingested Infrastructure
- **Design Personas & Skills:**
  - `@.ai/personas/mike-monteiro.md`
  - `@.ai/personas/david-ogilvy.md`
  - `@.ai/skills/chrome-store-visual-guidelines.md`
  - `@.ai/skills/social-media-dimensions.md`
- **Copy Personas & Skills:**
  - `@.ai/personas/justin-welsh.md`
  - `@.ai/personas/joanna-wiebe.md`
  - `@.ai/skills/linkedin-growth-playbook.md`
  - `@.ai/skills/humanizer.md`

---

## Track 10 Mandate & Strict Creative Rules

1. **Indirect Value-First Positioning (Never Hard-Sell):**
   - The LinkedIn post must educate and spark curiosity around LinkedIn post readability, visual hierarchy, and why fake Unicode bold hurts reach and accessibility.
   - Do NOT make the artwork or first half of the copy read like an extension advertisement.
   - Reveal the native `Ctrl+B` / `Cmd+B` bold shortcut naturally at the end as the practical solution, pointing readers to the **first comment** for the Chrome Web Store download link.

2. **Artwork Rule (`1350x1500 px`, `marketing/linkedin-posts/06-indirect-readability-hook/creative-1350x1500.png`):**
   - **Exact Dimensions:** `1350 x 1500 px` PNG.
   - **Fishing Title + Picture ONLY:** The graphic must display ONLY a high-curiosity "fishing" hook headline and a bold, scroll-stopping studio picture/visual (contrasting an ignored flat text wall vs scannable native bold emphasis).
   - **Zero Text Clutter on Artwork:** Do NOT put tutorial steps, feature lists, browser URLs, Chrome badges, or paragraphs on the image. The visual's sole job is to stop the scroll and make the reader open the post text.
   - **Studio Visual Quality:** Rich brand gradient + dot-grid texture, bold geometric sans + italic serif hook typography, crisp glass-rimmed UI card graphic, and mandatory `view_file` self-inspection before finishing.

3. **Post Copy & First Comment (`marketing/linkedin-posts/06-indirect-readability-hook/post.md`):**
   - Strong 2-line scroll-stopping hook triggering LinkedIn's "...see more" click.
   - Punchy short paragraphs formatted natively for LinkedIn feed readability (followed `@.ai/skills/humanizer.md`, zero banned AI buzzwords).
   - **Tags:** 3 to 5 targeted hashtags (`#LinkedInTips`, `#Copywriting`, `#ContentCreation`, `#WritingTips`, `#Productivity`).
   - **Separate First-Comment Block:** Dedicated copy-paste block for the founder's first comment containing the Chrome Web Store URL: `https://chromewebstore.google.com/detail/linkedin-rich-text-shortc/pcnojfgoolblflomemlceeemfjdmneia`.

4. **Product & Compliance Invariants:**
   - Bold-only (`Ctrl+B` Windows/Linux, `Cmd+B` macOS). Zero italic/underline claims.
   - Clean punctuation: Zero em-dashes (`U+2014`) or en-dashes (`U+2013`) anywhere.
   - Clean workspace: Remove any temporary render HTML/scripts before committing.

---

## Active Task Queue

- [x] **Task 1: Design & Render `1350x1500` Fishing-Hook Artwork**
  - Designed and rendered `creative-1350x1500.png` at exact `1350 x 1500 px` containing ONLY a scroll-stopping fishing title and visual picture.
  - Visually verified via `view_file` and dimension-checked via Bun.

- [x] **Task 2: Craft Indirect LinkedIn Post Copy, Tags & First Comment**
  - Authored `marketing/linkedin-posts/06-indirect-readability-hook/post.md` with indirect value-first copy, 5 hashtags, and ready-to-paste First Comment with CWS link.

- [x] **Task 3: Catalog Sync, Co-Location & Delivery**
  - Co-located `post.md` and `creative-1350x1500.png` inside `marketing/linkedin-posts/06-indirect-readability-hook/`, updated `marketing/README.md`, verified zero em/en-dashes and `bun test` (13/13 passing).

---

## Execution Log
- *[Track 10]* Provisioned by Chief AI Officer on branch `feat/indirect-linkedin-campaign`.
- *[2026-12-03 18:17 IST]* Rendered `1350 x 1500 px` fishing-hook artwork, authored indirect post copy + 5 tags + first comment, verified via `bun test` (13/13 passing).
- *[2026-12-03 18:43 IST]* Merged into `main` and consolidated copy + artwork into co-located bundle `marketing/linkedin-posts/06-indirect-readability-hook/`.
