// MsgHealth · plantfire (2000: a ten minute fire at a chip plant; Nokia follows up daily, Ericsson waits) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  // flames standing on (x, y), w wide and h tall; smooth sway so nothing strobes
  const fire = (t, x, y, w, h) => { [[1, D_G, 0], [0.74, D_L, 1.7], [0.45, D_W, 3.1]].forEach(([s, col, ph]) => { const n = 5; ctx.beginPath(); ctx.moveTo(x - w * s / 2, y); for (let i = 0; i < n; i++) { const px = x - w * s / 2 + (i + 0.5) * w * s / n, hh = h * s * (0.55 + 0.45 * Math.sin(Math.PI * (i + 0.5) / n)) * (1 + 0.12 * Math.sin(t * 5 + i * 1.9 + ph)); ctx.quadraticCurveTo(px - w * s / n * 0.4, y - hh * 0.5, px + Math.sin(t * 3.5 + i + ph) * 14, y - hh); ctx.quadraticCurveTo(px + w * s / n * 0.1, y - hh * 0.35, px + w * s / n * 0.5, y - h * s * 0.2); } ctx.lineTo(x + w * s / 2, y); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }); };
  const smoke = (t, x, y, n = 8, sp = 1) => { for (let i = 0; i < n; i++) { const p = (t * 0.28 * sp + i / n) % 1; circle(x + Math.sin(i * 2.1) * 70 + p * 130, y - p * 330, 30 + p * 80, `rgba(170,170,170,${0.45 * (1 - p)})`); } };
  const factory = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-340, -300, 680, 300, 8, '#303030'); strokeRR(-340, -300, 680, 300, 8, D_W, 9); for (let i = 0; i < 3; i++) poly([[-340 + i * 200, -300], [-340 + i * 200, -420], [-160 + i * 200, -300]], D_G); fillRR(220, -520, 70, 220, 8, D_L); for (let i = 0; i < 5; i++) fillRR(-300 + i * 125, -210, 80, 80, 8, '#151515'); fillRR(-45, -110, 90, 110, 6, D_L); ctx.restore(); };
  const chip = (x, y, s, col = D_W, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); for (let i = -2; i <= 2; i++) { line(i * 20, -75, i * 20, 75, D_L, 9); line(-75, i * 20, 75, i * 20, D_L, 9); } fillRR(-55, -55, 110, 110, 10, col); fillRR(-25, -25, 50, 50, 6, '#222'); ctx.restore(); };
  // an old candy-bar mobile phone centred on (x, y)
  const mobile = (x, y, s = 1, col = D_W, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(60, -330, 40, 90, 14, col); fillRR(-120, -270, 240, 540, 70, col); fillRR(-85, -200, 170, 190, 18, '#1a1a1a'); for (let r = 0; r < 4; r++) for (let i = 0; i < 3; i++) ellipse(-60 + i * 60, 45 + r * 52, 22, 17, '#333'); ctx.restore(); };
  const bolt = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[30, -260], [-80, 20], [-5, 10], [-60, 240], [100, -50], [15, -40], [95, -260]], D_W); ctx.restore(); };
  const check = (x, y, s = 1, col = '#000') => { line(x - 30 * s, y + 2 * s, x - 8 * s, y + 26 * s, col, 15 * s); line(x - 8 * s, y + 26 * s, x + 34 * s, y - 26 * s, col, 15 * s); };
  const plane = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-150, -30, 290, 60, 30, D_W); poly([[-20, -10], [-90, -140], [-40, -140], [60, -10]], D_L); poly([[-20, 10], [-90, 140], [-40, 140], [60, 10]], D_L); poly([[-140, -20], [-180, -90], [-140, -90], [-90, -20]], D_W); ctx.restore(); };
  const name = (s, x, y, col = D_W) => text(s, x, y, 56, 900, col, 'center', 0.1);
  const S = [
    { type: 'art', sfx: [[2, 'dimpact', 0.22], [3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('A TEN MINUTE FIRE'); ground();
      mobile(CX, 840, 1.0, D_W, -0.12); smoke(t, CX - 90, 850, 8); fire(t, CX, 1215, 760, 440);
      dStamp('$400 MILLION', CX, 455, t, -0.4, 100, -0.05);
      dStamp('GONE', CX, 1320, t, ch(L, 3) - 0.05, 110, -0.06);
    } },
    { type: 'art', sfx: [[1, 'dwhooshsoft', 0.2], [3, 'dimpact', 0.22]], draw(t, a, c, L) {
      dHead('NEW MEXICO · MARCH 2000'); ground();
      line(130, 1218, 130, 560, D_G, 26); line(50, 620, 210, 620, D_G, 18); ctx.beginPath(); ctx.moveTo(210, 620); ctx.quadraticCurveTo(300, 800, 360, 870); ctx.strokeStyle = D_D; ctx.lineWidth = 6; ctx.stroke();
      factory(650, 1218, 1.05);
      const hit = ch(L, 1) - 0.05, k = seg(t, hit, hit + 0.12); if (k > 0) withFade(k * (1 - 0.55 * seg(t, hit + 0.6, hit + 1.4)), () => bolt(185, 590, 0.82));
      const f = dIn(t, ch(L, 3) - 0.2, 0.7); if (f > 0) { smoke(t, 600, 860, 8); fire(t, 640, 920, 520 * f, 300 * f); }
      dStamp('CHIP FACTORY', CX, 1320, t, ch(L, 3) - 0.05, 82, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dwhooshsoft', 0.2], [3, 'dding', 0.24]], draw(t, a, c, L) {
      dHead('THE PROMISE'); ground();
      factory(CX, 1218, 0.9); smoke(t, CX - 80, 860, 5, 0.6);
      const k = pop(t, ch(L, 2) - 0.15, 0.4); if (k > 0) xf(CX, 560, clamp(k), 0, () => { fillRR(170, 420, 740, 260, 60, D_W); poly([[470, 670], [590, 670], [520, 780]], D_W); text('BACK IN', CX, 500, 66, 900, '#000', 'center', 0.06); text('ONE WEEK', CX, 595, 96, 900, '#000', 'center', 0.02); });
      dStamp('FIRE: OUT', CX, 1320, t, a + 0.05, 86, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dmsg', 0.22], [2, 'dimpact', 0.26]], draw(t, a, c, L) {
      dHead('SAME NEWS'); ground();
      line(CX, 430, CX, 1200, D_D, 8);
      mobile(270, 850, 0.82, D_W, -0.08); mobile(810, 850, 0.82, D_L, 0.08);
      const k = ease.out(seg(t, a + 0.1, ch(L, 1) + 0.3)); [270, 810].forEach((x) => { ctx.save(); ctx.globalAlpha *= clamp(k * 1.6); env(x - 85, lerp(300, 450, k), 170, 105, '#ffffff'); ctx.restore(); });
      const n = pop(t, ch(L, 2) - 0.1, 0.35); if (n > 0) withFade(n, () => { name('NOKIA', 270, 1150); name('ERICSSON', 810, 1150, D_L); });
      dStamp('TWO PHONE GIANTS', CX, 1320, t, ch(L, 0) + 0.15, 68, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dcount', 0.18], [3, 'dcheck', 0.24]], draw(t, a, c, L) {
      dHead('NOKIA');
      fillRR(140, 420, 800, 770, 30, D_W); fillRR(140, 420, 800, 130, 30, D_G); text('CALL THE PLANT', CX, 486, 64, 900, '#000', 'center', 0.06);
      for (let i = 0; i < 20; i++) { const x = 250 + (i % 5) * 145, y = 640 + Math.floor(i / 5) * 145; strokeRR(x - 58, y - 58, 116, 116, 12, '#bbb', 4); const e = pop(t, ch(L, 1) - 0.2 + i * 0.13, 0.22); if (e > 0) xf(x, y, clamp(e), 0, () => check(x, y)); }
      dStamp('EVERY. DAY.', CX, 1300, t, ch(L, 3) - 0.05, 94, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dwhoosh', 0.18], [2, 'dding', 0.2], [4, 'dcheck', 0.2]], draw(t, a, c, L) {
      dHead('THEN THEY MOVED'); ground();
      fillRR(690, 470, 280, 420, 12, '#2c2c2c'); strokeRR(690, 470, 280, 420, 12, D_W, 9); for (let r = 0; r < 4; r++) for (let i = 0; i < 3; i++) fillRR(715 + i * 85, 500 + r * 90, 60, 52, 6, '#161616'); text('HQ', 830, 945, 56, 900, D_W, 'center', 0.14);
      const f = ease.inOut(seg(t, a, ch(L, 2))); plane(lerp(-120, 520, f), lerp(780, 620, f) - Math.sin(f * Math.PI) * 120, 0.95, -0.15 + f * 0.1);
      fillRR(380, 1085, 320, 133, 12, D_G); strokeRR(380, 1085, 320, 133, 12, D_W, 8);
      for (let i = 0; i < 8; i++) { const p = seg(t, ch(L, 2) - 0.1 + i * 0.22, ch(L, 2) + 0.45 + i * 0.22); if (p > 0) { const sx = i % 2 ? 90 : 990, sy = 960 + (i % 3) * 40; chip(lerp(sx, 450 + (i % 4) * 60, p), lerp(sy, 1100, p) - Math.sin(p * Math.PI) * 200, 0.55, D_W, (1 - p) * 3); } }
      dStamp('GRABBED THE CHIPS', CX, 1320, t, ch(L, 2) + 0.15, 66, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.22], [2, 'dimpact', 0.2]], draw(t, a, c, L) {
      dHead('ERICSSON'); ground();
      // a man leaning back in a chair, feet on the desk
      fillRR(170, 880, 60, 250, 24, D_G); fillRR(180, 1060, 220, 50, 22, D_G); line(290, 1110, 290, 1210, D_G, 28);
      line(300, 1035, 245, 850, D_W, 84); circle(215, 760, 66, D_W); line(300, 1040, 470, 990, D_W, 54); line(470, 990, 640, 905, D_W, 46); ellipse(665, 885, 34, 56, D_W, 0.5);
      line(270, 890, 220, 790, D_W, 28); fillRR(520, 930, 460, 50, 12, D_L); line(560, 980, 560, 1215, D_L, 28); line(940, 980, 940, 1215, D_L, 28);
      for (let i = 0; i < 3; i++) { const p = (t * 0.55 + i / 3) % 1; withFade(1 - p, () => text('Z', 300 + p * 150, 660 - p * 230, 56 + p * 50, 900, D_W, 'center', 0)); }
      mobile(820, 840, 0.3, D_G, 0);
      dStamp('TOOK THEIR WORD', CX, 470, t, ch(L, 1), 70, -0.04, true);
      dStamp('WAITED', CX, 1320, t, ch(L, 2) - 0.05, 112, -0.06);
    } },
    { type: 'art', sfx: [[1, 'dcount', 0.16], [3, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('ONE WEEK BECAME');
      const quote = dIn(t, ch(L, 2) - 0.15, 0.3);
      withFade(1 - quote, () => { const m = ['MARCH', 'APRIL', 'MAY', 'JUNE'], i = Math.min(3, Math.floor(seg(t, a, ch(L, 2) - 0.2) * 4)); for (let j = 3; j > 0; j--) fillRR(260 + j * 14, 520 + j * 14, 560, 560, 30, ['#222', '#333', '#555', '#777'][j]); fillRR(260, 520, 560, 560, 30, D_W); fillRR(260, 520, 560, 140, 30, D_G); text('2000', CX, 592, 70, 900, '#000', 'center', 0.14); text(m[i], CX, 870, 130, 900, '#000', 'center', 0); });
      if (quote > 0) xf(CX, 800, 0.9 + 0.1 * quote, 0, () => withFade(quote, () => { card(100, 500, 880, 600, { r: 44, stroke: 'rgba(255,255,255,0.7)', lw: 5 }); text('“We did not', CX, 690, 104, 900, D_W, 'center', -0.02); text('have a', CX, 810, 104, 900, D_W, 'center', -0.02); text('Plan B.”', CX, 930, 104, 900, D_W, 'center', -0.02); text('AN ERICSSON MANAGER', CX, 1040, 36, 800, D_G, 'center', 0.14); }));
      dStamp('MONTHS', CX, 1320, t, ch(L, 1) - 0.05, 112, -0.06);
    } },
    { type: 'art', sfx: [[1, 'dimpact', 0.22], [3, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('THE BILL');
      // top: Ericsson's line falls; bottom: Nokia's heartbeat keeps going
      card(90, 410, 900, 400, { r: 30 }); name('ERICSSON', 310, 470, D_L);
      const p = ease.inOut(seg(t, a, ch(L, 1) + 0.5)), pts = [[150, 520], [300, 545], [420, 530], [560, 620], [660, 600], [780, 700], [900, 760]];
      ctx.beginPath(); const upto = p * (pts.length - 1); pts.forEach(([x, y], i) => { if (i <= upto) i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); else if (i - 1 < upto) { const [px, py] = pts[i - 1], f = upto - (i - 1); ctx.lineTo(lerp(px, x, f), lerp(py, y, f)); } }); ctx.strokeStyle = D_W; ctx.lineWidth = 16; ctx.lineJoin = 'round'; ctx.stroke();
      dStamp('−$400M+', 730, 500, t, ch(L, 1) + 0.1, 66, 0.06);
      card(90, 850, 900, 340, { r: 30, stroke: 'rgba(255,255,255,0.7)', lw: 4 }); name('NOKIA', 270, 910);
      const q = dIn(t, ch(L, 3) - 0.2, 0.2); if (q > 0) { const head = (t * 520) % 780; ctx.beginPath(); for (let x = 0; x <= 780; x += 6) { const m = x % 260, y = 1055 + (m > 100 && m < 118 ? -(m - 100) * 5.5 : m >= 118 && m < 146 ? -99 + (m - 118) * 6.5 : m >= 146 && m < 160 ? 83 - (m - 146) * 5.9 : 0); x ? ctx.lineTo(150 + x, y) : ctx.moveTo(150, y); } ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 11; ctx.stroke(); circle(150 + head, 1055, 14, D_W); }
      dStamp('BARELY FELT IT', CX, 1320, t, ch(L, 4) - 0.1, 76, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.2], [3, 'dknock', 0.22]], draw(t, a, c, L) {
      const q = t > ch(L, 2) - 0.12;
      dHead(q ? 'YOUR REGULARS' : 'SAME WARNING'); ground();
      if (!q) { line(CX, 430, CX, 1200, D_D, 8); [[270, D_G, false], [810, D_W, true]].forEach(([x, col, up], i) => { dMan(x, 1160, 440, col); if (up && t > ch(L, 1) - 0.1) { fillRR(x + 85, 770, 80, 140, 18, D_W); fillRR(x + 96, 787, 58, 100, 8, '#222'); waves(x + 125, 800); } text(i ? 'FOLLOWED UP' : 'WAITED', x, 520, 52, 900, col, 'center', 0.06); }); }
      else { const ringing = dIn(t, ch(L, 3) - 0.1, 0.3); ellipse(CX, 520, 190, 70, D_W); fillRR(CX - 150, 520, 300, 70, 30, D_L); circle(CX, 590, 24, ringing > 0 && Math.sin(t * 7) > 0 ? D_W : D_D); if (ringing > 0) waves(CX, 590);
        [250, 540, 830].forEach((x, i) => { const gone = i === 1 ? dIn(t, ch(L, 2) + 0.2, 0.6) : 0; dotPerson(x, 940, 250, i === 1 ? `rgba(255,255,255,${0.9 - 0.65 * gone})` : D_W); if (gone > 0.5) withFade(gone, () => { fillRR(x - 130, 1075, 260, 80, 40, D_W); text('OVERDUE', x, 1117, 38, 900, '#000', 'center', 0.08); }); });
        dStamp('WARNING', CX, 1320, t, ch(L, 3) - 0.05, 104, -0.05); }
      if (!q) dStamp('ONLY ONE CALLED', CX, 1320, t, ch(L, 1), 70, -0.04);
      function waves(x, y) { for (let i = 0; i < 3; i++) { const p = (t * 1.2 + i / 3) % 1; ctx.beginPath(); ctx.arc(x, y, 50 + p * 190, -Math.PI * 0.95, -Math.PI * 0.05); ctx.strokeStyle = `rgba(255,255,255,${1 - p})`; ctx.lineWidth = 10; ctx.stroke(); } }
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.22]], msg: ['It’s been a bit.', 'Saturday work for you?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'plantfire', who: 'Marcus', scenes: S };
})();
