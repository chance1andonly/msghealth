window.paperReel((K) => { const door = (t) => { const { box, disc } = K, O = window.objs(K); box(250, 580, 420, 700, 10, null, 'rgba(239,238,234,0.35)', 6); disc(620, 940, 16, '#efeeea'); O.umbrella(790, 1030, 0.75); };
  return { name: 'umbrella', fiction: true, product: { line: 6, name: 'Nina', every: 'usually every 4 weeks', msg: ['Your umbrella', 'misses you.'] }, hero: { '0.2': { y: 440, color: '#ff7a45', italic: true }, '1.0': { y: 440, italic: true }, '5.1': { y: 440, color: '#ff7a45', italic: true } },
  sfx: [[3, 1, 'dwhooshsoft', 0.1], [4, 0, 'dmsg', 0.16], [5, 1, 'dding', 0.12]],
  scenes: [
    [0, (t) => door(t)],
    [1, (t, a) => window.objs(K).umbrella(540, 960, 1.4)],
    [2, (t, a) => K.calendar(540, 920, 6, (i) => (i % 7 === 2 ? (i < 7 ? 'on' : 'off') : null), K.seg(t, a, 0.4))],
    [3, (t, a) => K.sheet(540, 920, 640, 760, { rot: 0.04, s: 0.9 + 0.1 * K.back(K.seg(t, a, 0.5)) }, () => { K.box(-280, -340, 560, 560, 8, '#26241f'); window.objs(K).umbrella(0, -40, 0.8); })],
    [4, (t, a) => K.bubble(820, ['Your umbrella', 'misses you.'], K.seg(t, a, 0.4), 1, 70)],
    [5, (t, a) => K.calendar(540, 920, 4, (i) => (i === 17 && t > a + 0.3 ? 'hot' : null))],
  ] }; });
