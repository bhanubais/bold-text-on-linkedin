# Skill: Chrome Extension Testing

## Purpose
Systematic validation of the extension across real Chromium browser sessions, extension service workers, DOM editors, and automated test suites.

## Live Browser & Console Error Verification Protocol (Mandatory)
Mocked unit tests alone cannot catch Chrome runtime, service worker, or LinkedIn DOM integration bugs. Before declaring any fix complete, you MUST load and test `/src/` inside a real Chromium browser:

1. **Browser Automation / Unpacked Load:**
   - Launch Google Chrome (`%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe`) or Edge (`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`) with `--load-extension="<repo>/src"` and `--remote-debugging-port` (or Playwright/Puppeteer persistent context with `--load-extension`).
   - Verify the extension loads cleanly with **zero errors** in `chrome://extensions` (check both Manifest errors and Service Worker "Errors" badge).
2. **Service Worker & Background Audit (`background.js`):**
   - Inspect the service worker console via CDP or `chrome://extensions` -> Service worker.
   - Verify `chrome.action.onClicked` and `chrome.runtime.onInstalled` execute without uncaught exceptions or missing permissions errors (e.g., verify `chrome.tabs.create` and `chrome.runtime.openOptionsPage` behavior).
3. **Content Script & Console Error Loop Audit (`content.js`):**
   - Attach `Runtime.consoleAPICalled` and `Runtime.exceptionThrown` listeners via CDP.
   - Test on a live Tiptap/ProseMirror contenteditable fixture (and LinkedIn if accessible) to verify zero console errors, zero infinite event loops, zero recursive `keydown` / `beforeinput` / `MutationObserver` crashes.
   - Verify `Ctrl+B` (Windows/Linux) and `Cmd+B` (macOS) actually toggle bold (`<strong>` / `<b>`) on selected text and leave cursor/selection intact.
4. **Automated Regression Suite (`bun test`):**
   - Add regression tests in `.ai/evals/` reproducing the exact root cause before/after fixing.
   - Run `bun test` and confirm 100% pass.

## Test Matrix

### Functional Tests
| ID | Test Case | Steps | Expected |
|---|---|---|---|
| F1 | Bold toggle ON | Select text in post editor -> Ctrl+B | Selected text becomes bold |
| F2 | Bold toggle OFF | Select bold text -> Ctrl+B | Bold removed |
| F3 | Empty selection | Place cursor (no selection) -> Ctrl+B | No error, no crash |
| F4 | Multi-paragraph | Select across paragraphs -> Ctrl+B | All selected text bolded |
| F5 | Mac shortcut | Select text -> Cmd+B | Same as F1 |
| F6 | Comment editor | Select text in comment box -> Ctrl+B | Bold applied if editor supports it |
| F7 | Messaging composer | Select text in LinkedIn message box -> Ctrl+B | Bold applied or graceful no-op with zero errors |
| F8 | Non-LinkedIn page | Visit google.com -> Ctrl+B | Extension does NOT interfere |
| F9 | Console hygiene | Perform 20+ rapid keystrokes and editor mounts | Zero console errors or infinite loops |

### Manifest & Icon Tests
| ID | Test Case | Expected |
|---|---|---|
| M1 | Extensions page (`chrome://extensions`) | 48px icon renders correctly, 0 extension errors |
| M2 | Toolbar icon | 16/32px icon visible, not puzzle piece |
| M3 | Toolbar click | Opens `https://bhanubais.github.io/bold-text-on-linkedin/` |
| M4 | Context menu (right-click icon) | Shows extension name, homepage link |

### Compatibility Tests
| ID | Environment | Expected |
|---|---|---|
| C1 | Chrome Stable (latest) | Full functionality, 0 console errors |
| C2 | Edge (Chromium) | Full functionality, 0 console errors |
| C3 | Windows 10/11 | Ctrl+B works |
| C4 | macOS | Cmd+B works |
| C5 | Linux | Ctrl+B works |
