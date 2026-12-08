# GROWTH ENGINE (owner 2026-12-03: make this a viral content farm; read before building or choosing any reel)
Problem: ~10 days of "keep replicating" with the same top 3 (1,710 / 1,292 / 794 views), new winners cap near 700-780, sends ~0, no follow data. The loop copied one format and never tested anything. Fix = measure what spreads, test one variable at a time, scale only what the numbers support.

## 1. What counts as a win (in this order)
1. share_rate (shares/reach) and save_rate: these push a reel to non-followers. A reel with share_rate >= 0.5% is a hit whatever the views.
2. retention (avg watch time / length) in stats.json: >= 50% is good, >= 70% is a hit. Low retention = the hook or middle failed.
3. views vs account median (stats.json), only after 48 h.
Views alone never decide. posting/stats.json now has per-reel retention, share_rate, save_rate, interactions, `by_tag` (hook_type, family, voice, format, length, experiment) and `leaders` + `account_28d`.

## 2. Tag every reel (required)
In posting/queue/NN-name.meta.json add "tags": {"hook_type":"...","family":"...","voice":"male|female","format":"story|tier|explainer","experiment":"id or none"} next to "expires". hook_type values: absurd-action, impossible-number, accusation, secret-reveal, countdown, before-after, direct-warning. Untagged reels cannot be learned from.

## 3. Hooks (the first 2-3 seconds decide everything)
- The first spoken line is a pattern break: something already going wrong, absurd or impossible, in <= 10 words, no setup, no "so", no company name unless the name IS the shock. Visual: a moving/odd frame at 0.0 s, never a title card.
- Write 5 hook candidates per story, pick the strangest that is still true/clearly fiction. Examples: "A man guarded a jungle for forty-one years because nobody told him the war ended." / "My barber ghosted me for six months. Then I got the spreadsheet." / "You are about to lose forty clients and you won't hear one leave."
- Hook test: could a stranger repeat it to a friend in one breath? If not, rewrite.
- End on a loop: last spoken line should echo the first so a rewatch feels seamless (raises replays/retention). The CTA stays exactly as the playbook says.

## 4. Explore / exploit (5 posts a day)
- 3 EXPLOIT: the best tag values by share_rate/retention (`by_tag`, `leaders`). Sequel rule: any reel with views > 2x median or share_rate >= 0.5% gets "Part 2" or a same-family sibling within 48 h.
- 1 EXPLORE: a new family or hook_type not in the last 10 posts.
- 1 WILD: a format never tried (tier list, POV, "reply to a comment", split-screen argument, countdown, 20-second ultra-short, female vs male voice).
Do not queue three reels of the same family/format in one batch.

## 5. Controlled tests (one variable at a time)
Pick ONE variable per experiment id (e.g. E-hook-01: same story, hook A vs hook B; E-len-01: 25 s cut vs 55 s cut; E-voice-01: female vs male). Build both versions, post them in the same hour band >= 12 h apart, tag both with the experiment id, judge on share_rate + retention after 48 h, log the verdict in experiments.md (winner, margin, rule adopted). Run at least one live experiment at all times.
First experiments queued: E-hook-01 (crazy vs factual hook on the same story), E-len-01 (25-30 s vs 55 s), E-voice-01 (female voice; owner says it performs better).

## 6. Kill / scale rules
- A tag value with >= 3 reels and median views below the account median: stop using it (note it in experiments.md).
- A tag value with >= 3 reels and median share_rate or retention > 1.5x the account median: make it 60% of output.
- A reel under 60% of median after 48 h with retention < 35%: the hook failed; reuse the story with a new hook once, then drop it.

## 7. Nightly review must output (experiments.md)
Top 3 by share_rate, top 3 by retention, bottom 3, each tag table winner/loser, the live experiment status, and exactly: STOP: ..., START: ..., SCALE: ... Use the `account_28d` numbers (profile views, follows) to tie growth to posting days. If follows/profile data is missing say so; do not invent.

## 8. Story structure: the 4-step loop (owner 2026-12-08, see posting/REFERENCE-dopamine-loop.md)
Every story reel follows STAKES (character + at risk + deadline, in the first 3 s) -> BIG QUESTION -> HEAD FAKE (viewer expects A, show B) -> RE-HOOK (open another question before the pivot/CTA). Experiment E-loop-01 compares loop-built reels with plain-story reels on retention and share_rate. Optional on-screen device: small chapter bar / step marks along the bottom.
