// MsgHealth · rudebeer · E-len-02 short cut (about 26 s). Facts and drawings: src/beerkit.js
(() => {
  const B = window.BEER;
  const S = [B.hook,
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('APRIL 2019'); B.tweet(720, ['"STALE', 'BREADSTICKS"'], t, a, 0.03, null); B.glass(CX, 1350, 0.9, 0.5); } },
    { type: 'art', sfx: [[1, 'dthud', 0.18]], draw(t, a, c, L) { dHead('THE OLD SLOGAN'); B.words(['"PROBABLY', 'THE BEST', 'LAGER IN', 'THE WORLD."'], 520, 120, t, a + 0.05); dStamp('FOR DECADES', CX, 1220, t, ch(L, 2), 62, -0.05, true); } },
    { type: 'art', sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) { dHead('THE BREWER: CARLSBERG'); text('"PROBABLY', CX, 640, 130, 900, '#fff', 'center'); const k = dIn(t, a + 0.25, 0.3); if (k > 0) withFade(k, () => { line(200, 640, 880, 640, '#fff', 14); }); text('THE BEST..."', CX, 800, 110, 900, '#8c8c8c', 'center'); dStamp('THEN THIS', CX, 1100, t, ch(L, 2), 80, 0.04, true); } },
    { type: 'art', sfx: [[0, 'dimpact', 0.2]], draw(t, a, c, L) { dHead('ITS NEW AD'); B.words(['PROBABLY NOT', 'THE BEST BEER', 'IN THE WORLD.'], 520, 108, t, a + 0.05); dStamp("SO WE'VE CHANGED IT.", CX, 1100, t, ch(L, 3), 62, -0.04, false); } },
    ...B.pitch,
    B.product(['Been a minute, Marcus.', 'Friday at 3?']),
  ];
  window.REEL = { name: 'rudebeer', who: 'Marcus', scenes: S };
})();
