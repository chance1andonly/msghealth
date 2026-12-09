// MsgHealth · shrimpcook · Shrimp Basket regular · 4-step loop story, black/white illustrated (src/doc.js)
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
      dHead('PENSACOLA, FLORIDA'); ground(); dNum('2', 560, 380, '#fff'); text('MISSED DAYS', CX, 740, 38, 900, '#aaa', 'center', 0.12);
      table(700, 1218, 420); plate(700, 955, 1.2); dMan(180 + 520 * seg(t, a, a + 3.2), 1218, 360, D_W, { run: t * 14 });
      dStamp('A COOK DRIVES OVER', CX, 1320, t, ch(L, 2) - 0.1, 62, -0.04);
    } },
    { type: 'art', step: 1, sfx: [[1, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('CHARLIE, 78'); ground(); table(620, 1218, 420); plate(620, 955, 1.25); oldMan(250, 1218, 450, D_L, { cane: false });
      fillRR(360, 380, 440, 190, 26, D_W); dNum('10', 485, 130, '#000'); text('YEARS, TWICE A DAY', 580, 548, 28, 900, '#444', 'center', 0.08);
      dStamp('SAME RESTAURANT', CX, 1320, t, ch(L, 2) - 0.1, 70, -0.04);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dknock', 0.16]], draw(t, a, c, L) {
      dHead('THEN: NOTHING'); ground(); table(540, 1218, 520); plate(540, 940, 1.2);
      for (let i = 0; i < 2; i++) { const k = pop(t, a + 0.2 + i * 0.55, 0.3); if (k > 0) xf(330 + i * 420, 560, clamp(k), 0, () => { fillRR(220 + i * 420, 440, 220, 230, 22, D_W); text('DAY ' + (i + 1), 330 + i * 420, 520, 52, 900, '#000', 'center', 0.06); line(260 + i * 420, 580, 400 + i * 420, 650, '#000', 14); line(400 + i * 420, 580, 260 + i * 420, 650, '#000', 14); }); }
      dStamp('NO CALL. NO COMPLAINT.', CX, 1320, t, ch(L, 1) - 0.05, 56, -0.04);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dmsg', 0.12]], draw(t, a, c, L) {
      dHead('THEY PHONED'); ground(); fillRR(380, 380, 320, 560, 40, D_W); fillRR(400, 410, 280, 500, 24, '#000'); text('SICK', 540, 640, 90, 900, '#fff', 'center', 0.04);
      ellipse(540, 1160, 150, 40, D_W); ellipse(540, 1150, 110, 24, '#777'); dStamp('GUMBO AT HIS DOOR', CX, 1320, t, ch(L, 2) - 0.1, 66, -0.04);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dknock', 0.18]], draw(t, a, c, L) {
      dHead('STILL, SOMETHING WAS WRONG'); ground();
      const cx = 140 + 640 * seg(t, a, a + 3.4); fillRR(cx, 980, 300, 110, 30, D_W); fillRR(cx + 70, 900, 170, 100, 24, D_L); circle(cx + 70, 1100, 34, D_G); circle(cx + 230, 1100, 34, D_G);
      dStamp('DONELL STALLWORTH', CX, 560, t, ch(L, 2) - 0.05, 64, -0.04); dStamp('COOK', CX, 760, t, ch(L, 3) - 0.1, 110, 0.03, true);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dknock', 0.2], [2, 'dglitch', 0.15]], draw(t, a, c, L) {
      dHead('NOBODY ANSWERED'); ground(); fillRR(330, 420, 420, 800, 18, D_W); circle(690, 840, 18, '#000'); fillRR(370, 460, 340, 720, 10, D_L);
      for (let i = 0; i < 3; i++) { const p = (t * 1.6 + i / 3) % 1; ring(540, 800, 40 + p * 160, `rgba(255,255,255,${0.7 * (1 - p)})`, 8); }
      dBig('HELP.', 640, t, ch(L, 2) - 0.05, 220, '#000');
    } },
    { type: 'art', step: 3, sfx: [[1, 'dglitch', 0.2], [2, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('THE HEAD FAKE'); ground(); dMan(CX, 1210, 520, D_W, { rot: -1.45 });
      dStamp('TWO BROKEN RIBS', CX, 470, t, ch(L, 1) - 0.05, 76, -0.04, true); dStamp('BADLY DEHYDRATED', CX, 1320, t, ch(L, 2) - 0.05, 64, -0.04);
    } },
    { type: 'art', step: 4, sfx: [[1, 'dcheck', 0.2]], draw(t, a, c, L) {
      dHead('HE LIVED'); ground(); fillRR(120, 560, 360, 660, 14, D_G); fillRR(560, 560, 400, 660, 14, D_W);
      text('SHRIMP', 300, 640, 54, 900, '#000', 'center', 0.05); text('HOME', 760, 640, 80, 900, '#000', 'center', 0.05);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) fillRR(610 + i * 110, 720 + j * 150, 80, 100, 8, '#000');
      dStamp('NEXT TO THE RESTAURANT', CX, 1320, t, ch(L, 2) - 0.05, 56, -0.04);
    } },
    { type: 'art', step: 4, sfx: [[2, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('REAL STORY, CBS NEWS'); dStamp('TWO MISSED DAYS', CX, 560, t, a + 0.1, 84, -0.04); dStamp('SOMEONE', CX, 840, t, ch(L, 1) - 0.1, 110, 0.03, true); dStamp('NOTICED', CX, 1100, t, ch(L, 2) - 0.1, 130, -0.04);
    } },
    { type: 'art', msg: ['Missed you this week.', 'Everything okay?'], sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHealth(t, a, c, L); } },

  ];
  window.REEL = { name: 'shrimpcook', who: 'Marcus', scenes: S.map((s, i) => ({ ...s, step: s.step })) };
})();
