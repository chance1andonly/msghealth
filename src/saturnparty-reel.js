// MsgHealth · saturnparty (June 1994: tens of thousands of Saturn owners come to the Spring Hill, Tennessee plant for a three day homecoming; budgets tighten, new designs lag, and GM drops the brand in 2009) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const car = (x, y, s = 1, col = D_W, win = '#000') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-110, -75], [-62, -150], [60, -150], [125, -75]], col); fillRR(-175, -90, 350, 70, 32, col); poly([[-84, -84], [-52, -134], [-6, -134], [-6, -84]], win); poly([[10, -84], [10, -134], [50, -134], [90, -84]], win); [-100, 105].forEach((wx) => { circle(wx, -20, 38, '#000'); ring(wx, -20, 38, col, 10); circle(wx, -20, 10, col); }); ctx.restore(); };
  const factory = (t, y = 900) => { fillRR(90, y - 240, 900, 240, 8, D_D); for (let i = 0; i < 4; i++) poly([[90 + i * 225, y - 240], [90 + i * 225, y - 350], [315 + i * 225, y - 240]], D_D); [800, 890].forEach((x) => { fillRR(x, y - 420, 52, 130, 6, D_G); for (let j = 0; j < 4; j++) { const p = (t * 0.35 + j / 4 + x) % 1; circle(x + 26 + p * 90, y - 440 - p * 120, 20 + p * 40, `rgba(255,255,255,${0.35 * (1 - p)})`); } }); for (let i = 0; i < 8; i++) fillRR(130 + i * 105, y - 180, 66, 70, 6, D_L); };
  const flags = (t, y) => { line(60, y, 1020, y, D_G, 5); for (let i = 0; i < 14; i++) { const x = 90 + i * 68, w = Math.sin(t * 3 + i) * 8; poly([[x - 26, y], [x + 26, y], [x + w, y + 54]], i % 2 ? D_W : D_G); } };
  const crowd = (t, y0, rows = 3, a = 1) => { for (let r = 0; r < rows; r++) for (let i = 0; i < 12; i++) dotPerson(72 + i * 86 + (r % 2) * 30, y0 + r * 74 + Math.sin(t * 4 + i * 1.7 + r) * 7, 96, r === rows - 1 ? D_W : r ? D_L : D_G); };
  const S = [
    { type: 'art', sfx: [[2, 'dthud', 0.22], [3, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('A CAR FACTORY');
      factory(t, 960); flags(t, 358); crowd(t, 1040);
      dStamp('28,000 PEOPLE', CX, 496, t, -0.4, 92, -0.05);
      dStamp(t > ch(L, 3) - 0.1 ? 'TO PARTY' : 'SHOWED UP', CX, 1330, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : -0.4, 100, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.2], [2, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('SPRING HILL, TN');
      fillRR(300, 400, 480, 400, 30, D_W); fillRR(300, 400, 480, 110, 30, D_G); text('JUNE', CX, 456, 62, 900, '#000', 'center', 0.18); dNum('1994', 660, 170, '#000');
      const k = ease.back(seg(t, ch(L, 2) - 0.2, ch(L, 2) + 0.2)); if (k > 0) { const y = lerp(760, 1010, clamp(k, 0, 1.1)); circle(CX, y - 20, 74, D_W); poly([[CX - 62, y + 18], [CX + 62, y + 18], [CX, y + 130]], D_W); circle(CX, y - 20, 28, '#000'); ellipse(CX, 1150, 130, 22, D_D); }
      dStamp('TENNESSEE', CX, 1320, t, ch(L, 3) - 0.05, 92, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.16], [4, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('SATURN'); ground();
      factory(t, 800);
      const k = pop(t, a + 0.1, 0.35); if (k > 0 && t < ch(L, 3) - 0.2) xf(CX, 960, clamp(k), 0, () => { fillRR(270, 850, 540, 230, 22, D_W); line(285, 865, CX, 990, '#000', 8); line(795, 865, CX, 990, '#000', 8); text('INVITED', CX, 1040, 60, 900, '#000', 'center', 0.14); });
      if (t >= ch(L, 3) - 0.2) for (let i = 0; i < 6; i++) { const p = ease.out(seg(t, ch(L, 3) - 0.2 + i * 0.1, ch(L, 3) + 0.7 + i * 0.1)); car(lerp(-300, 880 - (i % 3) * 340, p), i < 3 ? 1218 : 1040, i < 3 ? 0.9 : 0.78, i % 2 ? D_L : D_W); }
      dStamp('THE OWNERS', CX, 1320, t, ch(L, 1) - 0.05, 80, -0.04, true);
      if (t > ch(L, 4) - 0.1) { fillRR(40, 1250, 1000, 140, 10, '#000'); dStamp('THEY CAME', CX, 1320, t, ch(L, 4) - 0.1, 100, -0.05); }
    } },
    { type: 'art', sfx: [[2, 'dding', 0.18], [4, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('THE HOMECOMING');
      flags(t, 380); [0, 1, 2].forEach((i) => { const k = pop(t, ch(L, 2) - 0.2 + i * 0.18, 0.3); if (k > 0) xf(220 + i * 320, 570, clamp(k), 0, () => { fillRR(90 + i * 320, 490, 260, 160, 22, D_W); text('DAY', 220 + i * 320, 528, 36, 900, '#000', 'center', 0.16); text(String(i + 1), 220 + i * 320, 604, 90, 900, '#000', 'center', 0); }); });
      [270, 810].forEach((x) => { poly([[x - 190, 930], [x, 760], [x + 190, 930]], D_G); fillRR(x - 160, 930, 16, 120, 6, D_G); fillRR(x + 144, 930, 16, 120, 6, D_G); });
      crowd(t, 1000, 3);
      dStamp('FAMILY REUNION', CX, 1330, t, ch(L, 4) - 0.1, 76, -0.04, true);
    } },
    { type: 'art', sfx: [[0, 'dcount', 0.18], [2, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('SOLD IN 1994'); ground();
      const k = ease.out(seg(t, a, ch(L, 2) + 0.4)); dNum(Math.round(286000 * k).toLocaleString('en-US'), 560, 210);
      text('CARS', CX, 740, 100, 900, D_L, 'center', 0.18);
      for (let i = 0; i < 6; i++) { const q = pop(t, a + 0.15 + i * 0.22, 0.3); if (q > 0) car(200 + (i % 3) * 340, i < 3 ? 1000 : 1218, 0.82, i % 2 ? D_L : D_W); }
      dStamp('FLYING', CX, 1320, t, ch(L, 2) - 0.05, 100, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('THEN, GM'); ground();
      const sh = 0.95 - 0.42 * ease.inOut(seg(t, ch(L, 1) - 0.2, ch(L, 2) + 0.4));
      ctx.save(); ctx.translate(CX, 940); ctx.scale(sh, sh); ellipse(0, -170, 220, 200, D_W); poly([[-70, -340], [-120, -440], [120, -440], [70, -340]], D_W); line(-90, -350, 90, -350, '#000', 22); text('$', 0, -150, 220, 900, '#000', 'center', 0); ctx.restore();
      car(CX, 1218, 1.2, D_G); dDust(t, 300, 940, 480, 200, 22, 0.55, 14);
      dStamp('TIGHT MONEY', CX, 450, t, ch(L, 1) - 0.05, 82, -0.04);
      dStamp('GETTING OLD', CX, 1320, t, ch(L, 3) - 0.05, 90, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dwhooshsoft', 0.2], [3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('NEW DESIGNS');
      [640, 880].forEach((y) => line(0, y, W, y, D_D, 6)); ground();
      [0, 1, 2, 3].forEach((i) => { const x = ((t - a) * (520 + (i % 2) * 90) + Math.floor(i / 2) * 750 + (i % 2) * 330) % 1500 - 200, y = i % 2 ? 880 : 640; car(x, y, 0.9, D_W); [0, 1, 2].forEach((j) => line(x - 200 - j * 12, y - 40 - j * 34, x - 320 - j * 30, y - 40 - j * 34, D_G, 8)); });
      car(300, 1218, 1.1, D_G);
      dStamp('CAME SLOW', CX, 450 - 20, t, ch(L, 1) - 0.05, 70, -0.04);
      dStamp('LEFT BEHIND', CX, 1320, t, ch(L, 3) - 0.05, 90, -0.05);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('GENERAL MOTORS'); ground();
      dBig('2009', 560, t, a - 0.1, 320);
      fillRR(200, 760, 680, 250, 26, D_W); text('SATURN', CX, 892, 130, 900, '#000', 'center', 0.1); line(300, 1010, 300, 1218, D_G, 26); line(780, 1010, 780, 1218, D_G, 26);
      const k = ease.inOut(seg(t, ch(L, 2) - 0.15, ch(L, 2) + 0.35)); if (k > 0) { line(180, 740, lerp(180, 900, k), lerp(740, 1030, k), D_K, 40); line(180, 740, lerp(180, 900, k), lerp(740, 1030, k), D_G, 20); }
      dStamp('SHUT IT DOWN', CX, 1320, t, ch(L, 2) - 0.05, 84, -0.04, true);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('THE PARTY LOT'); factoryDark(); ground();
      for (let i = 0; i < 6; i++) { line(90 + i * 180, 1080, 40 + i * 200, 1200, D_D, 8); }
      const x = lerp(-100, 1150, seg(t, a, a + 3.2)), y = 1150 - Math.abs(Math.sin(t * 5)) * 60; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 5); for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(0, 0, 60, 18 + i * 4, i * 0.7, 0, Math.PI * 2); ctx.strokeStyle = D_G; ctx.lineWidth = 4; ctx.stroke(); } ctx.restore();
      dStamp('FANS LIKE THAT', CX, 450, t, ch(L, 1) - 0.1, 70, -0.04, true);
      dStamp('GONE.', CX, 1320, t, ch(L, 2) - 0.05, 130, -0.05);
    } },
    { type: 'art', sfx: [[3, 'dwhooshsoft', 0.18], [4, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('YOUR REGULARS');
      for (let i = 0; i < 12; i++) { const x = 180 + (i % 4) * 240, y = 620 + Math.floor(i / 4) * 240, e = pop(t, a + 0.05 + i * 0.05, 0.3); if (e <= 0) continue; const order = [5, 2, 9, 7, 0, 11, 3, 8].indexOf(i), gone = order >= 0 && t > ch(L, 2) - 0.1 + order * 0.2; if (gone) { ring(x, y - 20, 70, D_D, 6); text('?', x, y - 14, 70, 900, D_G, 'center', 0); } else xf(x, y, clamp(e), 0, () => dotPerson(x, y, 190, D_W)); }
      dStamp('THAT CROWD', CX, 410, t, ch(L, 1) - 0.05, 66, -0.04, true);
      dStamp('THEY STOP COMING', CX, 1320, t, ch(L, 4) - 0.1, 70, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], rows: [['Ava', 91], ['Marcus', 84], ['Tasha', 44], ['Jordan', 30]], msg: ['Been a while.', 'Want your usual spot?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  function factoryDark() { fillRR(90, 760, 900, 240, 8, '#222'); for (let i = 0; i < 4; i++) poly([[90 + i * 225, 760], [90 + i * 225, 650], [315 + i * 225, 760]], '#222'); for (let i = 0; i < 8; i++) fillRR(130 + i * 105, 820, 66, 70, 6, '#0a0a0a'); }
  window.REEL = { name: 'saturnparty', who: 'Marcus', scenes: S };
})();
