window.paperReel((K) => ({ name: 'ninerings', fiction: true, hero: { '0.1': { y: 440, color: '#ff7a45', italic: true }, '2.1': { y: 420, size: 120 }, '2.2': { y: 560, size: 120 }, '3.1': { y: 440, color: '#ff7a45', italic: true }, '4.3': { y: 1420, size: 110, italic: true } },
  sfx: [[0, 0, 'dtype', 0.08], [2, 0, 'dthud', 0.1], [4, 1, 'dding', 0.1], [5, 2, 'dding', 0.12]],
  scenes: [
    [0, (t) => { window.objs(K).phone(540, 940, 0.85, true, t); K.serif(String(1 + Math.floor(K.seg(t, 0.1, 2.0) * 8.99)), 870, 720, 130, { color: '#ff7a45' }); }],
    [1, (t, a) => { window.objs(K).chair(360, 960, 0.9); window.objs(K).phone(800, 880, 0.55, true, t); }],
    [2, (t, a) => { window.objs(K).phone(540, 960, 0.8, false, t); }],
    [3, (t, a) => { const { line, disc, box, seg, io, ORANGE, PAPER } = K, q = io(seg(t, a, 1.6)); [[250, PAPER], [830, ORANGE]].forEach(([px, c]) => { box(px - 110, 850, 220, 200, 18, c); line(px - 140, 850, px, 740, c, 22); line(px, 740, px + 140, 850, c, 22); }); line(380, 960, 700, 960, 'rgba(239,238,234,0.3)', 4, [14, 12]); disc(K.lerp(380, 700, q), 960, 30, PAPER); }],
    [4, (t, a) => { const O = window.objs(K); O.mark(t, a, 340); O.phone(540, 900, 0.75, t < K.at(4, 2), t); if (t >= K.at(4, 2)) O.wave(1200, t, 15); }],
    [5, (t, a) => K.calendar(540, 920, 4, (i) => ([3, 9, 17].includes(i) ? 'on' : i === 12 && t > K.at(5, 1) ? 'hot' : null))],
  ] }));
