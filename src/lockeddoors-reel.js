// MsgHealth · lockeddoors · Starbucks closed its US stores for barista retraining, 26 Feb 2008 (NBC, ABC, NPR; door note and $6M from Howard Schultz, "Onward", excerpted by NPR). Plain drawings, no logos.
(() => {
  const INK = '#000';
  const floor = () => line(120, 1262, 960, 1262, D_W, 6);
  const rowsT = (rows, y, size = 60, col = D_W) => rows.forEach((r, i) => text(r, CX, y + i * size * 1.35, fit(r, size, 800), 800, col, 'center', 0));
  const door = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-230, -620, 460, 620, 14, D_D); line(0, -620, 0, 0, D_W, 8); strokeRR(-230, -620, 460, 620, 14, D_W, 10); circle(-34, -300, 16, D_W); circle(34, -300, 16, D_W); ctx.restore(); };
  const lock = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ring(0, -60, 62, D_W, 28); fillRR(-100, -60, 200, 160, 24, D_W); circle(0, 6, 24, INK); fillRR(-9, 10, 18, 46, 4, INK); ctx.restore(); };
  const cup = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-90, -200], [90, -200], [64, 20], [-64, 20]], D_W); fillRR(-104, -232, 208, 40, 14, D_L); fillRR(-72, -120, 144, 60, 6, D_D); ctx.restore(); };
  const crowd = (t, y, h) => [200, 370, 710, 880].forEach((x, i) => dMan(x, y, h - i % 2 * 30, i % 2 ? D_L : D_W, { arms: Math.sin(t * 5 + i * 2) > 0.4 ? 'up' : 'down' }));
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.22]], draw(t, a, c, L) { floor(); door(CX, 1262, 1.1); lock(CX, 900 + Math.sin(t * 9) * 5, 1.0); crowd(t, 1330, 300); dStamp('LOCKED OUT', CX, 420, t, ch(L, 1), 100, -0.08, false); } },
    { type: 'art', sfx: [[4, 'dthud', 0.2]], draw(t, a, c, L) { dHead('FEBRUARY 2008'); dBig('5:30', 500, t, ch(L, 1), 240); for (let i = 0; i < 24; i++) { const x = 190 + (i % 6) * 140, y = 760 + Math.floor(i / 6) * 120, off = t > ch(L, 3) + i * 0.03; fillRR(x - 50, y - 40, 100, 90, 10, off ? D_D : D_W); poly([[x - 60, y - 40], [x, y - 78], [x + 60, y - 40]], off ? D_D : D_W); } dStamp('7,000 CLOSED', CX, 1310, t, ch(L, 4), 74, -0.05, false); } },
    { type: 'art', draw(t, a, c, L) { floor(); door(CX, 1262, 1.35); fillRR(250, 520, 580, 330, 24, '#fff'); rowsT(['"We\'re taking', 'time to perfect', 'our espresso."'], 605, 58, INK); lock(CX, 1060, 0.7); } },
    { type: 'art', sfx: [[4, 'dding', 0.16]], draw(t, a, c, L) { floor(); const q = ease.out(seg(t, a, ch(L, 1))); line(160, 520, 400, 620, D_G, 14); line(400, 620, 600, 560 + 0 * q, D_G, 14); line(600, 560, 920, 560 + 300 * q, D_W, 14); text('SALES', 220, 450, 44, 900, D_G, 'center', 0.14); cup(330, 1230, 1.0); cup(750, 1230, 1.0); dStamp('99¢', CX, 960, t, ch(L, 4), 150, -0.07, true); } },
    { type: 'art', draw(t, a, c, L) { dHead('THE BILL'); floor(); dBig('$6M', 600, t, ch(L, 4), 340); lock(CX, 1120 - Math.sin(t * 3) * 10, 0.9); dStamp('HIS OWN COUNT', CX, 830, t, ch(L, 1), 58, -0.04, false); } },
    { type: 'art', sfx: [[5, 'dding', 0.18]], draw(t, a, c, L) { floor(); [0, 1, 2, 3, 4].forEach((i) => { const at = ch(L, 5) + i * 0.18, h = 120 + i * 120, k = ease.out(seg(t, at, at + 0.4)); if (k > 0) fillRR(190 + i * 150, 1262 - h * k, 110, h * k, 10, D_W); }); text('QUALITY SCORES', CX, 440, 56, 900, D_W, 'center', 0.1); dStamp('3 HOURS', CX, 580, t, ch(L, 1), 90, -0.06, false); cup(280, 960, 0.8); } },
    { type: 'art', draw(t, a, c, L) { rowsT(['Catch them', 'drifting.'], 470, 110); floor(); dMan(300, 1262, 380, D_W, { arms: 'up', run: t * 2 }); const x = 520 + 340 * ease.in(seg(t, ch(L, 1), ch(L, 4) + 0.6)); dMan(x, 1262, 340, D_G, { run: t * 6 }); dStamp('STILL OPEN', CX, 780, t, ch(L, 2), 66, -0.05, false); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Ava', 91], ['Nina', 84], ['Theo', 39], ['Joy', 27]], msg: ['Hey Theo, been a while.', 'Want your usual?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
    { type: 'art', sfx: [[2, 'dthud', 0.16]], draw(t, a, c, L) { floor(); door(CX, 1262, 1.1); lock(CX, 900, 1.0); crowd(t, 1330, 300); dStamp('TEXT INSTEAD', CX, 420, t, ch(L, 2), 86, -0.06, false); } },
  ];
  window.REEL = { name: 'lockeddoors', who: 'Theo', scenes: S };
})();
