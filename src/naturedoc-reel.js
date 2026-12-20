// MsgHealth · naturedoc · made-up story: a nature-documentary narration of a regular who quietly stops coming. Fiction, stamped MADE UP.
(() => {
  const made = () => text('MADE UP', CX, 250, 30, 800, D_G, 'center', 0.2);
  const cal = (n, k) => { for (let i = 0; i < 28; i++) { const x = 160 + (i % 7) * 120, y = 520 + Math.floor(i / 7) * 120; strokeRR(x - 44, y - 44, 88, 88, 10, i < n ? D_W : D_D, 3); if (i < n && i % 4 === 0) { line(x - 26, y - 26, x + 26, y + 26, D_W, 6); line(x - 26, y + 26, x + 26, y - 26, D_W, 6); } } };
  const man = (x, y, s, k = 1) => withFade(k, () => { circle(x, y - 150 * s, 40 * s, D_W); fillRR(x - 40 * s, y - 100 * s, 80 * s, 150 * s, 24 * s, D_W); line(x - 20 * s, y + 50 * s, x - 30 * s, y + 160 * s, D_W, 18 * s); line(x + 20 * s, y + 50 * s, x + 30 * s, y + 160 * s, D_W, 18 * s); });
  const door = (x, y, lit) => { strokeRR(x - 100, y - 220, 200, 330, 10, D_W, 6); if (lit) fillRR(x - 94, y - 214, 188, 318, 6, D_W); };
  const S = [
    { type: 'art', sfx: [[0, 'dglitch', 0.15]], draw(t, a, c, L) { made(); dHead('FIELD NOTES'); man(CX, 1000, 2.2); dStamp('THE REGULAR', CX, 520, t, ch(L, 1) - 0.05, 66, -0.04, true); dStamp('40 DAYS GONE', CX, 1450, t, ch(L, 2) - 0.05, 66, 0.03, false); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE ROUTINE'); cal(Math.min(28, Math.floor(dIn(t, 0.2, 2.5) * 28)), 1); dStamp('EVERY 4 WEEKS', CX, 1180, t, ch(L, 1) - 0.05, 60, -0.04, true); dStamp('LIKE CLOCKWORK', CX, 1300, t, ch(L, 3) - 0.05, 52, 0.03, false); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('WEEK SIX'); door(CX - 200, 900, false); man(CX + 220, 1000, 0.9, dIn(t, 0.3)); dStamp('NO SHOW. NO CALL.', CX, 520, t, ch(L, 1) - 0.05, 56, -0.04, true); dStamp('"HE IS BUSY"', CX, 1300, t, ch(L, 3) - 0.05, 56, 0.03, false); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('WEEK EIGHT'); door(CX - 250, 900, false); door(CX + 250, 900, true); const x = CX - 320 + Math.min(1, dIn(t, 0.3, 3)) * 640; man(x, 1010, 0.9); dStamp('WALKS RIGHT PAST', CX, 520, t, ch(L, 1) - 0.05, 56, -0.04, true); dStamp('NEW DOOR. LIGHT ON.', CX, 1330, t, ch(L, 3) - 0.05, 50, 0.03, false); } },
    { type: 'art', sfx: [[2, 'dthud', 0.12]], draw(t, a, c, L) { made(); dHead('WEEK TWELVE'); cal(28, 1); dBig('0', 1230, t, ch(L, 2) - 0.1, 230); dStamp('TEXTS SENT', CX, 1370, t, ch(L, 2) - 0.05, 56, -0.04, true); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE VERDICT'); man(CX, 950, 1.6, 1 - 0.7 * dIn(t, ch(L, 1), 1.5)); dStamp('NOBODY SAW IT', CX, 520, t, ch(L, 1) - 0.05, 64, -0.04, true); dStamp('IT HAPPENED SILENTLY', CX, 1330, t, ch(L, 3) - 0.05, 48, 0.03, false); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dana', 92], ['Marcus', 88], ['Jules', 41], ['Kim', 30]], msg: ['Jules, we noticed. Your', 'chair is open.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'naturedoc', who: 'Jules', scenes: S };
})();
