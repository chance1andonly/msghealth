// MsgHealth · Howard Johnson's: about 1,000 restaurants in the 1960s-70s, last one (Lake George NY) closed 2022. E-hook-01. Plain drawings only, no logos.
(() => {
  const card = (s, small, x, y, k, w = 780) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - 110, w, 220, 26, '#fff'); text(s, x, y - 18, fit(s, 100, w - 80, 900), 900, '#000', 'center', -0.01); text(small, x, y + 64, fit(small, 40, w - 80, 800), 800, '#000', 'center', 0.08); }); };
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, at === a + 0.15 && a < 0.5 ? -0.4 : at, 72, -0.04); };
  const floor = (y) => line(60, y, 1020, y, D_D, 8);
  const chair = (x, y, s, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-120, -330, 80, 250, 30, D_L); fillRR(-110, -110, 260, 80, 28, col); fillRR(-12, -34, 52, 110, 12, D_G); fillRR(-110, 70, 250, 52, 22, D_L); line(150, -70, 200, 10, D_G, 22); ctx.restore(); };
  // generic roadside diner: pitched roof, cupola, windows (no logos)
  const diner = (x, y, s, a = 1) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); fillRR(-150, -110, 300, 110, 6, D_L); poly([[-185, -105], [-90, -200], [90, -200], [185, -105]], D_W); fillRR(-32, -250, 64, 55, 6, D_G); poly([[-42, -248], [0, -300], [42, -248]], D_W); [-110, -55, 55, 110].forEach((d) => fillRR(d - 20, -80, 40, 45, 4, D_K)); fillRR(-18, -70, 36, 70, 4, D_K); ctx.restore(); };
  const booth = (x, y, s, who) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-250, -300, 90, 300, 30, D_L); fillRR(160, -300, 90, 300, 30, D_L); fillRR(-250, -90, 170, 60, 16, D_G); fillRR(80, -90, 170, 60, 16, D_G); fillRR(-90, -150, 180, 26, 10, D_W); fillRR(-14, -130, 28, 130, 8, D_G); if (who) { circle(-170, -220, 46, D_W); fillRR(-200, -176, 70, 96, 28, D_W); } ctx.restore(); };
  const cone = (x, y, s, col) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-34, 0], [34, 0], [0, 86]], D_G); circle(0, -20, 40, col); ctx.restore(); };
  const grid = (t, from, rate, y0 = 600) => { for (let i = 0; i < 20; i++) { const r = Math.floor(i / 4), q = i % 4, gone = clamp((t - (from + ((i * 7) % 20) * rate)) / 0.25); const x = 165 + q * 250, y = y0 + r * 160; diner(x, y, 0.5, 1 - 0.9 * gone); } };
  const S = [
    { type: 'art', sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('ACROSS AMERICA');
      grid(t, -0.1, 0.14, 520);
      stamp(t, a, [['THE BIGGEST CHAIN'], ['1,000 LOCATIONS', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('HOWARD JOHNSON’S');
      diner(CX, 760, 1.3); floor(765);
      for (let i = 0; i < 28; i++) { const k = pop(t, ch(L, 2) - 0.1 + i * 0.025, 0.25); if (k > 0) { const x = 150 + (i % 7) * 130, y = 860 + Math.floor(i / 7) * 105; xf(x, y, clamp(k), 0, () => cone(x, y, 0.8, [D_W, D_L, D_G][i % 3])); } }
      stamp(t, a, [['ORANGE ROOFS'], ['28 FLAVORS', ch(L, 2)]]);
    } },
    { type: 'art', draw(t, a, c, L) {
      dHead('THE 1960s AND 1970s');
      card('ABOUT 1,000', 'RESTAURANTS', CX, 540, pop(t, a + 0.1, 0.35), 820);
      diner(CX, 1110, 1.5); floor(1115);
      stamp(t, a, [['THE BIGGEST'], ['NOBODY CLOSE', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[2, 'dknock', 0.18]], draw(t, a, c, L) {
      dHead('THEN');
      floor(1170);
      fillRR(640, 760, 360, 405, 14, D_D); fillRR(620, 700, 400, 80, 14, D_W); text('FAST FOOD', 820, 744, 52, 900, '#000', 'center', 0.02); fillRR(700, 880, 240, 130, 10, D_K); fillRR(780, 1040, 90, 125, 8, D_K);
      diner(230, 1165, 1.05, 1 - 0.55 * seg(t, ch(L, 4), ch(L, 4) + 0.8));
      for (let i = 0; i < 4; i++) { const p = ease.inOut(seg(t, ch(L, 2) - 0.4 + i * 0.35, ch(L, 4) + 0.2 + i * 0.35)); dMan(lerp(260 + i * 40, 720 + i * 60, p), 1170, 230, [D_W, D_L, D_G, D_W][i], { run: p > 0 && p < 1 ? t * 7 + i : 0 }); }
      stamp(t, a, [['A FASTER OPTION'], ['THEY DRIFTED', ch(L, 4)]]);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('NO WARNING');
      const g1 = t > ch(L, 3) - 0.1, g2 = t > ch(L, 4) - 0.05;
      booth(CX, 760, 1.15, !g1); booth(CX, 1170, 1.15, !g2); floor(765); floor(1175);
      stamp(t, a, [['NO GOODBYE'], ['JUST EMPTY', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[5, 'dclang', 0.18]], draw(t, a, c, L) {
      dHead('LAKE GEORGE, NEW YORK');
      card('2022', 'THE LAST ONE', CX, 540, pop(t, a + 0.1, 0.35), 700);
      diner(CX, 1130, 1.5, 1 - 0.6 * seg(t, ch(L, 5) - 0.1, ch(L, 5) + 0.7)); floor(1135);
      stamp(t, a, [['THE LAST ONE'], ['CLOSED', ch(L, 5)]]);
    } },
    { type: 'art', noWhoosh: true, draw(t, a, c, L) {
      dHead('YOUR SHOP');
      for (let i = 0; i < 6; i++) { const x = 230 + (i % 3) * 310, y = 640 + Math.floor(i / 3) * 430, gone = t > ch(L, 3) - 0.3 + i * 0.28; chair(x, y, 0.62, gone ? D_D : D_W); if (!gone) dMan(x + 20, y + 20, 220, D_G); }
      stamp(t, a, [['YOUR CHAIRS'], ['ONE AT A TIME', ch(L, 3)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'hojob', who: 'Marcus', scenes: S };
})();
