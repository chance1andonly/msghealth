window.paperReel((K) => { const clock = (t, a) => { const { disc, line, shadow } = K; shadow(() => disc(540, 920, 270, '#efeeea')); for (let i = 0; i < 12; i++) { const n = i / 12 * 6.283; line(540 + Math.sin(n) * 220, 920 - Math.cos(n) * 220, 540 + Math.sin(n) * 245, 920 - Math.cos(n) * 245, '#141311', 6); } const q = K.io(K.seg(t, a, 1.5)); line(540, 920, 540 - Math.sin((1 - q) * 2) * 190, 920 - Math.cos((1 - q) * 2) * 190, '#ff7a45', 12); line(540, 920, 540 - Math.sin((1 - q) * 0.5) * 120, 920 - Math.cos((1 - q) * 0.5) * 120, '#141311', 20); disc(540, 920, 18, '#141311'); };
  return { name: 'oneday', hero: { '0.2': { y: 440, color: '#ff7a45', italic: true }, '1.2': { y: 440, italic: true }, '3.2': { y: 380, size: 130 }, '3.3': { y: 520, size: 130, color: '#ff7a45', italic: true } },
  sfx: [[1, 1, 'dtype', 0.08], [2, 0, 'dding', 0.1], [3, 2, 'dmsg', 0.12], [4, 1, 'dding', 0.1]],
  scenes: [
    [0, (t) => clock(t, 0)],
    [1, (t, a) => { window.objs(K).phone(540, 940, 0.85, t > K.at(1, 1), t); }],
    [2, (t, a) => K.calendar(540, 920, 4, (i) => ([2, 5, 11].includes(i) ? 'on' : i === 16 && t > a + 0.6 ? 'hot' : null))],
    [3, (t, a) => window.objs(K).list(t, a, [['Marcus', '6 weeks since last visit', '34'], ['Dana', '9 weeks since last visit', '38']])],
    [4, (t, a) => { window.objs(K).mark(t, a, 420); window.objs(K).wave(900, t, 19); }],
    [5, (t, a) => { window.objs(K).mark(t, a - 2, 420); K.box(200, 720, 680, 380, 36, 'rgba(239,238,234,0.08)', 'rgba(239,238,234,0.2)', 2); K.serif('$49', 540, 910, 160, { color: '#ff7a45' }); K.text('a month · 50 call minutes', 540, 1020, 40, { color: '#8d8b86' }); }],
  ] }; });
