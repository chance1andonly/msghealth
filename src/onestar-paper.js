// Clance · onestar · TRUE (Snowbird 2017 one-star review ads: Fox 13, Wasatch Magazine, Unofficial Networks).
window.paperReel((K) => {
  const mountain = (cx, cy, s = 1) => { const { x } = K; x.save(); x.translate(cx, cy); x.scale(s, s);
    x.fillStyle = '#3a3936'; x.beginPath(); x.moveTo(-300, 180); x.lineTo(-90, -170); x.lineTo(20, -20); x.lineTo(120, -130); x.lineTo(300, 180); x.fill();
    x.fillStyle = '#fbfaf6'; x.beginPath(); x.moveTo(-145, -78); x.lineTo(-90, -170); x.lineTo(-30, -88); x.lineTo(-68, -105); x.lineTo(-95, -68); x.lineTo(-118, -100); x.fill();
    x.beginPath(); x.moveTo(80, -84); x.lineTo(120, -130); x.lineTo(165, -52); x.lineTo(130, -76); x.lineTo(108, -48); x.fill(); x.restore(); };
  const stars = (cx, cy, r, p = 1) => { for (let i = 0; i < 5; i++) { if (i === 0) K.star(cx - 2 * r * 2.5, cy, r * K.back(p)); else K.star(cx - 2 * r * 2.5 + i * r * 2.5, cy, r, 'rgba(20,19,17,0.16)'); } };
  const ad = (t, a, cy = 900, quote = true) => { const { sheet, seg, out, serif, INK } = K, p = out(seg(t, a, 0.45));
    sheet(540, cy + (1 - p) * 60, 700, 860, { rot: -0.025 }, () => { stars(0, -325, 42); mountain(0, 80, 1.02); if (quote) serif('“Too advanced.”', 0, -185, 88, { color: INK, italic: true }); K.text('Greg, L.A.', 0, 355, 40, { color: '#6d6b66' }); }); };
  const lift = (t) => { const { x, line, disc, box, shadow, PAPER, ORANGE } = K; mountain(540, 1060, 1.35); line(120, 1140, 960, 640, PAPER, 6); line(120, 1260, 960, 760, 'rgba(239,238,234,0.35)', 4);
    for (let i = 0; i < 4; i++) { const k = (i / 4 + t * 0.16) % 1, px = 120 + 840 * k, py = 1140 - 500 * k; line(px, py, px, py + 78, PAPER, 5); shadow(() => box(px - 48, py + 78, 96, 26, 10, i === 0 ? ORANGE : PAPER)); disc(px, py + 48, 22, i === 0 ? ORANGE : PAPER); } };
  return { name: 'onestar', product: { line: 6, after: 7, name: 'Jess', every: 'every 5 weeks', msg: ['Jess, your chair', 'misses you.'], outro: (t, a) => ad(t, a, 960, false) },
  hero: { '0.2': { y: 340, color: '#ff7a45', italic: true }, '2.2': { y: 440, italic: true }, '3.0': { y: 440, size: 170 }, '4.3': { y: 430, color: '#ff7a45', italic: true }, '7.2': { y: 380, color: '#ff7a45', italic: true } },
  sfx: [[0, 2, 'dthud', 0.12], [1, 2, 'dtype', 0.08], [2, 2, 'dthud', 0.08], [3, 0, 'dwhooshsoft', 0.1]],
  scenes: [
    [0, (t) => ad(t, -1)],
    [1, (t, a) => { const { sheet, seg, back, at, serif, text, INK } = K; sheet(540, 920, 820, 620, { rot: 0.02 }, () => { stars(0, -190, 50, seg(t, a, 0.4));
      if (t > at(1, 2)) serif('“Too advanced.”', 0, 0, 100 * back(seg(t, at(1, 2), 0.3)), { color: INK, italic: true });
      if (t > at(1, 3)) K.hand('Not fun!', 0, 170, 130 * back(seg(t, at(1, 3), 0.3)), { color: '#c8541f' }); }); }],
    [2, (t, a) => { const { x, seg, io, at, line, PAPER, sheet, disc } = K, q = io(seg(t, a + 0.4, 1.1));
      sheet(540, 700 + q * 400, 420, 300, { rot: q * 0.9, s: 1 - q * 0.55 }, () => stars(0, 0, 28));
      x.fillStyle = '#2a2927'; x.beginPath(); x.moveTo(330, 1050); x.lineTo(750, 1050); x.lineTo(700, 1330); x.lineTo(380, 1330); x.fill(); line(310, 1050, 770, 1050, PAPER, 14); for (let i = 1; i < 5; i++) line(330 + i * 84, 1080, 380 + i * 64, 1300, 'rgba(239,238,234,0.25)', 5); }],
    [3, (t, a) => { const { seg, out, box, shadow, x } = K, p = out(seg(t, a, 1.2)); x.save(); x.beginPath(); x.rect(0, 530, 1080, 900); x.clip(); ad(t, -1, 920 - (1 - p) * 860); x.restore(); shadow(() => box(130, 490, 820, 56, 28, '#2a2927')); }],
    [4, (t) => lift(t)],
    [5, (t, a) => { const { seg, back, x, at, disc, ORANGE, PAPER, shadow } = K; const heart = (px, py, s, c) => { x.save(); x.translate(px, py); x.scale(s, s); x.fillStyle = c; x.beginPath(); x.moveTo(0, 90); x.bezierCurveTo(-170, -20, -90, -150, 0, -60); x.bezierCurveTo(90, -150, 170, -20, 0, 90); x.fill(); x.restore(); };
      shadow(() => heart(540, 900, 2.1 * back(seg(t, a, 0.5)) * (1 + 0.04 * Math.sin((t - a) * 6)), PAPER)); K.star(540, 860, 90 * back(seg(t, a + 0.7, 0.4))); }],
  ] };
});
