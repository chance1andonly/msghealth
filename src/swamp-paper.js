// Clance · swamp · ORIGINAL FICTION (said in the script): a nail salon keeps one murky green polish for Gloria.
window.paperReel((K) => {
  // nail polish bottle; goo > 0 pulls the brush out with a thick string behind it
  const bottle = (cx, cy, s, color = '#66702c', rot = 0, goo = -1, label = 'reserved') => { if (s <= 0) return; const { x, shadow, box, line, hand, disc, PAPER } = K; x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(s, s);
    if (goo >= 0) { const by = -270 - goo * 100; x.strokeStyle = color; x.lineWidth = 46 - goo * 26; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, -120); x.quadraticCurveTo(34 * goo, (by - 60) / 2, 0, by + 60); x.stroke(); disc(0, by + 70, 34, color); box(-9, by - 10, 18, 70, 5, '#cfc8b8'); shadow(() => box(-62, by - 190, 124, 190, 16, '#1d1c1a', PAPER, 5)); }
    shadow(() => box(-190, -90, 380, 340, 90, color)); box(-70, -150, 140, 80, 14, color);
    box(-150, -55, 34, 230, 17, 'rgba(255,255,255,0.22)');
    if (goo < 0) shadow(() => box(-80, -350, 160, 210, 18, '#1d1c1a', PAPER, 5));
    if (label) { box(-125, 30, 250, 120, 12, PAPER); hand(label, 0, 112, 66, { color: '#3b3a36' }); }
    x.restore(); };
  return { name: 'swamp', fiction: true, product: { line: 8, after: 9, name: 'Gloria', every: 'every other Friday', msg: ['Friday at four is open.', 'Want it, Gloria?'], outro: (t) => { bottle(540, 1010, 1.05 + Math.sin(t * 2) * 0.015); } },
  hero: { '0.3': { y: 430, size: 120, italic: true }, '1.1': { y: 440, size: 180, color: '#ff7a45', italic: true }, '2.3': { y: 440, size: 120, italic: true }, '3.3': { y: 440, size: 180, italic: true }, '6.3': { y: 440, size: 200, color: '#ff7a45', italic: true }, '9.1': { y: 440, size: 130, color: '#ff7a45', italic: true } },
  sfx: [[0, 0, 'dthud', 0.12], [2, 3, 'dthud', 0.08], [5, 0, 'dmsg', 0.16], [6, 3, 'dding', 0.1]],
  scenes: [
    [0, (t) => { bottle(540, 1010, 1.35, '#66702c', Math.sin(t * 5) * 0.035); }],
    [1, (t, a) => { const { seg, back, at, calendar } = K; calendar(540, 850, 4, (i) => (i % 7 === 5 && Math.floor(i / 7) % 2 === 0 && t > a + 0.9 + Math.floor(i / 7) * 0.3 ? 'on' : null)); bottle(540, 1275, 0.45 * back(seg(t, a + 0.2, 0.4)), '#66702c', 0, -1, null); }],
    [2, (t, a) => K.calendar(540, 920, 6, (i) => (i % 7 === 5 && Math.floor(i / 7) % 2 === 0 ? (t > a + 0.2 + i / 45 ? 'off' : null) : null))],
    [3, (t, a) => { const { io, seg } = K; bottle(540, 1100, 0.95, '#4f571f', 0, io(seg(t, a + 0.3, 2.0))); }],
    [4, (t, a) => { const { seg, out, back, sheet, box, disc, x, PAPER, MUTED } = K, p = out(seg(t, a, 0.45)); x.save(); x.translate(0, (1 - p) * 120); box(320, 580, 440, 740, 60, '#171614', PAPER, 7); box(470, 600, 140, 30, 15, PAPER); box(360, 1170, 360, 90, 45, '#2a2927'); for (let i = 0; i < 3; i++) disc(470 + i * 70, 1215 - Math.max(0, Math.sin(t * 7 - i * 0.9)) * 18, 17, MUTED); x.restore(); bottle(540, 930, 0.5 * back(seg(t, a + 0.3, 0.4)), '#66702c', 0, -1, null); }],
    [5, (t, a) => { const { seg, bubble, back } = K; bubble(560, ['Nobody else', 'will wear Swamp.', 'Please come back.'], seg(t, a, 0.4), 1, 68); bottle(330, 1170, 0.55 * back(seg(t, a + 0.4, 0.4)), '#66702c', -0.1, -1, null); }],
    [6, (t, a) => { const { seg, out, io, at } = K; const q = io(seg(t, at(6, 2), 0.6)); bottle(540 - q * 260, 1080, 0.85 - q * 0.3, '#66702c', -q * 0.28, -1, null); if (q > 0) bottle(1300 - q * 640, 1050, 0.95, '#e8829b', Math.sin(t * 4) * 0.03, -1, null); }],
    [7, (t, a) => { const { seg, back, text, at, MUTED } = K; text('fiction', 540, 600, 34, { color: MUTED, track: 6 }); for (let i = 0; i < 12; i++) { const me = i === 6 && t > at(7, 2); bottle(240 + (i % 4) * 200, 780 + Math.floor(i / 4) * 250, 0.26 * back(seg(t, a + i * 0.05, 0.3)), me ? '#66702c' : '#4a4945', 0, -1, null); } }],
  ] };
});
