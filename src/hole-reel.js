// MsgHealth · hole (Winston-Salem, July 1937: Vernon Rudolph sells doughnuts to grocers; passersby smell them and ask to buy them hot; he cuts a hole in the wall) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const brick = (x, y, w, h) => { fillRR(x, y, w, h, 6, '#2c2c2c'); for (let r = 0; r * 56 < h; r++) { const yy = y + r * 56; line(x, yy, x + w, yy, '#555', 4, 'butt'); for (let xx = x + (r % 2 ? 55 : 110); xx < x + w; xx += 110) line(xx, yy, xx, Math.min(yy + 56, y + h), '#555', 4, 'butt'); } strokeRR(x, y, w, h, 6, D_G, 5); };
  const donut = (x, y, r, col = D_W) => { circle(x, y, r, col); circle(x, y, r * 0.34, '#000'); ctx.beginPath(); ctx.arc(x, y, r * 0.68, -2.6, -0.9); ctx.strokeStyle = '#999'; ctx.lineWidth = r * 0.12; ctx.lineCap = 'round'; ctx.stroke(); };
  // doughnut maker: dMan with a white paper hat and a dark apron
  const baker = (x, y, h, col = D_L, o = {}) => { dMan(x, y, h, col, o); const u = h / 100; fillRR(x - 13 * u, y - 112 * u, 26 * u, 15 * u, 3 * u, D_W); fillRR(x - 9 * u, y - 62 * u, 18 * u, 24 * u, 3 * u, '#555'); };
  const smell = (t, x0, y0, x1, y1, a = 1) => { for (let k = 0; k < 4; k++) { ctx.beginPath(); for (let i = 0; i <= 40; i++) { const p = i / 40, x = lerp(x0, x1, p), y = lerp(y0, y1, p) + (k - 1.5) * 80 * p + Math.sin(p * 11 - t * 5 + k * 1.7) * 34 * p; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = `rgba(255,255,255,${a * (0.75 - k * 0.1)})`; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.stroke(); } };
  // a square hole in the wall with lit edges; k = how much of the outline is cut
  const opening = (x, y, w, h, fill = '#000') => { fillRR(x, y, w, h, 14, fill); strokeRR(x, y, w, h, 14, D_W, 12); };
  const saw = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); poly([[0, -30], [250, -8], [250, 14], [0, 34]], D_L); for (let i = 0; i < 12; i++) poly([[i * 20, 32 - i * 1.6], [i * 20 + 10, 52 - i * 1.6], [i * 20 + 20, 30 - i * 1.6]], D_L); fillRR(-90, -42, 100, 88, 26, D_G); fillRR(-66, -18, 46, 40, 14, '#000'); ctx.restore(); };
  const chair = (x, y, s = 1, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-110, -330, 70, 220, 28, col); fillRR(-115, -160, 250, 64, 28, col); line(10, -100, 10, -20, D_G, 34); fillRR(-90, -30, 200, 30, 14, D_G); line(110, -150, 180, -60, D_G, 22); fillRR(40, -215, 110, 26, 13, D_L); fillRR(-130, -400, 90, 52, 24, col); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[1, 'dknock', 0.18], [3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('NORTH CAROLINA'); brick(70, 560, 940, 660); ground();
      const g = ease.inOut(seg(t, ch(L, 1) - 0.3, ch(L, 2) + 0.2));
      opening(330, 720, 420, 330);
      text('?', CX, 892, 250, 900, D_W, 'center', 0);
      const jig = Math.sin(t * 16) * 22 * (1 - g); saw(750 + jig * 0.7, 1050 - jig * 0.5, 0.95, -0.55);
      if (t > ch(L, 3) - 0.35) { const k = dIn(t, ch(L, 3) - 0.35, 0.35); withFade(k, () => { dMan(150 - (1 - k) * 120, 1218, 330, D_W); dMan(935 + (1 - k) * 120, 1218, 300, D_G); }); }
      dStamp('1937', CX, 450, t, -0.4, 130, -0.05);
      dStamp(t > ch(L, 3) - 0.05 ? 'FOR STRANGERS' : 'HIS OWN WALL', CX, 1320, t, t > ch(L, 3) - 0.05 ? ch(L, 3) - 0.05 : -0.4, 82, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('WINSTON-SALEM'); ground();
      baker(360, 1218, 520, D_L, {});
      const k = pop(t, ch(L, 2) - 0.1, 0.35); if (k > 0) xf(760, 900, clamp(k), 0, () => { fillRR(560, 960, 400, 34, 12, D_G); line(760, 994, 760, 1215, D_G, 22); [[640, 920], [760, 920], [880, 920], [700, 830], [820, 830], [760, 740]].forEach(([x, y]) => donut(x, y, 62)); });
      dStamp('VERNON RUDOLPH', CX, 450, t, ch(L, 1) - 0.05, 76, -0.05);
      dStamp('DOUGHNUT MAKER', CX, 1320, t, ch(L, 2) - 0.05, 74, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.16], [2, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('THE PLAN'); ground();
      fillRR(640, 700, 380, 520, 10, '#3a3a3a'); strokeRR(640, 700, 380, 520, 10, D_W, 6); for (let i = 0; i < 6; i++) poly([[640 + i * 63.3, 700], [703.3 + i * 63.3, 700], [672 + i * 63.3, 790]], i % 2 ? D_G : D_W); text('GROCERY', 830, 870, 62, 900, D_W, 'center', 0.08); fillRR(760, 980, 140, 240, 8, '#000');
      const x = lerp(40, 190, ease.out(seg(t, a, ch(L, 2) + 0.5)));
      fillRR(x, 940, 300, 210, 30, D_L); fillRR(x + 280, 1010, 130, 140, 24, D_L); fillRR(x + 310, 1030, 70, 55, 10, '#000'); circle(x + 80, 1165, 55, D_G); circle(x + 80, 1165, 22, '#000'); circle(x + 320, 1165, 55, D_G); circle(x + 320, 1165, 22, '#000');
      [0, 1, 2].forEach((i) => { const y = 880 - i * 68; fillRR(x + 40 + i * 12, y, 210, 58, 8, D_W); donut(x + 145 + i * 12, y + 29, 22, '#777'); });
      dStamp('WHOLESALE', CX, 450, t, a - 0.05, 90, -0.05);
      dStamp('TO GROCERY STORES', CX, 1320, t, ch(L, 2) - 0.05, 68, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dwhoosh', 0.18]], draw(t, a, c, L) {
      dHead('OUTSIDE'); ground();
      brick(60, 560, 420, 660); fillRR(140, 720, 260, 220, 12, D_W); line(270, 720, 270, 940, '#000', 10); line(140, 830, 400, 830, '#000', 10);
      smell(t, 400, 820, 420 + 600 * dIn(t, a - 0.1, 1.2), 760);
      donut(270, 1060, 74);
      const k = dIn(t, ch(L, 3) - 0.3, 0.5); withFade(k, () => dMan(860 + (1 - k) * 160, 1218, 340, D_W, { run: t * 5 }));
      dStamp('THE SMELL', CX, 450, t, ch(L, 0) + 0.15, 100, -0.05);
      dStamp('HIT THE STREET', CX, 1320, t, ch(L, 3) - 0.1, 80, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('THE SIDEWALK'); ground();
      [[190, 360, D_W], [420, 320, D_G], [660, 380, D_L], [880, 330, D_W]].forEach(([x, h, col], i) => { const k = dIn(t, a - 0.12 + i * 0.28, 0.45); withFade(k, () => dMan(x + (1 - k) * 180, 1218, h, col, { arms: i === 2 && t > ch(L, 2) ? 'up' : 'down' })); });
      const p = pop(t, ch(L, 2) - 0.15, 0.35); if (p > 0) xf(CX, 670, clamp(p), 0, () => { fillRR(150, 580, 780, 180, 50, D_W); poly([[600, 750], [650, 825], [690, 750]], D_W); text('CAN I BUY ONE?', CX, 672, 74, 900, '#000', 'center', 0); });
      dStamp('THEY KEPT ASKING', CX, 450, t, ch(L, 1) - 0.05, 72, -0.05, true);
      dStamp('HOT ONES', CX, 1320, t, ch(L, 3) - 0.05, 100, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('THE EASY ANSWER'); ground(); brick(170, 600, 740, 620);
      fillRR(420, 800, 240, 420, 10, '#000'); strokeRR(420, 800, 240, 420, 10, D_W, 8); circle(620, 1020, 14, D_W);
      const p = pop(t, ch(L, 1) - 0.2, 0.35); if (p > 0) xf(CX, 680, clamp(p), -0.03, () => { fillRR(220, 580, 640, 200, 20, D_W); text('BUY THEM', CX, 635, 60, 900, '#000', 'center', 0.04); text('AT THE GROCERY', CX, 718, 60, 900, '#000', 'center', 0.02); });
      const x = ease.out(seg(t, ch(L, 3) + 0.15, ch(L, 3) + 0.5)); if (x > 0) { line(240, 590, 240 + 600 * x, 590 + 180 * x, '#555', 30); line(840, 590, 840 - 600 * x, 590 + 180 * x, '#555', 30); }
      dStamp('GO SOMEWHERE ELSE?', CX, 1320, t, ch(L, 2) - 0.05, 66, -0.04, true);
    } },
    { type: 'art', sfx: [[0, 'dknock', 0.2], [1, 'dthud', 0.28]], draw(t, a, c, L) {
      dHead('INSTEAD'); brick(70, 500, 940, 720); ground();
      const cut = ease.inOut(seg(t, a, ch(L, 1) + 0.15)), x0 = 300, y0 = 690, w = 480, h = 370, per = 2 * (w + h);
      if (cut < 1) { let d = cut * per; const pts = [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h], [x0, y0]]; let tip = pts[0]; for (let i = 0; i < 4 && d > 0; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], l = Math.hypot(bx - ax, by - ay), f = Math.min(1, d / l); tip = [lerp(ax, bx, f), lerp(ay, by, f)]; line(ax, ay, tip[0], tip[1], D_W, 16); d -= l; } saw(tip[0] + Math.sin(t * 28) * 20, tip[1], 0.9, -0.6); dDust(t, tip[0] - 80, tip[1] - 40, 220, 220, 22, 0.9, 160); }
      else { const k = ease.out(seg(t, ch(L, 1) + 0.15, ch(L, 1) + 0.5)); opening(x0, y0, w, h, '#000'); ctx.save(); ctx.translate(k * 330, k * 470); ctx.rotate(k * 0.9); withFade(1 - k, () => brick(x0, y0, w, h)); ctx.restore(); withFade(k, () => { baker(CX, 1054, 320, D_L); }); }
      dStamp('HE CUT IT OPEN', CX, 1320, t, ch(L, 1) - 0.05, 80, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.2], [2, 'dthud', 0.16]], draw(t, a, c, L) {
      dHead('OPEN FOR BUSINESS'); brick(60, 480, 590, 740); ground();
      opening(150, 640, 410, 380); baker(330, 1015, 300, D_L); fillRR(140, 1020, 430, 34, 10, D_W);
      const give = ease.inOut(seg(t, a, ch(L, 1) + 0.3)); donut(lerp(440, 630, give), 900, 66);
      [[745, 330, D_W], [860, 300, D_G], [962, 275, D_L]].forEach(([x, h, col], i) => withFade(dIn(t, a - 0.12 + i * 0.2), () => dMan(x, 1218, h, col)));
      dStamp('SOLD HOT', 850, 520, t, ch(L, 0) + 0.15, 64, 0.05);
      dStamp('RIGHT AT THE WALL', CX, 1320, t, ch(L, 1) - 0.05, 72, -0.04, true);
    } },
    { type: 'art', sfx: [[2, 'dimpact', 0.26]], draw(t, a, c, L) {
      dHead('THAT LITTLE OPERATION');
      const k = pop(t, a - 0.12, 0.4), on = t > ch(L, 2) - 0.1;
      if (k > 0) xf(CX, 760, clamp(k), 0, () => { donut(CX, 760, 290); for (let i = 0; i < 16; i++) { const ang = i * Math.PI / 8 + t * 0.35; line(CX + Math.cos(ang) * 330, 760 + Math.sin(ang) * 330, CX + Math.cos(ang) * 390, 760 + Math.sin(ang) * 390, D_G, 12); } });
      if (!on) text('?', CX, 762, 150, 900, D_W, 'center', 0);
      dStamp('KRISPY KREME', CX, 1250, t, ch(L, 2) - 0.1, 104, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.16], [3, 'dknock', 0.2]], draw(t, a, c, L) {
      dHead('YOUR SHOP'); ground();
      chair(520, 1218, 1.5); const f = 0.75 - 0.5 * dIn(t, ch(L, 1) - 0.2, 1.2); withFade(f, () => dotPerson(520, 800, 330, D_W));
      dBig('?', 520, t, ch(L, 3) - 0.1, 300);
      dStamp('STILL OUT THERE', CX, 1320, t, ch(L, 1) - 0.05, 76, -0.04);
      if (t > ch(L, 2) - 0.1) { fillRR(60, 1255, 960, 130, 10, '#000'); dStamp('GOT AN OPENING?', CX, 1320, t, ch(L, 2) - 0.1, 76, -0.04, true); }
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], msg: ['Chair’s open.', 'Thursday work?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'hole', who: 'Marcus', scenes: S };
})();
