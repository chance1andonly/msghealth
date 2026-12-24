// Clance · New Year band (Guy Lombardo, Auld Lang Syne 1929-1976; Canadian Encyclopedia, National Geographic). Two hook variants.
window.paperBand = (name) => window.paperReel((K) => {
  const clock = (t, a, cy = 920, r = 280) => { const { disc, line, shadow, seg, io, serif, PAPER, INK, ORANGE } = K; shadow(() => disc(540, cy, r, PAPER));
    for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2 - Math.PI / 2; line(540 + Math.cos(an) * r * 0.8, cy + Math.sin(an) * r * 0.8, 540 + Math.cos(an) * r * 0.9, cy + Math.sin(an) * r * 0.9, INK, i % 3 ? 4 : 10); }
    const q = io(seg(t, a, 1.6)), m = -Math.PI / 2 - (1 - q) * 1.6, h = -Math.PI / 2 - (1 - q) * 0.5; line(540, cy, 540 + Math.cos(h) * r * 0.45, cy + Math.sin(h) * r * 0.45, INK, 18); line(540, cy, 540 + Math.cos(m) * r * 0.7, cy + Math.sin(m) * r * 0.7, q >= 1 ? ORANGE : INK, 10); disc(540, cy, 18, INK); };
  const notes = (t, n = 9) => { const { x, disc, line, rnd, ORANGE, PAPER } = K; for (let i = 0; i < n; i++) { const q = (t * 0.22 + rnd(i)) % 1, px = 130 + rnd(i + 4) * 820 + Math.sin(t * 2 + i) * 20, py = 1290 - q * 800, c = i % 4 ? PAPER : ORANGE; x.save(); x.globalAlpha *= Math.sin(q * Math.PI) * 0.75; disc(px, py, 16, c); line(px + 14, py, px + 14, py - 66, c, 6); line(px + 14, py - 66, px + 38, py - 48, c, 6); x.restore(); } };
  const years = (t, a, d, cy = 930) => { const { sheet, disc, seg, io, ORANGE, INK } = K; const n = Math.floor(io(seg(t, a, d)) * 48); sheet(540, cy, 840, 660, { rot: 0.012 }, () => { for (let i = 0; i < 48; i++) disc(-315 + (i % 8) * 90, -225 + Math.floor(i / 8) * 90, i < n ? 30 : 8, i < n ? (i === n - 1 ? ORANGE : INK) : 'rgba(20,19,17,0.18)'); }); };
  const sets = (t, a) => { const { box, disc, line, shadow, seg, io, at, x, PAPER, INK, ORANGE } = K, q = io(seg(t, at(3, 1), 0.6));
    x.save(); x.globalAlpha *= 1 - q; shadow(() => box(240, 760, 600, 380, 40, PAPER)); disc(400, 950, 100, INK); for (let i = 0; i < 5; i++) line(560, 870 + i * 40, 760, 870 + i * 40, INK, 10); line(720, 760, 830, 620, PAPER, 8); x.restore();
    x.save(); x.globalAlpha *= q; shadow(() => box(220, 710, 640, 460, 46, PAPER)); box(260, 750, 560, 380, 36, INK); disc(540, 940, 60 + Math.sin(t * 6) * 8, null, ORANGE, 10); line(460, 710, 360, 590, PAPER, 8); line(620, 710, 720, 590, PAPER, 8); x.restore(); };
  const magazine = (t, a) => { const { sheet, serif, text, line, seg, at, INK } = K; sheet(540, 920, 700, 860, { rot: -0.025 }, () => { K.x.fillStyle = '#c8401f'; K.x.fillRect(-310, -390, 250, 130); serif('LIFE', -185, -296, 90); text('1965', 310, -320, 40, { color: '#77746e', align: 'right' }); line(-310, -220, 310, -220, INK, 3);
    for (let i = 0; i < 6; i++) line(-310, -150 + i * 56, i % 3 === 2 ? 120 : 310, -150 + i * 56, 'rgba(20,19,17,0.16)', 14);
    const q = seg(t, at(4, 2), 0.3); if (q > 0) { K.x.save(); K.x.globalAlpha *= q; K.box(-330, 200, 660, 130, 8, '#141311'); serif('a deep uneasiness', 0, 290, 70, { italic: true, color: '#efeeea', max: 620 }); K.x.restore(); } }); };
  const rows = (name === 'newyearbandb');
  return { name, product: { line: 7, after: 8, name: 'Marcus', every: 'usually every 3 weeks', msg: ['Due for a fresh one?', 'Thursday at 4 is open.'], outro: (t, a) => { clock(t, a); notes(t); } },
  hero: rows ? { '0.0': { y: 440, italic: true }, '1.3': { y: 440, size: 230 }, '2.3': { y: 440, size: 230, color: '#ff7a45' }, '3.2': { y: 1330, size: 120, italic: true }, '5.3': { y: 440, italic: true }, '6.3': { y: 1130, color: '#ff7a45', italic: true }, '8.2': { y: 440, color: '#ff7a45', italic: true } }
    : { '0.3': { y: 440, size: 130, color: '#ff7a45', italic: true }, '1.0': { y: 440 }, '2.2': { y: 440, size: 130, italic: true }, '3.2': { y: 440, color: '#ff7a45' }, '5.3': { y: 440, italic: true }, '6.3': { y: 1130, color: '#ff7a45', italic: true }, '8.2': { y: 440, color: '#ff7a45', italic: true } },
  sfx: [[0, 3, 'dding', 0.1], [3, 1, 'dwhooshsoft', 0.1], [4, 0, 'dthud', 0.1], [6, 3, 'dthud', 0.08]],
  scenes: [
    [0, (t) => { if (rows) { years(t, 0.4, K.AT0 || 3, 920); } else { clock(t, 0.2); notes(t); } }],
    [1, (t, a) => { clock(t, a); notes(t); }],
    [2, (t, a) => { if (t < K.at(2, 3) - 0.2) { clock(t, a - 2); notes(t, 16); } else years(t, K.at(2, 3) - 0.2, 1.2); }],
    [3, (t, a) => { if (rows) sets(t, a); else if (t < K.at(3, 2) - 0.15) sets(t, a); else years(t, K.at(3, 2) - 0.15, 1.0); }],
    [4, (t, a) => magazine(t, a)],
    [5, (t, a) => { clock(t, a - 3); notes(t, 14); }],
    [6, (t, a) => K.rhythm(t, a, K.at(6, 2), 860)],
  ] };
});
