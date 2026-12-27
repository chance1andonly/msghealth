window.paperReel((K) => ({ name: 'plantcutting', fiction: true, product: { line: 6, name: 'Priya', every: 'usually every 6 weeks', msg: ['Eleven leaves.', 'Your turn.'] }, hero: { '0.2': { y: 420, color: '#ff7a45', italic: true }, '1.2': { y: 420, italic: true }, '2.1': { y: 440, italic: true }, '5.0': { y: 420, color: '#ff7a45', italic: true } },
  sfx: [[1, 0, 'dtype', 0.07], [1, 1, 'dtype', 0.07], [1, 2, 'dding', 0.1], [4, 0, 'dmsg', 0.16]],
  scenes: [
    [0, (t) => window.objs(K).plant(540, 1060, 1)],
    [1, (t, a) => window.objs(K).plant(540, 1060, t < K.at(1, 1) ? 1 : t < K.at(1, 2) ? 4 : 11)],
    [2, (t, a) => K.calendar(540, 920, 6, (i) => (i % 7 === 3 ? (i < 7 ? 'on' : 'off') : null))],
    [3, (t, a) => { window.objs(K).plant(540, 1060, 11); K.serif('11', 870, 640, 130, { color: '#ff7a45', a: K.seg(t, a + 0.4, 0.3) }); }],
    [4, (t, a) => K.bubble(820, ['Eleven leaves.', 'Your turn.'], K.seg(t, a, 0.4), 1, 72)],
    [5, (t, a) => window.objs(K).chair(540, 940, 1.1)],
  ] }));
