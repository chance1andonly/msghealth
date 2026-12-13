// MsgHealth · rudebeerlong · E-len-02 long cut (about 57 s), same hook and story as rudebeer. Facts and drawings: src/beerkit.js
(() => {
  const B = window.BEER;
  const art = (draw, sfx) => ({ type: 'art', sfx: sfx || [], draw });
  const S = [B.hook,
    art((t, a, c, L) => { dHead('APRIL 2019'); B.tweet(680, ['"STALE', 'BREADSTICKS"'], t, a, 0.03, null); dStamp('A POLITE ONE', CX, 1110, t, ch(L, 3), 66, -0.04, true); }, [[1, 'dmsg', 0.2]]),
    art((t, a, c, L) => { dHead('THE OLD SLOGAN'); B.words(['"PROBABLY', 'THE BEST', 'LAGER IN', 'THE WORLD."'], 520, 120, t, a + 0.05); dStamp('ABOUT 40 YEARS', CX, 1220, t, ch(L, 0) + 0.2, 62, -0.05, true); }, [[2, 'dthud', 0.18]]),
    art((t, a, c, L) => { dHead('BUT DRINKERS MOVED ON'); const P = [[220, 520], [860, 520], [540, 760]]; P.forEach(([x, y], i) => { const k = ease.out(seg(t, a + 0.4 + i * 0.3, a + 1.6 + i * 0.3)); B.glass(x + (x - CX) * 0.15 * k, y + 300, 0.5, 0.8 - 0.55 * k); }); dStamp('SALES FALLING', CX, 1240, t, ch(L, 2), 76, -0.05, true); }, [[2, 'dthud', 0.2]]),
    art((t, a, c, L) => { dHead('THE QUESTION'); dBig('?', 720, t, a, 480); B.words(['WHY SHOW', 'MORE PEOPLE?'], 1100, 100, t, ch(L, 2)); }, [[2, 'dglitch', 0.16]]),
    art((t, a, c, L) => { dHead('NOT A ROGUE INTERN'); dMan(CX, 950, 430, '#fff', { arms: t > ch(L, 2) ? 'up' : 'down' }); dStamp('MISTAKE?', CX, 1100, t, ch(L, 1), 80, -0.06, true); dStamp('IT WAS THE PLAN.', CX, 1270, t, ch(L, 4), 76, 0.04, false); }, [[4, 'dimpact', 0.2]]),
    art((t, a, c, L) => { dHead('APRIL 2019'); B.glass(CX, 1200, 1.5, 0.8); dStamp('THE NEW AD', CX, 520, t, ch(L, 1), 90, -0.04, false); }, [[1, 'dthud', 0.2]]),
    art((t, a, c, L) => { dHead('CARLSBERG'); B.words(['PROBABLY NOT', 'THE BEST BEER', 'IN THE WORLD.'], 520, 108, t, a + 0.05); dStamp("SO WE'VE CHANGED IT.", CX, 1100, t, ch(L, 3), 62, -0.04, false); }, [[0, 'dimpact', 0.2]]),
    art((t, a, c, L) => { dHead('STAFF, ON CAMERA'); fillRR(130, 440, 820, 640, 28, '#161616'); strokeRR(130, 440, 820, 640, 28, '#fff', 8); dMan(360, 1060, 460, '#fff', { arms: 'down' }); dMan(720, 1060, 430, '#8c8c8c', { arms: 'down' }); circle(210, 510, 20, t % 1 < 0.55 ? '#fff' : '#444'); text('REC', 250, 512, 36, 900, '#fff', 'left'); dStamp('"P*SS BEER"', CX, 1220, t, ch(L, 3), 84, -0.05, true); }, [[3, 'dglitch', 0.18]]),
    art((t, a, c, L) => { dHead('THEIR MARKETING BOSS'); if (t < ch(L, 2)) dMan(CX, 1140, 560, '#fff', { arms: 'down' }); B.words(['ONE OF THE', 'CHEAPEST,'], 600, 130, t, ch(L, 2)); B.words(['NOT THE BEST.'], 1000, 110, t, ch(L, 3)); text('LIAM NEWTON, CARLSBERG UK', CX, 1260, 36, 800, '#8c8c8c', 'center', 0.12); }, [[3, 'dthud', 0.2]]),
    art((t, a, c, L) => { dHead('NEW BREW, NEW GLASS'); const k = ease.out(seg(t, ch(L, 2), ch(L, 2) + 0.5)); B.glass(CX - 250 - 60 * k, 1200, 1.0, 0.8); withFade(Math.max(0.001, k), () => B.glass(CX + 260, 1200, 1.05, 0.85, true)); dStamp('FROM SCRATCH', CX, 560, t, ch(L, 1), 80, -0.04, true); }, [[2, 'dthud', 0.18]]),
    art((t, a, c, L) => { dHead('THEY WERE LUCKY'); B.tweet(720, ['AT LEAST THEY', 'SAID SOMETHING.'], t, a + 0.1, -0.03, null); dBig('!', 1180, t, ch(L, 3), 320); }, [[3, 'dmsg', 0.2]]),
    ...B.pitch,
    B.product(['Been a minute, Marcus.', 'Friday at 3?']),
    art((t, a, c, L) => { dHead("DON'T WAIT FOR IT"); B.tweet(640, ['. . .'], t, a, 0, null); B.glass(CX, 1340, 1.0, 0.12); dStamp('NO INSULT COMING', CX, 880, t, ch(L, 2), 58, 0.04, true); }),
  ];
  window.REEL = { name: 'rudebeerlong', who: 'Marcus', scenes: S };
})();
