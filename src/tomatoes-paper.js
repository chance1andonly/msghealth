// Clance · tomatoes · ORIGINAL FICTION (said in the script): a client who drives past nine salons.
window.paperReel((K) => {
  const tomato = (cx, cy, s) => { const { x, disc, shadow, star } = K; if (s <= 0) return; x.save(); x.translate(cx, cy); x.scale(s, s); shadow(() => { x.fillStyle = '#e8552f'; x.beginPath(); x.ellipse(0, 0, 118, 104, 0, 0, 7); x.fill(); }); disc(-45, -35, 22, 'rgba(255,255,255,0.22)'); star(0, -96, 52, '#5d7a45'); x.restore(); };
  const house = (px, py, s, hot) => { const { x, box, ORANGE, PAPER } = K; x.save(); x.translate(px, py); x.scale(s, s); x.beginPath(); x.moveTo(-48, -10); x.lineTo(0, -52); x.lineTo(48, -10); x.lineTo(48, 46); x.lineTo(-48, 46); x.closePath(); x.lineWidth = 5; x.strokeStyle = hot ? ORANGE : 'rgba(239,238,234,0.65)'; x.stroke(); if (hot) { x.fillStyle = ORANGE; x.fill(); } x.restore(); };
  const PTS = [[180, 1240], [420, 1180], [700, 1230], [900, 1100], [650, 990], [360, 1040], [190, 870], [430, 800], [730, 840], [880, 640]];
  const route = (t, a, d) => { const { x, seg, io, back, disc, lerp, PAPER } = K, p = io(seg(t, a, d)) * 9; x.save(); x.strokeStyle = PAPER; x.lineWidth = 5; x.setLineDash([16, 14]); x.beginPath(); x.moveTo(...PTS[0]);
    for (let i = 1; i <= Math.ceil(p); i++) { const q = Math.min(1, p - i + 1); x.lineTo(lerp(PTS[i - 1][0], PTS[i][0], q), lerp(PTS[i - 1][1], PTS[i][1], q)); } x.stroke(); x.restore();
    PTS.forEach((pt, i) => house(pt[0] + 0, pt[1] - 70, back(seg(t, a - 0.4 + i * 0.05, 0.3)), i === 9 && p > 8.6)); const i = Math.min(8, Math.floor(p)), q = p - i; disc(lerp(PTS[i][0], PTS[i + 1][0], q), lerp(PTS[i][1], PTS[i + 1][1], q), 20, K.ORANGE); };
  const weeks = (t, gone) => K.calendar(540, 900, 6, (i) => { const wk = Math.floor(i / 7), d = i % 7; if (d !== 4) return null; if (wk < gone.start) return 'on'; return wk - gone.start < gone.n ? 'off' : null; });
  return { name: 'tomatoes', product: { line: 8, after: 9, name: 'Dana', every: 'usually every 5 weeks', msg: ['Your chair’s open Friday.', 'And how are they ripening?'], outro: (t, a) => route(t, a, 1.6) },
  hero: { '0.1': { y: 440, size: 150, color: '#ff7a45', italic: true }, '1.3': { y: 520, italic: true }, '4.0': { y: 430 }, '6.2': { y: 430, size: 130, color: '#ff7a45', italic: true }, '9.1': { y: 440, color: '#ff7a45', italic: true } },
  sfx: [[0, 1, 'dwhooshsoft', 0.1], [2, 2, 'dmsg', 0.12], [4, 0, 'dthud', 0.1], [5, 2, 'dmsg', 0.16], [6, 2, 'dding', 0.12]],
  scenes: [
    [0, (t, a) => route(t, 0.1, 2.6)],
    [1, (t, a) => { const { sheet, seg, back, x } = K; [[320, '#8a5a3c', -0.05], [760, '#8c5d40', 0.05]].forEach(([px, c, r], i) => sheet(px, 900, 360, 480, { rot: r, s: back(seg(t, a + i * 0.15, 0.4)) }, () => { x.fillStyle = c; x.beginPath(); x.roundRect(-135, -190, 270, 380, 135); x.fill(); })); }],
    [2, (t, a) => { const { seg, back, bubble, at } = K; tomato(540, 1150, 1.3 * back(seg(t, a, 0.5))); bubble(720, ['How are the tomatoes', 'doing?'], seg(t, at(2, 2), 0.4), 1, 52); }],
    [3, (t) => weeks(t, { start: 3, n: 1 })],
    [4, (t, a) => weeks(t, { start: 0, n: Math.floor(K.clamp((t - a) / 1.4) * 6 + 0.01) })],
    [5, (t, a) => { const { seg, back, bubble, at } = K; bubble(720, ['How are those', 'tomatoes?'], seg(t, at(5, 2), 0.4), 1, 58); tomato(280, 1120, 0.9 * back(seg(t, a, 0.5))); }],
    [6, (t, a) => { const { bubble, seg, at, calendar } = K; calendar(540, 850, 3, (i) => (i === 11 && t > at(6, 2) ? 'hot' : null)); bubble(1140, ['Red. See you at 4.'], seg(t, a + 0.2, 0.4), -1, 46); }],
    [7, (t, a) => { const { disc, seg, back, text, x, MUTED, PAPER, ORANGE } = K; text('fiction', 540, 560, 34, { color: MUTED, track: 6 }); for (let i = 0; i < 20; i++) { const px = 240 + (i % 5) * 150, py = 720 + Math.floor(i / 5) * 150, me = i === 12; disc(px, py, 44 * back(seg(t, a + i * 0.04, 0.3)), me && t > K.at(7, 1) ? null : PAPER, me && t > K.at(7, 1) ? ORANGE : null, 7); } }],
  ] };
});
