// MsgHealth · onecard · Christmas: Gary Gallant and Lee VanBuskirk of New Brunswick have swapped one card since 1961 (CBC; Global News, 19 Dec 2023). Plain drawings.
(() => {
  const INK = '#000';
  const floor = () => line(120, 1262, 960, 1262, D_W, 6);
  const snow = (t, n = 45) => { for (let i = 0; i < n; i++) circle(130 + (hash(i) * 820 + Math.sin(t + i) * 24), 340 + ((hash(i + 7) * 900 + t * (40 + hash(i + 3) * 60)) % 900), 3 + hash(i + 11) * 5, D_W); };
  const card = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-150, -200, 300, 400, 14, D_W); poly([[0, -130], [-80, 30], [80, 30]], INK); poly([[0, -60], [-105, 110], [105, 110]], INK); fillRR(-18, 105, 36, 45, 4, INK); circle(0, -145, 16, INK); ctx.restore(); };
  // one signature per year, alternating Gary (odd years) and Lee (even years), 1961 to 2023
  const names = (t, at, n) => { fillRR(130, 400, 820, 820, 20, D_W); const k = Math.floor(clamp((t - at) / 1.6) * n); for (let i = 0; i < k; i++) text((i % 2 ? 'Lee ' : 'Gary ') + (1961 + i), 225 + (i % 5) * 158, 448 + Math.floor(i / 5) * 60, 28, 700, INK, 'center', 0); };
  const S = [
    { type: 'art', sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) { snow(t); const q = Math.sin(t * 2.4); card(CX + q * 260, 780, 1.25, q * 0.18); dMan(200, 1320, 300); dMan(880, 1320, 300, D_L); dStamp('RETURNED', CX, 400, t, ch(L, 3), 90, -0.08, false); } },
    { type: 'art', draw(t, a, c, L) { dHead('NEW BRUNSWICK'); floor(); dBig('1961', 500, t, ch(L, 0), 240); dMan(300, 1262, 360, D_W, { arms: 'up', run: t }); card(300 + 420 * ease.inOut(seg(t, ch(L, 2), ch(L, 4) + 0.4)), 800, 0.55, 0.1); dMan(780, 1262, 360, D_L); dStamp('AS A JOKE', CX, 1322, t, ch(L, 4), 62, -0.04, false); } },
    { type: 'art', draw(t, a, c, L) { snow(t, 25); floor(); card(780 - 480 * ease.inOut(seg(t, ch(L, 2) - 0.2, ch(L, 3) + 0.3)), 780, 0.8, -0.1); dMan(300, 1262, 340); dMan(780, 1262, 340, D_L, { arms: 'up', run: t }); dStamp('LEE 1962', CX, 440, t, ch(L, 0), 72, -0.05, false); dStamp('BACK AGAIN', CX, 1322, t, ch(L, 3), 62, 0.04, false); } },
    { type: 'art', sfx: [[4, 'dding', 0.18]], draw(t, a, c, L) { names(t, a + 0.2, 63); dStamp('62 YEARS', CX, 1300, t, ch(L, 4), 104, -0.06, true); } },
    { type: 'art', draw(t, a, c, L) { snow(t); floor(); const q = ease.inOut(seg(t, ch(L, 4), ch(L, 6) + 0.6)); dMan(200 + 440 * q, 1262, 380, D_W, { run: q > 0 && q < 0.98 ? t * 8 : 0 }); card(290 + 440 * q, 1040, 0.4, 0.12); dMan(840, 1262, 380, D_L, { arms: q > 0.9 ? 'up' : 'down' }); dStamp('NO MORE MAIL', CX, 500, t, ch(L, 2), 72, -0.06, false); dStamp('BY HAND', CX, 700, t, ch(L, 6), 90, 0.04, true); } },
    { type: 'art', sfx: [[5, 'dthud', 0.18]], draw(t, a, c, L) { dHead('2023'); names(t, a - 2, 63); dStamp('BOTH 78', CX, 640, t, ch(L, 2), 96, -0.06, true); dStamp('ALMOST FULL', CX, 900, t, ch(L, 5), 90, 0.05, true); } },
    { type: 'art', draw(t, a, c, L) { snow(t); const o = ease.out(seg(t, ch(L, 1), ch(L, 1) + 0.8)); fillRR(CX - 190 - 150 * o, 580, 190 + 150 * o, 500, 12, D_L); fillRR(CX, 580, 190 + 150 * o, 500, 12, D_W); line(CX, 580, CX, 1080, D_D, 6); dStamp('NEW ROW', CX, 830, t, ch(L, 2), 90, -0.07, true); } },
    { type: 'art', draw(t, a, c, L) { ['Your regulars', 'work the', 'same way.'].forEach((r, i) => text(r, CX, 430 + i * 116, 84, 800, D_W, 'center', 0)); floor(); dMan(320, 1262, 360); dMan(760, 1262, 360, D_G); card(320 + 440 * ease.inOut(seg(t, ch(L, 2), ch(L, 4))), 830, 0.5, 0.1); dStamp('WHO SENDS IT?', CX, 1322, t, ch(L, 4), 58, -0.03, false); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Ava', 91], ['Nina', 84], ['Lee', 42], ['Joy', 28]], msg: ['Hey Lee, you are due.', 'Want your usual?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
    { type: 'art', sfx: [[2, 'dding', 0.16]], draw(t, a, c, L) { snow(t, 80); floor(); const q = Math.sin((t - a) * 2.4); card(CX + q * 240, 800, 1.2, q * 0.16); dMan(200, 1262, 300); dMan(880, 1262, 300, D_L, { arms: 'up', run: t }); dStamp('RIGHT BACK', CX, 420, t, ch(L, 2), 86, -0.06, false); } },
  ];
  window.REEL = { name: 'onecard', who: 'Lee', scenes: S };
})();
