// MsgHealth · Netflix 2011 (Wikipedia Netflix article: July 2011 plan split, Qwikster Sept, ~800,000 of 12 million cancelled, kept DVD under Netflix name Oct 2011).
(() => {
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, a < 0.5 && cur === list[0] ? -0.4 : at, 68, -0.04); };
  const people = (t, n, gone, y = 1000) => { for (let i = 0; i < n; i++) { const x = 90 + (i % 8) * 128, yy = y + Math.floor(i / 8) * 150, off = gone > 0 && hash(i + 2) < gone ? 1 : 0; ctx.save(); ctx.globalAlpha *= off ? 0.12 : 1; dMan(x, yy, 130, D_W); ctx.restore(); } };
  const disc = (x, y, r, col = D_W) => { circle(x, y, r, col); circle(x, y, r * 0.22, '#000'); };
  const S = [
    { type: 'art', sfx: [[0, 'dglitch', 0.2]], draw(t, a, c, L) { dHead('2011'); const k = ease.out(seg(t, a, ch(L, 1))); people(t, 24, k, 700); dNum(Math.round(800000 * k).toLocaleString('en-US'), 560, 190); stamp(t, a, [['QUIT NETFLIX'], ['NOBODY CALLED', ch(L, 2)]]); } },
    { type: 'art', sfx: [[1, 'dknock', 0.12]], draw(t, a, c, L) { dHead('JULY 2011'); const k = ease.out(seg(t, a + 0.1, ch(L, 1) + 0.3)); fillRR(CX - 400 + 200 * k, 600, 330, 400, 18, D_W); fillRR(CX + 70 - 200 * k, 600, 330, 400, 18, D_L); text('ONE PLAN', CX, 1060, 50, 800, D_L, 'center', 0.1); stamp(t, a, [['PLAN SPLIT'], ['PRICE HIKE', ch(L, 2)]]); } },
    { type: 'art', sfx: [[1, 'dding', 0.12]], draw(t, a, c, L) { dHead('SEPTEMBER 2011'); circle(CX, 760, 230, D_W); const k = pop(t, a + 0.3, 0.4); if (k > 0) xf(CX, 760, clamp(k), 0, () => text('QWIKSTER', CX, 760, 74, 900, '#000', 'center', 0.04)); stamp(t, a, [['A NEW COMPANY'], ['QWIKSTER', ch(L, 1)]]); } },
    { type: 'art', sfx: [[2, 'dthud', 0.1]], draw(t, a, c, L) { dHead('THE REACTION'); const k = ease.out(seg(t, ch(L, 1), ch(L, 2) + 0.6)); people(t, 24, k, 640); fillRR(150, 1120, 780, 40, 20, 'rgba(255,255,255,0.15)'); fillRR(150, 1120, 780 * (1 - 0.066 * k), 40, 20, D_W); stamp(t, a, [['A BETRAYAL'], ['800,000 OF 12 MILLION', ch(L, 2)]], 0); } },
    { type: 'art', sfx: [[1, 'dknock', 0.12]], draw(t, a, c, L) { dHead('OCTOBER 2011'); disc(CX, 760, 230); const k = seg(t, ch(L, 1), ch(L, 1) + 0.4); withFade(k, () => { line(CX - 230, 530, CX + 230, 990, '#000', 22); line(CX + 230, 530, CX - 230, 990, '#000', 22); }); stamp(t, a, [['QWIKSTER'], ['DROPPED', ch(L, 1)]]); } },
    { type: 'art', sfx: [[2, 'dding', 0.12]], draw(t, a, c, L) { dHead('THE EXITS'); people(t, 24, ease.out(seg(t, a, a + 1.2)), 700); withFade(dIn(t, ch(L, 2)), () => text('?', CX, 560, 240, 900, D_W, 'center', 0)); stamp(t, a, [['QUIET EXITS'], ['DID ANYONE SEE?', ch(L, 2)]]); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 93], ['Andre', 86], ['Marcus', 41], ['Nia', 28]], msg: ['Miss you in the chair.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'netflixexit', who: 'Marcus', scenes: S };
})();
