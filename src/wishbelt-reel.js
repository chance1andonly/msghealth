// MsgHealth · wishbelt (WestJet Christmas Miracle, December 2013: passengers flying from Toronto and Hamilton to Calgary told a Santa on a screen what they wanted; 175 volunteers bought the gifts during the flight; wrapped presents came down the baggage belt) · black/white story reel. Plain drawings only, no logos.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const sock = (x, y, s = 1, col = D_W, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-70, -190, 140, 270, 30, col); fillRR(-70, 20, 260, 130, 62, col); fillRR(-78, -205, 156, 55, 14, D_G); line(-70, -110, 70, -110, D_G, 18); line(-70, -66, 70, -66, D_G, 18); circle(150, 86, 52, D_G); ctx.restore(); };
  const santa = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 110, D_L); poly([[-120, -62], [20, -235], [118, -62]], D_G); circle(24, -236, 28, D_W); fillRR(-134, -86, 268, 48, 24, D_W); circle(-38, -8, 11, '#000'); circle(38, -8, 11, '#000'); [[-85, 55], [-45, 105], [0, 130], [45, 105], [85, 55], [-35, 60], [35, 60], [0, 85]].forEach(([a, b]) => circle(a, b, 48, D_W)); line(-42, 40, 42, 40, D_G, 12); ctx.restore(); };
  const tv = (x, y, w) => { fillRR(x - w / 2, y - w * 0.31, w, w * 0.6, 16, D_G); fillRR(x - w / 2 + 14, y - w * 0.31 + 14, w - 28, w * 0.6 - 28, 8, D_K); line(x, y + w * 0.29, x, y + w * 0.37, D_G, 18); line(x - w * 0.18, y + w * 0.38, x + w * 0.18, y + w * 0.38, D_G, 16); };
  const tablet = (x, y) => { fillRR(x - 110, y - 150, 220, 300, 26, D_W); fillRR(x - 90, y - 128, 180, 240, 10, D_K); circle(x, y + 130, 11, D_G); };
  const gift = (x, y, s, col = D_W) => { fillRR(x - s / 2, y - s, s, s, 10, col); line(x, y - s, x, y, D_D, s * 0.12); line(x - s / 2, y - s / 2, x + s / 2, y - s / 2, D_D, s * 0.12); circle(x - s * 0.13, y - s - s * 0.08, s * 0.12, D_G); circle(x + s * 0.13, y - s - s * 0.08, s * 0.12, D_G); };
  const plane = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-110, -22, 220, 44, 22, D_W); poly([[-5, -15], [-75, -125], [-35, -125], [55, -15]], D_W); poly([[-5, 15], [-75, 125], [-35, 125], [55, 15]], D_W); poly([[-85, -15], [-120, -65], [-95, -65], [-55, -15]], D_W); poly([[-85, 15], [-120, 65], [-95, 65], [-55, 15]], D_W); ctx.restore(); };
  const pin = (x, y, col = D_W) => { ctx.save(); ctx.translate(x, y); poly([[-52, -92], [52, -92], [0, 0]], col); circle(0, -112, 60, col); circle(0, -112, 22, '#000'); ctx.restore(); };
  const bubble = (x, y, w, s, k) => { if (k <= 0) return; withFade(clamp(k), () => { fillRR(x, y, w, 130, 50, D_W); text(s, x + w / 2, y + 68, 48, 800, '#000', 'center', 0); }); };
  const S = [
    { type: 'art', step: 1, sfx: [[2, 'dding', 0.15]], draw(t, a, c, L) {
      dHead('A TRUE STORY'); sock(430, 760, 1.5, D_W, -0.08); sock(690, 800, 1.5, D_L, 0.12);
      dStamp('ALL I WANT: SOCKS', CX, 1130, t, -0.4, 76, -0.04);
      dStamp('THEY HEARD', CX, 1300, t, ch(L, 2), 96, 0.03, true);
    } },
    { type: 'art', step: 1, sfx: [[2, 'dding', 0.12]], draw(t, a, c, L) {
      dHead('DECEMBER 2013'); fillRR(220, 430, 640, 700, 36, D_D); fillRR(250, 460, 580, 640, 20, D_K); santa(CX, 790, 1.35); line(CX, 1130, CX, 1260, D_D, 46); ground(1262);
      dStamp('HO HO. WHAT DO YOU WANT?', CX, 1330, t, ch(L, 2), 46, -0.03);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dthud', 0.15], [2, 'dthud', 0.15], [3, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('THE WISHES');
      [[1, () => sock(330, 640, 1.05), 'SOCKS', 330, 880], [2, () => tablet(750, 620), 'A TABLET', 750, 880], [3, () => tv(CX, 1100, 520), 'A BIG TV', CX, 1355]].forEach(([k, d, s, x, y]) => { const e = dIn(t, ch(L, k)); if (e > 0) withFade(e, () => { d(); text(s, x, y, 52, 900, D_W, 'center', 0.08); }); });
    } },
    { type: 'art', step: 2, sfx: [[0, 'dwhoosh', 0.18]], draw(t, a, c, L) {
      dHead('TAKEOFF');
      const P = (p) => [lerp(830, 250, p), lerp(560, 1040, p) - Math.sin(p * Math.PI) * 170];
      for (let i = 0; i <= 28; i++) { const [x, y] = P(i / 28); circle(x, y, 7, D_D); }
      pin(830, 560, D_L); pin(250, 1040);
      const k = ease.inOut(seg(t, a, VO_AT[L + 1])) * 0.85, [x, y] = P(k), [x2, y2] = P(k + 0.02);
      plane(x, y - 40, 0.8, Math.atan2(y2 - y, x2 - x));
      dStamp('CALGARY', 330, 1170, t, ch(L, 1), 70, -0.04, true);
      dStamp('DONE... RIGHT?', CX, 1320, t, ch(L, 3), 76, 0.03);
    } },
    { type: 'art', step: 3, sfx: [[2, 'dcheck', 0.15], [3, 'dding', 0.15]], draw(t, a, c, L) {
      dHead('MEANWHILE'); const n = Math.round(175 * dIn(t, ch(L, 2) - 0.3, 0.9));
      dNum(String(n), 620, 300); text('VOLUNTEERS', CX, 830, 64, 900, D_W, 'center', 0.14);
      ground(1262); [200, 540, 880].forEach((x, i) => { const dx = -30 + 60 * seg(t, a, VO_AT[L + 1]); dMan(x + dx, 1260, 330, i === 1 ? D_L : D_W, { run: t * 7 + i }); gift(x + dx + 82, 1140, 90, D_G); });
    } },
    { type: 'art', step: 3, sfx: [[1, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('BAGGAGE CLAIM'); poly([[330, 420], [750, 420], [800, 620], [280, 620]], D_D); fillRR(300, 600, 480, 70, 20, D_G);
      fillRR(60, 900, 960, 300, 150, D_D); fillRR(190, 990, 700, 120, 60, D_K); for (let i = 0; i < 12; i++) { const x = 130 + ((i * 78 + t * 60) % 840); line(x, 1130, x - 20, 1175, D_G, 8); }
      const k = seg(t, a, a + 1.2); gift(CX, lerp(640, 950, ease.out(k)), 170);
      [0, 1, 2].forEach((i) => { const x = 150 + ((i * 280 + (t - a) * 90) % 820); gift(x, 960, 150, i === 1 ? D_L : D_W); });
    } },
    { type: 'art', step: 3, sfx: [[2, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('FROM SANTA'); const e = dIn(t, ch(L, 2) - 0.15);
      gift(CX, 1230, 460); if (e > 0) withFade(e, () => sock(CX - 30, 760 - 40 * e, 1.15, D_W, -0.1));
      dStamp('SOCKS. REALLY.', CX, 1325, t, ch(L, 2) + 0.2, 76, -0.04, true);
    } },
    { type: 'art', step: 4, sfx: [[2, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('YOUR CHAIR'); ground(); fillRR(300, 640, 90, 340, 30, D_G); fillRR(300, 940, 400, 90, 34, D_G); line(490, 1030, 490, 1190, D_D, 52); fillRR(350, 1175, 280, 46, 18, D_D);
      bubble(420, 430, 540, 'my kid starts college', dIn(t, a + 0.1)); bubble(110, 600, 460, 'my knee is shot', dIn(t, a + 0.5)); bubble(430, 770, 560, 'big interview Friday', dIn(t, a + 0.9));
      dStamp('REMEMBER?', CX, 1310, t, ch(L, 3), 96, -0.04);
    } },
    { type: 'art', rows: [['Ava', 91], ['Jordan', 84], ['Marcus', 31], ['Priya', 46]], sfx: [[1, 'dmsg', 0.2]], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'wishbelt', who: 'Marcus', scenes: S };
})();
