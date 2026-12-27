window.paperReel((K) => { const hands = (t, a) => { const { x, seg, back, disc, box, rnd } = K, p = back(seg(t, a, 0.5));
    [[300, -0.25], [780, 0.25]].forEach(([px, r], j) => { x.save(); x.translate(px, 940); x.rotate(r + Math.sin(t * 2 + j) * 0.03); x.scale((j ? -1 : 1) * p, p); box(-110, -40, 220, 260, 90, '#efeeea'); for (let i = 0; i < 4; i++) box(-108 + i * 56, -200 + Math.abs(i - 1.5) * 30, 48, 220, 24, '#efeeea'); box(70, 20, 150, 56, 28, '#efeeea'); for (let i = 0; i < 14; i++) disc(-80 + rnd(i + j * 20) * 160, -150 + rnd(i + 7) * 280, 10 + rnd(i + 3) * 24, i % 3 ? '#ff7a45' : '#b8462a'); x.restore(); }); };
  return { name: 'colorhands', hero: { '0.1': { y: 460, color: '#ff7a45', italic: true }, '1.2': { y: 440 }, '3.1': { y: 460, italic: true }, '5.1': { y: 1400, color: '#ff7a45', italic: true } },
  sfx: [[2, 0, 'dthud', 0.08], [3, 1, 'dding', 0.1], [4, 3, 'dwhooshsoft', 0.1], [5, 0, 'dding', 0.12]],
  scenes: [
    [0, (t) => hands(t, 0)],
    [1, (t, a) => K.calendar(540, 920, 4, (i) => (i === 8 ? 'on' : i === 19 && t > K.at(1, 2) ? 'hot' : null), K.seg(t, a, 0.4))],
    [2, (t, a) => window.objs(K).phone(540, 940, 0.95, false, t)],
    [3, (t, a) => window.objs(K).wave(900, t)],
    [4, (t, a) => { const O = window.objs(K); O.mark(t, K.at(4, 0), 360); O.confirm(t, K.at(4, 2), K.at(5, 0) + 0.3, 'PREVIEW', ['Move Chloe', 'Friday · 3:00 pm']); }],
  ] }; });
