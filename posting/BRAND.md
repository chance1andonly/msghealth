# Clance brand (owner 2026-12-22, overrides every older brand, name and colour note)
- Name: Clance. Domain: tryclance.com (spoken "try Clance dot com"). Wordmark: assets/clance-wordmark.png (off-white) / clance-wordmark-dark.png. Never set the name in another font as a logo.
- Colours from tryclance.com: background #0a0a0b, off-white #efeeea, warm grey #b4b2ad / #7d7b78, orange accent #ff7a45 (caption highlight and CTA button only; sparingly). No purple. Fonts Inter / Inter Tight.
- src/brand.js holds these and maps pure black/white to the brand tones. End card: wordmark, "Every regular has a rhythm.", TRYCLANCE.COM, CTA.
- File names (dist/msghealth-*, repo name) stay as they are.
- Instagram handle: @tryclance (owner 2026-12-23). It replaces @msghealthco wherever that still appears, including scheduled-task instructions.
- Pace (owner 2026-12-23): slow enough to follow. scripts/ads-vo.py caps speed (1.0, brand lines 0.88) and widens pauses; don't work around it. Keep scripts short: fewer words, not faster speech.

## Video style (owner approved 2026-12-24; mandatory for every new or rebuilt reel; overrides older style notes)
- "Paper" style: src/paper.js kit + src/NAME-paper.js (see src/dinerseven-paper.js, streetdog-paper.js, patchnotes-paper.js; src/clean.js is the original sample). NAME.html loads src/NAME-vo.js, src/paper.js, src/NAME-paper.js (copy dinerseven.html). Do NOT use src/hist.js or stick figures, stamps or boxed captions.
- Minimal but crafted: each story gets its own physical objects that move; dark backdrop, off-white paper, serif for big words, orange only for emphasis.
- Captions never repeat a word on screen: in scripts/vo/NAME.json a caps chunk starting "^" is shown big by the kit, "~" is shown by the picture; the rest are plain captions.
- Before rendering, look at one still per line.

## Product-feature reels (owner asked 2026-12-27)
Keep tryclance.com updates in the mix: AI assistant, AI receptionist, Workers tab / accountant (facts in PRODUCT.md only). About 4 of every 10 reels.
