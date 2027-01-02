# Format experiments (started 2026-11-24)

Why: profile views fell about 30%, the whole platform is down (Reels reach about -35% YoY per Metricool), and our own data says volume is hurting: 3 posts/day median 129 views, 5/day median 28 (small sample, confounded by format and time). We stop guessing and run a ledger.

## What the 2026 research says (use as priors, not rules)
- Ranking leans on watch time, sends per reach, likes per reach; sends (DM shares) is the strongest reach signal. Originality is rewarded, reposts/AI-slop sameness is demoted.
- Topic dilution: a feed that jumps topics gets shown to colder audiences. Keep ONE promise (retention for barbers/stylists) but vary the FORMAT.
- Trial Reels (Graph API `trial_params`, graduation MANUAL or SS_PERFORMANCE) show a reel to non-followers first, so formats can be tested without hurting the main grid. Needs a professional account with 200+ followers. posting/ig.mjs already supports it: set `"trial": "MANUAL"` in schedule.json (falls back to a normal reel if refused).
- Best SaaS short-form pattern: a concrete problem the viewer feels, shown not told, with a comment-keyword CTA that delivers something (lead magnet) via DM automation. Founder/POV, screen-demo, and fast "before/after" formats outperform polished brand spots.

## Format matrix (each gets at least 3 reels before judging)
| ID | Format | Hook type |
|----|--------|-----------|
| F1 | Toy-world story (door kick, sheep) | absurd story, product reveal at end |
| F2 | True-story reel (Pentagon pizza style) | odd true scene + date/number |
| F3 | Screen demo: real MsgHealth texting a lapsed client | "Watch this client come back in 40s" |
| F4 | Talking POV/founder: one sentence on what stylists lose per ghosted client | direct number claim |
| F5 | Reaction/stitch of a viral barber reel with the retention angle | borrowed attention |
| F6 | Text-on-footage list ("3 texts that bring clients back") | utility, saveable |
| F7 | Poll/verdict: "Would you text this client? Y/N" | comments |

## Ledger (fill after 48h per reel; read posting/stats.json)
format | reel | views | sends/reach | likes/reach | follows | profile visits | verdict

## Decision rules
- WIN: above the account median views AND sends/reach or follows above median. REPLICATE: next 3 reels reuse the format with new content. Stop when two in a row fall below median; then kill it.
- KILL: 3 reels all below median. Log why in one line.
- Never judge before 48h. Always compare within the same posting-hour band.
- One variable per test: change format OR hook OR hour, not all.

## Parallel checks
1. Cadence A/B: 3/day for 7 days vs the 6/day we run now. Pick the better median views per post AND total profile visits.
2. Trial track: when the account is eligible, post each new format as a trial first (MANUAL graduation), graduate only winners.
3. Funnel: "Comment KEEP" must DM a real "retention audit" (comment-to-DM automation) or the CTA is dead. Check follows / profile visits conversion; bio must state the promise and link msghealth.net.
4. Paid: NO. Owner decision 2026-11-24: organic only.
5. Trial Reels: blocked, account has 9 followers (needs 200). Keep schedule.json trial null.
6. Cadence: owner said do whatever proves best; the optimizer (ig.mjs optimize) already compares posts/day groups, so leave per_day automatic.
7. Trendjacking (owner asked to study @robertmokeaveney): not yet studied, Instagram could not be read from here. Rule meanwhile: tie each reel to a trend from the last 7 days, hook in the first second, product reveal last.
8. Profile (9 followers, 9.6K views/30d, avatar still purple): bio should name who it is for (barbers and stylists) and what it does, not just the tagline.

## Ledger entries
2026-11-24 night | F1 toy-world (40-55, 16 reels posted 11-23/24) | none in top 15 (all under 150 views) | sends n/a | n/a | follows n/a (per-reel stats not in stats.json) | verdict: no win yet, kill after 3 below median per the rules; capped at 1 in 5
2026-11-24 night | F2 true-story, now black/white + cussing | 56 molasses, 57 Onoda, 58 original fiction queued (not posted yet) | judge after 48h | | | REPLICATE (prior F2 winners: 1,709 / 1,291 / 794)
2026-11-25 night | F2 true-story black/white: 56-60 queued, 61 formosus + 62 meux added | not posted yet, judge after 48h | | | REPLICATE (3 of next 3 reels reuse format, new stories); toy F1 still no win
2026-11-25 afternoon | F2 true-story (older, top 3) | 1,709 / 1,291 / 794 views | sends/reach 0.07% / 0.17% / 0% | follows n/a | still the only clear winner
2026-11-25 afternoon | F2 black/white: 56, 57, 60 posted today | not in top 15 yet (<150), under 12h old | sends n/a | follows n/a | do not judge before 48h
2026-11-25 afternoon | F1 toy-world (11-23 posts now over 48h) | none in top 15 (<150) | sends n/a | follows n/a | no win; account median per reel not available, stays capped at 1 in 5
2026-11-25 afternoon | F2-art (illustrated scenes) 63 erfurt, 64 whale, 65 headless queued | pending | | | TEST vs F2 text slams (56-62), same hour bands, judge after 48h
2026-11-26 night | F2 true-story older top 3 | 1,709 / 1,291 / 794 views | sends/reach 0.07% / 0.17% / 0% | follows n/a | still the only clear winner
2026-11-26 night | F1 toy-world 48-toy-funeral (first newly counted reel) | about 127 to 149 views (inferred from the 20:00 median) | sends n/a | follows n/a | under the 150 cut-off like the other 11-23 toy reels; stays capped at 1 in 5
2026-11-26 night | F2 black/white (56-62) and F2-art (63-65) | not counted yet (under 48h) | | | do not judge
2026-11-26 night | F2-art 66 marathon, 67 pepsi, 68 meat shower queued | pending | | | REPLICATE F2; art vs text-slam test continues, same hour bands
2026-11-26 afternoon | F2 true-story older top 3 | 1,709 / 1,291 / 794 views | sends/reach 0.07% / 0.17% / 0% | follows n/a | unchanged, still the only clear winner
2026-11-26 afternoon | F2 black/white and F2-art posted 11-25/26 (56-68) | not in top 15, which needs 150, and not yet counted (under 48h) | sends n/a | follows n/a | do not judge
2026-11-26 afternoon | F2-art holiday: 69 Black Friday, 70 Small Business Saturday, 71 Cyber Monday queued | pending | | | TEST holiday tie-in (one variable: topic is dated), judge 48h after each posts
2026-11-27 night | F2 true-story older top 3 | 1,709 / 1,291 / 794 views | sends/reach 0.07% / 0.17% / 0% | follows n/a | unchanged, still the only clear winner
2026-11-27 night | F2 black/white and F2-art posted 11-25/26 (56-68) | none in top 15 (needs 150), all under 48h at 07:21 UTC | sends n/a | follows n/a | do not judge yet; 56, 57, 60, 61 pass 48h later today
2026-11-27 night | F2-art 73 gelt (holiday, 12-04), 74 KFC, 75 guitars queued | pending | | | REPLICATE F2 illustrated; KFC and United test recent famous-brand stories against older history, same hour bands
2026-11-27 afternoon | F2 true-story older top 3 | 1,709 / 1,291 / 794 views | sends/reach 0.07% / 0.17% / 0% | follows n/a | unchanged, still the only clear winner
2026-11-27 afternoon | F2 black/white 56, 57, 60 (posted 11-25, now over 48h) | each under 150 (none in top 15) | sends n/a | follows n/a | no win yet; per-reel views missing, so no kill call: the older winners are the same family, keep replicating and watch the illustrated set after 48h
2026-11-27 afternoon | F2-art 76 big mac, 77 jcpenney, 78 library queued | pending | | | REPLICATE F2 illustrated with product-linked families (STORIES.md); judge 48h after each posts, same hour bands

## 2026-11-27 · F8 competitor tier list (owner request)
73-tier-list-keep-clients: tiers F-S ranking doing nothing, paying for new clients, asking at the chair, DIY texting, Vagaro, Booksy/GlossGenius/Squire, then Message Health. Every competitor number comes from live 2026 pages (Booksy pricing page, Vagaro add-on pricing, GlossGenius plans, Squire pricing and trends report). Rules: only cite what a source states, no MsgHealth price claim (not in PRODUCT.md), competitor names as plain text (no logo files available). Track views/sends vs story reels before repeating.
2026-11-28 night | F2 true-story older top 3 | 1,709 / 1,291 / 794 views | sends/reach 0.07% / 0.17% / 0% | follows n/a | unchanged, still the only clear winner
2026-11-28 night | F2 black/white and F2-art posted over 48h ago | none in top 15 (each under 150) | sends n/a | follows n/a | no win; per-reel views missing, so no kill call
2026-11-28 night | F2-art 79 Schlitz, 80 Hoover, 81 pudding queued | pending | | | REPLICATE F2 illustrated, rotating story families; judge 48h after each posts, same hour bands
2026-11-28 afternoon | F2-art 62 meux (posted 11-26 14:00, now over 48h) | 313 views | sends/reach 0% | follows n/a | above the account median in a weak hour: first illustrated win on views (sends 0), replicate dated odd history
2026-11-28 afternoon | F2 true-story older top 3 | 1,709 / 1,291 / 794 views | sends/reach 0.07% / 0.17% / 0% | follows n/a | unchanged
2026-11-28 afternoon | F2-art 82 gorillas, 83 knocker-upper, 84 Crystal Pepsi queued | pending | | | REPLICATE F2 illustrated, three story families; judge 48h after each posts, same hour bands
2026-11-29 night | F2 true-story older top 3 | 1,710 / 1,292 / 794 views | sends/reach 0.07% / 0.17% / 0% | follows n/a | unchanged, still the only clear winner
2026-11-29 night | F2-art 62 meux (posted 11-26) | 313 views | sends/reach 0% | follows n/a | still the best black/white reel; other black/white reels past 48h at or under about 150, per-reel views missing, so no kill call
2026-11-29 night | F2-art 85 pizza regular, 86 ten minute fire, 87 fired boss queued | pending | | | REPLICATE F2 illustrated, three story families; judge 48h after each posts, same hour bands
2026-11-29 afternoon | F2 true-story older top 3 | 1,710 / 1,292 / 794 views | sends/reach 0.07% / 0.17% / 0% | follows n/a | unchanged, still the only clear winner
2026-11-29 afternoon | F2-art 62 meux (posted 11-26) | 313 views | sends/reach 0% | follows n/a | still the best black/white reel; per-reel views for the rest missing, so no kill call
2026-11-29 afternoon | F2-art 89 waitress, 90 AOL, 91 Voyager queued | pending | | | REPLICATE F2 illustrated, three story families; judge 48h after each posts, same hour bands
2026-11-30 night | F2 true-story older top 3 | 1,710 / 1,292 / 794 views | sends/reach 0.07% / 0.17% / 0% | follows n/a | unchanged, still the only clear winner
2026-11-30 night | F2-art 62 meux 313, 59 heater 170 (both past 48h, posted 14:00) | 313 / 170 views | sends/reach 0% / 0% | follows n/a | both above the 123 account median in a weak hour: second illustrated result above median, keep replicating; other black/white reels each under 153 or not yet 48h
2026-11-30 night | F2-art 93 oldest man, 94 Lincoln whiskers, 95 Saturn party queued | pending | | | REPLICATE F2 illustrated, three story families; judge 48h after each posts, same hour bands
2026-11-30 afternoon | F2-art 79 Schlitz (posted 11-28 10:00, past 48h) | 740 views, reach 623 | sends/reach 0% | follows n/a | above median on views by over 5x (sends 0, so views-only win): replicate the company + shocking number first line
2026-11-30 afternoon | F2 true-story older top 3 | 1,710 / 1,292 / 794 views | sends/reach 0.07% / 0.17% / 0% | follows n/a | unchanged, still ahead
2026-11-30 afternoon | F2-art 96 Friendster, 97 boots (Schlitz shape), 98 airport steak queued | pending | | | REPLICATE F2 illustrated, three story families; judge 48h after each posts, same hour bands
2026-12-01 night | F2 true-story older top 3 | 1,710 / 1,292 / 794 views | sends/reach 0.07% / 0.17% / 0% | follows n/a | unchanged, still ahead
2026-12-01 night | F2-art 82 gorillas (posted 11-28 18:00, past 48h) | 783 views, reach 697 | sends/reach 0% | follows n/a | views-only win, over 6x median: replicate the bulk absurd object + number first line (102)
2026-12-01 night | F2-art 79 Schlitz / 62 meux | 740 / 313 views | sends/reach 0% / 0% | follows n/a | still above median; replicate company + number (101)
2026-12-01 night | F2-art 100 kidney, 101 Tropicana, 102 Jericho queued | pending | | | REPLICATE F2 illustrated, three story families; judge 48h after each posts, same hour bands
2026-12-01 afternoon | F2 true-story older top 3 | 1,710 / 1,292 / 794 views | sends/reach 0.07% / 0.17% / 0% | follows n/a | unchanged, still ahead
2026-12-01 afternoon | F2-art 82 gorillas 783, 79 Schlitz 740, 62 meux 313 | views-only wins, sends 0 | | follows n/a | keep replicating company/object + odd number first line
2026-12-01 afternoon | F2-art 105 Whopper Sacrifice, 106 Mona Lisa, 107 Domino's tattoo queued | pending | | | REPLICATE F2 illustrated, three families (silent churn, missed signal, absurd history); judge 48h after each posts, same hour bands
2026-12-03 night | F2 true-story older top 3 | 1,710 / 1,292 / 794 views | sends/reach 0.07% / 0.17% / 0% | follows n/a | unchanged, still ahead
2026-12-03 night | F2-art 82 gorillas 783, 79 Schlitz 740, 62 meux 313; 97 boots 175, 85 pizza 175 | views-only | sends 0 | follows n/a | keep replicating object/company + odd number first line
2026-12-03 night | F2-art 110 Stanley fire, 111 Snapple lady, 112 Sriracha farm queued | pending | | | REPLICATE F2 illustrated, three families; judge 48h after each posts, same hour bands
2026-12-03 afternoon | F2 true-story older top 3 | 1,710 / 1,292 / 794 views | sends/reach 0.07% / 0.17% / 0% | follows n/a | unchanged, still ahead
2026-12-03 afternoon | F2-art 82 gorillas 783, 79 Schlitz 740 | views-only | sends 0 | follows n/a | keep replicating company/object + odd number first line
2026-12-03 afternoon | F2-art 114 Filet-O-Fish, 115 Klondike, 116 Packers queued | pending | | | REPLICATE F2 illustrated, three families; judge 48h after each posts, same hour bands


## Daily review 2026-12-04 (stats 07:22 UTC, GROWTH section 7)
- Top 3 share_rate: unnamed old post 6.96% (158 views); unnamed (coffin ship era, 1,292 views) 0.17%; unnamed (Pentagon pizza era, 1,710) 0.07%. Every named autoposted reel in the leader list is 0.
- Top 3 retention: 08b-razor 1.389 (122 views), 106-mona-lisa-theft 0.812 (only 21 views), 61-formosus-dead-pope 0.535 (only 3 views). With real reach: 59-heater-sign 0.522 (170 views).
- Bottom 3: stats.json has no full per-reel list, so a true bottom 3 is not available. Lowest views visible in the leader lists: 57-onoda 1, 60-tylenol 3, 61-formosus 3; also 107-domino-tattoo 14 and 106-mona-lisa 21 (posted 12-01).
- Tags: hook_type, family, voice, format, experiment tables are empty (no tagged reel is 48 h old). Only length has data: 30-45 s leads (130 views, 0.309 retention), under30 118 / 0.286, 45-60 127 / 0.247. No value is 1.5x ahead, so no kill or scale rule fires.
- Account 28d: reach 13,122, profile views 27. Follows data missing.
- Sequel rule: no recent reel is over 2x median with 48 h of data beyond 82/79 (already past the 48 h sequel window). 117/119 reuse their company + number shape.
- Live experiment: E-hook-01 STARTED. A = 117-hojo-vanished (vivid hook, can post 12-04), B = 119-hojo-biggest (factual hook, not_before 12-05, first in order). Only line 1, its two stamps and the caption's first lines differ. Aim for the same hour band 12+ h apart; check log.json hours before judging, verdict 48 h after B posts. E-len-01 and E-voice-01 not started (118 is female voice but has no male twin).
STOP: calling a winner on views alone, and posting untagged reels.
START: E-hook-01; one 20-25 s ultra-short (118) to compare retention.
SCALE: nothing yet (no tag clears 1.5x).

## Daily review 2026-12-04, afternoon batch (stats 19:20 UTC, GROWTH section 7)
- Top 3 share_rate: unnamed old post 6.96% (158 views); coffin ship (1,292 views) 0.17%; Pentagon pizza (1,710) 0.07%. Every named autoposted reel listed is 0.
- Top 3 retention: 08b-razor 1.389 (122 views), 106-mona-lisa-theft 0.812 (21 views), 61-formosus 0.535 (3 views). With real reach: 59-heater-sign 0.522 (170 views).
- Bottom 3: no full per-reel list in stats.json, so not available. Lowest views visible in leader lists: 57-onoda 1, 60-tylenol 3, 61-formosus 3.
- Tags: hook_type, family, voice, format, experiment tables still empty (no tagged reel is 48 h old). Length only: 30-45 s 130 views / 0.309 retention (40 reels), under30 118 / 0.286 (29), 45-60 127 / 0.247 (21). No winner or loser by the 1.5x rule.
- Account 28d: reach 13,311, profile views 28. Follows data missing.
- Sequel rule: nothing inside the 48 h window qualifies.
- Live experiment E-hook-01: A (117) posted 12-04 about 09:19 ET; B (119) not before 12-05, first in order. Post B in the 7-10 ET band, verdict 48 h later.
STOP: reading anything into tag tables until tagged reels are 48 h old.
START: POV format (123, female voice) as the wild slot; a ~24 s cut (124) for the length data.
SCALE: nothing yet (no tag clears 1.5x).

## Daily review 2026-12-05, night batch (stats 07:21 UTC, GROWTH section 7)
- Top 3 share_rate: unnamed old post 6.96% (158 views); coffin ship (1,292) 0.17%; Pentagon pizza (1,710) 0.07%. Every named autoposted reel listed is 0.
- Top 3 retention: 08b-razor 1.389 (122 views), 106-mona-lisa-theft 0.812 (21 views), 61-formosus 0.535 (3 views). With real reach: 59-heater-sign 0.522 (170 views).
- Bottom 3: stats.json has no full per-reel list, so not available. Lowest views visible in leader lists: 57-onoda 1, 60-tylenol 3, 61-formosus 3.
- Tags: hook_type, family, voice, format, experiment tables still empty (no tagged reel is 48 h old). Length only: 30-45 s 130 views / 0.31 retention (41), under30 118 / 0.286 (30), 45-60 127 / 0.247 (21). No winner or loser by the 1.5x rule.
- Account 28d: reach 13,494, profile views 29. Follows data missing.
- Live: E-hook-01 (A 117 posted 12-04 about 09:19 ET; B 119 due 12-05 morning, verdict 48 h after). E-voice-01 STARTED: A 125 male (due 12-05 morning), B 126 female (not before 12-06, first in order); only the voice differs (speed 1.18 vs 1.16, loudness matched). E-len-01 not started.
STOP: reading anything into tag tables until tagged reels are 48 h old.
START: E-voice-01; a second ultra-short (127) for length data.
SCALE: nothing yet (no tag clears 1.5x).

## Daily review 2026-12-05, afternoon batch (stats 18:11 UTC, GROWTH section 7)
- Top 3 share_rate: unnamed old post 6.96% (158 views); coffin ship (1,292) 0.17%; Pentagon pizza (1,710) 0.07%. Every named autoposted reel listed is 0.
- Top 3 retention: 08b-razor 1.389 (122 views), 106-mona-lisa-theft 0.812 (21 views), 61-formosus 0.535 (3 views). With real reach: 59-heater-sign 0.522 (170 views).
- Bottom 3: no full per-reel list in stats.json, so not available. Lowest views visible in leader lists: 57-onoda 1, 60-tylenol 3, 61-formosus 3.
- Tags: hook_type, family, voice, format, experiment tables empty. Length only: 30-45 s 130 views / 0.31 retention (44), under30 118 / 0.286 (30), 45-60 127 / 0.247 (21). No winner or loser by the 1.5x rule.
- Live: E-hook-01 (A 117 posted 12-04 09 ET, B 119 posted 12-05 07 ET; only 22 h apart, verdict from 12-07 morning). E-voice-01 (A 125 posted 12-05 11:23 ET; post B 126 on 12-06 in the 10-12 ET band). E-len-01 not started.
STOP: reading anything into tag tables until tagged reels show up in by_tag.
START: countdown format (128) as the wild slot.
SCALE: nothing yet (no tag clears 1.5x).

## Daily review 2026-12-06, night batch (stats 07:21 UTC, GROWTH section 7)
- Top 3 share_rate: unnamed old post 6.96% (158 views); coffin ship (1,292) 0.17%; Pentagon pizza (1,710) 0.07%. Every named autoposted reel listed is 0.
- Top 3 retention: 08b-razor 1.389 (122 views), 106-mona-lisa-theft 0.812 (21 views), 61-formosus 0.535 (3 views). With real reach: 59-heater-sign 0.522 (170 views).
- Bottom 3: stats.json has no full per-reel list, so not available. Lowest views visible: 57-onoda 1, 60-tylenol 3, 61-formosus 3.
- Tags: only one tagged reel has 48 h of data (missed-signal / impossible-number / male / story, 108 views, 0.229 retention); every table has n=1, so no kill or scale rule fires. Length: 45-60 s 127 views / 0.247 (21), 30-45 s 123 / 0.306 (48), under30 118 / 0.286 (30).
- Account 28d: reach 14,376, profile views 27. Follows data missing.
- Sequel rule: nothing over 2x median inside 48 h.
- Live: E-hook-01 (117 vs 119) and E-voice-01 (125 male vs 126 female, 126 posts 12-06) await 48 h data. E-len-01 STARTED: same Blockbuster story, A 131 (27 s) vs B 132 (37 s, not before 12-07, so 12+ h apart); only length differs. The 55 s target was not reached, so read it as 27 vs 37 s.
- Built: 131 + 132 Blockbuster 9,000 to 1 (silent churn), 133 United MileagePlus $5B loan (loyalty math, female voice).
STOP: judging on views alone.
START: E-len-01 (131 vs 132).
SCALE: nothing yet (no tag clears 1.5x).

## Daily review 2026-12-06, evening batch (stats 19:23 UTC, GROWTH section 7)
- Top 3 share_rate: unnamed old post 6.96% (158 views); coffin ship (1,292) 0.17%; Pentagon pizza (1,710) 0.07%. Every named autoposted reel is 0.
- Top 3 retention: 08b-razor 1.389 (122 views), 106-mona-lisa-theft 0.812 (21), 61-formosus 0.535 (3). With real reach: 59-heater-sign 0.522 (170).
- Bottom 3: no full per-reel list in stats.json; lowest visible: 120-hotmail-bill 3 views (fresh), 57-onoda 1, 60-tylenol 3.
- Tags (n<=2 each, no rule fires): family loyalty-thank-you 155 views / ret 0.328 (1), silent-churn 125 (1), reason-to-come-back 114 (1), missed-signal 3 (2, fresh). hook_type absurd-action 125, secret-reveal 114, impossible-number 108. Voice male 3 reels / female 1. Format story 3 / ultra-short 1.
- Account 28d: reach 13,158, profile views 25. Follows data missing.
- Sequel rule: nothing over 2x median in 48 h.
- Live: E-hook-01 (117 vs 119), E-voice-01 (125 vs 126), E-len-01 (131 27 s vs 132 37 s, 132 not before 12-07) all awaiting 48 h data.
STOP: judging on views alone; leaving queue below 5.
START: a 20 s ultra-short on a non-churn family (136) for retention data.
SCALE: nothing yet (no tag clears 1.5x).

## Daily review 2026-12-07, night batch (stats 07:53 UTC, GROWTH section 7)
- Top 3 share_rate: unnamed old post 6.96% (158 views); coffin ship (1,292) 0.17%; Pentagon pizza (1,710) 0.07%. Every named autoposted reel listed is 0.
- Top 3 retention: 08b-razor 1.389 (122 views), 106-mona-lisa-theft 0.812 (21), 61-formosus 0.535 (3). With real reach: 59-heater-sign 0.522 (170).
- Bottom 3: no full per-reel list in stats.json; lowest visible: 120-hotmail-bill 3 views, 57-onoda 1, 60-tylenol 3.
- Tags (n<=6, no rule fires): hook_type absurd-action 125 (2), secret-reveal 114 (2), impossible-number 102 (4). family loyalty-thank-you 155 / ret 0.328 (1), win-back 153 (1), silent-churn 125 (2), reason-to-come-back 102 (2), missed-signal 3 (2, fresh). voice male 108 (6) vs female 114 (2). format story 108 (6), pov 153 (1), ultra-short 114 (1). Length: 45-60 s 127 / 0.247 (21), 30-45 s 124 / 0.309 (49), under30 118 / 0.286 (30). Retention and share_rate medians are 0 on every tag row, so nothing clears 1.5x.
- Account 28d: reach 13,245, profile views 29. Follows data missing.
- Sequel rule: nothing over 2x median in 48 h.
- Live: E-hook-01 (A 117 = 125 views; B 119 not scored yet), E-voice-01 (125 vs 126), E-len-01 (131 vs 132, 132 posts from 12-07) all await 48 h data. No new experiment started; the three new reels are untagged-experiment "none" so they do not confound the live ones.
- Built (3): 137 Borders hires Amazon (exploit, male, story), 138 Sprint fires 1,000 customers (wild: 20 s ultra-short, male), 139 Knoydart community pub (explore: new family loyal-regulars, female). Three different families and two formats.
STOP: calling a winner on views alone; queueing silent-churn back to back (131/132/136 already used it).
START: loyal-regulars family (139) and the missed-signal ultra-short (138) for retention data.
SCALE: nothing yet (no tag clears 1.5x).

## Daily review 2026-12-07, evening batch (stats 19:14 UTC, GROWTH section 7)
- Top 3 share_rate: unnamed old post 6.96% (158 views); coffin ship (1,292) 0.17%; Pentagon pizza (1,710) 0.07%. All named autoposted reels 0.
- Top 3 retention: 08b-razor 1.389 (122), 106-mona-lisa-theft 0.812 (21), 61-formosus 0.535 (3). Real reach: 59-heater-sign 0.522 (170).
- Bottom 3: no full list in stats.json; lowest visible 120-hotmail-bill 3, 57-onoda 1, 60-tylenol 3 views.
- Tag tables: family winners by views reach-out-first 164 (1), loyalty-math 156 (1); losers missed-signal 3 (2, fresh). voice male 126 (10) vs female 114 (2). Retention/share medians are 0 everywhere, so no 1.5x winner and no kill (n<3 or median 0).
- Account 28d: reach 13,274, profile views 31, follows missing.
- Live experiments: E-hook-01, E-voice-01, E-len-01 all waiting for 48 h data; none started or changed.
- Built 140 (Sears Santa, Christmas), 141 (summer melt, female), 142 (Digg, ultra-short).
STOP: judging on views alone; reusing KFC, pudding and other stories already in posted/ (check names in posting/posted before researching).
START: answer-the-message family (140) as the explore slot and the government-study number hook (141).
SCALE: nothing yet (no tag clears 1.5x).

## Daily review 2026-12-08, night batch (stats 07:45 UTC, GROWTH section 7)
- Data fix: the posting runner had no video lengths, so tagged reels showed retention 0. Backfilled posting/durations.json, approve now records the length, and stats.json now lists every logged reel under "reels".
- Top 3 share_rate: unnamed old post 6.96% (158 views); coffin ship (1,292) 0.17%; Pentagon pizza (1,710) 0.07%. Every logged reel from 115 on is 0% shares and 0% saves.
- Top 3 retention: 08b-razor 1.389 (122 views), 125-card-strangers 0.874 (164, a GROWTH "hit"), 106-mona-lisa-theft 0.812 (21).
- Bottom 3 by retention (50+ views): 76-big-mac-regular 0.119 (112), 54-toy-monster-chase 0.129 (132), 48-toy-funeral-client 0.144 (127). Account median: 124 views, 0.286 retention.
- Tags (views / retention): hook_type absurd-action 153 / 0.274 (3), impossible-number 114 / 0.282 (8). voice female 153 / 0.338 (3), male 126 / 0.321 (12). format story 135 / 0.322 (11), ultra-short 114 / 0.242 (2). family silent-churn 135 / 0.274 (4), missed-signal 108 / 0.321 (3). Nothing clears 1.5x.
- Account 28d: reach 13,434, profile views 31. Follows data missing.
- Sequel rule: nothing over 2x median views or 0.5% shares.
- E-hook-01 CLOSED, no winner: crazy hook (117) 126 views / 0.264, factual hook (119) 135 / 0.279, shares 0 on both. The gap is too small to adopt a rule.
- E-voice-01 live: male (125) 164 views / 0.874; female (126) reaches 48 h at about 15:00 UTC today. E-len-01 live: 131/132 not in stats yet.
- Built: 143 bookstore human chain (exploit, loyal-regular, male), 144 four-star $2 hot dog (explore: new family remember-details, female), 145 court-fine text quiz (wild: new format quiz, male).
STOP: impossible-number hooks and the missed-signal family (3+ reels, median views under the account median).
START: quiz format (145) and the remember-details family (144).
SCALE: nothing yet (no tag clears 1.5x).

## Daily review 2026-12-08, afternoon batch (stats 19:23 UTC, GROWTH section 7)
- Top 3 share_rate: unnamed old post 6.96% (158 views); coffin ship (1,292) 0.17%; Pentagon pizza (1,710) 0.07%. Every logged reel from 115 on is 0% shares.
- Top 3 retention: 08b-razor 1.389 (122 views), 125-card-strangers 0.874 (164), 106-mona-lisa-theft 0.812 (21).
- Bottom 3 by retention (50+ views): 76-big-mac-regular 0.119 (112), 54-toy-monster-chase 0.129 (132), 48-toy-funeral-client 0.144 (127).
- Tags (views / retention): hook_type accusation 156 / 0.381 (1), absurd-action 153 / 0.274 (3), impossible-number 118 / 0.294 (11). family win-back 153 / 0.4 (1), silent-churn 135 / 0.279 (5), loyalty-math 9 / 0.113 (2). voice female 134 / 0.294 (5), male 126 / 0.322 (13). format story 126 / 0.294 (14), ultra-short 114 / 0.242 (2). Nothing clears 1.5x.
- Account 28d: reach 13,663, profile views 32. Follows data missing.
- E-voice-01 CLOSED (both past 48 h): male 125 164 views / 0.874 vs female 126 134 / 0.294, shares 0 on both. Male won this pair, but it is one pair and the female/male tag medians are close, so no rule adopted.
- E-len-01 LIVE: 131 (25 s) 118 views / 0.343; 132 posted 12-07 17:19 UTC, reaches 48 h on 12-09 17:19 UTC. No new experiment until it closes.
STOP: impossible-number hooks (11 reels, median views under the account median).
START: two-voice split-screen argument (151).
SCALE: nothing yet (no tag clears 1.5x).

## 2026-12-08 · E-loop-01 (4-step loop structure, from owner-sent reference many.talks.biz)
152-ghost-barber and 153-booth-four built as stakes -> big question -> head fake -> re-hook with an on-screen step bar. Judge 48 h after posting on retention and share_rate against plain-story reels (see by_tag experiment). Reference notes: posting/REFERENCE-dopamine-loop.md.

## Daily review 2026-12-09, night batch (stats 07:23 UTC, GROWTH section 7)
- Top 3 share_rate: unnamed old post 6.96% (158 views); coffin ship (1,292) 0.17%; Pentagon pizza (1,710) 0.07%. All reels from 115 on 0%.
- Top 3 retention: 08b-razor 1.389 (122), 125-card-strangers 0.874 (164), 59-heater-sign 0.522 (170).
- Bottom 3 (50+ views): 76-big-mac-regular 0.119, 54-toy-monster-chase 0.129, 48-toy-funeral-client 0.144.
- Tag tables: hook_type accusation 156 / 0.381 (n=1), absurd-action 153 / 0.274 (3), impossible-number 114 / 0.282 (13; below account median, stop). family win-back 153 / 0.40 (1), silent-churn 126 / 0.274 (6), loyalty-math 9 / 0.113 (2). voice female 134 / 0.294 (5) vs male 124 / 0.321 (15). No tag clears 1.5x on retention or shares.
- Account 28d: reach 14,712, profile views 33; follows data missing.
- Live experiments: E-len-01 (131 at 25 s: 118 views / 0.343; 132 at about 37 s posted 12-07 17:19 UTC, scores after 17:19 UTC today). E-loop-01 (152, 153 not posted yet; 154 and 155 added as loop-built, 156 is the plain ultra-short control). E-hook-01 and E-voice-01 closed with no winner.
- Built: 154-shrimp-basket (exploit, real, male, missed-signal/reach-out-first), 155-ghost-stylist (explore: first-person POV win-back, female, fiction), 156-followers-vs-regulars (wild: 20-25 s ultra-short, new family followers-vs-regulars, fiction).
STOP: impossible-number hooks (13 reels under the median) and any story without a sourced number (Yakult Ladies dropped).
START: first-person POV win-back (155) and the followers-vs-regulars family (156).
SCALE: nothing yet (no tag clears 1.5x).

## Daily review 2026-12-09, afternoon batch (stats 19:15 UTC, GROWTH section 7)
- Top 3 share_rate: unnamed old post 6.96% (158 views); coffin ship (1,292) 0.17%; Pentagon pizza (1,710) 0.07%.
- Top 3 retention: 08b-razor 1.389 (122), 125-card-strangers 0.874 (164), 106-mona-lisa-theft 0.812 (21).
- Bottom 3 (50+ views): 76-big-mac-regular 0.119, 54-toy-monster-chase 0.129, 48-toy-funeral-client 0.144.
- Tags (median views / retention): hook accusation 156/0.381 (n=1), absurd-action 126/0.264 (4), impossible-number 108/0.281 (16). family loyalty-thank-you 155/0.328 (1), win-back 153/0.40 (1), silent-churn 126/0.274 (7). voice male 114/0.281 (18), female 114/0.288 (6). format pov 153/0.40 (1), story 118/0.282 (18). Nothing clears 1.5x.
- E-len-01 CLOSED, no verdict: 131 (25 s) 118 views / 0.343; 132 (37 s) 7 views / 0.107. 132 got almost no distribution (see warning in playbook), so the comparison is not valid. Rerun later on a new story.
- E-loop-01 LIVE: 157 and 158 added.
STOP: impossible-number hooks; big company names in hooks until the low-view reels are explained.
START: reply-to-a-comment format (159).
SCALE: nothing yet.

## Daily review 2026-12-10, afternoon batch (stats 18:23 UTC, GROWTH section 7)
- Top 3 share_rate: unnamed old post 6.96% (158 views); coffin ship (1,292) 0.17%; Pentagon pizza (1,710) 0.07%. Every named autoposted reel is 0%.
- Top 3 retention (50+ views): 08b-razor 1.389 (122), 125-card-strangers 0.874 (164), 59-heater-sign 0.522 (170).
- Bottom 3 by retention (50+ views, past 48 h): 76-big-mac-regular 0.119, 54-toy-monster-chase 0.129, 48-toy-funeral-client 0.144. Account median 123 views, 0.286 retention.
- Tags (reels, median views / retention). hook_type: accusation 156/0.381 (1), direct-warning 149/0.321 (1), absurd-action 137/0.31 (7), secret-reveal 114/0.328 (3), impossible-number 112/0.282 (18, loser). family: answer-the-message 292/0.319 (1, winner), reach-out-first 151/0.367 (3), silent-churn 126/0.274 (7), loyal-regular 114/0.282 (3, under median), missed-signal 108/0.285 (5, under median). voice: female 137/0.319 (9), male 114/0.282 (21). format: pov 153/0.40 (1), countdown 149/0.321 (1), story 124/0.294 (22), ultra-short 114/0.258 (5, under median), quiz 99/0.196 (1). Nothing clears 1.5x with 3+ reels.
- Account 28d: reach 15,992, profile views 34. Follows data missing, so posting days cannot be tied to follows.
- Sequel rule: 146-giraffe-bread 292 views (over 2x median) after 48 h, so 166 is its sibling.
- Live: E-loop-01. Reels 147 and up have no 48 h rows in stats.json yet, so no loop vs plain verdict.
- Built: 166 ninja letter (exploit/sequel, female, loop), 167 soda billboard (explore: new family comeback-demand, male, loop), 168 endless receipt (wild: new receipt format, female, labelled made-up).
STOP: impossible-number hooks, the missed-signal and loyal-regular families, and ultra-short (3+ reels each, median views under the account median).
START: receipt format (168) and the comeback-demand family (167).
SCALE: nothing yet (no tag with 3+ reels clears 1.5x).

## Daily review 2026-12-11, night batch (stats 07:22 UTC, GROWTH section 7)
- Top 3 share_rate: unnamed old post 6.96% (158 views); coffin ship (1,292) 0.17%; Pentagon pizza (1,710) 0.07%. Every named autoposted reel is 0%.
- Top 3 retention (50+ views): 08b-razor 1.389 (122), 125-card-strangers 0.874 (164), 59-heater-sign 0.522 (170).
- Bottom 3 by retention (50+ views, past 48 h): 76-big-mac-regular 0.119, 54-toy-monster-chase 0.129, 48-toy-funeral-client 0.144.
- Breakout: 149-watered-whiskey 1,319 views (about 10x the 123 median), retention 0.439, shares 0, saves 0.09%. Sequel rule fires on views; 169 is its sibling (a company attacks its own product).
- Tags (reels, median views / retention). hook_type: direct-warning 149/0.321 (1), absurd-action 137/0.319 (11), accusation 125/0.283 (2), secret-reveal 114/0.328 (3), impossible-number 112/0.282 (18, loser). family: answer-the-message 292/0.319 (1), reach-out-first 134/0.294 (4), silent-churn 124/0.274 (8), loyal-regular 114/0.282 (4, under median, but holds the breakout), missed-signal 108/0.285 (5, under median). voice: female 137/0.319 (10), male 117/0.283 (24). format: story 125/0.31 (26), ultra-short 114/0.258 (5, under median). Nothing clears 1.5x with 3+ reels.
- Account 28d: reach 16,384, profile views 36. Follows data missing, so posting days cannot be tied to follows.
- Live: E-loop-01. Reels 152 and up have no 48 h rows in stats.json yet, so no verdict. 170 joins it.
- Built: 169 Domino's "cardboard" ads (exploit/sibling of 149, male), 170 Japan's medicine-box salesmen (explore: new family visit-rhythm, female, loop), 171 nature-documentary parody about a regular (wild: new nature-doc format, labelled made-up).
STOP: impossible-number hooks and the missed-signal family (3+ reels, median views under the account median).
START: nature-doc format (171) and the visit-rhythm family (170).
SCALE: no tag clears 1.5x; follow the one breakout instead (a company does something absurd to its own product), starting with 169.

## Daily review 2026-12-11, evening batch (stats 17:26 UTC, 182 reels, GROWTH section 7)
- Top 3 share_rate: unnamed old post 6.96% (158 views); coffin ship (1,292) 0.17%; Pentagon pizza (1,710) 0.07%. Every named autoposted reel is 0%.
- Top 3 retention: 08b-razor 1.389 (122), 125-card-strangers 0.874 (164), 106-mona-lisa-theft 0.812 (21 views, thin).
- Bottom 3 (50+ views): 76-big-mac-regular 0.119 (112), 54-toy-monster-chase 0.129 (132), 48-toy-funeral-client 0.144 (127).
- Breakout still 149-watered-whiskey 1,319 views; next best 146-giraffe-bread 292. Sequel family (company attacks its own product) already has 169 and 172; 175 Ratner is the next sibling.
- Tags (reels, median views / retention). hook_type: absurd-action 13 / 135 / 0.319 (best), impossible-number 19 / 114 / 0.285 (loser), secret-reveal 4 / 114 / 0.196 (below median views with 4 reels: stop). family: silent-churn 9 / 126 / 0.279, win-back 3 / 124 / 0.196, missed-signal 7 / 127 / 0.285. voice: female 11 / 137 / 0.319, male 28 / 118 / 0.285. format: story 29 / 134 / 0.319, ultra-short 6 / 114 / 0.258, pov 2 / 124 / 0.171. Nothing clears 1.5x with 3+ reels.
- Account 28d: reach 16,546, profile views 35. Follows data missing, so posting days cannot be tied to follows.
- Live: E-loop-01 (loop-built vs plain story). Reels 152+ still have no 48 h rows, so no verdict. 175, 176, 177 join it.
- Built: 175 Ratner 1991 (exploit, female, silent-churn, 2 quoted 'crap'), 176 Harrah's best customers (explore: new family best-customers, male; tagged absurd-action, not secret-reveal, because of the stop rule), 177 Princess Auto nine months (wild: new countdown format, male; Canada Post vendor figures labelled on screen).
STOP: impossible-number hooks and secret-reveal hooks (3+ reels, median views under the account median).
START: best-customers family (176) and the countdown format with a real sourced number (177).
SCALE: nothing clears 1.5x; keep following 149 (a company attacks its own product) with 175.

## Daily review 2026-12-12, night batch (stats 00:12 UTC, 180 reels, GROWTH section 7)
- Top 3 share_rate: unnamed old post 6.96% (158 views); coffin ship (1,292) 0.17%; Pentagon pizza (1,710) 0.07%. Every named autoposted reel is 0%.
- Top 3 retention: 08b-razor 1.389 (122), 125-card-strangers 0.874 (164), 106-mona-lisa-theft 0.812 (21 views, thin).
- Bottom 3 (50+ views): 76-big-mac-regular 0.119, 54-toy-monster-chase 0.129, 48-toy-funeral-client 0.144.
- Tags (reels, median views / retention): hook_type absurd-action 14 / 128 / 0.315, impossible-number 19 / 114 / 0.285, secret-reveal 5 / 114 / 0.213 (both under the 124 median). family: silent-churn 9 / 126 / 0.279, missed-signal 7 / 127 / 0.285, win-back 4 / 114 / 0.196, loyal-regular 4 / 114 / 0.282. voice: female 11 / 137 / 0.319, male 30 / 118 / 0.283. format: story 30 / 128 / 0.31, pov 3 / 124 / 0.213. Nothing clears 1.5x.
- Account 28d: reach 16,964, profile views 36. Follows data missing, so posting days cannot be tied to follows.
- E-loop-01 CLOSED: 6 loop-built reels (152, 153, 154, 155, 157, 158) median 128 views / 0.213 retention vs 30 untagged-experiment reels 118 / 0.31; shares 0 on both. No sign the loop structure lifts retention here (not a same-story test). Keep the story order from GROWTH section 8, leave the on-screen step bar off.
- E-len-02 LIVE: 179 (24.5 s) vs 180 (56 s), same hook, story and male voice; 179 posts first, 180 not before 12-13. Judge 48 h after 180 on share_rate and retention. (E-len-01 ended with no verdict.)
STOP: impossible-number and secret-reveal hooks; the win-back family label (4 reels, under median views and retention); the on-screen step bar.
START: courtroom format (181) and the own-the-flaw family (179/180).
SCALE: nothing clears 1.5x; keep following 149 (a company goes against its own product).

## Daily review 2026-12-12, afternoon batch (stats 19:22 UTC, 180 reels, GROWTH section 7)
- Top 3 share_rate: unnamed old post 6.96% (158 views); coffin ship (1,292) 0.17%; Pentagon pizza (1,710) 0.07%. Every named autoposted reel is 0%.
- Top 3 retention: 08b-razor 1.389 (122), 125-card-strangers 0.874 (164), 59-heater-sign 0.522 (170).
- Bottom 3 (50+ views): 76-big-mac-regular 0.119, 54-toy-monster-chase 0.129, 48-toy-funeral-client 0.144.
- Tags (reels, median views / retention): hook_type absurd-action 18 / 126 / 0.31, impossible-number 19 / 114 / 0.285, secret-reveal 5 / 114 / 0.213, accusation 4 / 109 / 0.239. family: reach-out-first 5 / 134 / 0.299, loyalty-thank-you 3 / 128 / 0.328, silent-churn 11 / 124 / 0.274, reason-to-come-back 3 / 114 / 0.353, missed-signal 8 / 111 / 0.285. voice: female 15 / 131 / 0.299, male 32 / 118 / 0.282. format: story 34 / 126 / 0.294, ultra-short 6 / 114 / 0.258, pov 4 / 114 / 0.213. Nothing clears 1.5x.
- Account 28d: reach 16,842, profile views 35. Follows data missing, so posting days cannot be tied to follows.
- Live: E-len-02 (179 vs 180; 180 not before 12-13, judge 48 h after it posts).
- Built: 187 free beef (exploit: reason-to-come-back, male), 188 mail-carrier visit (explore: new family noticed-absence, female), 189 taco guy play-by-play (wild: new commentary format, two male voices, labelled made-up).
STOP: impossible-number, secret-reveal and accusation hooks (3+ reels, median views under the account median).
START: commentary format (189) and the noticed-absence family (188).
SCALE: nothing clears 1.5x.

## Daily review 2026-12-13, night batch (stats 07:23 UTC, 180 reels, GROWTH section 7)
- Top 3 share_rate: unnamed old post 6.96% (158 views); coffin ship (1,292) 0.17%; Pentagon pizza (1,710) 0.07%. Every named autoposted reel is 0%.
- Top 3 retention: 08b-razor 1.389 (122), 125-card-strangers 0.874 (164), 106-mona-lisa-theft 0.812 (21 views, thin).
- Bottom 3 (50+ views): 76-big-mac-regular 0.119, 54-toy-monster-chase 0.129, 48-toy-funeral-client 0.144.
- Tags (reels, median views / retention): hook_type absurd-action 21 / 125 / 0.299, secret-reveal 6 / 114 / 0.213, impossible-number 19 / 114 / 0.285, accusation 4 / 109 / 0.239. family: remember-details 3 / 137 / 0.312, reach-out-first 5 / 134 / 0.299, loyalty-thank-you 3 / 128 / 0.328, silent-churn 11 / 124 / 0.278, win-back 5 / 118 / 0.213, loyal-regular 4 / 114 / 0.282, reason-to-come-back 3 / 114 / 0.353, missed-signal 8 / 111 / 0.285. voice: female 18 / 125 / 0.294, male 33 / 118 / 0.283. format: story 37 / 126 / 0.295, pov 4 / 114 / 0.213, ultra-short 6 / 114 / 0.258. Nothing clears 1.5x.
- Account 28d: reach 17,262, profile views 37. Follows data missing, so posting days cannot be tied to follows.
- Live: E-len-02 (179 24.5 s vs 180 56 s). 180 has not posted yet; judge 48 h after it does.
- Built: 190 flavor graveyard (exploit: absurd-action, silent-churn, male), 191 Japan's Christmas bucket (explore: new family holiday-ritual, female), 192 ghosting forecast (wild: new forecast format, male, labelled made-up).
STOP: impossible-number, secret-reveal and accusation hooks (3+ reels, median views under the account median).
START: forecast format (192) and the holiday-ritual family (191).
SCALE: nothing clears 1.5x.

## Daily review 2026-12-13, afternoon batch (stats 19:24 UTC, 179 reels, GROWTH section 7)
- Top 3 share_rate: coffin ship (unnamed file, 1,294 views) 0.17% is the only non-zero in the current leaders list; every named reel is 0%.
- Top 3 retention (50+ views): 08b-razor 1.389 (122), 125-card-strangers 0.874 (164), 59-heater-sign 0.522 (170).
- Bottom 3 (50+ views): 76-big-mac-regular 0.119, 54-toy-monster-chase 0.129, 48-toy-funeral-client 0.144.
- Tags (reels, median views / retention): hook_type absurd-action 26 / 125 / 0.298, impossible-number 19 / 114 / 0.285, secret-reveal 6 / 114 / 0.213, accusation 4 / 109 / 0.239. family: remember-details 3 / 137 / 0.312, reach-out-first 6 / 131 / 0.294, loyalty-thank-you 3 / 128 / 0.328, silent-churn 12 / 121 / 0.264, win-back 5 / 118 / 0.213, reason-to-come-back 3 / 114 / 0.353, missed-signal 8 / 111 / 0.285. voice: female 20 / 125 / 0.298, male 37 / 120 / 0.282. format: story 42 / 126 / 0.295, pov 4 / 114 / 0.213, ultra-short 6 / 114 / 0.258. Account median 123 views, 0.286 retention. Nothing clears 1.5x.
- Account 28d: reach 16,673, profile views 35. Follows data missing, so posting days cannot be tied to follows.
- Live: E-len-02 (179 24.5 s vs 180 56 s). Neither has a row in stats.json yet; judge 48 h after 180 posted.
- Built: 196 Marmite neglect ad (exploit: company stunt like 149, female), 197 Chicago library fines (explore: before-after hook and new family guilt-free-return, male), 198 two-sides soup split screen (wild: new split-screen format, made-up, labelled).
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats (3+ reels, median views under the account median).
START: split-screen format (198) and the before-after hook (197).
SCALE: nothing clears 1.5x.

## Daily review 2026-12-14, night batch (stats 07:23 UTC, 180 reels, GROWTH section 7)
- Top 3 share_rate: coffin ship (unnamed file, about 1,290 views) 0.17% is the only non-zero in the leaders list; every named reel is 0%.
- Top 3 retention (50+ views): 08b-razor 1.389 (122), 125-card-strangers 0.874 (164), 59-heater-sign 0.522 (170).
- Bottom 3 (50+ views): 76-big-mac-regular 0.119, 54-toy-monster-chase 0.129, 48-toy-funeral-client 0.144.
- Tags (reels, median views / retention): hook_type absurd-action 28 / 126 / 0.298, impossible-number 19 / 114 / 0.285, secret-reveal 6 / 114 / 0.213, accusation 4 / 109 / 0.239. family: remember-details 3 / 137 / 0.312, reach-out-first 6 / 131 / 0.294, loyalty-thank-you 3 / 128 / 0.328, silent-churn 13 / 124 / 0.264, win-back 7 / 124 / 0.266, missed-signal 8 / 111 / 0.285. voice: female 21 / 128 / 0.298, male 40 / 121 / 0.282. format: story 45 / 128 / 0.295, pov 4 / 114 / 0.213, ultra-short 6 / 114 / 0.258. Account median 124 views, 0.286 retention. Nothing clears 1.5x.
- Account 28d: reach 17,680, profile views 36. Follows data missing, so posting days cannot be tied to follows.
- Live: E-len-02 (179 posted 12-12, 180 posted 12-13 15:23 UTC). Neither has a row in stats.json yet; verdict due from 12-15 afternoon.
- Built: 199 free coffee for a nice tie (exploit: absurd-action, loyalty-thank-you, female), 200 soda deleted its name (explore: new family say-their-name, male), 201 safety briefing (wild: new safety-briefing format, made-up, female).
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats.
START: say-their-name family (200) and the safety-briefing format (201).
SCALE: nothing clears 1.5x.

## Daily review 2026-12-14, afternoon batch (stats 19:23 UTC, 181 reels, GROWTH section 7)
- Top 3 share_rate: coffin ship (unnamed file) 0.17% is the only non-zero in the leaders list; every named reel is 0%. Top save_rate: 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 74-kfc 0.95% (117).
- Top 3 retention (50+ views): 08b-razor 1.389 (122), 125-card-strangers 0.874 (164), 59-heater-sign 0.522 (170).
- Bottom 3 (50+ views): 76-big-mac-regular 0.119, 54-toy-monster-chase 0.129, 48-toy-funeral-client 0.144.
- Tags (reels, median views / retention): hook_type absurd-action 32 / 126 / 0.298, impossible-number 19 / 114 / 0.285, secret-reveal 6 / 114 / 0.213, accusation 5 / 109 / 0.239. family: own-the-flaw 1 / 340 / 0.457, remember-details 3 / 137 / 0.312, reach-out-first 7 / 131 / 0.294, loyalty-thank-you 3 / 128 / 0.328, silent-churn 14 / 121 / 0.258, missed-signal 8 / 111 / 0.285. voice: female 24 / 128 / 0.294, male 41 / 124 / 0.283. format: story 49 / 128 / 0.295, pov 4 / 114 / 0.213, ultra-short 6 / 114 / 0.258. Account median 124 views, 0.285 retention. Nothing clears 1.5x with 3+ reels.
- Account 28d: reach 18,449, profile views 35. Follows data missing, so posting days cannot be tied to follows.
- Sequel rule: 179-rude-beer 340 views (over 2x median), so 205 is a company-against-itself sibling.
- Live: E-len-02 (179 24.5 s: 340 views, 0.457 retention; 180 56 s posted 12-13 15:23 UTC, no 48 h row yet). Verdict due 12-15 afternoon.
- Built: 204 one Christmas card since 1961 (explore: new family small-habit, male), 205 coffee chain locks out its customers (exploit: absurd-action, own-the-flaw, female), 206 museum audio tour (wild: new museum-tour format, made-up, female).
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; new silent-churn and missed-signal reels (3+ reels, under the account median).
START: small-habit family (204) and the museum-tour format (206).
SCALE: nothing clears 1.5x; keep following the company-against-itself breakouts (149, 179) with 205.

## Daily review 2026-12-15, night batch (stats 07:23 UTC, 180 reels, GROWTH section 7)
- Top 3 share_rate: coffin ship (unnamed file) 0.17% is the only non-zero in the leaders list; every named reel is 0%. Top save_rate: 108-twinkie-rush 4.2% (23 views, too small), 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120).
- Top 3 retention (50+ views): 08b-razor 1.389 (122), 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178); 179-rude-beer 0.456 on 341 views is the best fresh breakout.
- Bottom 3 (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 54-toy-monster-chase 0.129 (132).
- Tags (stats.json by_tag): absurd-action 37 reels / 128 median views / 0.298 retention is the largest group; impossible-number 19 / 114 / 0.285; secret-reveal 6 / 114 / 0.213; accusation 5 / 109 / 0.239; countdown 2 / 137 / 0.28. Family: remember-details 3 / 137 / 0.312; reach-out-first 7 / 131 / 0.294; silent-churn 15 / 124 / 0.264; win-back 7 / 124 / 0.266. Account median 124 views, 0.286 retention. Nothing clears 1.5x with 3+ reels.
- Account 28d: reach 18,754, profile views 37. Follows data missing, so posting days cannot be tied to follows.
- Live: E-len-02 (179 24.5 s: 341 views, 0.456 retention; 180 56 s has no stats row yet). No verdict until 180 has a 48 h row.
- Built: 209 lighthouse lamp, 210 burned pies, 211 day-21 countdown (all MADE UP fiction; real stories could not get a second source this run because page fetches were refused).
STOP: new silent-churn and missed-signal reels; impossible-number, secret-reveal and accusation hooks.
START: timing family and countdown format (211).
SCALE: own-the-flaw (179, 210 as sibling); nothing else clears 1.5x.

## Daily review 2026-12-15, afternoon batch (stats 19:24 UTC, 183 reels, GROWTH section 7)
- Top 3 share_rate: coffin ship (unnamed file) 0.17% is the only non-zero in the leaders list; every named reel is 0%. Top save_rate: 108-twinkie-rush 4.2% (23 views, too small), 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120).
- Top 3 retention (50+ views): 08b-razor 1.389 (122), 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178).
- Bottom 3 (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 54-toy-monster-chase 0.129 (132).
- Tags (reels, median views / retention): hook_type absurd-action 43 / 130 / 0.298, impossible-number 19 / 114 / 0.285, secret-reveal 6 / 114 / 0.213, accusation 5 / 109 / 0.239. family: own-the-flaw 4 / 156 / 0.28, answer-the-message 5 / 142 / 0.319, silent-churn 16 / 124 / 0.264, missed-signal 8 / 111 / 0.285. voice: female 29 / 130 / 0.294, male 48 / 125 / 0.283. format: story 59 / 130 / 0.295, pov 4 / 114 / 0.213, ultra-short 6 / 114 / 0.258. Account median 125 views, 0.285 retention. No tag with 3+ reels clears 1.5x.
- Account 28d: reach 18,817, profile views 36. Follows data missing, so posting days cannot be tied to follows.
- E-len-02 CLOSED, no rule: 179 (24.5 s) 341 views, retention 0.456, avg watch 11.2 s; 180 (56 s) 1,264 views, retention 0.399, avg watch 22.3 s; shares 0 on both. Short wins retention by a little, long got 3.7x the views and 2x the watch time. One pair, different days and hours. Keep 30-40 s; do not cut to 25 s on this evidence.
- E-voice-02 LIVE: 214 (female) vs 215 (male), same story and script, loudness matched by gain. 214 not before 12-16, 215 not before 12-17, both first in order so they should take the first slot of each day. Check log.json hours before judging; verdict 48 h after 215 posts.
- Built: 214 and 215 peas in the airline dessert (exploit: answer-the-message), 216 Amazon erased 1984 (explore: new family say-sorry-first). No wild-format reel this run: the voice pair used two of the three places.
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; new silent-churn and missed-signal reels.
START: E-voice-02; say-sorry-first family (216).
SCALE: nothing clears 1.5x; keep following the own-the-flaw breakouts (149 1,320 views, 180 1,264).

## Daily review 2026-12-16, night batch (stats 07:24 UTC, 182 reels, GROWTH section 7)
- Top 3 share_rate: 198-soup-split 0.12% (935 views) is the first named reel with a share in the leaders; coffin ship (unnamed file) 0.17%; every other named reel is 0%.
- Top 3 retention (50+ views): 08b-razor 1.389 (122), 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178).
- Bottom 3 (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 54-toy-monster-chase 0.129 (132).
- Tags: split-screen 1 reel 935 views (7x the 125 median), mutual-silence the same single reel; story 61 reels 130 median; female 30 / 130 / 0.294 vs male 50 / 125 / 0.285; pov and ultra-short still under median. Nothing with 3+ reels clears 1.5x. Account median 125 views, 0.286 retention.
- Account 28d: reach 19,385, profile views 36. Follows data missing, so posting days cannot be tied to follows.
- Sequel rule FIRES: 198-soup-split (7x median, share_rate 0.12%), so 219 is Part 2 (same split screen).
- Live: E-voice-02 (214 female, 215 male), no 48 h rows yet.
- Built: 219 soup mustache (exploit: sequel), 220 SunChips loud bag (exploit: answer-the-message, real), 221 dry cleaner (explore+wild: new family polite-lie, reply-to-comment format, made-up). Correction for later runs: one reply-comment reel already has a stats row, so the format is not brand new.
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; new silent-churn and missed-signal reels.
START: split-screen again (219); polite-lie family (221).
SCALE: split-screen two-sides stories (one reel so far: confirm with 219 before making it a habit).

## Daily review 2026-12-16, afternoon batch (stats 19:19 UTC, 183 reels, GROWTH section 7)
- Top 3 share_rate: 198-soup-split 0.12% (935 views); every other named reel is 0%. Top save_rate: 108-twinkie-rush 4.2% (23 views, too small), 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120).
- Top 3 retention (50+ views): 08b-razor 1.389 (122), 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178).
- Bottom 3 (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 202-crown-pilot 0.121 (88).
- Tags (reels, median views / retention): hook_type absurd-action 50 / 128 / 0.291, impossible-number 19 / 114 / 0.285, secret-reveal 6 / 114 / 0.213, accusation 5 / 109 / 0.239. family: own-the-flaw 4 / 156 / 0.28, answer-the-message 5 / 142 / 0.319, silent-churn 17 / 124 / 0.27. voice: female 34 / 128 / 0.28, male 52 / 124 / 0.283. format: story 66 / 128 / 0.288, pov 4 / 114 / 0.213, ultra-short 6 / 114 / 0.258. Account median 124 views, 0.287 retention. No tag with 3+ reels clears 1.5x.
- Account 28d: reach 19,034, profile views 37. Follows data missing, so posting days cannot be tied to follows.
- E-loop-01: 18 reels 125 median / 0.28 retention vs "none" 62 reels 122 / 0.282. No measurable difference; CLOSED, keep the loop as a writing habit.
- E-voice-02 LIVE: 214 (female) posted 2026-12-16 07:00 ET; 215 (male) not before 12-17. No 48 h rows yet.
- Built: 224 (answer-the-message), 225 (come-to-them), 226 (auction, made up).
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; new silent-churn and missed-signal reels.
START: come-to-them family (225); auction format (226).
SCALE: nothing clears 1.5x; keep answer-the-message and own-the-flaw as the exploit slots.

## Daily review 2026-12-17, night batch (stats 07:24 UTC, 180 reel rows, GROWTH section 7)
- Top 3 share_rate: 198-soup-split 0.12% (935 views); every other named reel is 0%. Top save_rate: 108-twinkie-rush 4.2% (23 views, too small), 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120).
- Top 3 retention (50+ views): 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178), 59-heater-sign 0.522 (170).
- Bottom 3 (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 202-crown-pilot 0.121 (88).
- Tags (reels, median views / retention): hook_type absurd-action 54 / 127 / 0.291, impossible-number 19 / 114 / 0.285, secret-reveal 6 / 114 / 0.213, accusation 5 / 109 / 0.239. family: own-the-flaw 5 / 156 / 0.369, answer-the-message 5 / 142 / 0.319, silent-churn 17 / 124 / 0.27. voice: female 37 / 128 / 0.28, male 53 / 124 / 0.285. format: story 69 / 128 / 0.294, pov 4 / 114 / 0.213, ultra-short 6 / 114 / 0.258. Account median 124 views, 0.282 retention. No tag with 3+ reels clears 1.5x.
- Account 28d: reach 19,526, profile views 37. Follows data missing, so posting days cannot be tied to follows.
- E-voice-02 LIVE: 214 (female) posted 2026-12-16 07:00 ET; 215 (male) is first in order for 12-17. No 48 h rows yet.
- Built: 227 Avis number two (exploit: own-the-flaw, male), 228 locked bookshop (exploit: answer-the-message, female), 229 cactus voicemail (explore+wild: easy-regular family, voicemail format, male, made up).
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; new silent-churn and missed-signal reels.
START: voicemail format and easy-regular family (229).
SCALE: nothing clears 1.5x; own-the-flaw (156 median, 0.369 retention) and answer-the-message stay the exploit slots.

## Daily review 2026-12-17, afternoon batch (stats 18:15 UTC, 183 reels, GROWTH section 7)
- Top 3 share_rate: 198-soup-split 0.12% (935 views); every other named reel is 0%. Top save_rate: 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 74-kfc 0.95% (117).
- Top 3 retention (50+ views): 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178), 59-heater-sign 0.522 (170).
- Bottom 3 (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 202-crown-pilot 0.121 (88).
- Tags (reels, median views / retention): hook_type absurd-action 57 / 127 / 0.291, impossible-number 19 / 114 / 0.285, secret-reveal 6 / 114 / 0.213, accusation 5 / 109 / 0.239. family: answer-the-message 5 / 142 / 0.319, silent-churn 17 / 124 / 0.27, own-the-flaw 6 / 124 / 0.28. voice: female 39 / 125 / 0.278, male 55 / 124 / 0.285. format: story 72 / 127 / 0.288, pov 4 / 114 / 0.213, ultra-short 6 / 114 / 0.258. Account median 124 views, 0.28 retention. No tag with 3+ reels clears 1.5x.
- Account 28d: reach 19,533, profile views 36. Follows data missing, so posting days cannot be tied to follows.
- E-voice-02 LIVE: 214 (female) posted 2026-12-16 07:00 ET, 215 (male) 2026-12-17 07:00 ET. Neither has a stats row yet; verdict due 12-19.
- Built: 231 Kit Kat note (exploit: answer-the-message, female), 232 pizza regular (explore: noticed-absence, male), 233 slow-cooked regular (wild: new recipe format, made up, female).
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; new silent-churn and missed-signal reels.
START: recipe format (233).
SCALE: nothing clears 1.5x; answer-the-message stays the exploit slot.

## Daily review 2026-12-18, night batch (stats 02:14 UTC, 183 reels, GROWTH section 7)
- Top 3 share_rate: 198-soup-split 0.12% (935 views); every other named reel is 0%. Top save_rate (50+ views): 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 74-kfc-no-chicken 0.95% (117).
- Top 3 retention (50+ views): 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178), 59-heater-sign 0.522 (170).
- Bottom 3 (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 202-crown-pilot 0.121 (88).
- Tags (reels, median views / retention): hook_type absurd-action 61 / 128 / 0.295, impossible-number 19 / 114 / 0.285, secret-reveal 6 / 114 / 0.213, accusation 5 / 109 / 0.239. family: own-the-flaw 8 / 148 / 0.354, answer-the-message 6 / 132 / 0.272, silent-churn 17 / 124 / 0.27, win-back 7 / 124 / 0.266. voice: female 41 / 128 / 0.278, male 57 / 125 / 0.285. format: story 76 / 128 / 0.294, pov 4 / 114 / 0.213, ultra-short 6 / 114 / 0.258. Account median 125 views, 0.286 retention. No tag with 3+ reels clears 1.5x (own-the-flaw retention 0.354 is 1.24x).
- Account 28d: reach 20,026, profile views 36. Follows data missing, so posting days cannot be tied to follows.
- E-voice-02 LIVE: 214 (female) 2026-12-16, 215 (male) 2026-12-17; still no stats rows for either, verdict due 12-19.
- Queue: only the two Christmas reels (140, 204; not_before 12-23/24) were approved ahead, so this run built 3 for the regular slots.
- Built: 234 Cracker Barrel Old Timer logo (explore: new family regulars-revolt, real, male), 235 Lego letter to Luka (exploit: answer-the-message, real, female), 236 the streak (wild: sports play-by-play commentary, made up, male).
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; new silent-churn and missed-signal reels.
START: regulars-revolt family (234); play-by-play format (236).
SCALE: nothing clears 1.5x; own-the-flaw (0.354 retention) and answer-the-message stay the exploit slots.

## Daily review 2026-12-18, afternoon batch (stats 19:27 UTC, 185 reels, GROWTH section 7)
- Top 3 share_rate: 198-soup-split 0.12% (935 views); every other named reel is 0% (222-carlsberg 201 views, 221-dry-cleaner 136). Top save_rate (50+ views): 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 74-kfc-no-chicken 0.95% (117).
- Top 3 retention (50+ views): 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178), 59-heater-sign 0.522 (170).
- Bottom 3 (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 202-crown-pilot 0.121 (88).
- Tags (reels, median views / retention): hook_type absurd-action 66 / 130 / 0.298, impossible-number 19 / 114 / 0.285, secret-reveal 6 / 114 / 0.213. family: own-the-flaw 9 / 153 / 0.369, answer-the-message 8 / 140 / 0.308, silent-churn 17 / 124 / 0.27, loyalty-math 3 / 126 / 0.213. voice: female 43 / 130 / 0.28, male 60 / 126 / 0.285. format: story 79 / 130 / 0.298. Account median 127 views, 0.283 retention. Nothing with 3+ reels clears 1.5x (own-the-flaw is closest: 1.2x views, 1.3x retention).
- Account 28d: reach 20,188, profile views 34. Follows data missing, so posting days cannot be tied to follows. IG research not run (no IG_TOKEN in this session).
- Live: E-voice-02 (214 female 140 views / 0.308 retention; 215 male has no stats row yet), verdict due 12-19. 234-236 have no stats rows yet.
- Queue was empty except date-locked 140 and 204 (235 and 236 posted today), so built 237, 238, 239. Holidays: Christmas covered (140, 204), nothing missing in the next 10 days; New Year builds from 12-21.
- Built: 237 passport-bill (explore: new family forgotten-followup, female, true: Microsoft passport.com $35, Christmas Eve 1999), 238 two-free-stamps (loyalty-math, male, true: Nunes and Dreze car wash card, weak family so watch it: 3 reels, 0.213 retention), 239 unclaimed-thursday (wild: airport-carousel format, female, made up).
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; more than one loyalty-math reel per batch (0.213 retention).
START: forgotten-followup family (237); airport-carousel format (239).
SCALE: nothing clears 1.5x; own-the-flaw and answer-the-message stay the exploit slots (none built this batch: the queue lacked fresh verified own-the-flaw stories, next run should build one).

## Daily review 2026-12-19, night batch (full entry in playbook.md)
### Daily review 2026-12-19, night batch (stats 07:24 UTC, 186 reels, GROWTH section 7)
- Top 3 share_rate: 198-soup-split 0.12% (935 views); every other reel with 50+ views is 0%. Top save_rate (50+ views): 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 74-kfc-no-chicken 0.95% (117).
- Top 3 retention (50+ views): 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178), 59-heater-sign 0.522 (170).
- Bottom 3 (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 202-crown-pilot 0.121 (88).
- Tags (3+ reels, median views / retention): hook_type absurd-action 70 / 128 / 0.291, impossible-number 19 / 114 / 0.285, secret-reveal 6 / 114 / 0.213, accusation 5 / 109 / 0.239. family: own-the-flaw 9 / 153 / 0.369, answer-the-message 10 / 132 / 0.272, reason-to-come-back 4 / 114 / 0.353, loyalty-math 3 / 126 / 0.213, loyalty-thank-you 5 / 117 / 0.198. voice: female 45 / 128 / 0.278, male 62 / 125 / 0.285. format: story 82 / 128 / 0.294, pov 4 / 114 / 0.213. Account median 126.5 views, 0.2825 retention. Nothing with 3+ reels clears 1.5x (own-the-flaw 1.2x views, 1.3x retention).
- Account 28d: reach 20,585, profile views 34. Follows data missing, so posting days cannot be tied to follows. IG research not run (no IG_TOKEN here).
- E-voice-02 LIVE: 214 (female) 140 views / 0.308 retention; 215 (male) still has no stats row, so no verdict yet (carried over).
- Queue held only date-locked 140 and 204, so built 240, 241, 242 (Christmas covered; New Year builds from 12-21).
- Built: 240 JetBlue Valentine's Day 2007 apology (exploit: own-the-flaw, female, true), 241 Wendy's nuggets for Carter 2017 (exploit: answer-the-message, male, true), 242 door camera eleven Saturdays (wild: new security-log format, made up, female).
- Facts, 240: HBS Working Knowledge 2008 (six hours to return to a gate, Feb 14 2007), NPR 2007-02-20 (more than 10 hours on runways is NPR only: not used; Bill of Rights vouchers, about $30M), NBC News (about $20M to $30M; four hours or more free ticket), CBS 2007-02-21 (video and newspaper apology, nearly a week). Low figures used: six hours, at least $20 million. Story bank add (never repeat): JetBlue Valentine's Day 2007.
- Facts, 241: NPR, Fortune, TechCrunch all 2017-05-09 (Wendy's reply 18 million; about 3.4 million retweets, Ellen selfie record; nuggets for a year; $100,000 to the Dave Thomas Foundation for Adoption; NPR says pledged, others donated). NPR says 3.47M, TechCrunch 3.42M: reel says 3.4 million. Story bank add (never repeat): Wendy's #NuggsForCarter.
- Process: models rebuilt from npm in a fresh container (kokoro-q8-shards, kokoro-js voices, @skillninja whisper small ct2 parts, faster-whisper); playwright linked from /opt/npm-tools.
STOP: impossible-number, secret-reveal and accusation hooks; pov format; loyalty-math and loyalty-thank-you (0.213 and 0.198 retention).
START: security-log format (242); almost-returned family (242).
SCALE: nothing clears 1.5x; own-the-flaw (0.369) and answer-the-message stay the exploit slots (both built this batch).
## Daily review 2026-12-19, evening batch (stats 19:25 UTC, 186 reels, GROWTH section 7)
- Top 3 share_rate (50+ views): 198-soup-split 0.12% (935 views); all other reels 0%. Top save_rate: 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 74-kfc-no-chicken 0.95% (117).
- Top 3 retention (50+ views): 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178), 59-heater-sign 0.522 (170).
- Bottom 3 (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 202-crown-pilot 0.121 (88).
- Tags (3+ reels, median views / retention): hook_type absurd-action 74 / 127 / 0.285, impossible-number 19 / 114 / 0.285, secret-reveal 6 / 114 / 0.213, accusation 5 / 109 / 0.239. family: own-the-flaw 10 / 148 / 0.354 (best), reason-to-come-back 4 / 114 / 0.353, loyalty-math 3 / 126 / 0.213, loyalty-thank-you 5 / 117 / 0.198. voice: female 46 / 125 / 0.276, male 65 / 124 / 0.285. format: story 85 / 128 / 0.294, countdown 3 / 137 / 0.32, pov 4 / 114 / 0.213. Account median about 127 views, 0.283 retention. Nothing with 3+ reels clears 1.5x.
- Account 28d: reach 20,691, profile views 35. Follows data missing, so posting days cannot be tied to follows. IG research not run (no IG_TOKEN in this session).
- Live: E-voice-02 (214 female 140 views / 0.308; 215 male 122 / 0.309): no winner, margin 0.001 retention, voice is not a lever; closed. No new one-variable experiment started (queue reels tagged none).
- Queue held date-locked 140 and 204 plus 244 (built by another run, posted since), so built 245, 246, 247. Holidays: Christmas covered, nothing missing in the next 10 days; New Year builds from 12-21.
- Built: 245 two men one chair (exploit: own-the-flaw, female, made up), 246 fourteen months (explore: guilt-free-return, male, made up), 247 State v. the Quiet Shop (wild: courtroom format, male am_adam, made up). All stamped MADE UP; no real brands. Story bank add (never repeat): double-booked chair apology, fourteen-month return, courtroom trial (all made up).
- Research note: Duolingo streak restore (June 2026) had only one source for its figures, so it was dropped; A&W Third Pounder is disputed (Snopes), not used.
- Process: models rebuilt from npm again (kokoro-q8-shards sha fbae9257, kokoro-js voices, @skillninja whisper small parts sha ca732cb1); node_modules symlink target recreated from /opt/npm-tools. QA flags fixed before approval: line over 20 words, "not X, it's Y" reversal, hook "stood" misheard (reworded to "went on trial").
STOP: impossible-number, secret-reveal and accusation hooks; pov format; loyalty-math and loyalty-thank-you.
START: courtroom format (247); guilt-free-return family at scale (246).
SCALE: own-the-flaw (0.354) stays the exploit slot (245); nothing clears 1.5x.


## Daily review 2026-12-20, night batch (full entry also in playbook.md) (stats 02:14 UTC, 186 reels, GROWTH section 7)
- Top 3 share_rate (50+ views): 198-soup-split 0.12% (935 views); every other reel 0%. Top save_rate: 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 74-kfc-no-chicken 0.95% (117).
- Top 3 retention (50+ views): 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178), 59-heater-sign 0.522 (170).
- Bottom 3 (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 202-crown-pilot 0.121 (88).
- Tags (3+ reels, median views / retention): hook_type absurd-action 78 / 128 / 0.291, impossible-number 19 / 114 / 0.285, secret-reveal 6 / 114 / 0.213, accusation 5 / 109 / 0.239. family: own-the-flaw 11 / 148 / 0.369, answer-the-message 13 / 130 / 0.308, reason-to-come-back 4 / 114 / 0.353, loyalty-math 3 / 126 / 0.213, loyalty-thank-you 5 / 117 / 0.198. voice: female 49 / 129 / 0.28, male 66 / 124 / 0.283. format: story 88 / 128 / 0.294, pov 4 / 114 / 0.213, ultra-short 6 / 114 / 0.258. length: under30 0.321 retention vs 45-60 0.247 (22 reels each). Account median 127 views, 0.286 retention. Nothing with 3+ reels clears 1.5x.
- Account 28d: reach 21,194, profile views 36. Follows data missing, so posting days cannot be tied to follows. IG research not run (no IG_TOKEN here).
- Experiments: E-voice-02 closed 12-19 (no winner). NEW E-len-01 live: michelintire is the ~27 s cut (tag E-len-01); the 55 s cut of the same story is due next run, post both in the same hour band >= 12 h apart.
- Queue held only date-locked 140 and 204 (245-247 posted), so built michelintire, skodahonest, gpsrecalc. Holidays: Christmas covered; New Year is 11 days out, builds from 12-21.
- Facts, michelintire: Wikipedia Guide Michelin and Belles and Gals (1900; about 35,000 copies free; goal more driving and tire wear; copies used to prop up a workbench; 7 francs). Sources disagree on the year charging began (1920 vs 1922) and on the exact quote: reel says only "charged seven francs". The fewer-than-3,000-cars figure is Wikipedia only: not used. Story bank add (never repeat): Michelin guide 1900.
- Facts, skodahonest: Campaign Adwatch (motor show and vandal-badge ads, tagline "It's a Skoda. Honest.") and Wikipedia (early 2000 Fabia launch, Fallon). 60% to 42% marque rejection is the IPA case study only, so voiced as "the industry's own case study". Campaign-only figures (49% recall, 4m pounds, 30% sales) not used. Story bank add (never repeat): Skoda "It's a Skoda. Honest." 2000.
- Built: michelintire (exploit: reason-to-come-back, female af_sarah, true, E-len-01 short), skodahonest (exploit: own-the-flaw, male am_michael, true), gpsrecalc (wild: GPS navigation format, female af_heart, made up). Story bank add (never repeat): GPS recalculating regular (made up).
- Process: models rebuilt from npm again (kokoro-q8-shards sha fbae9257, whisper small parts sha ca732cb1); voices.bin made from kokoro-js voice files as an npz; playwright linked from /opt/npm-tools.
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; loyalty-math and loyalty-thank-you.
START: GPS navigation format (gpsrecalc); the E-len-01 length test (short cut now, 55 s cut next run).
SCALE: own-the-flaw (0.369 retention, 1.3x) and reason-to-come-back (0.353) stay the exploit slots; nothing clears 1.5x.

## Daily review 2026-12-20, afternoon batch (full entry also in playbook.md) (stats 18:16 UTC, 183 reels, GROWTH section 7)
- Top 3 share_rate (50+ views): 235-luka-ninja 0.81% (137 views, one share: a hit by the rule, noise by sample size), 198-soup-split 0.12% (935), 236-the-streak 0% (146). Top save_rate: 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 74-kfc-no-chicken 0.95% (117).
- Top 3 retention (50+ views): 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178), 59-heater-sign 0.522 (170).
- Bottom 3 (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 202-crown-pilot 0.121 (88).
- Tags (3+ reels, median views / retention): hook_type absurd-action 80 / 128 / 0.285, impossible-number 19 / 114 / 0.285, secret-reveal 6 / 114 / 0.213, accusation 5 / 109 / 0.239, countdown 4 / 137 / 0.265. family: own-the-flaw 11 / 148 / 0.369 (best), reason-to-come-back 4 / 114 / 0.353, answer-the-message 14 / 130 / 0.281, loyalty-math 3 / 126 / 0.213, loyalty-thank-you 5 / 117 / 0.198. voice: female 50 / 129 / 0.281, male 68 / 124 / 0.282. length: under30 0.321 vs 45-60 0.252. Account median 127 views, 0.283 retention. Nothing with 3+ reels clears 1.5x.
- Account 28d: reach 20,918, profile views 36. Follows data missing, so posting days cannot be tied to follows. IG research not run (no IG_TOKEN here).
- Experiments: E-len-01 still half-built (248 michelin ~27 s posted; the 55 s cut was NOT built: the only extra Michelin facts (1926 stars, 1931 hierarchy, 1922 price) come from Wikipedia alone and the Michelin page was blocked, so two sources were not available; retry next run with another source). E-voice-02 closed 12-19.
- Sequel rule: 235-luka-ninja (0.81% share) due a sibling. Candidates checked: San Mateo wastewater plant and a child's lost LEGO piece (NBC10 only, one source), Joshie giraffe (already covered by 157-hotel-giraffe), Costco CEO teddy bear (Costco used). None passed two sources, so no sibling this run; sibling still owed.
- Queue held only date-locked 140 and 204, so built 252 and 253 (two, not three: research time went to two source checks that failed). Holidays: Christmas covered (140, 204); New Year is 11 days out, builds from 12-21.
- Built: 252 car-wash-texts (explore: win-back, male am_michael, true, hook_type number-shock), 253 nature-doc-regular (wild: nature-documentary format, male am_adam, made up, hook_type countdown).
- Facts, 252: Concierge Car Wash (Australia/NZ brand per the IPA abstract) via LBB and B&T (Oct 2024, identical wording: returning customers +62%, lost customers won back +21.9% against a target beaten by 437%, ROI 1,988% = $19.88 per $1) and the IPA abstract (thin database, minimal budget, no price cuts, quirky texts tailored to segments, over 5x revenue target). LBB and B&T are the same press text, so voiced as "the case study" with low figures only: nearly twenty dollars per dollar, sixty-two percent, "win-back goal beaten more than four times over". Texts' wording is not public, so none is quoted. Story bank add (never repeat): Concierge Car Wash IPA 2024, nature documentary regular (made up).
- Process: models rebuilt from npm again (kokoro-q8-shards sha fbae9257, whisper small parts sha ca732cb1, voices.bin from kokoro-js voices as npz, whisper dir at /home/claude/work/ref/whisper-small-ct2 via ASR_CT2_DIR); node_modules symlink target recreated. QA flags fixed: hook over 4.5 s, "won back" misheard, "price" misheard, staccato, two sentences starting "By".
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; loyalty-math and loyalty-thank-you.
START: nature-documentary format (253); real-number win-back stories (252).
SCALE: own-the-flaw (0.369) and reason-to-come-back (0.353) stay the exploit slots; none built this run (no fresh verified own-the-flaw story passed two sources), build one next run plus the Luka sibling and the 55 s Michelin cut.

## Daily review 2026-12-21, morning batch (stats 07:23 UTC, 183 reels, GROWTH section 7)
- Top 3 share_rate (50+ views): 235-luka-ninja 0.81% (137 views, one share: a hit by the rule, noise by sample size), 198-soup-split 0.12% (935), 239-unclaimed-thursday 0%. Top save_rate: 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 74-kfc-no-chicken 0.95% (117).
- Top 3 retention (50+ views): 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178), 59-heater-sign 0.522 (170).
- Bottom 3 retention (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 202-crown-pilot 0.121 (88). Bottom share/save: 63-erfurt-floor, 64-whale-dynamite, 54-toy-monster-chase (all 0).
- Tags (3+ reels, median views / retention): absurd-action 82 / 128 / 0.285, impossible-number 19 / 114 / 0.285, secret-reveal 6 / 0.213, accusation 5 / 0.239, countdown 4 / 137 / 0.265. family: own-the-flaw 11 / 148 / 0.369 (best), reason-to-come-back 4 / 114 / 0.353, answer-the-message 14 / 0.281, loyalty-thank-you 5 / 0.198, loyalty-math 4 / 0.213. voice female 52 / 129 / 0.281 vs male 69 / 124 / 0.282 (no gap). length under30 0.321 vs 45-60 0.258. Account median 130 views, 0.288 retention. Nothing with 3+ reels clears 1.5x.
- Account 28d: reach 21,286, profile views 36. Follows data missing, so posting days cannot be tied to follows. IG research not run (no IG_TOKEN here).
- Experiments: E-hook-01 started (255-new-year-band crazy hook posts 12-30, 257-new-year-band-fact factual hook posts 12-31, same story, same voice). E-len-01 still owed its 55 s Michelin cut (no second source yet). Sequel owed: 235-luka-ninja.
- Queue held only date-locked 140 and 204 (254 posted). New Year was 10 days out, so built 255, 257, 256. WARNING: nothing in the queue is postable before 12-23 (140 not_before 12-23, 204 12-24, 255 12-30, 257 12-31, 256 01-01); build non-holiday reels next run.
- Built: 255 new-year-band (exploit: ritual, male am_adam, true, absurd-action), 257 new-year-band-fact (same story, factual hook, E-hook-01), 256 quitters-day (explore: new family predictable-drift, female af_heart, true, countdown).
- Facts, 255/257: Canadian Encyclopedia (Lombardo played Auld Lang Syne every New Year's Eve 1929 to 1976), National Geographic (same, 'until 1976'; Life, 1965: a deep uneasiness would run through the American populace), Wikipedia (first NYE radio broadcast 1929; its TV specials ran 2 more years after his 1977 death, so reel says only 1929 to 1976). 48 = 1929 through 1976. Audience figures and TV start year not used (single source). Story bank add (never repeat): Guy Lombardo Auld Lang Syne 1929-1976.
- Facts, 256: Strava Quitter's Day = second Tuesday of January (TechRadar Jan 2025 and endurance.biz Dec 2026 agree; 2027 date Tuesday Jan 12 per endurance.biz; second Tuesday check: Jan 5 and Jan 12 are Tuesdays in 2027). Advice 'join a club or train with friends' (GearJunkie 2019, TechRadar). Percent figures (15/11/21/45%) single source, not used. Bar chart on screen labelled ILLUSTRATION. Story bank add (never repeat): Strava Quitter's Day.
- Process: models rebuilt from npm again (kokoro-q8-shards sha fbae9257, whisper small parts sha ca732cb1, voices.bin as npz); node_modules symlink recreated to /opt/npm-tools. QA flags fixed: 'not X, it's Y', two sentences starting with Same/He, 'New Year's Eves' misheard, 'missed' misheard. Regular-row squares were clipped at the right edge, respaced.
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; loyalty-math and loyalty-thank-you.
START: E-hook-01 crazy vs factual hook (255 vs 257); predictable-drift family (256).
SCALE: own-the-flaw (0.369) and reason-to-come-back (0.353) stay the exploit slots; none built this run because holidays came first.

## Daily review 2026-12-21, evening batch (stats 19:17 UTC, 189 reels, GROWTH section 7)
- Top 3 share_rate (50+ views): 235-luka-ninja 0.81% (137 views, one share: a hit by the rule, noise by sample size), 198-soup-split 0.12% (935), 243-crooked-line 0% (213). Top save_rate: 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 74-kfc-no-chicken 0.95% (117).
- Top 3 retention (50+ views): 243-crooked-line 0.919 (213 views, new #1, own-the-flaw, 1.7x median views so no sequel trigger), 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178).
- Bottom 3 retention (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 202-crown-pilot 0.121 (88).
- Tags (3+ reels, median views / retention): family own-the-flaw 13 / 148 / 0.369 (best), answer-the-message 15 / 132 / 0.308, loyal-regular 10 / 124 / 0.298, reach-out-first 10 / 125 / 0.283, silent-churn 17 / 124 / 0.27, win-back 7 / 124 / 0.266, remember-details 5 / 133 / 0.25, loyalty-math 4 / 0.213, loyalty-thank-you 5 / 0.198. hook_type absurd-action 86 / 128 / 0.285, impossible-number 19 / 114 / 0.285, secret-reveal 6 / 0.213, accusation 5 / 0.239, countdown 4 / 137 / 0.265. voice female 54 / 129 / 0.281 vs male 71 / 125 / 0.283 (no gap). format story 95 / 128 / 0.294. length under30 0.321, 30-45 0.284, 45-60 0.258. Account median 127 views, 0.288 retention. Nothing with 3+ reels clears 1.5x.
- Account 28d: reach 20,758, profile views 34. Follows data missing, so posting days cannot be tied to follows. IG research not run (no IG_TOKEN here). Optimize dispatched at start; stats file was the 19:17 UTC one when read.
- Experiments: E-hook-01 live (255 crazy hook posts 12-30, 257 factual hook posts 12-31, same story and voice). E-len-01 still owed its 55 s Michelin cut (no second source). Sequel owed: 235-luka-ninja (no second-source sibling found this run).
- Queue held 5 approved mp4 (140, 204, 255, 256, 257, all date-locked), so built 3 postable-now reels: 258, 259, 260. Holidays: Christmas and New Year built; next is MLK 2027-01-18 (28 days out).
- Built: 258 starbucks-shutdown (exploit: own-the-flaw, male am_adam, true, absurd-action), 259 house-key (exploit: reason-to-come-back, female af_heart, made up, absurd-action), 260 seven-voicemails (wild: voicemail list format, missed-signal, female af_sarah, made up, countdown). No two share a family or format.
- Facts, 258: NPR (Feb 27 2008: all U.S. stores closed 3.5 hours Tuesday; "7,000 branches"; Schultz worried Starbucks had become a mere commodity) and ABC News (Feb 26 2008: closed 3.5 hours, 5:30 to 9 p.m. local; Schultz said the chain lost some of its "romance" and "soul"; sales slipping as McDonald's and Dunkin' stepped up; espresso retraining). NBC page blocked by robots.txt. Not used (single source): 135,000 employees, stock down over 40%. Story bank add (never repeat): Starbucks store closure Feb 26 2008; house key text (made up); seven voicemails (made up).
- Process: models rebuilt from npm again (kokoro-q8-shards, kokoro-js voices as npz, whisper small parts sha ca732cb1; ASR_CT2_DIR=/home/claude/work/ref/whisper-small-ct2); detached HEAD fast-forwarded with git checkout -B. QA flags fixed: two sentences starting "No"/"Number"/"By", "not X, it's Y" reversals (merged or reworded), 19-word line, "barista" misheard as "barrister" (hook reworded to "the staff"). Renders about 1 min each.
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; loyalty-math and loyalty-thank-you.
START: voicemail format (260); real-company own-the-flaw story (258).
SCALE: own-the-flaw (0.369, new top retention 243 at 0.919) and reason-to-come-back (0.353) stay the exploit slots (258, 259); nothing clears 1.5x.

## Daily review 2026-12-22, night batch (also in playbook.md) (stats 07:24 UTC, 190 reels, GROWTH section 7)
- Top 3 share_rate (50+ views): 235-luka-ninja 0.81% (137 views, one share, noise at this sample), 198-soup-split 0.12% (935), 246-fourteen-months 0% (137); everything else 0. Top save_rate: 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 74-kfc-no-chicken 0.95% (117).
- Top 3 retention (50+ views): 243-crooked-line 0.919 (213), 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178).
- Bottom 3 retention (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 202-crown-pilot 0.121 (88).
- Tags (3+ reels, median views / retention): family own-the-flaw 14 / 129 / 0.354, reason-to-come-back 4 / 114 / 0.353, answer-the-message 16 / 130 / 0.287, missed-signal 8 / 111 / 0.285, loyal-regular 10 / 124 / 0.298, silent-churn 17 / 124 / 0.27, win-back 7 / 124 / 0.266, loyalty-math 4 / 0.213, loyalty-thank-you 5 / 0.198. hook_type absurd-action 89 / 128 / 0.287, impossible-number 19 / 114 / 0.285, secret-reveal 6 / 0.213, accusation 5 / 0.239. voice female 56 / 128 / 0.284 vs male 73 / 125 / 0.283 (no gap). format story 98 / 128 / 0.294, countdown 3 / 137 / 0.32. length under30 0.321, 30-45 0.285, 45-60 0.258. Account median 127 views, 0.288 retention. Nothing with 3+ reels clears 1.5x; no tag value is below the median views by enough to trip the kill rule except the already-stopped ones.
- Account 28d: reach 20,761, profile views 34. Follows data missing, so posting days cannot be tied to follows. IG research not run (no IG_TOKEN here). Optimize dispatched at start and finished before this read (stats 07:24 UTC).
- Experiments: E-hook-01 live (255 crazy hook posts 12-30, 257 factual hook posts 12-31, same story and voice). E-len-01 still owed its 55 s cut. Sequel owed: 235-luka-ninja (still no second-source sibling; one-share sample, not acted on).
- Queue held 5 approved mp4 (140, 204, 255, 256, 257), all date-locked to Dec 23 or later, so built 3 postable-now reels: 261, 262, 263. Holidays: Christmas and New Year built; next is MLK 2027-01-18 (27 days out).
- Built: 261 fifty-three (explore: new family noticed-regulars, male am_adam, true, impossible-number), 262 chicken-fries (exploit: reason-to-come-back, female af_heart, true, absurd-action), 263 friday-cup (wild: countdown-tally format, silent-churn, female af_sarah, made up, countdown). No two share a family or format.
- Facts, 261: TIME (2017-12-11) and Daily Dot (2017-12-11) agree on the tweet "To the 53 people who've watched A Christmas Prince every day for the past 18 days: Who hurt you?"; reply "I just want to make sure you're okay" is Daily Dot only (tweet embedded). Not used (single source): 109 million users. 262: TIME (2014-08-11), Bloomberg (2014-08-11), CSM (2014-08-12) agree dropped 2012 and back 2014 after social-media pushes; launch year 2005 (TIME and CSM); "about three months" (TIME 12 weeks, CSM three months); line "outcry started the day they left" is Burger King's CMO quote in CSM only, backed by Bloomberg saying customers complained from 2012. Not used: petition to the president (TIME only), 9-piece $2.89 (CSM only). Dropped after checking: Avis "We Try Harder" (already built as avistwo), Kyu-Shirataki station (sources disagree on whether it stayed open only for her), Duolingo reminder notification (could not verify wording or results).
- Story bank add (never repeat): Netflix 53 viewers tweet Dec 11 2017; Burger King Chicken Fries 2012-2014; Friday cup / Mr. Alvarez (made up).
- Process: fresh container, models rebuilt from npm (kokoro-q8-shards sha fbae9257, whisper small parts sha ca732cb1, voices.bin as npz, pip kokoro-onnx + faster-whisper); node_modules symlink recreated to /opt/npm-tools. QA flags fixed: 22-word lines (split or shortened), "not X, it's Y" reversals (merged), "one-chair" misheard as "one-share" (line cut), two sentences starting with Week. Chart placement fixed so no art sits under the captions (y > 1300).
STOP: impossible-number, secret-reveal and accusation hooks beyond 261; pov and ultra-short formats; loyalty-math and loyalty-thank-you.
START: noticed-regulars family (261); countdown-tally format (263) as the wild slot.
SCALE: own-the-flaw (0.354) and reason-to-come-back (0.353) stay the exploit slots (262 is reason-to-come-back); nothing clears 1.5x.

## Daily review 2026-12-22, afternoon batch (stats 19:25 UTC, 191 reels, GROWTH section 7)
- Top 3 share_rate (50+ views): 235-luka-ninja 0.81% (137 views, one share, noise at this sample), 198-soup-split 0.12% (935), 251-back-in-ten 0% (125); everything else 0. Top save_rate: 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 74-kfc-no-chicken 0.95% (117).
- Top 3 retention (50+ views): 243-crooked-line 0.919 (213), 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178).
- Bottom 3 retention (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 202-crown-pilot 0.121 (88).
- Tags (3+ reels, median views / retention): family own-the-flaw 15 / 129 / 0.354, reason-to-come-back 5 / 134 / 0.353, answer-the-message 17 / 130 / 0.287, missed-signal 8 / 111 / 0.285, loyal-regular 10 / 124 / 0.298, silent-churn 17 / 124 / 0.27, win-back 7 / 124 / 0.266, reach-out-first 12 / 118 / 0.273, loyalty-math 4 / 0.213, loyalty-thank-you 5 / 0.198, remember-details 5 / 0.25. hook_type absurd-action 93 / 127 / 0.285, impossible-number 19 / 114 / 0.285, secret-reveal 6 / 0.213, accusation 5 / 0.239, countdown 4 / 137 / 0.265. voice female 58 / 128 / 0.284 vs male 75 / 125 / 0.283 (no gap). format story 101 / 128 / 0.294, countdown 3 / 137 / 0.32, pov 4 / 0.213. length under30 0.321, 30-45 0.285, 45-60 0.258. Account median 127 views, 0.285 retention. Nothing with 3+ reels clears 1.5x; no tag trips the kill rule beyond the already-stopped ones.
- Account 28d: reach 20,241, profile views 34. Follows data missing, so posting days cannot be tied to follows. IG research not run (no IG_TOKEN here). Optimize dispatched at start (run started 19:18 UTC, stats refreshed 19:25 UTC).
- Experiments: E-hook-01 live (255 crazy hook posts 12-30, 257 factual hook posts 12-31, same story and voice). E-len-01 still owed its 55 s cut. Sequel owed: 235-luka-ninja (one-share sample, still no second-source sibling; not acted on).
- Queue held 5 approved mp4 (140, 204, 255, 256, 257), all date-locked to Dec 23 or later, 261 to 263 already posted today, so built 3 more postable-now reels: 264, 265, 266. Holidays: Christmas and New Year built; next is MLK 2027-01-18 (27 days out, build from 01-08).
- Built: 264 wall-drug (exploit: reason-to-come-back, female af_heart, true, absurd-action, story), 265 hyundai-fear (exploit: guilt-free-return, male am_adam, true, absurd-action, story), 266 dale-obituary (wild: new obituary format, missed-signal, female af_sarah, made up and labelled made-up, absurd-action). No two share a family; two are story format, the third is a new format.
- Facts, 264: Wikipedia (Ted Hustead bought the store 1931, town of 231), Encyclopedia of the Great Plains (summer 1936 hot spell, Dorothy's free ice water idea, signs modeled on Burma-Shave boards, few autos pulled off), walldrug.com (nearly five years after opening by 1936; signs more than 20 miles out by end of that summer; more than 2 million visitors a year, NYT figure on Wikipedia also 2 million). Not used (disagree or single source): 22,000 visitors a day (title only), route 16 vs 16A, first-hour customer counts (none given), sign totals. 265: Wards (2009-03-01: Jan. 3 start, 12-month window, only two vehicles repurchased, CEO Krafcik "taken that off the table", national sales down 37% vs Hyundai up 14% in January), Wharton (2009-06-10: same +14% / -37% January figures), CNN (2011-03-30: up to $7,500, ended after Mar 30 2011, 350 people over the life of the program, 435,000 vehicles sold in 2009, +8%). NPR 2010 page blocked by robots.txt, not used. Script says "two months in, only two cars" (Wards) and does not claim the offer caused the sales rise. 266: original fiction, labelled made-up on screen and in the script.
- Dropped after checking: Yakult Ladies (no sourced rescue or program numbers, already rejected earlier), Charlie Hicks Shrimp Basket (already built as 154), JetBlue 2007 and Gap logo 2010 (already built), Circuit City 2007 (customer-retention link too thin).
- Story bank add (never repeat): Wall Drug free ice water 1936; Hyundai Assurance 2009; Dale's obituary (made up).
- Process: fresh container again, models rebuilt from npm (kokoro-q8-shards sha fbae9257, whisper small parts sha ca732cb1, voices as npz named voices.bin), node_modules symlink pointed at /opt/npm-tools/node_modules (restored before commit), HEAD was detached so checked out the branch. QA flags fixed: 19-word line, "not X, it's Y" reversals (reworded), staccato run and repeated sentence starts in the obituary.
STOP: impossible-number, secret-reveal and accusation hooks beyond what is queued; pov and ultra-short formats; loyalty-math and loyalty-thank-you.
START: obituary format (266) as the wild slot; guilt-free-return as an exploit-slot family (265, 0.331 on 2 reels so far).
SCALE: own-the-flaw (0.354) and reason-to-come-back (0.353) stay the exploit slots (264 is reason-to-come-back); nothing clears 1.5x.

## Daily review 2026-12-23, night batch (stats 07:23 UTC, 191 reels, GROWTH section 7)
- Top 3 share_rate (50+ views): 235-luka-ninja 0.81% (137 views, one share, noise at this sample), 198-soup-split 0.12% (935), 254-salted-cake 0% (114). Top save_rate: 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 74-kfc-no-chicken 0.95% (117).
- Top 3 retention (50+ views): 243-crooked-line 0.919 (213), 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178).
- Bottom 3 retention (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 202-crown-pilot 0.121 (88).
- Tags (3+ reels, median views / retention): family reason-to-come-back 134 / 0.353 (best), own-the-flaw 124 / 0.335, loyal-regular 124 / 0.298, answer-the-message 130 / 0.287, silent-churn 121 / 0.27, win-back 121 / 0.214, loyalty-math 121 / 0.213, loyalty-thank-you 117 / 0.198. hook absurd-action 127 / 0.285, impossible-number 114 / 0.285, secret-reveal 114 / 0.213, accusation 109 / 0.239. voice female 128 / 0.284 vs male 122 / 0.283. format story 127 / 0.294. length under30 0.321, 30-45 0.284, 45-60 0.258. Account median 125 views, 0.285 retention. Nothing with 3+ reels clears 1.5x.
- Account 28d: reach 20,613, profile views 34. Follows data missing, so posting days cannot be tied to follows. IG research not run (no IG_TOKEN here).
- Experiments: E-hook-01 live (255 crazy hook posts 12-30, 257 factual hook posts 12-31; the earlier E-hook-01 rows in by_tag are older reels). E-len-01 still owes its 55 s Michelin cut; the pace change on 12-23 now confounds it with the 27 s cut, so restart it on a new story. Sequel owed: 235-luka-ninja (one share, not acted on).
- Queue: 5 approved before this run (140, 204, 255, 256, 257), all date-locked, so built 267, 268, 269. 140 and 204 set first in order.json so the Christmas reels post on 12-23 and 12-24. Holidays: next is MLK 2027-01-18 (build from 01-08).
- Built: 267 space-cookie (exploit: reason-to-come-back, male am_adam, true), 268 chat-checkout (explore: new family slow-down-and-chat, female af_heart, true), 269 gary-recall (wild: product-recall format, silent-churn, female af_sarah, made up and labelled).
- Facts, 267: Hilton release 2020-01-23 and FAQ, space.com (25 min underbaked, best ones 120 and 130 min at Luca Parmitano's oven, Earth 16-18 min, not edible until tested, dough on the ISS 2019), WTOP 2024 (one at the Smithsonian; only source for the museum besides space.com's offer story). 268: DutchNews 2021-09-28 and The New Daily 2021-10-12 (Jumbo, Netherlands, first opened 2019, aimed at loneliness, plans for 200); the current count over 200 is one source and is not used.
- Story bank add (never repeat): DoubleTree space cookie 2019; Jumbo chat checkout; Gary recall notice (made up).
- Process: kokoro and whisper models downloaded from the GitHub releases named in the task (works; no npm rebuild needed). node_modules is a tracked symlink to /home/claude/ext/msghealth/node_modules: point that folder at /opt/npm-tools/node_modules instead of editing the link. New reel names must be added to the regex on line 29 of scripts/lib.mjs ("^(" not "/^(").
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; loyalty-math and loyalty-thank-you.
START: product-recall format (269); slow-down-and-chat family (268).
SCALE: reason-to-come-back (0.353) and own-the-flaw (0.335) stay the exploit slots (267); nothing clears 1.5x.

## Daily review 2026-12-23, afternoon batch (stats 19:24 UTC, 187 reels, GROWTH section 7)
- Top 3 share_rate (50+ views): 235-luka-ninja 0.81% (137 views, one share), 198-soup-split 0.12% (935), 254-salted-cake 0% (114). Top save_rate: 145-fine-text 1.1%, 167-soda-billboard 0.95%, 74-kfc-no-chicken 0.95%.
- Top 3 retention (50+ views): 243-crooked-line 0.919 (213), 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178). Bottom 3: 186-buckleys-awful 0.107, 76-big-mac-regular 0.119, 202-crown-pilot 0.121.
- Tags (3+ reels): family reason-to-come-back 134 views / 0.353 retention (winner). hook countdown 137 / 0.28, absurd-action 127 / 0.285, impossible-number 114 / 0.285, accusation 109 / 0.239 (loser), secret-reveal 114 / 0.213 (loser). voice female 128 / 0.284 vs male 122 / 0.283. format story 127 / 0.294. length under30 0.321 vs 45-60 0.258. Nothing with 3+ reels clears 1.5x.
- Account 28d: reach 20,615, profile views 34. Follows data missing. IG research not run (no IG_TOKEN here).
- Experiments: E-hook-01 live (255 posts 12-30, 257 posts 12-31). E-len-01 still owes a 55 s cut; restart on a new story.
- Built: 271 cracker-jack (exploit: reason-to-come-back, female, true), 272 gift-drawer (explore: unredeemed-gift, male am_michael, true), 273 tech-support (wild: support-call format, missed-signal, female af_sarah, made up and labelled).
- Facts, 271: CBS News and Fox News (prize in every box from Feb 19, 1912); NPR, Fortune, Mental Floss April 2016 (sticker code, Blippar app games, fan backlash); KSDK. The 23 billion toys figure is one source, not used. 272: Bankrate press release 2024-09-23, YouGov, 2,373 adults (43%, $244, about $27B); Capital One Shopping and GCN give about $23B, so the reel says 20 billion. The 43% and $244 trace to the one Bankrate survey.
- Story bank add (never repeat): Cracker Jack toy swap 2016; unused gift cards; Denise tech support call (made up).
STOP: impossible-number beyond 272, secret-reveal and accusation hooks; pov and ultra-short formats; loyalty-math and loyalty-thank-you.
START: support-call format (273); unredeemed-gift family (272).
SCALE: reason-to-come-back stays the exploit slot (271); nothing clears 1.5x.

## Daily review 2026-12-24, night batch (stats 07:24 UTC, 185 reels, GROWTH section 7)
- Top 3 share_rate (50+ views): 235-luka-ninja 0.81% (137 views, one share), 198-soup-split 0.12% (935), 254-salted-cake 0% (114). Top save_rate: 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 196-marmite-rescue 0.74% (156).
- Top 3 retention (50+ views): 243-crooked-line 0.919 (213), 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178).
- Bottom 3 retention (50+ views): 186-buckleys-awful 0.107 (68), 76-big-mac-regular 0.119 (112), 202-crown-pilot 0.121 (88).
- Tags (3+ reels, median views / retention): family reason-to-come-back 114 / 0.338 (best retention), own-the-flaw 124 / 0.335, loyal-regular 124 / 0.298; losers loyalty-thank-you 117 / 0.198, loyalty-math 121 / 0.213, win-back 121 / 0.214. hook absurd-action 126 / 0.285 (winner by volume); losers secret-reveal 114 / 0.213, accusation 109 / 0.239. voice female 125 / 0.281 vs male 122 / 0.283. format story 127 / 0.288, countdown 137 / 0.32; losers pov 0.213. length under30 0.321, 30-45 0.283, 45-60 0.252. Account median 126 views, 0.284 retention. Nothing with 3+ reels clears 1.5x.
- Account 28d: reach 20,920, profile views 35. Follows data missing, so posting days cannot be tied to follows. IG research not run (no IG_TOKEN here).
- Experiments: E-hook-01 live (255 crazy hook posts 12-30, 257 factual hook posts 12-31). E-len-01 (3 reels, 0.334 retention) still owes a fresh 55 s cut.
- Built: 275 diner-seven (exploit: reason-to-come-back, female af_heart, made up and labelled), 276 street-dog (explore: overheard-delight, male am_michael, true), 277 patch-notes (wild: patch-notes format, silent-churn, female af_sarah, made up and labelled). Order 204 (Christmas), 276, 274, 277, 275.
- Facts, 276: NBC Bay Area/CNBC 2022-11-22 (2010 lunch rush, $2 hot dog, "No one had ever reacted to anything I served them better"), Commoncog case study quoting Unreasonable Hospitality (tourists had never eaten a street hot dog, he ran out to a cart, chef plated it; best restaurant in the world 2017), TED 2022 description. Script says "years later" and does not claim the hot dog caused the ranking.
- Dropped: Japan bottle keep (expiry period found in one source only); S&H Green Stamps (already built as gorilla).
- Story bank add (never repeat): Eleven Madison Park hot dog 2010; diner crossword seven down (made up); barbershop patch notes (made up).
- Holidays: Christmas and New Year built; next MLK 2027-01-18 (build from 01-08).
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; loyalty-math and loyalty-thank-you.
START: patch-notes format (277); overheard-delight family (276).
SCALE: reason-to-come-back and own-the-flaw stay the exploit slots (275); nothing clears 1.5x.

## Daily review 2026-12-24, afternoon batch (stats 19:25 UTC, 183 reels, GROWTH section 7)
- Top 3 share_rate (50+ views): 235-luka-ninja 0.81% (137 views, one share), 198-soup-split 0.12% (935), 263-friday-cup 0% (106). Top save_rate: 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 196-marmite-rescue 0.74% (156).
- Top 3 retention (50+ views): 243-crooked-line 0.919 (213), 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178).
- Bottom 3 retention (50+ views): 186-buckleys-awful 0.107 (68), 202-crown-pilot 0.121 (88), 263-friday-cup 0.125 (106).
- Tags (3+ reels, median views / retention): family reason-to-come-back 134 / 0.338 and own-the-flaw 124 / 0.335 (winners); loyalty-thank-you 117 / 0.198, loyalty-math 121 / 0.213, win-back 121 / 0.214 (losers). hook absurd-action 127 / 0.285; losers secret-reveal 114 / 0.213, accusation 109 / 0.239. voice female 125 / 0.281 vs male 122 / 0.282. format countdown 137 / 0.32, story 127 / 0.288, pov 114 / 0.213. length under30 124 / 0.321, 30-45 0.283, 45-60 0.247. Account median 125 views, 0.284 retention. Nothing with 3+ reels clears 1.5x.
- Account 28d: reach 20,760, profile views 35. Follows data missing, so posting days cannot be tied to follows. IG research not run (no IG_TOKEN here).
- Experiments: E-hook-01 live (255 crazy hook posts 12-30, 257 factual hook posts 12-31). E-len-01 (3 reels, 0.334) still owes a fresh 55 s cut; under30 retention already leads.
- Built: 279 one-star (exploit: own-the-flaw, female af_heart, true), 280 arrivals-board (wild: arrivals-board format, silent-churn, female af_sarah, made up and labelled), 281 bellboy (explore: make-it-right, male am_michael, true).
- Facts, 279: Fox 13 2017-09-20, Wasatch Magazine 2017-11-21, Unofficial Networks 2017-09-21 (one-star "Too advanced ... Not fun!" from Greg in L.A., print ads, "for our core guest it's why they come back year after year"). "Paid to advertise" rests on these being magazine ads. 281: Knowledge at Wharton 2019-05-02 (Schulze: up to $2,000, repeat customer worth about $200,000, "Nobody ever spent $2,000", breakfast, food basket, cookies); customersthatstick.com 2012 (up to $2,000 per incident without a manager; says $250,000, so the lower $200,000 is used).
- Story bank add (never repeat): Snowbird one-star ads 2017; Ritz-Carlton $2,000 rule; barbershop arrivals board (made up).
- Holidays: Christmas and New Year built; next MLK 2027-01-18 (build from 01-08).
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; loyalty-math and loyalty-thank-you.
START: arrivals-board format (280); make-it-right family (281).
SCALE: reason-to-come-back and own-the-flaw stay the exploit slots (279); nothing clears 1.5x.

## Daily review 2026-12-27, afternoon batch (stats 19:14 UTC, 199 reels, GROWTH section 7)
- Top 3 share_rate (50+ views): 235-luka-ninja 0.81% (137 views, one share), 198-soup-split 0.12% (935), 281-bellboy 0% (149). Top save_rate: 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 196-marmite-rescue 0.74% (156).
- Top 3 retention (50+ views): 243-crooked-line 0.919 (213), 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178).
- Bottom 3 retention (50+ views): 186-buckleys-awful 0.107 (68), 202-crown-pilot 0.121 (88), 263-friday-cup 0.125 (106).
- Breakouts: 274-tomatoes 1,181 views / 0.399; 278-corner-roll 488 / 0.448 (both made up, female, reason-to-come-back, well over 2x the account median of 124 views, 0.284 retention).
- Tags (3+ reels, median views / retention): winners family reason-to-come-back 134 / 0.338 and own-the-flaw 124 / 0.354; losers loyalty-thank-you 117 / 0.198, loyalty-math 121 / 0.213, win-back 121 / 0.214. hook absurd-action 126 / 0.285; losers secret-reveal 114 / 0.213, accusation 109 / 0.239. voice female 124 / 0.281 vs male 122 / 0.282. format countdown 137 / 0.32, story 126 / 0.294; loser pov 114 / 0.213. length under30 0.321, 30-45 0.283, 45-60 0.238. Nothing with 3+ reels clears 1.5x.
- Account 28d: reach 19,542, profile views 34. Follows data missing, so posting days cannot be tied to follows. IG research not run (no IG_TOKEN here).
- Posting gap: log.json shows no posts between 2026-12-25 00:16 UTC and 2026-12-27 19:20 UTC.
- Experiments: E-hook-01 live (255 posts from 12-30, 257 from 12-31). E-len-01 still owes a fresh 55 s cut. E-style-paper running on the 290-299 batch.
- Built: 300 doughjar (sibling of 274, made up), 301 dogbone (sibling of 278, made up), 302 signorder (explore: learned-for-you, true). The 48 h sequel window for 274 and 278 had already passed.
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; loyalty-math and loyalty-thank-you.
START: learned-for-you family (302).
SCALE: reason-to-come-back with a named odd object (tomatoes, corner piece) gets two siblings (300, 301).

## Daily review 2026-12-28, night batch (stats 07:24 UTC, 195 reels, GROWTH section 7)
- Top 3 share_rate (50+ views): 235-luka-ninja 0.81% (137 views, one share), 198-soup-split 0.12% (935), 281-bellboy 0% (149). Top save_rate: 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 196-marmite-rescue 0.74% (156).
- Top 3 retention (50+ views): 243-crooked-line 0.919 (213), 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178).
- Bottom 3 retention (50+ views): 186-buckleys-awful 0.107 (68), 202-crown-pilot 0.121 (88), 263-friday-cup 0.125 (106).
- Tags (3+ reels, median views / retention): winners family reason-to-come-back 134 / 0.338 and own-the-flaw 124 / 0.354, format countdown 137 / 0.32, length under30 0.321; losers loyalty-thank-you 0.198, loyalty-math 0.213, pov 0.213, secret-reveal 0.213, accusation 0.239, 45-60 s 0.238. voice female 124 / 0.281 vs male 122 / 0.282. Account median 124 views, 0.284 retention. Nothing with 3+ reels clears 1.5x.
- Account 28d: reach 19,781, profile views 35. Follows data missing, so posting days cannot be tied to follows. IG research not run (no IG_TOKEN here).
- Experiments: E-hook-01 live (255 posts from 12-30, 257 from 12-31). E-len-01 still owes a fresh 55 s cut. E-style-paper: 292, 297, 300-302 posted 12-27 have no stats rows yet, so no verdict.
- Queue held 7 approved postable reels plus 3 date-locked. Built 303 eggnog-rock (make-it-right, true), 304 swamp-polish (reason-to-come-back, made up), 305 staring-barber (wild: split-screen, wait-vs-text, made up). Holidays: Christmas and New Year built; next MLK 2027-01-18 (build from 01-08).
- Facts, 303: Inc. 2018 (via Medium: eggnog complaint, dollar, "vowing never to return", "I just lost one", rules 1 and 2), Long Island Press 2020 (store founded 1969, sour eggnog argument, rules), returnonhappiness.com (told her it was fine; never coming back). Rock weight (one source) and any dollar value of a customer (none found) not used.
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; loyalty-math and loyalty-thank-you.
START: split-screen format (305).
SCALE: reason-to-come-back (304) and own-the-flaw stay the exploit slots; nothing clears 1.5x.
- Story bank add (never repeat): Stew Leonard's eggnog rock; Swamp nail polish (made up); barber who stares at the door (made up).

## Daily review 2026-12-28, afternoon batch (stats 19:14 UTC, 189 reels, GROWTH section 7)
- Top 3 share_rate (50+ views): 235-luka-ninja 0.81% (137 views, one share), 198-soup-split 0.12% (935), 281-bellboy 0% (149). Top save_rate: 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120), 196-marmite-rescue 0.74% (156).
- Top 3 retention (50+ views): 243-crooked-line 0.919 (213), 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178).
- Bottom 3 retention (50+ views): 186-buckleys-awful 0.107 (68), 202-crown-pilot 0.121 (88), 263-friday-cup 0.125 (106).
- Tags (3+ reels): winners family reason-to-come-back 134 views / 0.338 and own-the-flaw 124 / 0.354; losers hook secret-reveal 114 / 0.213 and accusation 109 / 0.239, family loyalty-math 121 / 0.213 and win-back 121 / 0.214. Nothing clears 1.5x the account.
- Account 28d: reach 19,790, profile views 35. Follows data missing, so posting days cannot be tied to follows. IG research not run (no IG_TOKEN here).
- Experiments: E-hook-01 live (255 posts from 12-30, 257 from 12-31). E-len-01 still owes a fresh 55 s cut. No stats rows yet for reels after 281, so no verdict on E-style-paper.
STOP: impossible-number, secret-reveal and accusation hooks; pov and ultra-short formats; loyalty-math and loyalty-thank-you.
START: search-history format (307); feature-holdout family (308).
SCALE: own-the-flaw (306) and reason-to-come-back stay the exploit slots; nothing clears 1.5x.

## Daily review 2026-12-29, night batch (stats 07:24 UTC, 185 reels; STEP 0 only, no reels made: owner is reviewing "Save their seat")
- Against the targets (162 reels with 50+ views): 10 have average watch share above 40%, 2 have any shares. Median 126.5 views, 0.288 watch share.
- Won: 243-crooked-line 0.919 (213 views), 125-card-strangers 0.874 (164), 187-free-beef 0.534 (178). Shares: 235-luka-ninja 0.81% (137 views, one share), 198-soup-split 0.12% (935). Saves: 145-fine-text 1.1% (99), 167-soda-billboard 0.95% (120).
- Lost: 186-buckleys-awful 0.107 (68), 202-crown-pilot 0.121 (88), 263-friday-cup 0.125 (106).
- Tags (3+ reels, watch share): own-the-flaw 0.354 and reason-to-come-back 0.338 lead; loyalty-thank-you 0.198, loyalty-math 0.213, win-back 0.214 and secret-reveal 0.213 trail. Under 30 s 0.321 (24 reels), 30-45 s 0.281 (156), 45-60 s 0.183 (4, too few to trust).
- Account 28d: reach 20,904, profile views 37. Follows data missing. Reels under 2 days old are not counted yet, so E-style-paper (posted from 12-27) and E-style-motion (not posted) have no verdict.
- Live experiment: E-hook-01 (255 posts from 12-30, 257 from 12-31).
- Lesson for the motion reels: stay under 30 s. Win-back as a theme has watched poorly, so open on the client or a named odd detail, not on the win-back message itself.
STOP: secret-reveal and accusation hooks; loyalty-math and loyalty-thank-you; anything over 45 s.
START: nothing new until the owner answers on the fast cut style.
SCALE: own-the-flaw and reason-to-come-back; under 30 s.

## 2026-12-29 autopsy (owner asked for real self-improvement)
WON: 149 whiskey and 180 rude beer (1,300 views each against 122 typical): a company blunt about its own product.
FAULTS: average viewer gone at 10 to 16 s, often on the dated backstory line; lesson after 20 s; ad line; almost no shares.
TEST: 331 Nebraska, a new story in the same family with the turn at 12 s, 26 s long, no ad line, a sentence to finish in the comments. Compare with 149 and 180 after two days.

## 2026-12-29 2pm batch
TEST: 332 Dull and Boring (own the flaw, turn at 9 s) ends on a finished text to screenshot. Compare its saves with 331.
TEST: 333 Museum of Bad Art (guilt-free return) ends on "send this to someone hiding from their barber". Compare its shares with 331.
Both keep 26 s, no spoken date, no ad line. Read them on or after 2026-12-31; one reel each is only a hint.

## 2026-12-29 owner feedback on stories
Editing style approved. Stories must now pass the emotion gate in posting/FAST_CUT.md (one person, something to lose, open question, same feeling as a client not coming back). 331, 332 and 333 are the "odd fact" baseline.
TEST from 12-30: emotional stories against 331 to 333, on watch share, shares and comments. TEST: one product demo a day, tagged "demo". Every caption now mentions @tryclance.

## 2026-12-30 2am batch
LEARN: no reel with "fixes" is two days old, and 320 and 331 to 333 have no numbers in stats.json yet, so the faults table is unchanged. Winners are the same as on 12-29 (149, 180, 274); average viewer still leaves at 10 to 22 s.
TEST: 334 Mister Rogers, 335 the man in the car, 336 the swimsuit letter: emotional stories against the "odd fact" baseline 331 to 333 (watch share, shares, comments).
TEST: 335 carries the first product demo (about 5 s, late). Compare its watch share with 334 and 336, posted the same day.
TEST: comment prompts: 334 asks a question, 336 leaves a blank to fill. Compare comments. Read on or after 2027-01-01; one reel each is only a hint.

## 2026-12-30 2pm batch
TEST: 337 Buckner (guilt-free return): the advice is a body move, and the last line asks viewers to send it to a coworker. Compare its shares with 333 and 334.
TEST: 338 the lone fan: second product demo, about 2 s of app instead of 5, a different feature. Compare its watch share with 335, and its comments (easy question) with 334 and 336.
Read on or after 2027-01-02; one reel each is only a hint.

## 2026-12-31 2am batch
LEARN: stats.json (12-30) still has no numbers for 320 or for 331 to 338, so no fix can be judged and the faults table is unchanged. Winners are the same (149, 180, 274, 198); viewers left at 9 to 22 s, on the backstory or before the lesson. 302 (395% watched) is a glitch of 126 views, not a win.
TEST: 339 the pepperoni ban: funny guilt-free return, a text to copy, a yes/no question. Compare comments and shares with 333 and 335.
TEST: 340 the wrong grandma: warm, third demo (one drafted text with a named day). Compare its watch share with 335 and 338.
TEST: 341 join the club: open question carried by two famous names, a sentence to finish about the viewer's own hair. Compare comments with 336.
Read on or after 2027-01-03; one reel each is only a hint.

## 2026-12-31 2pm batch
TEST: 342 the slowest marathon (guilt-free return): a joke before the turn, a text that picks up where you left off, and a question anyone can answer in two words. Compare comments with 339 and 341.
TEST: 343 nobody told him (loyal regular): 27 s instead of 26, a cliffhanger text, and a kind tag as the last line. Compare shares and comments with 337 and 338.
No demo in either, because 340 carries it on 2027-01-01. Read on or after 2027-01-04; one reel each is only a hint.

## 2026-12-31 evening batch
TEST: 344 penguin (tag line), 345 leaf dog (fill-in line, compare comments with 339), 346 dinner IOU (text to screenshot, compare saves with 332). Read on or after 2027-01-05; one reel each is only a hint.

## 2027-01-01 2am run
LEARN: stats.json (12-31, 8:18am Eastern) skips reels under 2 days old, so 320 and 331 to 341 still have no numbers and no fix can be judged. First ones (320, 331 to 333) are due in this morning's update: read them on 2027-01-02.
NEW WINNER: 304 swamp polish, 1,151 views, 47% watched, 2 saves, 0 shares. Why (hint): one client, one odd object only she wants, and she stops coming. Same pattern as 274 tomatoes. Fault: ad line and KEEP after the joke, nothing to send.
WEAKEST (hint): 263 and 277 lost the average viewer on line 2, where the voice said the story was made up. Both hints are in the faults table for the tips that start 2027-01-02.
MADE: none. All 5 slots on Jan 1 are covered (323, 340, 343, 342, 256) and 344, 345, 346, 299, 290 are spare.

## 2027-01-01 2pm batch
First two reels under the owner's 01-01 notes: no series title or welcome line, paper cut-out look, odder true stories.
TEST: 347 search party (funny text to copy, no demo) and 348 left his wife behind (demo inside the story, last line returns to the story). Compare watch share with 342 and 344, and 348 with that day's other reels for the demo. Read on or after 2027-01-05; one reel each is only a hint.

## 2027-01-02 2am run
LEARN (hints, 1 reel each): first fast cuts are in. 331 Nebraska 307 views, 4.9 s, 19% watched; 332 Dull and Boring 121 views, 5.8 s, 22%; 320 117 views, 24%; 333 12 views, too few to read. All worse than the reels they were like (149 and 180, 40 to 44%). People left at the "Welcome back" line.
TABLE: crossed out "26 s is better"; added "no greeting, line 2 makes the trouble worse" and "one person, not a town". 334 to 349 and the collage style (349 on) have no numbers yet.
TEST: 350 bus to Florida (mad trip, one easy question to ask), 351 parrot (tip: one client, one odd object, a text to copy; compare saves and watch share with 304 and 274), 352 undertaker (demo of the AI receptionist inside the story; compare its watch share with 350).
350 and 352 run 40 to 42 s on purpose, to test a fuller story. Read on or after 2027-01-06.
