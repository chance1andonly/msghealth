window.paperReel((K) => { const cal = (t, a) => K.calendar(540, 920, 6, (i) => { const w = Math.floor(i / 7); if (i % 7 !== 4 || w % 2) return null; return w < 2 ? 'on' : w === 2 ? (t > a + 0.4 ? 'off' : 'on') : t > a + 1.3 ? 'off' : null; });
  return { name: 'emptychair', fiction: true, product: { line: 6, name: 'Ray', every: 'every 2 weeks', msg: ['Still holding', 'your four o’clock.'] }, hero: { '0.2': { y: 440, color: '#ff7a45', italic: true }, '1.0': { y: 440, italic: true }, '3.3': { y: 440, italic: true }, '5.0': { y: 440, color: '#ff7a45', italic: true } },
  sfx: [[2, 0, 'dthud', 0.08], [2, 1, 'dthud', 0.08], [4, 0, 'dmsg', 0.16], [5, 0, 'dding', 0.12]],
  scenes: [
    [0, (t) => window.objs(K).chair(540, 940, 1.15 + 0.03 * K.seg(t, 0, 2))],
    [1, (t, a) => { window.objs(K).chair(540, 940, 1.0); K.serif('4:00', 540, 1360, 110, { color: '#ff7a45', a: K.seg(t, K.at(1, 1), 0.3) }); }],
    [2, (t, a) => cal(t, a)],
    [3, (t, a) => window.objs(K).chair(540, 940, 1.0)],
    [4, (t, a) => K.bubble(820, ['Still holding', 'your four o’clock.'], K.seg(t, a, 0.4), 1, 64)],
    [5, (t, a) => { window.objs(K).chair(540, 940, 1.1, '#ff7a45'); K.disc(540, 700, 84 * K.back(K.seg(t, a, 0.5)), '#efeeea'); }],
  ] }; });
