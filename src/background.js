/**
 * LinkedIn Rich Text Shortcuts - Background Service Worker
 * Manifest V3 ephemeral service worker handling extension lifecycle and action clicks.
 */

const HOMEPAGE_URL = "https://bhanubais.github.io/bold-text-on-linkedin/";

function openHomepageTab() {
  if (typeof chrome === "undefined" || !chrome.tabs || typeof chrome.tabs.create !== "function") {
    return;
  }
  try {
    const result = chrome.tabs.create({ url: HOMEPAGE_URL }, () => {
      // Consume chrome.runtime.lastError if set by Chrome
      void chrome.runtime?.lastError;
    });
    if (result && typeof result.catch === "function") {
      result.catch(() => {});
    }
  } catch {
    // Ignore transient tab creation failures
  }
}

// Open the official website when the extension icon is clicked in the toolbar
if (typeof chrome !== "undefined" && chrome.action?.onClicked?.addListener) {
  chrome.action.onClicked.addListener((_tab) => {
    if (
      typeof chrome.runtime?.openOptionsPage === "function" &&
      Boolean(chrome.runtime.getManifest?.()?.options_page)
    ) {
      chrome.runtime.openOptionsPage();
      return;
    }

    openHomepageTab();
  });
}

// Automatically open the guide website upon fresh installation
if (typeof chrome !== "undefined" && chrome.runtime?.onInstalled?.addListener) {
  chrome.runtime.onInstalled.addListener((details) => {
    if (details && details.reason === "install") {
      openHomepageTab();
    }
  });
}
