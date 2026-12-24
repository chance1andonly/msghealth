// Clance · streetdog · true story: Will Guidara, Eleven Madison Park, 2010 (NBC/CNBC 2022-11-22; TED 2022; Unreasonable Hospitality).
window.paperReel((K) => {
  const dog = (cx, cy, s) => { const { x, box, line, ORANGE, INK } = K; x.save(); x.translate(cx, cy); x.scale(s, s); x.rotate(-0.12);
    box(-170, -20, 340, 100, 50, '#c9a06a'); box(-195, -52, 390, 62, 31, '#9a4a2c'); x.strokeStyle = ORANGE; x.lineWidth = 13; x.lineCap = 'round'; x.beginPath();
    for (let i = 0; i <= 40; i++) x.lineTo(-150 + i * 7.5, -22 + Math.sin(i * 0.9) * 13); x.stroke(); box(-162, 8, 324, 78, 39, '#d9b47e'); x.restore(); };
  const plate = (cx, cy, r, s = 1) => { const { x, disc, shadow, PAPER } = K; x.save(); x.translate(cx, cy); x.scale(s, s); shadow(() => disc(0, 0, r, PAPER)); disc(0, 0, r * 0.76, '#e2e0da', 'rgba(20,19,17,0.18)', 3); x.restore(); };
  const table = (t, a, heard) => { const { disc, serif, line, seg, back, ORANGE } = K; plate(540, 900, 250);
    [[190, 700], [890, 700], [540, 1270]].forEach(([px, py], i) => { disc(px, py, 74 * back(seg(t, a + i * 0.12, 0.4)), null, 'rgba(239,238,234,0.7)', 4);
      if (heard) for (let k = 0; k < 3; k++) { const q = ((t * 0.9 + k / 3 + i * 0.2) % 1); K.x.save(); K.x.globalAlpha *= (1 - q) * 0.8; disc(px, py, 84 + q * 70, null, ORANGE, 3); K.x.restore(); } }); };
  return { name: 'streetdog', product: { line: 9, after: 10, name: 'Marcus', every: 'usually every 3 weeks', msg: ['Your usual chair is open', 'Thursday. Want it?'],
    outro: (t, a) => { plate(540, 930, 280); dog(540, 930, 1.1); } },
  hero: { '0.2': { y: 480, size: 170, color: '#ff7a45', italic: true }, '6.1': { y: 1150, size: 110, italic: true }, '7.2': { y: 480, size: 220, italic: true }, '8.2': { y: 1150, color: '#ff7a45', italic: true }, '5.3': { y: 520, size: 120 }, '10.1': { y: 470, color: '#ff7a45' } },
  sfx: [[0, 2, 'dding', 0.12], [3, 3, 'dwhooshsoft', 0.08], [4, 1, 'dwhooshsoft', 0.1], [5, 3, 'dding', 0.1], [7, 2, 'dmsg', 0.08]],
  scenes: [
    [0, (t, a) => { const { seg, back, star } = K, p = back(seg(t, 0, 0.5)); plate(540, 920, 300, p); dog(540, 920, 1.25 * p); [0, 1, 2, 3].forEach((i) => star(390 + i * 100, 1300, 30 * back(seg(t, a + 0.3 + i * 0.12, 0.3)))); }],
    [1, (t, a) => { const { sheet, line, hand, disc, seg, out, ORANGE } = K; sheet(540, 900, 640, 620, { rot: -0.03 }, () => { for (let i = -2; i <= 2; i++) { line(i * 120, -310, i * 120 + 40, 310, 'rgba(20,19,17,0.14)', 10); line(-320, i * 120, 320, i * 120 - 30, 'rgba(20,19,17,0.14)', 10); } const q = out(seg(t, a + 0.3, 0.5)); disc(40, -30 - (1 - q) * 200, 30, ORANGE); hand('lunch rush', 40, 80, 72, { a: 0 }); }); }],
    [2, (t, a) => table(t, a, true)],
    [3, (t, a) => { const { seg, out, disc, x, ORANGE } = K; table(t, a - 1, false); const q = out(seg(t, K.at(3, 3), 0.6)); x.save(); x.globalAlpha *= q; x.setLineDash([14, 12]); disc(540, 900, 170, null, ORANGE, 6); x.restore(); }],
    [4, (t, a) => { const { box, disc, line, seg, io, shadow, PAPER, ORANGE, INK } = K, q = io(seg(t, K.at(4, 3), 1.2));
      shadow(() => box(130, 900, 300, 220, 20, PAPER)); line(280, 900, 280, 690, PAPER, 8); K.x.fillStyle = ORANGE; K.x.beginPath(); K.x.arc(280, 690, 190, Math.PI, 0); K.x.fill(); disc(200, 1140, 48, INK, PAPER, 8); disc(360, 1140, 48, INK, PAPER, 8);
      plate(790, 1010, 200, q); dog(K.lerp(280, 790, q), K.lerp(840, 1010, q) - Math.sin(q * Math.PI) * 220, K.lerp(0.6, 0.85, q)); }],
    [5, (t, a) => { const { line, seg, out, ORANGE, at } = K; plate(540, 930, 270); dog(540, 930, 1.1); const q = out(seg(t, at(5, 3), 0.5)); for (let i = 0; i < 14; i++) { const an = i / 14 * Math.PI * 2; line(540 + Math.cos(an) * 310, 930 + Math.sin(an) * 310, 540 + Math.cos(an) * (310 + 80 * q), 930 + Math.sin(an) * (310 + 80 * q), ORANGE, q > 0 ? 7 : 0.01); } }],
    [6, (t, a) => { const { sheet, serif, line, star, seg, back, INK } = K; sheet(540, 790, 520, 520, { rot: 0.03 }, () => { serif('No. 1', 0, 40, 170, { color: INK }); line(-150, 100, 150, 100, INK, 3); [-1, 0, 1].forEach((i) => star(i * 80, 170, 28 * back(seg(t, a + 0.6 + i * 0.1, 0.3)))); }); }],
    [7, (t, a) => table(t, a, true)],
    [8, (t, a) => K.rhythm(t, a, K.at(8, 2), 860)],
  ] };
});
