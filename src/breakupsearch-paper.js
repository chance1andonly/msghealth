// Clance · breakupsearch · ORIGINAL FICTION: a regular's search history.
window.paperReel((K) => {
  // a search bar that types itself, with grey results under it
  const search = (t, q, p, cy = 700, rows = 3) => { const { sheet, box, disc, x, INK, text, ORANGE, out } = K;
    sheet(540, cy + 130, 920, 190 + rows * 120, {}, (w, h) => { const top = -h / 2;
      box(-420, top + 36, 840, 108, 54, '#fff', 'rgba(20,19,17,0.25)', 3); disc(-366, top + 86, 17, null, INK, 6); x.strokeStyle = INK; x.lineWidth = 6; x.beginPath(); x.moveTo(-354, top + 98); x.lineTo(-340, top + 112); x.stroke();
      const s = q.slice(0, Math.ceil(q.length * Math.max(0, Math.min(1, p)))); x.font = "600 44px Inter"; const full = x.measureText(q).width, size = full > 690 ? 44 * 690 / full : 44; x.font = `600 ${size}px Inter`;
      text(s, -316, top + 106, size, { color: INK, align: 'left' }); if (Math.sin(K.T * 9) > 0) box(-310 + x.measureText(s).width, top + 66, 5, 50, 0, ORANGE);
      for (let i = 0; i < rows; i++) { const y = top + 200 + i * 120; box(-400, y, 420 + (i % 2) * 120, 22, 11, 'rgba(20,19,17,0.34)'); box(-400, y + 40, 760, 16, 8, 'rgba(20,19,17,0.14)'); box(-400, y + 68, 600, 16, 8, 'rgba(20,19,17,0.14)'); } }); };
  const chair = (cx, cy, s = 1) => { const { x, box, shadow, PAPER, ORANGE } = K; x.save(); x.translate(cx, cy); x.scale(s, s);
    shadow(() => box(-150, -300, 300, 250, 46, PAPER)); box(-60, -360, 120, 70, 26, '#b4b2ad'); shadow(() => box(-200, -40, 400, 110, 34, PAPER)); box(-240, -120, 70, 120, 26, '#b4b2ad'); box(170, -120, 70, 120, 26, '#b4b2ad');
    box(-28, 70, 56, 180, 8, '#8d8b86'); shadow(() => box(-170, 240, 340, 56, 26, '#b4b2ad')); box(-120, 140, 240, 30, 14, '#8d8b86'); x.restore(); };
  const tag = (cx, cy, s) => K.sheet(cx, cy, 300, 100, { rot: -0.06 }, () => K.hand(s, 0, 22, 70, { color: K.INK }));
  const wrap = (fn) => (t, a) => { K.T = t; fn(t, a); };
  return { name: 'breakupsearch', fiction: true, product: { line: 9, after: 10, name: 'Marcus', every: 'every 3 weeks', msg: ['Marcus, your Friday at six', 'is still open. Want it?'], outro: (t, a) => { K.T = t; search(t, '', 1, 760); } },
  hero: { '1.3': { y: 420, italic: true, color: '#ff7a45' }, '5.1': { y: 420 }, '7.1': { y: 420, italic: true, color: '#ff7a45' }, '10.2': { y: 420, italic: true, color: '#ff7a45' } },
  sfx: [[0, 0, 'dtype', 0.1], [3, 1, 'dtype', 0.1], [4, 1, 'dtype', 0.1], [5, 3, 'dmsg', 0.16], [7, 1, 'dthud', 0.1]],
  scenes: [
    [0, wrap((t) => { search(t, 'how to break up with my barber', 0.35 + t / 2.2, 720); })],
    [1, wrap((t, a) => { chair(540, 940, 1.05); tag(760, 1240, 'Marcus'); })],
    [2, wrap((t, a) => { const { at } = K; K.calendar(540, 900, 5, (i) => (i === 2 ? 'on' : i === 9 ? 'on' : (i === 16 && t > at(2, 1)) || (i === 23 && t > at(2, 2)) || (i === 30 && t > at(2, 4)) ? 'off' : null)); })],
    [3, wrap((t, a) => { const { at, seg } = K; search(t, 'is it rude to just stop going', seg(t, at(3, 1) - 0.3, 1.5), 700); })],
    [4, wrap((t, a) => { const { at, seg, back, disc, x, ORANGE, INK } = K; search(t, 'barbers near me open late', seg(t, at(4, 1) - 0.2, 1.3), 620, 1);
      K.sheet(540, 1150, 920, 420, {}, () => { for (let i = -3; i < 4; i++) { K.line(i * 140 - 60, -200, i * 140 + 60, 200, 'rgba(20,19,17,0.12)', 10); K.line(-450, i * 65, 450, i * 65 + 30, 'rgba(20,19,17,0.12)', 10); }
        [[-280, -40], [-40, 80], [200, -80], [330, 100]].forEach(([px, py], i) => { const p = back(seg(t, at(4, 2) + i * 0.18, 0.35)); disc(px, py - 30 * p, 34 * p, ORANGE); disc(px, py - 30 * p, 12 * p, '#efeeea'); }); }); })],
    [5, wrap((t, a) => { const { at, seg, back, sheet, box, INK } = K, buzz = t > at(5, 3) ? Math.sin(t * 40) * 0.05 : 0;
      for (let i = 0; i < 5; i++) { const p = i ? back(seg(t, a + i * 0.14, 0.35)) : 1; sheet(460 + i * 36, 700 + i * 90, 700 * p, 300 * p, { rot: (i - 2) * 0.02 }, (w, h) => { box(-w / 2 + 30, -h / 2 + 24, w * 0.5, 24, 12, 'rgba(20,19,17,0.4)'); box(-w / 2 + 30, -h / 2 + 70, w * 0.8, 16, 8, 'rgba(20,19,17,0.15)'); }); }
      if (t > at(5, 3)) { const p = back(seg(t, at(5, 3), 0.35)); sheet(540, 1250, 800, 150, { rot: buzz, s: p }, () => { K.disc(-330, 0, 34, K.ORANGE); box(-260, -28, 420, 24, 12, 'rgba(20,19,17,0.5)'); box(-260, 14, 540, 18, 9, 'rgba(20,19,17,0.2)'); }); } })],
    [6, wrap((t, a) => { const { at, seg } = K; K.bubble(760, ['Marcus, your Friday at six', 'is still open. Want it?'], seg(t, at(6) - 0.1, 0.4), 1, 58); })],
    [7, wrap((t, a) => { const { at, seg, io, sheet, box } = K;
      for (let i = 0; i < 5; i++) { const q = io(seg(t, a + 0.1 + i * 0.16, 0.35)); if (q >= 1) continue; sheet(460 + i * 36 + q * 900, 700 + i * 90, 700, 300, { rot: (i - 2) * 0.02 + q * 0.5 }, (w, h) => { box(-w / 2 + 30, -h / 2 + 24, w * 0.5, 24, 12, 'rgba(20,19,17,0.4)'); K.text('×', w / 2 - 50, -h / 2 + 56, 56, { color: K.INK }); }); }
      chair(540, 960, 0.8 * K.back(seg(t, a + 0.9, 0.4))); })],
    [8, wrap((t, a) => { chair(540, 960, 0.95); tag(760, 1220, 'fiction'); })],
  ] };
});
