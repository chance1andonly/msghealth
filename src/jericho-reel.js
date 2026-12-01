// MsgHealth · jericho (2007: CBS cancels Jericho after viewers slip from about 10.5 to 8.1 million; fans ship nearly 40,000 pounds of peanuts; seven more episodes, then cancelled again in March 2008) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const nut = (x, y, s = 1, rot = 0, col = D_L) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); circle(-24, 0, 30, col); circle(24, 0, 34, col); fillRR(-26, -18, 52, 36, 10, col); line(-34, -10, -16, 10, D_D, 4); line(-16, -12, -34, 8, D_D, 4); line(16, -14, 36, 12, D_D, 4); line(36, -14, 16, 12, D_D, 4); line(0, -14, 0, 14, D_D, 4); ctx.restore(); };
  // a heap of peanuts sitting on y, growing with k (0..1)
  const heap = (k, y = 1215, hMax = 360, w = 980) => { const n = Math.round(240 * k); for (let i = 0; i < n; i++) { const u = hash(i) - 0.5, v = hash(i + 400), top = hMax * k * (1 - Math.pow(Math.abs(u) * 2, 1.6)); nut(CX + u * w, y - 22 - v * Math.max(0, top), 0.75 + hash(i + 7) * 0.3, hash(i + 13) * 6.28, i % 3 ? D_L : i % 2 ? D_W : D_G); } };
  const fall = (t, n, y0, y1) => { for (let i = 0; i < n; i++) { const k = (t * (0.55 + hash(i + 2) * 0.5) + hash(i)) % 1; nut(80 + hash(i + 90) * 920, lerp(y0, y1, k), 0.7, t * 3 + i, D_W); } };
  const tv = (x, y, w, h, inner) => { line(x - 60, y - h / 2 - 55, x, y - h / 2, D_G, 10); line(x + 70, y - h / 2 - 60, x, y - h / 2, D_G, 10); fillRR(x - w / 2, y - h / 2, w, h, 54, D_D); fillRR(x - w / 2 + 36, y - h / 2 + 36, w - 72, h - 72, 30, '#000'); strokeRR(x - w / 2, y - h / 2, w, h, 54, D_W, 6); if (inner) inner(); line(x - w / 3, y + h / 2, x - w / 3 - 20, y + h / 2 + 60, D_G, 16); line(x + w / 3, y + h / 2, x + w / 3 + 20, y + h / 2 + 60, D_G, 16); };
  const tower = () => { fillRR(280, 420, 520, 800, 14, D_K); strokeRR(280, 420, 520, 800, 14, D_G, 6); for (let r = 0; r < 7; r++) for (let q = 0; q < 4; q++) fillRR(330 + q * 112, 600 + r * 84, 66, 50, 6, D_D); fillRR(310, 455, 460, 110, 10, D_W); text('CBS', CX, 513, 80, 900, '#000', 'center', 0.18); };
  const S = [
    { type: 'art', sfx: [[2, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('NEW YORK · 2007');
      fall(t, 18, 380, 900); tower(); heap(0.55 + 0.45 * ease.out(seg(t, -0.2, ch(L, 3) + 0.3)), 1215, 430);
      dStamp(t > ch(L, 2) - 0.1 ? 'NEARLY 20 TONS' : 'FAN MAIL', CX, 1320, t, t > ch(L, 2) - 0.1 ? ch(L, 2) - 0.1 : -0.4, 90, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('THE SHOW');
      tv(CX, 660, 760, 460, () => { text('JERICHO', CX, 645, 118, 900, D_W, 'center', 0.1); });
      dStamp('CANCELED', CX, 790, t, ch(L, 1) - 0.1, 100, -0.12);
      const f = ease.out(seg(t, ch(L, 3) - 0.2, ch(L, 4) + 0.5)); for (let i = 0; i < 30; i++) { const x = 150 + (i % 10) * 87, y = 1000 + Math.floor(i / 10) * 84, gone = (i * 7) % 30 < 7; ctx.save(); ctx.globalAlpha *= gone ? 1 - 0.88 * f : 1; dotPerson(x, y, 84, gone ? D_G : D_W); ctx.restore(); }
      dStamp(t > ch(L, 3) - 0.1 ? '2 MILLION GONE' : 'AFTER ONE SEASON', CX, 1325, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : a + 0.15, 74, -0.04);
    } },
    { type: 'art', sfx: [[4, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('THE LAST EPISODE');
      tv(CX, 760, 900, 640, () => { line(190, 970, 890, 970, D_D, 8); dMan(380, 968, 340, D_W); [[700, 0], [810, 1]].forEach(([x, i]) => dMan(x, 968, 270 - i * 20, D_G));
        const q = pop(t, ch(L, 2) - 0.1, 0.35), n = pop(t, ch(L, 4) - 0.05, 0.35);
        if (q > 0 && t < ch(L, 4) - 0.05) xf(700, 580, clamp(q), 0, () => { fillRR(520, 530, 360, 100, 40, D_G); text('SURRENDER?', 700, 582, 48, 900, '#000', 'center', 0.04); });
        if (n > 0) xf(480, 580, clamp(n), 0, () => { fillRR(250, 505, 470, 160, 54, D_W); poly([[340, 650], [330, 720], [420, 660]], D_W); text('“NUTS.”', 485, 590, 96, 900, '#000', 'center', 0.04); }); });
      dStamp('ONE WORD', CX, 1300, t, ch(L, 3) - 0.1, 100, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.12], [3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('SO THE FANS'); ground();
      const k = ease.out(seg(t, a + 0.2, VO_AT[L + 1])); heap(0.25 + 0.75 * k, 1215, 520); fall(t, 34, 380, 960);
      withFade(seg(t, ch(L, 1) - 0.1, ch(L, 1) + 0.2), () => { fillRR(150, 400, 780, 190, 24, 'rgba(0,0,0,0.9)'); dNum((Math.round(40000 * ease.out(seg(t, ch(L, 1), ch(L, 3) + 0.4)) / 500) * 500).toLocaleString('en-US') + ' LB', 497, 112); });
      dStamp(t > ch(L, 3) - 0.1 ? 'KEPT COMING' : 'SENT NUTS', CX, 1320, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : a + 0.15, 96, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.16], [4, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('CBS REPLIES');
      const e = pop(t, a + 0.05, 0.4); xf(CX, 770, clamp(e), 0, () => { fillRR(140, 400, 800, 780, 24, D_W); text('CBS', 200, 485, 68, 900, '#000', 'left', 0.12); line(200, 545, 880, 545, '#000', 5);
        [0, 1].forEach((i) => line(200, 600 + i * 46, 800 - i * 120, 600 + i * 46, D_L, 16));
        withFade(seg(t, ch(L, 1) - 0.1, ch(L, 1) + 0.25), () => { text('7 MORE', CX, 760, 124, 900, '#000', 'center', 0.02); text('EPISODES', CX, 880, 96, 900, '#000', 'center', 0.08); });
        withFade(seg(t, ch(L, 3) - 0.1, ch(L, 3) + 0.25), () => { text('P.S. Please stop', CX, 1010, 62, 800, '#000', 'center', 0); text('sending us nuts.', CX, 1090, 62, 800, '#000', 'center', 0); }); });
      nut(880, 430 + Math.sin(t * 3) * 6, 1.5, 0.5, D_G); nut(185, 1160, 1.3, -0.4, D_G);
      dStamp('THE FANS WON', CX, 1320, t, ch(L, 1) - 0.05, 86, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('2008');
      tv(CX, 700, 860, 560, () => { const P = [[200, 590], [320, 610], [440, 690], [560, 720], [680, 800], [800, 830], [880, 880]], k = seg(t, ch(L, 2) - 0.25, ch(L, 3) + 0.5) * (P.length - 1);
        if (t < ch(L, 2) - 0.25) text('BACK ON AIR', CX, 700, 90, 900, D_W, 'center', 0.1);
        else { text('RATINGS', 300, 505, 44, 800, D_G, 'center', 0.14); for (let i = 0; i < Math.ceil(k); i++) { const f = Math.min(1, k - i); line(P[i][0], P[i][1], lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f), D_W, 18); } } });
      heap(0.18, 1215, 300);
      dStamp(t > ch(L, 3) - 0.1 ? 'RATINGS FELL' : 'IT’S BACK', CX, 1320, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : a + 0.15, 96, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.28]], draw(t, a, c, L) {
      dHead('MARCH 2008');
      for (let i = 0; i < 7; i++) { const e = pop(t, a + 0.1 + i * 0.16, 0.25); if (e <= 0) continue; const x = i < 4 ? 195 + i * 230 : 310 + (i - 4) * 230, y = i < 4 ? 560 : 860; xf(x, y, clamp(e), 0, () => { fillRR(x - 100, y - 125, 200, 250, 24, D_K); strokeRR(x - 100, y - 125, 200, 250, 24, D_W, 5); text('EP', x, y - 55, 40, 800, D_G, 'center', 0.14); text(String(i + 1), x, y + 35, 110, 900, D_W, 'center', 0); }); }
      const q = pop(t, ch(L, 2) - 0.1, 0.35); if (q > 0) xf(CX, 710, clamp(q), 0, () => { line(120, 440, 960, 990, D_W, 40); line(960, 440, 120, 990, D_W, 40); });
      dStamp('CANCELED AGAIN', CX, 1290, t, ch(L, 2) - 0.1, 90, -0.04);
    } },
    { type: 'art', sfx: [[4, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('YOUR CHAIR'); ground();
      fillRR(300, 700, 100, 300, 40, D_G); fillRR(340, 910, 400, 120, 40, D_L); fillRR(690, 860, 90, 70, 22, D_G); fillRR(500, 1025, 70, 135, 16, D_G); fillRR(380, 1150, 320, 66, 28, D_W); fillRR(315, 630, 70, 80, 26, D_L);
      nut(850, 1185, 1.1, 0.2, D_W);
      const w = 1 - ease.in(seg(t, ch(L, 3) - 0.2, VO_AT[L + 1])); ctx.save(); ctx.globalAlpha *= w; dMan(900, 1100, 360, D_G); ctx.restore();
      withFade(1 - seg(t, ch(L, 3) - 0.2, ch(L, 3)), () => text('NO PEANUTS', CX, 480, 80, 900, D_G, 'center', 0.1));
      dStamp(t > ch(L, 3) - 0.1 ? 'THEY GO QUIET' : 'WHEN THEY DRIFT', CX, 1320, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : ch(L, 1) - 0.1, 82, -0.04);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Rico', 90], ['Dana', 82], ['Marcus', 45], ['Eli', 28]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'jericho', who: 'Marcus', scenes: S };
})();
