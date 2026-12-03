// MsgHealth · sriracha (Huy Fong and Underwood Ranches: 28 years of peppers, split in 2017, jury award $23M in 2019, later sauce shortages blamed largely on drought, bottles listed over $50) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const card = (s, small, x, y, k, w = 780) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - 110, w, 220, 26, '#fff'); text(s, x, y - 18, fit(s, 100, w - 80, 900), 900, '#000', 'center', -0.01); text(small, x, y + 64, fit(small, 40, w - 80, 800), 800, '#000', 'center', 0.08); }); };
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, at === a + 0.15 && a < 0.5 ? -0.4 : at, 72, -0.04); };
  const floor = (y) => line(60, y, 1020, y, D_D, 8);
  const chair = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-120, -330, 80, 250, 30, D_L); fillRR(-110, -110, 260, 80, 28, D_W); fillRR(-12, -34, 52, 110, 12, D_G); fillRR(-110, 70, 250, 52, 22, D_L); line(150, -70, 200, 10, D_G, 22); ctx.restore(); };
  const bubbleBox = (x, y, w, h, s, k, size = 60) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - h / 2, w, h, 40, '#fff'); poly([[x - 60, y + h / 2 - 4], [x - 110, y + h / 2 + 60], [x + 10, y + h / 2 - 4]], '#fff'); text(s, x, y + 4, fit(s, size, w - 60, 900), 900, '#000', 'center', 0); }); };
  // a plain squeeze bottle, base centre at (x, y)
  const sauce = (x, y, s, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    poly([[-14, -470], [14, -470], [24, -400], [-24, -400]], D_G); fillRR(-46, -405, 92, 40, 8, D_G); poly([[-46, -368], [46, -368], [90, -290], [-90, -290]], col); fillRR(-90, -300, 180, 300, 34, col);
    text('HOT', 0, -170, 52, 900, '#000', 'center', 0.04); text('SAUCE', 0, -110, 46, 900, '#000', 'center', 0.02); ctx.restore(); };
  const pepper = (x, y, s, rot = 0, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-22, -50); ctx.quadraticCurveTo(48, -55, 30, 10); ctx.quadraticCurveTo(10, 70, -45, 85); ctx.quadraticCurveTo(-10, 35, -22, -50); ctx.fillStyle = col; ctx.fill(); line(0, -52, 12, -82, D_G, 11); ctx.restore(); };
  const field = (t, a, share = 1, col = D_W) => { for (let r = 0; r < 4; r++) { floor(660 + r * 150); for (let i = 0; i < 8; i++) { const n = r * 8 + i; if (hash(n + 5) > share) continue; const e = pop(t, a + hash(n) * 0.6, 0.3); if (e > 0) { const x = 130 + i * 117, y = 618 + r * 150; xf(x, y, clamp(e), 0, () => pepper(x, y, 0.55, Math.sin(t * 1.5 + n) * 0.08, [col, D_L, D_G][n % 3])); } } } };
  const S = [
    { type: 'art', sfx: [[3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('BROKEN UP');
      const k = ease.out(seg(t, ch(L, 1) - 0.2, ch(L, 1) + 0.6)) ;
      floor(1170); sauce(lerp(420, 280, k), 1165, 1.45);
      [0, 1, 2, 3, 4].forEach((i) => pepper(lerp(660, 810, k) + (i % 2) * 90, 760 + i * 90, 1.25, -0.4 + i * 0.25));
      if (k > 0.4) { line(560, 480, 520, 700, D_W, 14); line(520, 700, 580, 860, D_W, 14); line(580, 860, 530, 1120, D_W, 14); }
      stamp(t, a, [['28 YEARS'], ['BIG MISTAKE', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.14]], draw(t, a, c, L) {
      dHead('UNDERWOOD RANCHES');
      field(t, a);
      stamp(t, a, [['28 YEARS'], ['ONE FARM', ch(L, 1)], ['THE RED PEPPERS', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[4, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('2017');
      floor(1180); const k = ease.inOut(seg(t, ch(L, 4) - 0.2, ch(L, 4) + 0.6));
      dMan(lerp(360, 190, k), 1175, 480, D_W); dMan(lerp(720, 890, k), 1175, 480, D_G);
      const e = pop(t, ch(L, 2) - 0.1, 0.35); if (e > 0) xf(CX, 540, clamp(e), 0, () => { circle(CX, 540, 120, '#fff'); text('$', CX, 548, 150, 900, '#000', 'center', 0); });
      stamp(t, a, [['A MONEY FIGHT'], ['IT’S OVER', ch(L, 4)]]);
    } },
    { type: 'art', sfx: [[3, 'dknock', 0.24]], draw(t, a, c, L) {
      dHead('IN COURT');
      const hit = t > ch(L, 1) - 0.1, sw = hit ? 0 : -0.5 - Math.sin(t * 5) * 0.2;
      ctx.save(); ctx.translate(780, 720); ctx.rotate(sw); line(0, 0, -250, 0, D_G, 34); fillRR(-350, -95, 140, 190, 24, D_W); ctx.restore();
      fillRR(320, 830, 260, 50, 12, D_L); floor(890);
      card('$23M', 'JURY AWARD TO THE FARM', CX, 1120, pop(t, ch(L, 3) - 0.15, 0.35));
      stamp(t, a, [['COURT'], ['FARM WINS', ch(L, 1)]]);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('A FEW YEARS LATER');
      const gone = seg(t, ch(L, 2) - 0.3, ch(L, 3));
      [640, 900, 1160].forEach((y, r) => { fillRR(110, y, 860, 22, 8, D_G); for (let i = 0; i < 6; i++) if (hash(r * 6 + i + 3) > gone * 1.05) sauce(180 + i * 144, y, 0.44); if (gone >= 1) { fillRR(CX - 110, y + 30, 220, 62, 10, '#fff'); text('SOLD OUT', CX, y + 62, 36, 900, '#000', 'center', 0.06); } });
      stamp(t, a, [['THE SHELVES'], ['EMPTY', ch(L, 2)], ['BAD WEATHER', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('RESELLERS');
      floor(900); sauce(CX, 895, 1.15);
      card('$50+', 'ASKING PRICE, ONE BOTTLE', CX, 1130, pop(t, ch(L, 1) - 0.15, 0.35));
      stamp(t, a, [['FOR REAL'], ['FOR HOT SAUCE', ch(L, 3)]]);
    } },
    { type: 'art', noWhoosh: true, draw(t, a, c, L) {
      dHead('YOUR SHOP');
      floor(1180); chair(300, 1055, 1.15);
      const away = ease.inOut(seg(t, ch(L, 3) - 0.2, ch(L, 5) + 0.4));
      dMan(lerp(560, 920, away), 1175, 450, D_W, { run: away > 0 && away < 1 ? t * 6 : 0 });
      card(t > ch(L, 3) - 0.1 ? 'NO REORDER' : 'YEARS IN', t > ch(L, 3) - 0.1 ? 'FOR A LOST REGULAR' : 'YOUR LONGTIME REGULAR', CX, 560, pop(t, a + 0.1, 0.35), 720);
      stamp(t, a, [['YOUR PEPPER FARM'], ['DON’T LOSE HIM', ch(L, 3)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'sriracha', who: 'Marcus', scenes: S };
})();
