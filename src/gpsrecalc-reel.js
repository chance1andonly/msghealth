// MsgHealth · gpsrecalc · made-up story: a GPS that keeps recalculating a client's route away from the shop. Fiction, stamped MADE UP.
(() => {
  const made = () => text('MADE UP', CX, 250, 30, 800, D_G, 'center', 0.2);
  const road = (y0, y1) => { line(300, y0, 300, y1, D_G, 8); line(780, y0, 780, y1, D_G, 8); for (let i = 0; i < 7; i++) line(CX, y0 + i * 110, CX, y0 + i * 110 + 50, D_D, 8); };
  const card = (y, who, lines, k, inv = false, size = 52) => withFade(k, () => { fillRR(130, y, 820, 130 + lines.length * 74, 20, inv ? '#000' : D_W); strokeRR(130, y, 820, 130 + lines.length * 74, 20, D_W, 5); text(who, 170, y + 55, 30, 800, inv ? D_G : '#555', 'left', 0.1); lines.forEach((l, i) => text(l, 170, y + 125 + i * 74, size, 800, inv ? D_W : '#000', 'left', 0)); });
  const arrow = (x, y, s, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); poly([[0, -60 * s], [44 * s, 30 * s], [0, 10 * s], [-44 * s, 30 * s]], D_W); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[0, 'dglitch', 0.15]], draw(t, a, c, L) { made(); dHead('NAVIGATION'); road(400, 1200); arrow(CX, 1000 - ((t * 90) % 500) * 0 , 2.2, Math.PI); dStamp('RECALCULATING', CX, 560, t, ch(L, 0) - 0.05, 66, -0.04, true); dStamp('90 DAYS', CX, 1280, t, ch(L, 4) - 0.05, 66, 0.03, false); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE ROUTE'); road(400, 1200); const y = 1180 - ((t * 120) % 760); arrow(CX, y, 1.6, 0); fillRR(CX + 230, 460, 220, 110, 14, D_W); text('SHOP', CX + 340, 535, 44, 900, '#000', 'center', 0.05); dStamp('TWO MILES AWAY', CX, 1190, t, ch(L, 2) - 0.05, 40, -0.03, true); dStamp('KEEPS DRIVING PAST', CX, 1290, t, ch(L, 4) - 0.05, 52, 0.03, false); } },
    { type: 'art', sfx: [[0, 'dglitch', 0.12]], draw(t, a, c, L) { made(); dHead('RECALCULATING'); arrow(CX, 1250, 1.2, Math.PI); card(420, 'NAVIGATION', ['Turn around.'], dIn(t, ch(L, 1) - 0.05), true, 80); card(720, 'NAVIGATION', ['You missed your', 'usual Thursday.'], dIn(t, ch(L, 2) - 0.05), false, 52); } },
    { type: 'art', sfx: [[0, 'dglitch', 0.12]], draw(t, a, c, L) { made(); dHead('RECALCULATING'); card(420, 'NAVIGATION', ['Turn around.'], dIn(t, ch(L, 1) - 0.05), true, 80); card(720, 'NAVIGATION', ['Nobody texted', 'you either.'], dIn(t, ch(L, 2) - 0.05), false, 56); dStamp('0 MESSAGES', CX, 1130, t, ch(L, 3) - 0.05, 60, -0.04, true); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE TRUTH'); road(400, 1200); arrow(CX, 1000 - ((t * 60) % 400), 1.6, 0); dStamp('ROAD OPEN', CX, 640, t, ch(L, 1) - 0.05, 70, -0.04, true); dStamp('STILL OPEN', CX, 860, t, ch(L, 1) - 0.05, 56, 0.03, false); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dana', 92], ['Marcus', 88], ['Jules', 41], ['Kim', 30]], msg: ['Jules, turn around. Your', 'chair is open.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'gpsrecalc', who: 'Jules', scenes: S };
})();
