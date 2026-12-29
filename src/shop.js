// "Save their seat" series: one detailed illustrated shop; the camera travels to a different spot for each beat.
window.shopWorld = (K) => {
  const { x } = K, P = K.PAPER, O = K.ORANGE, INK = K.INK;
  const R = (px, py, w, h, r, f, s, lw) => K.box(px, py, w, h, r, f, s, lw);
  const D = (px, py, r, f, s, lw) => K.disc(px, py, r, f, s, lw);
  const L = (a, b, c, d, col, lw) => K.line(a, b, c, d, col, lw);
  const poly = (pts, f) => { x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fillStyle = f; x.fill(); };
  const soft = (fn, blur = 30, oy = 18) => { x.save(); x.shadowColor = 'rgba(0,0,0,0.55)'; x.shadowBlur = blur; x.shadowOffsetY = oy; fn(); x.restore(); };
  const glow = (px, py, r, col) => { const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2); };

  function room(t) {
    // wall, wainscot and floor
    x.fillStyle = '#1d1a18'; x.fillRect(-900, -600, 3600, 2000);
    for (let i = -900; i < 2700; i += 90) L(i, -600, i, 1100, 'rgba(255,240,220,0.028)', 3);
    x.fillStyle = '#2b211b'; x.fillRect(-900, 1100, 3600, 340);
    for (let i = -900; i < 2700; i += 210) R(i + 20, 1140, 170, 260, 8, null, 'rgba(255,220,190,0.09)', 4);
    x.fillStyle = '#4a382b'; x.fillRect(-900, 1088, 3600, 18);
    x.fillStyle = '#141211'; x.fillRect(-900, 1440, 3600, 1000);
    for (let row = 0; row < 7; row++) { const y0 = 1440 + row * row * 9 + row * 46, y1 = 1440 + (row + 1) * (row + 1) * 9 + (row + 1) * 46, k0 = 1 + row * 0.16, k1 = 1 + (row + 1) * 0.16;
      for (let c = -14; c < 18; c++) if ((c + row) % 2 === 0) poly([[540 + (c * 130 - 540) * k0, y0], [540 + ((c + 1) * 130 - 540) * k0, y0], [540 + ((c + 1) * 130 - 540) * k1, y1], [540 + (c * 130 - 540) * k1, y1]], '#24201d'); }
    // window with a night street, left
    soft(() => R(-640, 300, 470, 620, 10, '#0d1320'));
    for (let i = 0; i < 14; i++) D(-610 + K.rnd(i) * 410, 340 + K.rnd(i + 9) * 300, 2.5, 'rgba(255,255,255,0.6)');
    [[-640, 660, 130], [-505, 590, 150], [-350, 700, 180]].forEach(([a, b, w], i) => { x.fillStyle = '#171c29'; x.fillRect(a, b, w, 920 - b); for (let j = 0; j < 8; j++) if (K.rnd(i * 10 + j) > 0.4) R(a + 18 + (j % 3) * 40, b + 20 + Math.floor(j / 3) * 55, 20, 28, 2, '#e9b36a'); });
    R(-640, 300, 470, 620, 10, null, '#5a4535', 22); L(-405, 300, -405, 920, '#5a4535', 12); L(-640, 610, -170, 610, '#5a4535', 12);
    // lamps
    [200, 880, 1650].forEach((px) => { L(px, -600, px, 130, '#000', 6); poly([[px - 75, 210], [px - 30, 128], [px + 30, 128], [px + 75, 210]], '#c8552b'); D(px, 214, 22, '#ffe7c2'); glow(px, 330, 420, 'rgba(255,205,140,0.13)'); });
  }

  function mirror(t) {
    soft(() => R(230, 330, 620, 700, [310, 310, 24, 24], '#6b5140'), 50, 26);
    R(258, 358, 564, 644, [282, 282, 14, 14], '#33393d');
    x.save(); x.beginPath(); x.roundRect(258, 358, 564, 644, [282, 282, 14, 14]); x.clip();
    poly([[300, 1002], [520, 358], [610, 358], [390, 1002]], 'rgba(255,255,255,0.06)'); poly([[470, 1002], [690, 358], [720, 358], [500, 1002]], 'rgba(255,255,255,0.045)'); x.restore();
    for (let i = 0; i <= 8; i++) { const a = Math.PI + (i / 8) * Math.PI, px = 540 + Math.cos(a) * 296, py = 640 + Math.sin(a) * 296; glow(px, py, 50, 'rgba(255,215,160,0.35)'); D(px, py, 13, '#ffe7c2'); }
  }

  function station(t) {
    // counter
    soft(() => R(120, 1040, 840, 46, 8, '#7a5b45'));
    R(140, 1086, 800, 20, 0, '#4a382b');
    // bottles
    [[180, 110, '#c8552b'], [236, 86, '#d9d5cc'], [284, 130, '#3f6d6a']].forEach(([px, h, c]) => { soft(() => R(px, 1040 - h, 42, h, 10, c), 12, 6); R(px + 11, 1040 - h - 22, 20, 24, 3, '#222'); R(px + 6, 1040 - h * 0.55, 30, 26, 3, 'rgba(255,255,255,0.5)'); });
    // jar with combs
    R(790, 942, 76, 98, 8, 'rgba(120,190,200,0.35)', 'rgba(255,255,255,0.3)', 3);
    L(806, 990, 796, 880, O, 12); L(832, 990, 836, 868, P, 8); L(850, 990, 872, 896, '#222', 12);
    // scissors
    x.save(); x.translate(905, 1018); x.rotate(-0.5); L(-45, -14, 40, 12, '#c9ccd0', 8); L(-45, 14, 40, -12, '#c9ccd0', 8); D(52, 16, 14, null, '#c9ccd0', 6); D(52, -16, 14, null, '#c9ccd0', 6); x.restore();
    // plant
    soft(() => poly([[1010, 1330], [1110, 1330], [1092, 1440], [1028, 1440]], '#b5603a'), 16, 8);
    for (let i = 0; i < 11; i++) { const a = -Math.PI / 2 + (i - 5) * 0.27; x.save(); x.translate(1060, 1330); x.rotate(a + Math.PI / 2 + Math.sin(t * 1.3 + i) * 0.015); x.beginPath(); x.ellipse(0, -110 - (i % 3) * 34, 24, 84, 0, 0, 7); x.fillStyle = i % 2 ? '#4f7a52' : '#3b6142'; x.fill(); x.restore(); }
  }

  function chair(t, reserved) {
    const cx = 540;
    x.save(); x.globalAlpha *= 0.5; x.fillStyle = '#000'; x.beginPath(); x.ellipse(cx, 1590, 250, 40, 0, 0, 7); x.fill(); x.restore();
    soft(() => { x.fillStyle = '#9a9ea3'; x.beginPath(); x.ellipse(cx, 1570, 175, 36, 0, 0, 7); x.fill(); });
    R(cx - 34, 1390, 68, 180, 6, '#b9bdc2'); R(cx - 8, 1390, 14, 180, 4, '#e8eaec'); R(cx - 60, 1372, 120, 34, 8, '#73777c');
    L(cx + 40, 1480, cx + 150, 1520, '#b9bdc2', 16); D(cx + 158, 1524, 18, '#222');
    soft(() => R(cx - 150, 850, 300, 380, [110, 110, 40, 40], O));
    R(cx - 122, 880, 244, 320, [88, 88, 28, 28], null, 'rgba(0,0,0,0.2)', 6);
    for (let i = 0; i < 9; i++) D(cx - 60 + (i % 3) * 60, 950 + Math.floor(i / 3) * 70, 7, 'rgba(0,0,0,0.28)');
    R(cx - 52, 792, 104, 76, 26, O); R(cx - 14, 852, 28, 30, 4, '#b9bdc2');
    soft(() => R(cx - 185, 1240, 370, 120, 36, '#e8652f')); R(cx - 185, 1240, 370, 44, 24, O);
    [-1, 1].forEach((s) => { L(cx + s * 205, 1150, cx + s * 205, 1300, '#b9bdc2', 20); R(cx + s * 205 - 42, 1125, 84, 46, 22, '#2a2421'); });
    L(cx - 80, 1360, cx - 120, 1500, '#b9bdc2', 16); L(cx + 80, 1360, cx + 120, 1500, '#b9bdc2', 16); R(cx - 160, 1496, 320, 34, 12, '#73777c');
    if (reserved > 0) { x.save(); x.translate(cx, 1205 - (1 - K.back(reserved)) * 240); x.rotate(-0.05); x.globalAlpha *= K.clamp(reserved * 2); soft(() => R(-118, -52, 236, 96, 8, P)); K.hand('reserved', 0, 14, 68); x.restore(); }
  }

  // wall calendar and clock, right of the station
  function wall(t, ring) {
    D(1240, 500, 92, '#e8e5dc', '#6b5140', 16); L(1240, 500, 1240, 440, INK, 8); const a = t * 0.5; L(1240, 500, 1240 + Math.cos(a) * 62, 500 + Math.sin(a) * 62, O, 5); D(1240, 500, 9, INK);
    soft(() => R(1130, 660, 400, 360, 12, P));
    R(1130, 660, 400, 72, [12, 12, 0, 0], '#c8552b'); [1190, 1470].forEach((px) => D(px, 660, 12, '#333'));
    for (let i = 0; i < 28; i++) { const px = 1165 + (i % 7) * 55, py = 775 + Math.floor(i / 7) * 62; D(px, py, 8, 'rgba(20,19,17,0.22)'); if (i === 2 || i === 9) D(px, py, 18, INK); }
    if (ring > 0) { x.save(); x.strokeStyle = O; x.lineWidth = 9; x.setLineDash([12, 9]); x.beginPath(); x.arc(1165 + 2 * 55, 775 + 2 * 62, 30, 0, Math.PI * 2 * ring); x.stroke(); x.restore(); }
  }
  return { room, mirror, station, chair, wall, soft, R, D, L, poly, glow };
};

window.shopReel = (tip, build) => window.paperReel((K) => {
  let W; const world = () => (W = W || window.shopWorld(K));
  const cfg = build(K);
  const io = (p) => K.io(K.clamp(p));
  const camera = (t) => {
    const keys = cfg.camera.map(([l, c, x, y, z]) => ({ t: l === 0 && c === 0 ? 0 : K.at(l, c), x, y, z }));
    let cur = { ...keys[0] };
    for (let i = 1; i < keys.length; i++) { const p = io((t - keys[i].t + 0.25) / 0.75); if (p <= 0) break; cur = { x: K.lerp(cur.x, keys[i].x, p), y: K.lerp(cur.y, keys[i].y, p), z: K.lerp(cur.z, keys[i].z, p) }; }
    return cur;
  };
  // series banner: the name, which part this is, and five little seats so the next part is expected
  const header = (t) => {
    const x = K.x, total = cfg.total || 5;
    x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1;
    K.text('SAVE THEIR SEAT', 540, 178, 40, { weight: 800, color: K.PAPER, track: 9 });
    K.box(370, 204, 340, 72, 36, K.ORANGE); K.text(`PART ${tip} OF ${total}`, 540, 253, 38, { weight: 800, color: K.INK, track: 4 });
    for (let i = 0; i < total; i++) {
      const px = 540 + (i - (total - 1) / 2) * 74, on = i === tip - 1, c = on ? K.ORANGE : 'rgba(239,238,234,0.28)';
      K.box(px - 17, 298, 34, 36, [14, 14, 5, 5], c); K.box(px - 23, 336, 46, 14, 7, c); K.box(px - 4, 350, 8, 14, 2, c);
    }
    x.restore();
  };
  const draw = (t, reserved) => {
    const x = K.x, w = world(), c = camera(t), z = c.z * (1 + 0.012 * Math.sin(t * 0.7));
    x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1;
    x.translate(540, 960); x.scale(z, z); x.translate(-c.x, -c.y);
    w.room(t); w.mirror(t); w.wall(t, cfg.ring ? cfg.ring(t) : 0); w.station(t); w.chair(t, reserved); cfg.props(t, w);
    x.restore();
    // shade the top and bottom so the words stay readable
    [[0, 720, 0.92, 0], [1180, 1700, 0, 0.9]].forEach(([a, b, m, n]) => { const g = x.createLinearGradient(0, a, 0, b); g.addColorStop(0, `rgba(10,9,8,${m})`); g.addColorStop(1, `rgba(10,9,8,${n})`); x.fillStyle = g; x.fillRect(0, a, 1080, a ? 1920 - a : b - a); });
    header(t); if (cfg.overlay) cfg.overlay(t);
  };
  return {
    name: `seat${tip}`, hero: cfg.hero, sfx: cfg.sfx, nomusic: cfg.nomusic,
    scenes: [[0, (t) => draw(t, 0)]],
    ending: (t, a) => {
      draw(t, K.seg(t, a + 0.15, 0.55));
      const p = K.out(K.seg(t, a, 0.5));
      K.serif('Save their seat.', 540, 500 + (1 - p) * 40, 118, { a: p });
      const q = K.out(K.seg(t, a + 0.35, 0.45));
      K.text(cfg.next, 540, 1600 + (1 - q) * 30, 46, { weight: 700, color: K.ORANGE, a: q });
      K.wordmark(1720, 190, K.seg(t, a + 0.4, 0.4) * 0.8);
    },
  };
});
