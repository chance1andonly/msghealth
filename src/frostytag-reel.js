// MsgHealth · frostytag (Wendy's $3 Frosty Key Tag, 2027: free Jr. Frosty with any purchase through Dec 31 2027) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos. Sources: wendys.com Frosty Key Tags blog (2026 edition, same terms), Living On The Cheap 2026-11-17 (2027 tag).
(() => {
  const floor = (y = 1220) => line(60, y, 1020, y, D_D, 8);
  const cup = (x, y, s = 1, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-130, -170], [130, -170], [95, 170], [-95, 170]], col); fillRR(-145, -195, 290, 36, 14, D_L); circle(-60, -205, 55, D_G); circle(15, -230, 72, D_G); circle(70, -200, 48, D_G); poly([[15, -330], [-22, -270], [52, -270]], D_G); ctx.restore(); };
  const tag = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ring(0, -230, 70, D_G, 18); fillRR(-150, -190, 300, 430, 60, D_W); circle(0, -140, 26, '#000'); text('FREE', 0, -40, 72, 900, '#000', 'center', 0.06); cup(0, 150, 0.5, '#000'); ctx.restore(); };
  const car = (x, y) => { fillRR(x - 150, y - 90, 300, 70, 24, D_W); fillRR(x - 80, y - 150, 170, 75, 26, D_L); circle(x - 90, y - 15, 38, D_G); circle(x + 90, y - 15, 38, D_G); };
  const stand = () => { fillRR(620, 720, 360, 495, 14, D_D); fillRR(600, 660, 400, 80, 14, D_L); text('DRIVE THRU', 800, 702, 46, 900, '#000', 'center', 0.08); fillRR(660, 820, 190, 170, 10, D_K); };
  const S = [
    { type: 'art', sfx: [[0, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('FROSTY KEY TAG'); floor();
      tag(CX, 820, 1.35, Math.sin(t * 3.2) * 0.09);
      dStamp('$3', CX, 450, t, -0.4, 130, -0.05);
      dStamp('ALL YEAR', CX, 1320, t, -0.4, 100, -0.04, true);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('ON YOUR KEYS');
      ring(CX, 600, 120, D_L, 26);
      fillRR(250, 690, 70, 330, 20, D_G); fillRR(320, 930, 70, 40, 8, D_G); fillRR(320, 850, 50, 40, 8, D_G); circle(285, 690, 70, D_G); circle(285, 690, 22, '#000');
      tag(700, 900, 0.95, Math.sin(t * 4) * 0.14);
      dStamp('GOOD THRU 2027', CX, 1320, t, ch(L, 3) - 0.05, 80, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('THE CATCH'); floor();
      fillRR(170, 850, 330, 365, 20, D_L); line(250, 850, 285, 770, D_L, 18); line(285, 770, 385, 770, D_L, 18); line(385, 770, 420, 850, D_L, 18); text('FOOD', 335, 1035, 76, 900, '#000', 'center', 0.06);
      text('+', 545, 1030, 140, 900, D_W, 'center', 0);
      const k = pop(t, ch(L, 3) - 0.05, 0.4); if (k > 0) xf(780, 1040, clamp(k), 0, () => cup(780, 1040, 1));
      dStamp('BUY SOMETHING', CX, 480, t, ch(L, 1) - 0.05, 80, -0.04);
      dStamp('JR. FROSTY FREE', CX, 1320, t, ch(L, 4) - 0.05, 72, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('SMART'); floor(); stand();
      const p = ease.inOut(seg(t, a, ch(L, 4) + 0.5)); car(lerp(200, 470, p), 1215);
      tag(300, 700, 0.55, Math.sin(t * 4) * 0.12);
      dStamp('PULL IN AGAIN', CX, 1320, t, ch(L, 4) - 0.05, 84, -0.04, true);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('YOUR SHOP'); floor();
      fillRR(200, 960, 240, 60, 20, D_G); fillRR(190, 760, 60, 240, 22, D_G); fillRR(300, 1020, 40, 150, 6, D_D); fillRR(230, 1160, 190, 40, 12, D_D);
      circle(285, 800, 52, D_W); fillRR(245, 858, 95, 150, 36, D_W); line(300, 990, 420, 1000, D_W, 36); line(420, 1000, 435, 1140, D_W, 34); line(300, 890, 385, 950, D_W, 28); dMan(640, 1215, 420, D_L);
      fillRR(740, 520, 270, 280, 20, D_W); fillRR(740, 520, 270, 76, 20, D_G); text('NEXT VISIT', 875, 560, 38, 900, '#000', 'center', 0.06);
      const k = pop(t, ch(L, 2) - 0.05, 0.4); if (k > 0) xf(875, 700, clamp(k), 0, () => text('BOOKED', 875, 700, 54, 900, '#000', 'center', 0.04));
      dStamp('BEFORE HE LEAVES', CX, 1320, t, ch(L, 3) - 0.05, 76, -0.04, true);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'frostytag', who: 'Marcus', scenes: S };
})();
