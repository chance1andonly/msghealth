// MsgHealth · centenarian (2010: Tokyo officials check on a 111-year-old and find he died about 30 years earlier; a records check then cannot locate 230,000+ people listed as 100 or older) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, nothing graphic.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const cake = (t, x, y, s, label) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    fillRR(-260, -150, 520, 150, 24, D_W); fillRR(-200, -270, 400, 130, 22, D_L); for (let i = 0; i < 9; i++) circle(-224 + i * 56, -150, 30, D_L);
    for (let i = 0; i < 5; i++) { const px = -150 + i * 75; fillRR(px - 9, -350, 18, 80, 6, D_G); ellipse(px, -378 + Math.sin(t * 5 + i) * 3, 15, 26, D_W); }
    text(label, 0, -70, 100, 900, '#000', 'center', 0.04); ctx.restore(); };
  const door = (x, y, open = 0) => { fillRR(x - 150, y - 560, 300, 560, 8, '#101010'); strokeRR(x - 150, y - 560, 300, 560, 8, D_W, 8); fillRR(x - 138, y - 548, 276 * (1 - open * 0.7), 548, 6, D_D); circle(x - 138 + 230 * (1 - open * 0.7), y - 270, 18, D_W); };
  const paper = (x, y, w, h) => { fillRR(x, y, w, h, 18, D_W); };
  const bill = (x, y, rot, a = 1) => withFade(a, () => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); fillRR(-110, -55, 220, 110, 10, D_L); strokeRR(-96, -42, 192, 84, 8, '#222', 5); text('¥', 0, 3, 66, 900, '#000', 'center', 0); ctx.restore(); });
  const S = [
    { type: 'art', sfx: [[2, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('TOKYO'); ground();
      cake(t, CX, 1218, 1.3, '111');
      dStamp('OLDEST MAN', CX, 500, t, -0.4, 84, -0.05);
      if (t > ch(L, 2) - 0.1) dStamp('DEAD 30 YEARS', CX, 1320, t, ch(L, 2) - 0.1, 92, -0.04, true); else dStamp('HAPPY BIRTHDAY?', CX, 1320, t, -0.4, 74, 0.03, true);
    } },
    { type: 'art', sfx: [[2, 'dknock', 0.22]], draw(t, a, c, L) {
      dHead('2010'); ground(); door(820, 1218);
      const k = ease.out(seg(t, a, a + 2.4)); dMan(lerp(70, 330, k), 1218, 420, D_W, { run: t * 6 }); dMan(lerp(250, 520, k), 1218, 390, D_L, { run: t * 6 + 2 });
      fillRR(lerp(330, 600, k) - 20, 940, 100, 130, 12, D_G); strokeRR(lerp(330, 600, k) - 20, 940, 100, 130, 12, D_W, 4);
      dStamp('OFFICIALS', CX, 460, t, a + 0.1, 82, -0.05);
      dStamp('CHECKING ON HIM', CX, 1320, t, ch(L, 3) - 0.1, 74, -0.04, true);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('THE FRONT DOOR'); ground(); door(600, 1218, 0.5);
      dMan(560, 1218, 400, D_G); const k = pop(t, ch(L, 2) - 0.1, 0.3); if (k > 0) xf(450, 800, clamp(k), 0, () => { circle(450, 800, 74, D_W); text('NO', 450, 804, 62, 900, '#000', 'center', 0.02); });
      const back = ease.inOut(seg(t, ch(L, 2), ch(L, 3) + 0.8)); dMan(lerp(330, 170, back), 1218, 380, D_W, { run: back * 14 });
      dStamp('FOR MONTHS', CX, 460, t, a + 0.1, 82, -0.05);
      dStamp('TURNED AWAY', CX, 1320, t, ch(L, 2) - 0.05, 90, -0.04, true);
    } },
    { type: 'art', sfx: [[4, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('INSIDE'); ground();
      fillRR(90, 820, 80, 398, 18, D_G); fillRR(910, 960, 70, 258, 18, D_G); fillRR(150, 1040, 780, 110, 20, D_D); fillRR(190, 960, 210, 100, 44, D_W);
      ctx.beginPath(); ctx.moveTo(340, 1070); ctx.quadraticCurveTo(480, 880, 620, 985); ctx.quadraticCurveTo(760, 960, 900, 1000); ctx.lineTo(900, 1100); ctx.lineTo(340, 1100); ctx.closePath(); ctx.fillStyle = D_L; ctx.fill();
      [0, 1, 2].forEach((i) => line(1080, 380, 800 + i * 70, 640 - i * 90, D_D, 3)); [80, 160, 240].forEach((r) => { ctx.beginPath(); ctx.arc(1080, 380, r, Math.PI * 0.55, Math.PI); ctx.strokeStyle = D_D; ctx.lineWidth = 3; ctx.stroke(); });
      dDust(t, 120, 560, 840, 400, 34, 0.5, 12);
      dStamp('IN HIS PAJAMAS', CX, 480, t, ch(L, 3) - 0.1, 70, -0.04);
      dStamp(t > ch(L, 4) - 0.1 ? 'MUMMIFIED' : 'POLICE WENT IN', CX, 1320, t, t > ch(L, 4) - 0.1 ? ch(L, 4) - 0.1 : a + 0.05, t > ch(L, 4) - 0.1 ? 100 : 72, -0.05, true);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.18], [3, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('MEANWHILE'); ground();
      fillRR(300, 850, 480, 300, 60, D_G); strokeRR(300, 850, 480, 300, 60, D_W, 8); fillRR(380, 900, 320, 30, 15, '#000'); fillRR(515, 1150, 50, 68, 8, D_D); text('MAIL', CX, 1040, 76, 900, '#000', 'center', 0.14);
      for (let i = 0; i < 5; i++) { const p = ((t - a) * 0.7 + i * 0.2) % 1; bill(CX + Math.sin(i * 2.3) * 190 * (1 - p), lerp(560, 880, p), Math.sin(i * 3 + t * 2) * 0.35 * (1 - p), p > 0.9 ? (1 - p) * 10 : 1); }
      dStamp('PENSION MONEY', CX, 400, t, ch(L, 1) - 0.05, 70, -0.04);
      dStamp('KEPT COMING', CX, 1320, t, ch(L, 3) - 0.1, 90, -0.04, true);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('JAPAN CHECKS'); ground();
      [130, 420, 710].forEach((x, i) => { fillRR(x, 600, 240, 618, 16, D_D); strokeRR(x, 600, 240, 618, 16, D_L, 5); for (let j = 0; j < 3; j++) { fillRR(x + 22, 622 + j * 198, 196, 174, 10, '#222'); fillRR(x + 74, 680 + j * 198, 92, 24, 10, D_W); } });
      const gx = 540 + Math.sin((t - a) * 2.4) * 260, gy = 850 + Math.cos((t - a) * 1.7) * 130; ring(gx, gy, 130, D_W, 24); line(gx + 92, gy + 92, gx + 200, gy + 200, D_W, 36);
      dStamp('THE RECORDS', CX, 450, t, a + 0.1, 76, -0.04);
      dStamp('OH, SHIT', CX, 1320, t, ch(L, 3) - 0.1, 118, -0.06, true);
    } },
    { type: 'art', sfx: [[0, 'dcount', 0.18], [3, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('LISTED AS 100+');
      const k = ease.out(seg(t, a, ch(L, 1) + 0.5)); dNum(Math.round(230000 * k).toLocaleString('en-US') + (k >= 1 ? '+' : ''), 520, 190);
      const gone = ease.inOut(seg(t, ch(L, 3) - 0.2, ch(L, 3) + 0.5));
      for (let i = 0; i < 40; i++) { const x = 120 + (i % 8) * 120, y = 760 + Math.floor(i / 8) * 108, off = hash(i + 3) < gone; if (off) { ring(x, y, 24, D_D, 5); text('?', x, y + 3, 34, 900, D_W, 'center', 0); } else dotPerson(x, y + 4, 84, D_L); }
      dStamp('NOT FOUND', CX, 1320, t, ch(L, 3) - 0.05, 100, -0.05);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('ON THE BOOKS'); ground();
      cake(t, CX, 1218, 1.15, '150');
      dBig('150', 580, t, ch(L, 2) - 0.15, 340);
      dStamp('YEARS OLD?!', CX, 1320, t, ch(L, 2) - 0.05, 92, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.16], [3, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('THE PROBLEM');
      paper(80, 430, 440, 700); text('THE FILE', 300, 500, 44, 900, '#000', 'center', 0.1); for (let i = 0; i < 5; i++) { const y = 600 + i * 105; fillRR(130, y - 12, 240, 24, 12, D_G); if (t > a + 0.2 + i * 0.18) check(440, y, 60, '#000', 12); }
      const real = ease.out(seg(t, ch(L, 2) - 0.1, ch(L, 2) + 0.5));
      withFade(real, () => { fillRR(560, 430, 440, 700, 18, '#101010'); strokeRR(560, 430, 440, 700, 18, D_D, 5); text('REAL LIFE', 780, 500, 44, 900, D_W, 'center', 0.1); text('?', 780, 830, 360, 900, D_W, 'center', 0); });
      dStamp(t > ch(L, 3) - 0.1 ? 'NOBODY KNEW' : 'STILL COUNTED', CX, 1320, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : ch(L, 1) - 0.05, 88, -0.04, t <= ch(L, 3) - 0.1);
    } },
    { type: 'art', sfx: [[2, 'dwhooshsoft', 0.18], [3, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('YOUR CLIENT LIST');
      ['Marcus', 'Dre', 'Tasha', 'Jordan', 'Priya'].forEach((n, i) => { const y = 400 + i * 160, k = dIn(t, a + 0.05 + i * 0.1); if (k <= 0) return; const gone = i % 2 === 1 ? ease.inOut(seg(t, ch(L, 3) - 0.35 + i * 0.08, ch(L, 3) + 0.1 + i * 0.08)) : 0;
        withFade(k, () => { fillRR(110, y, 860, 132, 26, `rgba(255,255,255,${0.92 - 0.86 * gone})`); strokeRR(110, y, 860, 132, 26, 'rgba(255,255,255,0.4)', 3); const ink = gone > 0.5 ? '#fff' : '#000'; dotPerson(200, y + 64, 86, gone > 0.5 ? D_D : '#000'); text(n, 290, y + 68, 52, 800, ink, 'left', 0); text(gone > 0.5 ? 'GONE?' : 'ACTIVE', 920, y + 68, 38, 900, ink, 'right', 0.1); }); });
      dStamp('LONG GONE', CX, 1320, t, ch(L, 3) - 0.1, 100, -0.05);
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], rows: [['Ava', 91], ['Marcus', 84], ['Dre', 41], ['Jordan', 28]], msg: ['Been a while.', 'Want your usual spot?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'centenarian', who: 'Marcus', scenes: S };
})();
