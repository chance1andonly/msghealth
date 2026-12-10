// MsgHealth · missingposter · original fiction, stylist POV: a late regular tapes up her own missing poster · black/white illustrated
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const chair = (x, y) => { fillRR(x - 190, y - 600, 90, 340, 30, D_G); fillRR(x - 190, y - 300, 400, 90, 34, D_G); line(x, y - 210, x, y - 40, D_D, 52); fillRR(x - 140, y - 46, 280, 46, 18, D_D); line(x + 180, y - 280, x + 260, y - 190, D_D, 26); };
  const woman = (x, y, h, col = D_W) => { const u = h / 100; fillRR(x - 17 * u, y - 99 * u, 34 * u, 30 * u, 14 * u, D_G); circle(x, y - 104 * u, 7 * u, D_G); dMan(x, y, h, col); poly([[x - 12.5 * u, y - 88 * u], [x - 9 * u, y - 100 * u], [x + 8 * u, y - 99 * u], [x + 13 * u, y - 87 * u], [x + 2 * u, y - 95 * u]], D_G); };
  // head and shoulders for the poster photo
  const face = (x, y, s) => { fillRR(x - s * 1.25, y - s * 1.1, s * 2.5, s * 2.3, s * 0.9, D_G); fillRR(x - s * 1.3, y + s * 1.05, s * 2.6, s * 0.9, s * 0.4, D_L); circle(x, y, s, '#d8d8d8'); poly([[x - s, y - s * 0.1], [x - s * 0.7, y - s * 0.95], [x + s * 0.5, y - s], [x + s, y - s * 0.2], [x + s * 0.1, y - s * 0.6]], D_G); circle(x - s * 0.35, y, s * 0.09, '#000'); circle(x + s * 0.35, y, s * 0.09, '#000'); line(x - s * 0.25, y + s * 0.45, x + s * 0.25, y + s * 0.45, '#000', s * 0.07); };
  // paper poster, centre (x, y), width w, taped at the top
  const poster = (x, y, w, title, foot, photo, rot = -0.03) => { const h = w * 1.28; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); fillRR(-w / 2, -h / 2, w, h, 10, D_W);
    fillRR(-w * 0.16, -h / 2 - w * 0.04, w * 0.32, w * 0.09, 4, D_G);
    text(title, 0, -h / 2 + w * 0.2, w * 0.15, 900, '#000', 'center', 0);
    if (photo === 'chair') { ctx.save(); ctx.scale(w / 1250, w / 1250); chair(0, 330); ctx.restore(); } else if (photo) face(0, -w * 0.05, w * 0.17);
    foot.forEach((l, i) => text(l, 0, h / 2 - w * 0.22 + i * w * 0.11, w * 0.08, 900, '#000', 'center', 0)); ctx.restore(); };
  const door = () => { fillRR(130, 360, 820, 980, 18, D_K); strokeRR(130, 360, 820, 980, 18, D_G, 10); circle(870, 900, 24, D_L); };
  const bubble = (y, lines, k, me) => { if (k <= 0) return; withFade(clamp(k), () => { const x = me ? 190 : 90; fillRR(x, y, 800, 70 + lines.length * 68, 40, me ? '#fff' : D_D); lines.forEach((l, i) => text(l, x + 46, y + 76 + i * 68, 50, 800, me ? '#000' : '#fff', 'left', 0)); }); };
  const weeks = (y, n, t, at) => { for (let i = 0; i < n; i++) { const x = 90 + (i % 7) * 132, yy = y + Math.floor(i / 7) * 150; fillRR(x, yy, 108, 124, 14, D_D); if (t >= at + i * 0.08) { line(x + 22, yy + 30, x + 86, yy + 94, D_W, 10); line(x + 86, yy + 30, x + 22, yy + 94, D_W, 10); } } };
  const S = [
    { type: 'art', step: 1, sfx: [[1, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('A SHORT FICTION'); door(); poster(CX, 830, 600, 'MISSING', ['LAST SEEN:', '? ? ?'], true);
    } },
    { type: 'art', step: 1, sfx: [[2, 'dding', 0.12]], draw(t, a, c, L) {
      dHead('THE FINE PRINT'); poster(CX, 800, 680, 'MISSING', t >= ch(L, 2) ? ['LAST SEEN:', 'IN YOUR CHAIR'] : ['LAST SEEN:', ''], true, 0.02);
    } },
    { type: 'art', step: 1, sfx: [[1, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('MY BOOK'); ground(); woman(300, 1218, 560);
      fillRR(520, 520, 420, 480, 24, D_W); line(730, 540, 730, 980, D_G, 8); for (let i = 0; i < 6; i++) { line(550, 600 + i * 70, 700, 600 + i * 70, D_G, 8); line(760, 600 + i * 70, 910, 600 + i * 70, D_G, 8); }
      dStamp('UH OH', CX, 1290, t, ch(L, 1) + 0.3, 88, -0.05);
    } },
    { type: 'art', step: 2, sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('WEEKS SINCE HER CUT'); weeks(500, 14, t, a + 0.2);
      dStamp(t >= ch(L, 2) ? '14 WEEKS' : 'EVERY 5', CX, 1150, t, t >= ch(L, 2) ? ch(L, 2) : ch(L, 1), 120, -0.04);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dwhoosh', 0.2]], draw(t, a, c, L) {
      dHead('WHAT I DID'); ground(); chair(360, 1218); woman(790, 1218, 540);
      dStamp('NOTHING', CX, 1285, t, ch(L, 1), 88, 0.03);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dcheck', 0.12]], draw(t, a, c, L) {
      dHead('MY POSTER'); poster(CX, 820, 680, 'FOUND', t >= ch(L, 2) ? ['ONE OPEN CHAIR', 'FRIDAY AT 3'] : ['ONE OPEN CHAIR', ''], 'chair', 0.02);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dmsg', 0.2]], draw(t, a, c, L) {
      dHead('SENT'); const k = dIn(t, ch(L, 1)); if (k > 0) withFade(clamp(k), () => { fillRR(500, 400, 490, 640, 40, '#fff'); poster(745, 730, 370, 'FOUND', ['ONE OPEN CHAIR', 'FRIDAY AT 3'], 'chair', 0); });
      if (t >= ch(L, 2)) { fillRR(90, 1140, 260, 130, 60, D_D); for (let i = 0; i < 3; i++) circle(160 + i * 60, 1205, 16 + 6 * Math.max(0, Math.sin(t * 6 - i)), D_W); }
    } },
    { type: 'art', step: 3, sfx: [[1, 'dmsg', 0.2], [2, 'dding', 0.12]], draw(t, a, c, L) {
      dHead('HER'); bubble(640, ['took you', 'long enough'], dIn(t, ch(L, 1)), false);
      dStamp('FRIDAY. BOOKED.', CX, 1200, t, ch(L, 2) + 0.4, 76, -0.05);
    } },
    { type: 'art', rows: [['Ava', 91], ['Jordan', 84], ['Joanne', 31], ['Priya', 46]], sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'missingposter', who: 'Joanne', scenes: S };
})();
