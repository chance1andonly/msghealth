// MsgHealth · birdmath · Smart USA's reply to a bird-dropping joke, June 2012. Sources: autoblog.com (2012-06-21), jalopnik.com/5920226,
// webpronews.com (tweet and reply wording, timestamps 17 and 19 June, "Outsmarted"), Bloomberg 2013 teaser (4.5 million). Turkey and emu figures are
// single-source and left out. The car, bird and message cards are our own generic drawings; no real logo, car design or app screen is reproduced.
(() => {
  const INK = '#000';
  const card = (y, h) => fillRR(110, y, 860, h, 30, '#fff');
  const msg = (rows, y, size = 54) => rows.forEach((r, i) => text(r, CX, y + i * size * 1.35, size, 800, INK, 'center', 0));
  // a tiny generic two-seater; squash 0..1 flattens the roof
  const car = (x, y, s, sq = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + 0.18 * sq), s * (1 - 0.45 * sq));
    fillRR(-230, -190, 460, 150, 50, D_W); fillRR(-150, -340, 290, 190, 70, D_W); fillRR(-118, -310, 108, 108, 26, D_K); fillRR(12, -310, 100, 108, 26, D_K); fillRR(178, -140, 40, 34, 10, D_G);
    [-135, 135].forEach((w) => { circle(w, -30, 66, D_D); circle(w, -30, 26, D_L); }); ctx.restore(); };
  const bird = (x, y, s, f = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(-20, 0, -110, -50 - 45 * f, D_W, 24); line(20, 0, 110, -50 - 45 * f, D_W, 24); circle(0, 4, 40, D_W); circle(38, -26, 26, D_W); poly([[60, -32], [92, -24], [60, -14]], D_G); circle(46, -32, 5, INK); ctx.restore(); };
  const splat = (x, y, r) => { circle(x, y, r, D_L); [[-1.1, 0.3, 0.45], [1.0, 0.1, 0.5], [0.3, -0.9, 0.35], [-0.5, 1.0, 0.3], [0.7, 0.9, 0.25]].forEach(([dx, dy, k]) => circle(x + dx * r, y + dy * r, r * k, D_L)); };
  const floor = () => line(120, 1052, 960, 1052, D_W, 6);
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.22]], draw(t, a, c, L) { dHead('A TRUE STORY'); floor(); const k = ease.in(seg(t, a + 0.05, ch(L, 1) + 0.15)); car(CX, 1010, 1.35, ease.out(seg(t, ch(L, 1) + 0.15, ch(L, 1) + 0.4))); bird(330 + 40 * t, 470, 1.1, Math.sin(t * 12)); if (k < 1) splat(CX, 420 + 260 * k, 36); else splat(CX, 1010 - 340 * 1.35 * (1 - 0.45 * ease.out(seg(t, ch(L, 1) + 0.15, ch(L, 1) + 0.4))), 62); dStamp('TOTALED?', CX, 1220, t, ch(L, 2), 96, -0.05, true); } },
    { type: 'art', sfx: [[0, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('JUNE 2012'); card(520, 430); dotPerson(220, 620, 110, INK); text('A MAN ONLINE', 310, 625, 40, 800, D_D, 'left', 0.08); msg(['Saw a bird had', 'crapped on a Smart Car.', 'Totaled it.'], 740, 56); } },
    { type: 'art', sfx: [[2, 'dthud', 0.16]], draw(t, a, c, L) { dHead('THE JOKE'); card(500, 300); msg(['Totaled it.'], 650, 84); dMan(CX, 1180, 300); dStamp('NO REPLY EXPECTED', CX, 1270, t, ch(L, 2), 58, 0.04, false); } },
    { type: 'art', sfx: [[2, 'dmsg', 0.24]], draw(t, a, c, L) { dHead('TWO DAYS LATER'); dBig('2', 650, t, a + 0.05, 420); text('DAYS', CX, 880, 90, 900, D_G, 'center', 0.1); if (t > ch(L, 2)) { card(970, 230); msg(['New reply from', 'THE CAR COMPANY'], 1050, 54); } } },
    { type: 'art', sfx: [[3, 'dimpact', 0.22]], draw(t, a, c, L) { dHead('THE REPLY'); card(440, 330); msg(["Couldn't have been", 'one bird.'], 555, 66); if (t > ch(L, 2)) { dBig('4,500,000', 950, t, ch(L, 2), 230); text('BIRD DROPPINGS', CX, 1110, 58, 900, D_G, 'center', 0.08); for (let i = 0; i < 14; i++) splat(160 + (i % 7) * 127, 1210 + Math.floor(i / 7) * 90, 22); } } },
    { type: 'art', sfx: [[2, 'dding', 0.18]], draw(t, a, c, L) { dHead('THEIR WORDS'); card(470, 340); msg(['Seriously,', 'we did the math.'], 590, 74); line(120, 1100, 960, 1100, D_W, 6); car(CX, 1090, 0.68); dStamp('STILL STANDING', CX, 1230, t, ch(L, 2), 68, -0.05, true); } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('HIS ANSWER'); card(520, 360); dotPerson(220, 615, 110, INK); text('THE SAME MAN', 310, 620, 40, 800, D_D, 'left', 0.08); msg(['Outsmarted.'], 780, 100); dStamp('ONE GOOD REPLY', CX, 1130, t, ch(L, 2), 76, -0.04, false); } },
    { type: 'art', sfx: [[3, 'dthud', 0.18]], draw(t, a, c, L) { dHead('YOUR SHOP'); card(470, 500); msg(['"Waited', '30 minutes."'], 610, 78); text('an example comment', CX, 850, 40, 700, D_D, 'center', 0); dStamp('NO ANSWER', CX, 1070, t, ch(L, 3), 92, 0.04, true); dMan(CX, 1375, 190); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 94], ['Andre', 82], ['Mike', 41], ['Chris', 27]], msg: ['Been a while, Mike.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'birdmath', who: 'Mike', scenes: S };
})();
