// MsgHealth · finefree · Chicago Public Library drops overdue fines, Oct 1 2019, erasing old fees. Sources: NBC Chicago 2019-11-03 (returns up 240%;
// Commissioner Andrea Telli relaying a patron: "I've been hesitant to come back to the library because I owe these fines"), Fox News/AP same week. Drawings are our own.
(() => {
  const INK = '#000';
  const card = (y, h) => fillRR(110, y, 860, h, 30, '#fff');
  const msg = (rows, y, size = 54, col = INK) => rows.forEach((r, i) => text(r, CX, y + i * size * 1.35, size, 800, col, 'center', 0));
  const floor = () => line(120, 1262, 960, 1262, D_W, 6);
  const book = (x, y, a, s = 1, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); fillRR(-75, -52, 150, 104, 10, col); line(-48, -52, -48, 52, INK, 8); line(-20, -16, 50, -16, INK, 7); line(-20, 12, 30, 12, INK, 7); ctx.restore(); };
  const library = () => { poly([[180, 640], [CX, 480], [900, 640]], D_W); fillRR(200, 650, 680, 40, 6, D_L); for (let i = 0; i < 5; i++) fillRR(240 + i * 137, 710, 55, 480, 10, D_G); fillRR(180, 1200, 720, 60, 8, D_L); fillRR(480, 940, 120, 260, 8, D_K); };
  const S = [
    { type: 'art', sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) { dHead('CHICAGO'); library(); for (let i = 0; i < 14; i++) { const k = ((t * 0.55 + i / 14) % 1), side = i % 2 ? 1 : -1; book(CX + side * (520 - 480 * k), 500 + (i * 97) % 500 + 420 * k * k, side * (1 - k) * 5, 1 - 0.45 * k); } dStamp('FINES: $0', CX, 400, t, 0.05, 80, -0.05, false); } },
    { type: 'art', sfx: [[3, 'dthud', 0.18]], draw(t, a, c, L) { dHead('OCTOBER 2019'); card(430, 520); msg(['OVERDUE FINE', '$$$'], 590, 84); msg(['OLD DEBTS'], 830, 70); const k = seg(t, ch(L, 2), ch(L, 2) + 0.3); if (k > 0) line(170, 500, 170 + 740 * k, 870, INK, 26); dStamp('ERASED', CX, 1080, t, ch(L, 3), 100, -0.07, false); } },
    { type: 'art', sfx: [[3, 'dding', 0.14]], draw(t, a, c, L) { dHead('YOU WOULD THINK'); floor(); dMan(CX, 1262, 420); for (let i = 0; i < 9; i++) { const q = seg(t, a + 0.15 + i * 0.16, a + 0.4 + i * 0.16); if (q > 0) book(820 + (i % 2) * 14, 1210 - i * 92 - (1 - q) * 200, 0.03 * (i % 2 ? 1 : -1), q * 1.1); } dStamp('MINE FOREVER?', 420, 500, t, ch(L, 3), 68, -0.06, false); } },
    { type: 'art', sfx: [[3, 'dimpact', 0.2]], draw(t, a, c, L) { dHead('WITHIN WEEKS'); dBig('+240%', 640, t, ch(L, 3), 300); text('BOOKS RETURNED', CX, 850, 64, 900, D_G, 'center', 0.1); for (let i = 0; i < 24; i++) { const q = seg(t, a + i * 0.08, a + i * 0.08 + 0.35); if (q > 0) book(190 + (i % 8) * 100, 1230 - Math.floor(i / 8) * 110 - (1 - q) * 300, (i % 3 - 1) * 0.08, 0.6); } } },
    { type: 'art', draw(t, a, c, L) { dHead('THE COMMISSIONER, ANDREA TELLI'); floor(); dMan(360, 1262, 440); fillRR(560, 900, 260, 362, 14, D_G); fillRR(530, 870, 320, 40, 8, D_W); line(690, 870, 660, 760, D_W, 10); circle(660, 750, 26, D_W); dStamp('TO THE CITY', CX, 520, t, ch(L, 2), 72, -0.04, false); } },
    { type: 'art', sfx: [[1, 'dding', 0.14]], draw(t, a, c, L) { dHead('ONE PATRON'); card(440, 560); msg(['"I\'ve been hesitant', 'to come back...'], 580, 68); if (t > ch(L, 2)) msg(['...because I owe', 'these fines."'], 810, 68); dMan(CX, 1262, 230); floor(); } },
    { type: 'art', sfx: [[3, 'dthud', 0.18]], draw(t, a, c, L) { dHead('OUTSIDE THE DOOR'); floor(); fillRR(640, 560, 300, 700, 14, D_W); fillRR(670, 600, 240, 660, 8, D_K); circle(705, 930, 16, D_W); const s = Math.sin(t * 2.2) * 50; dMan(330 + s, 1262, 460, D_W, { run: t * 4 }); book(330 + s + 90, 1050, 0.2, 0.8, D_L); dStamp('AWKWARD', 340, 560, t, ch(L, 3), 84, -0.07, false); } },
    { type: 'art', sfx: [[2, 'dding', 0.18]], draw(t, a, c, L) { dHead('YOUR CHAIR'); card(460, 420); msg(['Who feels weird', 'coming back?'], 620, 74); const s = Math.sin(t * 2) * 24; dMan(820 + s, 1262, 300, D_G, { run: t * 3 }); fillRR(260, 1100, 200, 60, 20, D_W); fillRR(270, 940, 50, 200, 20, D_W); line(360, 1160, 360, 1250, D_W, 22); floor(); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Ava', 93], ['Nina', 85], ['Theo', 43], ['Joy', 28]], msg: ['Hey Theo, your chair', 'misses you. This week?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'finefree', who: 'Theo', scenes: S };
})();
