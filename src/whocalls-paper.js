window.paperReel((K) => ({ name: 'whocalls', hero: { '0.0': { y: 440, italic: true }, '3.2': { y: 420, color: '#ff7a45', italic: true }, '4.2': { y: 440, italic: true }, '5.2': { y: 440, color: '#ff7a45', italic: true } },
  sfx: [[2, 2, 'dtype', 0.08], [3, 0, 'dwhooshsoft', 0.1], [4, 2, 'dmsg', 0.14], [5, 2, 'dding', 0.12]],
  scenes: [
    [0, (t) => { window.objs(K).phone(540, 920, 0.95 + 0.05 * K.back(K.seg(t, 0, 0.5)), false, t); }],
    [1, (t, a) => { const { disc, seg, back, serif, rnd } = K; for (let i = 0; i < 12; i++) disc(200 + (i % 4) * 225 + Math.sin(t * 1.4 + i) * 14, 660 + Math.floor(i / 4) * 210, 56 * back(seg(t, a + i * 0.05, 0.3)), null, 'rgba(239,238,234,0.5)', 4); serif('?', 540, 970, 300, { color: '#ff7a45', a: seg(t, a + 0.6, 0.4) }); }],
    [2, (t, a) => { const O = window.objs(K); O.mark(t, K.at(2, 1), 380); const s = 'Who should I call today?'; K.bubble(760, [s.slice(0, Math.floor(K.seg(t, K.at(2, 2), 1.0) * s.length)) || ' '], K.seg(t, K.at(2, 2), 0.2), 1, 52); O.wave(1120, t, 21); }],
    [3, (t, a) => window.objs(K).list(t, a, [['Marcus', 'every 3 weeks · 6 weeks ago', '34'], ['Dana', 'every 5 weeks · 9 weeks ago', '38'], ['Lee', 'every 4 weeks · 7 weeks ago', '46']])],
    [4, (t, a) => K.bubble(820, ['Hey Marcus, your usual', 'chair is open Thursday.'], K.seg(t, K.at(4, 1), 0.4), 1, 50)],
    [5, (t, a) => window.objs(K).confirm(t, a - 0.4, K.at(5, 2) + 0.25, 'PREVIEW', ['Text Marcus', '“Chair’s open Thursday.”'])],
  ] }));
