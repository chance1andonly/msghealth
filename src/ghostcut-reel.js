// MsgHealth · ghostcut · ghost barber · 4-step loop story, black/white illustrated (src/doc.js)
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
      dHead('14 DAYS TO THE WEDDING'); ground();
      fillRR(190, 380, 700, 200, 20, D_W); dNum('14', 485, 140, '#000'); text('DAYS', CX, 558, 34, 900, '#444', 'center', 0.12);
      dMan(280, 1218, 520, D_W, { arms: 'down' }); oldMan(830, 1218, 440, D_G, { cane: false });
      dStamp('HE THINKS I\'M DEAD', CX, 1320, t, ch(L, 2) - 0.1, 70, -0.04);
    } },
    { type: 'art', step: 1, sfx: [[2, 'dknock', 0.16]], draw(t, a, c, L) {
      dHead('SINCE MY LAST CUT');
      for (let i = 0; i < 6; i++) { const k = pop(t, a + 0.15 + i * 0.16, 0.3), x = 130 + (i % 3) * 300, y = 420 + Math.floor(i / 3) * 300; if (k <= 0) continue; xf(x + 130, y + 120, clamp(k), 0, () => { fillRR(x, y, 260, 240, 22, D_W); text(['JUN','JUL','AUG','SEP','OCT','NOV'][i], x + 130, y + 70, 54, 900, '#000', 'center', 0.1); line(x + 50, y + 120, x + 210, y + 210, '#000', 16); line(x + 210, y + 120, x + 50, y + 210, '#000', 16); }); }
      dStamp('NO TEXT. NO CALL.', CX, 1100, t, ch(L, 1) - 0.05, 68, -0.04); dStamp('NOBODY NOTICED', CX, 1320, t, ch(L, 2) - 0.05, 80, 0.04, true);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dknock', 0.2]], draw(t, a, c, L) {
      dHead('9 A.M.'); ground(); clock(CX, 520, 150, 9.0);
      const k = ease.out(seg(t, a, a + 1.4)); dMan(lerp(-150, 300, k), 1218, 520, D_W, { run: t * 6, arms: 'down' }); oldMan(820, 1218, 480, D_G, { cane: false });
      dStamp('READY TO GET YELLED AT', CX, 1320, t, ch(L, 1) - 0.05, 56, -0.04);
    } },
    { type: 'art', step: 3, sfx: [[2, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('THE HEAD FAKE'); ground();
      dMan(260, 1218, 500, D_W, { arms: 'down' }); oldMan(820, 1218, 500, D_L, { cane: false });
      const g = ease.out(seg(t, ch(L, 2) - 0.1, ch(L, 2) + 0.5)); paper(lerp(820, 600, g), 760, 0.55, lerp(0.3, -0.08, g), 'SHEET');
      dStamp('HE DIDN\'T YELL', CX, 480, t, a + 0.1, 70, -0.04, true); dStamp('A SPREADSHEET', CX, 1320, t, ch(L, 2) - 0.05, 84, -0.04);
    } },
    { type: 'art', step: 3, sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('MY NAME, MY SCORE'); const sc = Math.round(11 * dIn(t, ch(L, 1), 0.9)), r = 240;
      ring(CX, 760, r, 'rgba(255,255,255,0.2)', 30); ctx.beginPath(); ctx.arc(CX, 760, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sc / 100); ctx.strokeStyle = D_W; ctx.lineWidth = 30; ctx.stroke();
      dNum(String(sc), 800, 230); text('OUT OF 100', CX, 1080, 54, 900, D_L, 'center', 0.1);
      dStamp('MARCUS', CX, 420, t, a + 0.1, 70, -0.03, true); dStamp('HEALTH SCORE', CX, 1320, t, ch(L, 2) - 0.05, 80, -0.04);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dtype', 0.18]], draw(t, a, c, L) {
      dHead('COLUMN TWO: WHY'); line(120, 780, 960, 780, D_G, 8);
      const xs = [150, 230, 330, 460, 620, 830]; xs.forEach((x, i) => { const k = pop(t, ch(L, 1) + i * 0.22, 0.3); if (k > 0) xf(x, 780, clamp(k), 0, () => { circle(x, 780, 38, D_W); }); });
      withFade(dIn(t, ch(L, 1) + 0.2), () => { text('EVERY VISIT FURTHER APART', CX, 960, 48, 900, D_L, 'center', 0.06); });
      dStamp('A YEAR OF DRIFT', CX, 1320, t, ch(L, 2) - 0.1, 80, -0.04);
    } },
    { type: 'art', step: 4, sfx: [[1, 'dglitch', 0.16]], draw(t, a, c, L) {
      dHead('HE SAW IT FIRST'); ground();
      withFade(1 - 0.7 * dIn(t, ch(L, 1), 1.4), () => dMan(300, 1218, 520, D_W, { arms: 'down' })); oldMan(820, 1218, 500, D_L, { cane: false });
      ring(640, 800, 70, D_W, 8); line(690, 850, 760, 920, D_W, 10);
      dStamp('BEFORE I NOTICED', CX, 1320, t, ch(L, 1) - 0.05, 80, -0.04);
    } },
    { type: 'art', step: 4, sfx: [[1, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('THE LAST COLUMN'); paper(CX, 780, 0.8, 0, 'COLUMN 3'); dBig('?', 780, t, ch(L, 1) - 0.1, 380, '#000');
      dStamp('I ALMOST CRIED', CX, 1320, t, ch(L, 2) - 0.05, 80, -0.04, true);
    } },
    { type: 'art', step: 4, sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) {
      dHead('THE LAST COLUMN: ACTION'); paper(CX, 760, 0.8, 0, 'ACTION'); dStamp('TEXT HIM FIRST', CX, 760, t, a + 0.15, 96, -0.05, true);
      dStamp('NOBODY HAD', CX, 1320, t, ch(L, 1) - 0.05, 80, -0.04);
    } },
    { type: 'art', msg: ['Been a minute. Your chair is open.'], sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'ghostcut', who: 'Marcus', scenes: S.map((s, i) => ({ ...s, step: s.step })) };
})();
