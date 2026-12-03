// MsgHealth · filetfish (Lou Groen, Monfort Heights near Cincinnati: about $75 on Fridays, about 87% Catholic, fish sandwich vs Kroc's Hula Burger on Good Friday 1962, 350 to 6) · black/white story reel. Plain drawings only, no logos.
(() => {
  const card = (s, small, x, y, k, w = 780) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - 110, w, 220, 26, '#fff'); text(s, x, y - 18, fit(s, 100, w - 80, 900), 900, '#000', 'center', -0.01); text(small, x, y + 64, fit(small, 40, w - 80, 800), 800, '#000', 'center', 0.08); }); };
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, at === a + 0.15 && a < 0.5 ? -0.4 : at, 72, -0.04); };
  const floor = (y) => line(60, y, 1020, y, D_D, 8);
  const chair = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-120, -330, 80, 250, 30, D_L); fillRR(-110, -110, 260, 80, 28, D_W); fillRR(-12, -34, 52, 110, 12, D_G); fillRR(-110, 70, 250, 52, 22, D_L); line(150, -70, 200, 10, D_G, 22); ctx.restore(); };
  const bubbleBox = (x, y, w, h, s, k, size = 60) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - h / 2, w, h, 40, '#fff'); poly([[x - 60, y + h / 2 - 4], [x - 110, y + h / 2 + 60], [x + 10, y + h / 2 - 4]], '#fff'); text(s, x, y + 4, fit(s, size, w - 60, 900), 900, '#000', 'center', 0); }); };
  const bun = (x, y, s, fill) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, -40, 190, 110, 0, Math.PI, 0); ctx.fillStyle = D_W; ctx.fill(); fill(); fillRR(-190, 26, 380, 62, 30, D_W); ctx.restore(); };
  const fishBun = (x, y, s) => bun(x, y, s, () => { fillRR(-170, -30, 340, 48, 14, D_G); poly([[-150, 18], [-60, 18], [-100, 40]], D_L); });
  const pineBun = (x, y, s) => bun(x, y, s, () => { ctx.beginPath(); ctx.ellipse(0, -6, 150, 34, 0, 0, Math.PI * 2); ctx.fillStyle = D_L; ctx.fill(); circle(0, -6, 18, '#000'); });
  const fish = (x, y, s, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 0, 110, 55, 0, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); poly([[90, 0], [180, -60], [180, 60]], col); circle(-60, -12, 10, '#000'); ctx.restore(); };
  const diner = (x, y) => { fillRR(x - 300, y - 330, 600, 330, 18, D_D); fillRR(x - 340, y - 400, 680, 80, 16, D_W); text('HAMBURGERS', x, y - 358, 54, 900, '#000', 'center', 0.08); [-200, 60].forEach((dx) => fillRR(x + dx, y - 260, 140, 130, 10, D_L)); fillRR(x - 40, y - 200, 80, 200, 8, '#000'); };
  const S = [
    { type: 'art', sfx: [[2, 'dcash', 0.2]], draw(t, a, c, L) {
      dHead('A McDONALD’S');
      floor(920); diner(CX, 915);
      card('$75', 'A WHOLE FRIDAY', CX, 1110, pop(t, ch(L, 2) - 0.15, 0.35), 640);
      stamp(t, a, [['HE’S IN TROUBLE'], ['75 BUCKS', ch(L, 2)]]);
    } },
    { type: 'art', draw(t, a, c, L) {
      dHead('NEAR CINCINNATI');
      floor(1000); [180, 360, 540, 720, 900].forEach((x, i) => dMan(x, 995, 300, [D_W, D_L, D_W, D_G, D_W][i]));
      card('87%', 'CATHOLIC NEIGHBORHOOD', CX, 520, pop(t, ch(L, 4) - 0.15, 0.35), 760);
      stamp(t, a, [['OWNER: LOU GROEN']]);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('FRIDAYS');
      floor(920); diner(390, 915);
      const away = ease.inOut(seg(t, ch(L, 3) - 0.3, ch(L, 4) + 0.7));
      [0, 1, 2].forEach((i) => dMan(lerp(560 + i * 90, 900 + i * 110, away), 915, 270, [D_W, D_L, D_G][i], { run: away > 0 && away < 1 ? t * 6 + i : 0 }));
      stamp(t, a, [['NO MEAT'], ['THEY STAY AWAY', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.15]], draw(t, a, c, L) {
      dHead('HIS IDEA');
      floor(1000); fishBun(CX, 890, 1.5);
      fish(CX, 480, 1.4 * clamp(pop(t, ch(L, 1) - 0.1, 0.35)));
      stamp(t, a, [['FISH SANDWICH'], ['BOSS SAYS IT STINKS', ch(L, 3)]]);
    } },
    { type: 'art', draw(t, a, c, L) {
      dHead('RAY KROC’S IDEA');
      floor(1000); pineBun(CX, 890, 1.5);
      stamp(t, a, [['HIS OWN SANDWICH'], ['HULA BURGER', ch(L, 2)], ['PINEAPPLE + CHEESE', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[3, 'dknock', 0.2], [5, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('GOOD FRIDAY 1962');
      pineBun(300, 640, 0.9); fishBun(780, 640, 0.9);
      card('6', 'PINEAPPLE', 300, 970, pop(t, ch(L, 3) - 0.1, 0.35), 420);
      card('350', 'FISH', 780, 970, pop(t, ch(L, 4) - 0.1, 0.35), 420);
      stamp(t, a, [['HEAD TO HEAD'], ['NOT EVEN CLOSE', ch(L, 4) + 0.4]]);
    } },
    { type: 'art', noWhoosh: true, draw(t, a, c, L) {
      dHead('YOUR SHOP');
      floor(1180); chair(330, 1055, 1.15);
      const away = ease.inOut(seg(t, ch(L, 2) - 0.2, ch(L, 4) + 0.5));
      dMan(lerp(600, 930, away), 1175, 450, D_W, { run: away > 0 && away < 1 ? t * 6 : 0 });
      card(t > ch(L, 2) - 0.1 ? 'WHY?' : 'REGULAR', t > ch(L, 2) - 0.1 ? 'DID ANYBODY ASK' : 'USED TO COME IN', CX, 560, pop(t, a + 0.1, 0.35), 760);
      stamp(t, a, [['YOUR FRIDAY'], ['HE STOPPED COMING', ch(L, 2)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'filetfish', who: 'Marcus', scenes: S };
})();
