// MsgHealth · booth4 · diner booth four · 4-step loop story, black/white illustrated (src/doc.js)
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

    { type: 'art', step: 1, sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('ONE DINER'); ground(); fillRR(190, 380, 700, 200, 20, D_W); dNum('9', 485, 140, '#000'); text('DAYS LEFT', CX, 558, 34, 900, '#444', 'center', 0.12);
      table(540, 1218, 520); plate(540, 940, 1.2); dMan(160, 1218, 420, D_G, { arms: 'down' });
      dStamp('BEST CUSTOMER GONE', CX, 1320, t, ch(L, 1) - 0.1, 62, -0.04);
    } },
    { type: 'art', step: 1, sfx: [[1, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('EVERY TUESDAY'); ground(); table(610, 1218, 420); plate(610, 955, 1.25); oldMan(250, 1218, 450, D_L, { cane: false });
      fillRR(340, 380, 400, 190, 26, D_W); dNum('11', 485, 130, '#000'); text('YEARS', 540, 548, 30, 900, '#444', 'center', 0.12);
      dStamp('BOOTH FOUR', CX, 1320, t, ch(L, 1) - 0.1, 90, -0.04);
    } },
    { type: 'art', step: 2, sfx: [[2, 'dknock', 0.18]], draw(t, a, c, L) {
      dHead('THEN: NOTHING'); ground(); table(540, 1218, 520); plate(540, 940, 1.2);
      for (let i = 0; i < 3; i++) { const k = pop(t, a + 0.2 + i * 0.55, 0.3); if (k > 0) xf(220 + i * 320, 560, clamp(k), 0, () => { fillRR(110 + i * 320, 440, 220, 230, 22, D_W); text('TUE', 220 + i * 320, 520, 56, 900, '#000', 'center', 0.1); line(150 + i * 320, 580, 290 + i * 320, 650, '#000', 14); line(290 + i * 320, 580, 150 + i * 320, 650, '#000', 14); }); }
      dStamp('BOOTH FOUR: EMPTY', CX, 1320, t, ch(L, 2) - 0.05, 70, -0.04);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dmsg', 0.12]], draw(t, a, c, L) {
      dHead('THE OWNER'); ground(); oldMan(CX, 1218, 520, D_W, { cane: false }); dBig('NEW?', 560, t, a + 0.2, 220);
      dStamp('NOBODY NOTICED', CX, 1320, t, ch(L, 1) - 0.1, 80, -0.04, true);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('DAY SEVEN'); ground(); waitress(300, 1218, 480, D_W, { arms: 'down' }); oldMan(780, 1218, 480, D_G, { cane: false });
      dBig('?', 560, t, ch(L, 1) - 0.1, 320); dStamp('WHERE\'S BOOTH FOUR?', CX, 1320, t, ch(L, 1) - 0.1, 64, -0.04);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dthud', 0.16]], draw(t, a, c, L) {
      dHead('THE ASSUMPTION'); ground();
      ['MOVED?', 'DIED?', 'MAD?'].forEach((s, i) => dStamp(s, CX + (i - 1) * 40, 520 + i * 200, t, a + 0.2 + i * 0.7, 90, (i - 1) * 0.05, i === 1));
      oldMan(CX, 1218, 380, D_G, { cane: false });
    } },
    { type: 'art', step: 3, sfx: [[1, 'dglitch', 0.2], [2, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('THE HEAD FAKE'); ground(); oldMan(CX, 1218, 560, D_W);
      const k = ease.out(seg(t, ch(L, 1), ch(L, 1) + 0.6)); withFade(k, () => { ring(CX + 90, 900, 50, D_W, 10); line(CX + 40, 940, CX + 140, 860, D_W, 10); });
      dStamp('BROKEN HIP', CX, 470, t, ch(L, 1) - 0.05, 88, -0.04, true); dStamp('WAITING 3 WEEKS', CX, 1320, t, ch(L, 2) - 0.05, 76, -0.04);
    } },
    { type: 'art', step: 4, sfx: [[1, 'dmsg', 0.2], [3, 'dcheck', 0.2]], draw(t, a, c, L) {
      dHead('THEY CALLED THAT NIGHT'); ground(); table(540, 1218, 560); plate(540, 940, 1.3);
      for (let i = 0; i < 8; i++) { const k = pop(t, ch(L, 2) + i * 0.1, 0.3); if (k > 0) dMan(110 + i * 123, 1218 - 4, 300, i % 2 ? D_L : D_W, { arms: 'down' }); }
      dStamp('HIS WHOLE CHURCH', CX, 1320, t, ch(L, 2) - 0.05, 80, -0.04);
    } },
    { type: 'art', step: 4, sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('FULL DISCLOSURE'); dStamp('I MADE UP THE DINER', CX, 560, t, a + 0.1, 70, -0.04); dStamp('NOT THE PART WHERE', CX, 820, t, ch(L, 1) - 0.1, 60, 0.03, true); dStamp('NOBODY CALLED', CX, 1060, t, ch(L, 1) + 0.2, 96, -0.04);
    } },
    { type: 'art', msg: ['Been thinking of you. Booth four is open.'], sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'booth4', who: 'Marcus', scenes: S.map((s, i) => ({ ...s, step: s.step })) };
})();
