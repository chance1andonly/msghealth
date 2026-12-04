// MsgHealth · 1939 Montgomery Ward holiday giveaway book by copywriter Robert L. May (over 2 million). No character art, plain drawings only.
(() => {
  const card = (s, small, x, y, k, w = 780) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - 110, w, 220, 26, '#fff'); text(s, x, y - 18, fit(s, 100, w - 80, 900), 900, '#000', 'center', -0.01); text(small, x, y + 64, fit(small, 40, w - 80, 800), 800, '#000', 'center', 0.08); }); };
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, at === a + 0.15 && a < 0.5 ? -0.4 : at, 72, -0.04); };
  const floor = (y) => line(60, y, 1020, y, D_D, 8);
  const chair = (x, y, s, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-120, -330, 80, 250, 30, D_L); fillRR(-110, -110, 260, 80, 28, col); fillRR(-12, -34, 52, 110, 12, D_G); fillRR(-110, 70, 250, 52, 22, D_L); line(150, -70, 200, 10, D_G, 22); ctx.restore(); };
  const book = (x, y, s, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-90, -120, 180, 240, 12, D_W); fillRR(-90, -120, 26, 240, 8, D_G); text('FREE', 12, -30, 46, 900, '#000', 'center', 0.02); text('BOOK', 12, 28, 46, 900, '#000', 'center', 0.02); ctx.restore(); };
  const bill = (x, y, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); fillRR(-80, -45, 160, 90, 8, D_L); text('BILL', 0, 2, 44, 900, '#000', 'center', 0.08); ctx.restore(); };
  const snow = (t) => dDust(t, 60, 380, 960, 800, 60, 0.7, 70);
  const S = [
    { type: 'art', sfx: [[2, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('CHICAGO');
      dMan(CX, 1060, 520, D_W); fillRR(200, 900, 680, 50, 12, D_G); line(260, 950, 260, 1180, D_G, 24); line(820, 950, 820, 1180, D_G, 24); floor(1185);
      for (let i = 0; i < 14; i++) { const y = ((t + 0.9 + i * 0.37) * 330) % 500 + 430; bill(130 + (i * 263) % 820, Math.min(y, 880), Math.sin(i + t * 3) * 0.5); }
      stamp(t, a, [['DEEP IN DEBT'], ['REINDEER NO. 9', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('1939');
      fillRR(190, 560, 700, 610, 14, D_D); fillRR(150, 470, 780, 130, 16, D_W); text('MONTGOMERY WARD', CX, 536, fit('MONTGOMERY WARD', 66, 720, 900), 900, '#000', 'center', 0.02); [260, 470, 680].forEach((x) => fillRR(x, 660, 140, 170, 8, D_K)); fillRR(470, 930, 140, 240, 8, D_K); floor(1175); snow(t);
      const k = pop(t, ch(L, 3) - 0.1, 0.35); if (k > 0) xf(CX, 960, clamp(k), 0, () => book(CX, 960, 1.35, -0.08));
      stamp(t, a, [['HOLIDAY SHOPPERS'], ['GIVE THEM ONE', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[1, 'dcount', 0.18]], draw(t, a, c, L) {
      dHead('THAT CHRISTMAS');
      for (let i = 0; i < 20; i++) { const k = pop(t, a + 0.1 + i * 0.05, 0.25); if (k > 0) { const x = 190 + (i % 5) * 175, y = 640 + Math.floor(i / 5) * 160; xf(x, y, clamp(k), 0, () => book(x, y, 0.58, Math.sin(i * 9) * 0.1)); } }
      card('2 MILLION+', 'GIVEN AWAY', CX, 460, pop(t, ch(L, 1) - 0.1, 0.35), 760);
      stamp(t, a, [['IT SPREAD'], ['STILL COMES BACK', ch(L, 3)]]);
    } },
    { type: 'art', noWhoosh: true, draw(t, a, c, L) {
      dHead('YOUR SHOP');
      floor(1180); chair(330, 1055, 1.15); snow(t);
      const away = ease.inOut(seg(t, a + 0.2, ch(L, 2) + 0.3));
      dMan(lerp(520, 930, away), 1175, 450, D_W, { run: away > 0 && away < 1 ? t * 6 : 0 });
      card(t > ch(L, 3) - 0.1 ? 'JANUARY?' : 'DECEMBER', t > ch(L, 3) - 0.1 ? 'WHO COMES BACK' : 'EVERY CHAIR FULL', CX, 560, pop(t, a + 0.1, 0.35), 760);
      stamp(t, a, [['THE RUSH ENDS'], ['BRING THEM BACK', ch(L, 3)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'rudolph', who: 'Marcus', scenes: S };
})();
