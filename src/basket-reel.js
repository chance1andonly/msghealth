// MsgHealth · basket (New England, 2014: Market Basket fires Arthur T. Demoulas, workers and shoppers revolt, he buys it back) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const cart = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); line(-190, -330, -140, -320, D_W, 18); poly([[-140, -320], [180, -320], [130, -130], [-95, -130]], D_L); for (let i = 0; i < 5; i++) line(-105 + i * 62, -312, -75 + i * 48, -140, '#222', 8); line(-125, -226, 152, -226, '#222', 8); line(-95, -130, -110, -60, D_W, 18); line(-110, -60, 150, -60, D_W, 18); circle(-80, -28, 30, D_W); circle(120, -28, 30, D_W); ctx.restore(); };
  const boss = (x, y, h, col = D_W, o = {}) => { dMan(x, y, h, col, o); poly([[x - h * 0.025, y - h * 0.73], [x + h * 0.025, y - h * 0.73], [x + h * 0.04, y - h * 0.5], [x, y - h * 0.46], [x - h * 0.04, y - h * 0.5]], '#222'); };
  const shelves = (x, y, w, stock) => { for (let r = 0; r < 4; r++) { const sy = y + r * 175; fillRR(x, sy, w, 24, 8, D_G); for (let i = 0; i < 6; i++) { const k = r * 6 + i; if (k < stock) { const px = x + 20 + i * (w - 40) / 6, hh = 85 + hash(k) * 45; fillRR(px, sy - hh, (w - 40) / 6 - 24, hh, 12, k % 3 ? D_W : D_L); fillRR(px, sy - hh * 0.62, (w - 40) / 6 - 24, hh * 0.26, 0, '#555'); } } } line(x, y - 150, x, y + 560, D_D, 12); line(x + w, y - 150, x + w, y + 560, D_D, 12); };
  const truck = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-230, -250, 300, 200, 14, D_L); fillRR(85, -180, 140, 130, 26, D_W); fillRR(120, -162, 75, 55, 10, '#222'); [-150, -40, 150].forEach((wx) => { circle(wx, -42, 42, '#111'); ring(wx, -42, 42, D_W, 9); }); ctx.restore(); };
  const receipt = (x, y, s, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-48, -95, 96, 190, 4, D_W); for (let i = 0; i < 7; i++) line(-32, -68 + i * 21, i % 3 ? 20 : 32, -68 + i * 21, '#777', 7); line(-32, 76, 32, 76, '#000', 11); fillRR(-26, -108, 52, 22, 4, 'rgba(160,160,160,0.85)'); ctx.restore(); };
  const heart = (x, y, s, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 90); ctx.bezierCurveTo(-190, -30, -90, -170, 0, -60); ctx.bezierCurveTo(90, -170, 190, -30, 0, 90); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); };
  const chair = (x, y, s = 1, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-110, -330, 70, 220, 28, col); fillRR(-115, -160, 250, 64, 28, col); line(10, -100, 10, -20, D_G, 34); fillRR(-90, -30, 200, 30, 14, D_G); line(110, -150, 180, -60, D_G, 22); fillRR(40, -215, 110, 26, 13, D_L); fillRR(-130, -400, 90, 52, 24, col); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.26], [4, 'dimpact', 0.22]], draw(t, a, c, L) {
      dHead('ONE GROCERY CHAIN'); ground();
      const p = ease.inOut(seg(t, a, ch(L, 3) + 0.3)), pts = [[110, 560], [300, 590], [420, 550], [560, 640], [680, 800], [800, 990], [960, 1150]];
      for (let i = 0; i < 5; i++) line(90, 560 + i * 150, 990, 560 + i * 150, 'rgba(255,255,255,0.08)', 4);
      const upto = 2.4 + p * (pts.length - 3.4); ctx.beginPath(); pts.forEach(([x, y], i) => { if (i <= upto) i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); else if (i - 1 < upto) { const [px, py] = pts[i - 1], f = upto - (i - 1); ctx.lineTo(lerp(px, x, f), lerp(py, y, f)); } }); ctx.strokeStyle = D_W; ctx.lineWidth = 22; ctx.lineJoin = 'round'; ctx.stroke();
      cart(300, 1215, 0.85, -0.03);
      dStamp('SALES: ALMOST −70%', CX, 440, t, -0.4, 74, -0.05);
      dStamp('FIRED THE BOSS', CX, 1320, t, ch(L, 1), 84, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dimpact', 0.22], [3, 'punch', 0.26]], draw(t, a, c, L) {
      dHead('NEW ENGLAND · 2014'); ground();
      const out = ease.in(seg(t, ch(L, 2) - 0.05, ch(L, 2) + 0.8));
      fillRR(840, 640, 200, 578, 10, '#262626'); strokeRR(840, 640, 200, 578, 10, D_W, 9);
      [170, 330, 490].forEach((x, i) => dotPerson(x, 905, 190, [D_G, D_L, D_G][i])); fillRR(70, 975, 520, 55, 18, D_L); line(130, 1030, 130, 1215, D_L, 30); line(530, 1030, 530, 1215, D_L, 30);
      withFade(1 - seg(out, 0.75, 1), () => boss(lerp(690, 930, out), 1215, 430, D_W, { rot: out * 0.28, run: out > 0 ? t * 9 : 0, arms: out > 0 ? 'up' : undefined }));
      dStamp('MARKET BASKET', CX, 440, t, ch(L, 1) - 0.05, 80, -0.04, true);
      dStamp('ARTHUR T: OUT', CX, 1320, t, ch(L, 2) + 0.1, 82, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.2], [3, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('THE KIND OF BOSS'); ground();
      const k1 = pop(t, ch(L, 1) - 0.1, 0.35); if (k1 > 0) xf(250, 650, clamp(k1), 0, () => { fillRR(130, 650, 240, 130, 18, D_W); fillRR(160, 575, 180, 80, 14, D_L); [200, 250, 300].forEach((x) => { line(x, 575, x, 535, D_W, 12); ellipse(x, 510 + Math.sin(t * 6 + x) * 3, 12, 20, D_W); }); text('BIRTHDAYS', 250, 835, 40, 900, D_W, 'center', 0.06); });
      const k2 = pop(t, ch(L, 3) - 0.35, 0.35); if (k2 > 0) xf(CX, 660, clamp(k2), 0, () => { ring(500, 670, 75, D_W, 22); ring(585, 670, 75, D_L, 22); text('WEDDINGS', CX, 835, 40, 900, D_W, 'center', 0.06); });
      const k3 = pop(t, ch(L, 3) + 0.15, 0.35); if (k3 > 0) xf(830, 660, clamp(k3), 0, () => { line(830, 660, 830, 780, D_G, 14); for (let i = 0; i < 6; i++) ellipse(830 + Math.cos(i * 1.047) * 58, 620 + Math.sin(i * 1.047) * 58, 46, 30, D_W, i * 1.047); circle(830, 620, 30, D_G); text('FUNERALS', 830, 835, 40, 900, D_W, 'center', 0.06); });
      boss(440, 1215, 320, D_W); dMan(640, 1215, 300, D_G); line(485, 1025, 598, 1033, D_L, 24);
      dStamp('HE SHOWED UP', CX, 1320, t, ch(L, 2), 86, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.22], [3, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('THE WORKERS'); ground();
      truck(300, 900, 0.9); truck(780, 900, 0.9); line(0, 902, W, 902, D_D, 6);
      const up = t > ch(L, 2) - 0.15;
      [150, 345, 540, 735, 930].forEach((x, i) => dMan(x, 1218, 262 + (i % 2) * 22, [D_L, D_W, D_G, D_W, D_L][i], { arms: up ? 'up' : undefined, run: up ? t * 3 + i : 0 }));
      dStamp('SCREW THAT', CX, 450, t, ch(L, 2) - 0.05, 104, -0.06);
      dStamp('NO DELIVERIES', CX, 1320, t, ch(L, 3), 82, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dimpact', 0.26], [3, 'dwhooshsoft', 0.2]], draw(t, a, c, L) {
      const crowd = t > ch(L, 1) - 0.1;
      if (!crowd) { dHead('IN THE STORES'); shelves(130, 640, 820, Math.round(24 * (1 - ease.inOut(seg(t, a, ch(L, 1) - 0.25))))); dStamp('BARE', CX, 1320, t, a + 0.45, 120, -0.06); }
      else { const bail = t > ch(L, 3) - 0.15; dHead(bail ? 'THE SHOPPERS' : 'OUTSIDE'); ground();
        if (!bail) { for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) { const x = 130 + i * 137 + (r % 2) * 50, y = 660 + r * 150 + Math.sin(t * 6 + i + r) * 8, e = pop(t, ch(L, 1) - 0.1 + (r * 7 + i) * 0.025, 0.25); if (e > 0) xf(x, y, clamp(e), 0, () => dotPerson(x, y, 130, (r + i) % 3 ? D_W : D_G)); } dStamp('THOUSANDS RALLIED', CX, 1320, t, ch(L, 1) + 0.15, 68, -0.04); }
        else { const go = ease.in(seg(t, ch(L, 3) - 0.1, ch(L, 3) + 1.1)); [200, 460, 720].forEach((x, i) => { cart(x + go * 520 + 40, 1215, 0.5); dMan(x - 80 + go * 520, 1215, 330, [D_W, D_L, D_W][i], { run: t * 8 + i }); }); dStamp('BAILED', CX, 560, t, ch(L, 3), 130, -0.07); } }
    } },
    { type: 'art', sfx: [[3, 'dimpact', 0.16]], draw(t, a, c, L) {
      dHead('ON THE WINDOWS'); ground();
      [100, 555].forEach((x) => { fillRR(x, 480, 425, 690, 12, '#202020'); strokeRR(x, 480, 425, 690, 12, D_W, 12); line(x + 212, 480, x + 212, 1170, D_G, 8); });
      for (let i = 0; i < 16; i++) { const e = pop(t, a + 0.15 + i * 0.17, 0.25); if (e <= 0) continue; const col = i % 4, row = Math.floor(i / 4), x = 215 + col * 215 + (col > 1 ? 10 : 0) + (hash(i) - 0.5) * 50, y = 590 + row * 160 + (hash(i + 4) - 0.5) * 40; xf(x, y, 1.5 - 0.5 * clamp(e), 0, () => withFade(e, () => receipt(x, y, 0.82, (hash(i + 9) - 0.5) * 0.5))); }
      dStamp('SHOPPED ELSEWHERE', CX, 1320, t, ch(L, 2) - 0.05, 66, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.18], [4, 'dcash', 0.22]], draw(t, a, c, L) {
      dHead('AUGUST 2014'); ground();
      const back = ease.inOut(seg(t, ch(L, 2) - 0.1, ch(L, 3) + 0.2));
      fillRR(60, 640, 200, 578, 10, '#262626'); strokeRR(60, 640, 200, 578, 10, D_W, 9);
      boss(lerp(160, CX, back), 1215, 440, D_W, { arms: back >= 1 ? 'up' : undefined, run: back < 1 && back > 0 ? t * 8 : 0 });
      [800, 940].forEach((x, i) => dMan(x, 1215, 300, D_G, { rot: -0.12 * dIn(t, ch(L, 1), 0.4) }));
      const n = pop(t, ch(L, 4) - 0.2, 0.4); if (n > 0) xf(CX, 530, clamp(n), 0, () => { fillRR(150, 430, 780, 200, 24, D_W); text('$1.5 BILLION', CX, 535, 96, 900, '#000', 'center', 0); });
      else dStamp('THEY CAVED', CX, 520, t, ch(L, 1) - 0.05, 96, -0.05);
      dStamp('HE GOT IT BACK', CX, 1320, t, ch(L, 3), 80, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.24], [3, 'dding', 0.22]], draw(t, a, c, L) {
      const b = t > ch(L, 2) - 0.12;
      dHead(b ? 'LOYAL TO HIM' : 'NOT THE STORE'); ground();
      if (!b) { shelves(190, 640, 700, 24); const x = dIn(t, ch(L, 1) - 0.1, 0.3); if (x > 0) withFade(x, () => { line(260, 560, 820, 1150, '#000', 84); line(820, 560, 260, 1150, '#000', 84); line(260, 560, 820, 1150, D_W, 46); line(820, 560, 260, 1150, D_W, 46); }); }
      else { heart(CX, 560, 1.05 + 0.06 * Math.sin(t * 6)); boss(CX, 1215, 470); [150, 300, 780, 930].forEach((x, i) => { const e = pop(t, ch(L, 2) + i * 0.1, 0.35); if (e > 0) xf(x, 1215, clamp(e), 0, () => dMan(x, 1215, 270, i % 2 ? D_L : D_G, { arms: 'up' })); }); }
      dStamp('HE GAVE A DAMN', CX, 1320, t, ch(L, 4) - 0.1, 76, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.18], [3, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('YOUR REGULARS'); ground();
      const go = ease.inOut(seg(t, ch(L, 2), ch(L, 3) + 0.6));
      fillRR(850, 620, 190, 598, 10, '#262626'); strokeRR(850, 620, 190, 598, 10, D_W, 9);
      chair(330, 1218, 1.35, go > 0.15 ? D_G : D_W);
      withFade(1 - seg(go, 0.75, 1), () => dMan(lerp(340, 940, go), 1215, 410, D_W, { run: go > 0 ? t * 8 : 0 }));
      if (go < 0.05) heart(330, 640, 0.55 + 0.03 * Math.sin(t * 6));
      dStamp('LOYAL', CX, 450, t, ch(L, 1) - 0.05, 110, -0.05);
      dStamp('UNTIL FORGOTTEN', CX, 1320, t, ch(L, 2) + 0.1, 70, -0.04, true);
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.22]], msg: ['Saturday’s open.', 'Want your usual?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'basket', who: 'Marcus', scenes: S };
})();
