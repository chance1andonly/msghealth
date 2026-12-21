// MsgHealth · saltedcake · original fiction (bakery that salted 40 cakes and texted first), labelled made-up; no real person, brand or footage.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const tag = (s) => text(s, CX, 250, 28, 800, D_G, 'center', 0.14);
  const sea = (y) => { for (let i = 0; i < 4; i++) { ctx.beginPath(); for (let x = 0; x <= W; x += 40) { const yy = y + i * 46 + Math.sin(x / 70 + i) * 8; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.strokeStyle = i ? D_G : D_W; ctx.lineWidth = 5; ctx.stroke(); } };
  const pie = (x, y, s, burnt) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-150, -90, 300, 180, 18, burnt ? D_K : D_W); strokeRR(-150, -90, 300, 180, 18, D_W, 10); line(-150, -20, 150, -20, burnt ? D_W : D_G, 10); line(0, -90, 0, -150, D_W, 10); circle(0, -165, 14, D_W); if (burnt) for (let i = 0; i < 3; i++) line(-50 + i * 50, -170, -50 + i * 50 + Math.sin(t0 * 3 + i) * 20, -260, D_G, 10); ctx.restore(); };
  let t0 = 0;
  const grid = (t, a, n, burnt) => { for (let i = 0; i < 40; i++) { const x = 130 + (i % 8) * 117, y = 560 + Math.floor(i / 8) * 130; circle(x, y, 44, i < n ? (burnt ? D_K : D_W) : D_D); ring(x, y, 44, D_W, 4); } };
  const S = [
    { type: 'art', sfx: [[2, 'dding', 0.16]], draw(t, a, c, L) { t0 = t; tag('MADE UP · A BAKERY STORY'); grid(t, a, Math.floor(clamp((t - a) / 1.6) * 40), true); dStamp('40 SALTED', CX, 1200, t, ch(L, 1), 100, -0.04, false); dStamp('40 TEXTS', CX, 1350, t, ch(L, 2), 80, 0.03, true); } },
    { type: 'art', draw(t, a, c, L) { t0 = t; dHead('SATURDAY MORNING'); ground(1180); fillRR(180, 640, 720, 540, 12, D_K); strokeRR(180, 640, 720, 540, 12, D_W, 6); fillRR(240, 560, 600, 90, 12, D_W); text("MARLOW'S", CX, 625, 56, 900, '#000', 'center', 0.06); dStamp('CEDAR FALLS', CX, 1340, t, ch(L, 3), 90, -0.03, false); } },
    { type: 'art', draw(t, a, c, L) { t0 = t; dHead('THE CAKES'); pie(CX, 880, 1.7, true); dStamp('SALTY', CX, 520, t, ch(L, 2), 130, -0.04, false); dStamp('TASTES LIKE SEA', CX, 1400, t, ch(L, 3), 80, 0.03, true); } },
    { type: 'art', draw(t, a, c, L) { t0 = t; dHead('MARLOW CHOOSES'); dMan(CX, 1260, 600, D_W); dStamp('STAY QUIET?', 300, 480, t, ch(L, 1), 70, -0.05, false); dStamp('TEXT FIRST?', 780, 640, t, ch(L, 2), 70, 0.05, true); } },
    { type: 'art', sfx: [[1, 'dmsg', 0.18]], draw(t, a, c, L) { t0 = t; dHead('HER TEXT'); fillRR(140, 520, 800, 560, 50, D_W); ['We salted your cake.', 'A fresh one is', 'on us.'].forEach((r, i) => text(r, CX, 680 + i * 110, 58, 800, '#000', 'center', 0)); dStamp('SENT TO 40', CX, 1250, t, ch(L, 4), 100, -0.04, false); } },
    { type: 'art', sfx: [[2, 'dding', 0.18]], draw(t, a, c, L) { t0 = t; dHead('THAT WEEKEND'); grid(t, a, 37, false); dStamp('37 CAME BACK', CX, 1200, t, ch(L, 1), 90, -0.03, false); dStamp('3 SENT A HEART', CX, 1350, t, ch(L, 2) , 66, 0.03, true); } },
    { type: 'art', draw(t, a, c, L) { t0 = t; dHead('WHAT THEY HATE'); dStamp('FORGIVEN', CX, 620, t, ch(L, 1), 100, -0.04, false); dStamp('REMEMBERED', CX, 1000, t, ch(L, 3), 130, 0.03, true); } },
    { type: 'art', sfx: [[2, 'dglitch', 0.14]], rows: [["Ava", 91], ["Nina", 84], ["Sam", 38], ["Joy", 26]], msg: ["Hey Sam, we noticed you", "missed us. Cut this week?"], draw(t, a, c, L) { dHealth(t, a, c, L); } },
    { type: 'art', noWhoosh: true, draw(t, a, c, L) { dHead('OWN RHYTHM'); [["SAM", "every 3 weeks", "7 weeks ago", 1], ["AVA", "every 8 weeks", "7 weeks ago", 0]].forEach(([n, u, last, late], i) => { const y = 440 + i * 430, k = dIn(t, a + i * 0.5); withFade(k, () => { fillRR(110, y, 860, 360, 30, late ? D_W : D_K); strokeRR(110, y, 860, 360, 30, D_G, 4); const ink = late ? '#000' : '#fff'; text(n, CX, y + 80, 70, 900, ink, 'center', 0.04); text('usually ' + u, CX, y + 165, 46, 700, ink, 'center', 0); text('last visit ' + last, CX, y + 232, 46, 700, ink, 'center', 0); text(late ? 'OVERDUE' : 'ON TRACK', CX, y + 312, 52, 900, ink, 'center', 0.1); }); }); } },
  ];
  window.REEL = { name: 'saltedcake', who: 'Sam', scenes: S };
})();
