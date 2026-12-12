// MsgHealth · mailmom · Japan Post's "Mimamori" (watch over) visit service. Sources: post.japanpost.jp/life/mimamori (2,500 yen a month tax included; monthly visit of
// about 30 minutes by post office staff; notes complexion, conversation, state of the home; photo report to family), japanpost.jp sustainability page (since 2017).
// Drawings are our own; no Japan Post mark is reproduced.
(() => {
  const INK = '#000';
  const house = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-260, -300, 520, 300, 8, D_D); poly([[-320, -290], [0, -520], [320, -290]], D_W); fillRR(-60, -190, 120, 190, 8, D_K); circle(30, -95, 9, D_W); [-190, 110].forEach((a) => { fillRR(a, -220, 90, 90, 6, D_L); line(a + 45, -220, a + 45, -130, INK, 6); line(a, -175, a + 90, -175, INK, 6); }); ctx.restore(); };
  const card = (y, h) => fillRR(110, y, 860, h, 30, '#fff');
  const worker = (x, y, h) => { dMan(x, y, h); fillRR(x - h * 0.15, y - h * 1.04, h * 0.3, h * 0.09, 8, D_G); fillRR(x + h * 0.1, y - h * 0.55, h * 0.22, h * 0.2, 8, D_G); };
  const mum = (x, y, h) => { dMan(x, y, h, D_L); circle(x, y - h * 0.99, h * 0.07, D_L); };
  const env = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-110, -70, 220, 140, 10, '#fff'); line(-105, -62, 0, 18, INK, 8); line(105, -62, 0, 18, INK, 8); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[3, 'dimpact', 0.2]], draw(t, a, c, L) { dHead('A REAL SERVICE IN JAPAN'); house(640, 1080); worker(120 + Math.min(1, (t - a) / 2.2) * 220, 1080, 330); env(300 + Math.sin(t * 4) * 16, 640, 0.9); dStamp('CHECK ON MOM', CX, 1220, t, ch(L, 3), 82, -0.05, true); } },
    { type: 'art', sfx: [[1, 'dthud', 0.18]], draw(t, a, c, L) { dHead('THE PRICE'); dBig('¥2,500', 700, t, ch(L, 1), 270); withFade(dIn(t, ch(L, 2)), () => text('A MONTH', CX, 920, 80, 800, D_W, 'center', 0.12)); env(CX, 1120); } },
    { type: 'art', sfx: [[1, 'dthud', 0.2], [1, 'dthud', 0.18, 0.3]], draw(t, a, c, L) { dHead('ONCE A MONTH'); house(600, 1080, 1.1); worker(360, 1080, 340); if (t > ch(L, 1)) [0, 1, 2].forEach((i) => ring(540, 900, 30 + i * 34 + ((t * 60) % 30), 'rgba(255,255,255,0.45)', 6)); dStamp('ABOUT 30 MINUTES', CX, 1220, t, ch(L, 3), 66, 0.04, false); } },
    { type: 'art', sfx: [[1, 'dding', 0.16]], draw(t, a, c, L) { dHead('WHAT THEY NOTICE'); card(470, 640); [['HER FACE', 1], ['HOW SHE TALKS', 2], ['THE HOUSE', 4]].forEach(([r, k], i) => { const y = 590 + i * 180; fillRR(190, y - 45, 90, 90, 14, INK); strokeRR(190, y - 45, 90, 90, 14, D_D, 4); if (t > ch(L, k)) { line(208, y, 228, y + 22, D_W, 12); line(228, y + 22, 264, y - 24, D_W, 12); } text(r, 330, y + 4, 66, 800, INK, 'left', 0); }); mum(CX, 1360, 200); } },
    { type: 'art', sfx: [[1, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('THEN THE FAMILY HEARS'); card(440, 700); text('VISIT REPORT', CX, 530, 62, 900, INK, 'center', 0.08); fillRR(200, 590, 680, 380, 16, D_D); mum(420, 940, 280); house(720, 940, 0.5); [0, 1].forEach((i) => fillRR(220, 1010 + i * 52, 640 - i * 200, 26, 13, D_G)); dStamp('WITH PHOTOS', CX, 1220, t, ch(L, 2), 84, -0.04, true); } },
    { type: 'art', sfx: [[3, 'dthud', 0.16]], draw(t, a, c, L) { dHead('THE QUIET ONES'); [0, 1, 2, 3].forEach((i) => { ctx.save(); ctx.globalAlpha *= i === 2 ? 1 - 0.85 * seg(t, ch(L, 1), ch(L, 1) + 1.4) : 1; dMan(210 + i * 220, 1000, 320); ctx.restore(); }); line(80, 1010, 1000, 1010, D_W, 6); dStamp('NO ANNOUNCEMENT', CX, 1200, t, ch(L, 3), 70, 0.04, false); } },
    { type: 'art', sfx: [[1, 'dimpact2', 0.2]], draw(t, a, c, L) { dHead('YOUR BOOK'); card(520, 520); ['WEEK 4', 'WEEK 6', 'WEEK 9'].forEach((r, i) => { const y = 620 + i * 150; text(r, 200, y, 62, 800, INK, 'left', 0); if (t > a + 0.3 + i * 0.3) text('?', 850, y, 90, 900, INK, 'center', 0); }); dStamp('WHO KNOCKS?', CX, 1180, t, ch(L, 1), 86, -0.04, true); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 94], ['Andre', 82], ['Rosa', 41], ['Chris', 27]], msg: ['Been a while, Rosa.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'mailmom', who: 'Rosa', scenes: S };
})();
