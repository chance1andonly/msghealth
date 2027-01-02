# How to make a fast cut reel (owner approved 2026-12-29)

**OLD STYLE since 2027-01-01. Every new reel is a collage: read posting/COLLAGE.md first, it wins.** Here only the story gate, truth rules, story lists and "Self-improving" still count. The owner dropped the "Save Their Seat" name: never use it in a new reel or caption.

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

# CHOOSING THE STORY (owner 2026-12-29, after seeing 332 and 333: "I really like the editing style", but the stories "need to invoke emotion", and "that emotion needs to be directed towards the pain point of clients not coming back"). THIS SECTION WINS over every older note about picking stories.
A funny or odd fact is no longer enough. Pick the story for the feeling first, then edit it in the same style.

**The gate. All seven must be yes, or drop the story:**
1. **One person** the viewer can picture, with something they want. Not a company, a town or a number.
2. **Something to lose**, clear in the first line.
3. **An open question** from line 1 that is only answered at the turn. Never give the ending away in the hook.
4. **The feeling changes at least twice** (worry, then hope, then relief). Prefer worry, anger, suspense, wonder, laughter and warmth. Never leave people only sad: end on relief or on something to do.
5. **It is already about our pain:** someone stopped coming, was missed, was forgotten, was remembered, waited, or came back. If the link needs explaining, the story is wrong.
6. **The bridge line works:** "She felt ___. Your client feels ___ when ___." Same feeling on both sides, in one short sentence.
7. **True**, two reliable sources, told kindly. No children's names, no deaths used for shock, no invented feelings or quotes.

**The line we do not cross (owner 2026-12-29, on the widow story: "a really good hook", but it could look like "exploiting a woman's suffering").** No death, grief, illness, disability, or a child's hurt as the hook or the selling point. Test: would the person in the story be glad to see it on a business account? If not, drop it. **Keep what made that hook good:** someone keeps doing one odd, tender thing, and you have to know why. Get the feeling from kindness, loyalty, embarrassment, being remembered, a near miss or a reunion.

**Shape (26 s):** line 1 = the person and what is at stake. Then "Welcome back to Save Their Seat." Then the story in 3 or 4 lines, holding the answer back. The answer lands at about 12 s. Bridge line, straight to the chair that is empty. One exact thing to do or say. A line to finish or send. "Save their seat."

**Why (research 2026-12-29).** Treat these as reasons, not laws; only the first two are about video:
- Video ads: a quick surprise grabs people, joy keeps them, and several small lifts beat one long one; a small lab study of 58 people (library.hbs.edu/working-knowledge/creating-online-ads-we-want-to-watch).
- TikTok's own research with 8,000 users: ads that raised more emotion were remembered more, and happiness lasted longer than surprise (ads.tiktok.com/business/en-US/blog/creative-effectiveness). It sells ads, so read it with care.
- 35,000 online articles: arousing feelings and not knowing what happens next keep people reading; sadness is a calm feeling and is weaker (magazine.wharton.upenn.edu, "Catching Eyes in the Attention Economy").
- About 7,000 news articles and lab tests: amusement and anger raise sharing, sadness lowers it (scientificamerican.com, "What Makes Content Go Viral").
- One named person moved people to give $2.12 on average, statistics $1.21 (Small, Loewenstein, Slovic 2007; charity giving, not video).
- Our own reels, a hint only: 243 crooked line (92% watched, 213 views) and 274 tomatoes (40% watched, 1,181 views) are both about one client and one person who noticed.

**Product demos (owner: "a few product demos into the posts").** About 1 reel in 5, so one a day. It must be the answer to the feeling, never an advert added at the end: story, bridge, then 4 to 6 seconds of Clance doing the one thing the story was about, then the last line. Show one feature only, taken from posting/PRODUCT.md (for example the at-risk list, or a drafted text waiting for approval), drawn as a clean app screen with "example clients" on it. No promised results. Tag the meta.json "demo": true and compare its watch share with that day's other reels, because ad endings lost viewers before.

**Captions.** Every caption mentions **@tryclance** on its own line just above the hashtags: "Follow @tryclance for more."

**Emotional leads (search says we have never told them):**
- **NEXT: The bookshop that sold nothing:** Petersfield Bookshop (England, January 2020) posted a photo of its empty shop on a day with no sales, and strangers sent orders. Sources found 12-31, still to open: npr.org/2020/01/16/796993730, ctvnews.ca 1.4771605. Neil Gaiman shared it, so wait until about 2027-01-12: same family as 341, and the same "nobody told" idea as 343. The bridge must be about a client: nobody knew, because nobody had said it.
- The coffee regular whose name she never knew (one search on 12-30 found no second source). Moriah Stephens served one man for years, knew him only by his order, and more than ten years later recognised him by that order; he said he was proud of her (mprnews.org 2024-07-18, "Thank You, Stranger"). Bridge: he was remembered by his order; your client feels known when you say "the usual?".
- The code phrase: a man always ordered cocoa "and add some cinnamon, please", changed jobs, and years later his old barista knew him by those words from the back room (scoop.upworthy.com, from Reddit). Weak sourcing: needs a better second source or drop.
- Sheldon the delivery driver: staff at a biscuit shop wrote notes on his cups for months, hoping he would come in and say hello; he did (yourtango.com 2024-10-26, from TikTok). Needs a second source.
- The 2002 bad check: a pizza shop owner opened a letter of apology 13 years later, with the money inside (consumerist.com and theblaze.com, 2015-02-05). Close to 335, so wait a few weeks.
- (USED, 346) A 15-year-old Valentine's dinner debt: a customer went back to repay the chef who fed him when he could not pay (consumerist.com 2013-05-17, news.yahoo.com sideshow). Open both. Same family as 335, so wait.
- A B.C. barber, Tony Le, hangs dozens of his customers' retired hats on the wall (ctvnews.ca, Sawatsky Sign-Off, 2026-03-06). The page is only a video, so the reasons are not confirmed; needs a second source and a check that it is not about deaths.
- A Welsh barber lay down on the floor to cut a frightened little boy's hair, and got a hug (huffingtonpost.co.uk, abc11.com 2015-11-09). Only as a story about the barber's patience: no name, no diagnosis, no drawing of the boy.
- An embarrassed library borrower sent decades-overdue books back with a note saying "I am embarrassed" (fox5ny.com; found by search 12-31, not opened). Two library reels already exist and the feeling is close to 341, so wait and check first.
**DROPPED, do not make:** the widow and "Mind the gap", the wind phone, the child whose birthday party nobody came to. They use somebody's pain.
Keep at least 5 here. Look for: someone who noticed a person was missing, a place that kept something for one customer, a small thing taken away and given back, an apology that worked, someone too embarrassed to return.
**Already told, never again:** Mister Rogers and the fish (334), the dine-and-dash dollar paid 70 years later (335), the J.Crew swimsuit letter (336), Bill Buckner's return to Fenway (337), the lone Udinese fan (338), the seagulls and the pepperoni ban (339), the wrong-number Thanksgiving (340), the author nobody came to see and "Join the club" (341), Shizo Kanakuri's 54-year marathon (342), Rodriguez, a star in South Africa who did not know it (343), the penguin that came back to one man (344), the dog who pays with leaves (345), the $40 Valentine's dinner repaid (346), the Iceland tourist who searched for herself (347), the man who drove off without his wife (348), the Shrimp Basket cook who checked on a missing regular, Hachiko, the Domino's regular.

# Self-improving (owner 2026-12-29, his words: "not just straight up copying the ones that worked but making ones like it and tweaking the faults of them")
**Never remake or retell a story we already posted.** Make NEW ones in the same family as the winners, with the winners' faults fixed. Before using any story, search scripts/vo and posting/posted for the company, person or event; if it is there, drop it.

Each morning run, in this order:
1. **Autopsy.** `python3 scripts/autopsy.py` shows the most watched, longest held and weakest reels with the line at which the average viewer had left.
2. **Why it won.** One line: the family and the kind of hook (for example "a company is blunt about its own product").
3. **What was wrong with it.** One line: what was on screen or being said when people left, and what never happened (shares, saves, comments).
4. **New story, same family, that fault fixed.** Write it in the reel's meta.json: `"vo":"fastN"`, `"like":"which winner"`, `"fixes":"what is different"`.
**When numbers arrive:** stats.json is updated about 8:15 Eastern and skips reels under two days old, so a reel can only be judged in the 2am run on the fourth day after it posts (posted on the 1st, read on the 5th).
5. **Did the fix work?** When a reel with `fixes` is two days old, compare its watch share, shares and comments with the reel it is `like`. Keep the fix in the list below if it helped, cross it out if it did not. Change one or two things at a time.

**Faults found so far (autopsy of 184 reels, 2026-12-29) and the current fixes:**
| Fault | Fix |
|---|---|
| The average viewer left after 10 to 16 s, usually on the dated backstory line ("In April twenty nineteen...") | No dates or company history in the voice; put the year on screen only if it matters |
| The surprise and the lesson came after 20 to 40 s, when most people had gone | Whole true story told by about 12 s, then straight to the viewer's own chair |
| ~~33 to 56 s long; under 30 s holds better (32% against 28%)~~ | ~~26 s: `beats: 52`~~ Did not help (hint, 2027-01-02): 331 and 332 at 26 s were watched 19% and 22%; their models 149 and 180 were watched 44% and 40%. Length is not the lever: make every line earn the next one |
| Hint (331, 332): the average viewer left at 4.9 and 5.8 s, during or right after "Welcome back to Save Their Seat." at 3.3 s | No greeting and no series line, ever. Line 2 must make the trouble worse |
| Hint (331 to 333): 0 likes, shares and saves; a brand or a town is not a person | One person from the first frame, with a face on screen |
| Last quarter was an ad ("Clance spots who's gone quiet...") | No ad line. The end card carries the name. Only the one demo reel a day shows the app, as the answer to the story |
| Almost no shares, saves or comments | End on something to finish, send or steal: a fill-in line, a question to ask, a message to copy |
| Hint (263 and 277, the two weakest, 12% and 14% watched): the average viewer left on line 2, where the voice said "I made this up" or "in this made-up shop" | In tips, never say it in the first lines. Keep the "example clients" label on screen the whole time the client is shown |
| Hint (304 and 274, both about 1,150 views, no shares): one client, one odd personal object (a green polish, tomatoes) and she stops coming. 304 lost the average viewer right after the text was read out | Open tips on one client and her one odd object, new each time. Put the joke after the text within about 2 s, then end on a line to send or finish |

# True story reels
**THE BENCHMARK (owner, 2026-12-29, on Nebraska: he loved it, "keep making videos like that").** Before queueing any reel, compare its stills with Nebraska's: as funny, as fast, a real scene for every line, and an ending people want to finish. If it is weaker, fix it first. Like it, never a copy of it: new story, new props, new ending.
Model: `src/fast7-reel.js` (Nebraska: `n: 0, badge: 'TRUE STORY', beats: 52`). Same look, checks and sound as above.

**Shape:** odd true fact as the first line; "Welcome back to Save Their Seat."; the story in 3 or 4 very short lines; the turn ("Now look at your chair."); the lesson in 4 or 5 short lines with one exact thing to do or say; one line the viewer finishes or steals; "Save their seat."

**Families that hold people (watch share):** own the flaw 35%, a reason to come back 34%, guilt-free return 33% (3 reels only), loyal regular 30%. Weak: clients quietly leaving 26%, loyalty math 21%. Use these only to choose between stories that already pass the gate in CHOOSING THE STORY.

**Truth rules:** every fact needs two reliable sources, linked in the first comment of the reel's src file. Say only what they say; no invented quotes, numbers or feelings, and no "it worked" unless a source shows it. If a fact cannot be confirmed, drop the story. Be fair to the company; no logos or copied packaging.

**Made:** Nebraska "nothing to do here" 2018 (331); Dull, Boring and Bland team up (332, tests a finished text to screenshot, for saves); Museum of Bad Art theft (333, tests "send this to someone hiding from their barber", for shares); Mister Rogers and the fish (334, first emotional story); the man who stayed in the car (335, product demo); the swimsuit letter (336, tests "Bring back the ___" for comments); the ovation after one missed ball (337, share line for a coworker); the only fan in the away end (338, short demo: the assistant saves a note); banned over pepperoni (339, a text to copy and a yes/no question); the wrong grandma (340, demo: one drafted text with a named day); join the club (341, a funny sentence to finish); the slowest marathon (342, a question anyone with hair can answer); nobody told him (343, a cliffhanger text and a kind tag).
**Prop scenes used in 332 and 333 (do not repeat soon):** signs shaking hands, sheep, class note, binoculars, snail clock, cloth and name tag, volume bars, popped bubbles, face grid, lever, screenshot frame; walking painting, paint roller, reward poster, parcel, pole hide-and-seek, interrogation lamp, sun then gavel, opening door, beanie.
**Prop scenes used in 334 to 336 (do not repeat soon):** TV fish tank, words sinking in water, giant eyes, sound rings in the dark, fish food tin, letter from an envelope, school of fish, hair dryer, puppy, index card, comment box; car with eyes, neon sign, plate and sneakers, unrolling dollar, odometer, flipping door sign, ball and chain, windscreen wipers, app list and draft; clothes rail, washing line, factory belt, typewriter, cut coupon, magazine, lamp, surfing suit, megaphone, rolled towel, cassette, marquee.
**Prop scenes used in 337 and 338 (do not repeat soon):** ball between feet, bulb scoreboard, ringing phone on the clock, stop sign, yes/no switch, crowd standing up, stopwatch, cap with a tear, pointing fingers, jack-in-the-box, stretching letters, jersey, floor plan; angry faces and spotlight, scarves, zoom out over seats, waving flag, clapping hands, coffee pot and cup, UNWELCOME mat, heads on phones, ghost, camera tilting up, assistant note, latte question mark.
**Prop scenes used in 339 to 341 (do not repeat soon):** bursting suitcase, hotel key tags, sash window, gull flock, postcard, revolving door, ban ring and feather, send button, hairs on a collar; turkey and mitts, place cards, rolling phone digits, plate as a page, table from above, plate stack, candle, blank calendar wall, day and clock, draft card with Approve, empty To: field; face behind hands and lightning, book spines, rope line, page filling with red, membership card, raised hands, hair over the lens, rosette, shaggy party heads, hair growing from a word.
**Prop scenes used in 342 and 343 (do not repeat soon):** running track and falling race number, pinned bibs, thermometer, juice glass, ship on a dotted line, red sun, tree rings, finish tape, race clock, six kids jogging, empty speech bubble, mailbox and moth, pause and play bar, tape measure; hard hat with a rock star shadow, spinning singles, flattened record, wrecking ball, HUGE over a town, split wall with a crowd, slow 1990s web page, plane, sea of lighters, mute speaker, torn last page, star taped to a back.
**Prop scenes used in 344 to 346 (do not repeat soon):** beach with a penguin, stamped postcard, oil spots, bubble bath and fish, swim into the sunset, flying calendar pages, footprints to a house, chair wheel, sticky note and pencil; cookies, school building, coin swap, giant falling leaf, SOLD stamp, leaf loyalty card, thought bubble, three stacked cards, seesaw, blank line; dinner table and candle, candy hearts, wallet outline, plate lid, IOU, year counter and door, falling bills, framed photo, hat hiding a face, paper plane.
**Prop scenes used in 347 and 348 (do not repeat soon):** torches and a MISSING poster, boots/wheels/moon strips, tour bus, coat swap, question bubbles, police lamp, clock hitting three, poster of herself, torch under a chair; woman waving on the road, mile signs, 3:00 AM clock, car door, road from above, phone in a seat belt, walking past trees, blanket that is not her, chair left on the road, steering wheel, rear-view mirror, couple with a heart.
**Paper cut-outs (347 on):** `src/fastpaper.js` (people, cars, strips, torches, paper backgrounds) with `plain: true` and `images` in the reel file: no series header, only a TRUE STORY pill. Models: `src/fast23-reel.js`, `src/fast24-reel.js`; copy `fast23.html`.
**Older leads, funny or blunt brands. Use one only if it passes the gate in CHOOSING THE STORY (most will not) (open two and confirm every fact before writing):**
- Alamo Drafthouse played an ejected texter's angry voicemail before films (goodmorningamerica.com, nbcnews.com, gizmodo.com): one clear house rule keeps the regulars who want it.
- Liquid Death made a metal album from hate comments (loudwire.com, marketingdive.com).
- Oatly runs a website that collects its own bad press (grocerygazette.co.uk, thedrum.com); the address has a curse word, do not show it.
- Newcastle Brown Ale advertised the Super Bowl ad it did not make (time.com, adweek.com).
- Dick's Last Resort, the restaurant that is rude on purpose: search result only, still needs checking.
- Not searched yet: Listerine "the taste people hate"; Smucker's "with a name like"; odd rewards for coming back.
Dropped, already told: Snowbird one-star ads, Jumbo chat checkout, Hans Brinker, Patagonia.

**Topics already used:** set 1, above.
