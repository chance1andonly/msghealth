// MsgHealth · United MileagePlus $5B loan (June 15 2020, valued ~$21.9B: Aviation Week, Skift; Q2 revenue expected down 88%: Aviation Week); American $10B financings secured by AAdvantage (Davis Polk).
(() => {
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, a < 0.5 && cur === list[0] ? -0.4 : at, 72, -0.04); };
  const plane = (x, y, s, rot = 0, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-150, -22, 300, 44, 22, col); poly([[-20, -10], [-90, -140], [-45, -140], [60, -10]], col); poly([[-20, 10], [-90, 140], [-45, 140], [60, 10]], col); poly([[-120, -10], [-165, -70], [-140, -70], [-80, -10]], col); poly([[-120, 10], [-165, 70], [-140, 70], [-80, 10]], col); ctx.restore(); };
  const clouds = (t) => { for (let i = 0; i < 9; i++) { const x = 1200 - ((hash(i) * 1400 + t * (260 + hash(i + 3) * 240)) % 1400), y = 430 + hash(i + 7) * 760; fillRR(x - 90, y, 180 + hash(i + 2) * 90, 26, 13, 'rgba(255,255,255,0.16)'); } };
  const card = (x, y, s, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-140, -85, 280, 170, 16, D_W); fillRR(-140, -40, 280, 34, 0, '#000'); text('MEMBER', -100, 55, 30, 900, '#000', 'left', 0.2); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[0, 'dglitch', 0.2]], draw(t, a, c, L) {
      dHead('AN AIRLINE');
      clouds(t); plane(CX + Math.sin(t * 2.2) * 30, 640 + Math.sin(t * 3.1) * 20, 1.7, -0.1);
      for (let i = 0; i < 4; i++) card(190 + i * 235, 1000 + Math.sin(t * 2 + i) * 14, 0.7, Math.sin(t + i) * 0.2);
      stamp(t, a, [['$5 BILLION'], ['BACKED BY', ch(L, 2)], ['FREQUENT FLYERS', ch(L, 2) + 0.4]]);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.12]], draw(t, a, c, L) {
      dHead('JUNE 2020');
      floor0(); for (let i = 0; i < 12; i++) plane(130 + (i % 4) * 270, 560 + Math.floor(i / 4) * 210, 0.55, 0, i % 5 ? D_G : D_D);
      const k = ease.out(seg(t, ch(L, 2) - 0.3, ch(L, 2) + 0.7)); fillRR(150, 1080, 780, 60, 14, '#1c1c1c'); fillRR(150, 1080, 780 * (1 - 0.88 * k), 60, 14, D_W);
      withFade(k, () => text('-88%', CX, 1030, 130, 900, D_W, 'center', 0));
      stamp(t, a, [['PLANES PARKED'], ['REVENUE -88%', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[1, 'dknock', 0.14]], draw(t, a, c, L) {
      dHead('COLLATERAL');
      const k = pop(t, a + 0.1, 0.4); if (k > 0) card(CX, 640, 1.9 * (0.85 + 0.15 * clamp(k)), -0.04);
      const l = seg(t, ch(L, 1), ch(L, 1) + 0.6); withFade(l, () => { fillRR(CX - 90, 930, 180, 140, 18, D_L); strokeRR(CX - 60, 840, 120, 140, 60, D_L, 22); circle(CX, 1000, 18, '#000'); });
      stamp(t, a, [['THE PLEDGE'], ['MILEAGEPLUS', ch(L, 1)]]);
    } },
    { type: 'art', sfx: [[2, 'dcount', 0.14]], draw(t, a, c, L) {
      dHead('ITS VALUE');
      const k = ease.out(seg(t, a, ch(L, 2) + 0.5)); dNum('$' + (21.9 * k).toFixed(1) + 'B', 700, 200);
      for (let i = 0; i < 5; i++) card(220 + (i % 3) * 320, 1000 + Math.floor(i / 3) * 140, 0.6, -0.1 + i * 0.05);
      stamp(t, a, [['UNITED SAYS'], ['ALMOST $22 BILLION', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('AMERICAN');
      clouds(t); plane(CX + Math.sin(t * 2) * 30, 640, 1.5, -0.1);
      for (let i = 0; i < 4; i++) card(190 + i * 235, 1000 + Math.sin(t * 2 + i) * 14, 0.7, Math.sin(t + i) * 0.2);
      stamp(t, a, [['THEN AMERICAN'], ['$10 BILLION', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[3, 'dknock', 0.14]], draw(t, a, c, L) {
      dHead('GROUNDED');
      floor0(); plane(CX, 760, 1.1, 0, D_D);
      const gone = seg(t, ch(L, 3) - 0.3, ch(L, 3) + 0.5);
      for (let i = 0; i < 5; i++) { ctx.save(); ctx.globalAlpha = 1 - gone * (i % 2 ? 1 : 0.7); dMan(150 + i * 195, 1180, 330, D_W, { run: 0 }); ctx.restore(); }
      withFade(gone, () => text('?', CX, 950, 260, 900, D_W, 'center', 0));
      stamp(t, a, [['THE REGULARS'], ['WERE THE ASSET', ch(L, 2)], ['WHO WENT QUIET?', ch(L, 3)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 93], ['Andre', 86], ['Marcus', 41], ['Nia', 28]], msg: ['Miss you in the chair.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  function floor0() { line(0, 1250, W, 1250, 'rgba(255,255,255,0.35)', 4); }
  window.REEL = { name: 'flyerloan', who: 'Marcus', scenes: S };
})();
