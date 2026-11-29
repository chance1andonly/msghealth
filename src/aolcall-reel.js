// MsgHealth · aolcall (June 2006: Vincent Ferrari records a 21 minute call to cancel AOL) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const headset = (x, y, h) => { const u = h / 100; ctx.beginPath(); ctx.arc(x, y - 87 * u, 16 * u, Math.PI, Math.PI * 2); ctx.strokeStyle = '#555'; ctx.lineWidth = 4.5 * u; ctx.stroke(); fillRR(x - 20 * u, y - 91 * u, 8 * u, 14 * u, 3 * u, '#555'); fillRR(x + 12 * u, y - 91 * u, 8 * u, 14 * u, 3 * u, '#555'); line(x - 16 * u, y - 80 * u, x - 4 * u, y - 76 * u, '#555', 3 * u); };
  const rep = (x, y, h, col = D_G, o = {}) => { dMan(x, y, h, col, o); headset(x, y, h); };
  const phone = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-200, -390, 400, 780, 64, '#0f0f0f'); strokeRR(-200, -390, 400, 780, 64, D_W, 10); fillRR(-60, -365, 120, 28, 14, D_D); ctx.restore(); };
  const bubble2 = (x, y, w, lines, o = {}) => { const h = 70 + lines.length * 74, bg = o.dark ? '#222' : D_W; fillRR(x - w / 2, y - h / 2, w, h, 50, bg); if (o.dark) strokeRR(x - w / 2, y - h / 2, w, h, 50, D_W, 6); const tx = o.tail === 'right' ? x + w / 2 - 90 : x - w / 2 + 90, d = o.tail === 'right' ? 1 : -1; poly([[tx - 45, y + h / 2 - 8], [tx + 45, y + h / 2 - 8], [tx + 70 * d, y + h / 2 + 70]], bg); lines.forEach((l, i) => text(l, x, y - (lines.length - 1) * 37 + i * 74 + 3, fit(l, 60, w - 60, 900), 900, o.dark ? D_W : '#000', 'center', 0.01)); };
  const waves = (t, x, y, a0, a1, n = 3) => { for (let i = 0; i < n; i++) { const p = (t * 1.2 + i / n) % 1; ctx.beginPath(); ctx.arc(x, y, 30 + p * 150, a0, a1); ctx.strokeStyle = `rgba(255,255,255,${1 - p})`; ctx.lineWidth = 11; ctx.stroke(); } };
  const note = (x, y, s, col) => { ellipse(x, y, 26 * s, 20 * s, col, -0.4); line(x + 23 * s, y - 5 * s, x + 23 * s, y - 90 * s, col, 10 * s); line(x + 23 * s, y - 90 * s, x + 62 * s, y - 66 * s, col, 14 * s); };
  const timer = (m, y, size, col = D_W) => dNum(String(Math.floor(m)).padStart(2, '0') + ':' + String(Math.floor((m % 1) * 60)).padStart(2, '0'), y, size, col);
  const chair = (x, y, s = 1, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-110, -330, 70, 220, 28, col); fillRR(-115, -160, 250, 64, 28, col); line(10, -100, 10, -20, D_G, 34); fillRR(-90, -30, 200, 30, 14, D_G); line(110, -150, 180, -60, D_G, 22); fillRR(40, -215, 110, 26, 13, D_L); fillRR(-130, -400, 90, 52, 24, col); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.22], [2, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('ONE PHONE CALL');
      phone(CX, 800, 1);
      timer(21 * ease.out(seg(t, a - 0.2, ch(L, 1) + 0.3)), 640, 120);
      text('ON CALL', CX, 745, 40, 800, D_G, 'center', 0.16);
      const k = 0.5 + 0.5 * Math.sin(t * 5); fillRR(CX - 150, 900, 300, 110, 55, D_W); text('CANCEL', CX, 958, 56, 900, '#000', 'center', 0.06); strokeRR(CX - 165 - k * 12, 885 - k * 12, 330 + k * 24, 140 + k * 24, 80, `rgba(255,255,255,${0.7 - k * 0.5})`, 8);
      dStamp('21 MINUTES', CX, 445, t, -0.4, 96, -0.05);
      dStamp('JUST TO QUIT', CX, 1320, t, ch(L, 2) - 0.15, 84, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.18], [3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('THE CUSTOMER'); ground();
      fillRR(320, 395, 440, 215, 26, D_W); fillRR(320, 395, 440, 65, 26, D_G); text('JUNE', CX, 430, 42, 900, '#000', 'center', 0.18); dNum('2006', 540, 118, '#000');
      dMan(400, 1218, 480, D_W);
      const k = pop(t, ch(L, 1) - 0.05, 0.35); if (k > 0) xf(760, 930, clamp(k), 0.1, () => { fillRR(640, 780, 240, 320, 14, D_W); text('AOL', 760, 845, 60, 900, '#000', 'center', 0.08); text('$', 760, 955, 110, 900, '#000', 'center', 0); for (let i = 0; i < 2; i++) line(680, 1030 + i * 30, 840, 1030 + i * 30, '#999', 10); });
      const x = dIn(t, ch(L, 2) - 0.05, 0.3); if (x > 0) withFade(x, () => { line(650, 800, 870, 1080, '#000', 40); line(650, 800, 870, 1080, D_G, 22); });
      dStamp('VINCENT, 30', 230, 700, t, ch(L, 1) - 0.1, 54, -0.07, true);
      dStamp('HE IS DONE', CX, 1320, t, ch(L, 2) - 0.05, 90, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dcount', 0.16], [3, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('ON HOLD');
      timer(15 * ease.inOut(seg(t, a, ch(L, 3) - 0.1)), 520, 220);
      for (let i = 0; i < 9; i++) { const p = ((t * 0.35) + i / 9) % 1; withFade(Math.sin(p * Math.PI), () => note(90 + p * 900, 800 + Math.sin(p * 12 + i) * 70, 0.9 + (i % 3) * 0.2, i % 2 ? D_G : D_L)); }
      const k = pop(t, ch(L, 2) - 0.1, 0.35); if (k > 0) xf(CX, 1070, clamp(k), 0, () => { fillRR(190, 985, 700, 170, 34, '#161616'); strokeRR(190, 985, 700, 170, 34, D_W, 5); text('PLEASE HOLD…', CX, 1072, 66, 900, D_W, 'center', 0.05); });
      dStamp('ABOUT 15 MINUTES', CX, 1320, t, ch(L, 2) - 0.05, 66, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dknock', 0.2], [3, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('A HUMAN ANSWERS'); ground();
      const pull = ease.inOut(seg(t, ch(L, 2) - 0.2, ch(L, 3) + 0.4)), vx = lerp(750, 880, pull), jx = 230;
      line(jx + 110, 905, vx - 90, 905, D_W, 16); for (let i = 0; i < 4; i++) { const p = (t * 1.5 + i / 4) % 1; circle(lerp(vx - 90, jx + 110, p), 905, 12, D_G); }
      rep(jx, 1218, 520, D_G); dMan(vx, 1218, 480, D_W, { rot: 0.18 * pull, run: pull > 0 && pull < 1 ? t * 8 : 0 });
      dStamp('JOHN', jx, 560, t, ch(L, 0) + 0.25, 84, -0.07, true);
      dStamp('NOT LETTING GO', CX, 1320, t, ch(L, 2) - 0.05, 74, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dmsg', 0.16], [2, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('THE ARGUMENT'); ground();
      dMan(250, 1218, 400, D_W); rep(850, 1218, 400, D_G);
      const k = pop(t, ch(L, 1) - 0.1, 0.35); if (k > 0) xf(380, 540, clamp(k), 0, () => bubble2(400, 530, 640, ['I DON’T', 'USE IT'], {}));
      const g = ease.out(seg(t, ch(L, 2) - 0.1, ch(L, 2) + 0.7)); if (g > 0) withFade(seg(g, 0, 0.3), () => { fillRR(600, 650, 400, 150, 20, '#161616'); strokeRR(600, 650, 400, 150, 20, D_D, 4); [0.35, 0.6, 0.45, 0.8, 0.95].forEach((v, i) => fillRR(630 + i * 72, 785 - 100 * v * g, 46, 100 * v * g, 6, D_L)); });
      dStamp('JOHN ARGUES', CX, 1320, t, ch(L, 2) - 0.05, 84, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dknock', 0.2], [4, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('ROUND AND ROUND');
      // grey chatter keeps piling up
      const n = Math.floor(14 * seg(t, ch(L, 2) - 0.1, ch(L, 4) - 0.1));
      for (let i = 0; i < n; i++) { const x = i % 2 ? 610 : 120, y = 600 + Math.floor(i / 2) * 82; fillRR(x, y, 350, 62, 30, '#2b2b2b'); for (let j = 0; j < 3; j++) fillRR(x + 40 + j * 95, y + 23, 70 - (j + i) % 3 * 12, 16, 8, '#777'); }
      const k1 = pop(t, ch(L, 1) - 0.1, 0.35); if (k1 > 0) xf(CX, 560, clamp(k1), -0.03, () => bubble2(CX, 540, 760, ['CANCEL THE', 'ACCOUNT'], {}));
      const k2 = pop(t, ch(L, 4) - 0.1, 0.35); if (k2 > 0) xf(CX, 960, clamp(k2) * 1.06, 0.04, () => bubble2(CX, 940, 880, ['CANCEL THE', 'DAMN ACCOUNT!'], {}));
      if (t > ch(L, 2) - 0.1) dStamp(t < ch(L, 4) - 0.1 ? 'STILL TALKING' : 'AGAIN', CX, 1320, t, t < ch(L, 4) - 0.1 ? ch(L, 2) : ch(L, 4), 84, -0.04, true);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.2], [4, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('THEN IT GOT WORSE'); ground();
      dMan(280, 1218, 520, D_W); rep(880, 1218, 360, D_G);
      const k = pop(t, ch(L, 2) - 0.15, 0.35); if (k > 0) xf(720, 580, clamp(k), 0, () => bubble2(700, 570, 600, ['ASKS FOR', 'HIS DAD'], { dark: true, tail: 'right' }));
      const age = pop(t, ch(L, 3) - 0.1, 0.35); if (age > 0) xf(280, 540, clamp(age), -0.06, () => { fillRR(130, 440, 300, 200, 30, D_W); dNum('30', 545, 160, '#000', 280); });
      dStamp('HE IS 30', CX, 1320, t, ch(L, 3) - 0.02, 100, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dshutter', 0.2], [3, 'dwhooshsoft', 0.22]], draw(t, a, c, L) {
      dHead('HE HAD IT ON TAPE');
      const up = t > ch(L, 2) - 0.15;
      fillRR(110, 420, 860, 460, 36, '#141414'); strokeRR(110, 420, 860, 460, 36, D_W, 7);
      const on = Math.sin(t * 7) > -0.3; circle(185, 495, 26, on ? D_W : D_D); text('REC', 235, 499, 48, 900, D_W, 'left', 0.1);
      for (let i = 0; i < 40; i++) { const hh = 20 + Math.abs(Math.sin(t * 6 + i * 0.9) * hash(i + 3)) * 220; fillRR(160 + i * 19.5, 700 - hh / 2, 11, hh, 5, i % 2 ? D_L : D_W); }
      const k = pop(t, ch(L, 2) - 0.15, 0.4); if (k > 0) xf(CX, 1050, clamp(k), 0, () => { circle(CX, 1050, 110, D_W); const lift = (t * 1.4) % 1 * 18; line(CX, 1105, CX, 1000 - lift, '#000', 26); poly([[CX - 60, 1035 - lift], [CX, 965 - lift], [CX + 60, 1035 - lift]], '#000'); });
      dStamp(up ? 'ONLINE' : 'RECORDED', CX, 1320, t, up ? ch(L, 2) - 0.1 : ch(L, 1) - 0.05, 100, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dglitch', 0.12], [2, 'dding', 0.2], [4, 'dthud', 0.24]], draw(t, a, c, L) {
      const out = t > ch(L, 3) - 0.15;
      if (!out) { dHead('THEN THE TV');
        fillRR(130, 430, 820, 560, 40, '#0f0f0f'); strokeRR(130, 430, 820, 560, 40, D_W, 14); line(380, 1000, 330, 1090, D_G, 26); line(700, 1000, 750, 1090, D_G, 26);
        fillRR(170, 760, 740, 180, 16, D_W); text('NATIONAL NEWS', CX, 853, 78, 900, '#000', 'center', 0.01); dotPerson(CX, 590, 200, D_G); waves(t, 330, 600, Math.PI * 0.7, Math.PI * 1.3); waves(t, 750, 600, -Math.PI * 0.3, Math.PI * 0.3);
        dStamp(t > ch(L, 2) - 0.1 ? 'AOL APOLOGIZED' : 'IT BLEW UP', CX, 1320, t, t > ch(L, 2) - 0.1 ? ch(L, 2) - 0.1 : ch(L, 1) - 0.05, 72, -0.04); }
      else { dHead('AND JOHN'); ground();
        fillRR(760, 560, 260, 658, 10, '#1c1c1c'); strokeRR(760, 560, 260, 658, 10, D_W, 9);
        const g = ease.inOut(seg(t, ch(L, 3) - 0.1, ch(L, 4) + 0.7)), x = lerp(260, 800, g); withFade(1 - 0.7 * seg(g, 0.8, 1), () => { rep(x, 1218, 460, D_L, { run: g < 1 ? t * 7 : 0 }); fillRR(x + 20, 900, 180, 130, 10, D_W); line(x + 20, 940, x + 200, 940, '#999', 8); });
        dStamp('OUT OF A JOB', CX, 1320, t, ch(L, 4) - 0.05, 84, -0.05); }
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.2], [3, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('TOO LATE'); ground();
      fillRR(730, 520, 280, 698, 10, '#f2f2f2'); strokeRR(730, 520, 280, 698, 10, D_G, 20);
      const g = ease.inOut(seg(t, a, ch(L, 3) + 0.5));
      dMan(lerp(540, 850, g), 1218, 430, D_G, { run: g < 1 ? t * 6 : 0 });
      rep(lerp(180, 360, g), 1218, 430, D_L, { run: g < 1 ? t * 8 : 0 });
      dStamp('THE FIGHT STARTED', 400, 470, t, ch(L, 0) + 0.1, 52, -0.05, true);
      dStamp('HE HAD DECIDED', CX, 1320, t, ch(L, 2) - 0.05, 76, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.18], [3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('YOUR SHOP'); ground();
      chair(300, 1218, 1.15); const f = 0.7 - 0.55 * dIn(t, ch(L, 2) - 0.2, 1.1); withFade(f, () => dotPerson(300, 860, 260, D_W));
      fillRR(560, 500, 440, 520, 26, D_W); fillRR(560, 500, 440, 90, 26, D_G); text('BOOKINGS', 780, 548, 48, 900, '#000', 'center', 0.1);
      for (let i = 0; i < 12; i++) { const x = 595 + (i % 3) * 130, y = 625 + Math.floor(i / 3) * 95; strokeRR(x, y, 110, 75, 10, '#999', 5); if (i < 3) { line(x + 28, y + 40, x + 48, y + 58, '#000', 11); line(x + 48, y + 58, x + 84, y + 18, '#000', 11); } }
      const q = pop(t, ch(L, 3), 0.4); if (q > 0) xf(300, 580, clamp(q), 0, () => text('?', 300, 580, 220, 900, D_W, 'center', 0));
      dStamp('NO CALL', CX, 1320, t, ch(L, 1) - 0.05, 80, -0.04);
      if (t > ch(L, 2) - 0.1) { fillRR(60, 1255, 960, 130, 10, '#000'); dStamp('JUST NO BOOKING', CX, 1320, t, ch(L, 2) - 0.1, 74, -0.04, true); }
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], msg: ['Haven’t seen you.', 'Want your usual time?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'aolcall', who: 'Marcus', scenes: S };
})();
