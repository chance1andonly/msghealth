// MsgHealth · DellaVigna & Malmendier, American Economic Review 2006: 7,752 members, 3 New England clubs; $70+/month, 4.3 visits, $17+ per visit vs $10; 2.31 months from last visit to cancel.
(() => {
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, a < 0.5 && cur === list[0] ? -0.4 : at, 72, -0.04); };
  const bar = (x, y, s, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-300, -14, 600, 28, 12, D_G); [-1, 1].forEach((d) => { fillRR(d * 215 - 34, -130, 68, 260, 20, D_W); fillRR(d * 285 - 26, -95, 52, 190, 18, D_L); }); ctx.restore(); };
  const bill = (x, y, rot, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-90, -45, 180, 90, 10, D_L); strokeRR(-76, -32, 152, 64, 8, '#000', 4); text('$', 0, 3, 54, 900, '#000', 'center', 0); ctx.restore(); };
  const rain = (t, n = 9) => { for (let i = 0; i < n; i++) bill(90 + hash(i) * 900, 330 + ((hash(i + 9) * 950 + t * (150 + hash(i + 2) * 90)) % 950), Math.sin(t * 1.6 + i) * 0.5, 0.8); };
  const S = [
    { type: 'art', sfx: [[2, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('THE GYM');
      rain(t + 2, 12); bar(CX, 1050, 1.2, Math.sin(t * 2) * 0.04);
      ctx.save(); const k = seg(t, 0.2, ch(L, 2)); ctx.globalAlpha = 1 - 0.7 * k; dMan(CX + 380 * k, 1000, 480, D_G, { run: t * 9 }); ctx.restore();
      stamp(t, a, [['QUIT'], ['STILL PAYING', ch(L, 1)], ['2 MORE MONTHS', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[1, 'dcount', 0.14]], draw(t, a, c, L) {
      dHead('NEW ENGLAND, 3 GYMS');
      const n = Math.round(112 * ease.out(seg(t, a, ch(L, 2) + 0.4)));
      for (let i = 0; i < n; i++) dMan(115 + (i % 16) * 57, 500 + Math.floor(i / 16) * 82, 66, i % 5 ? D_G : D_W);
      withFade(dIn(t, ch(L, 1)), () => { dNum('7,000+', 1140, 150); });
      stamp(t, a, [['THE STUDY'], ['REAL MEMBERS', ch(L, 1)]]);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.14]], draw(t, a, c, L) {
      dHead('ONE MONTH');
      const on = [2, 9, 17, 24], k = seg(t, ch(L, 2), ch(L, 3) + 0.4);
      for (let i = 0; i < 30; i++) { const x = 120 + (i % 6) * 145, y = 470 + Math.floor(i / 6) * 135, e = pop(t, a + i * 0.02, 0.25), hit = on.indexOf(i) >= 0 && k * 4 >= on.indexOf(i) + 0.5; if (e > 0) xf(x + 62, y + 56, clamp(e), 0, () => { fillRR(x, y, 124, 112, 16, hit ? D_W : '#1c1c1c'); strokeRR(x, y, 124, 112, 16, 'rgba(255,255,255,0.3)', 2); if (hit) { fillRR(x + 26, y + 50, 72, 12, 6, '#000'); fillRR(x + 22, y + 30, 16, 52, 6, '#000'); fillRR(x + 86, y + 30, 16, 52, 6, '#000'); } }); }
      stamp(t, a, [['PAID $70+'], ['ABOUT 4 VISITS', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.14]], draw(t, a, c, L) {
      dHead('PRICE PER VISIT');
      const k = ease.out(seg(t, a, a + 0.7)), j = ease.out(seg(t, ch(L, 2), ch(L, 3) + 0.4));
      fillRR(170, 1180 - 600 * k, 300, 600 * k, 20, D_W); text('$17+', 320, 1120 - 600 * k, 100, 900, D_W, 'center', 0); text('MEMBERS', 320, 1230, 42, 800, D_L, 'center', 0.1);
      fillRR(610, 1180 - 350 * j, 300, 350 * j, 20, D_G); if (j > 0.1) text('$10', 760, 1120 - 350 * j, 100, 900, D_L, 'center', 0); text('PAY AS YOU GO', 760, 1230, 36, 800, D_G, 'center', 0.05);
      stamp(t, a, [['THEY OVERPAID'], ['COULD PAY $10', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[1, 'dknock', 0.16], [3, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('AFTER THE LAST VISIT');
      rain(t, 7); const k = ease.out(seg(t, a, ch(L, 3) + 0.2));
      fillRR(200, 560, 680, 470, 30, '#000'); strokeRR(200, 560, 680, 470, 30, D_W, 6);
      dNum((2.3 * k).toFixed(1), 740, 260); text('MONTHS', CX, 920, 80, 900, D_W, 'center', 0.2);
      stamp(t, a, [['LAST WORKOUT'], ['STILL A MEMBER', ch(L, 2)], ['THEN CANCEL', ch(L, 3)]]);
    } },
    { type: 'art', draw(t, a, c, L) {
      dHead('YOUR BOOKS');
      for (let i = 0; i < 12; i++) { const x = 210 + (i % 4) * 220, y = 660 + Math.floor(i / 4) * 260, quit = i === 6, g = quit ? seg(t, ch(L, 1), ch(L, 1) + 0.8) : 0; ctx.save(); ctx.globalAlpha = 1 - 0.85 * g; dMan(x, y, 220, D_L); ctx.restore(); if (g > 0.5) text('?', x, y - 110, 130, 900, D_W, 'center', 0); }
      stamp(t, a, [['ONE MAY BE GONE'], ["AND DIDN'T SAY", ch(L, 3)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 93], ['Andre', 86], ['Marcus', 41], ['Nia', 28]], msg: ['Miss you in the chair.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'gymquit', who: 'Marcus', scenes: S };
})();
