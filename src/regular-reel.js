// MsgHealth · regular (Salem, Oregon, 2016: pizza shop staff notice a regular has not ordered for 11 days and send someone to check) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  // a whole pizza, radius r
  const pie = (x, y, r, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); circle(0, 0, r, D_L); circle(0, 0, r * 0.84, D_W); for (let i = 0; i < 8; i++) { const g = i * Math.PI / 4; line(0, 0, Math.cos(g) * r * 0.84, Math.sin(g) * r * 0.84, '#999', Math.max(3, r * 0.025)); } for (let i = 0; i < 8; i++) { const g = i * Math.PI / 4 + 0.4, d = r * (i % 2 ? 0.56 : 0.34); circle(Math.cos(g) * d, Math.sin(g) * d, r * 0.1, '#555'); } ctx.restore(); };
  const box = (x, y, w, h = 54) => { fillRR(x - w / 2, y - h, w, h, 8, D_W); strokeRR(x - w / 2, y - h, w, h, 8, '#000', 5); circle(x, y - h / 2, h * 0.24, D_G); };
  // house with feet at (x, y)
  const house = (x, y, s = 1, o = {}) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    fillRR(-260, -380, 520, 380, 8, '#2c2c2c'); strokeRR(-260, -380, 520, 380, 8, D_W, 9); poly([[-300, -370], [0, -580], [300, -370]], D_G);
    fillRR(60, -300, 150, 150, 8, o.lit ? '#f2f2f2' : '#111'); line(135, -300, 135, -150, '#000', 8); line(60, -225, 210, -225, '#000', 8);
    if (o.door !== false) { fillRR(-180, -260, 140, 260, 8, D_L); circle(-62, -125, 12, '#222'); } else fillRR(-180, -260, 140, 260, 8, '#f2f2f2');
    ctx.restore(); };
  const worker = (x, y, h, col, o = {}) => { dMan(x, y, h, col, o); fillRR(x - h * 0.14, y - h * 1.02, h * 0.28, h * 0.07, h * 0.035, '#555'); fillRR(x, y - h * 0.975, h * 0.19, h * 0.024, 4, '#555'); };
  const car = (x, y, s = 1, kind = '') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (kind === 'amb') { fillRR(-200, -230, 290, 180, 20, D_W); fillRR(80, -180, 130, 130, 24, D_W); fillRR(115, -160, 75, 55, 10, '#333'); fillRR(-80, -190, 40, 110, 4, '#000'); fillRR(-115, -155, 110, 40, 4, '#000'); fillRR(-70, -262, 90, 32, 12, D_L); }
    else { fillRR(-190, -130, 380, 85, 36, D_W); fillRR(-100, -200, 200, 90, 30, D_L); fillRR(-80, -182, 70, 54, 8, '#222'); fillRR(10, -182, 70, 54, 8, '#222'); if (kind === 'cop') fillRR(-45, -232, 90, 32, 10, D_G); if (kind === 'pizza') { fillRR(-60, -262, 120, 62, 8, D_W); circle(0, -231, 20, D_G); } }
    [-115, 115].forEach((wx) => { circle(wx, -45, 48, '#111'); ring(wx, -45, 48, D_W, 9); circle(wx, -45, 14, D_L); }); ctx.restore(); };
  const waves = (t, x, y, a0, a1, n = 3) => { for (let i = 0; i < n; i++) { const p = (t * 1.2 + i / n) % 1; ctx.beginPath(); ctx.arc(x, y, 30 + p * 170, a0, a1); ctx.strokeStyle = `rgba(255,255,255,${1 - p})`; ctx.lineWidth = 11; ctx.stroke(); } };
  const chair = (x, y, s = 1, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-110, -330, 70, 220, 28, col); fillRR(-115, -160, 250, 64, 28, col); line(10, -100, 10, -20, D_G, 34); fillRR(-90, -30, 200, 30, 14, D_G); line(110, -150, 180, -60, D_G, 22); fillRR(40, -215, 110, 26, 13, D_L); fillRR(-130, -400, 90, 52, 24, col); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[1, 'dimpact', 0.28], [2, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('ONE PIZZA REGULAR'); const stop = dIn(t, ch(L, 1) - 0.1, 0.3);
      box(CX, 1215, 640, 90); pie(CX, 820, 300, t * 0.25);
      if (stop > 0) withFade(stop, () => { ring(CX, 820, 335, D_W, 40); ring(CX, 820, 335, '#000', 6); line(CX - 245, 575, CX + 245, 1065, '#000', 70); line(CX - 245, 575, CX + 245, 1065, D_W, 42); });
      dStamp('11 DAYS', CX, 445, t, -0.4, 118, -0.05);
      dStamp('SOMEBODY NOTICED', CX, 1320, t, ch(L, 2) - 0.05, 66, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dcount', 0.18], [3, 'dimpact', 0.26]], draw(t, a, c, L) {
      dHead('SALEM, OREGON · 2016'); ground();
      house(330, 1218, 0.95, { lit: true });
      const n = ease.out(seg(t, ch(L, 1) - 0.2, ch(L, 3) + 0.2)), k = Math.round(11 * n);
      for (let i = 0; i < k; i++) box(830 + (i % 2) * 14, 1216 - i * 56, 260);
      dStamp("DOMINO'S", 330, 460, t, ch(L, 2) - 0.05, 88, -0.05);
      dStamp('AT LEAST 7 YEARS', CX, 1320, t, ch(L, 2) + 0.35, 68, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.26], [3, 'dimpact', 0.2]], draw(t, a, c, L) {
      dHead('HIS ORDERS');
      fillRR(110, 410, 860, 780, 30, '#151515'); strokeRR(110, 410, 860, 780, 30, D_W, 6);
      ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach((d, i) => text(d, 180 + i * 120, 475, 40, 900, D_G, 'center', 0));
      const stopAt = ch(L, 2) - 0.15, filled = Math.floor(21 * ease.out(seg(t, a, stopAt)));
      let used = 0;
      for (let i = 0; i < 35; i++) { const x = 180 + (i % 7) * 120, y = 575 + Math.floor(i / 7) * 130; strokeRR(x - 50, y - 52, 100, 104, 14, '#444', 4); if (i < 21 && [0, 2, 4, 5].includes(i % 7)) { if (used++ < filled) pie(x, y, 38); } if (i >= 21 && t > stopAt + (i - 21) * 0.08) text('—', x, y, 50, 900, D_D, 'center', 0); }
      if (t < ch(L, 2)) dStamp('LIKE CLOCKWORK', CX, 1300, t, ch(L, 1) - 0.05, 66, -0.04, true);
      dStamp('NOTHING', CX, 1015, t, ch(L, 2), 150, -0.08);
    } },
    { type: 'art', sfx: [[1, 'dcount', 0.18], [3, 'dhit', 0.24]], draw(t, a, c, L) {
      dHead('AT THE STORE'); ground();
      const n = Math.max(1, Math.round(11 * ease.out(seg(t, a - 0.1, ch(L, 1)))));
      fillRR(300, 400, 480, 330, 34, D_W); fillRR(300, 400, 480, 90, 34, D_G); text('DAY', CX, 452, 50, 900, '#000', 'center', 0.16); dNum(String(n), 620, 210, '#000');
      worker(260, 1218, 390, D_L); worker(540, 1218, 420, D_W, { arms: undefined }); worker(820, 1218, 380, D_G);
      const q = pop(t, ch(L, 2) - 0.1, 0.35); if (q > 0) [260, 540, 820].forEach((x, i) => xf(x, 770, clamp(q), 0, () => text('?', x, 770 - (i === 1 ? 20 : 0), 90, 900, D_W, 'center', 0)));
      dStamp('NOT LIKE HIM', CX, 1320, t, ch(L, 3) - 0.05, 86, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dwhoosh', 0.18], [3, 'dknock', 0.26]], draw(t, a, c, L) {
      dHead('THE CHECK'); ground();
      const there = ease.inOut(seg(t, a, ch(L, 2) - 0.2));
      house(700, 1218, 1.02, { lit: true });
      car(lerp(-200, 200, there), 1218, 0.78, 'pizza');
      const walk = dIn(t, ch(L, 1) + 0.25, 0.6); if (walk > 0) worker(lerp(330, 475, walk), 1218, 290, D_W, { run: walk < 1 ? t * 8 : 0 });
      const tv = dIn(t, ch(L, 2) - 0.05, 0.25); if (tv > 0) withFade(tv, () => waves(t, 838, 990, -1.1, 0.5));
      dStamp('LIGHTS ON · TV ON', CX, 470, t, ch(L, 2), 64, -0.04, true);
      dStamp('NO ANSWER', CX, 1320, t, ch(L, 3) - 0.02, 96, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dglitch', 0.14], [3, 'dimpact', 0.28]], draw(t, a, c, L) {
      dHead('THE CALL');
      const big = dIn(t, ch(L, 3) - 0.15, 0.3);
      withFade(1 - big, () => { fillRR(340, 400, 400, 780, 64, '#0f0f0f'); strokeRR(340, 400, 400, 780, 64, D_W, 10); fillRR(480, 425, 120, 28, 14, D_D); dotPerson(CX, 620, 220, D_G); text('CALLING…', CX, 800, 40, 800, D_L, 'center', 0.1);
        const v = dIn(t, ch(L, 1) - 0.1, 0.25); if (v > 0) withFade(v, () => { fillRR(370, 880, 340, 130, 24, D_W); text('VOICEMAIL', CX, 948, 52, 900, '#000', 'center', 0.04); });
        circle(CX, 1100, 50, D_G); });
      if (big > 0) { waves(t, 330, 790, Math.PI * 0.65, Math.PI * 1.35); waves(t, 750, 790, -Math.PI * 0.35, Math.PI * 0.35); dBig('911', 790, t, ch(L, 3) - 0.15, 330); }
      dStamp('THEY CALLED', CX, 1320, t, ch(L, 2) - 0.05, 88, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dknock', 0.2], [2, 'dhit', 0.24]], draw(t, a, c, L) {
      dHead('DEPUTIES ARRIVE'); ground();
      house(690, 1218, 1.02, { lit: true });
      car(170, 1218, 0.7, 'cop'); const bl = 0.5 + 0.5 * Math.sin(t * 6); circle(170, 1048, 24, `rgba(255,255,255,${0.35 + 0.5 * bl})`);
      worker(375, 1218, 320, D_L); worker(500, 1218, 335, D_W);
      const h = dIn(t, ch(L, 2) - 0.15, 0.25); if (h > 0) withFade(h, () => { waves(t, 838, 920, -2.3, -0.8); xf(780, 560, pop(t, ch(L, 2) - 0.15, 0.35), 0, () => { fillRR(610, 490, 340, 150, 50, D_W); poly([[790, 630], [860, 630], [845, 720]], D_W); text('HELP!', 780, 568, 78, 900, '#000', 'center', 0.04); }); });
      dStamp('HE WAS INSIDE', CX, 1320, t, ch(L, 1) + 0.2, 80, -0.04);
    } },
    { type: 'art', sfx: [[1, 'punch', 0.3], [2, 'dwhoosh', 0.2]], draw(t, a, c, L) {
      dHead('NO WAITING'); ground();
      const br = ease.in(seg(t, ch(L, 1) - 0.1, ch(L, 1) + 0.3)), go = ease.in(seg(t, ch(L, 3), a + 3.2));
      if (t < ch(L, 2) - 0.1) {
        fillRR(340, 450, 400, 768, 10, '#f2f2f2'); strokeRR(340, 450, 400, 768, 10, D_G, 22);
        ctx.save(); ctx.translate(370, 1210); ctx.rotate(br * 1.32); fillRR(0, -735, 340, 735, 14, D_L); strokeRR(0, -735, 340, 735, 14, '#000', 7); circle(290, -350, 22, '#222'); ctx.restore();
        worker(195, 1218, 440, D_W, { rot: br * 0.25 });
        if (br > 0.5) for (let i = 0; i < 18; i++) { const p = seg(t, ch(L, 1), ch(L, 1) + 0.7); line(540 + Math.cos(i * 2.2) * (80 + p * 330), 840 + Math.sin(i * 2.2) * (80 + p * 330), 540 + Math.cos(i * 2.2) * (125 + p * 370), 840 + Math.sin(i * 2.2) * (125 + p * 370), `rgba(255,255,255,${1 - p})`, 12); }
        dStamp('BOOM', 850, 560, t, ch(L, 1), 96, 0.1);
      } else {
        const k = dIn(t, ch(L, 2) - 0.1, 0.35); car(lerp(-300, 510, k) + go * 330, 1218, 1.55, 'amb');
        for (let i = 0; i < 5; i++) line(90, 850 + i * 62, 150 + (i % 2) * 70, 850 + i * 62, D_D, 12);
        dStamp('TO THE HOSPITAL', CX, 560, t, ch(L, 3) - 0.1, 72, -0.04);
      }
      dStamp('DOOR: BROKEN', CX, 1320, t, ch(L, 1) + 0.2, 80, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.22], [3, 'dthud', 0.26]], draw(t, a, c, L) {
      const q = t > ch(L, 3) - 0.15;
      dHead(q ? 'YOUR SHOP' : 'WHY HE LIVED'); ground();
      if (!q) { const ex = CX, ey = 780; ctx.beginPath(); ctx.moveTo(ex - 340, ey); ctx.quadraticCurveTo(ex, ey - 320, ex + 340, ey); ctx.quadraticCurveTo(ex, ey + 320, ex - 340, ey); ctx.closePath(); ctx.strokeStyle = D_W; ctx.lineWidth = 22; ctx.stroke(); circle(ex + Math.sin(t * 2) * 30, ey, 125, D_W); circle(ex + Math.sin(t * 2) * 30, ey, 55, '#000');
        dStamp('SOMEBODY NOTICED', CX, 1320, t, ch(L, 1) - 0.05, 68, -0.04); }
      else { chair(520, 1218, 1.5); const f = 0.75 - 0.55 * dIn(t, ch(L, 3), 0.9); withFade(f, () => dotPerson(520, 800, 330, D_W));
        dBig('?', 520, t, ch(L, 3) + 0.15, 300);
        dStamp('DO YOU NOTICE?', CX, 1320, t, ch(L, 3) - 0.1, 76, -0.04); }
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.22]], msg: ['Missed you lately.', 'You good? Chair’s open.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'regular', who: 'Marcus', scenes: S };
})();
