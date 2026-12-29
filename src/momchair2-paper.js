window.momReel(2, (K, chair, hint, O) => { const table = (t, a, hot) => K.sheet(540, 930 + (1 - K.out(K.seg(t, a, 0.45))) * 80, 900, 620, {}, () => { const xs = [-400, -120, 190], heads = ['Name', 'Last visit', 'Usual gap'], rows = [['Dana', '6 wks ago', '5 wks'], ['Marcus', '6 wks ago', '2 wks'], ['Lee', '7 wks ago', '8 wks']];
    if (hot > 0) K.box(170, -270, 250, 540, 20, `rgba(255,122,69,${0.35 * hot})`);
    heads.forEach((h, i) => K.text(h, xs[i], -200, 40, { align: 'left', color: K.INK, weight: 800, a: K.seg(t, K.at(1, i + 1), 0.25) })); K.line(-400, -165, 400, -165, K.INK, 4);
    rows.forEach((r, j) => r.forEach((v, i) => K.text(v, xs[i], -80 + j * 110, 42, { align: 'left', color: K.INK, a: K.seg(t, K.at(1, i + 1) + 0.1 + j * 0.08, 0.25) })));
    if (t > K.at(5, 1)) K.box(-420, -20, 840, 90, 20, null, K.ORANGE, 8); K.text('example names', 0, 270, 30, { color: '#77746e' }); });
  return { hero: { '0.3': { y: 440, color: '#ff7a45', italic: true }, '4.1': { y: 440, color: '#ff7a45', italic: true }, '5.1': { y: 440, size: 130 }, '6.2': { y: 440, color: '#ff7a45', italic: true } },
  sfx: [[1, 1, 'dtype', 0.07], [1, 2, 'dtype', 0.07], [1, 3, 'dtype', 0.07], [4, 1, 'dding', 0.1]],
  scenes: [
    [0, (t) => { K.calendar(540, 880, 4, (i) => (i === 24 && t > K.at(0, 3) ? 'off' : 'on'), 1); chair(880, 1330, 0.36); }],
    [1, (t, a) => table(t, a, 0)],
    [4, (t, a) => table(t, a - 2, K.seg(t, a, 0.4))],
    [6, (t, a) => { chair(540, 940, 1.0); K.bubble(1240, ['…'], K.seg(t, a + 0.5, 0.3), 1, 70); }],
  ] }; });
