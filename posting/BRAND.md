# SIGNATURE STYLE: MOTION (owner 2026-12-28, replaces the paper style for new reels)

**FAST CUT (owner approved part 1, look and sound, 2026-12-29). This overrides older motion rules below where they differ.**
- Built with `src/fast.js` and the shared props in `src/fastkit.js`; the models are `src/fast2-reel.js` to `src/fast5-reel.js` (lines and scenes are given straight in music beats, 60 per reel). A new kind of scene about every spoken line, words land as they are said, no fixed headline layout, a different transition each time.
- Music: clean electronic, soft house or ambient synth, 110-120 BPM, never vocals. Current track `softhouse` (118.75 BPM). Every cut sits on a beat (`grid`).
- Music loudness is 20-30% of the voice (`ratio: 0.26`, measured by motion-audio.mjs).
- Muffle the music (`muffle`) under the 3 or 4 lines that matter most, and open it again on the next beat. Not on every line.
- Sound effects: Pixabay motion-graphics set (`px-*`) first, mixed with the older kits; varied and soft.
**STATUS 2027-01-01 (wins over everything below):** the owner chose the collage style of Man in a box for all new reels, still 5 a day. Recipe: posting/COLLAGE.md. He dropped the "Save Their Seat" name as tacky: never in a new reel or caption.
**STATUS 2026-12-29 (read first):** the owner approved all five fast cuts of "Save their seat" and chose 5 NEW FAST CUTS A DAY, every day, posted automatically: about 3 true stories and 2 tips. How to make them: posting/FAST_CUT.md. Part 1 is posted; parts 2, 3 and 4 are queued one a day (`not_before`); never edit, re-render or reorder them. Part 5 is in posting/held/ until the owner confirms his mother is OK with the family details; do not queue it. Posting times are fixed at 8, 11, 14, 17 and 20 Eastern.
**Structure (owner 2026-12-29):** hook first, then "Welcome back to Save Their Seat." (part 1 of a series: "Welcome to..."), then straight into the tip. NEVER say or show what the next part is about: people scroll as soon as they hear it. This overrides every older line about teasing the next part. The last spoken words are still "Save their seat." In src/series.js the welcome card is built in: set `welcome` (story time where the hook ends) and `hero` (the hook's orange object).
**Pronunciation:** in the fast style say "Clants" (with "show": "Clance") at speed 0.85 with a comma before it; at full speed it sounds like "Clans". past-tense "read" is respelled "red" in "say" (with "show" for the real spelling); check every word with two pronunciations (read, lead, live, close, tear, wind).
**For the next series:** use src/series.js (seatPart: beat grid, header, sign-off, seamless loop); a part only writes its own chain. Keep words above y 1580, because Instagram's caption covers the bottom of the screen. Alternate dark and light backgrounds.
The owner sent four motion-graphics showcases and called the paper style bland. New reels use src/motion.js; study src/motion1-reel.js, scripts/vo/motion1.json, motion1.html.
**What the references share:** a statement hook in giant type, a camera that never stops, something changing every 1-2 s, real footage inside the graphics, one idea per shot, changes on the beat, dark and light shots alternating, a build toward the reveal.
**One continuous take (owner 2026-12-28, after an Apple motion demo: "always have something come from something").** No cuts, whips, wipes or fades between scenes. Each new thing is made out of something already on screen, and it leaves by turning into the next thing. Before coding, write the chain in one line, e.g. part 1: band -> pill -> countdown circle -> burst -> timeline dot -> dial -> ticks become the calendar -> empty chair -> list -> message -> chair. Tools: K.track (keyframed morph with a small overshoot), K.shape (rounded shape with footage inside), K.line (words rise in and leave upward). Backgrounds spread out of an object or fold up into one. A tapped or highlighted object is what causes the next change.
**Transitions to rotate (owner's reference, 2026-12-28), all in src/motion.js:** K.track + K.shape = shape morph (the default); K.swipe = an object crosses the camera and the next scene is behind it; K.through = fly through a hole in a letter or ring into the next scene; K.match = match cut, two things share one movement, out in 5 frames and in over 10; K.glitch = difference-mode blocks, rarely (it fights the calm mood). Use 3 or more kinds per reel, and a different mix from the previous reel. Whichever is used, the next scene must still come from something on screen.
**Seamless loop (owner 2026-12-28).** The last second turns into the first frame, so a replay has no visible restart. The end card's orange seat stretches into the object that opens the reel, and the opening shot opens out from behind it (see `loop` in src/motion1-reel.js). Last frame = first frame, including footage position and header. Length = a whole number of 4-bar phrases (12 bars at 95 BPM = 30.3 s), TRACK loop: 0.5. Check it by joining the video to itself.
**No pulsing.** Nothing throbs to the beat while people are reading; things move when they change, then hold still.
**Every reel:**
- Series "Save their seat", part N of 5: header pill, five seats at the end, end card = real barber chair + "save their SEAT". Last spoken line is "Save their seat." (not "Go check your chair", the owner found it demanding). KEEP CTA only on part 5. qa.py's KEEP block is expected on parts 1-4.
- Teaches one thing a barber or stylist can do today. One idea most people in the niche get wrong. Ends by opening the next part.
- Hook from the owner's 50-hooks list (#39 was used in part 1); readable on the first frame with sound off.
- Every spoken line is readable on screen as type; no separate captions.
- Type: Inter Tight 900 + Instrument Serif italic. Colours: ink, cream, orange, hot red, amber. At least 4 real clips per reel.
- Music (owner 2026-12-28: the trap track was "a little too much"): calm, like the music playing in a salon. Smooth R&B, lo-fi, lounge jazz. From assets/music/library.json use "lounge" (Lo-Fi 03, the owner's pick) in the "Save their seat" series; "greenchair" is the alternate; the rest are retired. No drops, risers, booms or heartbeats. The reveal lands where the beat eases in (TRACK {file, from: drop - D, dropAt: D, pre, post, calm: true}, bed well under the voice). Changes still sit on the 95 BPM beat. Never synthesise music. Never use a popular song or its instrumental: this is a business account and it can be muted.
- Sound effects: soft and few. A light sound for each change (pops, soft swooshes, paper, typing, one scissors snip), gain 0.12-0.45, nothing cinematic. Vary them between reels. The shop-door chime closes every reel.
- Vary the set pieces between parts (new graphics per reel, not part 1 with new words).
- Invented clients are labelled "example clients". No made-up stats, no cursing, no blaming stylists, no tragedy hooks, no trash talk.
**Build:** bash scripts/footage.sh, VO, ENTRY=motionN.html node scripts/motion-stills.mjs out.jpg (look at it, fix clipped words), render (6-7 min), qa.py. Never commit assets/footage/frames. Only use footage and music listed in assets/footage/SOURCES.md; the shell cannot reach stock sites, so ask the owner when new clips are needed.
**Cadence:** 4-5 posts a day at most (max_per_day in schedule.json). Quality over count.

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
