// Shared objects for the feature and story reels (paper style).
window.objs = (K) => ({
  mark(t, a, y = 330) { const p = K.out(K.seg(t, a, 0.45)); K.wordmark(y + (1 - p) * 30, 400, p); },
  phone(cx, cy, s, ring, t) { const { x, box, disc, shadow, ORANGE, PAPER, INK } = K; x.save(); x.translate(cx, cy); x.rotate(ring ? Math.sin(t * 34) * 0.045 : 0); x.scale(s, s);
    shadow(() => box(-170, -330, 340, 660, 56, PAPER)); box(-148, -296, 296, 592, 30, INK); box(-50, -285, 100, 22, 11, PAPER);
    disc(0, 0, 76, ORANGE); x.strokeStyle = INK; x.lineWidth = 22; x.lineCap = 'round'; x.beginPath(); x.arc(14, -14, 42, 1.0, 2.6); x.stroke(); x.restore();
    if (ring) for (let i = 0; i < 3; i++) { const q = (t * 1.1 + i / 3) % 1; x.save(); x.globalAlpha *= 1 - q; disc(cx, cy, (210 + q * 220) * s, null, ORANGE, 4); x.restore(); } },
  wave(cy, t, n = 27) { const { box, ORANGE, PAPER } = K; for (let i = 0; i < n; i++) { const h = 14 + Math.abs(Math.sin(t * 6 + i * 0.7) * Math.sin(i * 0.37 + t * 2)) * 170; box(540 - n * 15 + i * 30, cy - h / 2, 16, h, 8, i % 5 === 2 ? ORANGE : PAPER); } },
  // the assistant's preview: nothing happens until the button is pressed
  confirm(t, a, press, title, rows) { const { sheet, text, box, line, seg, out, INK, ORANGE, PAPER } = K, p = out(seg(t, a, 0.45)); if (p <= 0) return;
    sheet(540, 920 + (1 - p) * 90, 780, 540, {}, () => { text(title, -320, -170, 36, { align: 'left', weight: 800, color: '#77746e', track: 4 }); line(-320, -130, 320, -130, 'rgba(20,19,17,0.2)', 2);
      rows.forEach((r, i) => text(r, -320, -50 + i * 80, 56, { align: 'left', weight: i ? 500 : 700, color: INK, max: 640 }));
      const done = t > press; box(-320, 120, 640, 100, 50, done ? ORANGE : INK); text(done ? 'Done ✓' : 'Confirm', 0, 186, 46, { color: done ? INK : PAPER, weight: 700 }); }); },
  // a sticky note or slip with handwriting
  slip(cx, cy, w, h, rot, words, s = 1, size = 80) { K.sheet(cx, cy, w, h, { rot, s }, () => words.forEach((r, i) => K.hand(r, 0, -((words.length - 1) * size) / 2 + i * size + size * 0.3, size, { max: w - 50 }))); },
  list(t, a, rows, cy = 900) { const { box, disc, text, seg, out, MUTED, PAPER, ORANGE } = K; rows.forEach(([name, sub, val], i) => { const p = out(seg(t, a + i * 0.22, 0.4)); if (p <= 0) return; const y = cy - rows.length * 85 + i * 180; K.x.save(); K.x.globalAlpha *= p; K.x.translate((1 - p) * 80, 0);
    box(110, y, 860, 150, 28, 'rgba(239,238,234,0.08)', 'rgba(239,238,234,0.16)', 2); disc(200, y + 75, 46, i ? PAPER : ORANGE); text(name[0], 200, y + 91, 46, { color: '#141311', weight: 700 }); text(name, 280, y + 70, 46, { align: 'left', weight: 700 }); text(sub, 280, y + 118, 30, { align: 'left', color: MUTED, weight: 500 }); text(val, 920, y + 92, 44, { align: 'right', color: i ? PAPER : ORANGE, weight: 700 }); K.x.restore(); }); },
  umbrella(cx, cy, s) { const { x, line, shadow, ORANGE, PAPER } = K; x.save(); x.translate(cx, cy); x.scale(s, s); line(0, -190, 0, 200, PAPER, 16); x.strokeStyle = PAPER; x.lineWidth = 16; x.lineCap = 'round'; x.beginPath(); x.arc(-48, 200, 48, 0, Math.PI); x.stroke();
    shadow(() => { x.fillStyle = ORANGE; x.beginPath(); x.moveTo(-250, -40); x.bezierCurveTo(-240, -340, 240, -340, 250, -40); for (let i = 0; i < 4; i++) x.quadraticCurveTo(250 - i * 125 - 62, -100, 250 - (i + 1) * 125, -40); x.fill(); });
    [-125, 0, 125].forEach((px) => { x.strokeStyle = 'rgba(20,19,17,0.25)'; x.lineWidth = 4; x.beginPath(); x.moveTo(0, -262); x.quadraticCurveTo(px * 0.9, -200, px, -40); x.stroke(); }); line(0, -262, 0, -300, PAPER, 14); x.restore(); },
  plant(cx, cy, leaves) { const { x, box, shadow, line, PAPER, ORANGE } = K; line(cx, cy, cx, cy - 60 - leaves * 36, '#7a9a5c', 12);
    for (let i = 0; i < Math.floor(leaves); i++) { const side = i % 2 ? 1 : -1, y = cy - 70 - i * 36; x.save(); x.translate(cx + side * 8, y); x.rotate(side * -0.45); x.fillStyle = i % 3 ? '#7a9a5c' : '#8fb06d'; x.beginPath(); x.ellipse(side * 72, 0, 72, 30, 0, 0, 7); x.fill(); x.restore(); }
    shadow(() => { x.fillStyle = ORANGE; x.beginPath(); x.moveTo(cx - 140, cy); x.lineTo(cx + 140, cy); x.lineTo(cx + 100, cy + 220); x.lineTo(cx - 100, cy + 220); x.closePath(); x.fill(); }); box(cx - 160, cy - 30, 320, 50, 14, PAPER); },
  chair(cx, cy, s, color) { const { x, box, shadow, ORANGE, PAPER } = K, c = color || PAPER; x.save(); x.translate(cx, cy); x.scale(s, s); shadow(() => box(-130, -290, 260, 280, 60, c)); box(-180, 20, 360, 80, 36, c); box(-215, -90, 60, 130, 26, c); box(155, -90, 60, 130, 26, c); box(-24, 100, 48, 150, 10, ORANGE); box(-150, 250, 300, 36, 18, c); x.restore(); },
});
