// MsgHealth · stylist211 · ghosted stylist POV · 4-step loop story, black/white illustrated (src/doc.js)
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
      dHead('DAYS GHOSTED'); ground(); const n = Math.round(211 * ease.out(seg(t, a, a + 1.4))); dNum(String(n), 620, 400, '#fff');
      fillRR(380, 760, 320, 300, 30, D_W); text('NO TEXT', 540, 890, 60, 900, '#000', 'center', 0.04); text('NO BOOKING', 540, 970, 40, 900, '#555', 'center', 0.06);
      dStamp('GHOSTED HER', CX, 1320, t, ch(L, 2) - 0.1, 82, -0.04);
    } },
    { type: 'art', step: 1, sfx: [[1, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('NOTHING SHE DID');
      for (let r = 0; r < 4; r++) for (let q = 0; q < 6; q++) { const k = pop(t, a + 0.1 + (r * 6 + q) * 0.03, 0.25); if (k > 0) xf(150 + q * 156, 480 + r * 150, clamp(k), 0, () => fillRR(80 + q * 156, 430 + r * 150, 130, 110, 14, (r * 6 + q) % 7 === 2 ? D_G : 'rgba(255,255,255,0.14)')); }
      dStamp('LIFE GOT BUSY', CX, 1180, t, ch(L, 1) - 0.1, 70, -0.04); dStamp('REBOOKING FELT AWKWARD', CX, 1320, t, ch(L, 2) - 0.1, 50, 0.03, true);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dmsg', 0.12]], draw(t, a, c, L) {
      dHead('SEVEN MONTHS'); fillRR(300, 380, 480, 780, 50, D_W); fillRR(322, 420, 436, 700, 30, '#000');
      const s = 'hey sorry I', p = seg(t, a + 0.2, a + 1.8); fillRR(350, 860, 380, 90, 40, '#2a2a2a'); text(s.slice(0, Math.round(s.length * p)) + (Math.sin(t * 9) > 0 ? '|' : ''), 372, 906, 38, 700, '#fff', 'left', 0);
      dStamp('WHAT DO YOU EVEN SAY?', CX, 1320, t, ch(L, 2) - 0.1, 60, -0.04);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dthud', 0.16]], draw(t, a, c, L) {
      dHead('WHAT I EXPECTED'); ground();
      ['MAD?', 'BLOCKED?', 'DELETED?'].forEach((s, i) => dStamp(s, CX + (i - 1) * 40, 520 + i * 200, t, a + 0.2 + i * 0.7, 90, (i - 1) * 0.05, i === 1));
      dMan(CX, 1218, 260, D_G, { arms: 'down' });
    } },
    { type: 'art', step: 3, sfx: [[1, 'dmsg', 0.2], [2, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('THE HEAD FAKE'); fillRR(300, 380, 480, 780, 50, D_W); fillRR(322, 420, 436, 700, 30, '#000');
      const k = ease.out(seg(t, a + 0.2, a + 0.7)); withFade(k, () => { fillRR(350, 560, 380, 250, 36, '#fff'); text('Been a minute.', 540, 650, 40, 800, '#000', 'center', 0); text("Your chair's", 540, 715, 40, 800, '#000', 'center', 0); text('still here.', 540, 770, 40, 800, '#000', 'center', 0); });
      dStamp('ONE TEXT', CX, 1320, t, ch(L, 1) - 0.1, 90, -0.04, true);
    } },
    { type: 'art', step: 4, sfx: [[1, 'dcheck', 0.2]], draw(t, a, c, L) {
      dHead('I BOOKED IN'); clock(CX, 640, 250, 0.1 + 0.07 * seg(t, a, a + 2)); dStamp('4 MINUTES', CX, 1080, t, a + 0.2, 110, -0.04, true);
      dStamp("WAITING FOR SOMEONE TO ASK", CX, 1320, t, ch(L, 2) - 0.1, 50, 0.03);
    } },
    { type: 'art', step: 4, sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('FULL DISCLOSURE'); dStamp('I MADE UP THE STYLIST', CX, 620, t, a + 0.1, 64, -0.04); dStamp('NOT THE GHOSTING', CX, 960, t, ch(L, 1) - 0.1, 96, 0.03, true);
    } },
    { type: 'art', step: 4, sfx: [[1, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('DAY 211'); dNum('211', 620, 380, '#fff'); dStamp('ONE TEXT', CX, 900, t, ch(L, 1) - 0.1, 110, -0.04, true); dStamp('BROUGHT ME BACK', CX, 1180, t, ch(L, 2) - 0.1, 64, 0.03);
    } },
    { type: 'art', msg: ['Been a minute.', "Your chair's still here."], sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHealth(t, a, c, L); } },

  ];
  window.REEL = { name: 'stylist211', who: 'Ava', scenes: S.map((s, i) => ({ ...s, step: s.step })) };
})();
