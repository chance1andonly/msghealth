// MsgHealth · crownpilot · Nabisco dropped the Crown Pilot chowder cracker in 1996; thousands of calls and letters; return announced Feb 1997 (CSMonitor 1996-09-12 and 1997-02-20; 1792 recipe: Wikipedia and CSMonitor's "204 years").
(() => {
  const INK = '#000';
  const white = (y, h) => fillRR(110, y, 860, h, 30, '#fff');
  const rowsT = (rows, y, size = 60, col = INK) => rows.forEach((r, i) => text(r, CX, y + i * size * 1.35, fit(r, size, 800), 800, col, 'center', 0));
  const floor = () => line(120, 1262, 960, 1262, D_W, 6);
  const head = (s = 'MAINE · 1996') => dHead(s);
  // a plain generic cracker: no brand lettering or package
  const cracker = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-170, -170, 340, 340, 62, D_L); strokeRR(-140, -140, 280, 280, 44, D_G, 8); for (let i = 0; i < 9; i++) circle(-80 + (i % 3) * 80, -80 + Math.floor(i / 3) * 80, 11, D_D); ctx.restore(); };
  const envelope = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-90, -58, 180, 116, 10, D_W); line(-84, -50, 0, 16, INK, 7); line(0, 16, 84, -50, INK, 7); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) { floor(); cracker(CX + Math.sin(t * 11) * 10, 640, 1.35, 0.1 * Math.sin(t * 7)); for (let i = 0; i < 5; i++) dMan(190 + i * 175, 1262, 270, D_W, { arms: 'up', run: t * 3 + i }); dStamp('CANCELLED', CX, 640, t, ch(L, 1), 110, -0.14, true); } },
    { type: 'art', draw(t, a, c, L) { head(); line(150, 900, 930, 900, D_W, 12); const q = ease.in(seg(t, ch(L, 2), ch(L, 2) + 0.6)); for (let i = 0; i < 3; i++) withFade(1 - q, () => cracker(270 + i * 270, 800 + q * 140, 0.55)); dStamp('DROPPED', CX, 1100, t, ch(L, 2) + 0.2, 100, -0.07, false); } },
    { type: 'art', sfx: [[2, 'dding', 0.16]], draw(t, a, c, L) { head('THE RECIPE'); cracker(CX, 700, 1.15, Math.sin(t * 1.4) * 0.08); dBig('1792', 1120, t, ch(L, 2), 300); } },
    { type: 'art', draw(t, a, c, L) { head(); floor(); const g = ease.out(seg(t, a, a + 0.9)); fillRR(230, 1262 - 600 * g, 220, 600 * g, 16, D_D); fillRR(630, 1262 - 110 * g, 220, 110 * g, 16, D_W); text('OTHER SNACKS', 340, 560, 36, 900, D_G, 'center', 0.05); cracker(740, 1020, 0.4); dStamp('SMALL SELLER', 700, 760, t, ch(L, 1), 58, -0.05, false); } },
    { type: 'art', sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) { head(); for (let i = 0; i < 34; i++) { const at = a + i * 0.055; if (t < at) continue; const q = ease.out(seg(t, at, at + 0.45)); const x = 210 + hash(i) * 660, y = 1240 - hash(i + 20) * 420; envelope(x, 420 + (y - 420) * q, 0.8, (hash(i + 40) - 0.5) * 1.1); } dStamp('THOUSANDS', CX, 520, t, ch(L, 1), 100, -0.05, true); } },
    { type: 'art', draw(t, a, c, L) { head('NABISCO · 1997'); white(460, 560); rowsT(['"We thought', 'we were just', 'delisting', 'a cracker."'], 570, 82); text('MARK HOSBEIN, NABISCO', CX, 1090, 34, 800, D_G, 'center', 0.12); cracker(CX, 1220, 0.3, Math.sin(t * 2) * 0.1); } },
    { type: 'art', sfx: [[3, 'dding', 0.18]], draw(t, a, c, L) { head('FEBRUARY 1997'); floor(); const q = ease.out(seg(t, a, a + 1)); cracker(CX, 560 + 200 * q, 1.2, (1 - q) * 0.8); for (let i = 0; i < 4; i++) dMan(210 + i * 220, 1262, 240, D_W, { arms: 'up', run: t * 3 + i }); dStamp('COMING BACK', CX, 450, t, ch(L, 3), 84, -0.06, false); } },
    { type: 'art', draw(t, a, c, L) { floor(); rowsT(['Letters from', 'your regulars:'], 440, 80, D_W); dBig('0', 780, t, ch(L, 2), 320); const x = 330 + 470 * ease.in(seg(t, ch(L, 3), ch(L, 4) + 0.9)); dMan(x, 1262, 320, D_W, { run: t > ch(L, 3) ? t * 8 : 0 }); dStamp('NO GOODBYE', CX, 1340, t, ch(L, 4), 56, -0.04, false); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Ava', 91], ['Nina', 84], ['Pete', 43], ['Joy', 29]], msg: ['Hey Pete, been a while.', 'Want your usual?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'crownpilot', who: 'Pete', scenes: S };
})();
