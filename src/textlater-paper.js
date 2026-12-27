window.paperReel((K) => { const mirror = (t, extra) => { const { x, box, shadow } = K; shadow(() => box(240, 580, 600, 700, 300, '#3a3936')); box(268, 608, 544, 644, 272, '#1d1d1c'); x.save(); x.globalAlpha *= 0.12; K.line(360, 780, 520, 660, '#efeeea', 26); K.line(370, 880, 440, 826, '#efeeea', 14); x.restore(); window.objs(K).slip(540, 920, 340, 300, -0.07 + (extra || 0), ['text Jess', 'later'], 1, 90); };
  return { name: 'textlater', fiction: true, product: { line: 5, name: 'Jess', every: 'usually every 5 weeks', msg: ['Jess, your chair', 'misses you. Friday?'] }, hero: { '0.0': { y: 440, color: '#ff7a45', italic: true }, '3.0': { y: 380, size: 120, italic: true }, '3.1': { y: 520, size: 120, italic: true, color: '#ff7a45' } },
  sfx: [[1, 1, 'dtype', 0.07], [2, 3, 'dthud', 0.1], [3, 0, 'dwhooshsoft', 0.1]],
  scenes: [
    [0, (t) => mirror(t, Math.sin(t * 2) * 0.01)],
    [1, (t, a) => { const n = Math.floor(K.clamp((t - a) / 3) * 30); K.calendar(540, 920, 6, (i) => (i < n ? (i === n - 1 ? 'hot' : 'on') : null)); }],
    [2, (t, a) => { if (t < K.at(2, 2) - 0.1) mirror(t); else window.objs(K).chair(540, 940, 1.1); }],
    [3, (t, a) => window.objs(K).chair(540, 990, 0.9)],
    [4, (t, a) => mirror(t, Math.sin(t * 9) * 0.03)],
  ] }; });
