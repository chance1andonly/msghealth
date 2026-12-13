// MsgHealth · neglect · Marmite 'End Marmite Neglect' TV ad, 2013 (a spoof rescue unit). Sources: Marketing Week and HuffPost UK (504 ASA complaints,
// no investigation), Adweek (jars rehomed; 'more than 400 complaints', the low figure is used). Jar and people are our own drawings; no logo or packaging.
(() => {
  const INK = '#000';
  const card = (y, h) => fillRR(110, y, 860, h, 30, '#fff');
  const msg = (rows, y, size = 54, col = INK) => rows.forEach((r, i) => text(r, CX, y + i * size * 1.35, size, 800, col, 'center', 0));
  const floor = () => line(120, 1262, 960, 1262, D_W, 6);
  const jar = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    fillRR(-70, -250, 140, 60, 12, D_W); fillRR(-105, -195, 210, 195, 55, D_L); fillRR(-90, -145, 180, 100, 10, D_K); text('YEAST', 0, -117, 34, 900, D_W, 'center', 0.05); text('SPREAD', 0, -75, 34, 900, D_W, 'center', 0.05);
    circle(-35, -170, 9, INK); circle(35, -170, 9, INK); ctx.restore(); };
  const can = (x, y) => { fillRR(x - 70, y - 190, 140, 190, 14, D_D); line(x - 70, y - 160, x + 70, y - 160, D_G, 6); line(x - 70, y - 30, x + 70, y - 30, D_G, 6); };
  const beam = (x, y, tx, ty, w) => { poly([[x, y], [tx - w, ty], [tx + w, ty]], 'rgba(255,255,255,0.22)'); };
  const S = [
    { type: 'art', sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) { dHead('RESCUE UNIT'); line(120, 1100, 960, 1100, D_W, 14); const q = Math.sin(t * 3.2); beam(150, 500, CX + q * 260, 1095, 150); can(230, 1093); can(850, 1093); jar(CX, 1093, 1.45, Math.sin(t * 9) * 0.04); dStamp('ABANDONED', CX, 560, t, 0.05, 92, -0.05, false); dDust(t, 150, 600, 780, 480, 40, 0.7); } },
    { type: 'art', sfx: [[1, 'dding', 0.16]], draw(t, a, c, L) { dHead('BRITISH TV, 2013'); fillRR(160, 440, 760, 640, 50, D_W); fillRR(195, 475, 690, 530, 30, D_K); jar(CX, 960, 1.3); beam(230, 500, CX, 960, 170); line(380, 1080, 300, 1180, D_W, 18); line(700, 1080, 780, 1180, D_W, 18); dStamp('A REAL AD', CX, 1230, t, ch(L, 1), 78, -0.04, false); } },
    { type: 'art', sfx: [[1, 'dthud', 0.16]], draw(t, a, c, L) { dHead('DOOR TO DOOR'); line(120, 1000, 960, 1000, D_W, 14); const k = ease.out(seg(t, ch(L, 2) - 0.2, ch(L, 2) + 0.7)); jar(CX, 993, 1.1); for (let i = 0; i < 2; i++) { can(CX - 75 - k * 260 - i * 150, 993); can(CX + 75 + k * 260 + i * 150, 993); } beam(CX, 420, CX, 993, 120 + 60 * k); dStamp('WAY IN THE BACK', CX, 1160, t, ch(L, 3), 64, -0.04, false); } },
    { type: 'art', sfx: [[1, 'dding', 0.18]], draw(t, a, c, L) { dHead('REHOMED'); floor(); poly([[650, 760], [800, 610], [950, 760]], D_W); fillRR(680, 760, 240, 500, 8, D_G); fillRR(760, 1070, 90, 190, 6, D_K); const k = ease.out(seg(t, a, a + 3)), x = 200 + k * 330; dMan(x, 1262, 440, D_W, { run: t * 7 }); jar(x + 120, 1030, 0.65); dStamp('NEW HOME', CX, 480, t, ch(L, 1), 84, -0.04, false); } },
    { type: 'art', sfx: [[3, 'dimpact', 0.18]], draw(t, a, c, L) { dHead('THEN THE COMPLAINTS'); dBig('400+', 620, t, ch(L, 3), 340); for (let i = 0; i < 18; i++) { const q = seg(t, a + i * 0.09, a + i * 0.09 + 0.4); if (q <= 0) continue; env(150 + (i % 6) * 135, 860 + Math.floor(i / 6) * 125 - (1 - q) * 160, 115, 80, '#ffffff', q); } } },
    { type: 'art', sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) { dHead('THE UK AD WATCHDOG'); card(520, 420); msg(['Complaints', 'received.'], 660, 76); dStamp('NO INVESTIGATION', CX, 1050, t, ch(L, 1), 76, -0.07, false); env(470, 420 , 140, 90, '#ffffff', 1); } },
    { type: 'art', sfx: [[3, 'dthud', 0.18]], draw(t, a, c, L) { dHead('THE ACTUAL PROBLEM'); line(120, 1100, 960, 1100, D_W, 14); jar(CX, 1093, 1.3); can(250, 1093); can(830, 1093); dDust(t, 250, 600, 580, 480, 50, 0.8, 26); dStamp('NOT THROWN OUT', CX, 500, t, ch(L, 1), 70, -0.04, false); dStamp('JUST FORGOTTEN', CX, 660, t, ch(L, 3), 78, 0.04, false); } },
    { type: 'art', sfx: [[3, 'dding', 0.18]], draw(t, a, c, L) { dHead('YOUR CLIENT LIST'); const names = ['Booked', 'Booked', 'Booked', 'Theo, 11 weeks']; names.forEach((n, i) => { const y = 440 + i * 190, hot = i === 3 && t > ch(L, 2); fillRR(150, y, 780, 150, 30, hot ? D_W : 'rgba(255,255,255,0.07)'); strokeRR(150, y, 780, 150, 30, 'rgba(255,255,255,0.3)', 3); dotPerson(240, y + 70, 95, hot ? INK : D_G); text(n, 340, y + 77, 56, 800, hot ? INK : D_G, 'left', 0); }); beam(930, 300, 540 + Math.sin(t * 3) * 80, 1085, 260); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Ava', 93], ['Nina', 85], ['Theo', 43], ['Joy', 28]], msg: ['Hey Theo, your chair', 'misses you. This week?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'neglect', who: 'Theo', scenes: S };
})();
