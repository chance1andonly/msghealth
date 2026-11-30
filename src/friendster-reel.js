// MsgHealth · friendster (2003: Friendster turns down a $30 million Google offer, reaches about 3 million users, pages take 40 seconds to load, users drift to MySpace) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const windowBox = (x, y, w, h, title) => { fillRR(x, y, w, h, 22, D_K); strokeRR(x, y, w, h, 22, D_W, 6); fillRR(x, y, w, 74, 22, D_W); [0, 1, 2].forEach((i) => circle(x + 40 + i * 40, y + 37, 11, '#000')); if (title) text(title, x + w / 2 + 40, y + 40, 34, 900, '#000', 'center', 0.1); };
  const spinner = (x, y, r, t) => { for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, o = ((i - Math.floor(t * 10)) % 12 + 12) % 12; line(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, x + Math.cos(a) * r, y + Math.sin(a) * r, `rgba(255,255,255,${0.15 + 0.85 * o / 11})`, 14); } };
  const suit = (x, y, h, col = D_L) => { dMan(x, y, h, col); const u = h / 100; poly([[x - 6 * u, y - 73 * u], [x + 6 * u, y - 73 * u], [x, y - 52 * u]], '#000'); line(x, y - 71 * u, x, y - 55 * u, D_W, 3 * u); };
  const S = [
    { type: 'art', sfx: [[3, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('GOOGLE’S OFFER');
      fillRR(90, 470, 900, 480, 30, D_W); strokeRR(120, 500, 840, 420, 20, '#000', 5);
      text('PAY TO', 170, 580, 38, 800, '#000', 'left', 0.16); text('FRIENDSTER', 170, 650, 76, 900, '#000', 'left', 0.04); line(170, 705, 910, 705, '#000', 5);
      dNum('$30,000,000', 815, 122, '#000');
      const no = t > ch(L, 3) - 0.08;
      if (no) { const k = ease.out(seg(t, ch(L, 3) - 0.08, ch(L, 3) + 0.18)); line(130, 470, lerp(130, 950, k), lerp(470, 950, k), '#000', 46); line(130, 470, lerp(130, 950, k), lerp(470, 950, k), D_G, 22); }
      dStamp('$30 MILLION', CX, 1120, t, -0.4, 100, -0.04, true);
      dStamp(no ? '“NO.”' : 'FOR A WEBSITE', CX, 1285, t, no ? ch(L, 3) - 0.08 : -0.4, no ? 104 : 80, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dcount', 0.18], [4, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('FALL 2003');
      const k = ease.inOut(seg(t, ch(L, 1), ch(L, 3) + 0.3));
      dNum(Math.round(3000000 * k).toLocaleString('en-US'), 480, 150);
      text('SIGNED UP', CX, 610, 64, 900, D_L, 'center', 0.18);
      const n = Math.round(60 * ease.out(seg(t, a + 0.1, ch(L, 4) + 0.4)));
      for (let i = 0; i < n; i++) { const j = (i * 23) % 60; dotPerson(95 + (j % 10) * 99, 750 + Math.floor(j / 10) * 92, 84, j % 3 ? D_W : D_G); }
      dStamp('3 MILLION PEOPLE', CX, 1330, t, ch(L, 2) - 0.05, 72, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('THE SITE');
      windowBox(90, 420, 900, 700, 'LOADING');
      spinner(CX, 660, 120, t);
      const k = seg(t, ch(L, 2) - 0.1, ch(L, 3) + 0.6), v = Math.round(40 * k);
      dNum(String(v), 900, 170); text('SECONDS', CX, 1030, 52, 900, D_L, 'center', 0.2);
      dStamp('CHOKING', CX, 470, t, ch(L, 1) - 0.05, 80, -0.05, true);
      dStamp('FOR ONE PAGE', CX, 1320, t, ch(L, 3) - 0.05, 84, -0.04);
    } },
    { type: 'art', sfx: [[0, 'dknock', 0.12], [2, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('PICTURE IT'); ground();
      windowBox(470, 430, 530, 560, 'PROFILE');
      const p = seg(t, a, VO_AT[L + 1]);
      fillRR(515, 540, 440, 300 * clamp(p * 0.5), 8, D_G); circle(735, 640, 56 * clamp(p * 3), D_D);
      for (let i = 0; i < 3; i++) fillRR(515, 870 + i * 34, 440 * clamp(p * 1.6 - i * 0.35) * (i === 2 ? 0.6 : 1), 18, 9, D_D);
      line(735, 990, 735, 1218, D_D, 26);
      fillRR(110, 1030, 190, 34, 12, D_G); line(130, 1060, 130, 1218, D_G, 18); line(285, 1060, 285, 1218, D_G, 18); fillRR(100, 850, 34, 200, 12, D_G);
      circle(215, 770, 56, D_W); fillRR(165, 835, 100, 200, 44, D_W); line(215, 1015, 360, 1020, D_W, 44); line(360, 1020, 370, 1200, D_W, 40); line(230, 900, 330, 960, D_W, 30);
      ring(230, 520, 100, D_W, 10); line(230, 520, 230 + Math.sin(t * 4) * 76, 520 - Math.cos(t * 4) * 76, D_W, 10); line(230, 520, 230 + Math.sin(t * 0.7) * 48, 520 - Math.cos(t * 0.7) * 48, D_W, 14); circle(230, 520, 12, D_W);
      dStamp('STILL WAITING', CX, 1320, t, ch(L, 1) - 0.05, 86, -0.05);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.2], [4, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('THE MONEY PEOPLE'); ground();
      [250, 540, 830].forEach((x, i) => suit(x, 1060, 360 - (i === 1 ? 0 : 40), i === 1 ? D_W : D_L));
      fillRR(90, 1000, 900, 60, 14, D_G); line(160, 1060, 160, 1218, D_G, 26); line(920, 1060, 920, 1218, D_G, 26);
      const w = pop(t, ch(L, 1) - 0.05, 0.3); if (w > 0) xf(CX, 520, clamp(w), 0, () => { poly([[CX, 400], [CX + 150, 640], [CX - 150, 640]], D_D); text('LAG', CX, 580, 66, 900, D_W, 'center', 0.1); });
      dStamp('“BORING”', CX, 655, t, ch(L, 2) - 0.05, 54, -0.06);
      if (t > ch(L, 4) - 0.15) ['DEALS', 'DEALS', 'DEALS'].forEach((s, i) => dStamp(s, 205 + i * 335, i % 2 ? 420 : 520, t, ch(L, 4) - 0.15 + i * 0.16, 50, i % 2 ? 0.09 : -0.09, true));
      dStamp(t > ch(L, 4) - 0.1 ? 'CHASING DEALS' : 'THE BOARD', CX, 1320, t, t > ch(L, 4) - 0.1 ? ch(L, 4) - 0.1 : a + 0.1, 80, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.18], [3, 'dwhooshsoft', 0.2]], draw(t, a, c, L) {
      dHead('USERS'); ground();
      windowBox(50, 450, 420, 330, ''); text('FRIENDSTER', 260, 640, 48, 900, D_W, 'center', 0.04);
      windowBox(610, 450, 420, 330, ''); text('MYSPACE', 820, 640, 56, 900, D_W, 'center', 0.04);
      for (let i = 0; i < 18; i++) { const p = ease.inOut(seg(t, a + 0.25 + i * 0.13, a + 1.5 + i * 0.13)), x0 = 80 + (i % 6) * 72, x1 = 640 + (i % 6) * 72, y = 880 + Math.floor(i / 6) * 120; dotPerson(lerp(x0, x1, p), y - Math.sin(p * Math.PI) * 60, 96, p > 0.5 ? D_W : D_G); }
      dStamp('FED UP', CX, 380 + 30, t, ch(L, 1) - 0.05, 54, -0.06);
      dStamp('DRIFTING AWAY', CX, 1320, t, ch(L, 2) - 0.05, 82, -0.04, true);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.28]], draw(t, a, c, L) {
      dHead('FIRST IN LINE'); ground();
      windowBox(240, 640, 600, 460, ''); text('FRIENDSTER', CX, 880, 70, 900, D_W, 'center', 0.04);
      const k = ease.inOut(seg(t, ch(L, 1) - 0.1, VO_AT[L + 1] - 0.15));
      poly([[0, 1220], [0, lerp(1220, 880, k)], [270, lerp(1220, 700, k)], [560, lerp(1220, 780, k)], [820, lerp(1220, 650, k)], [1080, lerp(1220, 840, k)], [1080, 1220]], D_D);
      dDust(t, 100, 500, 880, 600, 34, 0.7, 120);
      dStamp('BURIED', CX, 1295, t, ch(L, 2) - 0.05, 108, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.18], [3, 'dding', 0.14]], draw(t, a, c, L) {
      dHead('YOUR REGULARS');
      for (let i = 0; i < 8; i++) { const x = 180 + (i % 4) * 240, y = 560 + Math.floor(i / 4) * 230, e = pop(t, a + 0.05 + i * 0.05, 0.3); if (e <= 0) continue; const order = [5, 2, 7, 0].indexOf(i), go = order >= 0 ? ease.inOut(seg(t, ch(L, 2) - 0.1 + order * 0.28, ch(L, 2) + 0.7 + order * 0.28)) : 0; if (go > 0) { ring(x, y - 20, 72, D_D, 6); text('?', x, y - 14, 72, 900, D_G, 'center', 0); } if (go < 1) { const gx = lerp(x, 880, go), gy = lerp(y, 1060, go); xf(gx, gy, clamp(e) * (1 - 0.4 * go), 0, () => dotPerson(gx, gy, 180, go > 0 ? D_G : D_W)); } }
      fillRR(740, 990, 280, 190, 24, D_K); strokeRR(740, 990, 280, 190, 24, D_G, 6); text('ANOTHER', 880, 1062, 40, 900, D_L, 'center', 0.1); text('CHAIR', 880, 1120, 40, 900, D_L, 'center', 0.1);
      dStamp('NO GOODBYE', CX, 1320, t, ch(L, 2) - 0.05, 90, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], rows: [['Dani', 90], ['Luis', 82], ['Keisha', 43], ['Andre', 29]], msg: ['Been a while.', 'Want your usual spot?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'friendster', who: 'Keisha', scenes: S };
})();
