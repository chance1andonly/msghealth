// MsgHealth · marketbasket · the 2014 Market Basket customer boycott. Sources: CSMonitor 2014-08-28 and Consumerist 2014-08-28 (boycott, bare shelves,
// deal for Arthur T. Demoulas to buy the company), NPR 2014-07-30 (barren produce, ousted chief); receipts on windows: Boston Globe 2014-12-21,
// Labor Notes 2014-09-22, Nashua Telegraph 2014-12-31. Drawings are our own generic storefront and shelves; no real logo or photo is reproduced.
(() => {
  const INK = '#000';
  const card = (y, h) => fillRR(110, y, 860, h, 30, '#fff');
  const msg = (rows, y, size = 54) => rows.forEach((r, i) => text(r, CX, y + i * size * 1.35, size, 800, INK, 'center', 0));
  const storefront = () => { fillRR(130, 520, 820, 620, 18, D_K); strokeRR(130, 520, 820, 620, 18, D_W, 8); fillRR(130, 520, 820, 120, 18, D_W); text('GROCERY', CX, 584, 66, 900, INK, 'center', 0.18); [190, 440, 690].forEach((x) => strokeRR(x, 700, 200, 380, 8, D_G, 6)); };
  const receipt = (x, y, rot, t, at) => { const k = ease.back(seg(t, at, at + 0.25)); if (t < at) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1.3 - 0.3 * k, 1.3 - 0.3 * k); fillRR(-52, -100, 104, 200, 4, '#fff'); [-70, -42, -14, 14, 42].forEach((r, i) => fillRR(-36, r, i % 2 ? 52 : 72, 9, 4, D_D)); fillRR(-36, 68, 72, 16, 4, INK); fillRR(-30, -114, 60, 26, 3, D_G); ctx.restore(); };
  const shelves = (t, a) => { [560, 780, 1000].forEach((y, r) => { fillRR(130, y, 820, 26, 6, D_W); for (let i = 0; i < 9; i++) { const out = a + 0.15 + ((i * 5 + r * 3) % 9) * 0.14; if (t < out) fillRR(160 + i * 88, y - 120, 60, 116, 10, i % 2 ? D_G : D_L); } }); };
  const S = [
    { type: 'art', sfx: [[3, 'dimpact', 0.2]], draw(t, a, c, L) { dHead('A TRUE STORY'); storefront(); [[290, 850, -0.08], [540, 800, 0.06], [790, 890, -0.04], [300, 990, 0.07], [780, 760, 0.09]].forEach((p, i) => receipt(p[0], p[1], p[2], t, a + 0.05 + i * 0.12)); dStamp('BOSS BACK', CX, 1230, t, ch(L, 3), 90, -0.05, true); } },
    { type: 'art', sfx: [[4, 'dthud', 0.2]], draw(t, a, c, L) { dHead('NEW ENGLAND, 2014'); dMan(CX, 960, 420); card(1010, 130); text('ARTIE T.  ·  CHIEF', CX, 1078, 56, 900, INK, 'center', 0.04); dStamp('FIRED', CX, 720, t, ch(L, 3), 120, -0.12, true); } },
    { type: 'art', sfx: [[2, 'dimpact2', 0.2]], draw(t, a, c, L) { dHead('THE SHELVES'); shelves(t, a); dStamp('BARE', CX, 1190, t, ch(L, 2), 110, 0.04, false); } },
    { type: 'art', sfx: [[3, 'dthud', 0.18]], draw(t, a, c, L) { dHead('THE WINDOWS'); storefront(); [[230, 800], [350, 960], [480, 780], [600, 940], [730, 790], [850, 970], [240, 1010], [610, 780], [760, 1000], [470, 990]].forEach((p, i) => receipt(p[0], p[1], ((i * 37) % 11 - 5) * 0.025, t, ch(L, 3) - 0.6 + i * 0.14)); dStamp('NOT SHOPPING HERE', CX, 1240, t, ch(L, 3), 58, -0.03, false); } },
    { type: 'art', sfx: [[2, 'dimpact', 0.2]], draw(t, a, c, L) { dHead('AUGUST 2014'); dMan(CX, 960, 420, D_W, { arms: 'up', run: t * 3 }); dStamp('DEAL', CX, 1080, t, ch(L, 2), 130, -0.05, false); card(1190, 120); if (t > ch(L, 2)) text('to buy the company', CX, 1253, 52, 800, INK, 'center', 0); } },
    { type: 'art', sfx: [[2, 'dthud', 0.18]], draw(t, a, c, L) { dHead('NOW YOUR SHOP'); dMan(300, 980, 340); dMan(CX, 980, 380); dMan(780, 980, 340); dStamp('YOUR REGULARS', CX, 1150, t, a + 0.2, 70, -0.04, false); } },
    { type: 'art', sfx: [[4, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('HOW MOST LEAVE'); card(540, 560); msg(['Last booking', 'eight weeks ago', 'No complaint', 'No goodbye'], 650, 66); dStamp('GONE QUIET', CX, 1210, t, ch(L, 4), 80, 0.04, true); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 94], ['Andre', 82], ['Mike', 41], ['Chris', 27]], msg: ['Been a while, Mike.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'marketbasket', who: 'Mike', scenes: S };
})();
