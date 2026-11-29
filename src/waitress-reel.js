// MsgHealth · waitress (Chagrin Falls, Ohio, 1992: a diner regular rewrites his will for the waitress who kept in touch) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  // old man: dMan with a cane and glasses
  const oldMan = (x, y, h, col = D_L, o = {}) => { dMan(x, y, h, col, o); const u = h / 100; ring(x - 5 * u, y - 88 * u, 4.2 * u, '#222', 1.6 * u); ring(x + 5 * u, y - 88 * u, 4.2 * u, '#222', 1.6 * u); if (o.cane !== false) { line(x + 28 * u, y - 42 * u, x + 34 * u, y - 2 * u, D_G, 4 * u); line(x + 28 * u, y - 42 * u, x + 21 * u, y - 45 * u, D_G, 4 * u); } };
  // waitress: dMan with a ponytail and apron
  const waitress = (x, y, h, col = D_W, o = {}) => { circle(x - h * 0.13, y - h * 0.9, h * 0.07, '#888'); dMan(x, y, h, col, o); fillRR(x - h * 0.1, y - h * 0.55, h * 0.2, h * 0.24, h * 0.025, '#555'); };
  const oldWoman = (x, y, h, col = D_L) => { circle(x, y - h * 1.0, h * 0.065, col); dMan(x, y, h, col); const u = h / 100; ring(x - 5 * u, y - 88 * u, 4.2 * u, '#222', 1.6 * u); ring(x + 5 * u, y - 88 * u, 4.2 * u, '#222', 1.6 * u); poly([[x - 13 * u, y - 50 * u], [x + 13 * u, y - 50 * u], [x + 23 * u, y - 24 * u], [x - 23 * u, y - 24 * u]], col); };
  const paper = (x, y, s, rot, title, o = {}) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-210, -280, 420, 560, 16, o.dim ? '#9a9a9a' : D_W); text(title, 0, -205, 52, 900, '#000', 'center', 0.04); line(-160, -155, 160, -155, '#000', 6); for (let i = 0; i < 5; i++) line(-160, -95 + i * 52, i % 2 ? 90 : 160, -95 + i * 52, '#999', 14); line(-140, 215, 140, 215, '#000', 5); ctx.restore(); };
  const plate = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(0, 0, 130, 38, D_W); ellipse(0, -6, 80, 20, '#bbb'); ellipse(-14, -18, 42, 22, '#666'); ellipse(36, -14, 28, 16, D_G); ctx.restore(); };
  const table = (x, y, w = 300) => { fillRR(x - w / 2, y - 250, w, 34, 14, D_W); line(x, y - 216, x, y - 8, D_G, 26); fillRR(x - 80, y - 18, 160, 18, 8, D_G); };
  const waves = (t, x, y, a0, a1, n = 3) => { for (let i = 0; i < n; i++) { const p = (t * 1.2 + i / n) % 1; ctx.beginPath(); ctx.arc(x, y, 30 + p * 150, a0, a1); ctx.strokeStyle = `rgba(255,255,255,${1 - p})`; ctx.lineWidth = 11; ctx.stroke(); } };
  const clock = (x, y, r, hr) => { circle(x, y, r, D_W); ring(x, y, r, D_G, 16); for (let i = 0; i < 12; i++) { const g = i * Math.PI / 6; line(x + Math.cos(g) * r * 0.78, y + Math.sin(g) * r * 0.78, x + Math.cos(g) * r * 0.9, y + Math.sin(g) * r * 0.9, '#000', 7); } const a = hr / 12 * Math.PI * 2 - Math.PI / 2, m = (hr % 1) * Math.PI * 2 - Math.PI / 2; line(x, y, x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, '#000', 18); line(x, y, x + Math.cos(m) * r * 0.72, y + Math.sin(m) * r * 0.72, '#000', 10); circle(x, y, 16, '#000'); };
  const chair = (x, y, s = 1, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-110, -330, 70, 220, 28, col); fillRR(-115, -160, 250, 64, 28, col); line(10, -100, 10, -20, D_G, 34); fillRR(-90, -30, 200, 30, 14, D_G); line(110, -150, 180, -60, D_G, 22); fillRR(40, -215, 110, 26, 13, D_L); fillRR(-130, -400, 90, 52, 24, col); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.22], [2, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('ONE DINER REGULAR'); ground();
      fillRR(190, 380, 700, 170, 20, D_W); dNum('$500,000', 468, 130, '#000');
      oldMan(230, 1218, 450, D_G); waitress(850, 1218, 440, D_W);
      const g = ease.inOut(seg(t, ch(L, 1) - 0.15, ch(L, 3) + 0.1)); paper(lerp(420, 640, g), 880 - Math.sin(g * Math.PI) * 120, 0.52, lerp(-0.14, 0.12, g), 'WILL');
      dStamp('HIS ESTATE', CX, 595, t, -0.4, 46, -0.03, true);
      dStamp('SHE WAS 17', CX, 1320, t, -0.4, 90, -0.05);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.16]], draw(t, a, c, L) {
      dHead('CHAGRIN FALLS, OHIO'); ground();
      fillRR(340, 400, 400, 200, 26, D_W); fillRR(340, 400, 400, 60, 26, D_G); dNum('1992', 535, 118, '#000');
      oldMan(CX, 1218, 500, D_W);
      dStamp('BILL, 82', 220, 760, t, ch(L, 1) - 0.05, 62, -0.08);
      dStamp('WIDOWED', 850, 880, t, ch(L, 2) - 0.05, 62, 0.07, true);
      dStamp('NO KIDS', CX, 1320, t, ch(L, 2) + 0.45, 90, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.18], [3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead("DINK'S DINER"); ground();
      const noon = t < ch(L, 1) + 0.55 ? 12.1 : lerp(12.1, 18.1, ease.inOut(seg(t, ch(L, 1) + 0.55, ch(L, 1) + 1.1)));
      clock(CX, 535, 150, noon);
      oldMan(250, 1218, 400, D_G, { cane: false }); table(610, 1218, 420); plate(610, 955, 1.25);
      for (let i = 0; i < 7; i++) { const p = pop(t, ch(L, 3) - 0.25 + i * 0.09, 0.25); if (p > 0) xf(195 + i * 115, 750, clamp(p), 0, () => { fillRR(150 + i * 115, 705, 90, 90, 16, D_W); line(170 + i * 115, 752, 190 + i * 115, 775, '#000', 12); line(190 + i * 115, 775, 222 + i * 115, 728, '#000', 12); }); }
      dStamp(t < ch(L, 3) - 0.3 ? 'LUNCH AND DINNER' : 'EVERY DAY', CX, 1320, t, t < ch(L, 3) - 0.3 ? ch(L, 1) : ch(L, 3) - 0.3, 76, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dding', 0.22]], draw(t, a, c, L) {
      dHead('THE WAITRESS'); ground();
      ctx.beginPath(); ctx.moveTo(CX - 70, 360); ctx.lineTo(CX + 70, 360); ctx.lineTo(CX + 330, 1218); ctx.lineTo(CX - 330, 1218); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,0.09)'; ctx.fill();
      waitress(CX, 1218, 600, D_W);
      const k = pop(t, ch(L, 2) - 0.1, 0.35); if (k > 0) xf(CX, 450, clamp(k), 0, () => { ctx.beginPath(); ctx.moveTo(CX - 160, 450); ctx.quadraticCurveTo(CX, 320, CX + 160, 450); ctx.quadraticCurveTo(CX, 580, CX - 160, 450); ctx.closePath(); ctx.fillStyle = D_W; ctx.fill(); circle(CX + Math.sin(t * 2.4) * 24, 450, 48, '#000'); });
      dStamp('CARA', 250, 800, t, ch(L, 1) - 0.05, 76, -0.08, true);
      dStamp('SHE PAID ATTENTION', CX, 1320, t, ch(L, 3) - 0.1, 64, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dknock', 0.18], [2, 'dmsg', 0.2]], draw(t, a, c, L) {
      dHead('IF HE WAS LATE'); ground();
      clock(300, 620, 180, lerp(12, 13.4, ease.inOut(seg(t, a, ch(L, 2)))));
      waitress(250, 1218, 360, D_W); oldMan(850, 1218, 360, D_G, { cane: false });
      fillRR(335, 900, 56, 96, 14, '#111'); strokeRR(335, 900, 56, 96, 14, D_W, 5);
      if (t > ch(L, 1) - 0.1) { waves(t, 395, 940, -0.8, 0.4); fillRR(720, 960, 56, 96, 14, '#111'); strokeRR(720, 960, 56, 96, 14, D_W, 5); }
      const b = pop(t, ch(L, 2) - 0.05, 0.35); if (b > 0) xf(700, 600, clamp(b), 0, () => { fillRR(520, 530, 460, 150, 56, D_W); poly([[560, 665], [650, 665], [500, 760]], D_W); text('YOU OKAY?', 750, 608, 66, 900, '#000', 'center', 0.02); });
      dStamp('SHE CALLED', CX, 1320, t, ch(L, 1) - 0.05, 92, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.18], [3, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('AFTER HER SHIFT'); ground();
      const card3 = (i, at, label, draw) => { const k = pop(t, at, 0.35); if (k <= 0) return; const y = 400 + i * 270; xf(CX, y + 115, clamp(k), 0, () => { fillRR(130, y, 820, 230, 30, '#161616'); strokeRR(130, y, 820, 230, 30, D_W, 6); draw(270, y + 115); text(label, 640, y + 118, 74, 900, D_W, 'center', 0.04); }); };
      card3(0, a + 0.05, 'ERRANDS', (x, y) => { poly([[x - 65, y - 40], [x + 65, y - 40], [x + 52, y + 80], [x - 52, y + 80]], D_W); ring(x, y - 45, 36, D_W, 12); });
      card3(1, ch(L, 2) - 0.1, 'HIS MAIL', (x, y) => { fillRR(x - 80, y - 52, 160, 104, 10, D_W); line(x - 74, y - 44, x, y + 8, '#000', 7); line(x + 74, y - 44, x, y + 8, '#000', 7); });
      card3(2, ch(L, 3) - 0.1, 'HIS BILLS', (x, y) => { fillRR(x - 55, y - 80, 110, 160, 8, D_W); text('$', x, y - 18, 70, 900, '#000', 'center', 0); line(x - 30, y + 38, x + 30, y + 38, '#777', 9); line(x - 30, y + 60, x + 30, y + 60, '#777', 9); });
      dStamp('SHE SHOWED UP', CX, 1320, t, ch(L, 3) + 0.2, 76, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.24], [3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('THE COLD PART');
      const k = pop(t, ch(L, 2) - 0.15, 0.4);
      if (k <= 0) { paper(CX, 780, 1.3, -0.05, 'WILL'); }
      else xf(CX, 780, clamp(k), 0, () => { paper(CX, 760, 1.35, 0.03, 'OLDER WILL'); fillRR(295, 700, 490, 150, 14, '#000'); text('LEAVE IT TO:', CX, 742, 36, 800, D_L, 'center', 0.12); text('ANOTHER WAITRESS', CX, 806, 44, 900, D_W, 'center', 0.02); });
      dStamp('NOT CARA', CX, 1320, t, ch(L, 3) - 0.05, 96, -0.06);
    } },
    { type: 'art', sfx: [[1, 'dwhooshsoft', 0.22], [3, 'dknock', 0.22]], draw(t, a, c, L) {
      dHead('THE FIRST WAITRESS'); ground();
      fillRR(760, 640, 240, 578, 10, '#1c1c1c'); strokeRR(760, 640, 240, 578, 10, D_W, 9);
      const go = ease.inOut(seg(t, a, ch(L, 1) + 0.3)); withFade(1 - 0.9 * seg(go, 0.75, 1), () => waitress(lerp(480, 880, go), 1218, 400, D_L, { run: go < 1 ? t * 8 : 0 }));
      oldMan(190, 1218, 400, D_G);
      const snap = t > ch(L, 1) - 0.05; ctx.save(); ctx.setLineDash([22, 18]); if (!snap) line(240, 900, lerp(480, 880, go) - 70, 900, D_W, 10); else { line(240, 900, 400, 900, D_G, 10); line(560, 940, 720, 940, D_G, 10); } ctx.restore();
      dStamp('LOST TOUCH', CX, 520, t, ch(L, 1) - 0.05, 92, -0.05);
      const nw = pop(t, ch(L, 2) - 0.05, 0.35); if (nw > 0) xf(450, 1010, clamp(nw), 0, () => paper(450, 1010, 0.48, -0.08, 'NEW WILL'));
      dStamp('SHE WAS OUT', CX, 1320, t, ch(L, 3) - 0.05, 84, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dcount', 0.16], [3, 'dding', 0.22]], draw(t, a, c, L) {
      dHead('NOVEMBER 1992');
      const n = ease.out(seg(t, a - 0.2, ch(L, 2) + 0.45)), v = Math.round(lerp(150000, 500000, n) / 5000) * 5000;
      fillRR(100, 390, 880, 240, 36, D_W); dNum('$' + v.toLocaleString(), 515, 160, '#000');
      [['HOUSE', '$141,000'], ['TREASURY NOTES', '$200,000'], ['JEWELRY', '$45,000'], ['CASH', '$21,000']].forEach(([n2, val], i) => { const k = dIn(t, a + 0.25 + i * 0.4, 0.3); if (k <= 0) return; const y = 700 + i * 128; withFade(k, () => { fillRR(130, y, 820, 106, 20, '#161616'); strokeRR(130, y, 820, 106, 20, D_D, 4); text(n2, 175, y + 56, 42, 800, D_L, 'left', 0.04); text(val, 905, y + 56, 50, 900, D_W, 'right', 0); }); });
      dStamp('ABOUT HALF A MILLION', CX, 1320, t, ch(L, 2) - 0.05, 58, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.18], [3, 'punch', 0.22]], draw(t, a, c, L) {
      const court = t > ch(L, 2) - 0.15;
      if (!court) { dHead('THE NEW WILL'); ground(); waitress(CX, 1218, 540, D_W); paper(790, 760, 0.55, 0.12, 'WILL'); dStamp('MOST OF IT: CARA', CX, 1320, t, ch(L, 0) + 0.15, 68, -0.04); return; }
      dHead('PROBATE COURT'); ground();
      const hit = ease.in(seg(t, ch(L, 3) - 0.25, ch(L, 3) + 0.02));
      ctx.save(); ctx.translate(690, 540); ctx.rotate(-1.0 + hit * 1.0); line(0, 0, -270, 0, D_L, 34); fillRR(-330, -90, 120, 180, 26, D_W); ctx.restore();
      fillRR(280, 640, 300, 60, 18, D_G);
      oldWoman(210, 1218, 360, D_L); waitress(870, 1218, 360, D_W);
      dStamp('SISTER, 86', 230, 790, t, ch(L, 2) - 0.05, 50, -0.08, true);
      dStamp('SHE FOUGHT IT', CX, 1320, t, ch(L, 3) - 0.05, 88, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.18], [3, 'dding', 0.24]], draw(t, a, c, L) {
      dHead('THE SETTLEMENT');
      const k = ease.out(seg(t, ch(L, 2) - 0.2, ch(L, 3) + 0.2)), r = 330, y = 760;
      circle(CX, y, r, '#333'); ctx.beginPath(); ctx.moveTo(CX, y); ctx.arc(CX, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.92 * k); ctx.closePath(); ctx.fillStyle = D_W; ctx.fill(); ring(CX, y, r, D_W, 8);
      if (k > 0.6) withFade(seg(k, 0.6, 0.9), () => { fillRR(CX - 170, y - 65, 340, 130, 20, '#000'); text('CARA', CX, y + 4, 80, 900, D_W, 'center', 0.08); });
      dStamp('REPORTS SAY', CX, 1180, t, ch(L, 1) - 0.05, 50, -0.03, true);
      dStamp(t < ch(L, 3) - 0.1 ? 'THEY SETTLED' : 'NEARLY ALL OF IT', CX, 1320, t, t < ch(L, 3) - 0.1 ? a + 0.05 : ch(L, 3) - 0.1, 68, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('YOUR SHOP'); ground();
      chair(520, 1218, 1.5); const f = 0.75 - 0.5 * dIn(t, ch(L, 2) - 0.2, 1.2); withFade(f, () => dotPerson(520, 800, 330, D_W));
      dBig('?', 520, t, ch(L, 3) - 0.1, 300);
      dStamp('REGULARS NOTICE', CX, 1320, t, ch(L, 1) - 0.05, 68, -0.04);
      if (t > ch(L, 2) - 0.1) { fillRR(60, 1255, 960, 130, 10, '#000'); dStamp('WHO CHECKED ON THEM?', CX, 1320, t, ch(L, 2) - 0.1, 58, -0.04, true); }
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], msg: ['Been thinking of you.', 'Chair’s open this week.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'waitress', who: 'Marcus', scenes: S };
})();
