window.momReel(3, (K, chair, hint, O) => { const draft = (t, rows) => { chair(540, 700, 0.55); K.bubble(1000, rows, 1, 1, 52); };
  const build = (t) => { const rows = ['Hey Dana,']; if (t > K.at(3, 0)) rows.push('how are the bangs?'); if (t > K.at(4, 0)) rows.push('Friday at 4 is open.'); return rows; };
  return { hero: { '0.2': { y: 440, color: '#ff7a45', italic: true }, '1.4': { y: 440, italic: true }, '2.2': { y: 440 }, '5.0': { y: 440, color: '#ff7a45', italic: true }, '6.2': { y: 440, color: '#ff7a45', italic: true } },
  sfx: [[2, 2, 'dmsg', 0.1], [3, 2, 'dmsg', 0.1], [4, 2, 'dmsg', 0.1]],
  scenes: [
    [0, (t) => { chair(540, 700, 0.6); O().slip(540, 1100, 660, 340, -0.05, ['20% OFF', 'this week only!'], 1, 96); }],
    [1, (t, a) => { O().slip(540, 1000, 660, 340, -0.05, ['20% OFF', 'this week only!'], 1, 96); const q = K.out(K.seg(t, K.at(1, 3), 0.4)); if (q > 0) { K.line(220, 1180, 220 + 640 * q, 820, K.ORANGE, 22); } }],
    [2, (t, a) => draft(t, build(t))],
    [3, (t, a) => { draft(t, build(t)); hint(t, 'an example', a, 1260); }],
    [4, (t, a) => draft(t, build(t))],
    [5, (t, a) => { draft(t, build(t)); }],
    [6, (t, a) => { chair(540, 700, 0.55); K.bubble(1000, build(t), 1, 1, 52); hint(t, 'Delivered', a + 0.4, 1330); }],
  ] }; });
