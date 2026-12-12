// MsgHealth · buckleys · Buckley's Mixture "bad taste" advertising. Sources: buckleys.ca "Brief history of bad taste" (sales sliding from the 1960s; 1986 transit
// ads featuring Frank Buckley; "nightmares that someone gives me a taste of my own medicine"; company-reported market share gain), strategyonline.ca (Frank Buckley
// as spokesperson; tagline from 1987). Drawings are our own generic bottle, spoon and posters; no real label, logo or ad is reproduced.
(() => {
  const INK = '#000';
  const card = (y, h) => fillRR(110, y, 860, h, 30, '#fff');
  const msg = (rows, y, size = 54) => rows.forEach((r, i) => text(r, CX, y + i * size * 1.35, size, 800, INK, 'center', 0));
  const bottle = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-55, -300, 110, 70, 10, D_W); fillRR(-40, -235, 80, 60, 4, D_G); fillRR(-150, -180, 300, 470, 46, D_D); strokeRR(-150, -180, 300, 470, 46, D_W, 8); fillRR(-118, -60, 236, 220, 12, '#fff'); text('COUGH', 0, 15, 52, 900, INK, 'center', 0.08); text('SYRUP', 0, 85, 52, 900, INK, 'center', 0.08); ctx.restore(); };
  const bars = (t, at) => [300, 270, 230, 185, 140].forEach((h, i) => { const k = ease.out(seg(t, at + i * 0.18, at + i * 0.18 + 0.3)); if (k > 0) fillRR(200 + i * 145, 1040 - h * k * 1.3, 100, h * k * 1.3, 10, i === 4 ? D_W : D_G); });
  const poster = (rows, y, h) => { fillRR(110, y, 860, h, 14, '#fff'); strokeRR(130, y + 20, 820, h - 40, 8, INK, 6); msg(rows, y + 100, 58); };
  const S = [
    { type: 'art', sfx: [[3, 'dimpact', 0.2]], draw(t, a, c, L) { dHead('A TRUE STORY'); bottle(CX, 790, 1.15); dStamp('TASTES AWFUL', CX, 1225, t, ch(L, 3), 88, -0.05, true); } },
    { type: 'art', sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) { dHead('SINCE THE 1960s'); bars(t, a + 0.1); line(180, 1045, 900, 1045, D_W, 6); dStamp('SLIDING', CX, 1190, t, ch(L, 1), 100, 0.04, false); } },
    { type: 'art', sfx: [[1, 'dimpact2', 0.2]], draw(t, a, c, L) { dHead('1986'); fillRR(100, 500, 880, 600, 40, D_D); strokeRR(100, 500, 880, 600, 40, D_W, 8); [150, 420, 690].forEach((x) => fillRR(x, 560, 240, 150, 16, D_G)); fillRR(170, 760, 740, 270, 14, '#fff'); dMan(300, 1010, 220, INK); bottle(780, 910, 0.32); text('THE BOSS', 540, 900, 52, 900, INK, 'center', 0.06); dStamp('FRANK BUCKLEY', CX, 1220, t, ch(L, 1), 66, -0.04, false); } },
    { type: 'art', sfx: [[1, 'dthud', 0.18]], draw(t, a, c, L) { dHead("THE BOSS'S NIGHTMARE"); dMan(330, 1010, 420); fillRR(560, 840, 330, 34, 17, D_W); fillRR(500, 812, 120, 90, 45, D_W); fillRR(520, 828, 80, 40, 20, D_D); bottle(760, 640, 0.55); dStamp('HIS OWN MEDICINE', CX, 1190, t, ch(L, 3), 68, -0.05, true); } },
    { type: 'art', sfx: [[1, 'dimpact2', 0.2]], draw(t, a, c, L) { dHead('THE SLOGAN'); if (t > ch(L, 1)) poster(['IT TASTES', 'AWFUL.'], 500, 290); if (t > ch(L, 2)) poster(['AND IT', 'WORKS.'], 850, 290); } },
    { type: 'art', sfx: [[2, 'dding', 0.18]], draw(t, a, c, L) { dHead('THE COMPANY SAYS'); [110, 150, 210, 300, 400].forEach((h, i) => { const k = ease.out(seg(t, a + 0.1 + i * 0.2, a + 0.4 + i * 0.2)); if (k > 0) fillRR(200 + i * 145, 1040 - h * k, 100, h * k, 10, i === 4 ? D_W : D_G); }); line(180, 1045, 900, 1045, D_W, 6); dStamp('MARKET SHARE UP', CX, 1190, t, ch(L, 2), 70, 0.04, false); } },
    { type: 'art', sfx: [[2, 'dthud', 0.18]], draw(t, a, c, L) { dHead('YOUR SHOP'); card(470, 520); msg(['What tastes', 'awful here?'], 620, 76); ['long wait?', 'hard to book?', 'rushed cut?'].forEach((r, i) => { if (t > ch(L, 2) + i * 0.25) text(r, CX, 790 + i * 68, 48, 800, D_D, 'center', 0); }); dMan(CX, 1300, 250); } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('THE ONES WHO LEFT'); card(540, 460); msg(['No complaint', 'No review', 'No goodbye'], 660, 68); dStamp('GONE QUIET', CX, 1150, t, ch(L, 2), 90, 0.04, true); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 94], ['Andre', 82], ['Mike', 41], ['Chris', 27]], msg: ['Been a while, Mike.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'buckleys', who: 'Mike', scenes: S };
})();
