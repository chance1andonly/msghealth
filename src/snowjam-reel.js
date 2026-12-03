// MsgHealth · snowjam (January 2014: a Birmingham AL Chick-fil-A hands hundreds of free sandwiches to drivers stuck on Highway 280; the owner tried to send the crew home, they stayed) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const card = (s, small, x, y, k, w = 780) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - 110, w, 220, 26, '#fff'); text(s, x, y - 18, fit(s, 100, w - 80, 900), 900, '#000', 'center', -0.01); text(small, x, y + 64, fit(small, 40, w - 80, 800), 800, '#000', 'center', 0.08); }); };
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, at === a + 0.15 && a < 0.5 ? -0.4 : at, 72, -0.04); };
  const floor = (y) => line(60, y, 1020, y, D_D, 8);
  // side-view car with snow on the roof, wheels on ground y, centre x
  const car = (x, y, s, col = D_L) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-130, -105, 260, 70, 26, col); poly([[-75, -100], [-45, -165], [55, -165], [95, -100]], col); poly([[-55, -108], [-33, -150], [0, -150], [0, -108]], '#000'); poly([[14, -108], [14, -150], [46, -150], [70, -108]], '#000'); fillRR(-52, -182, 114, 22, 11, '#fff'); [-78, 78].forEach((wx) => { circle(wx, -34, 34, D_D); circle(wx, -34, 13, D_W); }); ctx.restore(); };
  const bag = (x, y, s, k = 1) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * clamp(k), s * clamp(k)); poly([[-48, -50], [48, -50], [58, 55], [-58, 55]], '#fff'); fillRR(-48, -72, 96, 24, 6, D_L); fillRR(-30, -8, 60, 10, 4, '#000'); fillRR(-20, 14, 40, 10, 4, '#000'); ctx.restore(); };
  const diner = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-300, -300, 600, 300, 12, D_D); fillRR(-320, -345, 640, 55, 14, '#fff'); [-220, -90, 110].forEach((wx) => fillRR(wx, -230, 110, 110, 8, D_W)); fillRR(40, -190, 60, 190, 6, '#000'); text('RESTAURANT', 0, -262, 44, 900, '#fff', 'center', 0.14); ctx.restore(); };
  const snow = (t) => dDust(t, 40, 380, 1000, 900, 90, 0.9, 70);
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('FREE ON THE HIGHWAY');
      floor(900); car(240, 895, 1.05, D_G); car(850, 895, 1.05, D_G);
      dMan(CX, 895, 380, D_W, { arms: 'up' }); bag(380, 620, 1.1); bag(700, 620, 1.1); snow(t);
      card('HUNDREDS', 'FREE SANDWICHES', CX, 1120, 1);
      stamp(t, a, [['NO CHARGE'], ['IN THE SNOW', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.14]], draw(t, a, c, L) {
      dHead('JANUARY 2014');
      [[620, 0.72, D_D], [760, 0.9, D_G], [900, 1.15, D_L]].forEach(([y, s, col], r) => { floor(y); [180, 540, 900].forEach((x, i) => car(x + (r % 2) * 40, y - 4, s, col)); });
      snow(t);
      card('~7 HOURS', 'SOME DRIVERS STUCK', CX, 1120, pop(t, ch(L, 4) - 0.15, 0.35));
      stamp(t, a, [['SNOW HITS'], ['BIRMINGHAM, AL', ch(L, 2)], ['GOING NOWHERE', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[3, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('NEXT TO THE ROAD');
      diner(CX, 800, 1.2); floor(1180);
      [250, 440, 640, 830].forEach((x, i) => dMan(x, 1175, 300, [D_W, D_L, D_W, D_L][i], { arms: t > ch(L, 3) - 0.1 ? 'up' : 'down' })); snow(t);
      stamp(t, a, [['GO HOME, CREW'], ['THEY STAYED', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('HIGHWAY 280');
      floor(760); car(260, 756, 1.1, D_G); car(620, 756, 1.1, D_L); car(890, 756, 1.0, D_G);
      floor(1180); const k = ease.inOut(seg(t, a + 0.2, ch(L, 3) + 0.6));
      [0, 1, 2].forEach((i) => { const x = lerp(130 + i * 60, 240 + i * 300, k); dMan(x, 1175, 320, D_W, { run: k > 0 && k < 1 ? t * 6 + i : 0 }); bag(x + 95, 990, 0.8, pop(t, a + 0.1 + i * 0.12, 0.3)); });
      snow(t);
      stamp(t, a, [['OUT THEY GO'], ['BOTH SIDES', ch(L, 1)], ['FEED EVERYONE', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('IN THE TRAFFIC JAM');
      floor(1000); car(CX, 995, 2.6, D_L); bag(CX, 580, 1.7, pop(t, a + 0.1, 0.35)); snow(t);
      stamp(t, a, [['DINNER’S HERE'], ['RIGHT AT THE CAR', ch(L, 1)]]);
    } },
    { type: 'art', noWhoosh: true, draw(t, a, c, L) {
      dHead('YOUR SHOP');
      floor(1180); dMan(270, 1175, 420, D_W); dMan(850, 1175, 420, D_G);
      const q = pop(t, ch(L, 2) - 0.1, 0.35); if (q > 0) xf(CX, 500, clamp(q), 0, () => { fillRR(140, 420, 800, 190, 44, '#fff'); poly([[240, 605], [200, 680], [330, 605]], '#fff'); text('Got a chair Thursday,', CX, 485, 54, 900, '#000', 'center', 0); text('want it?', CX, 552, 54, 900, '#000', 'center', 0); });
      stamp(t, a, [['HE’S GONE QUIET'], ['TEXT HIM FIRST', ch(L, 2)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'snowjam', who: 'Marcus', scenes: S };
})();
