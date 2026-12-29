# How to make a fast cut reel (owner approved 2026-12-29)
Look at the approved ones before writing: `src/fast2-reel.js` to `src/fast5-reel.js`, `scripts/vo/fast2.json` to `fast5.json`, tools in `src/fastkit.js` and `src/fast.js`.

**What the owner asked for:** addictive, exciting to learn from, never sleepy, never repetitive; people can still follow it. Educational, not an ad.

**Script** (16-18 lines, 75-90 words, `"speed": 1.12, "fast": true, "voice": "af_heart"`, caps = one word each)
- Line 1 is the hook, line 2 may finish it. Then "Welcome back to Save Their Seat." Then straight into the tip.
- Never say or show what another part is about. Last line is always "Save their seat."
- One thing a barber or stylist with their own chair can do today. One common belief it corrects. Very short lines, everyday words, some humour, one line that asks the viewer to guess or picture something.
- No invented statistics, no invented stories told as real, no invented facts about the owner or his family, no cursing, no blaming stylists or clients, no tragedy, no competitor trash talk, no no-shows angle. Claims about Clance only from posting/PRODUCT.md. Sums must add up. Invented clients (Marcus, Dana, Jo) get the "example clients" label while they are on screen.
- "Comment KEEP to get a full retention audit." only in part 5 of a set, just before the last line.
- "Clance" is spoken "Clants" (with `"show": "Clance"`), speed 0.85, a comma before it. Past-tense "read" is spoken "red". Years as pairs.

**Sets:** five parts on one retention topic, header "SAVE THEIR SEAT, PART n/5" (field `n` 1 to 5). Done: set 1 (spotting who is overdue, what to text, discounts, no reply, why we built it). Log every new set and its five topics at the bottom of this file, and never repeat a topic.

**Picture**
- A new kind of scene for every line, each with its own prop that acts out the words (ticket, keyhole, receipt, flip board, magnifying glass, balloon). Do not reuse a prop scene from the last 10 reels; write new ones. Only the sign-off (`sign`) stays the same.
- Words land exactly as they are spoken (`R`). Alternate dark, light and bright scenes. At least 3 real clips per reel from assets/footage.
- A different transition into every scene, and a different order from the last reel: glitch, push, zoom, swipe, through, circle, flip, cut.
- `grid: [[0, 60], [0, 60]]`, lines given in beats (60 per reel, 30.3 s). Give each line its spoken length plus about half a beat; leave at least 4 beats for the sign-off, which should start on beat 56.
- The first frame must make sense by itself (`pre: 1`), and the loop flies into it (`loopSeat(n)` or `loopA`).
- No throbbing while people read. Words between y 330 and y 1600, inside x 40 to 1040.

**Sound:** track `softhouse` at `ratio` 0.26 (already set). `muffle` under the 3 or 4 lines that matter most. Pixabay sounds `px-*` first (unlock with `PX_KEY=... bash scripts/sfx-unpack.sh`), mixed with assets/sfx; gain 0.3 to 0.6, soft, a different mix each reel.

**Check before queueing:** stills every half second, and look at them for overlapping, cropped or hidden words; render; `python3 scripts/qa.py fastN` (its KEEP block is expected except in part 5) and compare every heard line with the script; look at frames of the finished file, including first and last; loudness about -14 LUFS.

**Topics already used:** set 1, above.
