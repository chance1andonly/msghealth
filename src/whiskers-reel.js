// MsgHealth · whiskers (October 1860: Grace Bedell, 11, writes Lincoln that whiskers would improve his thin face; he replies, grows a beard, and in February 1861 asks for her at the Westfield, N.Y. train stop) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  // a plain tall-hat portrait, centre of the face at (x, y); b = beard 0..1, dash = preview outline
  const face = (x, y, s, b = 0, dash = false) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    poly([[-190, 330], [-120, 190], [0, 230], [120, 190], [190, 330]], D_G); poly([[-60, 190], [0, 250], [60, 190], [0, 205]], D_W); poly([[-74, 215], [-6, 238], [-74, 262]], '#000'); poly([[74, 215], [6, 238], [74, 262]], '#000');
    ellipse(-118, 10, 24, 44, D_L); ellipse(118, 10, 24, 44, D_L); ellipse(0, 10, 112, 175, D_L);
    fillRR(-122, -330, 244, 190, 14, '#2b2b2b'); strokeRR(-122, -330, 244, 190, 14, D_W, 6); fillRR(-184, -158, 368, 36, 18, '#2b2b2b'); strokeRR(-184, -158, 368, 36, 18, D_W, 6);
    line(-70, -66, -24, -74, '#222', 12); line(24, -74, 70, -66, '#222', 12); circle(-46, -32, 12, '#000'); circle(46, -32, 12, '#000'); line(0, -24, -14, 50, '#555', 9); line(-14, 50, 10, 54, '#555', 9); line(-34, 100, 34, 100, '#222', 10);
    const beardPath = () => { ctx.beginPath(); ctx.moveTo(-112, 20); ctx.quadraticCurveTo(-122, 190 + 40 * b, 0, 218 + 40 * b); ctx.quadraticCurveTo(122, 190 + 40 * b, 112, 20); ctx.lineTo(84, 52); ctx.quadraticCurveTo(70, 128, 0, 132); ctx.quadraticCurveTo(-70, 128, -84, 52); ctx.closePath(); };
    if (b > 0) withFade(b, () => { beardPath(); ctx.fillStyle = '#242424'; ctx.fill(); ctx.strokeStyle = D_W; ctx.lineWidth = 4; ctx.stroke(); });
    if (dash) { ctx.setLineDash([18, 14]); beardPath(); ctx.strokeStyle = '#000'; ctx.lineWidth = 7; ctx.stroke(); ctx.setLineDash([]); }
    ctx.restore(); };
  const girl = (x, y, h, col = D_W, o = {}) => { const u = h / 100; dMan(x, y, h, col, o); poly([[x - 24 * u, y - 36 * u], [x - 11 * u, y - 66 * u], [x + 11 * u, y - 66 * u], [x + 24 * u, y - 36 * u]], col); circle(x - 15 * u, y - 83 * u, 6.5 * u, col); circle(x + 15 * u, y - 83 * u, 6.5 * u, col); };
  const letter = (x, y, s, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-210, -135, 420, 270, 20, D_W); strokeRR(-210, -135, 420, 270, 20, '#000', 6); line(-200, -122, 0, 30, '#000', 9); line(200, -122, 0, 30, '#000', 9); circle(0, 30, 34, '#333'); ctx.restore(); };
  const cal = (x, y, top, big) => { fillRR(x - 210, y - 170, 420, 340, 28, D_W); fillRR(x - 210, y - 170, 420, 96, 28, D_G); text(top, x, y - 120, 54, 900, '#000', 'center', 0.14); text(big, x, y + 50, 170, 900, '#000', 'center', -0.02); };
  const S = [
    { type: 'art', sfx: [[2, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('AN 11-YEAR-OLD VS.');
      face(600, 890, 1.18, 0); girl(180, 1218, 330, D_W, { arms: t > ch(L, 2) - 0.1 ? 'up' : 'down', run: t * 5 }); ground();
      dStamp('ABRAHAM LINCOLN', CX, 400, t, -0.4, 66, -0.04);
      dStamp(t > ch(L, 3) - 0.1 ? 'NEEDS HELP' : 'THAT FACE...', CX, 1320, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : -0.4, 96, -0.05, true);
    } },
    { type: 'art', sfx: [[2, 'dtype', 0.14], [3, 'dwhooshsoft', 0.18]], draw(t, a, c, L) {
      dHead('WESTFIELD, NEW YORK'); ground();
      cal(330, 640, 'OCTOBER', '15'); dNum('1860', 920, 130, D_W, 330);
      girl(840, 1218, 360, D_W);
      const fly = ease.inOut(seg(t, ch(L, 3) - 0.2, ch(L, 4) + 0.5)); letter(lerp(720, 750, fly), lerp(760, 460, fly), 0.62, lerp(0.05, -0.25, fly));
      dStamp('GRACE BEDELL', CX, 1320, t, ch(L, 2) - 0.1, 86, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.18], [4, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('HER LETTER');
      fillRR(90, 400, 900, 400, 24, D_W); ['“...you would look', 'a great deal better', 'for your face', 'is so thin.”'].forEach((l, i) => { const k = dIn(t, a + 0.15 + i * 0.5, 0.3); withFade(k, () => text(l, CX, 470 + i * 88, 64, 800, '#000', 'center', 0)); });
      face(CX, 1070, 0.78, 0, t > ch(L, 2) - 0.1);
      dStamp('GROW WHISKERS', CX, 1340, t, ch(L, 2) - 0.05, 66, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.2], [3, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('THE OFFER'); ground();
      [150, 350, 730, 930].forEach((x, i) => { const k = pop(t, ch(L, 1) - 0.15 + i * 0.12, 0.3); if (k > 0) xf(x, 1000, clamp(k), 0, () => dMan(x, 1218, 340 + (i % 2) * 50, i % 2 ? D_L : D_W)); });
      girl(540, 1218, 300, D_W, { arms: 'up', run: t * 4 });
      fillRR(390, 560, 300, 230, 20, D_G); strokeRR(390, 560, 300, 230, 20, D_W, 6); fillRR(450, 590, 180, 22, 11, '#000'); text('VOTE', CX, 710, 70, 900, '#000', 'center', 0.14);
      const drop = ease.inOut(seg(t, ch(L, 3) - 0.1, ch(L, 4) + 0.3)); fillRR(490, lerp(485, 540, drop), 100, 80, 8, D_W);
      dStamp('4 BROTHERS', CX, 450 - 40, t, ch(L, 1) - 0.1, 66, -0.04);
      dStamp('MORE VOTES?', CX, 1320, t, ch(L, 3) - 0.05, 88, -0.04, true);
    } },
    { type: 'art', sfx: [[0, 'dwhooshsoft', 0.16], [4, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('SPRINGFIELD, ILLINOIS');
      cal(CX, 620, 'OCTOBER', '19');
      const k = ease.out(seg(t, ch(L, 1) - 0.2, ch(L, 3) + 0.3)); letter(lerp(1300, 540, k), 1040, 0.95, lerp(0.4, -0.06, k));
      dStamp('HE WROTE BACK', CX, 1320, t, ch(L, 3) - 0.05, 80, -0.04, true);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('HIS DOUBT');
      face(440, 870, 1.2, 0, true);
      ctx.save(); ctx.translate(850, 760); ctx.rotate(-0.5 + Math.sin(t * 2) * 0.08); fillRR(-30, -190, 60, 210, 14, D_L); fillRR(-18, 10, 36, 190, 18, D_G); ctx.restore();
      { const k = pop(t, a + 0.2, 0.4); if (k > 0) xf(170, 560, clamp(k), 0, () => text('?', 170, 560, 220, 900, D_W, 'center', 0)); }
      dStamp('“SILLY”?', CX, 1320, t, ch(L, 1) - 0.05, 108, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.2], [2, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('ONE MONTH LATER');
      face(CX, 850, 1.45, ease.inOut(seg(t, a + 0.1, ch(L, 1) + 0.6)));
      dStamp('NO MORE RAZOR', CX, 1320, t, ch(L, 1) - 0.05, 78, -0.04, true);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.14], [3, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('FEBRUARY 1861'); ground();
      const k = ease.out(seg(t, a - 0.2, ch(L, 3) + 0.2)), x = lerp(-560, 90, k);
      fillRR(x, 880, 380, 240, 26, D_G); strokeRR(x, 880, 380, 240, 26, D_W, 5); for (let i = 0; i < 3; i++) fillRR(x + 34 + i * 112, 920, 80, 90, 10, '#000'); fillRR(x + 400, 930, 240, 190, 90, D_L); fillRR(x + 530, 790, 70, 150, 10, D_L); poly([[x + 630, 1050], [x + 720, 1120], [x + 630, 1120]], D_W);
      [x + 80, x + 290, x + 470, x + 590].forEach((wx) => { circle(wx, 1150, 62, '#000'); ring(wx, 1150, 62, D_W, 12); line(wx, 1150, wx + Math.cos(k * 22) * 56, 1150 + Math.sin(k * 22) * 56, D_W, 9); });
      for (let i = 0; i < 6; i++) { const p = (t * 0.7 + i / 6) % 1; circle(x + 565 - p * 220, 760 - p * 300, 22 + p * 60, `rgba(255,255,255,${0.55 * (1 - p)})`); }
      fillRR(790, 640, 260, 150, 14, D_W); text('WEST', 920, 688, 48, 900, '#000', 'center', 0.1); text('FIELD', 920, 746, 48, 900, '#000', 'center', 0.1); line(920, 790, 920, 1218, D_G, 16);
      dStamp('HER TOWN', CX, 1320, t, ch(L, 3) - 0.05, 94, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.18], [4, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('THE PLATFORM');
      face(CX, 690, 0.92, 1);
      for (let i = 0; i < 21; i++) { const x = 90 + (i % 7) * 150, y = 1070 + Math.floor(i / 7) * 80; if (i !== 10) dotPerson(x, y, 120, D_D); }
      const k = pop(t, ch(L, 1) - 0.1, 0.35); girl(540, 1210, 230, D_W); if (k > 0) ring(540, 1095, 150 * clamp(k), D_W, 10);
      dStamp(t > ch(L, 3) - 0.1 ? 'PARTLY HER' : 'IS SHE HERE?', CX, 1340, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : ch(L, 1) - 0.05, 80, -0.04, t <= ch(L, 3) - 0.1);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('THE BEARD STUCK');
      ctx.save(); ctx.translate(CX, 800); ctx.rotate(-0.04); fillRR(-480, -300, 960, 600, 30, D_L); strokeRR(-440, -260, 880, 520, 20, '#222', 10); ellipse(0, 0, 210, 245, '#222'); ctx.beginPath(); ctx.ellipse(0, 0, 200, 235, 0, 0, Math.PI * 2); ctx.clip(); face(0, 20, 0.66, 1); ctx.restore();
      ctx.save(); ctx.translate(CX, 800); ctx.rotate(-0.04); [[-340, -175], [340, -175], [-340, 185], [340, 185]].forEach(([px, py]) => text('5', px, py, 130, 900, '#000', 'center', 0)); ctx.restore();
      dStamp('THE $5 BILL', CX, 1320, t, ch(L, 3) - 0.05, 96, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.18], [3, 'dknock', 0.18]], draw(t, a, c, L) {
      dHead('YOUR TURN');
      fillRR(230, 390, 620, 840, 70, '#101010'); strokeRR(230, 390, 620, 840, 70, D_W, 10); fillRR(450, 420, 180, 30, 15, D_D);
      dotPerson(540, 580, 170, D_G); text('QUIET CLIENT', CX, 720, 40, 800, D_W, 'center', 0.12);
      fillRR(290, 1080, 500, 100, 50, D_D); if (Math.sin(t * 6) > 0) fillRR(330, 1102, 8, 56, 3, D_W);
      text('no message yet', CX, 900, 40, 600, D_G, 'center', 0);
      dStamp(t > ch(L, 2) - 0.1 ? 'YOUR MOVE' : 'SHE WENT FIRST', CX, 1325, t, t > ch(L, 2) - 0.1 ? ch(L, 2) - 0.1 : a + 0.1, 80, -0.04, t <= ch(L, 2) - 0.1);
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], rows: [['Ava', 91], ['Marcus', 84], ['Priya', 43], ['Dre', 29]], msg: ['Been a while.', 'Want your usual spot?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'whiskers', who: 'Marcus', scenes: S };
})();
