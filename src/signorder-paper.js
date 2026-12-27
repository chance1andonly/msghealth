// Clance · signorder · TRUE (CBS News, Christian Science Monitor 2016): a barista learns ASL for a deaf regular in Leesburg, Va.
window.paperReel((K) => {
  const cup = (t, cx, cy, s) => { if (s <= 0) return; const { x, shadow, box, line, PAPER, ORANGE } = K; x.save(); x.translate(cx, cy); x.scale(s, s);
    x.strokeStyle = 'rgba(239,238,234,0.45)'; x.lineWidth = 9; x.lineCap = 'round'; [-60, 0, 60].forEach((d, i) => { x.beginPath(); for (let k = 0; k <= 10; k++) x.lineTo(d + Math.sin(k * 0.8 - t * 3 + i) * 20, -250 - k * 12); x.stroke(); });
    shadow(() => { x.fillStyle = PAPER; x.beginPath(); x.moveTo(-150, -180); x.lineTo(150, -180); x.lineTo(112, 230); x.lineTo(-112, 230); x.fill(); }); box(-170, -222, 340, 52, 18, '#b4b2ad'); box(-133, -30, 266, 120, 8, '#b8895a'); x.restore(); };
  const clock = (t, a, cx, cy, s) => { if (s <= 0) return; const { x, disc, line, shadow, io, seg, PAPER, INK, ORANGE } = K; x.save(); x.translate(cx, cy); x.scale(s, s); shadow(() => disc(0, 0, 160, PAPER)); for (let i = 0; i < 12; i++) disc(Math.sin(i * Math.PI / 6) * 130, -Math.cos(i * Math.PI / 6) * 130, 7, INK); const turn = io(seg(t, a, 2.2)) * 3 * Math.PI * 2; line(0, 0, Math.sin(turn) * 115, -Math.cos(turn) * 115, ORANGE, 12); line(0, 0, Math.sin(turn / 12) * 75, -Math.cos(turn / 12) * 75, INK, 18); disc(0, 0, 16, INK); x.restore(); };
  const phone = (t, a, cx, cy) => { const { x, box, text, seg, back, shadow, PAPER, INK } = K, p = back(seg(t, a, 0.45)); x.save(); x.translate(cx, cy); x.rotate(-0.05); x.scale(p, p); shadow(() => box(-230, -380, 460, 760, 60, '#2a2927', PAPER, 7)); box(-190, -310, 380, 560, 24, PAPER); const s = 'caramel frappuccino', n = Math.floor(K.clamp((t - a - 0.4) / 1.8) * s.length); const w = s.slice(0, n).split(' '); w.forEach((r, i) => text(r, 0, -90 + i * 70, 48, { color: INK })); box(-50, 300, 100, 12, 6, '#b4b2ad'); x.restore(); };
  // an open hand; rot waves it
  const palm = (cx, cy, s, rot, flip = 1) => { if (s <= 0) return; const { x, shadow, box, PAPER } = K; x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(s * flip, s); shadow(() => box(-95, -20, 190, 210, 80, PAPER));
    [[-72, -0.14, 170], [-24, -0.04, 205], [26, 0.04, 195], [74, 0.14, 150]].forEach(([px, r, h]) => { x.save(); x.translate(px, 20); x.rotate(r); box(-22, -h, 44, h + 20, 22, PAPER); x.restore(); });
    x.save(); x.translate(-80, 120); x.rotate(-0.9); box(-25, -140, 50, 160, 25, PAPER); x.restore(); x.restore(); };
  const hands = (t, a, y = 970) => { const { seg, back } = K, p = back(seg(t, a, 0.45)); palm(340 + Math.sin(t * 5) * 25, y, 1.1 * p, -0.25 + Math.sin(t * 6) * 0.18); palm(740 - Math.sin(t * 5) * 25, y, 1.1 * p, 0.25 - Math.sin(t * 6 + 1) * 0.18, -1); };
  const note = (t, a) => { const { sheet, hand, seg, out, at } = K, p = out(seg(t, a, 0.45)); sheet(540, 910 + (1 - p) * 100, 800, 640, { rot: -0.03 }, () => { hand('for Ibby', 0, 35, 130, { a: 1 - seg(t, at(6) - 0.1, 0.2) }); [["I've been learning", 2], ['just so you can have', 3], ['the same experience', 4], ['as everyone else.', 5]].forEach(([s, c], i) => { const q = seg(t, at(6, Math.max(0, c - 2)), 0.3); hand(s, 0, -150 + i * 120, 90, { a: q }); }); }); };
  const frame = (t, a) => { const { x, box, hand, seg, back, at, shadow, PAPER, INK, ORANGE } = K, p = back(seg(t, a, 0.45)), q = seg(t, at(7, 3), 0.4); x.save(); x.translate(540, 920); x.scale(p, p); x.rotate(0.02); shadow(() => box(-270, -210, 540, 420, 10, PAPER)); hand('I’ve been learning', 0, -10, 66, { color: INK }); hand('. . .', 0, 80, 66, { color: INK }); if (q > 0) { x.globalAlpha *= q; x.strokeStyle = '#b8895a'; x.lineWidth = 54; x.strokeRect(-295, -235, 590, 470); } x.restore(); };
  return { name: 'signorder', product: { line: 8, after: 9, name: 'Your regular', every: 'usually twice a week', msg: ['Your usual', 'is waiting.'], outro: (t, a) => { clock(t, a, 540, 900, 1.3); } },
  hero: { '0.1': { y: 440, size: 140, color: '#ff7a45', italic: true }, '2.2': { y: 440, size: 120 }, '3.4': { y: 440, size: 130, color: '#ff7a45', italic: true }, '4.3': { y: 500, size: 110, italic: true }, '7.3': { y: 440, color: '#ff7a45', italic: true }, '9.2': { y: 440, size: 130, color: '#ff7a45', italic: true } },
  sfx: [[0, 1, 'dtype', 0.06], [2, 2, 'dthud', 0.08], [4, 3, 'dwhooshsoft', 0.1], [6, 0, 'dmsg', 0.1], [7, 3, 'dding', 0.1]],
  scenes: [
    [0, (t) => { clock(t, 0, 540, 760, 1.05); cup(t, 540, 1190, 0.6); }],
    [1, (t, a) => phone(t, a, 540, 920)],
    [2, (t, a) => K.calendar(540, 900, 4, (i) => ([0, 2, 4].includes(i % 7) && t > a + i * 0.07 ? 'on' : null))],
    [3, (t, a) => { const { seg, back, at } = K; if (t < at(3, 3)) clock(t, at(3, 2), 540, 940, 1.5 * back(seg(t, a, 0.45))); else hands(t, at(3, 3)); }],
    [4, (t, a) => { cup(t, 540, 900, 0.55 * K.back(K.seg(t, a, 0.4))); hands(t, a, 1120); }],
    [5, (t, a) => note(t, a)],
    [7, (t, a) => frame(t, a)],
  ] };
});
