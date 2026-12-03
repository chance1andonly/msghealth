// MsgHealth · klondike (Quaker Oats 1955: 21 million Yukon deeds, one square inch each, never registered, land back to Canada 1965 over $37.20 unpaid tax) · black/white story reel. Plain drawings only, no logos.
(() => {
  const card = (s, small, x, y, k, w = 780) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - 110, w, 220, 26, '#fff'); text(s, x, y - 18, fit(s, 100, w - 80, 900), 900, '#000', 'center', -0.01); text(small, x, y + 64, fit(small, 40, w - 80, 800), 800, '#000', 'center', 0.08); }); };
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, at === a + 0.15 && a < 0.5 ? -0.4 : at, 72, -0.04); };
  const floor = (y) => line(60, y, 1020, y, D_D, 8);
  const chair = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-120, -330, 80, 250, 30, D_L); fillRR(-110, -110, 260, 80, 28, D_W); fillRR(-12, -34, 52, 110, 12, D_G); fillRR(-110, 70, 250, 52, 22, D_L); line(150, -70, 200, 10, D_G, 22); ctx.restore(); };
  const bubbleBox = (x, y, w, h, s, k, size = 60) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - h / 2, w, h, 40, '#fff'); poly([[x - 60, y + h / 2 - 4], [x - 110, y + h / 2 + 60], [x + 10, y + h / 2 - 4]], '#fff'); text(s, x, y + 4, fit(s, size, w - 60, 900), 900, '#000', 'center', 0); }); };
  const box = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-160, -440, 320, 440, 18, D_W); text('CEREAL', 0, -350, 68, 900, '#000', 'center', 0.06); circle(0, -160, 105, D_D); ctx.beginPath(); ctx.arc(0, -178, 105, 0, Math.PI); ctx.fillStyle = D_L; ctx.fill(); [-50, -5, 45].forEach((dx, i) => circle(dx, -190 - (i % 2) * 22, 26, D_G)); ctx.restore(); };
  const deed = (x, y, s, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-230, -150, 460, 300, 14, D_W); strokeRR(-212, -132, 424, 264, 10, '#000', 6); text('DEED', 0, -70, 80, 900, '#000', 'center', 0.16); text('YUKON, CANADA', 0, 8, 34, 800, '#000', 'center', 0.1); text('1 SQUARE INCH', 0, 70, 40, 900, '#000', 'center', 0.06); ctx.restore(); };
  const hills = (y) => { poly([[60, y], [320, y - 300], [520, y - 90], [720, y - 380], [1020, y]], D_D); poly([[665, y - 313], [720, y - 380], [785, y - 300], [725, y - 320]], D_W); floor(y); };
  const S = [
    { type: 'art', sfx: [[4, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('A CEREAL COMPANY');
      hills(1100); box(CX, 1000, 1.05);
      card('21,000,000', 'LAND DEEDS', CX, 440, pop(t, ch(L, 3) - 0.15, 0.35), 760);
      stamp(t, a, [['FREE LAND?'], ['FOR REAL', ch(L, 3)]]);
    } },
    { type: 'art', draw(t, a, c, L) {
      dHead('QUAKER OATS, 1955');
      floor(1170); box(CX, 1165, 1.1);
      const k = ease.out(seg(t, ch(L, 3) - 0.3, ch(L, 3) + 0.5));
      if (k > 0) deed(CX, lerp(900, 540, k), 0.4 + 0.7 * k, -0.06);
      stamp(t, a, [['IN EVERY BOX']]);
    } },
    { type: 'art', sfx: [[2, 'dknock', 0.18]], draw(t, a, c, L) {
      dHead('YOUR LAND');
      const k = pop(t, ch(L, 2) - 0.15, 0.35);
      line(250, 900, 830, 900, D_D, 6); fillRR(CX - 55, 780, 110, 110, 4, D_W);
      line(CX - 55, 940, CX + 55, 940, D_G, 8); line(CX - 55, 915, CX - 55, 965, D_G, 8); line(CX + 55, 915, CX + 55, 965, D_G, 8); text('1 INCH', CX, 1020, 54, 900, D_W, 'center', 0.08);
      if (k > 0) deed(CX, 520, 0.95 * clamp(k), 0.05);
      stamp(t, a, [['ONE SQUARE INCH'], ['PEOPLE LOVED IT', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('ONE PROBLEM');
      deed(CX, 700, 1.7, -0.04);
      if (t > ch(L, 2) - 0.1) dStamp('NOT REGISTERED', CX, 920, t, ch(L, 2) - 0.1, 70, -0.14, true);
      stamp(t, a, [['THE CATCH'], ['YOU OWN NOTHING', ch(L, 4)]]);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('THE YUKON, 1965');
      hills(1100);
      card('UNPAID', 'PROPERTY TAX', CX, 520, pop(t, ch(L, 1) - 0.15, 0.35), 640);
      stamp(t, a, [['NOBODY PAID'], ['LAND GONE', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[1, 'dcash', 0.2]], draw(t, a, c, L) {
      dHead('THE BILL');
      card('$37.20', 'BACK TAXES', CX, 600, pop(t, a + 0.1, 0.35), 760);
      [0, 1, 2, 3, 4].forEach((i) => { const k = pop(t, ch(L, 2) + i * 0.18, 0.3); if (k > 0) { const x = 220 + i * 160, y = 960 + (i % 2) * 90; xf(x, y, clamp(k), 0, () => { fillRR(x - 85, y - 55, 170, 110, 8, D_L); line(x - 85, y - 55, x, y + 8, '#000', 5); line(x + 85, y - 55, x, y + 8, '#000', 5); }); } });
      stamp(t, a, [['THAT’S IT?'], ['LETTERS FOR DECADES', ch(L, 3)]]);
    } },
    { type: 'art', noWhoosh: true, draw(t, a, c, L) {
      dHead('YOUR SHOP');
      floor(1180); chair(330, 1055, 1.15);
      const away = ease.inOut(seg(t, ch(L, 2) - 0.2, ch(L, 4) + 0.5));
      dMan(lerp(600, 930, away), 1175, 450, D_W, { run: away > 0 && away < 1 ? t * 6 : 0 });
      card(t > ch(L, 3) - 0.1 ? 'NO TEXT' : 'REGULAR', t > ch(L, 3) - 0.1 ? 'NO FOLLOW-UP' : 'ON YOUR CLIENT LIST', CX, 560, pop(t, a + 0.1, 0.35), 760);
      stamp(t, a, [['YOUR LAND'], ['SLIPPING AWAY', ch(L, 2)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'klondike', who: 'Marcus', scenes: S };
})();
