// Clance · cornerroll · ORIGINAL FICTION (said in the script): a bakery holds Marge's corner cinnamon roll.
window.paperReel((K) => {
  // one roll seen from above: dough disc with a spiral
  const roll = (px, py, r, hot) => { const { x, disc, shadow, ORANGE } = K; shadow(() => disc(px, py, r, '#c98a4b')); disc(px, py, r * 0.86, '#dda766');
    x.save(); x.strokeStyle = '#7a4522'; x.lineWidth = r * 0.11; x.lineCap = 'round'; x.beginPath(); for (let a = 0; a < 15; a += 0.2) { const k = r * 0.05 * a; x.lineTo(px + Math.cos(a) * k, py + Math.sin(a) * k); } x.stroke();
    x.strokeStyle = 'rgba(250,245,235,0.85)'; x.lineWidth = r * 0.09; x.beginPath(); x.moveTo(px - r * 0.6, py - r * 0.35); x.bezierCurveTo(px - r * 0.2, py + r * 0.1, px + r * 0.15, py - r * 0.5, px + r * 0.6, py + r * 0.05); x.stroke(); x.restore();
    if (hot) disc(px, py, r + 14, null, ORANGE, 8); };
  // 3x3 tray; taken = rolls already sold (in order), the corner roll (index 8) stays
  const tray = (t, a, taken = 0, o = {}) => { const { sheet, seg, out, box } = K, p = out(seg(t, a, 0.45));
    sheet(540, (o.cy || 900) + (1 - p) * 60, 760, 760, { rot: -0.02, s: o.s || 1 }, () => { box(-345, -345, 690, 690, 30, 'rgba(20,19,17,0.12)');
      for (let i = 0; i < 9; i++) { const px = -225 + (i % 3) * 225, py = -225 + Math.floor(i / 3) * 225; if (i < taken) K.disc(px, py, 98, null, 'rgba(20,19,17,0.2)', 3); else roll(px, py, 100, i === 8 && o.hot !== false); } }); };
  const tag = (px, py, p) => { const { sheet, hand, back } = K; if (p <= 0) return; sheet(px, py, 280, 130, { rot: -0.07, s: back(p) }, () => hand('Marge', 0, 26, 86, {})); };
  const slipper = (px, py, rot) => { const { x, shadow, box } = K; x.save(); x.translate(px, py); x.rotate(rot); shadow(() => box(-110, -220, 220, 440, 110, '#d8a0a0')); box(-84, -192, 168, 384, 84, '#eec4c0'); box(-105, -190, 210, 170, [105, 105, 40, 40], '#efeeea');
    for (let i = 0; i < 26; i++) K.disc(-90 + (i % 7) * 30, -20 + (Math.floor(i / 7) % 2) * 14, 20, '#efeeea'); x.restore(); };
  return { name: 'cornerroll', product: { line: 8, after: 9, name: 'Marge', every: 'every Friday', msg: ['We saved your corner,', 'Marge.'], outro: (t, a) => tray(t, a, 8) },
  hero: { '0.1': { y: 420, size: 190, color: '#ff7a45', italic: true }, '1.1': { y: 430 }, '1.3': { y: 430, size: 200, italic: true }, '2.3': { y: 430, color: '#ff7a45', italic: true }, '4.3': { y: 440, color: '#ff7a45', italic: true }, '6.3': { y: 430, italic: true }, '9.1': { y: 420, color: '#ff7a45', italic: true } },
  sfx: [[0, 1, 'dthud', 0.1], [3, 3, 'dthud', 0.08], [5, 0, 'dmsg', 0.16], [6, 3, 'dding', 0.1]],
  scenes: [
    [0, (t) => tray(t, 0, 0)],
    [1, (t, a) => { tray(t, a - 1, Math.floor(K.clamp((t - a) / 1.6) * 8.01)); tag(720, 1270, K.seg(t, K.at(1, 2), 0.35)); }],
    [2, (t, a) => { const { at, calendar, seg } = K; calendar(540, 900, 5, (i) => (i % 7 === 4 && i < 35 && t > a + Math.floor(i / 7) * 0.22 ? 'on' : null)); }],
    [3, (t, a) => { const { at, calendar } = K; calendar(540, 900, 5, (i) => { if (i % 7 !== 4) return null; const w = Math.floor(i / 7); if (w === 0) return 'on'; if (w === 1) return t > at(3, 1) ? 'off' : null; return t > at(3, 3) + (w - 2) * 0.18 ? 'off' : null; }); }],
    [4, (t, a) => { const { seg, io, at } = K, q = io(seg(t, at(4, 2), 0.6)); tray(t, a - 1, 8); tag(720 - q * 180, 1270 - q * 120 + Math.sin(t * 4) * 6, 1); }],
    [5, (t, a) => { K.bubble(640, ['We saved your corner,', 'Marge. It is', 'getting lonely.'], K.seg(t, K.at(5), 0.4), 1, 64); roll(300, 1180, 130 * K.back(K.seg(t, a + 0.2, 0.5)), true); }],
    [6, (t, a) => { const { seg, out, lerp } = K, p = out(seg(t, a, 0.9)); slipper(400, lerp(1500, 930, p) + Math.sin(t * 7) * 10, -0.14); slipper(690, lerp(1700, 1010, p) - Math.sin(t * 7) * 10, 0.12); }],
    [7, (t, a) => { const { disc, seg, back, text, at, MUTED, PAPER, ORANGE } = K; text('fiction', 540, 600, 34, { color: MUTED, track: 6 }); [0, 1, 2, 3].forEach((i) => disc(240 + i * 200, 900, 70 * back(seg(t, a + i * 0.1, 0.35)), i === 2 && t > at(7, 2) ? null : PAPER, i === 2 && t > at(7, 2) ? ORANGE : null, 9)); }],
  ] };
});
