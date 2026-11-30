// MsgHealth · beanboots (around 1912, Maine: 90 of L.L. Bean's first 100 pairs come back with the stitching torn through the rubber; he refunds them, borrows from family and rebuilds the boot with triple stitching) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  // a lace-up boot, sole on y = 0, toe to the right, about 420 wide at s = 1; gap pulls the rubber bottom away
  const boot = (x, y, s = 1, col = D_W, o = {}) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const gap = o.gap || 0;
    poly([[-170, -420], [-10, -420], [10, -230], [110, -170], [190, -140], [205, -80], [-185, -80]], col);
    ctx.save(); ctx.translate(gap * 20, gap * 110); ctx.rotate(gap * 0.12); fillRR(-195, -90, 415, 90, 34, o.sole || D_G); for (let i = 0; i < 9; i++) fillRR(-175 + i * 44, -14, 24, 14, 4, '#000'); ctx.restore();
    if (!o.plain) { line(-165, -396, -18, -396, '#000', 12); for (let i = 0; i < 5; i++) { const ly = -370 + i * 36; line(-45 + i * 6, ly, 5 + i * 8, ly + 18, '#000', 9); line(5 + i * 8, ly, -45 + i * 6, ly + 18, '#000', 9); } }
    ctx.restore(); };
  const tree = (x, y, s, col = D_D) => { fillRR(x - 12 * s, y - 60 * s, 24 * s, 60 * s, 4, col); [0, 1, 2].forEach((i) => poly([[x - (120 - i * 25) * s, y - (50 + i * 85) * s], [x, y - (200 + i * 85) * s], [x + (120 - i * 25) * s, y - (50 + i * 85) * s]], col)); };
  const bill = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-90, -48, 180, 96, 8, D_W); strokeRR(-76, -35, 152, 70, 6, '#000', 4); circle(0, 0, 28, '#000'); text('$', 0, 2, 40, 900, D_W, 'center', 0); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[2, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('FIRST ORDERS');
      const k = seg(t, ch(L, 2) - 0.15, ch(L, 3) + 0.35), n = Math.round(90 * k);
      for (let i = 0; i < 100; i++) { const q = (i * 37) % 100, x = 108 + (q % 10) * 96, y = 560 + Math.floor(q / 10) * 66, bad = i < n; boot(x, y, 0.14, bad ? D_D : D_W, { plain: true, sole: bad ? D_D : D_G, gap: bad ? 0.55 : 0 }); if (bad) { line(x - 20, y - 48, x + 22, y - 6, D_W, 6); line(x + 22, y - 48, x - 20, y - 6, D_W, 6); } }
      dStamp('100 PAIRS SOLD', CX, 420, t, -0.4, 70, -0.03, true);
      dStamp(t > ch(L, 2) - 0.1 ? `${Math.max(1, n)} CAME BACK` : 'HIS NEW BOOT', CX, 1300, t, t > ch(L, 2) - 0.1 ? ch(L, 2) - 0.1 : -0.4, 100, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.18], [3, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('MAINE'); ground();
      [[110, 0.9], [270, 0.65], [840, 0.75], [990, 1]].forEach(([x, s]) => tree(x, 1218, s));
      dBig('1912', 520, t, ch(L, 1) - 0.1, 300);
      const k = ease.out(seg(t, ch(L, 2) - 0.2, ch(L, 2) + 0.3)); if (k > 0) withFade(k, () => { dMan(CX, 1215, 420, D_W); fillRR(CX - 66, 835, 132, 26, 10, D_W); fillRR(CX - 44, 800, 88, 44, 14, D_W); boot(CX + 160, 1060, 0.34, D_L); });
      dStamp('L.L. BEAN', CX, 1300, t, ch(L, 3) - 0.05, 96, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dglitch', 0.14], [3, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('THE PROBLEM');
      const g = ease.inOut(seg(t, ch(L, 2) - 0.2, ch(L, 3) + 0.3));
      boot(CX, 1050, 1.22, D_W, { gap: g });
      for (let i = 0; i < 9; i++) { const x = 325 + i * 51, snap = t > ch(L, 1) - 0.1 + i * 0.09; if (!snap) line(x, 934, x + 24, 934, '#000', 10); else { line(x, 934, x + 10, 916 - (i % 2) * 12, '#000', 8); line(x + 16, 942 + g * 14, x + 28, 954 + g * 26, '#000', 8); } }
      dStamp('STITCHING TORE', CX, 440, t - 0, ch(L, 1) - 0.05, 78, -0.05, true);
      dStamp('BOTTOMS OFF', CX, 1320, t, ch(L, 3) - 0.05, 96, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.12], [4, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('HIS CUSTOMERS'); ground();
      for (let i = 0; i < 46; i++) { const x = hash(i) * W, y = 360 + ((hash(i + 40) * 760 + (t - a) * 620) % 760); line(x, y, x - 12, y + 40, 'rgba(255,255,255,0.35)', 5); }
      [230, 540, 850].forEach((x, i) => { const e = pop(t, a + 0.1 + i * 0.18, 0.3); if (e <= 0) return; const mad = t > ch(L, 4) - 0.2; xf(x, 900, clamp(e), 0, () => { dMan(x, 1150, 400, D_W, { arms: mad ? 'up' : 'down', run: t * 6 }); line(x - 30, 780, x - 8, 794, '#000', 7); line(x + 30, 780, x + 8, 794, '#000', 7); }); ellipse(x - 50, 1190, 60, 16, D_G); ellipse(x + 50, 1190, 60, 16, D_G); const d = ((t - a) * 1.4 + i * 0.3) % 1; circle(x + 62, 1120 + d * 70, 9, D_L); });
      dStamp('WET SOCKS', CX, 450, t, ch(L, 2) - 0.05, 96, -0.05);
      dStamp('NOT HAPPY', CX, 1305, t, ch(L, 4) - 0.1, 92, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dcheck', 0.2], [3, 'dcash', 0.16]], draw(t, a, c, L) {
      dHead('HIS PROMISE'); ground();
      fillRR(190, 410, 700, 230, 22, D_W); strokeRR(212, 432, 656, 186, 14, '#000', 5); text('MONEY BACK', CX, 500, 80, 900, '#000', 'center', 0.04); text('GUARANTEE', CX, 580, 62, 900, '#000', 'center', 0.2);
      dMan(170, 1215, 330, D_W);
      [610, 780, 950].forEach((x, i) => dMan(x, 1215, 300, D_G));
      for (let i = 0; i < 9; i++) { const p = seg(t, ch(L, 2) - 0.5 + i * 0.17, ch(L, 2) + 0.35 + i * 0.17); if (p <= 0) continue; const tx = 610 + (i % 3) * 170; bill(lerp(220, tx, ease.inOut(p)), lerp(960, 830 - Math.floor(i / 3) * 30, ease.inOut(p)) - Math.sin(p * Math.PI) * 150, 0.7, Math.sin(i * 3) * 0.3 * p); }
      dStamp('HE PAID UP', CX, 1300, t, ch(L, 3) - 0.05, 96, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.12], [4, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('ROUND TWO');
      if (t < ch(L, 2) - 0.15) { ground(); [180, 330, 480].forEach((x, i) => dMan(x, 1215, 330 - i * 30, D_G)); dMan(880, 1215, 380, D_W); const p = ease.inOut(seg(t, a + 0.2, ch(L, 2) - 0.25)); bill(lerp(400, 820, p), 760 - Math.sin(p * Math.PI) * 150, 1.1, -0.1); dStamp('BORROWED', CX, 1300, t, ch(L, 0) + 0.15, 96, -0.04, true); }
      else { boot(CX, 1100, 1.32, D_W, { sole: D_L }); [0, 1, 2].forEach((r) => { const k = ease.inOut(seg(t, ch(L, 4) - 0.7 + r * 0.38, ch(L, 4) - 0.25 + r * 0.38)); for (let i = 0; i < Math.round(16 * k); i++) { const x = 308 + i * 31; line(x, 954 + r * 28, x + 16, 954 + r * 28, '#000', 9); } }); dStamp('NEW BOOT', CX, 440, t, ch(L, 2) - 0.1, 84, -0.05); dStamp('TRIPLE STITCHED', CX, 1320, t, ch(L, 4) - 0.1, 82, -0.04); }
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.22], [3, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('TODAY');
      dBig('100+', 520, t, ch(L, 1) - 0.15, 300); text('YEARS LATER', CX, 710, 64, 900, D_L, 'center', 0.18);
      line(110, 1160, 970, 1160, D_W, 18); boot(330, 1150, 0.72, D_W); boot(760, 1150, 0.72, D_W);
      dStamp('STILL SOLD', CX, 1300, t, ch(L, 3) - 0.05, 96, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dding', 0.14], [5, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('YOUR CHAIR');
      [['UNHAPPY', 560, a + 0.1], ['WENT QUIET', 850, ch(L, 2) - 0.15]].forEach(([s, y, at], i) => { const e = pop(t, at, 0.35); if (e <= 0) return; xf(CX, y, clamp(e), 0, () => { fillRR(120, y - 110, 840, 220, 30, D_K); strokeRR(120, y - 110, 840, 220, 30, D_W, 5); dotPerson(240, y - 8, 150, i ? D_G : D_W); text(s, 360, y + 4, 68, 900, D_W, 'left', 0.04); }); const m = pop(t, ch(L, 4) + 0.1 + i * 0.25, 0.3); if (m > 0) xf(860, y - 100, clamp(m), 0, () => { env(790, y - 150, 150, 96, D_W); circle(940, y - 150, 24, D_W); text('1', 940, y - 148, 30, 900, '#000', 'center', 0); }); });
      dStamp('FOLLOW UP', CX, 1295, t, ch(L, 5) - 0.15, 96, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], rows: [['Nia', 93], ['Chris', 80], ['Devon', 41], ['Mia', 28]], msg: ['Hey, it’s been a bit.', 'Want to get back in?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'beanboots', who: 'Devon', scenes: S };
})();
