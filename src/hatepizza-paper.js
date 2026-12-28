// Clance · hatepizza · TRUE STORY: Botto Bistro, Richmond CA, 2014.
window.paperReel((K) => {
  const pizza = (cx, cy, r, rot = 0) => { const { x, disc, shadow, rnd } = K; x.save(); x.translate(cx, cy); x.rotate(rot);
    shadow(() => disc(0, 0, r, '#c99a5b')); disc(0, 0, r * 0.88, '#b4472b'); disc(0, 0, r * 0.83, '#e8c77a');
    for (let i = 0; i < 11; i++) { const a = i * 2.4, d = r * 0.66 * Math.sqrt(rnd(i + 3)); disc(Math.cos(a) * d, Math.sin(a) * d, r * 0.11, '#a83a24'); }
    x.strokeStyle = 'rgba(20,19,17,0.35)'; x.lineWidth = 5; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; x.beginPath(); x.moveTo(-Math.cos(a) * r * 0.86, -Math.sin(a) * r * 0.86); x.lineTo(Math.cos(a) * r * 0.86, Math.sin(a) * r * 0.86); x.stroke(); }
    x.restore(); };
  const stars = (cx, cy, size = 30, gap = 74) => { for (let i = 0; i < 5; i++) K.star(cx + (i - 2) * gap, cy, size, i ? 'rgba(20,19,17,0.18)' : '#ff7a45'); };
  const review = (cy, words, p, rot) => { const { sheet, text, back } = K; if (p <= 0) return; sheet(540, cy, 800, 270, { rot, s: back(p) }, () => { stars(0, -68); words.forEach((w, i) => text(w, 0, 20 + i * 58, 48, { color: K.INK })); }); };
  return { name: 'hatepizza', product: { line: 6, after: 7, name: 'Rosa', every: 'every other Friday', msg: ['Rosa, it has been a while.', 'Same time Friday?'], outro: (t, a) => { pizza(540, 940, 280, (t - a) * 0.15); } },
  hero: { '0.2': { y: 420, color: '#ff7a45', italic: true }, '4.1': { y: 420, color: '#ff7a45', italic: true }, '5.3': { y: 420, italic: true, size: 130 }, '7.2': { y: 420, color: '#ff7a45', italic: true } },
  sfx: [[0, 0, 'dthud', 0.12], [3, 2, 'dtype', 0.08], [3, 4, 'dtype', 0.08], [4, 1, 'dthud', 0.1]],
  scenes: [
    [0, (t) => { const { seg, back, sheet } = K; pizza(540, 900, 320, t * 0.35); const p = back(seg(t, 0.1, 0.45)); sheet(780, 1190, 420, 120, { rot: -0.09 + Math.sin(t * 3) * 0.02, s: Math.max(0.6, p) }, () => stars(0, 4, 28, 68)); }],
    [1, (t, a) => { const { sheet, serif, text, at, seg, back, ORANGE, INK, x } = K, q = seg(t, at(1, 3), 0.45);
      pizza(540, 760, 230, t * 0.2); sheet(540, 1130, 720, 320, { rot: 0.025, s: back(seg(t, at(1, 3) - 0.1, 0.45)) }, () => { serif('25% OFF', 0, 10, 138, { color: INK }); stars(0, 90, 24, 62); x.setLineDash([14, 12]); x.strokeStyle = 'rgba(20,19,17,0.4)'; x.lineWidth = 3; x.strokeRect(-335, -135, 670, 270); x.setLineDash([]); }); }],
    [2, (t, a) => { const { x, box, shadow, seg, PAPER, ORANGE, at } = K, shake = Math.sin(t * 19) * 0.04 * (Math.sin(t * 5) > -0.2 ? 1 : 0);
      x.save(); x.translate(540, 920); x.rotate(shake); shadow(() => box(-190, -360, 380, 720, 70, PAPER)); box(-158, -300, 316, 560, 26, '#1b1a18'); x.restore();
      K.disc(540, 790, 74, ORANGE); K.text('$', 540, 822, 90, { color: K.INK, weight: 800 });
      K.disc(450, 1100, 52, '#c0392b'); K.disc(630, 1100, 52, t > at(2, 1) ? '#3a3937' : '#4e7d4a');
      for (let i = 0; i < 3; i++) { const p = ((t * 0.9 + i / 3) % 1); x.save(); x.globalAlpha *= 1 - p; K.disc(540, 920, 420 + p * 110, null, 'rgba(255,122,69,0.8)', 4); x.restore(); } }],
    [3, (t, a) => { const { at, seg } = K; review(780, ['Delicious food,', 'priced fairly.'], seg(t, at(3, 2) - 0.1, 0.4), -0.04); review(1100, ["Way too clean.", "Great attitudes."], seg(t, at(3, 4) - 0.1, 0.4), 0.035); const q = K.io(seg(t, at(3, 2) - 0.45, 0.45)); pizza(K.lerp(540, 930, q), K.lerp(880, 610, q), K.lerp(280, 90, q), t * 0.6); }],
    [4, (t, a) => { const { rnd, seg, out, sheet, at, line, ORANGE, star } = K;
      for (let i = 0; i < 46; i++) { const p = out(seg(t, a - 0.1 + i * 0.045, 0.45)); if (p <= 0) continue; const px = 130 + rnd(i) * 820, py = 1280 - (i / 46) * 560 - rnd(i + 9) * 60; sheet(px, py - (1 - p) * 700, 170, 90, { rot: (rnd(i + 5) - 0.5) * 0.8 }, () => star(0, 0, 30)); }
      const q = out(seg(t, at(4, 4), 0.9)); if (q > 0) { const P = [[140, 1340], [340, 1240], [500, 1270], [700, 1050], [940, 700]]; const n = q * 4; for (let i = 0; i < 4; i++) { const k = Math.min(1, Math.max(0, n - i)); if (k > 0) line(P[i][0], P[i][1], P[i][0] + (P[i + 1][0] - P[i][0]) * k, P[i][1] + (P[i + 1][1] - P[i][1]) * k, ORANGE, 16); } } }],
    [5, (t, a) => { const { at, seg, back, disc, PAPER, ORANGE } = K; pizza(540, 910, 170, t * 0.25);
      for (let i = 0; i < 9; i++) { const an = i / 9 * Math.PI * 2 - 1.57, p = back(seg(t, a + i * 0.09, 0.4)), r = t > at(5, 2) ? 270 : 330, px = 540 + Math.cos(an) * r, py = 910 + Math.sin(an) * r; disc(px, py, 52 * p, i === 0 ? ORANGE : PAPER); disc(px, py + 4, 14 * p, 'rgba(20,19,17,0.8)'); } }],
  ] };
});
