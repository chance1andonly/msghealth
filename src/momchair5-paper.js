window.momReel(5, (K, chair, hint, O) => ({ hero: { '0.3': { y: 440, color: '#ff7a45', italic: true }, '1.1': { y: 440 }, '2.3': { y: 440, size: 110, italic: true }, '3.3': { y: 440, color: '#ff7a45', italic: true }, '4.5': { y: 440, color: '#ff7a45', italic: true } },
  sfx: [[2, 3, 'dthud', 0.08], [4, 0, 'dding', 0.1]],
  scenes: [
    [0, (t) => chair(540, 940, 1.25 + 0.04 * K.seg(t, 0, 4))],
    [1, (t, a) => { chair(540, 870, 0.9); for (let i = 0; i < 7; i++) K.disc(204 + i * 112, 1240, 40 * K.back(K.seg(t, a + i * 0.09, 0.3)), K.PAPER); }],
    [2, (t, a) => { for (let i = 0; i < 4; i++) { const p = K.back(K.seg(t, a + i * 0.35, 0.4)); if (p > 0) O().slip(540 + (i % 2 ? 50 : -50), 700 + i * 170, 620, 210, (i % 2 ? 1 : -1) * 0.05, ['monthly bill'], p, 90); } }],
    [3, (t, a) => { O().slip(540, 920, 700, 520, -0.03, ['idea:', 'catch them', 'before they go'], K.back(K.seg(t, a, 0.4)), 100); }],
    [4, (t, a) => { O().mark(t, a, 620); O().list(t, a + 0.6, [['Dana', 'usually every 5 weeks · 11 weeks', '34'], ['Lee', 'usually every 8 weeks · 9 weeks', '71']], 1100); }],
    [5, (t, a) => { O().mark(t, a - 1, 640); K.serif('KEEP', 540, 1100, 200, { color: K.ORANGE, a: K.seg(t, K.at(5, 1), 0.3) }); hint(t, 'comment it', K.at(5, 1), 1230); }],
  ] }));
