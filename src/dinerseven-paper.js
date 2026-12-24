// Clance · dinerseven · ORIGINAL FICTION (said in the script): a waitress keeps Seven Down blank.
window.paperReel((K) => {
  // 7x7 crossword; column 3 is 7 down, left blank until Walt fills it
  const MAP = ['DINE.AT', 'O#A.E#O', 'GRIDS.A', '.#L.T#S', 'PIE.EGT', 'A#T.A#E', 'NOON.UP'];
  const grid = (t, a, fill, cx = 540, cy = 900, s = 1) => { const { sheet, box, text, seg, out, x, INK, ORANGE } = K, p = out(seg(t, a, 0.45));
    sheet(cx, cy + (1 - p) * 60, 760, 760, { rot: -0.02, s }, () => { for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) { const px = -343 + c * 98, py = -343 + r * 98, ch = MAP[r][c], seven = c === 3;
      if (ch === '#') { box(px, py, 98, 98, 0, INK); continue; } box(px, py, 98, 98, 0, seven ? 'rgba(255,122,69,0.2)' : null, 'rgba(20,19,17,0.55)', 2);
      if (seven) { if (r === 0) text('7', px + 18, py + 30, 24, { color: INK, weight: 800 }); if (fill > r) K.hand('TUESDAY'[r] || '', px + 49, py + 72, 66, { color: '#c8541f' }); }
      else if (ch !== '.') text(ch, px + 49, py + 68, 50, { color: INK, weight: 600 }); }
      x.strokeStyle = ORANGE; x.lineWidth = 7; x.strokeRect(-343 + 3 * 98, -343, 98, 686); }); };
  const pencil = (px, py, rot) => { const { x, box, shadow } = K; x.save(); x.translate(px, py); x.rotate(rot); shadow(() => box(-28, -300, 56, 280, 8, '#ff7a45')); box(-28, -340, 56, 46, 14, '#efeeea'); x.fillStyle = '#d9b47e'; x.beginPath(); x.moveTo(-28, -20); x.lineTo(28, -20); x.lineTo(0, 40); x.fill(); x.fillStyle = '#141311'; x.beginPath(); x.moveTo(-9, 20); x.lineTo(9, 20); x.lineTo(0, 40); x.fill(); x.restore(); };
  return { name: 'dinerseven', product: { line: 8, after: 9, name: 'Walt', every: 'every Tuesday', msg: ['Walt, seven down', 'is still yours.'], outro: (t, a) => grid(t, a, 0) },
  hero: { '0.2': { y: 420, color: '#ff7a45', italic: true }, '1.3': { y: 420 }, '2.1': { y: 460, size: 200, italic: true }, '4.3': { y: 460, color: '#ff7a45', italic: true }, '9.1': { y: 420, color: '#ff7a45', italic: true } },
  sfx: [[0, 2, 'dthud', 0.12], [3, 2, 'dthud', 0.08], [5, 0, 'dmsg', 0.16], [6, 2, 'dtype', 0.08]],
  scenes: [
    [0, (t) => grid(t, 0, 0)],
    [2, (t, a) => { const { disc, shadow, seg, back, x, PAPER } = K, p = back(seg(t, a, 0.5)); x.save(); x.translate(540, 920); x.scale(p, p); shadow(() => disc(0, 0, 250, PAPER)); disc(0, 0, 190, '#e2e0da'); disc(0, 0, 150, '#3a2417'); disc(-40, -45, 26, 'rgba(255,255,255,0.14)'); x.lineWidth = 46; x.strokeStyle = PAPER; x.beginPath(); x.arc(250, 0, 75, -1.3, 1.3); x.stroke(); x.restore(); }],
    [3, (t, a) => { const { at } = K; K.calendar(540, 900, 4, (i) => (i === 2 ? 'on' : (i === 9 && t > at(3, 1)) || (i === 16 && t > at(3, 3)) ? 'off' : null)); }],
    [4, (t, a) => { const { seg, io, at, bubble } = K, q = io(seg(t, at(4, 2), 0.6)); grid(t, a - 1, 0); pencil(690 + q * 420, 800 + Math.sin(t * 5) * 14 * (1 - q) + q * 200, 0.5); }],
    [5, (t, a) => K.bubble(760, ['Walt, seven down', 'is still yours.'], K.seg(t, K.at(5), 0.4), 1, 64)],
    [6, (t, a) => { const n = Math.floor(K.seg(t, K.at(6, 2), 1.0) * 7.01); grid(t, a, n); pencil(590, 640 + n * 98, 0.6); }],
    [7, (t, a) => { const { disc, seg, back, text, at, MUTED, PAPER, ORANGE } = K; text('fiction', 540, 600, 34, { color: MUTED, track: 6 }); [0, 1, 2, 3].forEach((i) => disc(240 + i * 200, 900, 70 * back(seg(t, a + i * 0.1, 0.35)), i === 2 && t > at(7, 2) ? null : PAPER, i === 2 && t > at(7, 2) ? ORANGE : null, 9)); }],
  ] };
});
