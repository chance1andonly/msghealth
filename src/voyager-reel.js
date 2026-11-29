// MsgHealth · voyager (July to August 2023: a command points Voyager 2's antenna 2 degrees off; NASA reaches out from Australia instead of waiting for October) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const stars = (t, n = 70) => { for (let i = 0; i < n; i++) circle(30 + hash(i) * 1020, 250 + hash(i + 80) * 1130, 1.5 + hash(i + 7) * 3, `rgba(255,255,255,${0.2 + 0.4 * Math.abs(Math.sin(t * 0.9 + i))})`); };
  // space probe: dish faces left-down when rot = 0, centre at (x, y)
  const probe = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    line(0, 0, 330, -120, D_G, 12); for (let i = 0; i < 6; i++) circle(55 + i * 52, -20 - i * 19, 9, D_L); line(0, 0, 190, 230, D_G, 14); fillRR(140, 180, 90, 130, 14, D_L); line(0, 0, -70, -270, D_D, 8);
    fillRR(-50, -65, 130, 130, 16, D_G); strokeRR(-50, -65, 130, 130, 16, D_W, 5);
    ctx.save(); ctx.rotate(-0.12); ellipse(-85, 10, 72, 195, D_W); ellipse(-100, 10, 42, 158, '#bbb'); line(-100, 10, -225, 10, D_L, 10); circle(-228, 10, 20, D_W); ctx.restore(); ctx.restore(); };
  // ground dish: base feet at (x, y), tilted up to the right
  const dish = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-90, 0], [-35, -190], [35, -190], [90, 0]], D_G);
    ctx.save(); ctx.translate(0, -230); ctx.rotate(0.62); ctx.beginPath(); ctx.moveTo(-210, -70); ctx.quadraticCurveTo(0, 160, 210, -70); ctx.closePath(); ctx.fillStyle = D_W; ctx.fill(); line(0, 30, 0, -190, D_L, 12); circle(0, -195, 22, D_W); ctx.restore(); ctx.restore(); };
  const earth = (x, y, r) => { circle(x, y, r, D_L); ellipse(x - r * 0.3, y - r * 0.25, r * 0.38, r * 0.27, '#666', 0.5); ellipse(x + r * 0.3, y + r * 0.25, r * 0.32, r * 0.42, '#666', -0.3); ring(x, y, r, D_W, 6); };
  const rings = (t, x, y, a0, a1, o = {}) => { for (let i = 0; i < (o.n || 4); i++) { const p = (t * (o.sp || 0.9) + i / (o.n || 4)) % 1; ctx.beginPath(); ctx.arc(x, y, 30 + p * (o.r || 300), a0, a1); ctx.strokeStyle = `rgba(255,255,255,${(1 - p) * (o.a || 1)})`; ctx.lineWidth = o.w || 12; ctx.stroke(); } };
  const wave = (t, x0, x1, y, amp, col = D_W) => { ctx.beginPath(); for (let x = x0; x <= x1; x += 8) { const v = y + Math.sin(x * 0.045 - t * 7) * amp * (0.55 + 0.45 * Math.sin(x * 0.013 + t)); x === x0 ? ctx.moveTo(x, v) : ctx.lineTo(x, v); } ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.stroke(); };
  const chair = (x, y, s = 1, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-110, -330, 70, 220, 28, col); fillRR(-115, -160, 250, 64, 28, col); line(10, -100, 10, -20, D_G, 34); fillRR(-90, -30, 200, 30, 14, D_G); line(110, -150, 180, -60, D_G, 22); fillRR(40, -215, 110, 26, 13, D_L); fillRR(-130, -400, 90, 52, 24, col); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[1, 'dglitch', 0.14], [3, 'dthud', 0.24]], draw(t, a, c, L) {
      stars(t); dHead('DEEP SPACE');
      probe(600 + Math.sin(t * 0.6) * 14, 870, 1.05, Math.sin(t * 0.5) * 0.03);
      const lost = t > ch(L, 1) - 0.1; if (!lost) rings(t, 330, 890, Math.PI * 0.75, Math.PI * 1.25, { r: 240 });
      else { line(150, 830, 250, 930, D_W, 22); line(250, 830, 150, 930, D_W, 22); }
      dStamp('12 BILLION MILES', CX, 450, t, -0.4, 80, -0.05);
      dStamp(lost ? 'SIGNAL LOST' : 'ONE COMMAND', CX, 1320, t, lost ? ch(L, 1) - 0.05 : -0.4, 86, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.18], [3, 'dthud', 0.2]], draw(t, a, c, L) {
      stars(t, 40); dHead('NASA');
      fillRR(300, 390, 480, 220, 26, D_W); fillRR(300, 390, 480, 66, 26, D_G); text('JULY', CX, 425, 44, 900, '#000', 'center', 0.18); dNum('2023', 540, 120, '#000');
      const k = pop(t, a + 0.1, 0.35); if (k > 0) xf(CX, 840, clamp(k), 0, () => probe(560, 840, 0.8, 0));
      dStamp('VOYAGER 2', CX, 1190, t, ch(L, 1) - 0.05, 66, -0.03, true);
      dStamp('LAUNCHED 1977', CX, 1320, t, ch(L, 3) - 0.1, 78, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dtype', 0.16], [3, 'dthud', 0.22]], draw(t, a, c, L) {
      stars(t); dHead('THE MISTAKE');
      const tilt = ease.inOut(seg(t, ch(L, 1) - 0.1, ch(L, 3) + 0.1));
      earth(150, 1060, 105);
      probe(720, 720, 0.85, tilt * 0.22);
      ctx.save(); ctx.setLineDash([26, 20]); line(530, 740, 265, 1015, D_D, 9); ctx.restore();
      const bx = lerp(265, 130, tilt), by = lerp(1015, 740, tilt); line(530, 740, bx, by, D_W, 12); circle(bx, by, 18, D_W);
      text('EARTH', 150, 1215, 44, 900, D_W, 'center', 0.1);
      dStamp('2° OFF', CX, 450, t, ch(L, 2) - 0.05, 116, -0.06);
      dStamp('BY ACCIDENT', CX, 1320, t, ch(L, 1) - 0.05, 82, -0.04, true);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('THE RESULT');
      const dead = dIn(t, ch(L, 2) - 0.2, 0.3);
      dBig('2°', 620, t, a - 0.1, 380);
      fillRR(90, 860, 900, 300, 30, '#101010'); strokeRR(90, 860, 900, 300, 30, D_D, 5);
      if (dead < 1) wave(t, 130, 950, 1010, 90 * (1 - dead)); else line(130, 1010, 950, 1010, D_W, 10);
      dStamp('SILENCE', CX, 1320, t, ch(L, 2) - 0.05, 112, -0.05);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.18], [3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('PLAN B: WAIT');
      ['JUL', 'AUG', 'SEP', 'OCT'].forEach((m, i) => { const k = pop(t, a + i * 0.12, 0.3); if (k <= 0) return; const x = 90 + i * 232; xf(x + 102, 720, clamp(k), 0, () => { const hot = i === 3 && t > ch(L, 2) - 0.1; fillRR(x, 600, 205, 250, 24, hot ? D_W : '#1c1c1c'); strokeRR(x, 600, 205, 250, 24, D_W, 5); text(m, x + 102, 670, 58, 900, hot ? '#000' : D_W, 'center', 0.06); if (hot) text('15', x + 102, 775, 100, 900, '#000', 'center', 0); }); });
      const g = ease.inOut(seg(t, ch(L, 2) - 0.1, ch(L, 3) + 0.4)); line(110, 960, 110 + 860 * g, 960, D_W, 18); circle(110 + 860 * g, 960, 28, D_W);
      dStamp('AUTO RESET', CX, 1130, t, ch(L, 1) - 0.05, 62, -0.03, true);
      dStamp('ALMOST 3 MONTHS', CX, 1320, t, ch(L, 3) - 0.1, 70, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.2], [3, 'dthud', 0.2]], draw(t, a, c, L) {
      stars(t); dHead('THE TEAM LISTENS'); ground();
      dish(330, 1218, 1.15); dMan(820, 1218, 330, D_L); { const u = 3.3; ctx.beginPath(); ctx.arc(820, 1218 - 87 * u, 16 * u, Math.PI, Math.PI * 2); ctx.strokeStyle = '#666'; ctx.lineWidth = 4.5 * u; ctx.stroke(); fillRR(820 - 20 * u, 1218 - 91 * u, 8 * u, 14 * u, 3 * u, '#666'); fillRR(820 + 12 * u, 1218 - 91 * u, 8 * u, 14 * u, 3 * u, '#666'); }
      if (t > ch(L, 2) - 0.1) rings(t, 820, 520, Math.PI * 0.55, Math.PI * 1.05, { r: 230, a: 0.55, w: 7, sp: 0.7 });
      wave(t, 120, 960, 470, 12 + 30 * dIn(t, ch(L, 2) - 0.1, 0.3), D_G);
      dStamp('A FAINT SIGNAL', 740, 640, t, ch(L, 2) - 0.05, 50, 0.05, true);
      dStamp('STILL ALIVE', CX, 1320, t, ch(L, 3) - 0.05, 94, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.16]], draw(t, a, c, L) {
      stars(t); dHead('AUSTRALIA'); ground();
      dish(300, 1218, 1.35);
      if (t > ch(L, 3) - 0.15) { rings(t, 430, 820, -1.25, -0.25, { r: 640, n: 5, sp: 1.2, w: 22 }); for (let i = 0; i < 3; i++) { const p = (t * 1.1 + i / 3) % 1; circle(lerp(430, 900, p), lerp(820, 400, p), 22, `rgba(255,255,255,${1 - p})`); } }
      dStamp(t > ch(L, 4) - 0.1 ? 'A “SHOUT”' : 'NO WAITING', CX, 1320, t, t > ch(L, 4) - 0.1 ? ch(L, 4) - 0.1 : ch(L, 1) - 0.05, 94, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dcount', 0.16]], draw(t, a, c, L) {
      stars(t); dHead('ROUND TRIP');
      const h = Math.round(37 * ease.inOut(seg(t, a, ch(L, 2) + 0.35)));
      dNum(String(h), 560, 330); text('HOURS', CX, 760, 96, 900, D_L, 'center', 0.18);
      earth(160, 1010, 80); probe(900, 1010, 0.42, 0);
      line(260, 1010, 790, 1010, D_D, 8); const p = seg(t, a, ch(L, 3) + 0.5), q = p < 0.5 ? p * 2 : 2 - p * 2; circle(lerp(260, 790, q), 1010, 26, D_W); rings(t, lerp(260, 790, q), 1010, 0, Math.PI * 2, { r: 60, n: 2, w: 5 });
      dStamp('DID IT WORK?', CX, 1320, t, ch(L, 3) - 0.05, 84, -0.04, true);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.24], [3, 'dthud', 0.18]], draw(t, a, c, L) {
      stars(t); const on = dIn(t, ch(L, 2) - 0.15, 0.35); dHead('AUGUST 4, 2023');
      probe(640, 620, 0.78, 0.22 * (1 - on));
      if (on > 0) rings(t, 390, 640, Math.PI * 0.7, Math.PI * 1.3, { r: 260 });
      fillRR(90, 880, 900, 300, 30, '#101010'); strokeRR(90, 880, 900, 300, 30, D_D, 5);
      if (on <= 0) line(130, 1030, 950, 1030, D_W, 10); else wave(t, 130, 950, 1030, 100 * on);
      dStamp('IT ANSWERED', CX, 1320, t, ch(L, 2) - 0.05, 90, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.18], [3, 'dknock', 0.2]], draw(t, a, c, L) {
      dHead('YOUR SHOP'); ground();
      chair(520, 1218, 1.5); const f = 0.75 - 0.5 * dIn(t, ch(L, 1) - 0.2, 1.2); withFade(f, () => dotPerson(520, 800, 330, D_W));
      dBig('?', 520, t, ch(L, 3) - 0.1, 300);
      dStamp('WAY CLOSER', CX, 1320, t, ch(L, 1) - 0.05, 84, -0.04);
      if (t > ch(L, 3) - 0.15) { fillRR(60, 1255, 960, 130, 10, '#000'); dStamp('DID YOU TRY HIM?', CX, 1320, t, ch(L, 3) - 0.15, 74, -0.04, true); }
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], msg: ['Been quiet over there.', 'Want your usual spot?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'voyager', who: 'Marcus', scenes: S };
})();
