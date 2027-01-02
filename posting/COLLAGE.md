# How to make a collage reel (owner 2027-01-01: "choose this style for our videos"). This is THE style for every new reel.
**This file wins** over posting/FAST_CUT.md, BRAND.md and the playbook. From FAST_CUT.md still use only: the truth rules, the seven-point story gate (changed below), the "never again" and "Made" lists, and "Self-improving". Ignore its look, music, beat grid, "Welcome back" lines and series names.

**Model to study first:** `src/fastbox-reel.js` (Man in a box, 45 s), `scripts/vo/fastbox.json`, `fastbox.html`. Kit: `src/vox.js`. He said of it: "that's really good".

**What he wants:** torn paper, real archive cut-outs, red marker, yellow highlighter and tape, a camera that never stops, page tears, pizzazz. Wilder true stories than before. A laugh.
**What he hates (never):** the "Save Their Seat" name anywhere (no "Welcome back...", no "Save their seat." ending, no header, not in captions or file names); typewriter or projector noise running under a reel; loud sounds; cursing; ads dressed as stories.

## Story
- True, strange and easy to picture in one line: "This man mailed himself across the world, in a wooden box." One person, something they want, things get worse, a payoff. Two reliable sources, linked at the top of the src file. No invented facts, feelings or quotes.
- Of the seven points in FAST_CUT.md, number 5 is looser: the story may be funny or absurd, if one short line turns it to the chair without explaining ("People will do crazy things to get back. If they have a date."). Number 7 (true, kind) and the line about other people's pain never bend.
- Shape: hook, trouble, more trouble, payoff by about two thirds; turn to the viewer's last client; one exact sentence to say or thing to do this week; a last line worth repeating. A funny true twist after the lesson is welcome (Man in a box ends on the man's name and a sad trombone), never the same gag twice in a row.
- 25 to 40 s. Shorter if the story allows. Speed 1.1 to 1.15, `"fast": true`, voice af_heart, captions in `caps` (one entry per word). No dates in the voice; years go on screen.
- Tips (about 2 in 5 reels) use the same look: open on one invented client with one odd object, label "example clients" on screen the whole time. About one reel a day may show Clance for 4 to 6 s as a paper cut-out phone, features only from posting/PRODUCT.md.
- Real people in a story: no real photo of them. If a stand-in face is used, put a tape "not his real face" on it when the story says something bad about the person, and never name the person while an unmarked face shows.

## Pictures
- **Bank:** `assets/bank/*.mp4`, listed in `assets/bank/list.json` (what it shows, film, shot), all visible on `assets/bank/sheet-*.jpg`. Ready cut-outs and moving photos: `assets/vox/*.webp`, `assets/vox/f/`. Paper: p-cream, p-grey, p-navy, p-kraft, p-red.
- **Make new ones for every reel** (at least 3 new cut-outs or photos; do not use the same face or main prop as the last 5 reels):
  `python3 scripts/vox-cut.py cut NAME CLIP START [N] [STEP] [X0,Y0,X1,Y1]` and `python3 scripts/vox-cut.py foto NAME CLIP START FRAMES`.
- What the bank does not have: draw it in code as cut paper, like the crate and the sun in fastbox. Hands, phones, tickets, letters, maps and signs draw well. Do not draw faces.
- Look at every picture before using it. Nothing linked to Nazis, camps, war dead or weapons; no striped prison clothes; no politicians or famous faces; no company logos. **Never use Wikimedia Commons** (owner). Log each new picture in `assets/vox/SOURCES.md`.
- `suit` and `jump` are not in the repo (licence). Do not use them in new reels.
- More clips can only be fetched from the owner's Chrome, in a chat with him. If a story needs one, write it under "Wanted clips" below.

## Motion
- A different scene for each line, 9 to 13 in all; every noun lands on its word (`w(line, word)`). Something changes every second.
- `view(t, keys, ...)` with `layer(0.3)` paper, `layer(0.7)` photo, `layer(1)` cut-outs, `layer(1.1)` tape and marker, so the camera has depth.
- Use pan, tear, drop, hole and spin, never the same one twice in a row, and a new order each reel. The thing in one scene carries into the next. `hits` shake the camera on the big words.
- The last scene flies back into the first frame, so it loops. Frame 0 must make sense and carry the hook in big tape letters.
- Words inside x 60 to 1020, above y 1600 (caption strip sits at about 1550). Nothing covers a face.

## Sound
- **Music: write a new one for each reel**, to its own picture: `scripts/score/NAME.json` then `python3 scripts/score.py NAME` (moods and options are at the top of that file). Put the printed length in `dur`, then `track: { file: 'assets/music/NAME-score.m4a', from: 0.02, ratio: 0.42, loop: 0.02 }`. Change seed, key and lead instrument every time. Quiet under the line that matters.
- Never songs from his "viral" folders, and never any song without a written licence.
- Effects: vox-tear, vox-rip, vox-slap, vox-rumble, vox-bar, womp and the soft ones in assets/sfx. Gain 0.2 to 0.55, a different mix each reel, only when something moves.

## Steps
1. Setup, if missing: kokoro, whisper and playwright as in the task; `apt-get install -y fluidsynth fluid-soundfont-gm`; `pip install --break-system-packages mido 'rembg[cpu]' opencv-python-headless pillow numpy`.
2. `scripts/vo/fastN.json`, then `python3 scripts/ads-vo.py fastN /home/claude/models/kokoro.onnx /home/claude/models/voices.bin`.
3. `sed 's/fastbox/fastN/g' fastbox.html > fastN.html`, pictures, `src/fastN-reel.js`, score.
4. Sound first, a missing effect name only fails here: `ENTRY=fastN.html node scripts/motion-audio.mjs /tmp/a.wav`.
5. Stills, two per scene and one in each transition: `CHROMIUM_PATH=/usr/bin/google-chrome ENTRY=fastN.html node scripts/motion-stills.mjs out.jpg 0,0.6,...`. Fix hidden, cropped or crowded things. Compare with fastbox stills: if it is plainer, add to it.
6. `CHROMIUM_PATH=/usr/bin/google-chrome WORKERS=3 ENTRY=fastN.html timeout 595 node scripts/render.mjs` (up to 10 minutes for 45 s, so run it in the background if it is long), then `python3 scripts/qa.py fastN` (its KEEP block is expected) and a sheet of frames of the finished file. About -14 LUFS.
7. Queue file `NNN-true-story-TOPIC` or `NNN-tip-TOPIC`. Caption: hook line with one emoji, two or three short sentences, a question, "True story." if it is one, "Follow @tryclance for more.", 3 to 5 hashtags with #clance. Meta tags `"format":"collage"`.

- Helpers in `src/vox.js` since fast25: `wash(colour)` a flat colour page, `cutp(path, colour)` any shape as cut paper with a cream edge, `confetti`, `toss(photo, t, at, ...)` a photo thrown on the page. Copy the drawn bus, palm, phone, dial, parrot, scissors or speech bubble from fast25 to fast27 only after a few weeks.
- A second voice: give the line its own `"voice"`, then pitch it, keeping its length: `ffmpeg -i vo-01.wav -af "asetrate=24000*1.45,aresample=24000,atempo=0.69,volume=1.2"`. Run it again after every ads-vo.py (the parrot in fast27). When qa.py mishears a word, try a comma near it, a small speed change or a spelling such as "parrott" (put the real text in "show"), fit the new wav to the old length with atempo, and only swap the sound: no new render.
- If node cannot find playwright: `mkdir -p /home/claude/ext/msghealth && ln -sfn /usr/local/lib/node_modules_global /home/claude/ext/msghealth/node_modules` (no npm install needed, git stays clean).
- Too dark or too tight for a cut-out: oldman-laughing, man-at-mailbox (words burned in), fan-of-checks. woman-at-mirror shows a bare back: do not use.

## Log
**Made:** fastbox, Man in a box (349). fast25, bus to Florida (350). fast27, the "Too short!" parrot, tip (351). fast26, the undertaker and the operator, demo (352). fastvox1, Two seats to the Moon: a sample, never posted.
**Stories told and never to repeat:** Reg Spiers in the crate; William Cimillo's bus; Almon Strowger and the operator; all in FAST_CUT.md.
**Leads (check two sources first):**
- NEXT: "Wrong Way" Corrigan: refused permission to fly to Ireland, he took off for California and landed in Dublin, and swore it was a mistake. Bridge: "Nobody comes back by accident." Clips: old-flying-machine, propeller-plane, small-planes-foggy-field, crowd-waving. Wait a few days, it is close to the bus.
- Cliff Young, the potato farmer who beat professional runners in an ultramarathon. Clips: runners-front, country-road. 342 was a marathon, so wait.
- The two people booked on Pan Am's Moon flight waiting list (sample exists: remake without the series name and projector noise, about a list that was kept); the leads in FAST_CUT.md.
- Already told long ago, do not use: the Mona Lisa theft (106), the forgotten umbrella (296), the man who cut his own hair and hid under a hat (dogalone).
**Main props and faces used lately:** grinning man, crate, world map, Big Ben, party hat, calendar page, paper-doll suit, hitchhiking thumb, prison bars; young man in a bus cap, bus from the front, roller sign, east coast map, palms, wallet, telegram, handcuffs, steering wheel; woman in the white hat, parrot, oval mirror, mail lady, kettle, spotlight, phone with a text, scissors; man in the top hat and his silhouette, operator in profile, candlestick phone, dial, wires, gravestone, heart, shop door, Clance call screen. Used in all four: chair, client and barber cut-outs: find new ones.
**Wanted clips:** a modern barber or stylist at work, seen from the front; an empty salon chair from another angle; a parrot; a person looking at a phone; faces that react (surprised, annoyed, bored).
