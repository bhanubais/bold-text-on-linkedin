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
   - Visual designs, banners, and screenshots strictly in `/design/`.
   - Marketing campaigns, posts, and launch content strictly in `/marketing/`.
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
| **Track 7: Hotfix & Browser QA** | `extension-debugger` | `/src/` & `/.ai/evals/` | `@.ai/agents/extension-debugger.md` | 🟡 Awaiting Merge (PR #5) | Fixed v2.0.1 bold formatting & event edge cases on `feat/fix-console-errors`, 13/13 Bun tests passing, packaged `dist/LinkedIn-Rich-Text-Shortcuts-v2.0.1.zip`. |
| **Track 8: CWS Banner Upgrade** | `brand-designer` | `/design/` | `@.ai/agents/brand-designer.md` | 🟡 Awaiting Merge (PR #6) | Upgraded 5x 1280x800 CWS banners and 3 promo tiles pushed on `feat/upgraded-cws-banners`. |
| **Track 9: CWS Description Rewrite** | `store-copywriter` | `/store-assets/` | `@.ai/agents/store-copywriter.md` | 🟢 Completed | Rewrote `store-assets/description.md` into tight, plain-text Chrome Web Store copy (121-char Short Description, 1,720-char Detailed Description, 212-char hook, zero Markdown, zero em/en-dashes). |

---

## 4. Current Working State & Active Branch

- **Active Branch:** `feat/cws-description-rewrite` (branched cleanly from `origin/main`).
- **Open Parallel Branches:** `feat/fix-console-errors` (v2.0.1 hotfix) and `feat/upgraded-cws-banners` (studio CWS banners) are pushed on remote awaiting founder merge.
- **Status:** Track 9 (`store-copywriter`) completed on `feat/cws-description-rewrite`, verified with Bun (7/7 tests passing + automated plain-text/length checks), awaiting PR merge.
- **Immediate Next Step:** Founder reviews and merges PRs for Tracks 7, 8, and 9 into `main` and copies the verified plain-text blocks from `store-assets/description.md` into the Chrome Developer Dashboard.


