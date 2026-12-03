# Skill: Chrome Web Store ASO (App Store Optimization)

## Purpose
Optimize the Chrome Web Store listing for discoverability, conversion, and trust.

## Store Listing Anatomy

### Short Description (132 characters max)
- Must contain primary keyword (`LinkedIn`, `bold`, `Ctrl+B`, `Cmd+B`).
- Clear value prop in one punchy sentence, plain text only.
- Target: 115-130 characters.

### Detailed Description (STRICTLY PLAIN TEXT ONLY)
- **CRITICAL RENDERING RULE:** Chrome Web Store does NOT support Markdown. NEVER include `**bold**`, `### headings`, `| tables |`, `` `backticks` ``, or `---` horizontal rules inside CWS listing text. Raw Markdown renders as literal characters and looks broken.
- **Plain-Text Formatting Grammar:**
  - Section headers in clean ALL CAPS or Title Case followed by a blank line (e.g., `HOW IT WORKS`, `WHY NATIVE BOLD MATTERS`).
  - Clean Unicode bullet points (`•`) or numbered steps (`1.`, `2.`, `3.`).
  - Double line breaks between sections for airy mobile and desktop readability.
- **Above-the-Fold Hook (First 200-300 chars):** State the exact core promise immediately in lines 1-2 before CWS collapses the rest behind "See more".
- **Concise Length Target:** 1,100 to 1,800 characters total (punchy, zero filler, scannable in 5 seconds). Avoid repetitive walls of text or bloated FAQ essays.
- **Truth & Precision:**
  - Bold-only (`Ctrl+B` Windows/Linux, `Cmd+B` macOS). Never claim italic or underline.
  - Under 30 KB bundle size, zero Chrome API permissions requested (`permissions: []`), runs locally only on `https://www.linkedin.com/*`, zero tracking.
- **Deliverable Format in `store-assets/description.md`:** Place both the Short Description and Detailed Description inside clean ```text``` code fences so the founder can copy-paste verbatim into the Chrome Developer Dashboard without any Markdown leakage.

### Screenshots (1280x800 or 640x400)
- Screenshot 1: Hero value prop (Native bold, Before vs After, Ctrl+B / Cmd+B).
- Screenshot 2: Workflow speed (One shortcut, Zero toolbars).
- Screenshot 3: Real bold vs Fake Unicode (Searchable & accessible).
- Screenshot 4: Universal LinkedIn coverage (Posts, Comments, Groups, Messages).
- Screenshot 5: Privacy & speed (< 30 KB, zero trackers, Manifest V3).
- Max 5 screenshots. Each must be self-explanatory without reading the description.

### Category
- Primary: Productivity
- Secondary: Social & Communication

### Privacy
- Privacy policy URL is REQUIRED to avoid "Proceed with caution."
- Data use disclosure: "This extension does not collect, store, or transmit any user data."
- Select "No" for all data collection categories in the CWS developer dashboard.
