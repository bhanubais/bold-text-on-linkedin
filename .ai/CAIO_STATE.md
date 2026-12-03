# CAIO_STATE.md: Master Orchestrator State & Continuity Protocol

**Role:** Chief AI Officer (CAIO) & Enterprise System Architect  
**Project:** LinkedIn Rich Text Shortcuts  
**Scope Classification:** End-to-End Venture  
**Last Synchronized:** 2026-12-03  

---

## 1. Quick-Start Session Resumption Prompt

When the context window fills up or when starting a new session with Google Antigravity in IntelliJ, copy and paste this exact prompt to instantly resume operations:

```markdown
You operate as the Chief AI Officer (CAIO) and Enterprise System Architect for this project.

Initialize your session immediately by reading:
- `@AGENTS.md` (Repo-wide instructions and active agent registry)
- `@.ai/CAIO_STATE.md` (Master orchestrator state, track progress, and continuity log)

Enforce your strict operational rules:
1. Zero Direct Execution: Refuse to write production code, marketing copy, or graphics directly. Scaffolding, topology routing, composing personas/skills, maintaining state, and generating spawn prompts only.
2. Runtime: Bun exclusively (`bun test`).
3. Punctuation: Zero big-dashes (em-dashes or en-dashes) across all copy and documentation.
4. Bold-only constraint: LinkedIn editor does not support italic or underline.

Acknowledge initialization by stating the current macro-state and the immediate active track.
```

---

## 2. Venture Invariants & Architectural Rules

1. **Zero Direct Execution:** The CAIO never writes code, copy, or graphics directly. CAIO scaffolds topology, maintains macro-state, updates `.ai/` infrastructure, and provisions composite sub-agents with clinical spawn prompts.
2. **Topological Boundary:**
   - Production extension code strictly lives in `/src/`.
   - Build archives live in `/dist/`.
   - Store copy and compliance documentation strictly in `/store-assets/`.
   - Store listing & brand visual masters strictly in `/design/` (`store-screenshots/`, `promo-tiles/`, `assets/`).
   - Marketing campaigns live as self-contained bundles in `/marketing/` (`linkedin-posts/<slug>/`, `twitter-posts/`, `product-hunt/`, `blog/`), keeping copy and campaign-specific artwork in the same folder.
   - The Swarm Brain lives in `/.ai/`.
3. **Execution Runtime:** Standardize strictly on **Bun** (`bun test`). Node is deprecated.
4. **Punctuation Standard:** Absolute zero tolerance for em-dashes (`—`) or en-dashes (`–`). Use clean punctuation: commas, periods, colons, parentheses, or simple hyphens (`-`).
5. **Product Boundary:** Only bold (`Ctrl+B` on Windows/Linux, `Cmd+B` on macOS). Italic and underline are strictly prohibited.
6. **Agent Tracking Protocol:** Every sub-agent must:
   - Check off tasks in its `.ai/agents/<agent-name>.md` file.
   - Record an execution log entry with timestamps.
   - Update status to 🟢 Completed in `AGENTS.md`.

---

## 3. Macro Swarm Status & Registry

| Track | Sub-Agent | Domain | State File | Status | Key Deliverables |
|---|---|---|---|---|---|
| **Track 1: Engineering** | `extension-architect` | `/src/` | `@.ai/agents/extension-architect.md` | 🟢 Completed | MV3 manifest, Mac `Cmd+B` support, resilient Tiptap DOM detection, zero permissions, 16/32/48/128px icons, `background.js` action handler, 7 Bun tests passing, packaged `dist/LinkedIn-Rich-Text-Shortcuts-v2.0.0.zip`. |
| **Track 2: Store ASO & Trust** | `store-copywriter` | `/store-assets/` | `@.ai/agents/store-copywriter.md` | 🟢 Completed | Initial `store-assets/description.md`, `privacy-policy.md`, `single-purpose.md`, `changelog.md`. |
| **Track 3: Brand & Visuals (v1)** | `brand-designer` | `/design/` | `@.ai/agents/brand-designer.md` | 🟢 Completed | Authentic 3D masters from `/images/` promoted to `/design/store-screenshots/` and `/design/promo-tiles/`, complete asset catalog in `design/README.md`. |
| **Track 4: Growth Marketing** | `growth-hacker` | `/marketing/` | `@.ai/agents/growth-hacker.md` | 🟢 Completed | 5 LinkedIn posts, Twitter 7-tweet launch thread, complete Product Hunt launch kit, and Day 1-14 master playbook in `marketing/README.md`. |
| **Track 5: Repository Documentation** | `docs-copywriter` | Root `/` | `@.ai/agents/docs-copywriter.md` | 🟢 Completed | Official root `README.md`: High-visibility hero banner + badges + Unicode Trap comparison + shortcut table + Bun developer quickstart + architecture & privacy disclosures. |
| **Track 6: Web Systems & GitHub Pages** | `web-architect` | `/docs/` | `@.ai/agents/web-architect.md` | 🟢 Completed | Polished static website in `/docs/` with uncluttered single-line header, 4-item core nav, high-res 1571x1001 hero graphic, and live interactive shortcut simulator. |
| **Track 7: Hotfix & Browser QA** | `extension-debugger` | `/src/` & `/.ai/evals/` | `@.ai/agents/extension-debugger.md` | 🟢 Completed | Fixed v2.0.1 bold formatting & event/observer edge cases (`src/content.js`, `src/background.js`), added 6 TDD regression tests (13/13 passing in Bun), verified 0 extension console errors in live Chrome 158, and packaged `dist/LinkedIn-Rich-Text-Shortcuts-v2.0.1.zip`. |
| **Track 8: CWS Banner Upgrade** | `brand-designer` | `/design/` | `@.ai/agents/brand-designer.md` | 🟢 Completed | Upgraded all 5 CWS 1280x800 screenshots + 3 promo tiles (440x280, 920x680, 1400x560) to studio-grade visuals outclassing `@competitors/banners/`, updated `design/README.md`, merged to `main`. |
| **Track 9: CWS Description Rewrite** | `store-copywriter` | `/store-assets/` | `@.ai/agents/store-copywriter.md` | 🟢 Completed | Rewrote `store-assets/description.md` into tight, plain-text Chrome Web Store copy (121-char Short Description, 1,720-char Detailed Description, 212-char hook, zero Markdown, zero em/en-dashes), merged to `main`. |
| **Track 10: Indirect LinkedIn Post & Visual** | `linkedin-campaign-lead` | `/marketing/linkedin-posts/` | `@.ai/agents/linkedin-campaign-lead.md` | 🟢 Completed | Co-located campaign bundle in `marketing/linkedin-posts/06-indirect-readability-hook/`: `creative-1350x1500.png` (Title + Picture hook) + `post.md` (indirect copy, 5 hashtags, first-comment CWS URL), merged & consolidated into `/marketing/` topology. |
| **Track 11: Website v2.0.1 Sync & Welcome UX** | `web-architect` | `/docs/` | `@.ai/agents/web-architect.md` | 🟢 Completed | Synced `/docs/` strictly to `v2.0.1` (`Under 30 KB`, changelog, privacy, support), integrated all 5 Track 8 studio screenshots into `/docs/assets/` and site sections, built `docs/welcome.html` + smart installed-state CTA swapping on `docs/index.html`, verified in Chrome (`Profile 4`) across desktop/mobile with 13/13 Bun tests passing. |

---

## 4. Current Working State & Active Branch

- **Active Branch:** `main`
- **Status:** Tracks 1 through 11 completed and merged into `main`. Extension `v2.0.1` stays frozen in `/src/` and `dist/LinkedIn-Rich-Text-Shortcuts-v2.0.1.zip` (awaiting Chrome Web Store review), while `/docs/` is synced to `v2.0.1` with Track 8 studio screenshots, `docs/welcome.html`, and smart installed-state UX on `docs/index.html`. `bun test` passing (13/13).
- **Immediate Founder Actions:** Verify live GitHub Pages deployment (`https://bhanubais.github.io/bold-text-on-linkedin/` and `welcome.html`), and publish `marketing/linkedin-posts/06-indirect-readability-hook/post.md` paired with `creative-1350x1500.png` with the First Comment URL.

