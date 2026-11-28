// MsgHealth · knocker (East London, 1930s: Mary Smith woke dock workers by shooting dried peas at their windows, sixpence a week) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only.
(() => {
  // a woman in a hat and long skirt holding a pea tube to her mouth; feet at (x, y). Returns nothing; the tube tip is at mouth(x, y, s) + (240, -150) * s
  const woman = (x, y, s = 1, o = {}) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const col = o.col || D_W;
    line(-35, -90, -40, -8, col, 34); line(35, -90, 40, -8, col, 34); poly([[-120, -80], [120, -80], [58, -330], [-58, -330]], col); fillRR(-62, -470, 124, 160, 48, col);
    circle(0, -535, 62, col); fillRR(-92, -592, 184, 26, 13, D_G); fillRR(-56, -636, 112, 58, 26, D_G);
    if (o.tube !== false) { line(30, -520, 240, -670, D_L, 20); line(40, -420, 120, -578, col, 36); circle(122, -582, 22, col); } else { line(-45, -430, -110, -300, col, 36); line(45, -430, 110, -300, col, 36); }
    ctx.restore(); };
  const win = (x, y, w, h, lit = false) => { fillRR(x - w / 2, y - h / 2, w, h, 6, lit ? '#e8e8e8' : '#1d1d1d'); strokeRR(x - w / 2, y - h / 2, w, h, 6, D_W, 12); line(x, y - h / 2, x, y + h / 2, D_W, 8); line(x - w / 2, y, x + w / 2, y, D_W, 8); fillRR(x - w / 2 - 22, y + h / 2, w + 44, 24, 6, D_L); };
  const bricks = (x, y, w, h) => { fillRR(x, y, w, h, 6, '#2a2a2a'); for (let r = 0; r < h / 46 - 0.5; r++) { line(x, y + r * 46, x + w, y + r * 46, '#3d3d3d', 4, 'butt'); for (let i = 0; i < w / 100; i++) { const px = x + i * 100 + (r % 2) * 50; if (px < x + w) line(px, y + r * 46, px, Math.min(y + h, y + r * 46 + 46), '#3d3d3d', 4, 'butt'); } } };
  // a stream of peas from (x0, y0) to (x1, y1), with an impact burst where they land
  const peas = (t, x0, y0, x1, y1, rate = 1.7, arc = 60) => { for (let i = 0; i < 3; i++) { const p = (t * rate + i / 3) % 1; circle(lerp(x0, x1, p), lerp(y0, y1, p) - Math.sin(p * Math.PI) * arc, 15, D_W); if (p > 0.86) for (let j = 0; j < 7; j++) { const g = j * 0.9; line(x1 + Math.cos(g) * 24, y1 + Math.sin(g) * 24, x1 + Math.cos(g) * 60, y1 + Math.sin(g) * 60, D_W, 8); } } };
  const clock = (x, y, r, t) => { circle(x - r * 0.65, y - r * 0.85, r * 0.34, D_L); circle(x + r * 0.65, y - r * 0.85, r * 0.34, D_L); line(x - r * 0.5, y + r * 0.7, x - r * 0.75, y + r * 1.15, D_W, 16); line(x + r * 0.5, y + r * 0.7, x + r * 0.75, y + r * 1.15, D_W, 16); circle(x, y, r, D_W); ring(x, y, r * 0.84, '#000', 8); line(x, y, x, y - r * 0.62, '#000', 14); line(x, y, x + r * 0.42 * Math.cos(t * 0.5), y + r * 0.42 * Math.sin(t * 0.5), '#000', 18); };
  const docker = (x, y, h, col, o) => { dMan(x, y, h, col, o); fillRR(x - h * 0.15, y - h * 1.015, h * 0.3, h * 0.07, h * 0.03, '#555'); fillRR(x, y - h * 0.97, h * 0.2, h * 0.025, 4, '#555'); };
  const bed = (x, y, up) => { fillRR(x - 230, y - 90, 460, 90, 14, '#777'); fillRR(x - 260, y - 220, 40, 220, 10, D_G); fillRR(x + 225, y - 130, 34, 130, 10, D_G); fillRR(x - 210, y - 135, 120, 55, 24, D_W);
    if (up) { line(x - 60, y - 110, x - 90, y - 280, D_W, 60); circle(x - 100, y - 345, 54, D_W); line(x - 80, y - 250, x - 200, y - 380, D_W, 26); line(x - 70, y - 250, x + 40, y - 390, D_W, 26); fillRR(x - 80, y - 140, 300, 60, 26, D_L); }
    else { circle(x - 150, y - 160, 52, D_W); fillRR(x - 105, y - 165, 320, 80, 38, D_L); } };
  const S = [
    { type: 'art', sfx: [[1, 'tap', 0.28], [2, 'tap', 0.24], [3, 'dknock', 0.2]], draw(t, a, c, L) {
      dHead('EAST LONDON · 1930s'); line(0, 1218, W, 1218, D_D, 8);
      bricks(620, 400, 460, 818); win(830, 610, 260, 250); woman(240, 1215, 0.95);
      peas(t, 475, 575, 800, 600, 1.8, 50);
      dStamp('PLINK', 820, 850, t, ch(L, 1) - 0.1, 76, 0.1, true);
      dStamp('PAID TO SHOOT PEAS', CX, 1320, t, ch(L, 1) + 0.15, 66, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dimpact', 0.26], [3, 'dding', 0.24]], draw(t, a, c, L) {
      dHead('HER NAME'); line(0, 1218, W, 1218, D_D, 8);
      const k = pop(t, ch(L, 3) - 0.15, 0.4), shift = dIn(t, ch(L, 3) - 0.2, 0.35);
      woman(lerp(CX, 270, shift), 1215, 0.98, { tube: false });
      if (k > 0) { xf(770, 790, clamp(k), 0, () => clock(770, 790 + Math.sin(t * 38) * 5, 190, t)); dStamp('THE ALARM CLOCK', CX, 1320, t, ch(L, 3), 74, -0.04); }
      dStamp('MARY SMITH', CX, 440, t, ch(L, 1) - 0.05, 100, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dcash', 0.22], [3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('THE PRICE'); line(0, 1220, W, 1220, D_D, 8);
      const k = pop(t, a - 0.05, 0.35); if (k > 0) xf(CX, 575, clamp(k), 0, () => { circle(CX, 575, 195, D_L); ring(CX, 575, 166, '#000', 9); text('6d', CX, 562, 190, 900, '#000', 'center', -0.02); text('SIXPENCE', CX, 682, 36, 900, '#000', 'center', 0.14); });
      const out = dIn(t, ch(L, 2) - 0.1, 0.8);
      [210, 430, 650, 870].forEach((x, i) => docker(x, 1218, 262 + (i % 2) * 24, [D_W, D_L, D_G, D_L][i], { run: out > 0 ? t * 8 + i : 0 }));
      dStamp('A WEEK', CX, 850, t, ch(L, 1) + 0.1, 72, -0.06, true);
      dStamp('OUT OF BED', CX, 1320, t, ch(L, 3) - 0.1, 82, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dshutter', 0.14], [5, 'punch', 0.26]], draw(t, a, c, L) {
      dHead('EVERY MORNING'); line(0, 1220, W, 1220, D_D, 8);
      if (t < ch(L, 4) - 0.1) {
        fillRR(300, 640, 480, 560, 60, 'rgba(255,255,255,0.12)'); strokeRR(300, 640, 480, 560, 60, D_W, 10); fillRR(330, 570, 420, 80, 20, D_L);
        const n = Math.round(54 * dIn(t, a - 0.2, 1.2)); for (let i = 0; i < n; i++) circle(345 + (i % 9) * 49 + (Math.floor(i / 9) % 2) * 14, 1150 - Math.floor(i / 9) * 52, 24, i % 3 ? D_W : D_L);
        dStamp('DRIED PEAS', CX, 430, t, ch(L, 1), 92, -0.05);
        const k = pop(t, ch(L, 2) - 0.05, 0.3); if (k > 0) xf(CX, 1310, clamp(k), 0, () => { line(110, 1310, 970, 1280, D_L, 44); ellipse(970, 1280, 12, 22, '#000'); });
      } else {
        bricks(640, 420, 440, 798); win(850, 610, 250, 240); woman(250, 1215, 0.95);
        if (t > ch(L, 5) - 0.1) peas(t - ch(L, 5), 485, 575, 825, 600, 2.2, 45);
        dStamp('AIM', 300, 430, t, ch(L, 4), 96, -0.06, true);
        dStamp('FIRE', CX, 1320, t, ch(L, 5) - 0.05, 104, -0.05);
      }
    } },
    { type: 'art', sfx: [[1, 'dknock', 0.2], [4, 'dglitch', 0.16]], draw(t, a, c, L) {
      dHead('SOME KNOCKER-UPPERS'); line(0, 1180, W, 1180, D_D, 8);
      const up = t > ch(L, 4) - 0.12;
      win(790, 620, 300, 290, up);
      peas(t, 120, 900, 760, 640, 1.9, 150);
      bed(350, 1178, up);
      if (!up) for (let i = 0; i < 3; i++) { const p = (t * 0.7 + i / 3) % 1; withFade(1 - p, () => text('Z', 230 + p * 120, 920 - p * 250, 60 + p * 50, 900, D_W, 'center', 0)); }
      dStamp('THEY STAYED', CX, 1300, t, ch(L, 2), 76, -0.04, true);
      dStamp('GET UP', 300, 480, t, ch(L, 4) - 0.05, 110, -0.08);
    } },
    { type: 'art', sfx: [[1, 'dwhooshsoft', 0.2], [3, 'dimpact', 0.24]], draw(t, a, c, L) {
      dHead('THE NEXT SHIFT'); line(0, 1218, W, 1218, D_D, 8);
      const pass = ease.inOut(seg(t, ch(L, 2) - 0.15, ch(L, 2) + 0.5));
      woman(270, 1215, 0.9, { tube: false, col: D_G }); woman(790, 1215, 0.98, { tube: false });
      const x = lerp(380, 690, pass), y = 880 - Math.sin(pass * Math.PI) * 130; line(x - 150, y + 60, x + 120, y - 90, D_L, 22);
      text('MARY', 270, 1280, 46, 900, D_G, 'center', 0.12); withFade(dIn(t, ch(L, 1) - 0.05), () => text('DAUGHTER', 790, 1280, 46, 900, D_W, 'center', 0.12));
      dStamp('SAME JOB', CX, 450, t, ch(L, 3) - 0.05, 100, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dcheck', 0.2], [2, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('THE BUSINESS');
      fillRR(140, 420, 800, 760, 30, D_W); fillRR(140, 420, 800, 130, 30, D_G); text('EVERY WEEK', CX, 486, 70, 900, '#000', 'center', 0.08);
      for (let i = 0; i < 20; i++) { const x = 250 + (i % 5) * 145, y = 640 + Math.floor(i / 5) * 145; strokeRR(x - 58, y - 58, 116, 116, 12, '#bbb', 4); const e = pop(t, a + 0.1 + i * 0.12, 0.22); if (e > 0) xf(x, y, clamp(e), 0, () => { line(x - 32, y + 2, x - 8, y + 28, '#000', 18); line(x - 8, y + 28, x + 36, y - 26, '#000', 18); }); }
      dStamp('ONE TINY NUDGE', CX, 1300, t, ch(L, 1), 78, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dimpact', 0.22], [3, 'dknock', 0.24]], draw(t, a, c, L) {
      dHead('YOUR REGULARS'); line(0, 1220, W, 1220, D_D, 8);
      bricks(190, 400, 700, 818); const tap = t > ch(L, 3) - 0.1; win(CX, 700, 480, 460, tap);
      const ink = tap ? '#000' : '#8c8c8c'; dotPerson(CX - 80, 770, 300, ink); fillRR(CX + 70, 700, 80, 140, 16, ink); fillRR(CX + 80, 715, 60, 100, 8, tap ? '#fff' : '#333');
      if (tap) for (let i = 0; i < 3; i++) { const p = (t * 1.5 + i / 3) % 1; withFade(1 - p, () => ring(CX + 110, 765, 70 + p * 220, D_W, 9)); }
      dStamp('NOT GONE', CX, 1090, t, ch(L, 1), 84, -0.05, true);
      dStamp('TAP TAP', CX, 1320, t, ch(L, 3) - 0.05, 100, -0.05);
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.22]], msg: ['Been a while.', 'Want your usual spot?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'knocker', who: 'Marcus', scenes: S };
})();
