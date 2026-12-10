// MsgHealth · devreceipt (original fiction, labelled on screen: one made-up client, Dev, as an endless receipt; $35 x 17 visits = $595 a year) · black/white receipt-format reel.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);

  // paper feeds out of the register; rows are [text, big]
  const register = (y = 520) => { fillRR(230, y - 210, 620, 210, 34, D_G); fillRR(300, y - 180, 480, 80, 14, D_K); fillRR(250, y - 42, 580, 28, 12, '#000'); };
  const paper = (rows, off, t, t0) => { const y0 = 492, h = clamp(off / 840) * 840; if (h <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(240, y0, 600, h); ctx.clip();
    fillRR(260, y0, 560, h, 4, D_W); rows.forEach(([s, big], i) => { const y = y0 + h - 70 - i * 96; if (y > y0 - 60) text(s, CX, y, fit(s, big ? 66 : 42, 500, big ? 900 : 700), big ? 900 : 700, '#000', 'center', 0); }); ctx.restore(); };
  const stub = ['DEV  FADE   $35', 'DEV  FADE   $35', 'DEV  FADE   $35', 'DEV  FADE   $35', 'DEV  FADE   $35', 'DEV  FADE   $35', 'DEV  FADE   $35', 'DEV  FADE   $35', 'DEV  FADE   $35', 'DEV  FADE   $35'].map((s) => [s, 0]);
  const roll = (t, speed = 150) => { const y0 = 492; ctx.save(); ctx.beginPath(); ctx.rect(240, y0, 600, 840); ctx.clip(); fillRR(260, y0, 560, 840, 4, D_W); for (let i = -1; i < 11; i++) { const y = y0 + i * 96 + ((t * speed) % 96); text('DEV   CUT   $35', CX, y + 40, 44, 700, '#000', 'center', 0); line(320, y + 88, 760, y + 88, D_L, 3); } ctx.restore(); };
  const tag = () => text('MADE-UP EXAMPLE', CX, 1372, 30, 800, D_G, 'center', 0.14);
  const S = [
    { type: 'art', sfx: [[1, 'dding', 0.15], [2, 'dding', 0.15]], draw(t, a, c, L) {
      roll(t + 2, 190); register(); dStamp("IT WON'T STOP", CX, 1180, t, -0.4, 84, -0.05, true); tag();
    } },
    { type: 'art', sfx: [[1, 'dcheck', 0.15]], draw(t, a, c, L) {
      register(); paper([['EVERY 3 WEEKS', 1], ['$35.00', 1], ['HAIRCUT', 0], ['DEV', 1], ['- - - - - - -', 0]], 560 + (t - a) * 110, t, a); tag();
    } },
    { type: 'art', sfx: [[3, 'dding', 0.18]], draw(t, a, c, L) {
      register(); paper([['$595', 1], ['ONE YEAR', 0], ['- - - - - - -', 0], ...stub], 700 + (t - a) * 120, t, a);
      dStamp('17 VISITS', CX, 640, t, ch(L, 0), 80, -0.04, true); tag();
    } },
    { type: 'art', sfx: [[2, 'dding', 0.18]], draw(t, a, c, L) {
      register(); paper([['ABOUT $3,000', 1], ['FIVE YEARS', 0], ['- - - - - - -', 0], ...stub], 760 + (t - a) * 120, t, a); dStamp('ONE GUY', CX, 640, t, ch(L, 2), 84, 0.04, true); tag();
    } },
    { type: 'art', sfx: [[1, 'dding', 0.15], [3, 'dthud', 0.2]], draw(t, a, c, L) {
      register(); paper([['ABOUT $9,000', 1], ['- - - - - - -', 0], ['SON 2   $35', 0], ['SON 1   $35', 0], ['DEV     $35', 0], ['SON 2   $35', 0], ['SON 1   $35', 0], ['DEV     $35', 0], ['SON 2   $35', 0]], 800 + (t - a) * 100, t, a);
      dStamp('PLUS TWO SONS', CX, 640, t, ch(L, 1), 66, -0.04, true); tag();
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.25]], draw(t, a, c, L) {
      const stop = ch(L, 3), tt = Math.min(t, stop); roll(tt, 150); register();
      const k = dIn(t, stop, 0.3); if (k > 0) withFade(k, () => { fillRR(260, 900, 560, 492, 0, '#000'); fillRR(260, 818, 560, 82, 0, D_W); line(262, 900, 818, 900, D_G, 6); text('DEV   CU', 430, 862, 44, 700, '#000', 'center', 0); });
      dStamp('STOPPED', CX, 1130, t, stop, 110, -0.07); tag();
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.15]], draw(t, a, c, L) {
      register(700); fillRR(260, 672, 560, 150, 4, D_W); text('THANK YOU', CX, 755, 52, 900, '#000', 'center', 0.06);
      dStamp('NO COMPLAINT', CX, 920, t, ch(L, 0), 70, -0.04, true); dStamp('NO GOODBYE', CX, 1060, t, ch(L, 1), 70, 0.04, true); dStamp('WHO STOPPED?', CX, 1260, t, ch(L, 4), 80, -0.03);
    } },
    { type: 'art', rows: [['Ava', 91], ['Jordan', 84], ['Marcus', 31], ['Priya', 46]], sfx: [[1, 'dmsg', 0.2]], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'devreceipt', who: 'Marcus', scenes: S };
})();
