// MsgHealth · gorilla (Pennsylvania, 1966: school kids trade 5.4 million trading stamps for two gorillas) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  // a gorilla standing on its knuckles, feet at (x, y), about 380 wide at s = 1
  const gorilla = (x, y, s = 1, dir = 1, beat = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
    const F = '#6e6e6e', F2 = '#585858', SK = '#c4c4c4';
    fillRR(-105, -130, 80, 130, 34, F2); fillRR(35, -130, 80, 130, 34, F2);
    ellipse(0, -235, 155, 150, F); ellipse(8, -205, 85, 88, '#8a8a8a');
    line(-120, -290, -168, -52 - beat, F2, 76); line(125, -290, 172, -52, F2, 76); circle(-170, -38 - beat, 38, F2); circle(174, -38, 38, F2);
    ellipse(20, -418, 82, 100, F); circle(20, -388, 82, F);
    circle(-62, -400, 24, F2); circle(102, -400, 24, F2);
    ellipse(22, -372, 60, 64, SK); fillRR(-38, -418, 122, 24, 12, '#2a2a2a');
    circle(-2, -386, 9, '#000'); circle(48, -386, 9, '#000');
    ellipse(10, -350, 8, 11, '#222', 0.5); ellipse(36, -350, 8, 11, '#222', -0.5);
    line(-4, -322, 50, -322, '#222', 8); ctx.restore(); };
  // a trading stamp with perforated edges
  const stamp = (x, y, s = 1, rot = 0, label = '1') => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-90, -110, 180, 220, 4, D_W);
    for (let i = 0; i <= 6; i++) { circle(-90 + i * 30, -110, 9, '#000'); circle(-90 + i * 30, 110, 9, '#000'); } for (let i = 1; i < 7; i++) { circle(-90, -110 + i * 220 / 7, 9, '#000'); circle(90, -110 + i * 220 / 7, 9, '#000'); }
    fillRR(-66, -86, 132, 172, 8, '#2e2e2e'); text(label, 0, -10, 96, 900, D_W, 'center', 0); text('STAMP', 0, 58, 30, 800, D_L, 'center', 0.14); ctx.restore(); };
  const rain = (t, n, a = 0.5) => withFade(a, () => { for (let i = 0; i < n; i++) { const x = 80 + hash(i) * 920, y = 380 + ((hash(i + 40) * 860 + t * (90 + hash(i + 8) * 120)) % 860); stamp(x, y, 0.28, (hash(i + 3) - 0.5) * 0.9 + Math.sin(t * 2 + i) * 0.15); } });
  const house = (x, y, s, on) => { const col = on ? D_W : '#333'; poly([[x - 70 * s, y - 70 * s], [x, y - 135 * s], [x + 70 * s, y - 70 * s]], col); fillRR(x - 56 * s, y - 76 * s, 112 * s, 96 * s, 6, col); fillRR(x - 16 * s, y - 30 * s, 32 * s, 50 * s, 4, '#000'); };
  const store = () => { fillRR(560, 520, 470, 700, 12, '#262626'); strokeRR(560, 520, 470, 700, 12, D_G, 5); fillRR(590, 560, 410, 110, 10, D_W); text('GROCERY', 795, 618, 70, 900, '#000', 'center', 0.08);
    for (let i = 0; i < 6; i++) poly([[560 + i * 78.3, 700], [638.3 + i * 78.3, 700], [618 + i * 78.3, 790], [580 + i * 78.3, 790]], i % 2 ? '#777' : D_W); fillRR(690, 850, 220, 370, 8, '#e8e8e8'); line(800, 850, 800, 1220, '#999', 5); };
  const S = [
    { type: 'art', sfx: [[1, 'dimpact', 0.28], [3, 'dcash', 0.2]], draw(t, a, c, L) {
      dHead('PENNSYLVANIA · 1966'); rain(t, 16, 0.42); line(0, 1215, W, 1215, D_D, 8);
      const bounce = Math.abs(Math.sin(t * 5)) * 26;
      gorilla(310, 1213, 0.98, 1, bounce); gorilla(775, 1213, 0.98, -1, 26 - bounce);
      dStamp('2 GORILLAS', CX, 520, t, -0.4, 118, -0.05);
      dStamp('PAID IN STAMPS', CX, 1318, t, ch(L, 3) - 0.05, 76, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dimpact', 0.24], [5, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('THE LOYALTY PERK');
      const k = pop(t, a - 0.1, 0.35); if (k > 0) xf(280, 800, clamp(k), 0, () => { circle(280, 800, 175, D_W); ring(280, 800, 145, '#000', 8); text('10¢', 280, 806, 140, 900, '#000', 'center', -0.02); });
      const go = ease.inOut(seg(t, ch(L, 4) - 0.1, ch(L, 4) + 0.35));
      if (go > 0) { line(490, 800, 490 + 120 * go, 800, D_W, 24); if (go > 0.9) poly([[605, 755], [665, 800], [605, 845]], D_W); }
      const s = pop(t, ch(L, 3) - 0.1, 0.4); if (s > 0) stamp(835, 800, 1.55 * clamp(s, 0, 1.15), 0.08 + Math.sin(t * 3) * 0.03);
      dStamp('S&H GREEN STAMPS', CX, 470, t, ch(L, 3), 66, -0.04, true);
      dStamp('1 STAMP PER DIME', CX, 1300, t, ch(L, 5), 68, -0.04);
    } },
    { type: 'art', sfx: [[1, 'tap', 0.2], [3, 'dwhooshsoft', 0.22], [4, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('THE BOOK');
      const prizes = seg(t, ch(L, 3) - 0.1, ch(L, 3) + 0.25);
      ctx.save(); ctx.translate(0, -90 * prizes);
      fillRR(130, 520, 400, 520, 18, '#e9e9e9'); fillRR(550, 520, 400, 520, 18, '#e9e9e9'); line(540, 520, 540, 1040, D_G, 10);
      for (let i = 0; i < 32; i++) { const pg = Math.floor(i / 16), col = i % 4, row = Math.floor((i % 16) / 4), x = 185 + pg * 420 + col * 97, y = 595 + row * 124; strokeRR(x - 40, y - 52, 80, 104, 4, '#bbb', 3); const e = pop(t, a + 0.15 + i * 0.065, 0.2); if (e > 0) stamp(x, y, 0.42 * clamp(e, 0, 1.2), (hash(i) - 0.5) * 0.18); }
      ctx.restore();
      if (prizes > 0) { const y = 1190; withFade(prizes, () => {
        fillRR(150, y - 90, 230, 150, 50, D_W); fillRR(200, y - 112, 45, 30, 6, D_G); fillRR(280, y - 112, 45, 30, 6, D_G); circle(350, y - 10, 14, '#000');
        poly([[495, y - 110], [605, y - 110], [645, y - 20], [455, y - 20]], D_L); line(550, y - 20, 550, y + 55, D_W, 16); fillRR(495, y + 45, 110, 18, 8, D_W);
        fillRR(710, y - 90, 220, 150, 18, D_G); circle(775, y - 15, 42, '#000'); ring(775, y - 15, 42, D_W, 7); fillRR(845, y - 55, 55, 16, 8, D_W); fillRR(845, y - 20, 55, 16, 8, D_W); }); }
      dStamp('TRADE IT IN', CX, 1330, t, ch(L, 3) + 0.15, 74, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dcount', 0.18], [2, 'dimpact', 0.3]], draw(t, a, c, L) {
      dHead('THE KIDS · 1966'); line(0, 1215, W, 1215, D_D, 8);
      const n = ease.out(seg(t, a + 0.2, ch(L, 2) + 0.35)), v = n >= 1 ? 5400000 : Math.round(5400000 * n / 100000) * 100000;
      fillRR(90, 420, 900, 260, 36, '#000'); strokeRR(90, 420, 900, 260, 36, D_W, 7); dNum(v.toLocaleString(), 525, 160);
      withFade(1, () => text('STAMPS', CX, 630, 52, 900, D_L, 'center', 0.2));
      const g = pop(t, ch(L, 3) - 0.1, 0.4);
      for (let i = 0; i < 5; i++) { const x = 190 + i * 175; if (g <= 0) dMan(x, 1213, 330 + (i % 2) * 50, [D_W, D_L, D_G][i % 3], { arms: t > ch(L, 1) ? 'up' : undefined, run: Math.sin(t * 6 + i) * 0.25 }); }
      if (g > 0) { gorilla(320, 1213, 0.82 * clamp(g, 0, 1.1), 1, Math.abs(Math.sin(t * 5)) * 24); gorilla(765, 1213, 0.82 * clamp(g, 0, 1.1), -1); }
      dStamp('SOLD', CX, 1318, t, ch(L, 3) + 0.2, 96, -0.06);
    } },
    { type: 'art', sfx: [[1, 'whoosh', 0.18], [2, 'dimpact', 0.24], [3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('AT ITS PEAK'); line(0, 1160, W, 1160, D_D, 8);
      const p = ease.out(seg(t, ch(L, 1) - 0.1, ch(L, 2) + 0.4)), q = ease.out(seg(t, ch(L, 3) - 0.25, ch(L, 3) + 0.25));
      for (let i = 0; i < Math.round(11 * p); i++) stamp(790 + (hash(i) - 0.5) * 26, 1100 - i * 55, 0.72, (hash(i + 5) - 0.5) * 0.12);
      for (let i = 0; i < Math.round(4 * q); i++) stamp(290 + (hash(i + 20) - 0.5) * 26, 1100 - i * 55, 0.72, (hash(i + 25) - 0.5) * 0.12);
      text('STORE PERK', 790, 1215, 46, 900, D_W, 'center', 0.06); withFade(dIn(t, ch(L, 3) - 0.3), () => text('POST OFFICE', 290, 1215, 46, 900, D_G, 'center', 0.06));
      dStamp('MORE THAN THE MAIL', CX, 1320, t, ch(L, 3) + 0.2, 66, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dimpact', 0.26], [2, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('ACROSS AMERICA');
      dBig('8 IN 10', 550, t, ch(L, 0) - 0.15, 230);
      for (let i = 0; i < 10; i++) { const x = 180 + (i % 5) * 180, y = 890 + Math.floor(i / 5) * 230, e = pop(t, a + 0.05 + i * 0.05, 0.25); if (e > 0) house(x, y, clamp(e, 0, 1.1) * 1.05, i < 8 && t > ch(L, 1) - 0.2 + i * 0.11); }
      dStamp('SAVING STAMPS', CX, 1315, t, ch(L, 2), 78, -0.04);
    } },
    { type: 'art', sfx: [[1, 'whoosh', 0.18], [3, 'dimpact', 0.26]], draw(t, a, c, L) {
      dHead('THE REAL TRICK'); line(0, 1220, W, 1220, D_D, 8); store();
      for (let i = 0; i < 4; i++) { const p = ((t - a) * 0.5 + i * 0.25) % 1, x = lerp(-90, 800, p); withFade(1 - seg(p, 0.86, 1), () => dMan(x, 1218, 330, [D_W, D_L, D_G][i % 3], { run: t * 9 + i })); }
      dStamp('SAME STORE', 330, 520, t, ch(L, 2), 76, -0.06, true);
      dStamp('AGAIN. AGAIN.', 330, 660, t, ch(L, 3), 60, 0.04);
      dStamp('THEY CAME BACK', CX, 1320, t, ch(L, 3) + 0.25, 72, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.22], [3, 'dding', 0.18], [5, 'dmsg', 0.22]], draw(t, a, c, L) {
      dHead('YOUR REGULARS');
      if (t < ch(L, 3) - 0.1) { gorilla(CX, 1180, 1.3, 1, Math.abs(Math.sin(t * 5)) * 22); const x = dIn(t, ch(L, 2) - 0.05, 0.25); if (x > 0) { line(220, 480, lerp(220, 860, x), lerp(480, 1160, x), D_W, 34); line(860, 480, lerp(860, 220, x), lerp(480, 1160, x), D_W, 34); }
        dStamp('NOT NEEDED', CX, 1315, t, ch(L, 2) + 0.15, 84, -0.05); }
      else { const r = pop(t, ch(L, 3) - 0.2, 0.35); if (r > 0) xf(CX, 620, clamp(r), 0, () => { fillRR(150, 500, 780, 240, 40, D_W); text('A REASON', CX, 580, 96, 900, '#000', 'center', 0.02); text('to come back', CX, 680, 54, 700, '#333', 'center', 0); });
        const n = pop(t, ch(L, 5) - 0.1, 0.35); if (n > 0) { xf(CX, 990, clamp(n), 0, () => { fillRR(150, 840, 780, 300, 50, '#1e1e1e'); strokeRR(150, 840, 780, 300, 50, D_W, 7); dotPerson(250, 940, 110, D_W); text('A NUDGE', 590, 925, 96, 900, D_W, 'center', 0.02); fillRR(215, 1010, 650, 90, 45, D_W); text('your usual spot is open', CX, 1058, 44, 800, '#000', 'center', 0); }); }
        dStamp('THAT IS ALL', CX, 1318, t, ch(L, 5) + 0.35, 76, -0.04); }
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.22]], msg: ['Been a while.', 'Want your usual spot?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'gorilla', who: 'Marcus', scenes: S };
})();
