// MsgHealth · packers (1950 stock sale: $25 a share, no dividends, cannot appreciate, over $100,000 raised; 13 NFL titles) · black/white story reel. Plain drawings only, no logos.
(() => {
  const card = (s, small, x, y, k, w = 780) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - 110, w, 220, 26, '#fff'); text(s, x, y - 18, fit(s, 100, w - 80, 900), 900, '#000', 'center', -0.01); text(small, x, y + 64, fit(small, 40, w - 80, 800), 800, '#000', 'center', 0.08); }); };
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, at === a + 0.15 && a < 0.5 ? -0.4 : at, 72, -0.04); };
  const floor = (y) => line(60, y, 1020, y, D_D, 8);
  const chair = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-120, -330, 80, 250, 30, D_L); fillRR(-110, -110, 260, 80, 28, D_W); fillRR(-12, -34, 52, 110, 12, D_G); fillRR(-110, 70, 250, 52, 22, D_L); line(150, -70, 200, 10, D_G, 22); ctx.restore(); };
  const bubbleBox = (x, y, w, h, s, k, size = 60) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - h / 2, w, h, 40, '#fff'); poly([[x - 60, y + h / 2 - 4], [x - 110, y + h / 2 + 60], [x + 10, y + h / 2 - 4]], '#fff'); text(s, x, y + 4, fit(s, size, w - 60, 900), 900, '#000', 'center', 0); }); };
  const ball = (x, y, s, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-190, 0); ctx.quadraticCurveTo(0, -200, 190, 0); ctx.quadraticCurveTo(0, 200, -190, 0); ctx.fillStyle = D_W; ctx.fill(); line(-70, 0, 70, 0, '#000', 12); [-45, -15, 15, 45].forEach((d) => line(d, -24, d, 24, '#000', 10)); ctx.restore(); };
  const share = (x, y, s, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-240, -160, 480, 320, 14, D_W); strokeRR(-220, -140, 440, 280, 10, '#000', 7); text('ONE SHARE', 0, -75, 60, 900, '#000', 'center', 0.08); text('GREEN BAY PACKERS', 0, 0, 34, 800, '#000', 'center', 0.06); text('$25', 0, 80, 74, 900, '#000', 'center', 0); ctx.restore(); };
  const posts = (y) => { line(CX, y, CX, y - 220, D_G, 18); line(CX - 220, y - 220, CX + 220, y - 220, D_G, 18); line(CX - 220, y - 220, CX - 220, y - 620, D_G, 18); line(CX + 220, y - 220, CX + 220, y - 620, D_G, 18); floor(y); };
  const crowd = (t, a, y, n = 6) => { for (let i = 0; i < n; i++) { const k = pop(t, a + i * 0.12, 0.3); if (k > 0) { const x = 150 + i * (780 / (n - 1)); xf(x, y, clamp(k), 0, () => dMan(x, y, 270, [D_W, D_L, D_G][i % 3])); } } };
  const S = [
    { type: 'art', sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('GREEN BAY, WISCONSIN');
      posts(1170); ball(CX, 600, 1.2, -0.3 + Math.sin(t * 2) * 0.08);
      stamp(t, a, [['SAVED BY PAPER'], ['PAYS NOTHING', ch(L, 3)]]);
    } },
    { type: 'art', draw(t, a, c, L) {
      dHead('1950');
      posts(1170); dMan(250, 1165, 330, D_G); dMan(830, 1165, 330, D_G);
      stamp(t, a, [['SMALL TOWN TEAM'], ['IN TROUBLE', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[3, 'dcash', 0.2]], draw(t, a, c, L) {
      dHead('THE ASK');
      share(CX, 540, 1.3, -0.04); floor(1170); crowd(t, ch(L, 1) - 0.1, 1165, 5);
      stamp(t, a, [['BUY A SHARE'], ['$25 EACH', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[1, 'dknock', 0.18], [4, 'dknock', 0.18]], draw(t, a, c, L) {
      dHead('WHAT YOU GET');
      [['DIVIDENDS', 0], ['PRICE GAINS', 1], ['TICKETS', 3]].forEach(([s, i], r) => { const k = pop(t, ch(L, i) - 0.1, 0.35), y = 520 + r * 250; if (k > 0) xf(CX, y, clamp(k), 0, () => { fillRR(130, y - 90, 820, 180, 24, '#fff'); text('NO ' + s, CX, y + 4, fit('NO ' + s, 84, 740, 900), 900, '#000', 'center', 0.02); }); });
      stamp(t, a, [['NOTHING BACK']]);
    } },
    { type: 'art', sfx: [[2, 'dcash', 0.2]], draw(t, a, c, L) {
      dHead('THE FANS');
      floor(1170); crowd(t, a, 1165, 6);
      card('$100K+', 'RAISED ANYWAY', CX, 580, pop(t, ch(L, 2) - 0.15, 0.35), 760);
      stamp(t, a, [['THEY BOUGHT IN']]);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('TODAY');
      floor(1170); ball(CX, 960, 1.1);
      card('13', 'NFL TITLES', CX, 520, pop(t, ch(L, 2) - 0.15, 0.35), 640);
      stamp(t, a, [['STILL THERE'], ['THE MOST EVER', ch(L, 4)]]);
    } },
    { type: 'art', noWhoosh: true, draw(t, a, c, L) {
      dHead('YOUR SHOP');
      floor(1180); chair(330, 1055, 1.15);
      const away = ease.inOut(seg(t, ch(L, 2) - 0.2, ch(L, 4) + 0.5));
      dMan(lerp(600, 930, away), 1175, 450, D_W, { run: away > 0 && away < 1 ? t * 6 : 0 });
      card(t > ch(L, 3) - 0.1 ? 'MISSING' : 'REGULAR', t > ch(L, 3) - 0.1 ? 'NOTICE HIM' : 'YOUR SHAREHOLDER', CX, 560, pop(t, a + 0.1, 0.35), 760);
      stamp(t, a, [['YOUR SHOP’S OWNERS'], ['ONE IS GONE', ch(L, 3)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'packers', who: 'Marcus', scenes: S };
})();
