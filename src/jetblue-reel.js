// MsgHealth · jetblue · JetBlue's Valentine's Day 2007 ice storm. Sources: NPR 2007-02-20 (planes stuck on the runway more than 10 hours; vouchers from $25 to
// the full ticket; Neeleman put the cost of this storm at about $30 million), Daily Record/AP 2007-02-21 (Feb. 14 storm, up to 10 1/2 hours at JFK, hundreds of
// flights canceled, Neeleman "was absolutely painful to watch", Customer Bill of Rights). Drawings are our own; no logos or liveries.
(() => {
  const INK = '#000';
  const path = (pts, w = 9, col = INK) => { for (let i = 1; i < pts.length; i++) line(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], col, w); };
  const card = (y, h) => fillRR(110, y, 860, h, 30, '#fff');
  const msg = (rows, y, size = 54) => rows.forEach((r, i) => text(r, CX, y + i * size * 1.35, size, 800, INK, 'center', 0));
  // side view of a parked airliner, centre (x, y), about 800 wide at s = 1; `faces` puts heads in the windows
  const plane = (x, y, s, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    poly([[250, -60], [350, -240], [400, -240], [380, -40]], col); // tail fin
    fillRR(-390, -75, 780, 150, 75, col); // fuselage
    poly([[-60, 20], [100, 20], [250, 170], [170, 170]], D_G); // wing
    for (let i = 0; i < 11; i++) { const px = -255 + i * 48; fillRR(px - 15, -40, 30, 42, 13, '#000'); circle(px, -16, 9, D_L); }
    poly([[-350, -40], [-305, -40], [-305, -5], [-368, -5]], '#000'); // cockpit
    for (const gx of [-270, 90]) { line(gx, 70, gx, 150, D_G, 12); circle(gx, 165, 30, D_D); }
    ctx.restore(); };
  const snow = (t, y = 380, h = 900) => dDust(t, 80, y, 920, h, 70, 0.9, 70);
  const ground = (y) => fillRR(60, y, 960, 8, 4, D_G);
  const clock = (x, y, r, hrs) => { circle(x, y, r, '#fff'); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(x + Math.sin(a) * r * 0.82, y - Math.cos(a) * r * 0.82, x + Math.sin(a) * r * 0.94, y - Math.cos(a) * r * 0.94, INK, 8); }
    const h = hrs * Math.PI / 6, m = (hrs % 1) * Math.PI * 2; line(x, y, x + Math.sin(h) * r * 0.5, y - Math.cos(h) * r * 0.5, INK, 16); line(x, y, x + Math.sin(m) * r * 0.75, y - Math.cos(m) * r * 0.75, INK, 8); circle(x, y, 14, INK); };
  const S = [
    { type: 'art', sfx: [[0, 'dimpact', 0.2]], draw(t, a, c, L) { dHead('A TRUE STORY'); plane(CX, 820, 1.08); ground(1022); snow(t); dStamp('STILL PARKED', CX, 1200, t, 0.3, 82, -0.05, true); } },
    { type: 'art', sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) { dHead('NEW YORK, FEBRUARY 14, 2007'); plane(CX, 930, 0.95, D_L); ground(1107); snow(t); dStamp("VALENTINE'S DAY", CX, 520, t, a + 0.1, 68, -0.05, true); dStamp('ICE STORM', CX, 1250, t, ch(L, 2), 80, 0.04, false); } },
    { type: 'art', sfx: [[2, 'dimpact', 0.22]], draw(t, a, c, L) { dHead('ON THE GROUND AT JFK'); clock(CX, 700, 260, seg(t, a, ch(L, 3) + 0.3) * 10.2); dBig('10+ HOURS', 1180, t, ch(L, 3), 190); } },
    { type: 'art', sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) { dHead('DEPARTURES'); card(420, 830); ['BOSTON', 'ORLANDO', 'BUFFALO', 'TAMPA', 'DENVER', 'AUSTIN'].forEach((n, i) => { const y = 500 + i * 128; text(n, 170, y, 52, 800, INK, 'left', 0); const k = dIn(t, a + 0.15 + i * 0.14, 0.2); if (k > 0) withFade(k, () => { fillRR(600, y - 42, 310, 84, 14, '#000'); text('CANCELED', 755, y + 3, 40, 900, '#fff', 'center', 0.06); }); }); } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('DAVID NEELEMAN, CEO'); dMan(CX, 800, 320); card(890, 370); if (t > ch(L, 2)) msg(['"...absolutely', 'painful to watch."'], 1025, 70); else msg(['(on camera)'], 1075, 60); } },
    { type: 'art', sfx: [[2, 'dshutter', 0.2]], draw(t, a, c, L) { dHead('SIX DAYS LATER'); const k = dIn(t, a + 0.1, 0.45); ctx.save(); ctx.translate(0, (1 - k) * 220); card(420, 860); msg(['CUSTOMER', 'BILL OF RIGHTS'], 545, 78); for (let i = 0; i < 6; i++) fillRR(190, 770 + i * 74, i % 3 === 2 ? 480 : 700, 22, 11, D_L); ctx.restore(); dStamp('IN WRITING', CX, 1230, t, ch(L, 2), 68, -0.06, true); } },
    { type: 'art', sfx: [[2, 'dcash', 0.2]], draw(t, a, c, L) { dHead('THE PROMISE'); card(560, 480); strokeRR(140, 590, 800, 420, 20, INK, 6); text('TRAVEL VOUCHER', CX, 680, 54, 900, INK, 'center', 0.1); if (t > ch(L, 2)) text('FROM $25', CX, 830, 130, 900, INK, 'center', -0.03); else text('LATE?', CX, 830, 150, 900, INK, 'center', 0); if (t > ch(L, 3)) text('UP TO YOUR FULL FARE', CX, 955, 48, 800, INK, 'center', 0.04); } },
    { type: 'art', sfx: [[3, 'dimpact2', 0.22]], draw(t, a, c, L) { dHead('THE COST, ONE STORM'); dBig('ABOUT', 580, t, a, 110, D_L); dBig('$30', 830, t, ch(L, 3), 380); dBig('MILLION', 1110, t, ch(L, 3) + 0.12, 220); } },
    { type: 'art', sfx: [[0, 'dthud', 0.18]], draw(t, a, c, L) { dHead('THE CHEAP OPTION'); card(540, 540); msg(['We apologize', 'for any', 'inconvenience.'], 680, 76); dStamp("THAT'S IT", CX, 1210, t, ch(L, 3), 76, -0.05, true); } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('YOUR CHAIR, TODAY'); fillRR(110, 520, 720, 260, 40, '#8c8c8c'); msg2(['bro my fade', 'is crooked'], 610); const k = dIn(t, ch(L, 2), 0.35); if (k > 0) withFade(k, () => { fillRR(250, 860, 720, 330, 40, '#fff'); ['My bad. Come in', "Thursday, it's", 'on me.'].forEach((r, i) => text(r, CX + 70, 940 + i * 82, 60, 800, INK, 'center', 0)); }); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 94], ['Andre', 82], ['Mike', 41], ['Chris', 27]], msg: ['Been a while, Mike.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  function msg2(rows, y) { rows.forEach((r, i) => text(r, 470, y + i * 80, 60, 800, INK, 'center', 0)); }
  window.REEL = { name: 'jetblue', who: 'Mike', scenes: S };
})();
