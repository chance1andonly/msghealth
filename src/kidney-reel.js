// MsgHealth · kidney (Seattle, 2008: Starbucks barista Sandie Andersen is a match and gives a kidney to Annamarie Ausnes, a customer of three years) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const bean = (x, y, s = 1, col = D_W, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(40, -170);
    ctx.bezierCurveTo(-130, -180, -170, -40, -160, 30); ctx.bezierCurveTo(-140, 180, 20, 215, 95, 130); ctx.bezierCurveTo(140, 75, 60, 55, 62, 0); ctx.bezierCurveTo(64, -55, 140, -65, 105, -125); ctx.bezierCurveTo(90, -150, 70, -168, 40, -170); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); };
  const cup = (x, y, s = 1, label = '') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-130, -170], [130, -170], [92, 190], [-92, 190]], D_W); fillRR(-148, -208, 296, 46, 14, D_L); fillRR(-100, -240, 200, 40, 16, D_L); poly([[-118, -55], [118, -55], [104, 75], [-104, 75]], D_D); if (label) text(label, 0, 12, 44, 900, D_W, 'center', 0.04); ctx.restore(); };
  const steam = (t, x, y) => { for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let k = 0; k <= 20; k++) { const yy = y - k * 8, xx = x - 70 + i * 70 + Math.sin(k * 0.45 - t * 4 + i) * 16; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke(); } };
  const counter = (y = 960) => { fillRR(60, y, 960, 46, 12, D_W); fillRR(90, y + 46, 900, 214, 0, D_K); strokeRR(90, y + 46, 900, 214, 8, D_D, 5); };
  const box = (x, y, w, h) => { fillRR(x, y, w, h, 28, D_K); strokeRR(x, y, w, h, 28, D_G, 5); };
  const cross = (x, y, s, col = D_W) => { line(x - s, y - s, x + s, y + s, col, s * 0.3); line(x + s, y - s, x - s, y + s, col, s * 0.3); };
  const S = [
    { type: 'art', sfx: [[3, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('SEATTLE · 2008');
      const k = ease.back(seg(t, -0.2, 0.3)), kk = ease.inOut(seg(t, ch(L, 2) - 0.2, ch(L, 3) + 0.2));
      steam(t, 340, 520);
      xf(340, 780, 0.9 + 0.1 * clamp(k, 0, 1.1), 0, () => cup(340, 780, 1.15, 'COFFEE'));
      xf(780, 770, 0.9 + 0.1 * clamp(k, 0, 1.1), 0, () => { circle(780, 770, 215, D_K); ring(780, 770, 215, D_W, 8); bean(790, 770, 0.92 + 0.05 * Math.sin(t * 5), D_W, 0.15 - kk * 0.25); });
      dStamp('A BARISTA GAVE', CX, 1130, t, -0.4, 82, -0.04, true);
      dStamp(t > ch(L, 3) - 0.1 ? 'HER KIDNEY' : 'A REGULAR...', CX, 1315, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : -0.4, 100, 0.02);
    } },
    { type: 'art', sfx: [[4, 'dding', 0.14]], draw(t, a, c, L) {
      dHead('THE SAME COUNTER');
      dMan(300, 960, 400, D_G); poly([[245, 740], [355, 740], [370, 860], [230, 860]], D_W);
      const w = ease.out(seg(t, a, a + 1.4)); dMan(lerp(1010, 770, w), 1198, 540, D_W, { run: w < 1 ? t * 12 : 0 }); counter(960);
      cup(520, 892, 0.34);
      for (let i = 0; i < 15; i++) { const e = pop(t, ch(L, 2) + i * 0.13, 0.25); if (e <= 0) continue; const x = 170 + (i % 8) * 106, y = 405 + Math.floor(i / 8) * 108; xf(x, y, clamp(e), 0, () => cup(x, y, 0.19)); }
      dStamp(t > ch(L, 4) - 0.15 ? '3 YEARS' : t > ch(L, 1) - 0.1 ? 'SANDIE ANDERSEN' : 'THE BARISTA', CX, 1320, t, t > ch(L, 4) - 0.15 ? ch(L, 4) - 0.15 : t > ch(L, 1) - 0.1 ? ch(L, 1) - 0.1 : a + 0.1, t > ch(L, 4) - 0.15 ? 96 : 74, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.22], [4, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('THE CUSTOMER');
      if (t < ch(L, 3) - 0.15) { const f = ease.out(seg(t, ch(L, 1), ch(L, 2) + 0.5)); const g = Math.round(lerp(255, 80, f)), col = `rgb(${g},${g},${g})`;
        bean(340, 700, 1.15, col, 0.15); ctx.save(); ctx.translate(740, 700); ctx.scale(-1, 1); bean(0, 0, 1.15, col, 0.15); ctx.restore();
        box(200, 990, 680, 70); fillRR(214, 1004, lerp(652, 100, f), 42, 14, D_W); text('KIDNEY FUNCTION', CX, 1120, 46, 800, D_L, 'center', 0.14);
        dStamp(t > ch(L, 2) - 0.1 ? 'FAILING' : 'ANNAMARIE', CX, 1320, t, t > ch(L, 2) - 0.1 ? ch(L, 2) - 0.1 : a + 0.2, 100, -0.04); }
      else { ground(1080); [[310, 'HUSBAND'], [770, 'SON']].forEach(([x, n], i) => { const at = ch(L, 3) - 0.1 + i * 0.35, e = pop(t, at, 0.3); if (e <= 0) return; xf(x, 820, clamp(e), 0, () => { dMan(x, 1075, 500, D_G); text(n, x, 1160, 56, 900, D_W, 'center', 0.08); }); const q = pop(t, ch(L, 4) - 0.1 + i * 0.25, 0.3); if (q > 0) xf(x, 780, clamp(q), 0, () => cross(x, 780, 120)); });
        dStamp('NO MATCH', CX, 1325, t, ch(L, 4) - 0.1, 106, -0.04); }
    } },
    { type: 'art', sfx: [[4, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('THE BLOOD TEST');
      if (t < ch(L, 2) - 0.15) { cup(CX, 760, 1.5, 'CUSTOMER'); dStamp('JUST A CUSTOMER', CX, 1260, t, ch(L, 1) - 0.1, 82, -0.04); }
      else { const f = ease.inOut(seg(t, ch(L, 2), ch(L, 4) + 0.2));
        fillRR(420, 430, 240, 70, 20, D_L); fillRR(450, 500, 180, 560, 90, D_K); const h = 420 * f; if (h > 4) fillRR(468, 1042 - h, 144, h, 70, D_G); strokeRR(450, 500, 180, 560, 90, D_W, 9);
        for (let i = 0; i < 5; i++) line(630, 600 + i * 90, 690, 600 + i * 90, D_D, 8);
        fillRR(300, 690, 480, 150, 14, D_W); text('SANDIE', CX, 767, 84, 900, '#000', 'center', 0.08);
        dStamp(t > ch(L, 4) - 0.1 ? 'ANYWAY' : 'SHE GOT TESTED', CX, 1300, t, t > ch(L, 4) - 0.1 ? ch(L, 4) - 0.1 : ch(L, 2) - 0.05, 94, -0.04); }
    } },
    { type: 'art', sfx: [[1, 'dding', 0.22]], draw(t, a, c, L) {
      dHead('THE RESULT'); const k = ease.out(seg(t, a, ch(L, 1) + 0.15)), gap = lerp(330, 0, k);
      ctx.save(); ctx.translate(CX - 230 - gap * 0.5, 730); bean(0, 0, 1.05, D_G, 0.15); ctx.restore();
      ctx.save(); ctx.translate(CX + 230 + gap * 0.5, 730); ctx.scale(-1, 1); bean(0, 0, 1.05, D_W, 0.15); ctx.restore();
      const e = pop(t, ch(L, 1), 0.35); if (e > 0) xf(CX, 730, clamp(e), 0, () => { circle(CX, 730, 130, '#000'); ring(CX, 730, 130, D_W, 10); check(CX, 730, 150, D_W, 28); });
      dStamp('A MATCH', CX, 1220, t, ch(L, 1) - 0.05, 150, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dwhooshsoft', 0.18], [4, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('MARCH 2008');
      [[260, D_G], [820, D_W]].forEach(([x, col]) => { fillRR(x - 190, 960, 380, 50, 20, D_L); line(x - 150, 1010, x - 150, 1130, D_D, 18); line(x + 150, 1010, x + 150, 1130, D_D, 18); circle(x - 110, 905, 52, col); fillRR(x - 60, 880, 230, 80, 36, col); });
      circle(CX, 470, 90, D_W); for (let i = 0; i < 7; i++) { const an = Math.PI * (0.15 + i * 0.117); line(CX + Math.cos(an) * 120, 470 + Math.sin(an) * 120, CX + Math.cos(an) * 190, 470 + Math.sin(an) * 190, D_D, 10); }
      const k = ease.inOut(seg(t, ch(L, 1), ch(L, 3) + 0.4)), x = lerp(260, 820, k), y = 800 - Math.sin(k * Math.PI) * 130; bean(x, y, 0.48, D_W, k * 6.28);
      const w = t > ch(L, 4) - 0.1;
      if (w) { ctx.beginPath(); const p = seg(t, ch(L, 4) - 0.1, ch(L, 4) + 0.6); for (let i = 0; i <= 60 * p; i++) { const xx = 160 + i * 12.6, yy = 1180 - (i % 20 === 9 ? 70 : i % 20 === 11 ? -40 : 0); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.strokeStyle = D_W; ctx.lineWidth = 9; ctx.stroke(); }
      dStamp(w ? 'IT WORKED' : 'SURGERY', CX, 1320, t, w ? ch(L, 4) - 0.1 : a + 0.15, 100, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.14]], draw(t, a, c, L) {
      dHead('ALL THAT BECAUSE');
      dMan(260, 960, 420, D_G); poly([[200, 735], [320, 735], [335, 860], [185, 860]], D_W); dMan(810, 1198, 550, D_W); counter(960);
      const k = ease.inOut(seg(t, ch(L, 1) - 0.2, ch(L, 2) + 0.2)); cup(lerp(360, 660, k), 885, 0.36);
      const e = pop(t, ch(L, 1) - 0.1, 0.35); if (e > 0) xf(CX, 480, clamp(e), 0, () => { fillRR(220, 420, 640, 130, 24, D_K); strokeRR(220, 420, 640, 130, 24, D_G, 5); text('3 YEARS OF MORNINGS', CX, 487, 46, 900, D_W, 'center', 0.06); });
      dStamp('SHE KNEW HER', CX, 1320, t, ch(L, 1) - 0.05, 100, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('YOUR CHAIR'); ground();
      fillRR(650, 760, 90, 260, 36, D_G); fillRR(680, 940, 330, 100, 34, D_L); fillRR(820, 1035, 60, 130, 14, D_G); fillRR(720, 1155, 260, 60, 26, D_W); fillRR(665, 700, 62, 70, 24, D_L);
      fillRR(385, 1000, 160, 45, 18, D_D); line(465, 1045, 465, 1180, D_D, 26); fillRR(400, 1180, 130, 30, 12, D_D); dMan(260, 1215, 560, D_W, { run: Math.sin(t * 6) * 0.25 }); dotPerson(460, 960, 200, D_G); line(360, 800 + Math.sin(t * 14) * 14, 440, 860, D_L, 14);
      for (let i = 0; i < 6; i++) { const e = pop(t, ch(L, 2) - 0.1 + i * 0.22, 0.25); if (e <= 0) continue; const x = 190 + i * 140; xf(x, 500, clamp(e), 0, () => { box(x - 58, 440, 116, 130); text('WK', x, 478, 28, 800, D_G, 'center', 0.08); text(String(i + 1), x, 530, 52, 900, D_W, 'center', 0); }); }
      dStamp(t > ch(L, 3) - 0.1 ? 'TOO BUSY TO NOTICE' : 'YOUR REGULARS', CX, 1320, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : a + 0.15, 70, -0.04);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Tasha', 92], ['Devon', 83], ['Marcus', 44], ['Jo', 30]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'kidney', who: 'Marcus', scenes: S };
})();
