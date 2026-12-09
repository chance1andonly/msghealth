// MsgHealth · followers · 9,000 followers vs 40 regulars · 4-step loop story, black/white illustrated (src/doc.js)
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  // old man: dMan with a cane and glasses
  const oldMan = (x, y, h, col = D_L, o = {}) => { dMan(x, y, h, col, o); const u = h / 100; ring(x - 5 * u, y - 88 * u, 4.2 * u, '#222', 1.6 * u); ring(x + 5 * u, y - 88 * u, 4.2 * u, '#222', 1.6 * u); if (o.cane !== false) { line(x + 28 * u, y - 42 * u, x + 34 * u, y - 2 * u, D_G, 4 * u); line(x + 28 * u, y - 42 * u, x + 21 * u, y - 45 * u, D_G, 4 * u); } };
  // waitress: dMan with a ponytail and apron
  const waitress = (x, y, h, col = D_W, o = {}) => { circle(x - h * 0.13, y - h * 0.9, h * 0.07, '#888'); dMan(x, y, h, col, o); fillRR(x - h * 0.1, y - h * 0.55, h * 0.2, h * 0.24, h * 0.025, '#555'); };
  const oldWoman = (x, y, h, col = D_L) => { circle(x, y - h * 1.0, h * 0.065, col); dMan(x, y, h, col); const u = h / 100; ring(x - 5 * u, y - 88 * u, 4.2 * u, '#222', 1.6 * u); ring(x + 5 * u, y - 88 * u, 4.2 * u, '#222', 1.6 * u); poly([[x - 13 * u, y - 50 * u], [x + 13 * u, y - 50 * u], [x + 23 * u, y - 24 * u], [x - 23 * u, y - 24 * u]], col); };
  const paper = (x, y, s, rot, title, o = {}) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-210, -280, 420, 560, 16, o.dim ? '#9a9a9a' : D_W); text(title, 0, -205, 52, 900, '#000', 'center', 0.04); line(-160, -155, 160, -155, '#000', 6); for (let i = 0; i < 5; i++) line(-160, -95 + i * 52, i % 2 ? 90 : 160, -95 + i * 52, '#999', 14); line(-140, 215, 140, 215, '#000', 5); ctx.restore(); };
  const plate = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(0, 0, 130, 38, D_W); ellipse(0, -6, 80, 20, '#bbb'); ellipse(-14, -18, 42, 22, '#666'); ellipse(36, -14, 28, 16, D_G); ctx.restore(); };
  const table = (x, y, w = 300) => { fillRR(x - w / 2, y - 250, w, 34, 14, D_W); line(x, y - 216, x, y - 8, D_G, 26); fillRR(x - 80, y - 18, 160, 18, 8, D_G); };
  const waves = (t, x, y, a0, a1, n = 3) => { for (let i = 0; i < n; i++) { const p = (t * 1.2 + i / n) % 1; ctx.beginPath(); ctx.arc(x, y, 30 + p * 150, a0, a1); ctx.strokeStyle = `rgba(255,255,255,${1 - p})`; ctx.lineWidth = 11; ctx.stroke(); } };
  const clock = (x, y, r, hr) => { circle(x, y, r, D_W); ring(x, y, r, D_G, 16); for (let i = 0; i < 12; i++) { const g = i * Math.PI / 6; line(x + Math.cos(g) * r * 0.78, y + Math.sin(g) * r * 0.78, x + Math.cos(g) * r * 0.9, y + Math.sin(g) * r * 0.9, '#000', 7); } const a = hr / 12 * Math.PI * 2 - Math.PI / 2, m = (hr % 1) * Math.PI * 2 - Math.PI / 2; line(x, y, x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, '#000', 18); line(x, y, x + Math.cos(m) * r * 0.72, y + Math.sin(m) * r * 0.72, '#000', 10); circle(x, y, 16, '#000'); };
  const chair = (x, y, s = 1, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-110, -330, 70, 220, 28, col); fillRR(-115, -160, 250, 64, 28, col); line(10, -100, 10, -20, D_G, 34); fillRR(-90, -30, 200, 30, 14, D_G); line(110, -150, 180, -60, D_G, 22); fillRR(40, -215, 110, 26, 13, D_L); fillRR(-130, -400, 90, 52, 24, col); ctx.restore(); };
  
  const S = [

    { type: 'art', step: 1, sfx: [[1, 'dthud', 0.16]], draw(t, a, c, L) {
      dHead('SATURDAY'); ground(); dNum('9,000', 500, 250, '#fff'); text('FOLLOWERS', CX, 660, 40, 900, '#aaa', 'center', 0.14);
      for (let i = 0; i < 10; i++) { const p = ((t * 0.5 + hash(i)) % 1); text('♥', 120 + hash(i + 5) * 840, 900 - p * 300, 54, 900, `rgba(255,255,255,${0.7 * (1 - p)})`, 'center', 0); }
      chair(CX + 40, 1218, 1.0); dStamp('EMPTY CHAIR', CX, 1320, t, ch(L, 2) - 0.1, 76, -0.04);
    } },
    { type: 'art', step: 1, sfx: [[1, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('NINE THOUSAND STRANGERS'); ground(); dNum('0', 620, 420, '#fff'); text('BOOKED', CX, 800, 60, 900, '#aaa', 'center', 0.14);
      for (let i = 0; i < 9; i++) dMan(110 + i * 107, 1218, 220 + (i % 3) * 30, i % 2 ? D_L : D_G, { arms: 'down' });
      dStamp('LIKED THE FADE', CX, 1320, t, ch(L, 1) - 0.1, 76, -0.04);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dmsg', 0.12]], draw(t, a, c, L) {
      dHead('DOWN THE STREET'); ground(); dNum('40', 520, 300, '#fff'); text('REGULARS', CX, 620, 48, 900, '#aaa', 'center', 0.14);
      for (let i = 0; i < 20; i++) { const k = pop(t, a + 0.3 + i * 0.05, 0.25); if (k > 0) dMan(80 + (i % 10) * 98, 1218 - Math.floor(i / 10) * 140, 150, i % 2 ? D_W : D_L, { arms: 'down' }); }
    } },
    { type: 'art', step: 3, sfx: [[1, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('EVERY FOUR WEEKS'); ground(); chair(CX - 120, 1218, 0.9, D_W); fillRR(560, 560, 330, 330, 26, D_W); text('13', 725, 740, 170, 900, '#000', 'center', 0); text('CUTS A YEAR', 725, 830, 32, 900, '#444', 'center', 0.06);
      dStamp('EACH', CX, 1320, t, ch(L, 2) - 0.1, 80, -0.04);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('THE MATH'); text('40 × 13', CX, 560, 150, 900, '#fff', 'center', 0); dStamp('=', CX, 760, t, ch(L, 1) - 0.1, 90, 0);
      dNum(String(Math.round(520 * ease.out(seg(t, ch(L, 1) - 0.1, ch(L, 1) + 0.9)))), 1020, 300, '#fff'); text('CHAIRS FILLED', CX, 1190, 44, 900, '#aaa', 'center', 0.14);
    } },
    { type: 'art', step: 4, sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('FULL DISCLOSURE'); dStamp('I MADE UP BOTH BARBERS', CX, 520, t, a + 0.1, 56, -0.04); dStamp('NOT THE MATH', CX, 760, t, ch(L, 1) - 0.1, 96, 0.03, true);
      dStamp('9,000 LIKES', CX, 1020, t, ch(L, 2) - 0.1, 78, -0.04); dStamp('ONE EMPTY CHAIR', CX, 1200, t, ch(L, 3) - 0.1, 78, 0.03);
    } },
    { type: 'art', msg: ['Your regular is due.', 'Want your usual spot?'], sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHealth(t, a, c, L); } },

  ];
  window.REEL = { name: 'followers', who: 'Marcus', scenes: S.map((s, i) => ({ ...s, step: s.step })) };
})();
