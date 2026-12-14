// MsgHealth · briefing · original fiction: an in-flight style safety briefing about a regular who stopped booking (labelled made-up; no airline).
(() => {
  const INK = '#000';
  const white = (y, h) => fillRR(110, y, 860, h, 30, '#fff');
  const rowsT = (rows, y, size = 60, col = INK) => rows.forEach((r, i) => text(r, CX, y + i * size * 1.35, fit(r, size, 800), 800, col, 'center', 0));
  const floor = () => line(120, 1262, 960, 1262, D_W, 6);
  const tag = () => text('MADE UP · A SAFETY BRIEFING', CX, 250, 28, 800, D_G, 'center', 0.14);
  const seat = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-130, -360, 260, 330, 60, D_D); strokeRR(-130, -360, 260, 330, 60, D_W, 6); fillRR(-170, -60, 340, 80, 24, D_W); fillRR(-18, 20, 36, 120, 8, D_L); fillRR(-120, 136, 240, 26, 12, D_L); ctx.restore(); };
  const attendant = (t, x, h) => { dMan(x, 1320, h, D_W, { arms: Math.sin(t * 3) > 0 ? 'up' : 'down' }); };
  const phone = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-120, -220, 240, 440, 36, D_W); fillRR(-102, -182, 204, 350, 8, INK); circle(0, 196, 14, INK); ctx.restore(); };
  const exit = (x, y) => { fillRR(x - 180, y - 70, 360, 140, 16, D_W); text('EXIT', x - 40, y + 3, 80, 900, INK, 'center', 0.06); poly([[x + 90, y - 34], [x + 150, y], [x + 90, y + 34]], INK); };
  const S = [
    { type: 'art', sfx: [[1, 'dding', 0.18]], draw(t, a, c, L) { tag(); seat(340, 1150, 1.25); attendant(t, 800, 520); dStamp('MISSING', 340, 640, t, 0.05, 90, -0.09, false); dStamp('REMAIN CALM', CX, 420, t, ch(L, 2), 66, 0.03, true); } },
    { type: 'art', sfx: [[2, 'dthud', 0.18]], draw(t, a, c, L) { tag(); dBig('3 WEEKS', 420, t, ch(L, 1), 150); seat(CX, 1150, 1.1); const q = t > ch(L, 2); strokeRR(CX - 190, 560, 380, 100, 20, D_G, 5); if (!(q && t > ch(L, 3))) text('OXYGEN', CX, 612, 40, 900, D_G, 'center', 0.14); if (q) dStamp('NO MASK', CX, 610, t, ch(L, 3), 60, -0.05, false); } },
    { type: 'art', draw(t, a, c, L) { tag(); ring(CX, 640, 130, D_G, 14); fillRR(CX - 56, 600, 112, 110, 56, D_D); line(CX - 130, 500, CX + 130, 780, D_W, 16); text('NO ALARM', CX, 860, 50, 900, D_G, 'center', 0.14); fillRR(140, 940, 800, 130, 24, 'rgba(255,255,255,0.08)'); text('Booking:', 190, 1006, 48, 800, D_W, 'left', 0); text(t > ch(L, 4) ? 'none' : '...', 890, 1006, 56, 900, D_W, 'right', 0); seat(CX, 1260, 0.4); } },
    { type: 'art', sfx: [[3, 'dthud', 0.18]], draw(t, a, c, L) { tag(); floor(); line(CX, 420, CX, 1262, D_D, 10); strokeRR(120, 640, 340, 622, 8, D_G, 6); strokeRR(620, 640, 340, 622, 8, D_W, 6); text('YOU', 290, 580, 44, 900, D_G, 'center', 0.14); text('THEM', 790, 580, 44, 900, D_W, 'center', 0.14); seat(290, 1180, 0.6); const x = 290 + 500 * ease.inOut(seg(t, ch(L, 2) - 0.2, ch(L, 3) + 0.5)); dMan(x, 1262, 300, D_W, { run: t * 8 }); } },
    { type: 'art', sfx: [[2, 'dthud', 0.18]], draw(t, a, c, L) { tag(); exit(CX, 520); floor(); attendant(t, 300, 420); const x = 620 + 360 * ease.in(seg(t, ch(L, 2), ch(L, 2) + 1.4)); dMan(x, 1262, 300, D_W, { run: t * 7 }); dStamp('WEEKS AGO', CX, 760, t, ch(L, 3), 70, -0.06, false); } },
    { type: 'art', sfx: [[2, 'dding', 0.16]], draw(t, a, c, L) { tag(); if (t < ch(L, 2)) { seat(CX, 880, 1.5); strokeRR(CX - 160, 1140, 320, 160, 16, D_G, 5); if (t > ch(L, 1)) text('nothing', CX, 1222, 56, 800, D_G, 'center', 0); } else { phone(CX, 800, 1.55); dStamp('USE THIS', CX, 1260, t, ch(L, 4), 72, -0.05, false); } } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { tag(); phone(CX, 820, 2.15); if (t > ch(L, 2) - 0.05) { fillRR(330, 640, 420, 240, 40, D_W); rowsT(['Hey, you\'re due.', 'Want Thursday?'], 722, 46); } else text('1 short text', CX, 760, 46, 800, D_G, 'center', 0); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Ava', 91], ['Nina', 84], ['Theo', 41], ['Joy', 27]], msg: ['Hey Theo, you are due.', 'Want Thursday?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
    { type: 'art', sfx: [[2, 'dding', 0.18]], draw(t, a, c, L) { tag(); seat(340, 1150, 1.25); attendant(t, 800, 520); dStamp('STILL MISSING', CX, 440, t, ch(L, 2), 76, -0.05, false); } },
  ];
  window.REEL = { name: 'briefing', who: 'Theo', scenes: S };
})();
