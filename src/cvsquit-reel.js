// MsgHealth · cvsquit · CVS stops selling tobacco, 2014. Sources: PBS NewsHour 2014-02-05 and 2014-09-03, MPR/NPR 2014-02-05
// (announced Feb 5 with an Oct 1 deadline, about 7,600 stores, about $2 billion in annual revenue per the company, stopped by Sept 3;
// CEO Larry Merlo: tobacco sales "inconsistent with our purpose"). Drawings are our own; no logo or real storefront.
(() => {
  const INK = '#000';
  const card = (y, h) => fillRR(110, y, 860, h, 30, '#fff');
  const msg = (rows, y, size = 54) => rows.forEach((r, i) => text(r, CX, y + i * size * 1.35, size, 800, INK, 'center', 0));
  const floor = () => line(120, 1262, 960, 1262, D_W, 6);
  const cig = (x, y, a, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); fillRR(-130, -20, 260, 40, 8, D_W); fillRR(-130, -20, 75, 40, 8, D_G); ctx.restore(); };
  const banned = (x, y, r) => { cig(x, y, -0.15, r / 190); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.strokeStyle = D_W; ctx.lineWidth = 26; ctx.stroke(); line(x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, D_W, 26); };
  const shelf = (y, full) => { line(150, y, 930, y, D_W, 10); if (full) for (let i = 0; i < 8; i++) { fillRR(170 + i * 95, y - 130, 75, 122, 8, D_L); fillRR(170 + i * 95, y - 130, 75, 34, 8, D_G); } };
  const S = [
    { type: 'art', sfx: [[2, 'dthud', 0.22]], draw(t, a, c, L) { dHead('A TRUE STORY'); dBig('$2B', 640, t, 0.1, 420); text('A YEAR', CX, 880, 90, 900, D_G, 'center', 0.12); banned(CX, 1095, 160); dStamp('ON PURPOSE', CX, 405, t, ch(L, 3), 58, -0.05, false); } },
    { type: 'art', sfx: [[1, 'dding', 0.16]], draw(t, a, c, L) { dHead('FEBRUARY 2014'); card(420, 330); msg(['CVS: no more', 'cigarettes.'], 550, 80); shelf(960, true); shelf(1180, true); } },
    { type: 'art', sfx: [[2, 'dimpact', 0.18]], draw(t, a, c, L) { dHead('EVERY LOCATION'); dBig('7,600', 620, t, ch(L, 2), 300); text('STORES', CX, 820, 90, 900, D_G, 'center', 0.12); for (let i = 0; i < 24; i++) { const x = 190 + (i % 8) * 100, y = 980 + Math.floor(i / 8) * 115, k = dIn(t, a + 0.15 + i * 0.05, 0.25); withFade(k, () => { poly([[x - 36, y - 20], [x, y - 55], [x + 36, y - 20]], D_W); fillRR(x - 30, y - 20, 60, 52, 4, D_L); fillRR(x - 9, y + 2, 18, 30, 2, D_K); }); } } },
    { type: 'art', sfx: [[2, 'dcash', 0.2]], draw(t, a, c, L) { dHead('THE PRICE'); dBig('$2,000,000,000', 560, t, ch(L, 2), 160); text('IN YEARLY SALES', CX, 700, 56, 900, D_G, 'center', 0.1); for (let i = 0; i < 9; i++) { const q = Math.max(0, t - a); cig(190 + (i * 97) % 720, 790 + ((i * 131 + q * 150) % 400), i * 0.7 + q * 0.8, 0.8); } dStamp('GONE', CX, 1230, t, ch(L, 3), 100, -0.05, false); } },
    { type: 'art', sfx: [[2, 'dthud', 0.16]], draw(t, a, c, L) { dHead('THE CEO, LARRY MERLO'); card(460, 420); msg(['"...inconsistent', 'with our', 'purpose."'], 580, 80); dMan(CX, 1262, 320); floor(); } },
    { type: 'art', sfx: [[1, 'dding', 0.18]], draw(t, a, c, L) { dHead('SEPTEMBER 2014'); shelf(700, false); shelf(930, false); shelf(1160, false); dStamp('PROMISED: OCT 1', CX, 560, t, a + 0.15, 64, -0.03, false); dStamp('DONE EARLY', CX, 1045, t, ch(L, 1), 96, -0.06, false); } },
    { type: 'art', sfx: [[1, 'dthud', 0.18]], draw(t, a, c, L) { dHead('YOUR CHAIR'); card(480, 330); msg(['What would you', 'turn down?'], 610, 76); dMan(CX, 1262, 340); floor(); } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('AT THE BOWL'); card(470, 280); msg(['"Can we go', 'one more level?"'], 585, 66); if (t > ch(L, 2)) { card(800, 190); msg(['"Not today."'], 920, 78); } dMan(360, 1262, 220); dMan(720, 1262, 220, D_L); floor(); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Ava', 93], ['Nina', 85], ['Tasha', 43], ['Joy', 28]], msg: ['Hey Tasha, how is', 'your hair holding up?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'cvsquit', who: 'Tasha', scenes: S };
})();
