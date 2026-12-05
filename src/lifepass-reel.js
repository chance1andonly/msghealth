// MsgHealth · Tom Stuker's United lifetime pass (bought 1990 for $290,000; 24M+ miles by 2024; 373 flights in 2019; party at 10M miles). Past tense only.
(() => {
  const plane = (x, y, s, rot = 0, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-150, -22, 300, 44, 22, col); poly([[-20, -10], [-90, -140], [-45, -140], [60, -10]], col); poly([[-20, 10], [-90, 140], [-45, 140], [60, 10]], col); poly([[-120, -10], [-165, -70], [-140, -70], [-80, -10]], col); poly([[-120, 10], [-165, 70], [-140, 70], [-80, 10]], col); ctx.restore(); };
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, at === a + 0.15 && a < 0.5 ? -0.4 : at, 72, -0.04); };
  const clouds = (t) => { for (let i = 0; i < 9; i++) { const x = 1200 - ((hash(i) * 1400 + t * (260 + hash(i + 3) * 240)) % 1400), y = 430 + hash(i + 7) * 760; fillRR(x - 90, y, 180 + hash(i + 2) * 90, 26, 13, 'rgba(255,255,255,0.16)'); } };
  const S = [
    { type: 'art', sfx: [[1, 'dcount', 0.16]], draw(t, a, c, L) {
      dHead('ONE PASS');
      clouds(t); plane(CX + Math.sin(t * 2.2) * 40, 620 + Math.sin(t * 3.1) * 24, 1.9, -0.12);
      const k = ease.out(seg(t, -0.5, ch(L, 1) + 0.9)); dNum(Math.round(24000000 * (0.35 + 0.65 * k)).toLocaleString('en-US'), 990, 150);
      withFade(1, () => text('MILES FLOWN', CX, 1110, 52, 900, D_G, 'center', 0.2));
      stamp(t, a, [['AIRLINE PASS'], ['24 MILLION MILES', ch(L, 1)]]);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('1990');
      const k = pop(t, a + 0.1, 0.35); if (k > 0) xf(CX, 700, clamp(k), -0.05, () => { fillRR(110, 500, 860, 400, 30, D_W); for (let i = 0; i < 9; i++) circle(790, 520 + i * 45, 8, '#000'); text('UNITED AIRLINES', 450, 580, 46, 900, '#000', 'center', 0.1); text('$290,000', 440, 730, 124, 900, '#000', 'center', -0.03); text('TOM STUKER', 450, 845, 44, 800, D_D, 'center', 0.15); plane(885, 700, 0.5, -Math.PI / 2, '#000'); });
      dMan(CX, 1200, 230, D_L);
      stamp(t, a, [['TOM STUKER PAID'], ['$290,000', ch(L, 2)]]);
    } },
    { type: 'art', draw(t, a, c, L) {
      dHead('WHAT HE GOT');
      clouds(t); ring(360, 700, 170, D_W, 46); ring(720, 700, 170, D_W, 46);
      const p = (t * 0.55) % 1, ang = p * Math.PI * 4, left = p < 0.5; plane((left ? 360 : 720) + Math.cos(left ? -ang : ang + Math.PI) * 170, 700 + Math.sin(left ? -ang : ang + Math.PI) * 170, 0.42, left ? -ang - Math.PI / 2 : ang - Math.PI / 2, D_G);
      withFade(dIn(t, a + 0.3), () => text('FIRST CLASS', CX, 1040, 90, 900, D_W, 'center', 0.06));
      stamp(t, a, [['LIFETIME PASS'], ['FLY FOR LIFE', ch(L, 1)]]);
    } },
    { type: 'art', sfx: [[1, 'dcount', 0.14]], draw(t, a, c, L) {
      dHead('ONE YEAR: 2019');
      const n = Math.round(373 * ease.out(seg(t, a + 0.1, ch(L, 2) + 0.5)));
      for (let i = 0; i < n; i++) plane(100 + (i % 22) * 42, 420 + Math.floor(i / 22) * 34, 0.11, -0.2, i % 7 ? D_G : D_W);
      dNum(String(n), 1110, 190);
      stamp(t, a, [['IN ONE YEAR'], ['373 FLIGHTS', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('10 MILLION MILES');
      for (let i = 0; i < 70; i++) { const x = 60 + hash(i) * 960, y = 400 + ((hash(i + 30) * 800 + (t - a) * (160 + hash(i + 2) * 220)) % 800); ctx.save(); ctx.translate(x, y); ctx.rotate(t * 3 + i); fillRR(-8, -18, 16, 36, 4, i % 3 ? D_G : D_W); ctx.restore(); }
      dMan(CX, 1180, 440, D_W, { arms: 'up', run: t * 5 });
      dMan(220, 1180, 300, D_D, { arms: 'up', run: t * 5 + 2 }); dMan(860, 1180, 300, D_D, { arms: 'up', run: t * 5 + 4 });
      stamp(t, a, [['UNITED THREW'], ['HIM A PARTY', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[1, 'dknock', 0.16]], draw(t, a, c, L) {
      dHead('YOUR CHAIR');
      const gone = seg(t, ch(L, 2) - 0.3, ch(L, 2) + 0.5);
      fillRR(380, 760, 320, 90, 30, D_L); fillRR(400, 520, 280, 260, 50, D_L); fillRR(505, 850, 70, 190, 10, D_G); fillRR(390, 1030, 300, 50, 20, D_G); fillRR(330, 700, 70, 130, 30, D_W); fillRR(680, 700, 70, 130, 30, D_W);
      ctx.save(); ctx.globalAlpha = 1 - gone; circle(CX, 560, 74, D_D); fillRR(CX - 100, 645, 200, 150, 60, D_D); fillRR(CX - 90, 775, 70, 230, 30, D_D); fillRR(CX + 20, 775, 70, 230, 30, D_D); ctx.restore();
      withFade(gone, () => text('?', CX, 660, 240, 900, '#000', 'center', 0));
      stamp(t, a, [['YOUR BEST ONE'], ['WOULD YOU KNOW?', ch(L, 2)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 93], ['Andre', 86], ['Marcus', 41], ['Nia', 28]], msg: ['Miss you in the chair.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'lifepass', who: 'Marcus', scenes: S };
})();
