// MsgHealth · tirereturn · Nordstrom tire return, Fairbanks. Sources: Alaska Airlines Magazine 2015-10-05 (clerk Craig Trounce, 16, called a
// tire dealer, $25 from the till), Nordstrom press release for The Nordy Pod (says it happened; Northern Commercial sold tires; Nordstrom never did).
// Snopes doubts the story, so it is attributed to the company. Drawings are our own; no logo or real storefront.
(() => {
  const INK = '#000';
  const card = (y, h) => fillRR(110, y, 860, h, 30, '#fff');
  const msg = (rows, y, size = 54) => rows.forEach((r, i) => text(r, CX, y + i * size * 1.35, size, 800, INK, 'center', 0));
  const tire = (x, y, r, a = 0) => { circle(x, y, r, D_L); circle(x, y, r * 0.86, D_D); circle(x, y, r * 0.55, D_W); circle(x, y, r * 0.42, D_K); for (let i = 0; i < 5; i++) { const q = a + i * Math.PI * 0.4; circle(x + Math.cos(q) * r * 0.24, y + Math.sin(q) * r * 0.24, r * 0.07, D_W); } };
  const rack = (y) => { line(150, y, 930, y, D_W, 10); [250, 420, 590, 760].forEach((x) => { line(x, y, x, y + 40, D_G, 6); poly([[x - 75, y + 80], [x - 25, y + 40], [x + 25, y + 40], [x + 75, y + 80], [x + 52, y + 115], [x + 45, y + 105], [x + 45, y + 250], [x - 45, y + 250], [x - 45, y + 105], [x - 52, y + 115]], D_L); }); };
  const floor = () => line(120, 1262, 960, 1262, D_W, 6);
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.22]], draw(t, a, c, L) { dHead('A TRUE STORY'); rack(470); floor(); const k = ease.out(seg(t, a, a + 0.9)); tire(160 + 280 * k, 1100, 155, 9 * k); tire(1240 - 530 * k, 1100, 155, -9 * k); dStamp('RETURN?', CX, 835, t, ch(L, 1), 100, -0.05, true); } },
    { type: 'art', sfx: [[1, 'dding', 0.16]], draw(t, a, c, L) { dHead('FAIRBANKS, ALASKA'); dBig('1970s', 640, t, a + 0.05, 330); rack(840); floor(); } },
    { type: 'art', sfx: [[2, 'dthud', 0.16]], draw(t, a, c, L) { dHead('THE CUSTOMER'); card(470, 330); msg(['I bought these', 'right here.'], 590, 76); dMan(330, 1262, 340); tire(720, 1130, 130); floor(); } },
    { type: 'art', sfx: [[2, 'dthud', 0.18]], draw(t, a, c, L) { dHead('SAME BUILDING'); card(470, 290); msg(['BEFORE:', 'they sold tires'], 575, 64); if (t > ch(L, 3)) { card(820, 290); msg(['AFTER:', 'clothes and shoes'], 925, 64); } dStamp('NEVER SOLD TIRES', CX, 1230, t, ch(L, 3), 68, -0.04, false); } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('THE CLERK'); dBig('16', 650, t, a + 0.05, 420); text('YEARS OLD', CX, 880, 80, 900, D_G, 'center', 0.1); if (t > ch(L, 2)) { card(970, 230); msg(['"What are', 'these worth?"'], 1055, 56); } } },
    { type: 'art', sfx: [[1, 'dcash', 0.2]], draw(t, a, c, L) { dHead('THE REFUND'); dBig('$25', 720, t, ch(L, 1), 440); text('FROM THE TILL', CX, 960, 70, 900, D_G, 'center', 0.08); tire(360, 1130, 120); tire(720, 1130, 120); floor(); } },
    { type: 'art', sfx: [[3, 'dthud', 0.16]], draw(t, a, c, L) { dHead('DECADES LATER'); [0, 1, 2].forEach((i) => { if (t > a + 0.1 + i * 0.55) { const y = 460 + i * 230; fillRR(i % 2 ? 300 : 110, y, 670, 180, 40, '#fff'); text(['"Did you hear?"', '"He took TIRES."', '"And paid him!"'][i], i % 2 ? 635 : 445, y + 110, 56, 800, INK, 'center', 0); } }); dStamp('STILL TOLD', CX, 1230, t, ch(L, 2), 88, -0.05, false); } },
    { type: 'art', sfx: [[3, 'dthud', 0.18]], draw(t, a, c, L) { dHead('YOUR SHOP'); card(480, 330); msg(['"My barber', 'once..."'], 610, 78); dMan(CX, 1262, 340); floor(); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 94], ['Andre', 82], ['Mike', 41], ['Chris', 27]], msg: ['Been a while, Mike.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'tirereturn', who: 'Mike', scenes: S };
})();
