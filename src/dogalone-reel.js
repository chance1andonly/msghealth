// MsgHealth · dogalone · original fiction, first person: a client's dog arrives for the haircut alone · black/white illustrated
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  // dog, paws at (x, y), s = scale, faces right unless flip
  const dog = (x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale((o.flip ? -1 : 1) * s, s);
    const ph = o.run || 0, sw = o.run ? Math.sin(ph) * 26 : 0, wag = Math.sin((o.t || 0) * 12) * 18;
    [[-80, sw], [-45, -sw], [45, sw], [80, -sw]].forEach(([lx, d]) => line(lx, -80, lx + d, -6, D_W, 28));
    line(-105, -130, -150 + wag, -205, D_W, 24); fillRR(-120, -165, 230, 105, 52, D_W); line(60, -130, 105, -205, D_W, 62);
    circle(120, -230, 66, D_W); fillRR(140, -232, 92, 56, 28, D_W); circle(228, -214, 15, '#000'); circle(132, -250, 10, '#000');
    poly([[78, -280], [40, -190], [100, -215]], D_G);
    line(66, -170, 128, -160, '#000', 12); ctx.restore();
  };
  const chair = (x, y) => { fillRR(x - 190, y - 600, 90, 340, 30, D_G); fillRR(x - 190, y - 300, 400, 90, 34, D_G); line(x, y - 210, x, y - 40, D_D, 52); fillRR(x - 140, y - 46, 280, 46, 18, D_D); line(x + 180, y - 280, x + 260, y - 190, D_D, 26); };
  const door = (x, y) => { fillRR(x - 170, y - 660, 340, 660, 10, D_D); fillRR(x - 140, y - 630, 280, 630, 6, '#000'); };
  const hatMan = (x, y, h, o = {}) => { dMan(x, y, h, D_W, o); const u = h / 100; fillRR(x - 15 * u, y - 108 * u, 30 * u, 19 * u, 9 * u, D_G); fillRR(x - 16 * u, y - 94 * u, 32 * u, 7 * u, 3 * u, D_L); circle(x, y - 110 * u, 6 * u, D_L); };
  const badCut = (x, y, h) => { dMan(x, y, h, D_W); const u = h / 100; // patchy self-cut
    [[-12, -95, -17, -111, -4, -99], [-3, -99, 1, -104, 5, -99], [4, -98, 18, -115, 12, -92]].forEach((p) => poly([[x + p[0] * u, y + p[1] * u], [x + p[2] * u, y + p[3] * u], [x + p[4] * u, y + p[5] * u]], D_G)); };
  const bubble = (y, lines, k, me) => { if (k <= 0) return; withFade(clamp(k), () => { const x = me ? 190 : 90; fillRR(x, y, 800, 70 + lines.length * 68, 40, me ? '#fff' : D_D); lines.forEach((l, i) => text(l, x + 46, y + 76 + i * 68, 50, 800, me ? '#000' : '#fff', 'left', 0)); }); };
  const S = [
    { type: 'art', step: 1, sfx: [[2, 'dding', 0.12]], draw(t, a, c, L) {
      dHead('A SHORT FICTION'); ground(); chair(520, 1218); dog(520, 920, 1.55, { t });
      dStamp('NO OWNER', CX, 1320, t, ch(L, 2) - 0.1, 84, -0.05);
    } },
    { type: 'art', step: 1, sfx: [[1, 'dcheck', 0.12]], draw(t, a, c, L) {
      dHead('EVERY OTHER FRIDAY'); ground(); chair(240, 1218); dMan(500, 1218, 440, D_W); dog(870, 1218, 0.95, { flip: true, t });
      dStamp('FADE', 340, 480, t, ch(L, 1), 80, -0.06); dStamp('BISCUIT', 780, 780, t, ch(L, 3), 66, 0.05);
    } },
    { type: 'art', step: 1, sfx: [[1, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('THEN NOTHING'); ground(); chair(260, 1218);
      const w = Math.max(1, Math.round(6 * seg(t, ch(L, 1), ch(L, 3)))); dNum(String(w), 540, 300, D_W); text('WEEKS EMPTY', CX, 740, 62, 900, '#aaa', 'center', 0.12);
      dStamp('MOVED?', CX, 1320, t, ch(L, 3), 80, -0.05);
    } },
    { type: 'art', step: 2, sfx: [[2, 'dknock', 0.15]], draw(t, a, c, L) {
      dHead('TODAY, 4 PM'); ground(); door(190, 1218); chair(720, 1218);
      const p = seg(t, a, ch(L, 1)); const up = seg(t, ch(L, 1), ch(L, 2));
      if (up <= 0) dog(180 + 280 * p, 1218, 1.15, { run: t * 14, t }); else dog(460 + 260 * up, 1218 - 300 * up - Math.sin(up * Math.PI) * 140, 1.15, { t: up >= 1 ? 0 : t });
      dStamp('WAITING', CX, 1320, t, ch(L, 3), 80, -0.05);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dthud', 0.12]], draw(t, a, c, L) {
      dHead('SOMETHING IS WRONG'); ground(); const x = 150 + 330 * seg(t, a, a + 3.2);
      dMan(x, 1218, 440, D_W, { run: t * 9 }); dog(x + 300, 1218, 0.95, { run: t * 14, t }); text('?', CX, 600, 380, 900, D_W, 'center', 0);
      dStamp('IS DAN OK?', CX, 1320, t, ch(L, 1), 74, -0.04);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dknock', 0.15], [3, 'dding', 0.1]], draw(t, a, c, L) {
      dHead('DAN'); ground(); door(620, 1218); if (t >= a + 0.25) hatMan(620, 1218, 520, {}); dog(230, 1218, 0.9, { t });
      dStamp('FINE', 250, 560, t, ch(L, 1), 90, -0.08); dStamp('WINTER HAT. INDOORS.', CX, 1320, t, ch(L, 3), 58, -0.04);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dglitch', 0.2]], draw(t, a, c, L) {
      dHead('THE HAT COMES OFF'); ground(); const off = seg(t, ch(L, 0), ch(L, 0) + 0.7);
      if (off < 0.2) hatMan(CX, 1218, 640); else { badCut(CX, 1218, 640); ctx.save(); ctx.translate(CX + 340 * off, 560 - Math.sin(off * Math.PI) * 120); ctx.rotate(off * 3); fillRR(-90, -60, 180, 110, 50, D_G); ctx.restore(); }
      dStamp('DID IT HIMSELF', CX, 1320, t, ch(L, 2), 74, -0.04, true);
    } },
    { type: 'art', step: 4, sfx: [[1, 'dmsg', 0.12], [3, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('THE PART THAT HURT');
      bubble(480, ["Why didn't you", 'just book?'], dIn(t, ch(L, 1)), true);
      bubble(800, ['You never', 'asked.'], dIn(t, ch(L, 3)), false);
      dStamp('OUCH', CX, 1260, t, ch(L, 3) + 0.4, 96, -0.06);
    } },
    { type: 'art', step: 4, sfx: [[1, 'dmsg', 0.2], [5, 'dding', 0.12]], draw(t, a, c, L) {
      dHead('MEANWHILE'); const b = t >= ch(L, 0) && t < ch(L, 2) ? Math.sin(t * 45) * 0.05 : 0;
      ctx.save(); ctx.translate(CX, 620); ctx.rotate(b); fillRR(-300, -230, 600, 460, 50, D_W); text('DOG GROOMER', 0, -140, 54, 900, '#000', 'center', 0.06);
      if (t >= ch(L, 4)) { text('Biscuit is due!', 0, 0, 56, 800, '#000', 'center', 0); text('Friday at 3?', 0, 90, 56, 800, '#000', 'center', 0); }
      ctx.restore(); dog(CX - 40, 1218, 1.1, { t }); dStamp('EVERY 4 WEEKS', CX, 1320, t, ch(L, 5), 72, -0.04);
    } },
    { type: 'art', msg: ['Been a while, Dan.', 'Friday at 3?'], sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'dogalone', who: 'Dan', scenes: S };
})();
