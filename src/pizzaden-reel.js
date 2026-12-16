// MsgHealth · pizzaden · Fox's Pizza Den, Ligonier PA, January 2014 (AP via Fox News and 6abc; ABC13; Washington Times 2014-01-08).
// Drawings are our own; no logo or likeness. Hooks tried: you don't need to order pizza (used) / a pizza shop started delivering pills /
// pizza not required / the pizza guy brought your heart medicine / four doors, zero pizzas.
(() => {
  const ground = (y = 1200) => line(120, y, 960, y, D_W, 6);
  const bubbleBox = (y, a, b, k, inv) => withFade(k, () => { fillRR(110, y + (1 - k) * 40, 860, 250, 44, inv ? D_D : D_W); text(a, CX, y + 90 + (1 - k) * 40, 58, 800, inv ? D_W : '#000', 'center', 0); text(b, CX, y + 168 + (1 - k) * 40, 58, 800, inv ? D_W : '#000', 'center', 0); });
  const snow = (t) => dDust(t, 0, 300, 1080, 1000, 70, 0.8, 90);
  const house = (x, y, w) => { fillRR(x, y, w, w * 0.75, 8, D_D); poly([[x - 30, y], [x + w / 2, y - w * 0.45], [x + w + 30, y]], D_W); fillRR(x + w * 0.3, y + w * 0.2, w * 0.4, w * 0.25, 6, D_W); };
  const box = (x, y, s) => { fillRR(x, y, s, s * 0.22, 6, D_W); line(x + 14, y + s * 0.11, x + s - 14, y + s * 0.11, D_G, 4); };
  const bag = (x, y) => { fillRR(x - 70, y, 140, 160, 14, D_W); fillRR(x - 16, y + 40, 32, 84, 4, D_K); fillRR(x - 42, y + 66, 84, 32, 4, D_K); };
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.22]], draw(t, a, c, L) { dHead('THIS REALLY HAPPENED'); for (let i = 0; i < 5; i++) box(330, 1050 - i * 100 - Math.abs(Math.sin(t * 5 + i)) * 14, 420); line(280, 560, 800, 1120, D_W, 30); line(800, 560, 280, 1120, D_W, 30); snow(t); dStamp('NO PIZZA NEEDED', CX, 1290, t, ch(L, 1), 84, -0.04, false); } },
    { type: 'art', draw(t, a, c, L) { dHead('LIGONIER, PENNSYLVANIA'); house(150, 900, 300); house(620, 940, 300); snow(t); dStamp('JAN 2014', CX, 500, t, a + 0.05, 100, -0.04, false); dStamp('BELOW ZERO', CX, 1320, t, ch(L, 3), 100, 0.03, true); } },
    { type: 'art', draw(t, a, c, L) { dHead('THE TOWN'); house(300, 620, 480); dMan(CX, 960, 150, D_K, {}); snow(t); dStamp('STUCK INSIDE', CX, 1250, t, ch(L, 1), 90, -0.04, false); } },
    { type: 'art', sfx: [[2, 'dmsg', 0.22]], draw(t, a, c, L) { dHead('TOM, THE OWNER'); ground(); dMan(330, 1200, 560, D_W, { arms: 'up' }); bubbleBox(380, 'Need something?', 'Call my cell.', dIn(t, ch(L, 1) - 0.05), false); snow(t); } },
    { type: 'art', draw(t, a, c, L) { dHead('WHAT YOU EXPECT'); box(330, 700, 420); box(330, 830, 420); dStamp('2 FOR 1?', CX, 560, t, ch(L, 1), 120, -0.05, false); dStamp('NOPE', CX, 1150, t, ch(L, 2), 150, 0.06, true); } },
    { type: 'art', sfx: [[1, 'dknock', 0.28]], draw(t, a, c, L) { dHead('AT THE DOOR'); ground(); fillRR(620, 640, 300, 560, 12, D_D); strokeRR(620, 640, 300, 560, 12, D_W, 6); dMan(330, 1200, 560, D_W, {}); bag(500, 860); snow(t); dStamp('PRESCRIPTIONS', CX, 470, t, ch(L, 1), 84, -0.04, false); dStamp('NO ORDER NEEDED', CX, 1310, t, ch(L, 2), 68, 0.03, true); } },
    { type: 'art', draw(t, a, c, L) { dHead('THE TOTAL'); for (let i = 0; i < 4; i++) withFade(dIn(t, ch(L, 2) + i * 0.1), () => house(170 + (i % 2) * 460, 540 + Math.floor(i / 2) * 420, 280)); dStamp('4 DELIVERIES', CX, 1310, t, ch(L, 2), 96, -0.04, false); snow(t); } },
    { type: 'art', draw(t, a, c, L) { dHead('WHY'); bubbleBox(540, 'You have to', 'be there.', dIn(t, ch(L, 1) - 0.05), false); text('TOM WYNKOOP', CX, 900, 44, 800, D_G, 'center', 0.12); box(330, 1100, 420); snow(t); } },
    { type: 'art', draw(t, a, c, L) { dHead('YOUR CHAIR'); ground(); dMan(CX, 1200, 420, D_G, {}); dStamp('NEW BABY', 320, 480, t, ch(L, 2), 66, -0.08, false); dStamp('NEW JOB', 760, 600, t, ch(L, 3), 66, 0.07, true); dStamp('BAD MONTH', CX, 730, t, ch(L, 4), 90, -0.03, false); } },
    { type: 'art', sfx: [[3, 'dmsg', 0.22]], draw(t, a, c, L) { dHead('THE TEXT'); dStamp('NO SALES PITCH', CX, 500, t, ch(L, 1), 82, -0.04, false); bubbleBox(760, 'Hey, you', 'doing okay?', dIn(t, ch(L, 3) - 0.05), false); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dana', 92], ['Marcus', 85], ['Jess', 41], ['Kim', 30]], msg: ['Hey Kim,', 'you doing okay?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'pizzaden', who: 'Kim', scenes: S };
})();
