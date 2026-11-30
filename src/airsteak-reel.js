// MsgHealth · airsteak (August 2011: Peter Shankman, a Morton's regular with 100,000+ followers, jokingly tweets for a porterhouse before flying Tampa to Newark; a man in a tuxedo meets him with a Morton's bag, the nearest location over 20 miles away) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos, no quoted tweet.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const blob = (pts, col) => { ctx.beginPath(); const n = pts.length, mid = (i) => [(pts[i][0] + pts[(i + 1) % n][0]) / 2, (pts[i][1] + pts[(i + 1) % n][1]) / 2]; ctx.moveTo(...mid(n - 1)); for (let i = 0; i < n; i++) ctx.quadraticCurveTo(pts[i][0], pts[i][1], ...mid(i)); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const steak = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const out = [[-260, -130], [-60, -200], [180, -150], [280, -20], [200, 120], [20, 100], [-70, 180], [-230, 130], [-290, 0]];
    blob(out.map(([a, b]) => [a * 1.08, b * 1.1]), D_W); blob(out, D_G); line(-60, -160, -40, 140, D_W, 44); line(-190, -50, 190, -66, D_W, 44);
    [[-210, 50, -120, 110], [-160, -110, -110, -80], [60, -10, 170, 50], [70, -140, 150, -105]].forEach(([a, b, c2, d]) => line(a, b, c2, d, D_D, 18)); ctx.restore(); };
  const plane = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-110, -22, 220, 44, 22, D_W); poly([[-5, -15], [-75, -125], [-35, -125], [55, -15]], D_W); poly([[-5, 15], [-75, 125], [-35, 125], [55, 15]], D_W); poly([[-85, -15], [-120, -65], [-95, -65], [-55, -15]], D_W); poly([[-85, 15], [-120, 65], [-95, 65], [-55, 15]], D_W); ctx.restore(); };
  const tux = (x, y, h) => { const u = h / 100; line(x - 6 * u, y - 42 * u, x - 9 * u, y - 2 * u, D_L, 10 * u); line(x + 6 * u, y - 42 * u, x + 9 * u, y - 2 * u, D_L, 10 * u); fillRR(x - 18 * u, y - 75 * u, 36 * u, 40 * u, 10 * u, D_L); fillRR(x - 15 * u, y - 73 * u, 30 * u, 36 * u, 7 * u, '#000'); poly([[x - 9 * u, y - 73 * u], [x + 9 * u, y - 73 * u], [x, y - 48 * u]], D_W); poly([[x - 7 * u, y - 74 * u], [x - 7 * u, y - 66 * u], [x, y - 70 * u]], '#000'); poly([[x + 7 * u, y - 74 * u], [x + 7 * u, y - 66 * u], [x, y - 70 * u]], '#000'); line(x - 17 * u, y - 69 * u, x - 29 * u, y - 44 * u, D_L, 8 * u); line(x + 17 * u, y - 69 * u, x + 31 * u, y - 46 * u, D_L, 8 * u); circle(x, y - 87 * u, 12 * u, D_W); };
  const bag = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, -120, 62, Math.PI, 0); ctx.strokeStyle = D_W; ctx.lineWidth = 14; ctx.stroke(); poly([[-125, -120], [125, -120], [145, 150], [-145, 150]], D_W); text('MORTON’S', 0, 22, 48, 900, '#000', 'center', 0.04); ctx.restore(); };
  const pin = (x, y, s = 1, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-52, -92], [52, -92], [0, 0]], col); circle(0, -112, 60, col); circle(0, -112, 22, '#000'); ctx.restore(); };
  const sign = (y, s) => { fillRR(190, y - 62, 700, 124, 16, D_K); strokeRR(190, y - 62, 700, 124, 16, D_W, 5); text(s, CX, y + 3, 58, 900, D_W, 'center', 0.14); };
  const S = [
    { type: 'art', sfx: [[2, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('ARRIVALS');
      plane(lerp(180, 900, seg(t, a, a + 3.4)), 440, 0.8, -0.06);
      const k = ease.back(seg(t, -0.2, 0.3)); xf(CX, 750, 0.9 + 0.1 * clamp(k, 0, 1.1), 0, () => steak(CX, 750, 1.28));
      dStamp('24 OZ STEAK', CX, 1120, t, -0.4, 104, -0.04, true);
      dStamp(t > ch(L, 2) - 0.1 ? 'AT THE AIRPORT' : 'FOR ONE MAN', CX, 1320, t, t > ch(L, 2) - 0.1 ? ch(L, 2) - 0.1 : -0.4, 82, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.18], [3, 'dwhooshsoft', 0.2]], draw(t, a, c, L) {
      dHead('2011');
      const P = (p) => [lerp(250, 830, p), lerp(1040, 560, p) - Math.sin(p * Math.PI) * 190];
      for (let i = 0; i <= 30; i++) { const [x, y] = P(i / 30); circle(x, y, 7, D_D); }
      const k = ease.inOut(seg(t, ch(L, 3) - 0.2, VO_AT[L + 1])), [x, y] = P(k), [x2, y2] = P(Math.min(1, k + 0.02)), [x1, y1] = P(Math.max(0, k - 0.02));
      pin(250, 1040, 1, D_L); pin(830, 560, 1, D_W);
      plane(x, y - 30, 0.85, Math.atan2(y2 - y1, x2 - x1));
      dStamp('TAMPA', 300, 1160, t, ch(L, 3) - 0.1, 66, -0.04, true);
      dStamp('NEWARK', 800, 700, t, ch(L, 4) - 0.1, 66, 0.04, true);
      dStamp('PETER SHANKMAN', CX, 1320, t, ch(L, 1) - 0.05, 76, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dtype', 0.18], [3, 'dmsg', 0.18], [5, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('BEFORE TAKEOFF');
      fillRR(260, 400, 560, 760, 66, D_K); strokeRR(260, 400, 560, 760, 66, D_W, 8); fillRR(450, 424, 180, 34, 17, D_W);
      const k = pop(t, ch(L, 1) - 0.1, 0.35); if (k > 0) xf(CX, 760, clamp(k), 0, () => { fillRR(305, 520, 470, 480, 34, D_W); text('TO: MORTON’S', CX, 580, 44, 900, '#000', 'center', 0.06); line(340, 625, 740, 625, '#000', 4); if (t > ch(L, 5) - 0.2) xf(CX, 790, clamp(pop(t, ch(L, 5) - 0.2, 0.35)), 0, () => { circle(CX, 790, 140, '#000'); steak(CX, 790, 0.38); }); else for (let i = 0; i < 3; i++) circle(CX - 60 + i * 60, 790, 16 + Math.max(0, Math.sin(t * 8 - i)) * 8, '#000'); text('(HE’S JOKING)', CX, 960, 40, 800, '#000', 'center', 0.08); });
      dStamp('A JOKE', CX, 1285, t, ch(L, 1) - 0.05, 96, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.12], [3, 'dthud', 0.26], [5, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('NEWARK AIRPORT'); ground(); sign(450, 'ARRIVALS');
      dMan(220, 1215, 400, D_G); fillRR(120, 880, 200, 110, 10, D_G); text('DRIVER', 220, 938, 42, 900, '#000', 'center', 0.08);
      const k = ease.out(seg(t, ch(L, 2) - 0.2, ch(L, 3) + 0.2)), x = lerp(1250, 640, k); tux(x, 1215, 560); const b = pop(t, ch(L, 4) - 0.1, 0.35); if (b > 0) xf(x + 235, 1000, clamp(b) * 0.95, 0, () => bag(x + 235, 1010, 0.95));
      dStamp('A TUXEDO', CX, 1300, t, ch(L, 3) - 0.05, 96, -0.04);
    } },
    { type: 'art', sfx: [[0, 'dding', 0.14], [1, 'dding', 0.12], [3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('IN THE BAG');
      const box = (x, y, at, fn) => { const e = pop(t, at, 0.3); if (e <= 0) return; xf(x, y, clamp(e), 0, () => { fillRR(x - 215, y - 128, 430, 256, 32, D_K); strokeRR(x - 215, y - 128, 430, 256, 32, D_G, 5); fn(); }); };
      const shrimp = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 66, Math.PI * 0.75, Math.PI * 2.05); ctx.strokeStyle = D_W; ctx.lineWidth = 52; ctx.lineCap = 'round'; ctx.stroke(); [1.0, 1.25, 1.5, 1.75].forEach((q) => { const an = Math.PI * q; line(Math.cos(an) * 42, Math.sin(an) * 42, Math.cos(an) * 90, Math.sin(an) * 90, '#000', 7); }); poly([[-40, 40], [-112, 52], [-76, 104]], D_L); circle(66, 6, 8, '#000'); line(76, -8, 118, -62, D_L, 6); line(86, 4, 134, -30, D_L, 6); ctx.restore(); };
      box(300, 520, a, () => steak(300, 520, 0.54));
      box(780, 520, ch(L, 0) + 0.4, () => { shrimp(720, 505, 0.72); shrimp(850, 545, 0.72); });
      box(300, 800, ch(L, 1) - 0.05, () => { ellipse(255, 820, 105, 74, D_L, -0.4); ellipse(368, 766, 74, 54, D_W, 0.5); [[240, 805], [285, 842], [372, 760]].forEach(([x, y]) => circle(x, y, 7, D_D)); });
      box(780, 800, ch(L, 1) + 0.4, () => { blob([[650, 840], [655, 765], [720, 720], [840, 720], [905, 765], [910, 840], [780, 868]], D_W); [715, 780, 845].forEach((x) => line(x - 20, 752, x + 20, 800, D_G, 13)); });
      box(CX, 1080, ch(L, 3) - 0.1, () => { [460, 484, 508].forEach((x) => line(x, 990, x, 1050, D_W, 12)); line(460, 1050, 508, 1050, D_W, 14); line(484, 1050, 484, 1180, D_W, 24); fillRR(576, 985, 46, 120, 22, D_W); line(599, 1085, 599, 1180, D_W, 24); });
      dStamp(t > ch(L, 3) - 0.1 ? 'EVEN SILVERWARE' : 'THE WHOLE MEAL', CX, 1320, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : a + 0.1, 76, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('THE DRIVE');
      const road = [[170, 1100], [420, 1010], [330, 820], [640, 780], [600, 610], [880, 540]];
      for (let i = 0; i < road.length - 1; i++) line(...road[i], ...road[i + 1], D_D, 54);
      const k = seg(t, a + 0.2, ch(L, 3) + 0.3) * (road.length - 1);
      for (let i = 0; i < road.length - 1; i++) { const q = clamp(k - i); if (q > 0) line(...road[i], lerp(road[i][0], road[i + 1][0], q), lerp(road[i][1], road[i + 1][1], q), D_W, 14); }
      pin(170, 1100, 1.1); pin(880, 540, 1.1); text('RESTAURANT', 300, 1180, 40, 900, D_L, 'center', 0.1); text('AIRPORT', 880, 640, 40, 900, D_L, 'center', 0.1);
      const i = Math.min(road.length - 2, Math.floor(k)), q = clamp(k - i), cx = lerp(road[i][0], road[i + 1][0], q), cy = lerp(road[i][1], road[i + 1][1], q); fillRR(cx - 54, cy - 62, 108, 46, 16, D_W); fillRR(cx - 30, cy - 90, 62, 40, 14, D_W); circle(cx - 30, cy - 14, 17, D_G); circle(cx + 32, cy - 14, 17, D_G);
      dStamp('20+ MILES', CX, 1295, t, ch(L, 3) - 0.1, 104, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.18], [3, 'dding', 0.16], [4, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('WHY HIM?');
      if (t < ch(L, 2) - 0.15) { const n = Math.round(60 * ease.out(seg(t, a, ch(L, 1) + 0.5))); for (let i = 0; i < n; i++) { const j = (i * 23) % 60; dotPerson(95 + (j % 10) * 99, 560 + Math.floor(j / 10) * 100, 90, j % 3 ? D_L : D_G); } dStamp('100,000+ FOLLOWERS', CX, 1320, t, ch(L, 1) - 0.1, 66, -0.04, true); }
      else { const e = pop(t, ch(L, 2) - 0.15, 0.4); xf(CX, 800, clamp(e), 0, () => { fillRR(140, 520, 800, 560, 40, D_W); dotPerson(CX, 690, 220, '#000'); text('PETER', CX, 880, 70, 900, '#000', 'center', 0.12); fillRR(300, 940, 480, 90, 20, '#000'); text(t > ch(L, 3) - 0.1 ? 'REGULAR' : '. . .', CX, 988, 52, 900, D_W, 'center', 0.18); }); dStamp('THEY KNEW HIM', CX, 1320, t, ch(L, 4) - 0.1, 86, -0.04); }
    } },
    { type: 'art', sfx: [[1, 'dding', 0.14], [2, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('STILL TOLD');
      dBig('15', 560, t, a - 0.1, 360); text('YEARS LATER', CX, 780, 70, 900, D_L, 'center', 0.18);
      [[220, 980], [470, 1060], [720, 960], [890, 1080], [160, 1120]].forEach(([x, y], i) => { const e = pop(t, a + 0.15 + i * 0.28, 0.3); if (e <= 0) return; xf(x, y, clamp(e), 0, () => { fillRR(x - 100, y - 55, 200, 110, 40, D_W); poly([[x - 50, y + 40], [x - 70, y + 90], [x - 5, y + 50]], D_W); steak(x, y, 0.17); }); });
      dStamp('2011 → 2026', CX, 1320, t, ch(L, 2) - 0.05, 90, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.16], [4, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('YOUR MOVE');
      if (t < ch(L, 1) - 0.15) { const e = pop(t, a, 0.35); xf(CX, 800, clamp(e), 0, () => { poly([[CX - 260, 660], [CX - 40, 770], [CX - 40, 830], [CX - 260, 940]], D_W); poly([[CX + 260, 660], [CX + 40, 770], [CX + 40, 830], [CX + 260, 940]], D_W); fillRR(CX - 62, 740, 124, 120, 30, D_L); }); const k = ease.out(seg(t, a + 0.45, a + 0.75)); if (k > 0) line(220, 560, lerp(220, 860, k), lerp(560, 1040, k), D_G, 34); dStamp('SKIP THE TUX', CX, 1320, t, a + 0.1, 90, -0.04, true); }
      else { for (let i = 0; i < 9; i++) { const x = 250 + (i % 3) * 290, y = 560 + Math.floor(i / 3) * 230; if (i === 4 && t > ch(L, 4) - 0.2) { ring(x, y - 20, 96, D_W, 10); const f = seg(t, ch(L, 4) - 0.2, ch(L, 4) + 0.35); dotPerson(x, y, 180, D_W, 1 - 0.75 * f); text('?', x + 80, y - 90, 80, 900, D_W, 'center', 0); } else dotPerson(x, y, 180, D_G); } dStamp('ONE GOES QUIET', CX, 1320, t, ch(L, 4) - 0.1, 80, -0.04); }
    } },
    { type: 'art', sfx: [[3, 'dmsg', 0.2]], rows: [['Sam', 92], ['Tori', 83], ['Devin', 42], ['Jess', 30]], msg: ['Been a minute.', 'Want your usual spot?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'airsteak', who: 'Devin', scenes: S };
})();
