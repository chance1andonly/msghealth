window.momReel(1, (K, chair, hint, O) => ({ hero: { '0.2': { y: 440, size: 110, color: '#ff7a45', italic: true }, '1.1': { y: 440 }, '2.3': { y: 440, italic: true }, '3.2': { y: 440, color: '#ff7a45', italic: true }, '5.1': { y: 440 }, '6.2': { y: 440, color: '#ff7a45', italic: true } },
  sfx: [[2, 3, 'dthud', 0.08], [5, 1, 'dwhooshsoft', 0.08]],
  scenes: [
    [0, (t) => chair(540, 940, 1.25 + 0.04 * K.seg(t, 0, 3))],
    [1, (t, a) => { chair(540, 870, 0.9); for (let i = 0; i < 7; i++) { const p = K.back(K.seg(t, K.at(1, 1) + i * 0.09, 0.3)); K.disc(204 + i * 112, 1240, 40 * p, K.PAPER); } }],
    [2, (t, a) => K.calendar(540, 920, 6, (i) => (i % 7 === 3 ? (i < 14 ? 'on' : t > a + 0.3 + i * 0.03 ? 'off' : 'on') : null), K.seg(t, a, 0.4))],
    [3, (t, a) => { chair(350, 940, 0.85); K.line(700, 700, 700, 1180, 'rgba(239,238,234,0.3)', 6); K.line(700, 700, 900, 760, K.PAPER, 10); K.line(900, 760, 900, 1230, K.PAPER, 10); K.line(700, 1180, 900, 1230, K.PAPER, 10); }],
    [4, (t, a) => O().slip(540, 920, 620, 420, -0.03, ['their name', '________'], K.back(K.seg(t, a, 0.4)), 100)],
    [5, (t, a) => { O().slip(540, 920, 620, 420, -0.03, ['last visit:', '?'], 1, 110); }],
    [6, (t, a) => { chair(540, 940, 1.0); K.serif('2', 830, 700, 160, { color: K.ORANGE, a: K.seg(t, K.at(6, 2), 0.3) }); }],
  ] }));
