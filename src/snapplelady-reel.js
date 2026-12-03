// MsgHealth · snapplelady (Quaker paid $1.7B for Snapple in 1994, sold it for $300M 27 months later; analyst put the loss near $1.6M a day; Wendy Kaufman, the Snapple Lady, answered fan mail, was dropped, brought back by Triarc) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const card = (s, small, x, y, k, w = 780) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - 110, w, 220, 26, '#fff'); text(s, x, y - 18, fit(s, 100, w - 80, 900), 900, '#000', 'center', -0.01); text(small, x, y + 64, fit(small, 40, w - 80, 800), 800, '#000', 'center', 0.08); }); };
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, at === a + 0.15 && a < 0.5 ? -0.4 : at, 72, -0.04); };
  const floor = (y) => line(60, y, 1020, y, D_D, 8);
  const chair = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-120, -330, 80, 250, 30, D_L); fillRR(-110, -110, 260, 80, 28, D_W); fillRR(-12, -34, 52, 110, 12, D_G); fillRR(-110, 70, 250, 52, 22, D_L); line(150, -70, 200, 10, D_G, 22); ctx.restore(); };
  const bubbleBox = (x, y, w, h, s, k, size = 60) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - h / 2, w, h, 40, '#fff'); poly([[x - 60, y + h / 2 - 4], [x - 110, y + h / 2 + 60], [x + 10, y + h / 2 - 4]], '#fff'); text(s, x, y + 4, fit(s, size, w - 60, 900), 900, '#000', 'center', 0); }); };
  const bottle = (x, y, s, rot = 0, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    fillRR(-34, -420, 68, 50, 10, D_G); poly([[-30, -375], [30, -375], [95, -280], [-95, -280]], col); fillRR(-95, -290, 190, 290, 30, col); fillRR(-95, -210, 190, 130, 4, '#000'); text('ICED', 0, -170, 40, 900, '#fff', 'center', 0.04); text('TEA', 0, -120, 48, 900, '#fff', 'center', 0.04); ctx.restore(); };
  const mail = (t, a, n, x0, y0, w, h) => { for (let i = 0; i < n; i++) { const e = pop(t, a + i * 0.05, 0.3); if (e > 0) { const x = x0 + hash(i + 2) * w, y = y0 + hash(i + 31) * h; xf(x + 55, y + 35, clamp(e), 0, () => env(x, y, 110, 70, '#ffffff')); } } };
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('THE DAILY LOSS');
      floor(900); bottle(300, 895, 1.05, -0.06, D_L); bottle(CX, 895, 1.2); bottle(780, 895, 1.05, 0.06, D_L);
      card('$1.6M', 'LOST A DAY · ESTIMATE', CX, 1120, 1);
      stamp(t, a, [['ON ICED TEA'], ['EVERY DAY', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('1994');
      floor(900); bottle(CX, 895, 1.35);
      card('$1.7B', 'QUAKER OATS BUYS SNAPPLE', CX, 1140, pop(t, ch(L, 2) - 0.15, 0.35));
      stamp(t, a, [['SOLD TO QUAKER'], ['BIG MONEY', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[3, 'dding', 0.14]], draw(t, a, c, L) {
      dHead('MEET WENDY');
      floor(1180); dMan(CX, 1175, 520, D_W, { arms: t > ch(L, 4) - 0.1 ? 'up' : 'down' });
      mail(t, ch(L, 3) - 0.15, 22, 90, 400, 790, 190); mail(t, ch(L, 3) + 0.2, 8, 70, 800, 190, 280); mail(t, ch(L, 3) + 0.5, 8, 710, 800, 190, 280);
      stamp(t, a, [['SHIPPING DEPT.'], ['ANSWERS FAN MAIL', ch(L, 2)], ['PEOPLE LOVE HER', ch(L, 4)]]);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('UNDER QUAKER');
      floor(1180);
      const out = ease.inOut(seg(t, ch(L, 1) - 0.1, ch(L, 2) + 0.2));
      dMan(lerp(540, 930, out), 1175, 400, D_G, { run: out > 0 && out < 1 ? t * 6 : 0 });
      mail(t, a - 1, 16, 130, 560, 520, 150);
      dStamp('STOP ANSWERING', CX, 520, t, ch(L, 3) - 0.1, 90, -0.08);
      stamp(t, a, [['NEW OWNERS'], ['WENDY IS OUT', ch(L, 1)], ['WHAT THE HELL', ch(L, 5)]]);
    } },
    { type: 'art', sfx: [[4, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('27 MONTHS LATER');
      [[674, '1994'], [600, ''], [550, '1996']].forEach(([v, y], i) => { const k = ease.out(seg(t, a + i * 0.35, a + i * 0.35 + 0.6)), h = (v - 400) * 1.6 * k; fillRR(250 + i * 220, 880 - h, 140, h, 14, [D_W, D_L, D_G][i]); if (y) text(y, 320 + i * 220, 935, 40, 800, D_W, 'center', 0.08); });
      text('SALES', CX, 400, 44, 900, D_G, 'center', 0.2);
      card('$300M', 'SALE PRICE · PAID $1.7B', CX, 1130, pop(t, ch(L, 4) - 0.15, 0.35));
      stamp(t, a, [['SALES SINK'], ['DUMPED', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('NEW OWNERS');
      floor(900); const k = ease.out(seg(t, a, ch(L, 1) + 0.4));
      dMan(lerp(990, 340, k), 895, 430, D_W, { run: k < 1 ? t * 6 : 0, arms: k >= 1 ? 'up' : 'down' }); bottle(760, 895, 1.1);
      card('ABOUT $1B', 'SOLD AGAIN LATER', CX, 1130, pop(t, ch(L, 3) - 0.2, 0.35));
      stamp(t, a, [['WENDY IS BACK'], ['WORTH MORE', ch(L, 2)]]);
    } },
    { type: 'art', noWhoosh: true, draw(t, a, c, L) {
      dHead('YOUR SHOP');
      floor(1180); chair(300, 1055, 1.15); dMan(820, 1175, 440, D_G);
      bubbleBox(660, 560, 640, 170, 'You open Friday?', pop(t, ch(L, 1) - 0.1, 0.35), 58);
      bubbleBox(420, 745, 560, 150, 'Got you at 2.', pop(t, ch(L, 3) - 0.1, 0.35), 58);
      stamp(t, a, [['HE TEXTS YOU'], ['ANSWER HIM', ch(L, 2)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'snapplelady', who: 'Marcus', scenes: S };
})();
