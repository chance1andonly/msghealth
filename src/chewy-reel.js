// MsgHealth · chewy (June 2022: a woman tries to return an unopened bag of dog food after her dog dies; refund, donate it, then flowers) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const paw = (x, y, s, col) => { ellipse(x, y + 14 * s, 34 * s, 28 * s, col); [[-40, -22], [-14, -42], [16, -42], [42, -22]].forEach(([dx, dy]) => circle(x + dx * s, y + dy * s, 14 * s, col)); };
  // sealed bag of dog food, bottom centre at (x, y), about 330 x 470 at s = 1
  const bag = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    poly([[-165, 0], [-150, -430], [150, -430], [165, 0]], D_W); fillRR(-155, -475, 310, 55, 8, D_L); for (let i = 0; i < 12; i++) line(-140 + i * 25.5, -468, -140 + i * 25.5, -430, '#777', 5);
    fillRR(-125, -385, 250, 80, 12, '#000'); text('DOG FOOD', 0, -343, 38, 900, D_W, 'center', 0.02); paw(0, -170, 1.5, '#000'); ctx.restore(); };
  const bowl = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-140, 0], [-100, -90], [100, -90], [140, 0]], D_L); ellipse(0, -90, 100, 22, '#222'); ring(0, -90, 1, D_L, 1); text('GUS', 0, -36, 48, 900, '#000', 'center', 0.12); ctx.restore(); };
  // sitting dog, feet at (x, y), about 300 tall at s = 1
  const dog = (x, y, s = 1, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ellipse(0, -90, 92, 100, col); line(-35, -110, -35, -8, col, 36); line(35, -110, 35, -8, col, 36); line(70, -40, 150, -100, col, 24);
    circle(0, -225, 75, col); ellipse(-76, -220, 28, 70, '#999', 0.35); ellipse(76, -220, 28, 70, '#999', -0.35); circle(-26, -240, 9, '#000'); circle(26, -240, 9, '#000'); ellipse(0, -202, 18, 13, '#000'); fillRR(-60, -166, 120, 22, 10, '#555'); ctx.restore(); };
  // woman: dMan with long hair
  const woman = (x, y, h, col = D_W, o = {}) => { fillRR(x - h * 0.17, y - h * 1.01, h * 0.34, h * 0.36, h * 0.15, '#777'); dMan(x, y, h, col, o); };
  const rep = (x, y, h, col = D_L, o = {}) => { dMan(x, y, h, col, o); const u = h / 100; ctx.beginPath(); ctx.arc(x, y - 87 * u, 16 * u, Math.PI, Math.PI * 2); ctx.strokeStyle = '#666'; ctx.lineWidth = 4 * u; ctx.stroke(); fillRR(x - 20 * u, y - 91 * u, 8 * u, 14 * u, 3 * u, '#666'); fillRR(x + 12 * u, y - 91 * u, 8 * u, 14 * u, 3 * u, '#666'); line(x - 16 * u, y - 80 * u, x - 4 * u, y - 76 * u, '#666', 3 * u); };
  const heart = (x, y, s, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 60); ctx.bezierCurveTo(-110, -10, -70, -100, 0, -45); ctx.bezierCurveTo(70, -100, 110, -10, 0, 60); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); };
  const flower = (x, y, r, k, col = D_W) => { if (k <= 0) return; const q = clamp(k, 0, 1.15); for (let i = 0; i < 6; i++) { const g = i * Math.PI / 3 + x; circle(x + Math.cos(g) * r * 0.72 * q, y + Math.sin(g) * r * 0.72 * q, r * 0.52 * q, col); } circle(x, y, r * 0.42 * q, '#555'); };
  const door = (x, y) => { fillRR(x - 200, y - 740, 400, 740, 10, '#222'); strokeRR(x - 200, y - 740, 400, 740, 10, D_W, 12); fillRR(x - 140, y - 670, 280, 230, 8, '#111'); strokeRR(x - 140, y - 670, 280, 230, 8, D_D, 6); circle(x - 140, y - 340, 24, D_W); };
  const waves = (t, x, y, a0, a1, n = 3) => { for (let i = 0; i < n; i++) { const p = (t * 1.2 + i / n) % 1; ctx.beginPath(); ctx.arc(x, y, 30 + p * 150, a0, a1); ctx.strokeStyle = `rgba(255,255,255,${1 - p})`; ctx.lineWidth = 11; ctx.stroke(); } };
  const chair = (x, y, s = 1, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-110, -330, 70, 220, 28, col); fillRR(-115, -160, 250, 64, 28, col); line(10, -100, 10, -20, D_G, 34); fillRR(-90, -30, 200, 30, 14, D_G); line(110, -150, 180, -60, D_G, 22); fillRR(40, -215, 110, 26, 13, D_L); fillRR(-130, -400, 90, 52, 24, col); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('ONE BAG OF DOG FOOD'); ground();
      const gone = ease.inOut(seg(t, ch(L, 0) + 0.35, ch(L, 1) + 0.3));
      withFade(1 - 0.82 * gone, () => dog(300, 1130, 1.25));
      bowl(300, 1216, 1.15); bag(770, 1216, 1.15);
      const r = dIn(t, ch(L, 2) - 0.1, 0.45); if (r > 0) { ctx.beginPath(); ctx.arc(770, 596, 70, Math.PI * 0.1, Math.PI * (0.1 - 1.35 * r), true); ctx.strokeStyle = D_W; ctx.lineWidth = 26; ctx.stroke(); if (r > 0.9) poly([[665, 568], [718, 536], [728, 604]], D_W); }
      dStamp('HER DOG DIED', CX, 445, t, -0.4, 82, -0.04);
      dStamp('SHE TRIED TO RETURN IT', CX, 1320, t, ch(L, 2) - 0.05, 56, -0.03, true);
    } },
    { type: 'art', sfx: [[2, 'dimpact', 0.22]], draw(t, a, c, L) {
      dHead('THE BAG'); ground();
      fillRR(300, 400, 480, 230, 28, D_W); fillRR(300, 400, 480, 70, 28, D_G); text('JUNE', CX, 440, 46, 900, '#000', 'center', 0.18); dNum('2022', 552, 128, '#000');
      bag(CX, 1216, 1.12);
      const u = dIn(t, ch(L, 2) - 0.1, 0.3); if (u > 0) withFade(u, () => { fillRR(330, 690, 420, 40, 8, D_G); circle(CX, 710, 44, D_W); ring(CX, 710, 44, '#000', 8); line(520, 710, 536, 728, '#000', 10); line(536, 728, 566, 692, '#000', 10); });
      dStamp('NEVER OPENED', CX, 1320, t, ch(L, 2) - 0.05, 80, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dmsg', 0.16]], draw(t, a, c, L) {
      dHead('SHE REACHES OUT'); ground();
      woman(230, 1218, 480, D_W); fillRR(330, 855, 62, 105, 14, '#111'); strokeRR(330, 855, 62, 105, 14, D_W, 5);
      rep(850, 1218, 480, D_L);
      const p = (t * 0.9) % 1; for (let i = 0; i < 5; i++) circle(430 + 62 * i + 40 * p, 905 - Math.sin((i + p) / 5 * Math.PI) * 120, 11, `rgba(255,255,255,${0.35 + 0.1 * i})`);
      const k = pop(t, ch(L, 1) - 0.15, 0.4); if (k > 0) bag(465, 735, 0.52 * clamp(k, 0, 1.12));
      dStamp('CHEWY', 810, 520, t, ch(L, 0) + 0.2, 84, 0.06, true);
      dStamp('CAN IT GO BACK?', CX, 1320, t, ch(L, 1) - 0.05, 68, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.22], [2, 'dwhooshsoft', 0.2]], draw(t, a, c, L) {
      const move = t > ch(L, 2) - 0.15;
      dHead("CHEWY'S ANSWER"); ground();
      if (!move) { const k = pop(t, a + 0.05, 0.4); xf(CX, 800, clamp(k), 0, () => { fillRR(270, 410, 540, 760, 24, D_W); for (let i = 0; i < 4; i++) fillRR(340, 500 + i * 70, 400 - (i % 2) * 110, 24, 10, '#bbb'); line(340, 830, 740, 830, '#000', 6); text('$', CX, 1000, 210, 900, '#000', 'center', 0); });
        dStamp('FULL REFUND', CX, 840, t, ch(L, 1) - 0.05, 90, -0.09, true); }
      else { fillRR(560, 700, 440, 520, 8, '#2a2a2a'); strokeRR(560, 700, 440, 520, 8, D_W, 9); poly([[525, 710], [780, 500], [1035, 710]], D_G); fillRR(590, 745, 380, 100, 12, D_W); text('SHELTER', 780, 798, 62, 900, '#000', 'center', 0.08); fillRR(700, 960, 160, 260, 8, '#000');
        dog(900, 1216, 0.55, D_L); dog(660, 1216, 0.45, D_G);
        const g = ease.inOut(seg(t, ch(L, 2) - 0.1, ch(L, 3) + 0.4)); bag(lerp(270, 430, g), 1216, 0.62); woman(lerp(120, 250, g), 1218, 390, D_W, { run: g < 1 ? t * 8 : 0 }); }
      dStamp(move ? 'DONATE THE FOOD' : 'MONEY BACK', CX, 1320, t, move ? ch(L, 2) - 0.1 : ch(L, 1) + 0.25, 70, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dknock', 0.22]], draw(t, a, c, L) {
      dHead('THEN, AT HER PLACE'); ground();
      door(330, 1218);
      const g = ease.out(seg(t, a - 0.1, ch(L, 1) + 0.25)), x = lerp(1150, 720, g);
      dMan(x, 1218, 500, D_L, { run: g < 1 ? t * 9 : 0 }); fillRR(x - 230, 800, 190, 300, 14, D_W); line(x - 135, 800, x - 135, 1100, '#999', 16); line(x - 230, 950, x - 40, 950, '#999', 16);
      if (t > ch(L, 1) - 0.1) waves(t, 395, 800, -0.7, 0.7);
      dStamp('A DELIVERY', CX, 1320, t, ch(L, 0) + 0.35, 90, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.2], [2, 'dimpact', 0.18]], draw(t, a, c, L) {
      dHead('INSIDE THE BOX');
      const heads = [[330, 690, 92], [540, 615, 105], [750, 690, 92], [425, 825, 85], [655, 825, 85], [540, 760, 75]];
      heads.forEach(([x, y]) => line(CX, 1180, x, y, D_G, 16));
      heads.forEach(([x, y, r], i) => flower(x, y, r, pop(t, a - 0.12 + i * 0.07, 0.4), i % 2 ? D_L : D_W));
      poly([[400, 940], [680, 940], [590, 1225], [490, 1225]], '#333'); line(432, 1040, 648, 1040, D_W, 18);
      const k = pop(t, ch(L, 1) - 0.1, 0.4); if (k > 0) xf(795, 1090, clamp(k), -0.1, () => { fillRR(630, 950, 330, 260, 16, D_W); strokeRR(630, 950, 330, 260, 16, '#000', 7); for (let i = 0; i < 3; i++) fillRR(665, 990 + i * 42, 260 - i * 40, 16, 8, '#aaa'); const s = seg(t, ch(L, 2) - 0.1, ch(L, 3) + 0.4); let px = 690, py = 1155; for (let i = 1; i <= Math.floor(26 * s); i++) { const nx = 690 + i * 8.5, ny = 1155 + Math.sin(i * 1.5) * 24 * (1 - i / 40); line(px, py, nx, ny, '#000', 7); px = nx; py = ny; } });
      dStamp('FLOWERS', CX, 425, t, a - 0.05, 80, -0.05);
      dStamp('SIGNED BY THE REP', CX, 1320, t, ch(L, 2) - 0.05, 68, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dcount', 0.16], [2, 'dimpact', 0.28]], draw(t, a, c, L) {
      dHead('HER POST');
      for (let i = 0; i < 18; i++) { const p = ((t - a) * (0.22 + hash(i) * 0.2) + hash(i + 30)) % 1; withFade(0.75 * (1 - p), () => heart(110 + hash(i + 7) * 860, 1220 - p * 820, 0.35 + hash(i + 11) * 0.45, i % 2 ? D_G : D_L)); }
      const n = ease.out(seg(t, a + 0.1, ch(L, 2) + 0.35)), v = n >= 1 ? 600000 : Math.round(600000 * n / 10000) * 10000;
      fillRR(90, 640, 900, 340, 40, '#000'); strokeRR(90, 640, 900, 340, 40, D_W, 7); dNum(v.toLocaleString() + (n >= 1 ? '+' : ''), 770, 168);
      heart(CX - 140, 905, 0.62); text('LIKES', CX + 50, 910, 62, 900, D_L, 'center', 0.18);
      dStamp('PEOPLE FELT IT', CX, 1320, t, ch(L, 2) + 0.3, 70, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.22]], draw(t, a, c, L) {
      dHead('ON THE OTHER END'); ground();
      woman(830, 1218, 500, D_W);
      rep(250, 1218, 500, D_L);
      ctx.beginPath(); ctx.moveTo(280, 670); ctx.bezierCurveTo(390, 440, 700, 440, 820, 630); ctx.strokeStyle = D_D; ctx.lineWidth = 12; ctx.stroke();
      const g = ease.inOut(seg(t, ch(L, 2) - 0.15, ch(L, 3) + 0.35)), u = 1 - g, bx = u * u * u * 280 + 3 * u * u * g * 390 + 3 * u * g * g * 700 + g * g * g * 820, by = u * u * u * 670 + 3 * u * u * g * 440 + 3 * u * g * g * 440 + g * g * g * 630;
      if (t > ch(L, 2) - 0.15) heart(bx, by, 1.25 + 0.1 * Math.sin(t * 7));
      dStamp('SOMEBODY NOTICED', CX, 1320, t, ch(L, 2) - 0.05, 68, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('YOUR SHOP'); ground();
      chair(520, 1218, 1.5); const f = 0.75 - 0.55 * dIn(t, ch(L, 2) - 0.2, 1.2); withFade(f, () => dotPerson(520, 800, 330, D_W));
      dBig('?', 520, t, ch(L, 3) - 0.1, 300);
      dStamp('ROUGH WEEKS HAPPEN', CX, 1320, t, ch(L, 1) - 0.05, 62, -0.04);
      if (t > ch(L, 2) - 0.1) { fillRR(60, 1255, 960, 130, 10, '#000'); dStamp('WOULD YOU KNOW?', CX, 1320, t, ch(L, 2) - 0.1, 76, -0.04, true); }
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], msg: ['Thinking of you.', 'Chair’s here when ready.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'chewy', who: 'Marcus', scenes: S };
})();
