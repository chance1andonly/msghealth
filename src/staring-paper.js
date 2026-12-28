// Clance · staring · ORIGINAL FICTION (said in the script): two barbers, one quiet regular. Ray stares at the door, Tasha texts.
window.paperReel((K) => {
  const door = (cx, cy, s, bell = 0) => { if (s <= 0) return; const { x, shadow, box, disc, line, PAPER } = K; x.save(); x.translate(cx, cy); x.scale(s, s); shadow(() => box(-190, -330, 380, 660, 14, '#2a2927', PAPER, 9)); box(-135, -270, 270, 300, 10, '#3d4652', PAPER, 5); line(0, -270, 0, 30, PAPER, 5); disc(125, 80, 20, '#e2a93b'); x.save(); x.translate(0, -365); x.rotate(bell); x.fillStyle = '#e2a93b'; x.beginPath(); x.arc(0, 0, 38, Math.PI, 0); x.lineTo(48, 24); x.lineTo(-48, 24); x.fill(); disc(0, 34, 11, '#e2a93b'); x.restore(); x.restore(); };
  // two big eyes; the pupils look toward (dx, dy), lid 0..1 closes them
  const eyes = (cx, cy, s, dx = 0, dy = -1, t = 0) => { if (s <= 0) return; const { x, shadow, disc, line, ORANGE, INK, PAPER } = K; x.save(); x.translate(cx, cy); x.scale(s, s); const blink = (t % 5) > 4.85 ? 0.1 : 1; [-135, 135].forEach((ex) => { x.save(); x.translate(ex, 0); x.scale(1, blink); shadow(() => disc(0, 0, 115, PAPER)); disc(dx * 45, dy * 48, 48, INK); disc(dx * 45 + 14, dy * 48 - 16, 12, '#fff'); x.restore(); }); line(-240, -165, -55, -125, PAPER, 30); line(240, -165, 55, -125, PAPER, 30); x.restore(); };
  const phone = (t, cx, cy, s, typing) => { if (s <= 0) return; const { x, shadow, box, disc, line, PAPER, MUTED, ORANGE } = K; x.save(); x.translate(cx, cy); x.scale(s, s); shadow(() => box(-200, -340, 400, 680, 56, '#171614', PAPER, 8)); box(-60, -318, 120, 28, 14, PAPER); box(-165, 205, 330, 84, 42, '#2a2927'); if (typing) { for (let i = 0; i < 3; i++) disc(-60 + i * 60, 247 - Math.max(0, Math.sin(t * 7 - i * 0.9)) * 18, 16, MUTED); const n = Math.min(5, Math.floor((t * 3) % 7)); for (let i = 0; i < n; i++) box(-60 - (i % 2) * 50, -200 + i * 70, 200 + (i % 2) * 50, 46, 23, PAPER); } else if (Math.sin(t * 6) > 0) line(-115, 222, -115, 272, ORANGE, 7); x.restore(); };
  const split = (t, a, typing) => { const { line, seg, out, MUTED } = K, p = out(seg(t, a, 0.5)); line(540, 620, 540, 620 + 660 * p, 'rgba(239,238,234,0.5)', 6); door(285, 800, 0.4); eyes(285, 1150, 0.72, 0, -1, t); phone(t, 810, 950, 0.82 * p, typing); };
  return { name: 'staring', fiction: true, product: { line: 9, after: 10, name: 'Dennis', every: 'every Tuesday', msg: ['Tuesday at two is open.', 'Want it back?'], outro: (t) => { door(540, 830, 0.55, Math.sin(t * 8) * 0.12); eyes(540, 1190, 0.8, 0, -1, t); } },
  hero: { '0.1': { y: 430, size: 170, color: '#ff7a45', italic: true }, '1.1': { y: 440, size: 180 }, '3.4': { y: 440, size: 150, color: '#ff7a45', italic: true }, '5.3': { y: 440, size: 150, italic: true }, '10.2': { y: 440, size: 160, color: '#ff7a45', italic: true } },
  sfx: [[0, 0, 'dthud', 0.12], [4, 0, 'dthud', 0.08], [6, 0, 'dmsg', 0.14], [7, 0, 'dmsg', 0.16], [7, 1, 'dding', 0.1]],
  scenes: [
    [0, (t) => { door(540, 830, 0.72); eyes(540, 1250, 0.85, Math.sin(t * 1.5) * 0.12, -1, t); }],
    [1, (t, a) => { const { seg, back } = K; eyes(540, 920, 1.55 * (0.9 + 0.1 * back(seg(t, a, 0.5))), Math.sin(t * 30) * 0.03, -0.3, 0); }],
    [2, (t, a) => K.calendar(540, 920, 5, (i) => (i % 7 === 2 ? (i < 14 ? 'on' : t > a + 0.5 + (Math.floor(i / 7) - 2) * 0.4 ? 'off' : null) : null))],
    [3, (t, a) => split(t, a, false)],
    [4, (t, a) => { const { seg, bubble, at } = K; bubble(620, ['He knows', 'where we are.'], seg(t, a - 0.05, 0.35), -1, 74); eyes(540, 1150, 1.1, -0.5, -0.4, t); }],
    [5, (t, a) => split(t, a, true)],
    [6, (t, a) => { const { seg, bubble, back } = K; bubble(620, ['Tuesday at two', 'is yours,', 'if you want it.'], seg(t, a, 0.4), 1, 72); phone(t, 310, 1190, 0.5 * back(seg(t, a + 0.3, 0.4)), false); }],
    [7, (t, a) => { const { seg, bubble, at, back } = K; bubble(620, ['Tuesday at two is yours,', 'if you want it.'], 1, 1, 46); bubble(890, ['I thought you', 'gave it away.'], seg(t, at(7, 1), 0.4), -1, 74); }],
    [8, (t, a) => { const { seg, back, text, at, MUTED } = K; text('fiction', 540, 600, 34, { color: MUTED, track: 6 }); eyes(540, 940, 1.25 * back(seg(t, a, 0.45)), 0, 0.15, t); }],
  ] };
});
