// Clance · bellboy · TRUE (Ritz-Carlton $2,000 rule: Knowledge at Wharton 2019 interview with Horst Schulze; customersthatstick.com 2012).
window.paperReel((K) => {
  const bill = (cx, cy, rot, s = 1) => { const { sheet, box, disc, text, INK } = K; sheet(cx, cy, 460, 220, { rot, s }, () => { box(-210, -90, 420, 180, 12, null, 'rgba(20,19,17,0.4)', 4); disc(0, 0, 62, 'rgba(20,19,17,0.1)'); text('$', 0, 28, 82, { color: INK, weight: 800 }); }); };
  const bell = (t, cx, cy) => { const { x, shadow, box, disc, PAPER, ORANGE } = K, ring = Math.sin(t * 24) * Math.max(0, 1 - ((t % 1.6) / 0.5)) * 0.07; x.save(); x.translate(cx, cy); x.rotate(ring);
    shadow(() => { x.fillStyle = PAPER; x.beginPath(); x.arc(0, 0, 230, Math.PI, 0); x.fill(); }); disc(0, -250, 36, ORANGE); box(-270, 0, 540, 54, 20, '#8d8b86'); x.restore(); };
  const cookie = (cx, cy, r) => { const { disc, shadow } = K; shadow(() => disc(cx, cy, r, '#c98a4b')); [[-0.4, -0.3], [0.3, -0.45], [0.45, 0.2], [-0.15, 0.4], [-0.02, -0.05]].forEach(([a, b]) => disc(cx + a * r, cy + b * r, r * 0.11, '#3a2417')); };
  return { name: 'bellboy', product: { line: 6, after: 7, name: 'Nina', every: 'every 4 weeks', msg: ['Nina, your usual', 'spot is open.'], outro: (t, a) => cookie(540, 930, 270 * K.back(K.seg(t, a, 0.45))) },
  hero: { '0.3': { y: 440, color: '#ff7a45', italic: true }, '2.3': { y: 440, italic: true }, '3.4': { y: 440, size: 170, color: '#ff7a45' }, '4.1': { y: 440, italic: true }, '7.2': { y: 420, color: '#ff7a45', italic: true } },
  sfx: [[0, 0, 'dding', 0.14], [2, 3, 'dthud', 0.08], [3, 4, 'dthud', 0.12], [5, 3, 'dding', 0.08]],
  scenes: [
    [0, (t) => { const { seg, back, at } = K; bell(t + 0.2, 540, 1010); bill(540, 1220, -0.08, 0.9 + 0.3 * back(seg(t, at(0, 3) - 0.3, 0.4))); }],
    [1, (t, a) => { const { sheet, seg, back, text, INK } = K; [['BELLBOY', 660], ['HOUSEKEEPER', 900], ['WAITER', 1140]].forEach(([n, y], i) => { const p = back(seg(t, a - 0.1 + i * 0.45, 0.35)); if (p > 0) sheet(540, y, 640, 190, { rot: (i - 1) * 0.03, s: p }, () => { text(n, -270, 16, 48, { color: INK, weight: 800, align: 'left', track: 3 }); K.star(230, 0, 40); }); }); }],
    [2, (t, a) => { for (let i = 0; i < 6; i++) { const q = K.clamp((t - a - i * 0.18) / 1.6); bill(300 + (i % 3) * 240 + Math.sin(t * 3 + i) * 30, 620 + q * 700, (i % 2 ? 1 : -1) * (0.15 + q * 0.5), 0.6); } }],
    [3, (t, a) => { const { sheet, seg, back, disc, box, at, INK } = K; sheet(540, 920, 760, 760, { rot: 0.015 }, () => { for (let i = 0; i < 49; i++) { const p = back(seg(t, a + i * 0.045, 0.3)); if (p <= 0) continue; const px = -300 + (i % 7) * 100, py = -300 + Math.floor(i / 7) * 100; disc(px, py - 12, 20 * p, null, INK, 9); box(px - 4, py + 6, 8 * p, 38 * p, 3, INK); box(px, py + 28, 18 * p, 8 * p, 2, INK); } }); }],
    [4, (t, a) => { const { line, seg, out, sheet, PAPER } = K; bill(540, 920, -0.03, 1.5); }],
    [5, (t, a) => { const { at, seg, back, shadow, disc, box, x, PAPER, ORANGE, line } = K;
      const p1 = back(seg(t, a - 0.1, 0.35)), p2 = back(seg(t, at(5, 2) - 0.1, 0.35)), p3 = back(seg(t, at(5, 3) - 0.1, 0.35));
      if (p1 > 0) { shadow(() => disc(320, 720, 170 * p1, PAPER)); disc(320, 720, 110 * p1, '#e2e0da'); disc(285, 705, 62 * p1, '#fbfaf6'); disc(285, 705, 26 * p1, '#e8a53a'); box(370, 660, 22 * p1, 130 * p1, 11, '#b5563a'); }
      if (p2 > 0) { x.save(); x.translate(760, 900); x.scale(p2, p2); x.strokeStyle = '#8a5a30'; x.lineWidth = 26; x.beginPath(); x.arc(0, -20, 140, Math.PI, 0); x.stroke(); disc(-70, -10, 62, ORANGE); disc(40, -30, 70, '#c9402f'); disc(95, 0, 52, '#e8c04a'); shadow(() => box(-170, 0, 340, 190, [10, 10, 60, 60], '#a8743f')); for (let i = 1; i < 6; i++) line(-170 + i * 57, 14, -170 + i * 57, 170, 'rgba(0,0,0,0.25)', 7); x.restore(); }
      if (p3 > 0) { cookie(320, 1170, 130 * p3); cookie(490, 1230, 105 * p3); } }],
  ] };
});
