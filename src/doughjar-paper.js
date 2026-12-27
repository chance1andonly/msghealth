// Clance · doughjar · ORIGINAL FICTION (said in the script): a barber asks after a sourdough starter named Doug.
window.paperReel((K) => {
  const jar = (t, cx, cy, s, rise = 0.5) => { if (s <= 0) return; const { x, shadow, box, disc, hand, rnd, INK, PAPER } = K; x.save(); x.translate(cx, cy); x.scale(s, s); x.rotate(Math.sin(t * 2.2) * 0.02);
    shadow(() => box(-190, -250, 380, 500, 60, 'rgba(239,238,234,0.14)', 'rgba(239,238,234,0.75)', 7));
    const top = 180 - 330 * rise + Math.sin(t * 3) * 8; x.save(); x.beginPath(); x.roundRect(-182, -242, 364, 484, 54); x.clip(); x.fillStyle = '#e4cfa4'; x.beginPath(); x.moveTo(-190, top); x.quadraticCurveTo(-60, top - 45, 40, top); x.quadraticCurveTo(120, top + 30, 190, top - 8); x.lineTo(190, 260); x.lineTo(-190, 260); x.fill();
    for (let i = 0; i < 14; i++) { const q = (t * (0.18 + rnd(i) * 0.2) + rnd(i + 3)) % 1; disc(-160 + rnd(i + 7) * 320, 240 - q * (240 - top), 6 + rnd(i + 1) * 14, null, '#b99b6c', 4); } x.restore();
    box(-170, -310, 340, 66, 16, '#b4b2ad');
    shadow(() => box(-125, -20, 250, 130, 10, PAPER)); hand('DOUG', 0, 75, 100, { color: INK });
    x.restore(); };
  const loaf = (cx, cy, s) => { if (s <= 0) return; const { x, shadow } = K; x.save(); x.translate(cx, cy); x.scale(s, s); shadow(() => { x.fillStyle = '#c2813f'; x.beginPath(); x.ellipse(0, 0, 280, 165, 0, 0, 7); x.fill(); }); x.strokeStyle = '#f0d4a0'; x.lineWidth = 22; x.lineCap = 'round'; [-110, 0, 110].forEach((d) => { x.beginPath(); x.moveTo(d - 45, -60); x.quadraticCurveTo(d + 15, -20, d + 40, 55); x.stroke(); }); x.restore(); };
  const chair = (cx, cy, s) => { if (s <= 0) return; const { x, box, line, MUTED, PAPER } = K; x.save(); x.translate(cx, cy); x.scale(s, s); box(-110, -200, 220, 220, 40, '#2a2927', PAPER, 6); box(-150, 20, 300, 70, 26, PAPER); line(0, 90, 0, 190, MUTED, 34); box(-120, 185, 240, 34, 17, MUTED); x.restore(); };
  return { name: 'doughjar', fiction: true, product: { line: 7, after: 8, name: 'Sam', every: 'usually every 4 weeks', msg: ['Chair’s open Friday.', 'Bring news of Doug.'], outro: (t, a) => jar(t, 540, 930, 1.05, 0.9) },
  hero: { '1.1': { y: 440, size: 120, color: '#ff7a45', italic: true }, '2.4': { y: 440, size: 130, italic: true }, '5.3': { y: 440, color: '#ff7a45', italic: true }, '8.1': { y: 440, color: '#ff7a45', italic: true } },
  sfx: [[0, 3, 'dthud', 0.1], [3, 2, 'dthud', 0.08], [4, 2, 'dmsg', 0.16], [5, 3, 'dding', 0.12]],
  scenes: [
    [0, (t) => jar(t, 540, 930, 1.3, 0.45)],
    [1, (t, a) => jar(t, 540, 960, 1.15, 0.3 + 0.55 * K.io(K.seg(t, a, 1.8)))],
    [2, (t, a) => { const { seg, back, bubble, at } = K; chair(330, 1090, 1.05 * back(seg(t, a, 0.45))); jar(t, 760, 1110, 0.66 * back(seg(t, a + 0.3, 0.45)), 0.6); bubble(640, ['How’s Doug?'], seg(t, at(2, 2), 0.4), 1, 66); }],
    [3, (t, a) => K.calendar(540, 900, 6, (i) => (i === 2 ? 'on' : (i === 30 && t > K.at(3, 1)) || (i === 37 && t > K.at(3, 3)) ? 'off' : null))],
    [4, (t, a) => { const { seg, back, bubble, at } = K; bubble(690, ['Is Doug still', 'alive?'], seg(t, at(4, 2), 0.4), 1, 72); jar(t, 540, 1170, 0.6 * back(seg(t, a, 0.45)), 0.2); }],
    [5, (t, a) => { const { seg, back, bubble, at } = K; bubble(640, ['Booked. He’s fine.'], seg(t, a + 0.2, 0.4), -1, 50); loaf(540, 1060, 1.15 * back(seg(t, at(5, 2), 0.5))); }],
    [6, (t, a) => { const { seg, back, text, disc, at, MUTED, PAPER, ORANGE } = K; text('fiction', 540, 600, 34, { color: MUTED, track: 6 }); [0, 1, 2, 3].forEach((i) => { const me = i === 2 && t > at(6, 2); disc(240 + i * 200, 900, 70 * back(seg(t, a + i * 0.1, 0.35)), me ? ORANGE : PAPER); }); }],
  ] };
});
