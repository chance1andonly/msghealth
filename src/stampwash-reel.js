// MsgHealth · Nunes & Dreze (2006) car wash cards: 8 empty spots 19% finished, 10 spots with 2 pre-stamped 34%. Plain drawings only.
(() => {
  const card = (s, small, x, y, k, w = 780) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - 110, w, 220, 26, '#fff'); text(s, x, y - 18, fit(s, 100, w - 80, 900), 900, '#000', 'center', -0.01); text(small, x, y + 64, fit(small, 40, w - 80, 800), 800, '#000', 'center', 0.08); }); };
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, at === a + 0.15 && a < 0.5 ? -0.4 : at, 72, -0.04); };
  const mark = (x, y, r, k = 1) => { if (k <= 0) return; const s = 1 + (1 - clamp(k)) * 1.2; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= clamp(k * 2); circle(0, 0, r, '#000'); line(-r * 0.45, 0, -r * 0.1, r * 0.4, D_W, r * 0.22); line(-r * 0.1, r * 0.4, r * 0.5, -r * 0.38, D_W, r * 0.22); ctx.restore(); };
  // loyalty card: n spots in two rows, `done(i)` gives each stamp's progress
  const loyalty = (y, n, done, label) => { const cols = n / 2, w = 900, x0 = CX - w / 2; fillRR(x0, y, w, 390, 28, D_W); text(label, CX, y + 62, 46, 900, '#000', 'center', 0.08); for (let i = 0; i < n; i++) { const x = x0 + (w / cols) * (i % cols + 0.5), yy = y + 170 + Math.floor(i / cols) * 140; ring(x, yy, 56, D_G, 8); mark(x, yy, 52, done(i)); } };
  const car = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-190, -110, 380, 90, 36, D_W); poly([[-110, -108], [-60, -180], [80, -180], [130, -108]], D_L); fillRR(-52, -165, 60, 50, 6, D_K); fillRR(22, -165, 60, 50, 6, D_K); [-110, 110].forEach((d) => { circle(d, -14, 44, D_G); circle(d, -14, 18, '#000'); }); ctx.restore(); };
  const brush = (x, y, h, t) => { fillRR(x - 55, y - h, 110, h, 55, D_D); for (let i = 0; i < 14; i++) { const yy = y - h + 30 + i * (h - 60) / 13, d = Math.sin(t * 14 + i) * 30; line(x - 70 - d, yy, x + 70 + d, yy + 8, D_G, 10); } };
  const S = [
    { type: 'art', sfx: [[2, 'dknock', 0.2]], draw(t, a, c, L) {
      dHead('A CAR WASH');
      car(CX + Math.sin(t * 9) * 8, 1150, 1.35); brush(170, 1150, 460, t); brush(910, 1150, 460, -t);
      loyalty(450, 10, (i) => (i === 0 ? clamp((t + 0.1) / 0.2) : i === 1 ? clamp((t - 0.25) / 0.2) : 0), 'FREE WASH CARD');
      stamp(t, a, [['300 DRIVERS'], ['TWO STAMPS', ch(L, 2)]]);
    } },
    { type: 'art', draw(t, a, c, L) {
      dHead('CARD A');
      loyalty(560, 8, () => 0, '8 SPOTS');
      car(CX, 1170, 1);
      stamp(t, a, [['CARD A'], ['ALL EMPTY', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[2, 'dknock', 0.18]], draw(t, a, c, L) {
      dHead('CARD B');
      loyalty(560, 10, (i) => (i < 2 ? clamp((t - (ch(L, 2) - 0.1 + i * 0.3)) / 0.2) : 0), '10 SPOTS');
      car(CX, 1170, 1);
      stamp(t, a, [['CARD B'], ['2 ALREADY DONE', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[1, 'dcount', 0.16]], draw(t, a, c, L) {
      dHead('SAME WORK');
      const n = (i) => clamp((t - (a + 0.2 + i * 0.12)) / 0.2);
      loyalty(420, 8, n, 'A: 8 TO GO'); loyalty(850, 10, (i) => (i < 2 ? 1 : n(i - 2)), 'B: 8 TO GO');
      stamp(t, a, [['8 WASHES EACH'], ['SAME PRIZE', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('WHO FINISHED?');
      const k = ease.out(seg(t, a + 0.15, ch(L, 2) + 0.4));
      fillRR(190, 1160 - 340 * k, 280, 340 * k, 14, D_G); fillRR(610, 1160 - 610 * k, 280, 610 * k, 14, D_W); line(60, 1166, 1020, 1166, D_D, 8);
      text('19%', 330, 1100 - 340 * k, 110, 900, D_G, 'center', -0.02); text('34%', 750, 1100 - 610 * k, 110, 900, D_W, 'center', -0.02);
      text('EMPTY CARD', 330, 1220, 34, 800, D_G, 'center', 0.06); text('HEAD START', 750, 1220, 34, 800, D_W, 'center', 0.06);
      stamp(t, a, [['HEAD START WINS'], ['ALMOST 2X', ch(L, 2)]]);
    } },
    { type: 'art', draw(t, a, c, L) {
      dHead('WHY IT WORKS');
      line(120, 1100, 960, 620, D_D, 16);
      const p = ease.inOut(seg(t, a + 0.2, ch(L, 3) + 0.4)), x = lerp(300, 820, p), y = lerp(998, 700, p);
      dMan(x, y - 6, 260, D_W, { run: t * 7 });
      dMan(170, 1068, 260, D_D);
      card('STARTED', 'FEELS WORTH FINISHING', CX, 460, pop(t, a + 0.1, 0.3), 760);
      stamp(t, a, [['KEEP GOING'], ['BEATS ZERO', ch(L, 2)]]);
    } },
    { type: 'art', noWhoosh: true, draw(t, a, c, L) {
      dHead('YOUR REGULARS');
      const fade = seg(t, ch(L, 3) - 0.2, ch(L, 3) + 0.6);
      loyalty(560, 10, (i) => (i < 2 ? 1 : i < 6 ? clamp((t - (a + 0.2 + i * 0.15)) / 0.2) : 0), 'THEIR CARD WITH YOU');
      ctx.save(); ctx.globalAlpha = 0.65 * fade; fillRR(90, 560, 900, 390, 28, '#000'); ctx.restore();
      stamp(t, a, [['ALREADY STARTED'], ['DON’T LET IT STALL', ch(L, 3)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'stampwash', who: 'Marcus', scenes: S };
})();
