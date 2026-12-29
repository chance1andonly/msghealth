window.momReel(4, (K, chair, hint, O) => { const msg = (t) => { K.bubble(820, ['Hey Dana,', 'Friday at 4 is open.'], 1, 1, 52); hint(t, 'Delivered', K.at(0, 0) + 0.4, 1090); };
  return { hero: { '0.1': { y: 440, color: '#ff7a45', italic: true }, '1.2': { y: 440 }, '3.2': { y: 440, color: '#ff7a45', italic: true }, '4.3': { y: 440, italic: true }, '5.2': { y: 440, color: '#ff7a45', italic: true }, '6.3': { y: 440, color: '#ff7a45', italic: true } },
  sfx: [[1, 0, 'dthud', 0.08], [6, 3, 'dding', 0.1]],
  scenes: [
    [0, (t) => msg(t)],
    [1, (t, a) => { msg(t); const q = K.out(K.seg(t, a, 0.35)); K.line(300, 1260, 300 + 480 * q, 1260 + 0, K.ORANGE, 18); hint(t, 'one is enough', a, 1340, K.PAPER); }],
    [2, (t, a) => { ['new job', 'tight month', 'busy month'].forEach((w, i) => { const p = K.back(K.seg(t, K.at(2, 3 + i), 0.35)); if (p > 0) O().slip(540, 700 + i * 260, 600, 200, (i - 1) * 0.04, [w], p, 100); }); }],
    [3, (t, a) => K.calendar(540, 920, 5, (i) => (i === 3 ? 'on' : i === 31 && t > a + 0.6 ? 'hot' : null), K.seg(t, a, 0.4))],
    [4, (t, a) => K.bubble(880, ['Saw this and', 'thought of you.'], K.seg(t, a, 0.4), 1, 56)],
    [5, (t, a) => { K.box(330, 620, 420, 720, 10, 'rgba(255,200,150,0.14)', K.PAPER, 8); chair(540, 1010, 0.6); }],
    [6, (t, a) => chair(540, 940, 1.2)],
  ] }; });
