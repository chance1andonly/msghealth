// MsgHealth · countdown of a client drifting away (clearly hypothetical second person).
(() => {
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, a < 0.5 && cur === list[0] ? -0.4 : at, 72, -0.04); };
  const week = (n, t, a) => { const k = pop(t, a + 0.02, 0.3); if (k > 0) xf(CX, 460, clamp(k), 0, () => { text('WEEK', CX, 400, 50, 800, D_G, 'center', 0.3); text(String(n), CX, 510, 170, 900, D_W, 'center', -0.04); }); for (let i = 0; i < 12; i++) fillRR(110 + i * 72, 610, 60, 14, 7, i < n ? D_W : 'rgba(255,255,255,0.18)'); };
  const chair = (x, y, col = D_L) => { fillRR(x - 120, y - 270, 240, 220, 46, col); fillRR(x - 165, y - 90, 330, 76, 28, col); fillRR(x - 25, y - 20, 50, 130, 10, D_G); fillRR(x - 130, y + 100, 260, 40, 18, D_G); };
  const S = [
    { type: 'art', sfx: [[1, 'dknock', 0.18]], draw(t, a, c, L) {
      dHead('SOMETHING JUST HAPPENED');
      chair(CX, 960);
      const k = seg(t, -0.2, ch(L, 1));
      ctx.save(); ctx.globalAlpha = 1 - 0.85 * k; dMan(CX + 60 + 520 * k, 1120, 520, D_D, { run: t * 9 }); ctx.restore();
      dDust(t, 80, 400, 920, 800, 24);
      stamp(t, a, [['CLIENT LOST'], ['SILENTLY', ch(L, 1)]]);
    } },
    { type: 'art', draw(t, a, c, L) {
      dHead('YOU NOTICE NOTHING'); week(4, t, a);
      chair(CX, 1010, 'rgba(255,255,255,0.35)');
      withFade(dIn(t, ch(L, 1)), () => text('DUE', CX, 840, 130, 900, D_W, 'center', 0.05));
      stamp(t, a, [["HE'S DUE"], ["PROBABLY BUSY", ch(L, 2)]]);
    } },
    { type: 'art', draw(t, a, c, L) {
      dHead('ACROSS TOWN'); week(6, t, a);
      fillRR(520, 680, 430, 520, 16, D_D); fillRR(550, 720, 370, 90, 12, D_W); text('NEW PLACE', 735, 768, 52, 900, '#000', 'center', 0.05); fillRR(660, 900, 150, 300, 8, '#000');
      const k = ease.out(seg(t, a, ch(L, 3) + 0.3)); dMan(120 + 600 * k, 1200, 360, D_W, { run: k < 0.98 ? t * 9 : 0 });
      stamp(t, a, [['NEAR HIS JOB'], ['JUST ONCE', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('INSIDE'); week(8, t, a);
      dMan(300, 1200, 440, D_W); dMan(780, 1200, 400, D_G, { run: Math.sin(t * 3) * 0.2 });
      const k = pop(t, ch(L, 2), 0.35); if (k > 0) xf(CX, 700, clamp(k), -0.03, () => { fillRR(200, 640, 680, 130, 40, D_W); text('“Marcus! The usual?”', CX, 708, 56, 800, '#000', 'center', 0); });
      stamp(t, a, [['NEW PLACE'], ['KNOWS HIS NAME', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[3, 'dglitch', 0.14]], draw(t, a, c, L) {
      dHead('GAS STATION'); week(12, t, a);
      const k = ease.out(seg(t, ch(L, 3) - 0.2, ch(L, 3) + 0.25));
      dMan(230, 1200, 430, D_W);
      dMan(560 + 230 * k, 1200, 420 - 80 * k, D_G);
      const up = ease.out(seg(t, a, a + 0.4));
      for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++) { const x = 670 + q * 105, y = 840 + r * 92 + (1 - up) * 60; fillRR(x, y, 88, 80, 20, (r + q) % 2 ? D_L : D_D); text('CHIPS', x + 44, y + 42, 22, 900, (r + q) % 2 ? '#000' : '#fff', 'center', 0); }
      circle(790, 800 + (1 - k) * 120, 30, k > 0.5 ? D_G : 'rgba(0,0,0,0)');
      stamp(t, a, [['HE SEES YOU'], ['AND HIDES', ch(L, 3)]]);
    } },
    { type: 'art', draw(t, a, c, L) {
      dHead('NO GOODBYE');
      chair(CX, 960);
      withFade(dIn(t, a + 0.2), () => text('?', CX, 800, 260, 900, '#000', 'center', 0));
      dDust(t, 80, 400, 920, 800, 24);
      stamp(t, a, [['NO GOODBYE'], ['HEAR IT?', ch(L, 1)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 93], ['Andre', 86], ['Marcus', 41], ['Nia', 28]], msg: ['Miss you in the chair.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'quietweeks', who: 'Marcus', scenes: S };
})();
