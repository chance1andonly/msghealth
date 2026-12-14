// MsgHealth · noname · Share a Coke, Australia 2011: names replaced the logo on one side; young adult consumption up 7% (coca-colacompany.com, Packaging News, Wikipedia citing Ogilvy).
(() => {
  const INK = '#000';
  const white = (y, h) => fillRR(110, y, 860, h, 30, '#fff');
  const rowsT = (rows, y, size = 60, col = INK) => rows.forEach((r, i) => text(r, CX, y + i * size * 1.35, fit(r, size, 800), 800, col, 'center', 0));
  const floor = () => line(120, 1262, 960, 1262, D_W, 6);
  const head = () => dHead('AUSTRALIA · 2011');
  // a plain generic bottle, not any brand's shape or logo
  const bottle = (x, y, s, label, blank = false) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-46, -330, 92, 40, 8, D_L); fillRR(-36, -292, 72, 100, 6, 'rgba(255,255,255,0.28)'); fillRR(-112, -200, 224, 500, 54, 'rgba(255,255,255,0.22)'); strokeRR(-112, -200, 224, 500, 54, D_W, 6); fillRR(-112, -40, 224, 170, 6, D_W); if (!blank) text(label, 0, 48, Math.min(72, 72 * 190 / tw(label, 72, 900)), 900, INK, 'center', 0); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) { const q = ease.out(seg(t, ch(L, 1), ch(L, 1) + 0.5)); bottle(CX + Math.sin(t * 9) * 8, 800, 1.55, 'SODA', q > 0.5); if (q > 0 && q < 1) fillRR(CX - 174 + 700 * q, 738, 348, 264, 8, D_W); if (q >= 1) dStamp('DELETED', CX, 870, t, ch(L, 2), 84, -0.08, true); else if (t < ch(L, 1)) dStamp('GOODBYE, NAME', CX, 340, t, 0.05, 58, -0.04, false); } },
    { type: 'art', draw(t, a, c, L) { head(); floor(); for (let i = 0; i < 4; i++) { const x = 200 + i * 225; dMan(x, 1262, 340, D_W, { rot: 0.04 * Math.sin(t * 2 + i) }); } bottle(CX, 680, 0.55, 'SODA'); dStamp('NOT TALKING TO US', CX, 405, t, ch(L, 4), 58, -0.04, false); } },
    { type: 'art', sfx: [[4, 'dding', 0.18]], draw(t, a, c, L) { head(); bottle(CX, 880, 1.35, t > ch(L, 4) ? 'SAM' : 'SODA', t > ch(L, 2) && t <= ch(L, 4)); dStamp('SHARE A COKE', CX, 1300, t, ch(L, 3), 62, -0.03, true); } },
    { type: 'art', draw(t, a, c, L) { head(); ['SAM', 'JESS', 'ALEX', 'KATE', 'BEN', 'MIA'].forEach((n, i) => { if (t > a + 0.12 * i) bottle(260 + (i % 3) * 280, 640 + Math.floor(i / 3) * 420, 0.62, n); }); dStamp('150 NAMES', CX, 400, t, ch(L, 0) + 0.2, 70, -0.04, false); } },
    { type: 'art', draw(t, a, c, L) { head(); bottle(300, 840, 1.0, 'SODA'); bottle(780, 840, 1.0, 'MIA'); text('BEFORE', 300, 1250, 40, 900, D_G, 'center', 0.14); text('AFTER', 780, 1250, 40, 900, D_W, 'center', 0.14); text('SAME DRINK', CX, 440, 62, 900, D_W, 'center', 0.05); dStamp('YOUR NAME', CX, 1340, t, ch(L, 3), 46, 0.05, false); } },
    { type: 'art', sfx: [[2, 'dding', 0.16]], draw(t, a, c, L) { head(); dBig('+7%', 620, t, ch(L, 2), 340); text('YOUNG ADULT CONSUMPTION', CX, 860, 38, 800, D_G, 'center', 0.1); floor(); for (let i = 0; i < 5; i++) dMan(220 + i * 160, 1262, 230, D_W, { arms: 'up', run: t * 4 + i }); } },
    { type: 'art', draw(t, a, c, L) { floor(); bottle(720, 820, 1.15, 'YOU'); const x = 200 + 300 * ease.out(seg(t, a, a + 1.6)); dMan(x, 1262, 360, D_W, { run: t < a + 1.6 ? t * 9 : 0 }); if (t > ch(L, 3)) dStamp('WAIT.', x, 800, t, ch(L, 3), 70, -0.08, false); } },
    { type: 'art', draw(t, a, c, L) { floor(); white(440, 420); rowsT(['When did you', 'last say', 'their name?'], 540, 82); dMan(CX, 1262, 300); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Ava', 91], ['Ben', 84], ['Sam', 43], ['Joy', 29]], msg: ['Hey Sam, been a while.', 'Want your usual spot?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'noname', who: 'Sam', scenes: S };
})();
