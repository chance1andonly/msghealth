// MsgHealth · twinkierush (Nov 2012: Hostess says it is closing, a box of about $5 is relisted, three for $300; one buyer goes to Walgreens, Target and a grocery store) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  // a plain snack cake box, centre (x, y), scale s
  const box = (x, y, s, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-90, -62, 180, 124, 14, col); strokeRR(-90, -62, 180, 124, 14, '#000', 5); fillRR(-62, -22, 124, 46, 23, '#000'); fillRR(-52, -13, 104, 28, 14, D_G); text('SNACK CAKES', 0, -42, 21, 900, '#000', 'center', 0.04); text('10 PACK', 0, 45, 19, 800, '#000', 'center', 0.08); ctx.restore(); };
  // shelves of boxes; gone = share already taken
  const shelves = (y0, gone = 0, rows = 3) => { for (let r = 0; r < rows; r++) { const y = y0 + r * 175; line(70, y + 66, 1010, y + 66, D_G, 12); for (let i = 0; i < 5; i++) if (hash(r * 5 + i + 3) >= gone) box(170 + i * 185, y, 0.9, [D_W, D_L, D_W][r % 3]); } };
  const tag = (s, x, y, scale, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(scale, scale); poly([[-190, 0], [-130, -80], [190, -80], [190, 80], [-130, 80]], '#fff'); circle(-135, 0, 17, '#000'); text(s, 38, 4, fit(s, 110, 250, 900), 900, '#000', 'center', -0.02); ctx.restore(); };
  const store = (x, y, s, name, lit) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-135, -190, 270, 190, 8, lit ? D_W : D_D); fillRR(-150, -250, 300, 70, 10, lit ? '#fff' : D_G); text(name, 0, -213, fit(name, 40, 270, 900), 900, '#000', 'center', 0.02); fillRR(-40, -110, 80, 110, 4, '#000'); fillRR(-115, -150, 55, 70, 4, '#000'); fillRR(60, -150, 55, 70, 4, '#000'); ctx.restore(); };
  const chair = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-120, -330, 80, 250, 30, D_L); fillRR(-110, -110, 260, 80, 28, D_W); fillRR(-12, -34, 52, 110, 12, D_G); fillRR(-110, 70, 250, 52, 22, D_L); line(150, -70, 200, 10, D_G, 22); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[2, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('NOVEMBER 2012');
      [[320, 590, -0.08], [760, 590, 0.08], [CX, 880, 0.02]].forEach(([x, y, r], i) => xf(x, y, 1, 0, () => { ctx.save(); ctx.translate(x, y + Math.sin(t * 2.4 + i * 2) * 10); ctx.rotate(r); box(0, 0, 2.1); ctx.restore(); }));
      const g = ch(L, 2) - 0.12, e = pop(t, g, 0.35); if (e > 0) xf(CX, 1120, clamp(e), 0, () => tag('$300', CX, 1120, 1.35, -0.04));
      dStamp(t > g ? '3 BOXES' : 'TWINKIES', CX, 1320, t, t > g ? g : -0.4, 84, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.14], [3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('THE NORMAL PRICE');
      box(CX, 560, 2.4);
      const e = pop(t, ch(L, 1) - 0.1, 0.35); if (e > 0) xf(CX, 860, clamp(e), 0, () => tag('ABOUT $5', CX, 860, 1.15, 0.03));
      const q = pop(t, ch(L, 3) - 0.15, 0.35); if (q > 0) xf(CX, 1105, clamp(q), 0, () => { fillRR(130, 1015, 820, 180, 24, '#000'); strokeRR(130, 1015, 820, 180, 24, '#fff', 8); text('HOSTESS: CLOSING', CX, 1109, fit('HOSTESS: CLOSING', 76, 660, 900), 900, '#fff', 'center', 0.01); });
      dStamp(t > ch(L, 3) - 0.15 ? 'FOR GOOD' : 'A BOX OF 10', CX, 1320, t, t > ch(L, 3) - 0.15 ? ch(L, 3) - 0.15 : a + 0.15, 80, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.14], [3, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('ONE SHOPPER');
      const at = [ch(L, 1) - 0.1, ch(L, 2) - 0.1, ch(L, 3) - 0.1];
      [['WALGREENS', 200], ['TARGET', 540], ['GROCERY', 880]].forEach(([n, x], i) => { const e = pop(t, a + 0.05 + i * 0.12, 0.35); if (e > 0) xf(x, 760, clamp(e), 0, () => store(x, 760, 1.05, n, t > at[i])); });
      const k1 = ease.inOut(seg(t, at[1] - 0.3, at[1] + 0.3)), k2 = ease.inOut(seg(t, at[2] - 0.3, at[2] + 0.3)), x = 200 + 340 * k1 + 340 * k2;
      line(90, 1140, 990, 1140, D_D, 8); dMan(x, 1135, 290, D_W, { run: t * 7 }); box(x + 70, 1010, 0.7);
      dStamp(t > at[2] ? 'SATURDAY' : t > at[1] ? 'THEN TARGET' : 'FRIDAY NIGHT', CX, 1320, t, t > at[2] ? at[2] : t > at[1] ? at[1] : a + 0.15, 80, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('THE SAME SNACK');
      const gone = 1.01 * ease.inOut(seg(t, ch(L, 3) - 0.25, ch(L, 3) + 0.9));
      shelves(520, gone, 4);
      const q = pop(t, ch(L, 3) + 0.55, 0.35); if (q > 0) xf(CX, 780, clamp(q), 0, () => text('?', CX, 780, 380, 900, D_W, 'center', 0));
      dStamp(t > ch(L, 3) - 0.1 ? 'MIGHT DISAPPEAR' : 'THERE ANY WEEK', CX, 1320, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : a + 0.15, 80, -0.04);
    } },
    { type: 'art', noWhoosh: true, draw(t, a, c, L) {
      dHead('YOUR SHOP');
      line(60, 1180, 1020, 1180, D_D, 8);
      chair(300, 1055, 1.15);
      const away = ease.inOut(seg(t, ch(L, 1) - 0.1, ch(L, 3) + 0.3));
      withFade(1 - 0.85 * away, () => dMan(lerp(640, 900, away), 1175, 450, D_W, { run: away > 0 && away < 1 ? t * 6 : 0 }));
      const e = pop(t, ch(L, 2) - 0.1, 0.35); if (e > 0) xf(CX, 560, clamp(e), 0, () => text('?', CX, 560, 260, 900, D_W, 'center', 0));
      dStamp(t > ch(L, 3) - 0.1 ? 'WOULD YOU NOTICE?' : 'YOUR REGULAR', CX, 1320, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : a + 0.15, 76, -0.04);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'twinkierush', who: 'Marcus', scenes: S };
})();
