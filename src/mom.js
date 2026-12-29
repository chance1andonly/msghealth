// "Mom's Chair" series kit: the orange chair, the episode label and the sign-off appear in every episode.
window.momReel = (n, build) => window.paperReel((K) => {
  const O = () => window.objs(K), chair = (x, y, s) => O().chair(x, y, s, K.ORANGE);
  const hint = (t, words, a, y = 1330, c) => K.text(words, 540, y, 52, { color: c || K.MUTED, weight: 700, a: K.seg(t, a, 0.3) });
  const cfg = build(K, chair, hint, O);
  return { name: `momchair${n}`, series: `CHAIR ${n} OF 5`, ...cfg,
    ending: (t, a) => { const p = K.out(K.seg(t, a, 0.5)); chair(540, 800 + (1 - p) * 40, 1.1); K.serif('Go check', 540, 1240, 120, { a: p }); K.serif('your chair.', 540, 1370, 120, { a: p, color: K.ORANGE }); K.wordmark(1520, 190, K.seg(t, a + 0.3, 0.4) * 0.7); } };
});
