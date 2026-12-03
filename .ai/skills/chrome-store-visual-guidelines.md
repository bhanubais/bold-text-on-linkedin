# Skill: Chrome Web Store Visual Guidelines

## Purpose
Ensure all visual assets meet Chrome Web Store requirements and brand standards.

## Required Assets

### Icons
| Size | Use | Format |
|---|---|---|
| 16×16 px | Toolbar (favicon size) | PNG, transparent background |
| 32×32 px | Toolbar (2x/Retina) | PNG, transparent background |
| 48×48 px | Extensions page | PNG, transparent background |
| 128×128 px | Chrome Web Store tile | PNG, transparent background |

### Store Screenshots
- Dimensions: 1280x800 px (strictly crisp native resolution, zero blurry upscaling)
- Format: PNG
- Max 5 screenshots (use all 5 slots to maximize store conversion)
- No excessive whitespace, no mobile device frames
- Must show authentic product value in 3 seconds

### Promotional Tiles (Optional but Recommended)
- Small: 440x280 px
- Large: 920x680 px
- Marquee: 1400x560 px

## Studio Banner Design Grammar (Competitor-Grade Standard)
Every Chrome Web Store banner and promotional tile must adhere to this cohesive visual system:
1. **Rich Gradient + Texture Canvas:** Full-bleed saturated brand gradient (LinkedIn Blue `#0A66C2` to `#004182`, Deep Cobalt `#1E3A8A`, Emerald Teal `#047857`, Warm Coral/Slate contrast `#DC2626`/`#0F172A`, or Obsidian Slate `#0F172A`) layered with a subtle 24px dot-grid texture (`rgba(255,255,255,0.08)`). Never leave flat plain white backgrounds.
2. **Top Glassmorphic Brand Pill:** Centered frosted pill at top (`rgba(255,255,255,0.16)`, subtle 1px border `rgba(255,255,255,0.32)`, backdrop blur) displaying the real 32px icon (`src/icons/icon-128.png` or `images/LinkedIn Bold Text Shortcut Icon-128.png`) + `LinkedIn Bold`.
3. **Editorial Mixed-Font Display Headline:** Bold geometric sans-serif (`Inter`, `Plus Jakarta Sans`, `Segoe UI`, weight 800, tight tracking) paired with a single italic serif contrast word (`Instrument Serif`, `Playfair Display`, or `Georgia` italic) accented by a crisp hand-drawn SVG underline swoosh.
4. **Tilted High-Craft UI Cards:** Realistic LinkedIn post composer/feed cards tilted gently (`-2deg` to `+2.5deg`), framed with translucent outer glass rims (`4px-6px` semi-transparent border glow), deep multi-layered elevation shadows, realistic avatars/copy, and high-contrast floating status pills (`Before`, `After`, `Native Bold`, `Fake Unicode`).
5. **Authentic 3D Keycaps & Tactile Details:** Tactile 3D CSS/SVG or cropped `/images/` glossy keycaps (`Ctrl` + `B`, `Cmd` + `B`), realistic selection highlights, and subtle vector cursors.
6. **Clean Punctuation & Bold-Only Truth:** Strictly zero em-dashes or en-dashes. Never promise italic, underline, strikethrough, fake Unicode fonts, or unsupported platforms.

## Mandatory Visual QA Gate (Self-Inspection Required)
- Synthetic low-effort boxes or clipped/overlapping text are strictly rejected.
- After rendering any PNG banner, the designer MUST visually inspect EVERY generated PNG using image viewing tools (`view_file`) and benchmark it directly against `@competitors/banners/banner-1.png` through `banner-5.png` before marking tasks complete.
- Delete any temporary scratch HTML/render files or move reusable scripts cleanly if needed so `/design/` contains clean production deliverables and a clear `design/README.md`.

## Brand System (LinkedIn Rich Text Shortcuts)
- Primary Color: LinkedIn Blue (`#0A66C2`)
- Deep Brand Blue: `#004182`
- Accent Colors: Dark Navy (`#0F172A`), Emerald Success (`#10B981`), Warning Coral (`#EF4444`)
- Typography: Bold Geometric Sans paired with Italic Serif editorial accent
- Icon Style: 3D glossy keycap aesthetic matching `src/icons/icon-128.png`

