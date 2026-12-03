// MsgHealth · harleyclub (1983: Harley starts its owners group hoping for about 25,000; the one rule is owning a Harley; about a million members by 2013, Rider magazine) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  // a plain side-view motorcycle, ground at y, centre x, scale s; spin turns the spokes
  const bike = (x, y, s, spin = 0, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    [-150, 150].forEach((wx) => { ring(wx, -75, 66, col, 20); circle(wx, -75, 12, col); for (let i = 0; i < 4; i++) { const a = spin + i * Math.PI / 4; line(wx - Math.cos(a) * 54, -75 - Math.sin(a) * 54, wx + Math.cos(a) * 54, -75 + Math.sin(a) * 54, D_G, 5); } });
    line(-150, -75, -70, -150, col, 18); line(-70, -150, 70, -150, col, 18); line(150, -75, 90, -205, col, 18); line(90, -205, 55, -240, col, 14); line(55, -240, 15, -232, col, 14);
    poly([[-35, -165], [5, -210], [80, -195], [65, -150]], col); fillRR(-125, -172, 100, 28, 14, D_L); fillRR(-55, -135, 105, 70, 20, D_G); line(-20, -62, -190, -45, D_L, 16); ctx.restore(); };
  const card = (s, small, x, y, k, w = 760) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - 110, w, 220, 26, '#fff'); text(s, x, y - 18, fit(s, 100, w - 80, 900), 900, '#000', 'center', -0.01); text(small, x, y + 64, fit(small, 40, w - 80, 800), 800, '#000', 'center', 0.08); }); };
  const crowd = (t, a, share) => { for (let r = 0; r < 6; r++) for (let i = 0; i < 9; i++) { const n = r * 9 + i; if (hash(n + 11) > share) continue; const e = pop(t, a + hash(n) * 0.5, 0.3); if (e > 0) { const x = 140 + i * 100 + (r % 2) * 20, y = 520 + r * 118; xf(x, y, clamp(e), 0, () => dMan(x, y, 100, [D_W, D_L, D_G][n % 3])); } } };
  const chair = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-120, -330, 80, 250, 30, D_L); fillRR(-110, -110, 260, 80, 28, D_W); fillRR(-12, -34, 52, 110, 12, D_G); fillRR(-110, 70, 250, 52, 22, D_L); line(150, -70, 200, 10, D_G, 22); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('1983');
      line(60, 840, 1020, 840, D_D, 8); bike(CX, 835, 1.75, t * 5);
      const g = ch(L, 1) - 0.15; card(t > g ? '25,000' : 'HARLEY', t > g ? 'HOPED FOR, ABOUT' : 'STARTS A CLUB', CX, 1060, 1);
      dStamp(t > ch(L, 2) - 0.1 ? 'WOULD THEY JOIN?' : 'A NEW CLUB', CX, 1320, t, t > ch(L, 2) - 0.1 ? ch(L, 2) - 0.1 : -0.4, 80, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('TO GET IN');
      const e = pop(t, a + 0.1, 0.35); if (e > 0) xf(CX, 620, clamp(e), 0, () => { fillRR(150, 420, 780, 400, 30, '#fff'); text('MEMBERSHIP RULE', CX, 500, 46, 900, '#000', 'center', 0.1); fillRR(220, 545, 640, 6, 3, '#000'); text('1.', 250, 690, 90, 900, '#000', 'center', 0); text('OWN A HARLEY', 590, 690, fit('OWN A HARLEY', 80, 560, 900), 900, '#000', 'center', 0); });
      line(60, 1180, 1020, 1180, D_D, 8); bike(CX, 1175, 1.25);
      dStamp(t > ch(L, 2) - 0.1 ? 'THAT’S IT' : 'ONE RULE', CX, 1320, t, t > ch(L, 2) - 0.1 ? ch(L, 2) - 0.1 : a + 0.15, 80, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('AFTER THE SALE');
      const k = ease.inOut(seg(t, ch(L, 2) - 0.1, ch(L, 4) + 0.6));
      line(60, 760, 1020, 760, D_D, 8); bike(lerp(230, 820, ease.inOut(seg(t, a, a + 1.6))), 755, 1.1, t * 8);
      dMan(lerp(180, 360, k), 1180, 320, D_L); dMan(CX, 1180, 340, D_W); dMan(lerp(900, 720, k), 1180, 320, D_G);
      line(60, 1185, 1020, 1185, D_D, 8);
      dStamp(t > ch(L, 3) - 0.1 ? 'COME BACK' : t > ch(L, 1) - 0.1 ? 'JUST THE START' : 'SOLD', CX, 1320, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : t > ch(L, 1) - 0.1 ? ch(L, 1) - 0.1 : a + 0.15, 76, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('2013');
      crowd(t, a + 0.1, lerp(0.15, 1, ease.out(seg(t, a, ch(L, 2) + 0.4))));
      card('ABOUT 1M', 'MEMBERS · RIDER MAGAZINE', CX, 1260, pop(t, ch(L, 2) - 0.15, 0.35));
    } },
    { type: 'art', noWhoosh: true, draw(t, a, c, L) {
      dHead('YOUR SHOP');
      line(60, 1180, 1020, 1180, D_D, 8);
      chair(300, 1055, 1.15);
      const away = ease.inOut(seg(t, ch(L, 1) - 0.1, ch(L, 3) + 0.3));
      dMan(lerp(560, 900, away), 1175, 450, D_W, { run: away > 0 && away < 1 ? t * 6 : 0 });
      const e = pop(t, ch(L, 2) - 0.1, 0.35); if (e > 0) xf(CX, 560, clamp(e), 0, () => { fillRR(230, 480, 620, 160, 40, D_D); text('• • •', CX, 562, 110, 900, D_W, 'center', 0); });
      dStamp(t > ch(L, 3) - 0.1 ? 'BEFORE HIS NEXT CUT?' : 'HE LEAVES THE CHAIR', CX, 1320, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : a + 0.15, 68, -0.04);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'harleyclub', who: 'Marcus', scenes: S };
})();
