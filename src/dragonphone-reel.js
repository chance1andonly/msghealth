// MsgHealth · dragonphone · Samsung Canada and the dragon doodle, 2012: Shane Bennett asked Samsung Canada on Facebook (May 2012) for a free Galaxy S III
// and attached a dragon drawing; Samsung declined, called the drawing epic and sent back a kangaroo on a unicycle; he posted the exchange online; in late
// August 2012 Samsung sent him a Galaxy S III customised with his dragon. Sources: KSL 2012-08-30, TechCrunch 2012-08-28, Engadget 2012-08-29, PR Daily 2012-05-30.
// The dragon and kangaroo below are our own doodles (labelled on screen), not copies of the originals. No logos.
(() => {
  const INK = '#000';
  const ring2 = (x, y, r, w = 9) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.strokeStyle = INK; ctx.lineWidth = w; ctx.stroke(); };
  const path = (pts, w = 9, col = INK) => { for (let i = 1; i < pts.length; i++) line(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], col, w); };
  // crude dragon, drawn about (0,0), roughly 620 x 420
  const dragon = (x, y, s, fire = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    path([[-150, 40], [-90, -20], [20, -20], [90, 40], [60, 110], [-60, 130], [-140, 100], [-150, 40]], 11); // body
    path([[60, -5], [100, -110], [150, -150]], 11); path([[90, 45], [140, -60], [185, -90]], 11); // neck
    path([[150, -150], [230, -170], [262, -135], [200, -125], [255, -100], [185, -90]], 11); circle(196, -148, 9, INK); // head, open mouth
    path([[160, -156], [150, -205], [190, -164]], 9); // horn
    path([[-40, -20], [-90, -170], [-30, -120], [0, -185], [30, -115], [75, -150], [55, -18]], 9); // wing
    path([[-150, 40], [-230, 90], [-300, 60], [-280, 30], [-318, 52]], 11); // tail
    for (const lx of [-90, 20]) path([[lx, 120], [lx - 12, 180], [lx + 30, 180]], 11);
    if (fire > 0) { path([[258, -120], [300, -150], [295, -110], [345, -125], [315, -90], [350, -70], [262, -98]], 8); text('RAWR', 270, -215, 52, 900, INK, 'center', 0.04); }
    ctx.restore(); };
  // kangaroo on a unicycle, wheel centre at (x, y)
  const roo = (x, y, s, spin = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ring2(0, 0, 120, 12); for (let i = 0; i < 3; i++) { const a = spin + i * Math.PI / 3; line(-120 * Math.cos(a), -120 * Math.sin(a), 120 * Math.cos(a), 120 * Math.sin(a), INK, 6); }
    path([[0, 0], [0, -175]], 12); path([[-55, -175], [55, -175]], 16); // post and seat
    path([[-40, -190], [-70, -280], [-30, -370], [30, -385], [55, -300], [30, -195], [-40, -190]], 11); // body
    path([[20, -382], [45, -450], [115, -440], [110, -405], [45, -385]], 11); circle(70, -430, 8, INK); // head
    path([[48, -450], [30, -540], [70, -455]], 9); path([[70, -455], [90, -535], [95, -446]], 9); // ears
    path([[45, -320], [105, -285], [125, -305]], 9); // arm
    path([[-50, -215], [-160, -130], [-215, -40]], 16); // tail
    path([[-10, -195], [60, -120], [15, -45], [85, -35]], 13); // leg and big foot
    ctx.restore(); };
  const card = (y, h) => fillRR(110, y, 860, h, 30, '#fff');
  const msg = (rows, y, size = 54) => rows.forEach((r, i) => text(r, CX, y + i * size * 1.35, size, 800, INK, 'center', 0));
  const OURS = () => text('OUR DOODLE, NOT HIS', CX, 1335, 30, 800, D_G, 'center', 0.14);
  const S = [
    { type: 'art', sfx: [[0, 'dimpact', 0.2]], draw(t, a, c, L) { dHead('A TRUE STORY'); card(420, 760); dragon(CX - 25, 850, 1.08); dStamp('FREE PHONE?', CX, 1225, t, 0.3, 82, -0.05, true); OURS(); } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('MAY 2012'); card(640, 430); msg(['I was wondering', 'if I could get a', 'free Galaxy?'], 745, 66); text('TO: SAMSUNG CANADA', CX, 540, 48, 900, '#fff', 'center', 0.12); dStamp('FROM SHANE', CX, 1200, t, ch(L, 1), 70, 0.04, true); } },
    { type: 'art', sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) { dHead('THE ATTACHMENT'); card(430, 780); const k = Math.max(0.001, dIn(t, a + 0.15, 0.5)); withFade(k, () => dragon(CX - 25, 860, 1.12, t > ch(L, 2) ? 1 : 0)); dStamp('dragon.jpg', CX, 520, t, ch(L, 1), 54, -0.04, false); OURS(); } },
    { type: 'art', sfx: [[0, 'dthud', 0.22]], draw(t, a, c, L) { dHead("SAMSUNG'S ANSWER"); dBig('NO.', 720, t, a, 420); for (let i = 0; i < 12; i++) { const x = 180 + (i % 6) * 144, y = 1050 + Math.floor(i / 6) * 150, k = Math.max(0.001, dIn(t, ch(L, 2) + i * 0.05, 0.25)); withFade(k, () => { fillRR(x - 36, y - 60, 72, 120, 14, '#fff'); fillRR(x - 27, y - 46, 54, 86, 6, '#000'); }); } } },
    { type: 'art', sfx: [[1, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('THEY ALSO WROTE'); card(560, 640); msg(['"Your drawing of', 'the dragon is epic,'], 690, 66); if (t > ch(L, 3)) msg(["so we're returning", 'the favor."'], 930, 66); } },
    { type: 'art', sfx: [[1, 'dimpact', 0.22]], draw(t, a, c, L) { dHead('ATTACHED'); card(420, 830); const k = ease.out(seg(t, a, a + 0.9)); ctx.save(); ctx.beginPath(); ctx.rect(110, 420, 860, 830); ctx.clip(); roo(CX + 20 - (1 - k) * 420, 1085, 0.98, t * 2.5); ctx.restore(); OURS(); } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('HE POSTED IT'); card(440, 700); fillRR(150, 500, 90, 90, 45, '#8c8c8c'); fillRR(270, 515, 380, 24, 12, '#8c8c8c'); fillRR(270, 560, 240, 20, 10, '#cfcfcf'); dragon(400, 790, 0.6); roo(770, 1030, 0.52, 0.4); dStamp('PEOPLE LOVED IT', CX, 1250, t, ch(L, 2), 66, -0.04, true); } },
    { type: 'art', sfx: [[2, 'dimpact', 0.22]], draw(t, a, c, L) { dHead('AUGUST 2012'); const k = dIn(t, a + 0.1, 0.5); ctx.save(); ctx.translate(0, (1 - k) * 200); fillRR(CX - 250, 420, 500, 940, 70, '#fff'); ring2(CX, 520, 34, 10); if (t > ch(L, 2)) dragon(CX - 8, 920, 0.62); ctx.restore(); dStamp('ONE OF A KIND', CX, 1260, t, ch(L, 3), 60, -0.05, true); } },
    { type: 'art', sfx: [[0, 'dthud', 0.18]], draw(t, a, c, L) { dHead('THE USUAL REPLY'); card(560, 560); msg(['Thank you for', 'contacting us.', 'We cannot assist', 'with this request.'], 680, 60); dStamp('THE END', CX, 1250, t, ch(L, 2), 84, -0.05, true); } },
    { type: 'art', sfx: [[1, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('YOUR PHONE, 12:04 AM'); card(520, 270); msg(['does this haircut', 'exist?? (see drawing)'], 615, 52); const k = dIn(t, ch(L, 3), 0.35); if (k > 0) withFade(k, () => { fillRR(250, 880, 720, 260, 40, '#8c8c8c'); msg(['It does now.', 'Friday at 3?'], 970, 60); }); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 94], ['Andre', 82], ['Shane', 41], ['Chris', 27]], msg: ['Been a while, Shane.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'dragonphone', who: 'Shane', scenes: S };
})();
