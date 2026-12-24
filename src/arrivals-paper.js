// Clance · arrivals · ORIGINAL FICTION (said in the script): a barbershop shows its regulars on an arrivals board.
window.paperReel((K) => {
  const flap = (px, py, s, color, size, w) => { const { box, text, line } = K; box(px, py, w, 100, 12, '#1d1c1a'); text(s, px + w / 2, py + 68, size, { color, weight: 800, max: w - 30, track: 3 }); line(px + 4, py + 50, px + w - 4, py + 50, 'rgba(0,0,0,0.6)', 3); };
  const board = (t, a, rows, cy = 900) => { const { sheet, seg, out, text, PAPER, ORANGE, INK } = K, p = out(seg(t, a, 0.45)), h = 180 + rows.length * 130;
    sheet(540, cy + (1 - p) * 60, 880, h, { rot: -0.012 }, () => { text('ARRIVALS', 0, -h / 2 + 100, 54, { color: INK, weight: 800, track: 14 });
      rows.forEach(([n, s, late], i) => { const y = -h / 2 + 150 + i * 130, q = seg(t, a + i * 0.14, 0.45), shuffle = q < 1 ? ['— — —', '// //', '= = ='][Math.floor(t * 18 + i) % 3] : s;
        flap(-405, y, n, PAPER, 46, 330); flap(-55, y, shuffle, late ? ORANGE : PAPER, 46, 460); }); }); };
  const chair = (cx, cy) => { const { box, shadow, line, disc, PAPER } = K; shadow(() => box(cx - 130, cy - 300, 260, 300, 70, PAPER)); shadow(() => box(cx - 180, cy, 360, 90, 34, PAPER)); box(cx - 230, cy - 90, 80, 46, 22, '#8d8b86'); box(cx + 150, cy - 90, 80, 46, 22, '#8d8b86'); box(cx - 28, cy + 90, 56, 170, 10, '#8d8b86'); box(cx - 170, cy + 250, 340, 50, 25, PAPER); };
  return { name: 'arrivals', product: { line: 7, after: 8, name: 'Dave', every: 'every month', msg: ["Dave, your chair's", 'still here.'], outro: (t, a) => board(t, a, [['TASHA', 'ON TIME'], ['MARCUS', 'ON TIME'], ['???', 'DELAYED', 1]], 960) },
  hero: { '0.2': { y: 440, color: '#ff7a45', italic: true }, '2.3': { y: 440, color: '#ff7a45', italic: true }, '8.1': { y: 400, color: '#ff7a45', italic: true } },
  sfx: [[0, 0, 'dtype', 0.1], [1, 3, 'dtype', 0.08], [4, 2, 'dmsg', 0.16], [6, 1, 'dding', 0.1]],
  scenes: [
    [0, (t) => board(t, -3, [['DAVE', 'DELAYED', 1]])],
    [1, (t, a) => board(t, a, [['TASHA', 'ON TIME'], ['MARCUS', 'ON TIME'], ['DAVE', 'DELAYED', 1], ['PRIYA', 'ON TIME']])],
    [2, (t, a) => { const { at, calendar } = K; calendar(540, 900, 5, (i) => { if (i % 7 !== 2) return null; const w = Math.floor(i / 7); return w < 3 ? (t > a + w * 0.45 ? 'on' : null) : t > at(2, 3) + (w - 3) * 0.2 ? 'off' : null; }); }],
    [3, (t) => chair(540, 900)],
    [4, (t, a) => { const { bubble, at, seg } = K; chair(330, 1010); bubble(560, ["Dave, your chair's", 'still here.'], seg(t, at(4, 2) - 0.1, 0.4), 1, 60); }],
    [5, (t, a) => { const { sheet, disc, seg, out, back, at, serif, INK, PAPER, BG } = K, p = out(seg(t, a, 0.8)); disc(760, 760 - p * 140, 100, PAPER); disc(805, 730 - p * 140, 90, '#161514');
      if (t > at(5, 4) - 0.1) sheet(540, 1040, 560, 260, { rot: -0.06, s: back(seg(t, at(5, 4) - 0.1, 0.35)) }, () => serif('CLOSED?', 0, 34, 100, { color: INK })); }],
    [6, (t, a) => board(t, a, [['DAVE', 'MONDAY']])],
  ] };
});
