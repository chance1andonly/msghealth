// MsgHealth · beerkit · shared drawings for rudebeer / rudebeerlong (E-len-02). Carlsberg UK, April 2019: promoted tweets insulting its own beer
// ("tastes like stale breadsticks"), then "Probably not the best beer in the world. So we've changed it." Old line: "Probably the best lager in the world"
// (about 40 years). Staff read "piss beer" tweets on camera; VP marketing Liam Newton: "we became one of the cheapest, not the best"; rebrewed, new stemmed glass.
// Sources: The Drum 2019-04-15/17/23, Express & Star 2019-04-17, Morning Advertiser 2019-04-18, Independent (via Yahoo) 2019-04-17. Illustrations only, no logos.
window.BEER = (() => {
  const glass = (x, y, s, level = 0.82, stem = false) => { // beer glass, base at y
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (stem) { line(0, 0, 0, -110, '#fff', 14); line(-70, 0, 70, 0, '#fff', 14); ctx.translate(0, -105); }
    const top = -360, q = [[-78, 0], [78, 0], [118, top], [-118, top]], yl = -360 * level, w = 78 + 40 * level;
    poly([[-70, -8], [70, -8], [w - 10, yl], [-w + 10, yl]], 'rgba(255,255,255,0.45)');
    for (let i = 0; i < 5; i++) circle(-80 + i * 40, yl - 8, 30, '#fff');
    ctx.beginPath(); q.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.closePath(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.stroke(); ctx.restore();
  };
  const tweet = (y, lines, t, at, rot = -0.03, tag = 'PROMOTED BY THE BREWER') => { // a post card
    const k = ease.back(seg(t, at, at + 0.35)); if (t < at) return;
    ctx.save(); ctx.translate(CX + (1 - k) * 500, y); ctx.rotate(rot);
    const h = 150 + lines.length * 86;
    fillRR(-430, -h / 2, 860, h, 30, '#fff'); circle(-360, -h / 2 + 62, 34, '#000'); text('a drinker', -310, -h / 2 + 64, 34, 700, '#000', 'left');
    lines.forEach((s, i) => text(s, 0, -h / 2 + 148 + i * 86, Math.min(68, 68 * 780 / tw(s, 68, 900)), 900, '#000', 'center'));
    if (tag) text(tag, 410, h / 2 - 26, 24, 800, '#666', 'right', 0.1);
    ctx.restore();
  };
  const words = (rows, y, size, t, at, gap = 1.2) => rows.forEach((r, i) => withFade(Math.max(0.001, dIn(t, at + i * 0.18, 0.25)), () => text(r, CX, y + i * size * gap, Math.min(size, size * 900 / tw(r, size, 900)), 900, '#fff', 'center', 0.02)));
  const hook = { type: 'art', sfx: [[1, 'dmsg', 0.2], [2, 'dglitch', 0.18]], draw(t, a, c, L) { // on screen from frame 0
    dHead('A REAL AD CAMPAIGN'); const sh = t < 1 ? Math.sin(t * 34) * 9 * (1 - t) : 0;
    glass(CX + sh, 1340, 1.25, 0.82); tweet(620, ['"TASTES LIKE', 'STALE BREADSTICKS"'], t, -0.4, -0.04);
    dStamp('PAID FOR BY THE BEER', CX, 870, t, ch(L, 1), 52, 0.04, true); } };
  const pitch = [
    { type: 'art', sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) { dHead("A BARBER'S CLIENT"); dMan(CX + 320 * ease.out(seg(t, a, VO_AT[L + 1])), 1150, 460, '#fff', { arms: 'down', run: t * 7 }); words(['NO TWEET.', 'NO COMPLAINT.'], 520, 100, t, a + 0.1); dStamp('STOPS BOOKING', CX, 1300, t, ch(L, 3), 72, -0.04, true); } },
  ];
  const product = (msg) => ({ type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 94], ['Andre', 82], ['Marcus', 43], ['Chris', 27]], msg, draw(t, a, c, L) { dHealth(t, a, c, L); } });
  return { glass, tweet, words, hook, pitch, product };
})();
