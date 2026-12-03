# Agent State: LinkedIn Campaign Designer & Copywriter (Track 10)

**Agent Identifier:** `linkedin-campaign-lead`  
**Authorized Dual-Domain Scope (CAIO Approved):** `/design/social-banners/` (plus `design/README.md`) AND `/marketing/linkedin-posts/` (plus `marketing/README.md` if cataloged)  
**Active Branch:** `feat/indirect-linkedin-campaign`  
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

2. **Artwork Rule (`1350x1500 px`, `design/social-banners/linkedin-indirect-hook-1350x1500.png`):**
   - **Exact Dimensions:** `1350 x 1500 px` PNG.
   - **Fishing Title + Picture ONLY:** The graphic must display ONLY a high-curiosity "fishing" hook headline and a bold, scroll-stopping studio picture/visual (e.g., contrasting an ignored flat text wall vs scannable native bold emphasis or exposing the broken Unicode symbol trap visually).
   - **Zero Text Clutter on Artwork:** Do NOT put tutorial steps, feature lists, browser URLs, Chrome badges, or paragraphs on the image. The visual's sole job is to stop the scroll and make the reader open the post text.
   - **Studio Visual Quality:** Use rich brand gradient + dot-grid texture, bold geometric sans + italic serif hook typography, crisp glass-rimmed UI card graphic, and mandatory `view_file` self-inspection before finishing.

3. **Post Copy & First Comment (`marketing/linkedin-posts/06-indirect-readability-post.md`):**
   - Strong 2-line scroll-stopping hook triggering LinkedIn's "...see more" click.
   - Punchy short paragraphs formatted natively for LinkedIn feed readability (followed `@.ai/skills/humanizer.md`, zero banned AI buzzwords).
   - **Tags:** 3 to 5 targeted hashtags (`#LinkedInTips`, `#ContentCreation`, `#Copywriting`, `#Productivity`, `#PersonalBranding` or similar high-relevance mix).
   - **Separate First-Comment Block:** Include a dedicated copy-paste block for the founder's first comment containing the Chrome Web Store URL: `https://chromewebstore.google.com/detail/linkedin-rich-text-shortc/pcnojfgoolblflomemlceeemfjdmneia`.

4. **Product & Compliance Invariants:**
   - Bold-only (`Ctrl+B` Windows/Linux, `Cmd+B` macOS). Zero italic/underline claims.
   - Clean punctuation: Zero em-dashes (`U+2014`) or en-dashes (`U+2013`) anywhere.
   - Clean workspace: Remove any temporary render HTML/scripts before committing.

---

## Active Task Queue

- [x] **Task 1: Design & Render `1350x1500` Fishing-Hook Artwork**
  - Inspect `@design/store-screenshots/` and `@competitors/banners/` to maintain studio visual caliber.
  - Design and render `/design/social-banners/linkedin-indirect-hook-1350x1500.png` at exact `1350 x 1500 px` containing ONLY a scroll-stopping fishing title and compelling picture/visual.
  - Visually verify the rendered PNG via `view_file` and verify exact `1350x1500` pixel dimensions via Bun.

- [x] **Task 2: Craft Indirect LinkedIn Post Copy, Tags & First Comment**
  - Inspect `@marketing/linkedin-posts/` (`01` through `05`) so this post uses a fresh angle and stronger hook.
  - Author `/marketing/linkedin-posts/06-indirect-readability-post.md` with: Post Body, 3-5 Hashtags, and Ready-to-Paste First Comment with CWS link.

- [x] **Task 3: Catalog Sync, Verification & PR Delivery**
  - Update `/design/README.md` with the new `1350x1500` social creative entry.
  - Remove any temporary render scripts/HTML files, verify zero em/en-dashes and zero banned buzzwords, run `bun test`.
  - Check off this file, update `AGENTS.md` and `@.ai/CAIO_STATE.md`, commit cleanly on `feat/indirect-linkedin-campaign`, push with `git push -u origin feat/indirect-linkedin-campaign`, and output the PR URL plus ready-to-paste post copy and first comment.

---

## Execution Log
- *[Track 10]* Provisioned by Chief AI Officer on branch `feat/indirect-linkedin-campaign` with dual-domain scope (`/design/social-banners/` + `/marketing/linkedin-posts/`).
- *[2026-12-03 18:17 IST]* Rendered `design/social-banners/linkedin-indirect-hook-1350x1500.png` (verified exact `1350 x 1500 px` PNG via Bun and inspected visually via `read_file`), authored `marketing/linkedin-posts/06-indirect-readability-post.md` (indirect readability hook, 5 hashtags, first-comment CWS link, zero em/en-dashes, zero banned buzzwords), cataloged asset in `design/README.md`, and verified `bun test` (13/13 passing).
