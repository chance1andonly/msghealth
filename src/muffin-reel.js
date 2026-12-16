// MsgHealth · muffin · MADE UP. A cafe auctions off a baker's quiet regulars (auction format). No real people or businesses.
// Hooks tried: auctioned off for one free muffin (used) / your Friday regular just sold / someone is bidding on your regulars /
// lot one, a man named Marvin / going once, going twice, gone to the cafe.
(() => {
  const ground = (y = 1200) => line(120, y, 960, y, D_W, 6);
  const bubbleBox = (y, a, b, k, inv) => withFade(k, () => { fillRR(110, y + (1 - k) * 40, 860, 250, 44, inv ? D_D : D_W); text(a, CX, y + 90 + (1 - k) * 40, 58, 800, inv ? D_W : '#000', 'center', 0); text(b, CX, y + 168 + (1 - k) * 40, 58, 800, inv ? D_W : '#000', 'center', 0); });
  const muffin = (x, y, s) => { circle(x, y, s * 0.55, D_W); circle(x - s * 0.4, y + s * 0.15, s * 0.36, D_W); circle(x + s * 0.4, y + s * 0.15, s * 0.36, D_W); poly([[x - s * 0.6, y + s * 0.35], [x + s * 0.6, y + s * 0.35], [x + s * 0.4, y + s * 1.1], [x - s * 0.4, y + s * 1.1]], D_G); };
  const gavel = (x, y, k) => { line(x, y, x + 180, y + 120 - k * 150, D_W, 26); fillRR(x - 90, y - 45 - k * 20, 170, 90, 18, D_W); };
  const auctioneer = (t, hit) => { dMan(300, 1010, 420, D_L, { arms: 'up', run: t }); fillRR(150, 870, 320, 300, 18, D_D); strokeRR(150, 870, 320, 300, 18, D_W, 6); gavel(560, 920, hit); };
  const stand = (x) => { fillRR(x - 150, 1060, 300, 90, 12, D_D); strokeRR(x - 150, 1060, 300, 90, 12, D_W, 5); };
  const S = [
    { type: 'art', sfx: [[1, 'dknock', 0.3]], draw(t, a, c, L) { dHead('MADE UP STORY'); stand(780); dMan(780, 1060, 380, D_W, {}); auctioneer(t, Math.abs(Math.sin(t * 7))); muffin(780, 520 + Math.sin(t * 4) * 16, 100); dStamp('SOLD', CX, 1310, t, ch(L, 1), 140, -0.06, false); } },
    { type: 'art', draw(t, a, c, L) { dHead('LOT ONE'); stand(CX); dMan(CX, 1060, 500, D_W, {}); fillRR(640, 760, 90, 120, 14, D_W); dStamp('MARVIN', CX, 440, t, a + 0.05, 110, -0.04, false); dStamp('EVERY FRIDAY', CX, 1260, t, ch(L, 2), 84, 0.03, true); dStamp('3 YEARS', CX, 1390, t, ch(L, 3), 66, -0.02, false); } },
    { type: 'art', sfx: [[1, 'dknock', 0.3]], draw(t, a, c, L) { dHead('THE BIDDING'); muffin(CX, 620, 190); dStamp('SOLD', CX, 1020, t, ch(L, 1), 180, -0.07, false); dStamp('CAFE ACROSS THE STREET', CX, 1270, t, ch(L, 2), 56, 0.02, true); } },
    { type: 'art', draw(t, a, c, L) { dHead('NEXT LOT'); stand(CX); dMan(CX, 1060, 500, D_G, {}); dStamp('PRIYA', CX, 440, t, a + 0.05, 110, -0.04, false); dStamp('7 WEEKS QUIET', CX, 1260, t, ch(L, 1), 84, 0.03, true); dStamp('BID: A HELLO', CX, 1390, t, ch(L, 3), 64, -0.02, false); } },
    { type: 'art', sfx: [[1, 'dthud', 0.25]], draw(t, a, c, L) { dHead('THE BAKER'); ground(); fillRR(120, 600, 260, 600, 12, D_D); strokeRR(120, 600, 260, 600, 12, D_W, 6); dMan(300 + seg(t, a, a + 0.8) * 320, 1200, 560, D_W, { arms: 'up', run: t }); dStamp('OUTBID THEM?', CX, 1330, t, ch(L, 3), 90, -0.04, false); } },
    { type: 'art', sfx: [[2, 'dmsg', 0.22]], draw(t, a, c, L) { dHead('SHE TEXTS'); dStamp('NO BID', CX, 470, t, a + 0.05, 100, -0.04, false); bubbleBox(700, 'Saved you the', 'corner slice.', dIn(t, ch(L, 2) - 0.05), false); bubbleBox(1000, 'Friday?', '', dIn(t, ch(L, 4) - 0.05), false); } },
    { type: 'art', draw(t, a, c, L) { dHead('AUCTION OVER'); ground(); stand(300); auctioneer(t, 0); dMan(600 + seg(t, a, VO_AT[7]) * 330, 1200, 500, D_W, { run: t }); dStamp('GONE HOME', CX, 460, t, ch(L, 1), 100, -0.04, false); } },
    { type: 'art', draw(t, a, c, L) { dHead('YOUR CHAIR'); fillRR(400, 800, 280, 110, 30, D_W); fillRR(420, 560, 240, 250, 40, D_W); line(CX, 910, CX, 1090, D_W, 26); line(420, 1100, 660, 1100, D_W, 22); dStamp('EVERY WEEK', CX, 450, t, ch(L, 1), 90, -0.04, false); dStamp('NO GAVEL', CX, 1260, t, ch(L, 2), 100, 0.03, true); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dana', 92], ['Marcus', 85], ['Jess', 41], ['Kim', 30]], msg: ['Saved your spot.', 'Friday at 5?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'muffin', who: 'Jess', scenes: S };
})();
