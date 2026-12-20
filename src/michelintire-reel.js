// MsgHealth · michelintire · True story: Michelin's first guide, 1900, about 35,000 free copies to sell more tires; copies found propping up a workbench; charged 7 francs (Wikipedia Guide Michelin, Belles and Gals). Own drawings.
(() => {
  const ground = (y = 1200) => line(120, y, 960, y, D_W, 6);
  const tire = (x, y, r, rot = 0) => { circle(x, y, r, D_W); circle(x, y, r * 0.62, '#000'); circle(x, y, r * 0.2, D_W); for (let i = 0; i < 8; i++) { const a = rot + i * Math.PI / 4; line(x + Math.cos(a) * r * 0.25, y + Math.sin(a) * r * 0.25, x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, D_W, 6); } };
  const book = (x, y, w, h, k = 1) => { fillRR(x - w / 2, y - h / 2, w, h, 8, D_W); strokeRR(x - w / 2, y - h / 2, w, h, 8, D_G, 4); line(x - w / 2 + 16, y - h / 2, x - w / 2 + 16, y + h / 2, D_G, 4); text('GUIDE', x + 6, y + 8, w * 0.2, 900, '#000', 'center', 0.05); };
  const car = (x, y, s, t) => { fillRR(x - 120 * s, y - 90 * s, 240 * s, 60 * s, 14, D_W); fillRR(x - 60 * s, y - 140 * s, 120 * s, 56 * s, 14, D_W); tire(x - 70 * s, y - 24 * s, 34 * s, t * 6); tire(x + 70 * s, y - 24 * s, 34 * s, t * 6); };
  const S = [
    { type: 'art', sfx: [[0, 'dglitch', 0.15]], draw(t, a, c, L) { dHead('FRANCE, 1900'); tire(CX, 800, 300, t * 2.2); dStamp('A FREE BOOK', CX, 560, t, ch(L, 1) - 0.05, 66, -0.05, true); dStamp('TO WEAR OUT TIRES', CX, 1150, t, ch(L, 2) - 0.05, 56, 0.03, false); } },
    { type: 'art', sfx: [[2, 'dding', 0.14]], draw(t, a, c, L) { dHead('THE FIRST GUIDE'); for (let i = 0; i < 12; i++) { const k = dIn(t, 0.1 + i * 0.05, 0.25); if (k > 0) withFade(k, () => book(210 + (i % 4) * 220, 1280 - Math.floor(i / 4) * 150, 150, 110)); } dBig('35,000', 560, t, ch(L, 2) - 0.1, 260); dStamp('GIVEN AWAY FREE', CX, 1260, t, ch(L, 3) - 0.05, 56, -0.04, true); } },
    { type: 'art', draw(t, a, c, L) { dHead('THE PLAN'); ground(1100); const x = ((t * 140) % 1300) - 100; car(x, 1100, 1.5, t); dStamp('MAPS', 300, 560, t, ch(L, 0) - 0.05, 56, -0.05, false); dStamp('A REASON TO DRIVE', CX, 740, t, ch(L, 2) - 0.05, 60, 0.03, true); dStamp('MORE MILES = MORE TIRES', CX, 930, t, ch(L, 3) - 0.05, 46, -0.03, false); } },
    { type: 'art', sfx: [[2, 'dthud', 0.14]], draw(t, a, c, L) { dHead('THE WORKBENCH'); ground(1250); fillRR(150, 900, 780, 40, 8, D_W); fillRR(180, 940, 36, 310, 4, D_W); book(850, 1190, 120, 100); line(850 - 40, 1140, 850 + 40, 1140, D_G, 3); fillRR(850 - 20, 940, 40, 200, 4, D_W); dStamp('PROPPING IT UP', CX, 560, t, ch(L, 2) - 0.05, 62, -0.04, true); dStamp('FREE = NOT VALUED', CX, 720, t, ch(L, 3) - 0.05, 56, 0.03, false); } },
    { type: 'art', sfx: [[2, 'dcash', 0.14]], draw(t, a, c, L) { dHead('THE FIX'); dBig('7 FRANCS', 640, t, ch(L, 1) - 0.1, 220); dStamp('NOW THEY READ IT', CX, 940, t, ch(L, 3) - 0.05, 62, -0.04, true); book(CX, 1180, 260, 190); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dana', 92], ['Marcus', 88], ['Jules', 41], ['Kim', 30]], msg: ['Jules, your chair is open.', 'Come back this week?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'michelintire', who: 'Jules', scenes: S };
})();
