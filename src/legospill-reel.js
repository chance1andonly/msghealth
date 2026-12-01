// MsgHealth · legospill (13 Feb 1997: a rogue wave off Land's End tips the cargo ship Tokio Express, 62 containers go overboard, one holding nearly 5 million toy pieces; they still wash up) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos, plain blocks.
(() => {
  // a rolling sea surface from y down to bottom; ph scrolls it
  const sea = (t, y, amp = 22, col = D_D, ph = 0, bottom = 1240) => { const pts = [[0, bottom]]; for (let x = 0; x <= W; x += 24) pts.push([x, y + Math.sin(x / 95 + t * 2.1 + ph) * amp]); pts.push([W, bottom]); poly(pts, col); ctx.beginPath(); for (let x = 0; x <= W; x += 24) { const py = y + Math.sin(x / 95 + t * 2.1 + ph) * amp; x ? ctx.lineTo(x, py) : ctx.moveTo(x, py); } ctx.strokeStyle = D_W; ctx.lineWidth = 6; ctx.stroke(); };
  const block = (x, y, s, rot = 0, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); fillRR(-s, -s * 0.6, s * 2, s * 1.2, s * 0.18, col); strokeRR(-s, -s * 0.6, s * 2, s * 1.2, s * 0.18, '#000', Math.max(3, s * 0.1)); ctx.restore(); };
  const flipper = (x, y, s, rot = 0, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); poly([[-26, -90], [26, -90], [34, -20], [74, 96], [26, 74], [0, 100], [-26, 74], [-74, 96], [-34, -20]], col); fillRR(-18, -78, 36, 54, 16, '#000'); line(-24, 20, -42, 70, '#000', 6); line(24, 20, 42, 70, '#000', 6); ctx.restore(); };
  const vest = (x, y, s, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); poly([[-70, -90], [-24, -90], [0, -40], [24, -90], [70, -90], [78, 90], [-78, 90]], D_L); line(0, -40, 0, 90, '#000', 9); fillRR(-78, 16, 156, 20, 4, D_D); fillRR(-78, 56, 156, 20, 4, D_D); ctx.restore(); };
  const octo = (x, y, s, t = 0, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 6; i++) { const bx = -65 + i * 26, w = Math.sin(t * 4 + i) * 14; ctx.beginPath(); ctx.moveTo(bx, 20); ctx.quadraticCurveTo(bx + (i - 2.5) * 16 + w, 80, bx + (i - 2.5) * 34 - w, 112); ctx.strokeStyle = col; ctx.lineWidth = 19; ctx.lineCap = 'round'; ctx.stroke(); } ellipse(0, -18, 78, 70, col); circle(-28, -10, 12, '#000'); circle(28, -10, 12, '#000'); ctx.restore(); };
  const box = (x, y, w, h, rot = 0, col = D_G) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); fillRR(-w / 2, -h / 2, w, h, 6, col); for (let i = 1; i < 6; i++) line(-w / 2 + (i * w) / 6, -h / 2 + 10, -w / 2 + (i * w) / 6, h / 2 - 10, '#000', 5); strokeRR(-w / 2, -h / 2, w, h, 6, '#000', 5); ctx.restore(); };
  // cargo ship, deck centre at (x, y), about 640 wide
  const ship = (x, y, rot = 0, boxes = true, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); poly([[-340, 0], [340, 0], [270, 130], [-290, 130]], D_L); fillRR(-300, 46, 560, 16, 4, D_D); fillRR(-320, -180, 100, 180, 8, D_W); for (let i = 0; i < 3; i++) fillRR(-304, -160 + i * 48, 68, 22, 4, '#000'); if (boxes) for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - (r > 1 ? 1 : 0); i++) box(-130 + i * 130 + (r > 1 ? 65 : 0), -34 - r * 66, 124, 62, 0, (i + r) % 2 ? D_G : D_W); ctx.restore(); };
  const spray = (t, at, x, y, n = 46, spread = 620) => { if (t < at) return; const k = (t - at); for (let i = 0; i < n; i++) { const an = -Math.PI * (0.08 + 0.84 * hash(i)), v = spread * (0.45 + hash(i + 11) * 0.75), px = x + Math.cos(an) * v * k, py = y + Math.sin(an) * v * k + 520 * k * k; if (py > 1210 || px < -40 || px > W + 40) continue; block(px, py, 15 + hash(i + 5) * 14, k * 4 * (hash(i + 7) - 0.5) * 3, i % 3 === 0 ? D_G : D_W); } };
  const wave = (x, y, s, col = D_G) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-520, 160); ctx.bezierCurveTo(-300, 130, -170, -300, 90, -330); ctx.bezierCurveTo(280, -350, 360, -220, 300, -130); ctx.bezierCurveTo(250, -200, 150, -220, 120, -150); ctx.bezierCurveTo(70, -40, 200, 90, 420, 160); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = D_W; ctx.lineWidth = 9; ctx.stroke(); ctx.restore(); };
  const beach = () => { poly([[0, 940], [W, 870], [W, 1240], [0, 1240]], D_D); };
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('ONE WAVE');
      const hit = ease.out(seg(t, -0.25, ch(L, 1) + 0.15));
      wave(lerp(-60, 290, hit), 960, 1.12);
      ship(690, 880, 0.12 + 0.3 * hit + Math.sin(t * 3) * 0.02, true, 0.86);
      sea(t, 1000, 24, D_D);
      spray(t, ch(L, 1) - 0.15, 620, 800, 60, 640);
      spray(t, ch(L, 2) - 0.1, 700, 840, 50, 560);
      [[200, 520, 0], [330, 430, 1], [860, 480, 2], [760, 590, 3], [170, 680, 4]].forEach(([x, y, i]) => block(x, y + Math.sin(t * 2 + i) * 18, 30, t * 0.6 + i));
      dStamp('ALMOST 5 MILLION', CX, 1320, t, -0.4, 80, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('FEBRUARY 1997 · OFF ENGLAND');
      const tip = ease.inOut(seg(t, ch(L, 1) - 0.15, ch(L, 1) + 0.7)), go = seg(t, ch(L, 3) - 0.15, ch(L, 4) + 0.9);
      ship(450, 920, tip * 0.5 + Math.sin(t * 2.4) * 0.03, go <= 0.02, 0.92);
      sea(t, 1050, 20, D_D, 1.4);
      for (let i = 0; i < 7; i++) { const k = clamp(go * 1.7 - i * 0.11); if (go <= 0.02) break; const x = lerp(400 + (i % 3) * 90, 150 + ((i * 3) % 7) * 130, k), y = lerp(800 - (i % 3) * 55, 1055 + (i % 3) * 62 + Math.sin(t * 2 + i) * 9, ease.in(k)) - Math.sin(k * Math.PI) * 45; box(x, y, 124, 62, k * (6.28 + (hash(i) - 0.5) * 0.7), i % 2 ? D_G : D_W); }
      const e = pop(t, ch(L, 3) - 0.1, 0.35); if (e > 0) { const n = Math.round(62 * ease.out(seg(t, ch(L, 3) - 0.1, ch(L, 3) + 0.7))); xf(CX, 490, clamp(e), 0, () => dNum(String(n), 490, 230)); }
      dStamp(t > ch(L, 3) - 0.1 ? 'CONTAINERS GONE' : 'ROGUE WAVE', CX, 1320, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : ch(L, 1) - 0.05, 84, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.14], [3, 'dding', 0.14], [4, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('OCEAN STUFF');
      sea(t, 410, 16, 'rgba(255,255,255,0.07)', 0, 1220);
      for (let i = 0; i < 22; i++) { const y = 460 + ((hash(i + 2) * 720 + t * 46 * (0.5 + hash(i))) % 720); block(80 + hash(i) * 920, y, 12 + hash(i + 8) * 10, t * (hash(i + 3) - 0.5) * 2, D_D); }
      const e1 = pop(t, ch(L, 2) - 0.08, 0.35), e2 = pop(t, ch(L, 3) - 0.08, 0.35), e3 = pop(t, ch(L, 4) - 0.08, 0.35), bob = (i) => Math.sin(t * 2.4 + i * 2) * 20;
      const w = 1 - ease.out(seg(t, ch(L, 2) - 0.3, ch(L, 2))); if (w > 0) withFade(w, () => { for (let i = 0; i < 9; i++) block(260 + (i % 3) * 280, 620 + Math.floor(i / 3) * 190 + bob(i), 66, Math.sin(t + i) * 0.4, i % 2 ? D_L : D_W); });
      if (e1 > 0) xf(250, 640, clamp(e1), 0, () => { flipper(205, 640 + bob(0), 1.5, -0.35); flipper(340, 680 + bob(1), 1.2, 0.5, D_L); });
      if (e2 > 0) xf(800, 700, clamp(e2), 0, () => vest(805, 690 + bob(2), 1.6, 0.16));
      if (e3 > 0) xf(CX, 1010, clamp(e3), 0, () => octo(CX, 985 + bob(3), 1.75, t));
      dStamp(t > ch(L, 4) - 0.08 ? 'OCTOPUSES' : t > ch(L, 3) - 0.08 ? 'LIFE JACKETS' : t > ch(L, 2) - 0.08 ? 'FLIPPERS' : 'IN THE BOX', CX, 1320, t, t > ch(L, 4) - 0.08 ? ch(L, 4) - 0.08 : t > ch(L, 3) - 0.08 ? ch(L, 3) - 0.08 : t > ch(L, 2) - 0.08 ? ch(L, 2) - 0.08 : a + 0.1, 92, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('ALMOST 30 YEARS LATER');
      sea(t, 760, 18, 'rgba(255,255,255,0.14)', 2.2, 1240); beach();
      const roll = ((t - a) * 0.5) % 1; ctx.beginPath(); for (let x = 0; x <= W; x += 24) { const py = lerp(800, 985, roll) - x * 0.065 + Math.sin(x / 60 + t * 3) * 14; x ? ctx.lineTo(x, py) : ctx.moveTo(x, py); } ctx.strokeStyle = `rgba(255,255,255,${0.9 - roll * 0.6})`; ctx.lineWidth = 12; ctx.stroke();
      [[190, 1090, 0.62, -1.1], [880, 1030, 0.55, 0.9]].forEach(([x, y, s, r], i) => { const e = pop(t, a + 0.2 + i * 0.25, 0.3); if (e > 0) xf(x, y, clamp(e), 0, () => flipper(x, y, s, r)); });
      for (let i = 0; i < 16; i++) { const e = pop(t, a + 0.1 + i * 0.12, 0.3); if (e > 0) { const x = 90 + hash(i + 20) * 900, y = 1000 + hash(i + 40) * 180; xf(x, y, clamp(e), 0, () => block(x, y, 18 + hash(i) * 12, hash(i + 6) * 3, i % 3 ? D_W : D_L)); } }
      const e = pop(t, ch(L, 2) - 0.15, 0.4); if (e > 0) xf(CX, 1040, clamp(e), 0, () => octo(CX, 1010, 0.9, t));
      const n = pop(t, a + 0.05, 0.4); if (n > 0) xf(CX, 520, clamp(n), 0, () => dNum(String(1997 + Math.round(29 * ease.inOut(seg(t, a + 0.15, ch(L, 2) - 0.1)))), 520, 220));
      dStamp(t > ch(L, 2) - 0.1 ? 'STILL WASHING UP' : 'THE BEACH', CX, 1320, t, t > ch(L, 2) - 0.1 ? ch(L, 2) - 0.1 : a + 0.1, 80, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('THE BEACHCOMBER');
      beach();
      const k = ease.inOut(seg(t, a, ch(L, 3) - 0.2)), x = lerp(150, 330, k);
      dMan(x, 1120, 430, D_W, { run: k < 1 ? k * 12 : 0 });
      poly([[x + 96, 960], [x + 226, 960], [x + 206, 1100], [x + 116, 1100]], D_L); ctx.beginPath(); ctx.arc(x + 161, 960, 65, Math.PI, 0); ctx.strokeStyle = D_W; ctx.lineWidth = 8; ctx.stroke();
      for (let i = 0; i < 12; i++) { const at = a + 0.4 + i * 0.16; if (t > at) block(x + 125 + (i % 3) * 36, 955 - Math.floor(i / 3) * 18, 17, hash(i) * 2, i % 2 ? D_W : D_G); }
      for (let i = 0; i < 9; i++) block(560 + hash(i + 60) * 440, 1000 + hash(i + 70) * 180, 16 + hash(i) * 10, hash(i + 6) * 3, D_W);
      const e = pop(t, ch(L, 3) - 0.12, 0.4); if (e > 0) xf(760, 610, clamp(e), 0, () => { ctx.save(); ctx.translate(760, 610); ctx.rotate(0.07); fillRR(-170, -220, 340, 440, 16, D_W); fillRR(-170, -220, 46, 440, 8, D_G); for (let i = 0; i < 3; i++) line(-70, -150 + i * 44, 120, -150 + i * 44, '#000', 12); octo(26, 76, 0.85, t, '#000'); circle(2, 68, 10, D_W); circle(50, 68, 10, D_W); ctx.restore(); });
      dStamp(t > ch(L, 3) - 0.12 ? 'SHE WROTE A BOOK' : 'YEARS OF PICKUPS', CX, 1320, t, t > ch(L, 3) - 0.12 ? ch(L, 3) - 0.12 : a + 0.15, 80, -0.04);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('YOUR SHOP');
      const gaps = [['CUT', 'ON TIME', 0], ['CUT', '4 WEEKS', 1], ['CUT', '6 WEEKS', 2], ['?', 'NOTHING', 3]], xs = [130, 270, 520, 930];
      line(100, 760, 980, 760, D_D, 10);
      gaps.forEach(([top, , i]) => { const at = [a + 0.1, ch(L, 1) - 0.1, ch(L, 3) - 0.1, ch(L, 3) + 0.5][i], e = pop(t, at, 0.3); if (e <= 0) return; xf(xs[i], 760, clamp(e), 0, () => { circle(xs[i], 760, 52, i === 3 ? '#000' : D_W); ring(xs[i], 760, 52, D_W, 7); text(i === 3 ? '?' : '✂', xs[i], 764, i === 3 ? 70 : 54, 900, i === 3 ? D_W : '#000', 'center', 0); }); });
      withFade(seg(t, ch(L, 3) - 0.1, ch(L, 3) + 0.3), () => text('LONGER GAP', 725, 650, 56, 900, D_L, 'center', 0.08));
      withFade(seg(t, ch(L, 2) - 0.1, ch(L, 2) + 0.2), () => text('NO GOODBYE', CX, 480, 80, 900, D_W, 'center', 0.08));
      dMan(lerp(230, 880, ease.inOut(seg(t, ch(L, 0), ch(L, 4) + 0.4))), 1170, 280, D_G, { run: t * 7 });
      line(60, 1175, 1020, 1175, D_D, 8);
      dStamp(t > ch(L, 3) - 0.1 ? 'DRIFTING' : 'YOUR CLIENTS', CX, 1325, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : a + 0.15, 90, -0.04);
    } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('DON’T WAIT');
      const k = ease.out(seg(t, a, ch(L, 2) + 0.6)), x = lerp(420, 840, k), y = lerp(960, 800, k), s = lerp(1, 0.5, k);
      fillRR(70, 880, 60, 190, 26, D_L); fillRR(90, 1020, 220, 74, 26, D_L); fillRR(180, 1086, 44, 94, 12, D_G); fillRR(105, 1170, 190, 46, 20, D_L);
      dMan(x, y + Math.sin(t * 3) * 14, 330 * s, D_W, { arms: 'up', rot: Math.sin(t * 2) * 0.1 });
      const wl = y - 150 * s + Math.sin(t * 3) * 6; const surf = [[360, 1180]]; for (let px = 360; px <= W; px += 20) surf.push([px, wl + Math.sin(px / 55 + t * 2.4) * 14]); surf.push([W, 1180]); poly(surf, D_K);
      for (let r = 0; r < 3; r++) { ctx.beginPath(); for (let px = 360; px <= W; px += 20) { const py = (r ? 920 + r * 90 : wl) + Math.sin(px / 55 + t * 2.4 + (r ? r : 0)) * 14; px > 360 ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.strokeStyle = r ? D_G : D_W; ctx.lineWidth = 9; ctx.stroke(); }
      const e = pop(t, a + 0.15, 0.35); if (e > 0) xf(CX, 510, clamp(e), 0, () => { fillRR(250, 430, 580, 160, 40, D_K); strokeRR(250, 430, 580, 160, 40, D_G, 5); text('0 new messages', CX, 512, 56, 800, D_W, 'center', 0); });
      dStamp(t > ch(L, 2) - 0.1 ? 'ON THEIR OWN' : 'DON’T COUNT ON IT', CX, 1325, t, t > ch(L, 2) - 0.1 ? ch(L, 2) - 0.1 : a + 0.15, 80, -0.04);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'legospill', who: 'Marcus', scenes: S };
})();
