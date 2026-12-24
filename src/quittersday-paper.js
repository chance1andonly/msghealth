// Clance · quittersday · true (Strava "Quitter's Day" = second Tuesday of January; 2027: Jan 12; advice: join a club / train with friends).
window.paperReel((K) => {
  // January 2027 starts on a Friday (column 5)
  const jan = (t, mark) => K.calendar(540, 930, 6, (i) => { const d = i - 4; return d < 1 || d > 31 ? null : mark(d); }, 1, (i) => (i - 4 >= 1 && i - 4 <= 31 ? i - 4 : 0));
  const dots = (t, a, miss1, miss2) => { const { disc, seg, back, line, x, at, PAPER, ORANGE } = K; line(100, 900, 980, 900, 'rgba(239,238,234,0.3)');
    for (let i = 0; i < 6; i++) { const px = 150 + i * 156, off = (i === 4 && t > miss1) || (i === 5 && t > miss2); if (off) { x.save(); x.setLineDash([12, 10]); disc(px, 900, 40, null, ORANGE, 6); x.restore(); } else disc(px, 900, 36 * back(seg(t, a + i * 0.1, 0.3)), PAPER); } };
  const club = (t, a) => { const { disc, seg, io, at, lerp, PAPER, ORANGE } = K, q = io(seg(t, at(4, 2), 0.9)); for (let i = 0; i < 6; i++) { const an = i / 6 * Math.PI * 2 - Math.PI / 2; disc(540 + Math.cos(an) * 230, 900 + Math.sin(an) * 230, 66, PAPER); } disc(lerp(130, 540, q), lerp(1250, 900, q), 66, ORANGE); };
  return { name: 'quittersday', product: { line: 7, after: 8, name: 'Marcus', every: 'usually every 3 weeks', msg: ['Missed you this week.', 'Thursday at 4?'], outro: (t, a) => jan(t, (d) => (d === 12 ? 'hot' : null)) },
  hero: { '1.3': { y: 440, size: 120, color: '#ff7a45', italic: true }, '2.4': { y: 560, italic: true }, '3.1': { y: 460, color: '#ff7a45', italic: true }, '4.1': { y: 460, size: 130, italic: true }, '5.4': { y: 560, color: '#ff7a45', italic: true }, '6.4': { y: 1130, color: '#ff7a45', italic: true }, '8.2': { y: 420, color: '#ff7a45', italic: true } },
  sfx: [[0, 2, 'dding', 0.12], [2, 1, 'dthud', 0.08], [2, 2, 'dthud', 0.08], [3, 1, 'dthud', 0.14], [6, 4, 'dthud', 0.08]],
  scenes: [
    [0, (t) => { const { seg, at, serif, MUTED, text } = K; jan(t, (d) => (d === 12 && t > at(0, 2) ? 'hot' : null)); if (t > at(0, 2)) { serif('Tuesday,', 540, 340, 100, { a: seg(t, at(0, 2), 0.3) }); serif('January 12th.', 540, 450, 100, { italic: true, color: '#ff7a45', a: seg(t, at(0, 3), 0.3) }); } }],
    [1, (t, a) => jan(t, (d) => (d === 5 && t > a + 0.5 ? 'on' : d === 12 && t > K.at(1, 3) ? 'hot' : null))],
    [2, (t, a) => dots(t, a, K.at(2, 1), K.at(2, 2))],
    [3, (t, a) => jan(t, (d) => (d === 12 ? 'hot' : d < 12 && (d - 1) % 3 === 0 ? 'on' : null))],
    [4, (t, a) => club(t, a)],
    [5, (t, a) => dots(t, a - 2, a, a)],
    [6, (t, a) => K.rhythm(t, a, K.at(6, 2), 860)],
  ] };
});
