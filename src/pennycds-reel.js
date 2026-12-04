// MsgHealth · Columbia House: eight CDs for a penny; $1.4B revenue 1996, about $17M 2014, parent filed Chapter 11 in 2015. Plain drawings only, no logos.
(() => {
  const card = (s, small, x, y, k, w = 780) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - 110, w, 220, 26, '#fff'); text(s, x, y - 18, fit(s, 100, w - 80, 900), 900, '#000', 'center', -0.01); text(small, x, y + 64, fit(small, 40, w - 80, 800), 800, '#000', 'center', 0.08); }); };
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, at === a + 0.15 && a < 0.5 ? -0.4 : at, 72, -0.04); };
  const floor = (y) => line(60, y, 1020, y, D_D, 8);
  const chair = (x, y, s, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-120, -330, 80, 250, 30, D_L); fillRR(-110, -110, 260, 80, 28, col); fillRR(-12, -34, 52, 110, 12, D_G); fillRR(-110, 70, 250, 52, 22, D_L); line(150, -70, 200, 10, D_G, 22); ctx.restore(); };
  const cd = (x, y, r, spin = 0, a = 1) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(spin); circle(0, 0, r, D_L); ring(0, 0, r * 0.68, D_W, r * 0.1); line(r * 0.35, -r * 0.1, r * 0.9, -r * 0.28, D_W, r * 0.12); line(-r * 0.35, r * 0.1, -r * 0.9, r * 0.28, D_G, r * 0.12); circle(0, 0, r * 0.3, D_G); circle(0, 0, r * 0.14, '#000'); ctx.restore(); };
  const penny = (x, y, r) => { circle(x, y, r, D_W); ring(x, y, r * 0.84, D_G, r * 0.06); text('1¢', x, y + r * 0.05, r * 0.82, 900, '#000', 'center', -0.02); };
  const box = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-170, -170, 340, 170, 10, D_L); poly([[-170, -170], [-110, -230], [230, -230], [170, -170]], D_W); poly([[170, -170], [230, -230], [230, -60], [170, 0]], D_G); fillRR(-34, -170, 68, 170, 2, D_D); ctx.restore(); };
  const bill = (x, y, s, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-130, -170, 260, 340, 12, D_W); text('BILL', 0, -100, 66, 900, '#000', 'center', 0.08); [-30, 20, 70, 120].forEach((d) => fillRR(-90, d, 180, 14, 6, D_G)); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[1, 'dcash', 0.16]], draw(t, a, c, L) {
      dHead('IN THE MAIL');
      for (let i = 0; i < 8; i++) { const ang = i / 8 * Math.PI * 2 + t * 0.9; cd(CX + Math.cos(ang) * 340, 800 + Math.sin(ang) * 340, 105, t * 3 + i); }
      penny(CX, 800, 170 + Math.sin(t * 6) * 6);
      stamp(t, a, [['8 CDs'], ['ONE PENNY', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[2, 'dknock', 0.18]], draw(t, a, c, L) {
      dHead('COLUMBIA HOUSE');
      floor(1180);
      const k = ease.inOut(seg(t, ch(L, 2) - 0.2, ch(L, 2) + 0.2));
      fillRR(270, 480, 540, 260, 16, D_W); text('MAIL-IN CARD', 490, 560, 46, 900, '#000', 'center', 0.04); fillRR(330, 620, 420, 16, 8, D_G); fillRR(330, 670, 300, 16, 8, D_G); fillRR(690, 500, 90, 100, 6, D_D); penny(735, 550, 34);
      box(CX, lerp(900, 1170, k), 1.3 * clamp(k * 3));
      stamp(t, a, [['MAIL THE CARD'], ['A BOX ARRIVES', ch(L, 2)]]);
    } },
    { type: 'art', draw(t, a, c, L) {
      dHead('THE CATCH');
      cd(300, 760, 170, t); cd(780, 760, 170, -t);
      card('1¢', 'THE FIRST BATCH', 300, 480, pop(t, a + 0.1, 0.3), 420);
      card('FULL PRICE', 'THE NEXT ONES', 780, 1060, pop(t, ch(L, 1) - 0.1, 0.35), 460);
      stamp(t, a, [['THE CATCH'], ['BUY MORE', ch(L, 1)]]);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('FORGOT TO SAY NO?');
      floor(1180);
      for (let i = 0; i < 4; i++) { const k = ease.in(seg(t, a + 0.2 + i * 0.45, a + 0.6 + i * 0.45)); if (k > 0) box(330 + (i % 2) * 40, lerp(1175 - i * 190 - 120, 1175 - i * 190, k), 0.95); }
      const b = pop(t, ch(L, 3) - 0.1, 0.35); if (b > 0) xf(780, 760, clamp(b), 0, () => bill(780, 760, 1.2, 0.07));
      stamp(t, a, [['IT SHIPS ANYWAY'], ['WITH THE BILL', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('1996');
      const k = ease.out(seg(t, a + 0.1, ch(L, 2) + 0.5));
      fillRR(340, 1180 - 560 * k, 400, 560 * k, 16, D_W); floor(1185);
      card('$1.4 BILLION', 'REVENUE', CX, 470, pop(t, ch(L, 2) - 0.1, 0.35), 820);
      for (let i = 0; i < 6; i++) cd(i < 3 ? 190 : 890, 720 + (i % 3) * 180, 70, t * 2 + i);
      stamp(t, a, [['THE PEAK']]);
    } },
    { type: 'art', draw(t, a, c, L) {
      dHead('THEN');
      for (let i = 0; i < 20; i++) { const x = 190 + (i % 5) * 175, y = 520 + Math.floor(i / 5) * 190, g = clamp((t - (a + 0.5 + ((i * 7) % 20) * 0.11)) / 0.4); cd(x, y, 66, t + i, 1 - 0.88 * g); }
      stamp(t, a, [['STREAMING ARRIVES'], ['THEY DRIFT OFF', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[2, 'dclang', 0.16]], draw(t, a, c, L) {
      dHead('2014');
      floor(1185);
      const k = ease.inOut(seg(t, a + 0.1, ch(L, 2) + 0.3)), h = lerp(560, 22, k);
      ctx.save(); ctx.setLineDash([18, 16]); strokeRR(340, 620, 400, 560, 16, 'rgba(255,255,255,0.4)', 5); ctx.restore();
      fillRR(340, 1180 - h, 400, h, 8, D_W);
      card('ABOUT $17M', 'REVENUE', CX, 470, pop(t, ch(L, 2) - 0.1, 0.35), 760);
      stamp(t, a, [['SHRUNK'], ['DAMN.', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('2015');
      floor(1180); fillRR(220, 560, 640, 620, 14, D_D); fillRR(190, 480, 700, 110, 14, D_W); text('PARENT COMPANY', CX, 537, 54, 900, '#000', 'center', 0.03);
      [[270, 660], [470, 660], [670, 660], [270, 850], [470, 850], [670, 850]].forEach(([x, y], i) => fillRR(x, y, 140, 130, 8, t > a + 0.25 + i * 0.2 ? D_K : D_L)); fillRR(470, 1030, 140, 150, 8, D_K);
      stamp(t, a, [['2015'], ['BANKRUPTCY', ch(L, 3)]]);
    } },
    { type: 'art', noWhoosh: true, draw(t, a, c, L) {
      dHead('YOUR SHOP');
      floor(1180); chair(330, 1055, 1.15);
      const away = ease.inOut(seg(t, ch(L, 2) - 0.3, ch(L, 3) + 0.6));
      dMan(lerp(520, 930, away), 1175, 450, D_W, { run: away > 0 && away < 1 ? t * 6 : 0 });
      penny(CX, 560, 120);
      stamp(t, a, [['DEALS GET THEM IN'], ['THEN WHAT?', ch(L, 2)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'pennycds', who: 'Marcus', scenes: S };
})();
