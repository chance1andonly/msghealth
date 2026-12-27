window.paperReel((K) => { const bill = (t, a) => { const { sheet, serif, text, line, seg, back } = K; sheet(540, 920, 620, 700, { rot: -0.04, s: 0.9 + 0.1 * back(seg(t, a, 0.5)) }, () => { serif('APRIL', 0, -220, 110, { color: '#141311' }); line(-240, -170, 240, -170, '#141311', 4); for (let i = 0; i < 4; i++) line(-240, -100 + i * 70, i % 2 ? 100 : 240, -100 + i * 70, 'rgba(20,19,17,0.16)', 16); text('TAX DUE', 0, 240, 70, { color: '#c8401f', weight: 800, track: 6 }); }); };
  const coins = (t, a, split) => { const { disc, seg, out, io, rnd, serif, PAPER, ORANGE } = K, q = split ? io(seg(t, split, 0.7)) : 0; for (let i = 0; i < 35; i++) { const p = out(seg(t, a + i * 0.025, 0.3)), hot = i >= 26, x = 250 + (i % 7) * 96, y = 720 + Math.floor(i / 7) * 96; if (p > 0) disc(x, y - (1 - p) * 200 + (hot ? q * 90 : 0), 38 * p, hot && q > 0.05 ? ORANGE : PAPER); } };
  return { name: 'aprilbill', fiction: true, hero: { '0.2': { y: 420, color: '#ff7a45', italic: true }, '2.0': { y: 440, italic: true }, '3.3': { y: 1360, size: 110, color: '#ff7a45', italic: true } },
  sfx: [[0, 2, 'dthud', 0.14], [2, 0, 'dwhooshsoft', 0.1], [3, 0, 'dding', 0.1]],
  scenes: [
    [0, (t) => bill(t, 0)],
    [1, (t, a) => coins(t, a)],
    [2, (t, a) => coins(t, a - 3, a + 0.2)],
    [3, (t, a) => { window.objs(K).mark(t, a, 340); coins(t, a - 3, a - 1); K.text('set aside', 540, 1290, 44, { color: '#ff7a45', a: K.seg(t, K.at(3, 1), 0.3) }); }],
    [4, (t, a) => window.objs(K).list(t, a, [['Supplies', 'receipt scanned', '✓'], ['Rent', 'logged', '✓'], ['Mileage', 'logged', '✓']])],
    [5, (t, a) => window.objs(K).slip(540, 920, 620, 480, -0.03, ['estimate', '≈'], 1, 130)],
  ] }; });
