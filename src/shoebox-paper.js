window.paperReel((K) => { const boxful = (t, a, n) => { const { box, shadow, seg, back, rnd, serif } = K, O = window.objs(K);
    shadow(() => box(230, 960, 620, 300, 14, '#8a6a4a')); for (let i = 0; i < n; i++) { const p = back(seg(t, a + i * 0.16, 0.4)); if (p > 0) O.slip(300 + rnd(i) * 480, 930 - rnd(i + 2) * 170, 220, 180, (rnd(i + 5) - 0.5) * 0.9, [['$40?', 'Jay', 'Tues', 'IOU', '?', 'Mo $', 'cash', 'ask'][i % 8]], p, 64); } box(200, 1060, 680, 250, 14, '#a3815c'); };
  return { name: 'shoebox', fiction: true, hero: { '0.2': { y: 440, color: '#ff7a45', italic: true }, '2.1': { y: 440, italic: true }, '3.1': { y: 1350, size: 110, italic: true }, '4.2': { y: 440, italic: true }, '5.1': { y: 440, size: 130, color: '#ff7a45' } },
  sfx: [[1, 0, 'dwhooshsoft', 0.08], [2, 1, 'dthud', 0.1], [3, 0, 'dding', 0.1], [5, 1, 'dding', 0.12]],
  scenes: [
    [0, (t) => boxful(t, -0.5, 5)],
    [1, (t, a) => boxful(t, a - 0.6, 12)],
    [2, (t, a) => K.calendar(540, 920, 5, (i) => (i === 0 ? 'hot' : null), K.seg(t, a, 0.4))],
    [3, (t, a) => { window.objs(K).mark(t, a, 360); K.sheet(540, 900 + (1 - K.out(K.seg(t, a, 0.45))) * 90, 800, 520, {}, () => { K.text('Workers', -330, -150, 80, { align: 'left', color: '#141311', weight: 800 }); K.line(-330, -110, 330, -110, 'rgba(20,19,17,0.2)', 3); for (let i = 0; i < 3; i++) K.box(-330, -60 + i * 90, 660, 60, 12, 'rgba(20,19,17,0.08)'); }); }],
    [4, (t, a) => window.objs(K).list(t, a, [['Jay', 'contractor · pay info saved', '1099'], ['Mo', 'contractor · pay info saved', '1099'], ['Ana', 'employee · pay info saved', 'W-2']])],
    [5, (t, a) => window.objs(K).confirm(t, a - 0.3, K.at(5, 2) + 0.3, 'FILING', ['Jay · 1099-NEC', 'Box amounts checked'])],
  ] }; });
