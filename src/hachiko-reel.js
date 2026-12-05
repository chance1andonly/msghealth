// MsgHealth · Hachiko (owner Ueno died May 1925; waited at Shibuya until March 1935; 1932 newspaper story; statue 1934 while alive).
(() => {
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, a < 0.5 && cur === list[0] ? -0.4 : at, 72, -0.04); };
  // a sitting dog, paws at (x, y), size s
  const dog = (x, y, s, t, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(60, -30, 120, -70 + Math.sin(t * 5) * 18, col, 26); circle(40, -55, 62, col); poly([[-45, -190], [45, -190], [75, -10], [-60, -10]], col); fillRR(-58, -90, 34, 92, 16, col); fillRR(6, -90, 34, 92, 16, col); line(-10, -10, -10, -80, '#000', 5); circle(-5, -230, 66, col); poly([[-66, -260], [-52, -340], [-18, -290]], col); poly([[56, -260], [42, -340], [8, -290]], col); fillRR(-45, -222, 80, 52, 24, D_L); circle(-28, -246, 8, '#000'); circle(18, -246, 8, '#000'); circle(-5, -212, 13, '#000'); ctx.restore(); };
  const train = (x, y) => { for (let i = 0; i < 4; i++) { const px = x + i * 400; fillRR(px, y, 380, 220, 30, D_D); for (let q = 0; q < 3; q++) fillRR(px + 36 + q * 112, y + 44, 84, 76, 10, D_L); circle(px + 80, y + 228, 30, D_G); circle(px + 300, y + 228, 30, D_G); } };
  const floor = () => line(0, 1180, W, 1180, 'rgba(255,255,255,0.35)', 4);
  const snow = (t) => dDust(t, 0, 260, W, 920, 60, 0.8, 70);
  const S = [
    { type: 'art', sfx: [[1, 'dcount', 0.14]], draw(t, a, c, L) {
      dHead('TOKYO');
      train(1100 - (t + 0.6) * 520, 560); floor(); dog(CX, 1180, 1.35, t); snow(t);
      stamp(t, a, [['STILL WAITING'], ['9 YEARS', ch(L, 1)]]);
    } },
    { type: 'art', draw(t, a, c, L) {
      dHead('SHIBUYA STATION');
      fillRR(170, 520, 740, 130, 16, D_W); text('SHIBUYA', CX, 590, 84, 900, '#000', 'center', 0.2);
      floor(); const k = ease.out(seg(t, a, ch(L, 3) + 0.2)); dMan(1050 - 380 * k, 1180, 480, D_G, { run: k < 0.97 ? t * 8 : 0 }); dog(330, 1180, 1.05, t * 2);
      stamp(t, a, [['HACHIKO'], ['MEETING HIS MAN', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.16]], draw(t, a, c, L) {
      dHead('MAY 1925');
      train(120, 560);
      floor(); const gone = seg(t, ch(L, 1), ch(L, 1) + 0.8); ctx.save(); ctx.globalAlpha = 1 - gone; dMan(760, 1180, 460, D_G); ctx.restore(); dog(330, 1180, 1.05, t * 0.5);
      stamp(t, a, [['1925'], ['HE DIED AT WORK', ch(L, 1)], ['NO ONE GETS OFF', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[2, 'dcount', 0.14]], draw(t, a, c, L) {
      dHead('EVERY DAY');
      const y = 1925 + Math.min(10, Math.floor(seg(t, ch(L, 2) - 0.4, ch(L, 3) + 0.5) * 10.99));
      dNum(String(y), 560, 220); floor(); dog(CX, 1180, 1.2, t); snow(t);
      for (let i = 0; i < 3; i++) { const x = ((t * 260 + i * 460) % 1400) - 160; ctx.save(); ctx.globalAlpha = 0.4; dMan(x, 1180, 400, D_D, { run: t * 8 + i }); ctx.restore(); }
      stamp(t, a, [['HE CAME BACK'], ['9+ YEARS', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.18]], draw(t, a, c, L) {
      const s = seg(t, ch(L, 2) - 0.1, ch(L, 2) + 0.3);
      if (s <= 0) { dHead('1932'); fillRR(190, 440, 700, 700, 12, D_W); text('NEWS', CX, 540, 100, 900, '#000', 'center', 0.3); fillRR(230, 610, 620, 8, 4, '#000'); dog(380, 960, 0.9, 0, D_D); for (let i = 0; i < 12; i++) fillRR(540, 660 + i * 36, 300 - (i % 3) * 40, 14, 7, D_G); for (let i = 0; i < 4; i++) fillRR(230, 1000 + i * 34, 620, 14, 7, D_G); }
      else { dHead('1934'); floor(); fillRR(330, 900, 420, 280, 14, D_D); text('HACHIKO', CX, 1030, 62, 900, D_W, 'center', 0.12); dog(CX, 900, 1.25, 0, D_G); dog(150, 1180, 0.6, t); dMan(920, 1180, 360, D_L, { arms: 'up', run: t * 3 }); }
      stamp(t, a, [['HE MADE THE NEWS'], ['A STATUE', ch(L, 2)], ['HE WAS ALIVE', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[3, 'dknock', 0.14]], draw(t, a, c, L) {
      dHead('YOUR CHAIR');
      fillRR(380, 760, 320, 90, 30, D_L); fillRR(400, 520, 280, 260, 50, D_L); fillRR(505, 850, 70, 190, 10, D_G); fillRR(390, 1030, 300, 50, 20, D_G); fillRR(330, 700, 70, 130, 30, D_W); fillRR(680, 700, 70, 130, 30, D_W);
      const k = ease.out(seg(t, a + 0.3, ch(L, 3) + 0.6)); ctx.save(); ctx.globalAlpha = 1 - 0.8 * k; dMan(600 + 380 * k, 1160, 480, D_D, { run: t * 7 }); ctx.restore();
      stamp(t, a, [["THEY WON'T WAIT"], ['NO GOODBYE', ch(L, 3)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 93], ['Andre', 86], ['Marcus', 41], ['Nia', 28]], msg: ['Miss you in the chair.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'hachiko', who: 'Marcus', scenes: S };
})();
