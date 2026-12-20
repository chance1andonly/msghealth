// MsgHealth · backinten · made-up story: a "back in ten minutes" sign left up for three years. Fiction, stamped MADE UP.
(() => {
  const made = () => text('MADE UP', CX, 250, 30, 800, D_G, 'center', 0.2);
  const sign = (y, k, s = 1) => withFade(k, () => { fillRR(CX - 330 * s, y, 660 * s, 300 * s, 20, D_W); strokeRR(CX - 330 * s, y, 660 * s, 300 * s, 20, D_W, 5); text('BACK IN', CX, y + 120 * s, 76 * s, 900, '#000', 'center', 0.05); text('10 MINUTES', CX, y + 230 * s, 84 * s, 900, '#000', 'center', 0.05); });
  const door = (y) => { strokeRR(260, y, 560, 640, 14, D_G, 8); line(CX, y, CX, y + 640, D_G, 4); fillRR(CX + 40, y + 330, 30, 30, 15, D_G); };
  const S = [
    { type: 'art', sfx: [[0, 'dglitch', 0.12]], draw(t, a, c, L) { made(); dHead('THE SIGN'); sign(520, dIn(t, 0.1)); dStamp('3 YEARS', CX, 1280, t, ch(L, 3) - 0.05, 72, 0.03, true); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('TUESDAY'); sign(460, dIn(t, 0.1), 0.8); dStamp('LUNCH', CX, 400, t, ch(L, 1) - 0.05, 66, -0.04, true); dStamp('FORGOT IT', CX, 1100, t, ch(L, 3) - 0.05, 70, 0.03, false); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE DOOR'); door(420); sign(560, dIn(t, 0.1), 0.5); dStamp('HE MUST BE OUT', CX, 1180, t, ch(L, 2) - 0.05, 56, -0.03, true); } },
    { type: 'art', sfx: [[0, 'dglitch', 0.12]], draw(t, a, c, L) { made(); dHead('THE DOOR'); door(420); dStamp('0 KNOCKS', CX, 1180, t, ch(L, 0) - 0.05, 66, -0.04, true); dStamp('0 TEXTS', CX, 1320, t, ch(L, 1) - 0.05, 66, 0.03, false); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE TRUTH'); door(420); dStamp('OPEN', CX, 760, t, ch(L, 0) - 0.05, 110, -0.04, true); dStamp('THE SIGN LIED', CX, 1180, t, ch(L, 2) - 0.05, 58, 0.03, false); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dana', 92], ['Marcus', 88], ['Jules', 41], ['Kim', 30]], msg: ["We're back, Jules. Your", 'chair is open.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'backinten', who: 'Jules', scenes: S };
})();
