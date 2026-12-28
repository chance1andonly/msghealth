// Clance · holdout · ORIGINAL FICTION; the product fact (1 in 10 held back at random) is from PRODUCT.md.
window.paperReel((K) => {
  const pos = (i) => [160 + (i % 5) * 190, 800 + Math.floor(i / 5) * 290];
  const LONE = 7;
  const person = (i, o = {}) => { const { sheet, disc, box, INK, ORANGE, x } = K, [px, py] = pos(i), { s = 1, dim = 0, ring = 0, msg = 0, lit = 0, dy = 0 } = o;
    sheet(px, py + dy, 160, 240, { rot: ((i * 37) % 7 - 3) * 0.008, s }, () => { disc(0, -38, 38, INK); box(-55, 12, 110, 78, [55, 55, 10, 10], INK); if (lit) disc(48, -88, 20 * lit, ORANGE);
      if (msg > 0) { box(-58, 62, 116 * msg, 40, 20, ORANGE); [0, 1, 2].forEach((k) => disc(-26 + k * 26, 82, 5 * msg, INK)); }
      if (dim) { x.globalAlpha *= dim; box(-80, -120, 160, 240, 14, 'rgba(10,10,11,0.68)'); } });
    if (ring > 0) { x.save(); x.globalAlpha *= ring; x.setLineDash([16, 12]); x.lineDashOffset = -K.T * 30; box(px - 100, py + dy - 140, 200, 280, 30, null, ORANGE, 8); x.restore(); } };
  const all = (fn) => { for (let i = 0; i < 10; i++) person(i, fn(i)); };
  const wrap = (fn) => (t, a) => { K.T = t; fn(t, a); };
  return { name: 'holdout', fiction: true,
  hero: { '0.2': { y: 420, color: '#ff7a45', italic: true }, '1.0': { y: 440, size: 230 }, '2.4': { y: 440, italic: true, color: '#ff7a45' }, '3.0': { y: 440, italic: true, size: 190 }, '4.5': { y: 440, italic: true, color: '#ff7a45', size: 130 }, '8.2': { y: 440, italic: true, color: '#ff7a45' } },
  sfx: [[0, 2, 'dthud', 0.12], [2, 1, 'dmsg', 0.12], [3, 0, 'dthud', 0.08], [7, 2, 'dding', 0.1]],
  scenes: [
    [0, wrap((t) => { const { seg, at, io } = K, q = io(seg(t, 0.2, 0.7)); all((i) => ({ dim: i === LONE ? 0 : 0.5 * q, ring: i === LONE ? Math.max(0.6, q) : 0, dy: i === LONE ? -24 * q : 0 })); })],
    [1, wrap((t, a) => { const { seg } = K; all((i) => ({ dim: seg(t, a + i * 0.14, 0.3) * 0.75 })); })],
    [2, wrap((t, a) => { const { seg, at, back } = K; all((i) => ({ msg: i === LONE ? 0 : back(seg(t, at(2, 1) - 0.1 + i * 0.07, 0.3)), ring: i === LONE ? seg(t, at(2, 2), 0.3) : 0 })); })],
    [3, wrap((t, a) => { const { sheet, hand, INK, seg, back, at, disc, ORANGE } = K;
      sheet(540, 900, 640, 460, { rot: -0.03 + Math.sin(t * 2) * 0.008 }, () => { hand('babe,', 0, -110, 82, { color: INK }); hand('you skipped one.', 0, 20, 92, { color: '#c8541f' }); hand('??', 0, 140, 120, { color: INK }); });
      disc(540, 660, 26, ORANGE); })],
    [4, wrap((t, a) => { const { seg, at, back } = K; all((i) => ({ lit: i === LONE ? 0 : back(seg(t, at(4, 2) - 0.1 + i * 0.08, 0.3)), ring: i === LONE ? 1 : 0, dim: i === LONE ? 0.4 : 0 })); })],
    [5, wrap((t, a) => { const { seg, io, box, text, serif, line, ORANGE, PAPER, MUTED, at } = K, p = io(seg(t, a, 0.9)), w = Math.sin(t * 3) * 24;
      line(140, 1270, 940, 1270, 'rgba(239,238,234,0.35)', 4);
      box(220, 1270 - (430 + w) * p, 230, (430 + w) * p, [20, 20, 0, 0], PAPER); box(630, 1270 - (430 - w) * p, 230, (430 - w) * p, [20, 20, 0, 0], ORANGE);
      serif('?', 335, 1270 - 430 * p - 50 - w, 130, { a: p }); serif('?', 745, 1270 - 430 * p - 50 + w, 130, { a: p, color: ORANGE });
      text('texted', 335, 1330, 44, { color: MUTED }); text('not texted', 745, 1330, 44, { color: MUTED }); })],
    [6, wrap((t, a) => { all((i) => ({ ring: i === LONE ? 1 : 0, dim: 0.25 })); K.text('the barber is fiction', 540, 560, 34, { color: K.MUTED, track: 4 }); })],
    [7, wrap((t, a) => { const { seg, at, back, serif, ORANGE, out, io } = K, q = io(seg(t, at(7, 2), 0.6));
      K.wordmark(300, 430, out(seg(t, a - 0.1, 0.5)));
      all((i) => ({ s: 0.7 + 0.3 * back(seg(t, a + i * 0.04, 0.3)), ring: i === LONE ? q : 0, dy: (i === LONE ? -26 * q : 0) + 60, msg: i === LONE ? 0 : seg(t, at(7, 4) + i * 0.05, 0.3) }));
      serif('1 in 10', 540, 620, 130, { color: ORANGE, a: out(seg(t, at(7, 2), 0.4)) }); })],
    [8, wrap((t, a) => { const { seg } = K; all((i) => ({ dim: i === LONE ? 0 : 0.55, ring: i === LONE ? 1 : 0, dy: i === LONE ? -20 - Math.sin(t * 4) * 6 : 0 })); })],
  ] };
});
