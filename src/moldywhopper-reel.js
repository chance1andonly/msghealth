// Clance · moldywhopper · true story: Burger King "Moldy Whopper" ad, Feb 2020, 34 days (Marketing Dive, CNN via 6abc, Fox Business, all 2020-02-19). Own drawings, no logo.
(() => {
  // a burger drawn from plain shapes; rot 0..1 greys the bun and grows fuzz
  const burger = (x, y, s, rot = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const bun = rot > 0.5 ? '#c9c7c1' : '#efeeea';
    ctx.beginPath(); ctx.moveTo(-300, -40); ctx.bezierCurveTo(-290, -300, 290, -300, 300, -40); ctx.closePath(); ctx.fillStyle = bun; ctx.fill();
    for (let i = 0; i < 14; i++) circle(-200 + hash(i) * 400, -185 + hash(i + 30) * 90, 7, '#8c8c8c');
    fillRR(-320, -34, 640, 34, 17, '#8c8c8c'); fillRR(-305, 6, 610, 44, 14, '#d8d8d8'); fillRR(-318, 56, 636, 78, 30, '#4a4a4a'); fillRR(-300, 140, 600, 90, 36, bun);
    for (let i = 0; i < 55; i++) {
      const k = clamp((rot * 1.25 - hash(i + 5)) * 3); if (k <= 0) continue;
      const px = -270 + hash(i + 11) * 540, top = -40 - 190 * Math.sqrt(Math.max(0, 1 - (px / 300) ** 2)), py = top + 15 + hash(i + 40) * (190 - top) * 0.62, r = (10 + 28 * hash(i + 21)) * k;
      circle(px, py, r, i % 3 ? '#7f8f6c' : '#3f4a36');
      for (let j = 0; j < 7; j++) circle(px + Math.cos(j * 0.9 + i) * r, py + Math.sin(j * 0.9 + i) * r, r * 0.28, '#b9c2aa');
    }
    ctx.restore();
  };
  const S = [
    { type: 'art', sfx: [[2, 'dglitch', 0.16]], draw(t, a, c, L) { dHead('AN ACTUAL AD'); burger(540, 800 + Math.sin(t * 2) * 8, 1.25, 0.75 + 0.25 * dIn(t, a, 1.5)); dStamp('PAID FOR THIS', CX, 1250, t, ch(L, 1), 72, -0.04, true); } },
    { type: 'art', draw(t, a, c, L) { dHead('TIME LAPSE · 2020'); const k = seg(t, a + 0.2, ch(L, 2) + 0.8); burger(540, 960, 1.1, k); text('DAY', CX, 440, 54, 800, D_L, 'center', 0.2); dNum(String(1 + Math.round(33 * k)), 550, 170, D_W); dStamp('ONE BURGER', CX, 1290, t, ch(L, 1), 66, -0.04); } },
    { type: 'art', draw(t, a, c, L) { dHead('DAY 34'); const z = 1.3 + 0.2 * seg(t, a, a + 3); burger(540, 820, z, 1); dStamp('THAT WAS THE AD', CX, 1260, t, ch(L, 2), 64, -0.05, true); } },
    { type: 'art', draw(t, a, c, L) { dHead('THE POINT'); fillRR(140, 440, 800, 300, 24, 'rgba(255,255,255,0.07)'); strokeRR(140, 440, 800, 300, 24, D_L, 4); text('ARTIFICIAL', CX, 540, 58, 900, D_W, 'center', 0.08); text('PRESERVATIVES', CX, 640, 68, 900, D_W, 'center', 0.04); const k = dIn(t, ch(L, 2), 0.3); if (k > 0) line(180, 590, 180 + 720 * k, 590, '#ff7a45', 18); burger(540, 1040, 0.75, dIn(t, ch(L, 3), 1.6)); dStamp('TAKEN OUT', CX, 790, t, ch(L, 2), 64, -0.06, true); } },
    { type: 'art', draw(t, a, c, L) { dHead('ON PURPOSE'); strokeRR(150, 430, 780, 780, 20, D_W, 12); burger(540, 860, 0.95, 1); dStamp('UGLY PART FIRST', CX, 1280, t, ch(L, 1), 66, -0.04); } },
    { type: 'art', draw(t, a, c, L) { dHead('YOUR SHOP'); [['ANA', 1], ['DEV', 1], ['JULES', 0], ['KIM', 0]].forEach(([n, back], i) => { const x = 180 + i * 240, k = dIn(t, a + 0.1 + i * 0.12, 0.4), gone = !back ? dIn(t, ch(L, 2), 0.5) : 0; withFade(k, () => { withFade(1 - gone * 0.8, () => dotPerson(x, 760, 200, D_W)); text(n, x, 930, 38, 800, gone > 0.5 ? D_G : D_W, 'center', 0.08); if (gone > 0.5) strokeRR(x - 95, 620, 190, 260, 20, D_L, 4); }); }); dStamp('NOBODY WROTE', CX, 1150, t, ch(L, 3), 68, -0.04, true); } },
    { type: 'art', sfx: [[1, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('THE HONEST TEXT'); [['We got busy.', 1], ['We forgot to', 2], ['check on you.', 2]].forEach(([s, at], i) => { const k = dIn(t, ch(L, at) + (i === 2 ? 0.35 : 0), 0.35); withFade(k, () => { const y = 520 + i * 200 + (1 - k) * 50; fillRR(190, y, 700, 150, 44, '#fff'); text(s, 250, y + 78, 62, 800, '#000', 'left', 0); }); }); dStamp('SAY IT', CX, 1220, t, ch(L, 3), 70, -0.05, true); } },
    { type: 'art', noWhoosh: true, sfx: [[1, 'dding', 0.14]], rows: [['Ana', 90], ['Dev', 85], ['Jules', 37], ['Kim', 28]], msg: ['We missed you, Jules.', 'Your spot is open.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
    { type: 'art', draw(t, a, c, L) { dHead('DAYS OF ATTENTION'); burger(300, 700, 0.6, 1); text('34', 780, 720, 210, 900, D_W, 'center'); const k = dIn(t, ch(L, 2), 0.4); withFade(k, () => { dotPerson(300, 1080, 240, D_W); text('?', 780, 1100, 240, 900, '#ff7a45', 'center'); }); } },
  ];
  window.REEL = { name: 'moldywhopper', who: 'Jules', scenes: S };
})();
