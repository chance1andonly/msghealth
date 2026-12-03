// MsgHealth · stanleyfire (November 2023: Danielle films her burned car; the ice in her Stanley cup survived; 60M+ views; Stanley president Terence Reilly answers and offers to replace the car) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const card = (s, small, x, y, k, w = 780) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - 110, w, 220, 26, '#fff'); text(s, x, y - 18, fit(s, 100, w - 80, 900), 900, '#000', 'center', -0.01); text(small, x, y + 64, fit(small, 40, w - 80, 800), 800, '#000', 'center', 0.08); }); };
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, at === a + 0.15 && a < 0.5 ? -0.4 : at, 72, -0.04); };
  const floor = (y) => line(60, y, 1020, y, D_D, 8);
  const chair = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-120, -330, 80, 250, 30, D_L); fillRR(-110, -110, 260, 80, 28, D_W); fillRR(-12, -34, 52, 110, 12, D_G); fillRR(-110, 70, 250, 52, 22, D_L); line(150, -70, 200, 10, D_G, 22); ctx.restore(); };
  const bubbleBox = (x, y, w, h, s, k, size = 60) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - h / 2, w, h, 40, '#fff'); poly([[x - 60, y + h / 2 - 4], [x - 110, y + h / 2 + 60], [x + 10, y + h / 2 - 4]], '#fff'); text(s, x, y + 4, fit(s, size, w - 60, 900), 900, '#000', 'center', 0); }); };
  const car = (x, y, s, burnt, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const body = burnt ? D_D : col;
    poly([[-150, -150], [-95, -240], [85, -240], [165, -150]], body); fillRR(-260, -165, 520, 105, 40, body);
    poly([[-120, -156], [-82, -220], [-12, -220], [-12, -156]], '#000'); poly([[12, -156], [12, -220], [74, -220], [128, -156]], '#000');
    [-160, 160].forEach((wx) => { circle(wx, -62, 60, '#000'); ring(wx, -62, 52, burnt ? D_G : col, 16); circle(wx, -62, 14, burnt ? D_G : col); });
    if (burnt) for (let i = 0; i < 26; i++) circle(-240 + hash(i) * 480, -155 + hash(i + 40) * 80, 5 + hash(i + 3) * 13, i % 3 ? '#222' : '#6a6a6a');
    ctx.restore(); };
  // a plain tumbler with a straw, base centre at (x, y)
  const cup = (x, y, s, rot = 0, ice = 0, t = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    line(30, -330, 70, -440, D_L, 18); poly([[-100, -300], [100, -300], [74, 0], [-74, 0]], D_W); fillRR(-112, -338, 224, 44, 16, D_G); ring(125, -200, 55, D_W, 24);
    if (ice > 0) { ctx.globalAlpha *= clamp(ice); fillRR(-78, -270, 156, 180, 20, '#000'); for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(-38 + (i % 2) * 76, -235 + i * 32 + Math.sin(t * 9 + i) * 3); ctx.rotate(Math.sin(t * 9 + i * 2) * 0.3); fillRR(-28, -28, 56, 56, 12, D_L); ctx.restore(); } }
    ctx.restore(); };
  const smoke = (t, x, y) => { for (let i = 0; i < 12; i++) { const p = (t * 0.35 + i / 12) % 1; circle(x - 140 + hash(i) * 280 + Math.sin(t + i) * 20, y - p * 330, 18 + p * 46, `rgba(255,255,255,${0.16 * (1 - p)})`); } };
  const S = [
    { type: 'art', sfx: [[2, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('ONE CAR FIRE');
      smoke(t, 400, 620); floor(1160); car(400, 1155, 1.35, true);
      cup(850, 1155, 1.15, t > ch(L, 3) - 0.1 ? Math.sin(t * 16) * 0.05 : 0, pop(t, ch(L, 3) - 0.1, 0.3), t);
      stamp(t, a, [['THE CAR: GONE'], ['THE CUP: ICE', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[4, 'dknock', 0.2]], draw(t, a, c, L) {
      dHead('NOVEMBER 2023');
      const sh = t > ch(L, 4) - 0.1 ? Math.sin(t * 14) * 0.07 : 0;
      cup(CX, 1140 + (sh ? Math.sin(t * 18) * 6 : 0), 1.65, sh, pop(t, ch(L, 5) - 0.1, 0.3), t);
      stamp(t, a, [['MELTED INSIDE'], ['SHE SHAKES IT', ch(L, 4)], ['STILL ICE', ch(L, 5)]]);
    } },
    { type: 'art', sfx: [[0, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('HER VIDEO');
      fillRR(300, 390, 480, 690, 60, D_D); fillRR(318, 408, 444, 654, 46, '#000'); car(540, 700, 0.7, true); cup(540, 960, 0.62, 0, 1, t); poly([[505, 745], [505, 825], [575, 785]], 'rgba(255,255,255,0.9)');
      const v = Math.round(60 * ease.out(seg(t, a, a + 1.4)));
      card(v + 'M+', 'VIEWS', CX, 1200, 1);
    } },
    { type: 'art', sfx: [[4, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('STANLEY’S PRESIDENT');
      floor(1180); dMan(330, 1175, 520, D_W); dMan(820, 1175, 450, D_G);
      bubbleBox(390, 520, 460, 150, 'FREE AD!', t < ch(L, 3) - 0.1 ? pop(t, ch(L, 2) - 0.2, 0.3) : 0);
      bubbleBox(450, 520, 640, 160, 'I SAW YOUR VIDEO.', pop(t, ch(L, 4) - 0.1, 0.35));
      stamp(t, a, [['FREE PUBLICITY'], ['HE ANSWERS HER', ch(L, 4)]]);
    } },
    { type: 'art', sfx: [[4, 'dcheck', 0.2]], draw(t, a, c, L) {
      dHead('HIS OFFER');
      floor(780); cup(300, 775, 0.9, -0.05); cup(540, 775, 0.9); cup(780, 775, 0.9, 0.05);
      const k = ease.out(seg(t, ch(L, 3) - 0.25, ch(L, 4) + 0.35));
      floor(1190); if (k > 0) car(lerp(1450, CX, k), 1185, 1.35, false);
      stamp(t, a, [['FREE CUPS'], ['AND A NEW CAR', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('ONE REPLY');
      card(t > ch(L, 2) - 0.1 ? 'FAST ANSWER' : t > ch(L, 1) - 0.1 ? 'BAD DAY' : 'CUSTOMER', 'JUST ONE', CX, 520, 1);
      if (t < ch(L, 3) - 0.3) { floor(1180); dMan(CX, 1175, 450, D_W); cup(CX + 230, 1175, 0.6); }
      for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) { const n = r * 9 + i, e = pop(t, ch(L, 3) - 0.3 + hash(n) * 0.9, 0.3); if (e > 0) { const x = 140 + i * 100 + (r % 2) * 20, y = 780 + r * 130; xf(x, y, clamp(e), 0, () => dMan(x, y, 110, [D_W, D_L, D_G][n % 3], { arms: n % 4 ? 'down' : 'up' })); } }
      dStamp('EVERYBODY SAW', CX, 1320, t, ch(L, 4) - 0.1, 72, -0.04);
    } },
    { type: 'art', noWhoosh: true, draw(t, a, c, L) {
      dHead('YOUR SHOP');
      floor(1180); chair(300, 1055, 1.15); dMan(800, 1175, 440, D_G);
      const k = pop(t, ch(L, 3) - 0.1, 0.35); bubbleBox(600, 560, 640, 170, 'Been a minute.', k);
      if (t < ch(L, 3) - 0.1) car(CX, 780, 0.9, false, D_G);
      if (t > ch(L, 1) + 0.3 && t < ch(L, 3) - 0.1) { line(310, 520, 770, 800, D_W, 26); line(770, 520, 310, 800, D_W, 26); }
      stamp(t, a, [['CHEAPER THAN A CAR'], ['JUST REACH OUT', ch(L, 3)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'stanleyfire', who: 'Marcus', scenes: S };
})();
