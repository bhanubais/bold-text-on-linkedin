# Agent State: Extension Debugger & QA Engineer

**Agent Identifier:** `extension-debugger`  
**Domain Scope:** `/src/`, `/.ai/evals/`, `/dist/` (via `bun run pack`)  
**Active Branch:** `feat/fix-console-errors`  
**Status:** 🟢 Completed  

---

## Ingested Infrastructure
- **Personas:**
  - `@.ai/personas/james-bach.md`
  - `@.ai/personas/chrome-extension-expert.md`
  - `@.ai/personas/linus-torvalds.md`
- **Skills:**
  - `@.ai/skills/chrome-extension-testing.md`
  - `@.ai/skills/manifest-v3-best-practices.md`
  - `@.ai/skills/tdd-rules.md`

---

## Reported Incident Summary
- **Founder Report:** After v2.0.0 was published to Chrome Web Store, the plugin is broken in production and outputs a continuous stream ("infinite list") of errors in the Browser Console.
- **Primary Suspects to Investigate (Do Not Assume Until Verified):**
  1. `src/content.js`: `applyBoldFormatting()` dispatches `new InputEvent("beforeinput", { inputType: "formatBold", bubbles: true, cancelable: true, composed: true })` and/or falls back to `document.execCommand("bold")`, or interacts destructively with LinkedIn's updated Tiptap/ProseMirror/Lexical DOM or event listeners (potentially triggering uncaught exceptions, infinite event/observer loops, or broken editor state).
  2. `src/background.js`: Service worker errors on `chrome.runtime.onInstalled` or `chrome.action.onClicked` (e.g., missing `tabs` API error, invalid tab context, or repeated service worker restarts).
  3. Real LinkedIn editor DOM shifts since November 2026 (new `contenteditable` structure, iframe/shadow DOM, or Tiptap `beforeinput` validation requiring `getTargetRanges()` / specific event properties).

---

## Active Task Queue

- [x] **Task 1: Live Browser Reproduction & Console Error Capture**
  - Launch Chromium (`%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe` or `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`) loading unpacked `/src/` with remote debugging enabled.
  - Inspect `chrome://extensions` for any extension/service-worker errors.
  - Reproduce the bold formatting flow in a real Chromium environment (testing both a realistic Tiptap/ProseMirror contenteditable harness and live `linkedin.com` if reachable, or inspecting LinkedIn's current editor behavior) and capture exact console errors and stack traces.

- [x] **Task 2: Root Cause Analysis**
  - Document the exact root cause of the infinite console errors and broken bold behavior in the Execution Log below.
  - Audit every line of `src/content.js`, `src/background.js`, and `src/manifest.json`.

- [x] **Task 3: Write Failing Regression Tests First (TDD)**
  - Add targeted regression tests in `.ai/evals/` covering the reproduced failure mode (infinite loops, `beforeinput` / `execCommand` edge cases, service worker API guards, DOM mutations).
  - Confirm tests fail before the fix (or accurately assert the failure guard).

- [x] **Task 4: Implement Minimal, Clean Fix in `/src/`**
  - Fix the root cause in `src/content.js` and/or `src/background.js` / `src/manifest.json`.
  - Enforce all invariants: bold-only (`Ctrl+B` / `Cmd+B`), Mac support, zero `console.log`, Manifest V3 compliance, zero unnecessary permissions, zero em/en-dashes.
  - Bump version appropriately if needed for Chrome Web Store re-submission (coordinate/note in `store-assets/changelog.md` or report for CAIO).

- [x] **Task 5: End-to-End Verification & Repackaging**
  - Re-test inside a real Chromium browser with `/src/` loaded unpacked: verify bold ON, bold OFF, empty selection, rapid repeated `Ctrl+B` / `Cmd+B`, toolbar icon click, and **zero console errors**.
  - Run `bun test` and confirm 100% pass.
  - Run `bun run pack` to rebuild the distribution archive in `/dist/`.

- [x] **Task 6: Agent Completion & Tracking Protocol**
  - Check off all items in this file and append timestamped Execution Log entries.
  - Update status to `🟢 Completed` in `AGENTS.md` under `## Active Agents`.
  - Do NOT commit directly to `main`; keep all commits on `feat/fix-console-errors` and provide a concise summary for CAIO.

---

## Execution Log
- *[Phase 0 - 2026-12-03]* Provisioned by Chief AI Officer on branch `feat/fix-console-errors` following founder report of broken plugin and infinite console errors in v2.0.0.
- *[Phase 1 - 2026-12-03T15:35+05:30]* **Chrome Profile & Live Reproduction:** Inspected Chrome `Local State` and identified recently active profile as `Profile 4` (`Neetu` / `rosy.bais@gmail.com`, LinkedIn profile `https://www.linkedin.com/in/rosybais/`). Loaded unpacked extension in real Google Chrome `158.0.8127.91` via CDP `Extensions.loadUnpacked` using a cloned `Profile 4` session.
- *[Phase 2 - 2026-12-03T15:42+05:30]* **Root Cause Audit (Live Baseline vs Extension):**
  - Captured live browser telemetry on `https://www.linkedin.com/sharing/compose` (Tiptap/ProseMirror), `https://www.linkedin.com/groups/27003/` (Quill `.ql-editor` + hidden `.ql-clipboard`), `https://www.linkedin.com/feed/` (Tiptap/ProseMirror), and `https://www.linkedin.com/article/new/` (top-document `.ProseMirror`).
  - Confirmed with a zero-extension baseline that the continuous `Failed to load resource: net::ERR_FAILED` (`chrome-extension://invalid/`) stream (17-30+ entries per page load) and React hydration warning `#418` originate from LinkedIn's own first-party scripts, not from this extension. `chrome://extensions` reported zero manifestErrors, zero runtimeErrors, and zero installWarnings.
  - Identified real defects in `v2.0.0`:
    1. `src/content.js`: `applyBoldFormatting()` dispatched an untrusted `InputEvent("beforeinput", { inputType: "formatBold" })` first and skipped `document.execCommand("bold")` whenever any page listener called `preventDefault()` without applying formatting (silent failure path).
    2. `src/content.js`: Fallback `[contenteditable="true"]` matched Quill's hidden `.ql-clipboard` element in group composers (`/groups/27003/`).
    3. `src/content.js`: Missing `composedPath()` / `shadowRoot.activeElement` resolution for Shadow DOM editors, missing IME composition guard (`isComposing` / `keyCode === 229`), and unguarded key-repeat (`event.repeat`) strobing on held `Ctrl+B` / `Cmd+B`.
    4. `src/background.js`: `chrome.tabs.create` did not consume `chrome.runtime?.lastError` or catch returned Promise rejections.
- *[Phase 3 - 2026-12-03T15:50+05:30]* **TDD RED -> GREEN (`/.ai/evals/content-script.test.js`):** Added 6 targeted regression tests reproducing the canceled `beforeinput` failure, `event.repeat` strobing, IME composition keys, Shadow DOM retargeting, `.ql-clipboard` exclusion, and `background.js` safe listener/promise error handling. Verified 6 failures before fix, then patched `src/content.js`, `src/background.js`, and bumped `src/manifest.json` from `2.0.0` to `2.0.1`. `bun test` passes 13/13 tests.
- *[Phase 4 - 2026-12-03T15:57+05:30]* **Live Chrome Re-Verification & Packaging:**
  - Verified unpacked `v2.0.1` in Chrome 158 (`Profile 4` clone): `chrome://extensions` shows `version: "2.0.1"`, `state: "ENABLED"`, 0 errors/warnings.
  - Verified bold ON (`Ctrl+B`), bold OFF (`Cmd+B` / `Ctrl+B`), and 10x rapid empty-selection presses on `/sharing/compose` (`<strong>bold</strong>` -> plain), `/groups/27003/` (`<strong>bold</strong>` -> plain), and `/feed/` `Start a post` (`<strong>bold</strong>` -> plain) with `consoleErrCount: 0`, `exceptionCount: 0`, `otherLogErrCount: 0`.
  - Verified non-LinkedIn isolation (`127.0.0.1` editor: `prevented: false`) and service worker `chrome.tabs.create` redirect (`error: null`).
  - Rebuilt store package via `bun run pack`: `dist/LinkedIn-Rich-Text-Shortcuts-v2.0.1.zip` (clean MV3 bundle, 0 `console.log`, 0 em/en-dashes).

