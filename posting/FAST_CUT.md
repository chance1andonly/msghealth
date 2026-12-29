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

**Mix (owner 2026-12-29), 5 new reels a day, every day:** 3 true stories and 2 tips. Until Jan 2, 2027 make only true stories, because parts 2 to 4 of the first tip set are still going out and two sets at once would confuse people.

**Tip sets:** five parts on one retention topic, header "SAVE THEIR SEAT, PART n/5" (field `n` 1 to 5). Done: set 1 (spotting who is overdue, what to text, discounts, no reply, why we built it). Log every new set and its five topics at the bottom of this file, and never repeat a topic.

**Picture**
- A new kind of scene for every line, each with its own prop that acts out the words (ticket, keyhole, receipt, flip board, magnifying glass, balloon). Do not reuse a prop scene from the last 10 reels; write new ones. Only the sign-off (`sign`) stays the same.
- Words land exactly as they are spoken (`R`). Alternate dark, light and bright scenes. At least 3 real clips per reel from assets/footage.
- A different transition into every scene, and a different order from the last reel: glitch, push, zoom, swipe, through, circle, flip, cut.
- `grid: [[0, 60], [0, 60]]`, lines given in beats (60 per reel, 30.3 s). Give each line its spoken length plus about half a beat; leave at least 4 beats for the sign-off, which should start on beat 56.
- The first frame must make sense by itself (`pre: 1`), and the loop flies into it (`loopSeat(n)` or `loopA`).
- No throbbing while people read. Words between y 330 and y 1600, inside x 40 to 1040.

**Sound:** track `softhouse` at `ratio` 0.26 (already set). `muffle` under the 3 or 4 lines that matter most. Pixabay sounds `px-*` first (unlock with `PX_KEY=... bash scripts/sfx-unpack.sh`), mixed with assets/sfx; gain 0.3 to 0.6, soft, a different mix each reel.

**Check before queueing:** stills every half second, and look at them for overlapping, cropped or hidden words; render; `python3 scripts/qa.py fastN` (its KEEP block is expected except in part 5) and compare every heard line with the script; look at frames of the finished file, including first and last; loudness about -14 LUFS.

# True story reels (owner 2026-12-29: story-like videos from real stories, made with what the earlier posts taught us, that teach how to handle client retention)
Model: `src/fast6-reel.js` (`n: 0, badge: 'TRUE STORY'`, sign-off `sign(t, a, l, 0)`, `loopA`). Same style, checks and sound as above.

**What our own numbers say (184 reels, 2026-12-29):** typical reel 122 views. The two best story reels, 149 watered-down whiskey (1,320 views, 44% watched) and 180 rude beer (1,264, 40%), are both TRUE stories of a company being blunt about its own product. "Own the flaw" has the best watch share of the big families (35%), "reason to come back" next (34%), "silent churn" low (26%). Under 30 s beats 30-45 s (32% against 28%). Views are small, so treat these as hints and keep testing.

**Shape:** odd true fact as the hook, first line; "Welcome back to Save Their Seat."; year and name; the mistake or the clever move, step by step, each step its own scene; the turn ("Lucky them."); then at least a third of the reel on the viewer's own chair: a question they answer in their head, and one exact thing to do or say this week. "Save their seat."

**Truth rules:** every fact needs two reliable sources, put as links in the first comment of the reel's src file. Say only what they say; no invented quotes, numbers or feelings; no claim that the lesson is proven unless a study says so. If a fact cannot be confirmed, drop the story. Be fair to the company, no logos or copied packaging.

**Bank (retell winners in the new style, a new angle and new scenes each; tick when made):**
- [x] Maker's Mark waters down its bourbon, 2013. Do: ask "What would you change next time?" (330)
- [ ] The car wash cards: 300 cards, 8 washes for a free one; half had two free stamps already on them. 34% finished against 19%. Do: start a new client's card with two stamps filled. Checked: msbfile03.usc.edu Nunes and Dreze 2006 (Journal of Consumer Research), coglode.com/nuggets/endowed-progress-effect
- [ ] L.L.Bean: 90 of his first 100 pairs of boots came back in 1912; he refunded them and fixed the boot. Do: offer the fix before they ask. Checked: global.llbean.com/llb/shop/20010459.html, pressherald.com
- [ ] Giraffe bread: Lily, three and a half, tells Sainsbury's its tiger bread looks like a giraffe; Chris King, "27 and a third", writes back; renamed January 2012. Do: answer like a person. Checked: thenextweb.com, thedrum.com 2012-01-31
- To check with two sources before using: a beer brand paying to advertise insults about itself (180), Domino's "tastes like cardboard" ads 2009, Volkswagen "Lemon", Avis "We try harder", Carlsberg's stale breadsticks tweet, Les Schwab free beef in February, Harrah's 26% of gamblers and 82% of revenue, the college texting study on summer melt, Market Basket shoppers' boycott 2014, Starbucks closing for one evening in 2008, the professor's Christmas cards to strangers. Then find new ones: businesses that lost or won back regulars, own-the-flaw first.

**Topics already used:** set 1, above.
