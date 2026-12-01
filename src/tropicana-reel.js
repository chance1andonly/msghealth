// MsgHealth · tropicana (2009: Tropicana swaps the orange-and-straw carton for a glass of juice, a redesign reportedly costing $35 million; unit sales fall 20 percent Jan 1 to Feb 22 and the old look comes back) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const fruit = (x, y, r) => { circle(x, y, r, D_G); ring(x, y, r, '#000', Math.max(4, r * 0.05)); for (let i = 0; i < 22; i++) circle(x + (hash(i) - 0.5) * r * 1.3, y + (hash(i + 30) - 0.5) * r * 1.3, r * 0.028, D_D); poly([[x, y - r * 0.92], [x + r * 0.55, y - r * 1.25], [x + r * 0.4, y - r * 0.82]], D_D); line(x + r * 0.15, y - r * 0.3, x + r * 0.8, y - r * 1.18, '#000', r * 0.2); line(x + r * 0.15, y - r * 0.3, x + r * 0.8, y - r * 1.18, D_W, r * 0.11); };
  const glass = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-80, -130], [80, -130], [58, 130], [-58, 130]], D_L); poly([[-72, -70], [72, -70], [56, 118], [-56, 118]], D_G); line(-80, -130, 80, -130, '#000', 8); ctx.restore(); };
  // a juice carton, centre (x, y), about 340 x 560 at s = 1; art: 'fruit' | 'glass' | ''
  const carton = (x, y, s = 1, art = 'fruit', o = {}) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-170, -200], [-120, -290], [120, -290], [170, -200]], o.top || D_L); fillRR(-60, -322, 120, 40, 8, D_G); fillRR(-170, -200, 340, 480, 14, o.body || D_W); strokeRR(-170, -200, 340, 480, 14, '#000', 5);
    if (o.name !== '') text(o.name || 'ORANGE', 0, -140, 52, 900, '#000', 'center', 0.04); if (o.name2) text(o.name2, 0, -82, 46, 900, '#000', 'center', 0.04); if (!o.name) text('JUICE', 0, -82, 52, 900, '#000', 'center', 0.14);
    if (art === 'fruit') fruit(0, 110, 118); else if (art === 'glass') glass(0, 105, 1.05); ctx.restore(); };
  const shopper = (t, i, y, col) => { const x = ((t * (150 + i * 18) + i * 260) % 1400) - 160; dMan(x, y, 300, col, { run: t * 11 + i }); return x; };
  const S = [
    { type: 'art', sfx: [[3, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('THE CARTON');
      const k = ease.back(seg(t, -0.2, 0.3)), sw = ease.inOut(seg(t, ch(L, 1) - 0.1, ch(L, 1) + 0.35));
      xf(CX, 710, 0.92 + 0.08 * clamp(k, 0, 1.1), 0, () => { carton(CX - 225 * sw, 710, 0.98 - 0.13 * sw, 'fruit'); if (sw > 0) withFade(sw, () => carton(CX + lerp(700, 225, sw), 710, 0.85, 'glass')); });
      dStamp('ONE PICTURE', CX, 1125, t, -0.4, 92, -0.04, true);
      dStamp(t > ch(L, 2) - 0.1 ? 'SALES -20%' : 'CHANGED', CX, 1315, t, t > ch(L, 2) - 0.1 ? ch(L, 2) - 0.1 : -0.4, 112, 0.02);
    } },
    { type: 'art', sfx: [[2, 'dwhooshsoft', 0.2], [4, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('2009');
      carton(CX, 790, 1.35, '');
      const out = ease.in(seg(t, ch(L, 2) - 0.1, ch(L, 2) + 0.7)), inn = ease.out(seg(t, ch(L, 4) - 0.25, ch(L, 4) + 0.3));
      if (out < 1) { ctx.save(); ctx.translate(CX + out * 800, 940 - Math.sin(out * 2.2) * 260); ctx.rotate(out * 5); fruit(0, 0, 160); ctx.restore(); }
      if (inn > 0) withFade(inn, () => glass(CX, lerp(560, 930, inn), 1.42));
      dStamp(t > ch(L, 4) - 0.1 ? 'A GLASS OF JUICE' : t > ch(L, 2) - 0.1 ? 'BYE, ORANGE' : 'NEW LOOK', CX, 1320, t, t > ch(L, 4) - 0.1 ? ch(L, 4) - 0.1 : t > ch(L, 2) - 0.1 ? ch(L, 2) - 0.1 : a + 0.1, 78, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('THE BILL');
      for (let s = 0; s < 5; s++) { const n = 4 + ((s * 3) % 5); for (let i = 0; i < n; i++) { const e = pop(t, a + 0.1 + s * 0.12 + i * 0.07, 0.2); if (e <= 0) continue; const x = 190 + s * 175, y = 1110 - i * 46; xf(x, y, clamp(e), 0, () => { fillRR(x - 78, y - 20, 156, 40, 8, i % 2 ? D_L : D_W); circle(x, y, 13, D_D); }); } }
      const k = ease.out(seg(t, ch(L, 2) - 0.2, ch(L, 2) + 0.7)); if (t > ch(L, 2) - 0.2) { dNum('$' + Math.round(35 * k), 520, 260); withFade(seg(t, ch(L, 3) - 0.1, ch(L, 3) + 0.2), () => text('MILLION', CX, 690, 92, 900, D_L, 'center', 0.12)); }
      else glass(CX, 560, 1.2);
      dStamp('REPORTEDLY', CX, 1320, t, ch(L, 1) - 0.05, 94, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('THE JUICE AISLE');
      for (let r = 0; r < 2; r++) { const y = 520 + r * 300; for (let i = 0; i < 6; i++) carton(135 + i * 162, y, 0.36, '', { body: D_L, top: D_G, name: '' }); line(40, y + 112, 1040, y + 112, D_W, 14); }
      for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) glass(135 + i * 162, 560 + r * 300, 0.34);
      ground(1230); dMan(CX, 1226, 330, D_W);
      [[390, 970], [CX, 870], [690, 970]].forEach(([x, y], i) => { const e = pop(t, ch(L, 1) + i * 0.25, 0.3); if (e > 0) xf(x, y, clamp(e), 0, () => { circle(x, y, 52, '#000'); ring(x, y, 52, D_W, 6); text('?', x, y + 4, 70, 900, D_W, 'center', 0); }); });
      dStamp(t > ch(L, 3) - 0.1 ? 'CHEAP STORE BRAND?' : 'WHERE’S MINE?', CX, 1325, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : a + 0.2, 70, -0.04);
    } },
    { type: 'art', sfx: [[4, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('THE QUIET ONES'); ground(1150);
      [[260, 470], [CX, 520], [820, 460]].forEach(([x, y], i) => { const e = pop(t, a + 0.1 + i * 0.2, 0.3); if (e > 0) xf(x, y, clamp(e), 0, () => { env(x - 105, y - 65, 210, 130, D_W); }); });
      withFade(seg(t, a + 0.5, a + 0.8), () => text('SOME COMPLAINED', CX, 650, 50, 800, D_G, 'center', 0.12));
      const f = seg(t, ch(L, 1) - 0.1, ch(L, 1) + 0.4); if (f > 0) withFade(f, () => { for (let i = 0; i < 5; i++) { const x = shopper(t, i, 1146, i % 2 ? D_L : D_W); if (t > ch(L, 3) - 0.1) carton(x + 80, 1010, 0.2, 'fruit', { name: '' }); } });
      dStamp(t > ch(L, 4) - 0.1 ? 'ANOTHER CARTON' : t > ch(L, 1) - 0.1 ? 'NOT A WORD' : 'THE LOUD ONES', CX, 1320, t, t > ch(L, 4) - 0.1 ? ch(L, 4) - 0.1 : t > ch(L, 1) - 0.1 ? ch(L, 1) - 0.1 : a + 0.15, 84, -0.04);
    } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dding', 0.14], [3, 'dcheck', 0.14]], draw(t, a, c, L) {
      dHead('MEANWHILE');
      const e1 = pop(t, ch(L, 0), 0.35), e2 = pop(t, ch(L, 1) - 0.05, 0.35);
      if (e1 > 0) xf(290, 820, clamp(e1), 0, () => carton(290, 830, 1.0, 'fruit', { name: 'MINUTE', name2: 'MAID' }));
      if (e2 > 0) xf(790, 820, clamp(e2), 0, () => carton(790, 830, 1.0, 'fruit', { name: 'FLORIDA’S', name2: 'NATURAL' }));
      for (let i = 0; i < 14; i++) { const k = ((t - ch(L, 2) + 0.4) * 0.8 + hash(i)) % 1; if (t < ch(L, 2) - 0.2) continue; const x = (i % 2 ? 790 : 290) + (hash(i + 4) - 0.5) * 260, y = lerp(360, 520, k); circle(x, y, 26, D_W); text('$', x, y + 2, 34, 900, '#000', 'center', 0); }
      dStamp('THEY GOT PAID', CX, 1320, t, ch(L, 2) - 0.1, 94, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.18], [3, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('UNDER 2 MONTHS');
      if (t < ch(L, 2) - 0.15) { const hs = [430, 395, 372, 360, 352, 344, 344]; ground(1110); hs.forEach((h, i) => { const k = ease.out(seg(t, a + 0.1 + i * 0.12, a + 0.5 + i * 0.12)); const hh = h * 1.08 * (i > 1 ? 1 - Math.min(0.2, (i - 1) * 0.04) : 1) * k; if (hh > 4) fillRR(130 + i * 122, 1108 - hh, 88, hh, 12, i > 3 ? D_G : D_W); }); dBig('-20%', 490, t, a + 0.5, 150);
        dStamp('WHITE FLAG', CX, 1320, t, ch(L, 1) - 0.05, 94, -0.04); }
      else { const e = pop(t, ch(L, 2) - 0.15, 0.4); for (let i = 0; i < 14; i++) { const an = (i / 14) * Math.PI * 2 + t * 0.2; line(CX + Math.cos(an) * 340, 760 + Math.sin(an) * 340, CX + Math.cos(an) * 410, 760 + Math.sin(an) * 410, D_D, 14); } xf(CX, 790, clamp(e), 0, () => carton(CX, 800, 1.2, 'fruit'));
        dStamp('THE ORANGE IS BACK', CX, 1320, t, ch(L, 3) - 0.1, 74, -0.04); }
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('YOUR SHOP'); ground();
      const chair = (x, col) => { fillRR(x - 165, 780, 74, 230, 30, col); fillRR(x - 140, 940, 270, 90, 30, col); fillRR(x - 20, 1025, 52, 130, 14, D_G); fillRR(x - 105, 1150, 220, 62, 26, col); };
      chair(300, D_L); chair(800, D_D);
      const k = ease.inOut(seg(t, ch(L, 0), ch(L, 3) + 0.2)); dMan(lerp(330, 780, k), 1215, 400, D_W, { run: k < 1 ? k * 18 : 0 });
      withFade(1 - seg(t, ch(L, 2) - 0.2, ch(L, 2)), () => text('NO COMPLAINT', CX, 520, 70, 900, D_G, 'center', 0.1));
      const e = pop(t, ch(L, 2) - 0.1, 0.35); if (e > 0) xf(CX, 520, clamp(e), 0, () => { fillRR(250, 440, 580, 160, 40, D_K); strokeRR(250, 440, 580, 160, 40, D_G, 5); text('0 new messages', CX, 522, 56, 800, D_W, 'center', 0); });
      dStamp(t > ch(L, 3) - 0.1 ? 'ANOTHER CHAIR' : 'THEY LEAVE QUIET', CX, 1320, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : ch(L, 1) - 0.1, 78, -0.04);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Kev', 94], ['Amara', 86], ['Marcus', 41], ['Sam', 27]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'tropicana', who: 'Marcus', scenes: S };
})();
