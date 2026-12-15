// MsgHealth · icesorry (April 2016, Japan: Akagi Nyugyo raised Garigari-kun from 60 to 70 yen, the first rise in 25 years, with a TV ad in which executives and about 100 staff bow). Drawings are our own; no logo, mascot or footage.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const pop2 = (x, y, s, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-34, 190, 68, 190, 30, D_G); fillRR(-150, -270, 300, 480, 110, col); line(-80, -170, -80, 90, D_L, 26); line(20, -190, 20, 110, D_L, 26); ctx.restore(); };
  // side-view bow: legs stay put, the back folds forward from the hip
  const bower = (x, y, h, col, k) => { const u = h / 100, hip = y - 40 * u, th = 1.25 * k, sx = x + Math.sin(th) * 30 * u, sy = hip - Math.cos(th) * 30 * u; line(x - 3 * u, hip, x - 7 * u, y - 2 * u, col, 10 * u); line(x + 3 * u, hip, x + 7 * u, y - 2 * u, col, 10 * u); line(x, hip, sx, sy, col, 22 * u); line(sx, sy, sx - 4 * u * k, sy + 27 * u, col, 7 * u); circle(x + Math.sin(th) * 49 * u, hip - Math.cos(th) * 49 * u, 12.5 * u, col); };
  const crowd = (bow) => { for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) bower(120 + i * 125 + (r % 2) * 30, 700 + r * 160, 150 + r * 8, r === 3 ? D_W : D_G, bow); };
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.26]], draw(t, a, c, L) { dHead('JAPAN · TV AD'); crowd(ease.inOut(seg(t, ch(L, 1) - 0.1, ch(L, 1) + 0.4))); dStamp('SORRY', CX, 450, t, ch(L, 2) - 0.05, 130, -0.05, false); dStamp('FOR 10 YEN', CX, 1300, t, ch(L, 3), 90, 0.03, true); } },
    { type: 'art', draw(t, a, c, L) { dHead('THE PRODUCT'); pop2(CX, 800 + Math.sin(t * 2) * 8, 1.25); dStamp('GARIGARI-KUN', CX, 1320, t, ch(L, 3) - 0.05, 90, -0.04); } },
    { type: 'art', sfx: [[1, 'dding', 0.18]], draw(t, a, c, L) { dHead('THE PRICE'); dBig('¥60', 760, t, ch(L, 1) - 0.1, 400); dStamp('25 YEARS', CX, 1160, t, ch(L, 2) - 0.05, 130, -0.05, false); } },
    { type: 'art', sfx: [[2, 'dthud', 0.24]], draw(t, a, c, L) { dHead('2016'); const up = t > ch(L, 2) - 0.1; dBig('¥60', 620, t, -0.4, 260, up ? D_G : D_W); if (up) line(260, 620, 820, 620, D_W, 18); dBig('¥70', 1060, t, ch(L, 2) - 0.1, 420); } },
    { type: 'art', sfx: [[3, 'dthud', 0.3]], draw(t, a, c, L) { dHead('THE AD'); ground(1310); crowd(ease.inOut(seg(t, ch(L, 3) - 0.1, ch(L, 3) + 0.6))); dStamp('25 YEARS, BUT...', CX, 450, t, ch(L, 2) - 0.05, 76, -0.04, false); } },
    { type: 'art', sfx: [[2, 'dding', 0.16], [6, 'dglitch', 0.14]], draw(t, a, c, L) { dHead('YOUR SHOP'); fillRR(260, 440, 560, 800, 24, D_W); text('RECEIPT', CX, 540, 54, 900, '#000', 'center', 0.14); line(310, 610, 770, 610, '#000', 5); text('HAIRCUT', CX, 720, 56, 800, '#000', 'center', 0.06); const k = t > ch(L, 2) - 0.1; text(k ? '$35' : '$30', CX, 900, 210, 900, '#000', 'center', 0); if (k) text('WAS $30', CX, 1090, 48, 800, D_D, 'center', 0.06); dStamp('NOBODY TOLD ME', CX, 1300, t, ch(L, 6) - 0.05, 76, -0.05, true); } },
    { type: 'art', noWhoosh: true, sfx: [[1, 'dmsg', 0.2]], rows: [['Ava', 91], ['Nina', 84], ['Sam', 38], ['Joy', 26]], msg: ['Hey Sam, been a while.', 'Cut this week?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'icesorry', who: 'Sam', scenes: S };
})();
