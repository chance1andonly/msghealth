// Clance · patchnotes · ORIGINAL FICTION (said in the script): a shop "update" deletes a regular.
window.paperReel((K) => {
  const note = [['Removed', ['Dave’s Thursday', 'at four.'], 2], ['Known issue', ['Nobody noticed.'], 3], ['New feature', ['Dave gets his hair cut', 'across town.'], 4], ['Bug report · Dave', ['“Nobody asked', 'where I went.”'], 5], ['Hotfix · one text', ['“Dave, your Thursday', 'is still open.”'], 6], ['Update installed', ['Dave’s back at four.'], 7]];
  const page = (t) => { const { sheet, text, hand, line, seg, out, at, x, INK, ORANGE } = K;
    let cur = 0; note.forEach((n, i) => { if (t >= at(n[2]) - 0.12) cur = i; }); const [head, rows, l] = note[cur], p = out(seg(t, at(l) - 0.12, 0.35));
    for (let k = 3; k > 0; k--) sheet(540 + k * 9, 880 + k * 12, 880, 600, { shade: 0.3 }, () => {});
    sheet(540, 880 + (1 - p) * 70, 880, 600, { rot: (cur % 2 ? 1 : -1) * 0.015 }, () => {
      text(head.toUpperCase(), -370, -200, 36, { weight: 800, color: cur === 5 ? '#c8541f' : '#77746e', align: 'left', track: 5 }); line(-370, -165, 370, -165, 'rgba(20,19,17,0.2)', 2);
      rows.forEach((r, i) => { const q = seg(t, at(l, i + 1), 0.45); x.save(); x.beginPath(); x.rect(-380, -90 + i * 110, 780 * q, 130); x.clip(); text(r, -370, i * 110, 68, { weight: 700, color: INK, align: 'left', max: 750 }); x.restore(); });
      if (cur === 0) { const q = out(seg(t, at(2, 2) + 0.5, 0.4)); line(-370, -22, -370 + 540 * q, -22, ORANGE, 9); }
    }); };
  const chip = (t, a, strike) => { const { box, disc, serif, text, line, seg, back, shadow, x, INK, PAPER, ORANGE } = K, p = back(seg(t, a, 0.45)); if (p <= 0) return;
    x.save(); x.translate(540, 920); x.scale(p, p); shadow(() => box(-300, -100, 600, 200, 100, PAPER)); disc(-200, 0, 70, INK); serif('D', -200, 30, 84); text('Thursdays · 4:00', -100, 15, 44, { color: INK, align: 'left', max: 355 });
    if (strike > 0) line(-285, 0, -285 + 570 * strike, 0, ORANGE, 14); x.restore(); };
  return { name: 'patchnotes', product: { line: 8, after: 9, name: 'Dave', every: 'Thursdays at 4', msg: ['Dave, your Thursday', 'is still open.'], outro: (t, a) => chip(t, a, K.seg(t, a + 0.7, 0.5)) },
  hero: { '0.3': { y: 520, color: '#ff7a45', italic: true }, '9.1': { y: 520, size: 130, color: '#ff7a45', italic: true } },
  sfx: [[0, 3, 'dglitch', 0.08], [2, 0, 'dwhooshsoft', 0.08], [3, 0, 'dwhooshsoft', 0.08], [4, 0, 'dwhooshsoft', 0.08], [5, 0, 'dwhooshsoft', 0.08], [6, 0, 'dmsg', 0.14], [7, 0, 'dding', 0.12]],
  scenes: [
    [0, (t, a) => chip(t, 0, K.io(K.seg(t, K.at(0, 3), 0.5)))],
    [1, (t, a) => { const { sheet, text, serif, box, seg, out, MUTED, INK } = K, p = out(seg(t, a, 0.5)); sheet(540, 900, 700, 620, { s: 0.9 + 0.1 * p }, () => { serif('v4.00', 0, -60, 150, { color: INK }); text('made-up update', 0, 40, 40, { color: '#77746e', track: 3 }); box(-220, 140, 440, 18, 9, 'rgba(20,19,17,0.12)'); box(-220, 140, 440 * seg(t, a, 2.2), 18, 9, '#ff7a45'); }); }],
    [2, (t) => page(t)],
  ] };
});
