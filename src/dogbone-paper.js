// Clance · dogbone · ORIGINAL FICTION (said in the script): a butcher saves one bone for a dog named Biscuit.
window.paperReel((K) => {
  const bone = (cx, cy, s, rot = -0.3) => { if (s <= 0) return; const { x, shadow, disc, box } = K; x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(s, s); shadow(() => box(-190, -52, 380, 104, 40, '#efe3c6')); [[-200, -58], [-200, 58], [200, -58], [200, 58]].forEach(([a, b]) => disc(a, b, 74, '#efe3c6')); box(-190, -48, 380, 96, 30, '#efe3c6'); x.restore(); };
  const tag = (t, cx, cy, s) => { if (s <= 0) return; const { x, sheet, disc, hand, line, PAPER, ORANGE } = K; x.save(); x.translate(cx, cy); x.rotate(Math.sin(t * 2.5) * 0.07); line(0, -90, 0, 0, PAPER, 4); sheet(0, 80, 340, 170, { s }, () => { disc(0, -55, 11, '#141311'); hand('not for sale', 0, 35, 70, { color: '#c8541f' }); }); x.restore(); };
  const dog = (t, cx, cy, s, sad) => { if (s <= 0) return; const { x, shadow, disc, line, INK } = K; x.save(); x.translate(cx, cy); x.scale(s, s);
    const ear = (d) => { x.save(); x.translate(d * 150, -90); x.rotate(d * (0.5 + (sad ? 0 : Math.sin(t * 6) * 0.06))); shadow(() => { x.fillStyle = '#8a5a34'; x.beginPath(); x.ellipse(0, 70, 72, 150, 0, 0, 7); x.fill(); }); x.restore(); };
    shadow(() => disc(0, 0, 195, '#c99a63')); ear(-1); ear(1); x.fillStyle = '#ecd6b0'; x.beginPath(); x.ellipse(0, 85, 115, 90, 0, 0, 7); x.fill();
    disc(-68, -35, 24, INK); disc(68, -35, 24, INK); disc(-60, -43, 7, '#fff'); disc(76, -43, 7, '#fff'); x.fillStyle = INK; x.beginPath(); x.ellipse(0, 50, 44, 30, 0, 0, 7); x.fill(); line(0, 75, 0, 108, INK, 7);
    line(-45, sad ? 140 : 118, 0, 110, INK, 7); line(0, 110, 45, sad ? 140 : 118, INK, 7);
    if (sad) { line(-105, -100, -40, -78, INK, 12); line(105, -100, 40, -78, INK, 12); }
    x.restore(); };
  const freezer = (t, a) => { const { seg, back, box, line, x, PAPER, MUTED } = K, p = back(seg(t, a, 0.45)); x.save(); x.translate(540, 920); x.scale(p, p); box(-240, -300, 480, 600, 30, '#2a2927', PAPER, 7); line(-240, -90, 240, -90, PAPER, 7); line(170, -240, 170, -140, MUTED, 18); line(170, -30, 170, 130, MUTED, 18); x.restore(); bone(540, 990, 1.0 * p, -0.55 + Math.sin(t * 3) * 0.02); };
  return { name: 'dogbone', fiction: true, product: { line: 8, after: 9, name: 'Rosa', every: 'every Saturday', msg: ['Saturday pickup?', 'Biscuit’s bone waits.'], outro: (t) => { bone(540, 870, 0.95); tag(t, 540, 1030, 1); } },
  hero: { '0.2': { y: 440, color: '#ff7a45', italic: true }, '1.1': { y: 440, italic: true }, '2.2': { y: 440, size: 120 }, '6.3': { y: 440, size: 130, color: '#ff7a45', italic: true }, '9.1': { y: 440, size: 130, color: '#ff7a45', italic: true } },
  sfx: [[0, 2, 'dthud', 0.12], [3, 3, 'dthud', 0.08], [5, 0, 'dmsg', 0.16], [6, 3, 'dding', 0.1]],
  scenes: [
    [0, (t) => { bone(540, 830, 1.15, -0.25 + Math.sin(t * 4) * 0.03); tag(t, 540, 1030, 1.15); }],
    [1, (t, a) => dog(t, 540, 960, 1.25 * K.back(K.seg(t, a, 0.5)), false)],
    [2, (t, a) => K.calendar(540, 900, 5, (i) => (i % 7 === 5 && t > a + Math.floor(i / 7) * 0.3 ? 'on' : null))],
    [3, (t, a) => K.calendar(540, 900, 5, (i) => (i % 7 === 5 ? (t > a + 0.2 + Math.floor(i / 7) * 0.4 ? 'off' : null) : null))],
    [4, (t, a) => freezer(t, a)],
    [5, (t, a) => { const { seg, bubble, at, back } = K; bubble(690, ['Biscuit’s bone', 'is taking up', 'all my room.'], seg(t, at(5), 0.4), 1, 66); bone(540, 1200, 0.55 * back(seg(t, a + 0.3, 0.4))); }],
    [6, (t, a) => { const { seg, back, at } = K; dog(t, 540, 960, 1.25 * back(seg(t, a, 0.5)), t > at(6, 2)); }],
    [7, (t, a) => { const { seg, back, text, disc, at, MUTED, PAPER, ORANGE } = K; text('fiction', 540, 600, 34, { color: MUTED, track: 6 }); for (let i = 0; i < 12; i++) { const me = i === 6 && t > at(7, 2); disc(270 + (i % 4) * 180, 760 + Math.floor(i / 4) * 180, 55 * back(seg(t, a + i * 0.05, 0.3)), me ? ORANGE : PAPER); } }],
  ] };
});
