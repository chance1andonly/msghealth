// MsgHealth · midnightreply · made-up story: a bakery owner answers a 2 a.m. cake text in one minute; nine others reply next morning; the client's office orders eleven cakes. Fiction, stamped MADE UP on screen.
(() => {
  const ground = (y = 1200) => line(120, y, 960, y, D_W, 6);
  const made = () => text('MADE UP', CX, 250, 30, 800, D_G, 'center', 0.2);
  const card = (y, who, lines, k, inv = false, size = 52) => withFade(k, () => { fillRR(130, y, 820, 130 + lines.length * 74, 20, inv ? '#000' : D_W); strokeRR(130, y, 820, 130 + lines.length * 74, 20, D_W, 5); text(who, 170, y + 55, 30, 800, inv ? D_G : '#555', 'left', 0.1); lines.forEach((l, i) => text(l, 170, y + 125 + i * 74, size, 800, inv ? D_W : '#000', 'left', 0)); });
  const grid = (t, c0, n, label, rows, cols, y0) => { for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) { const i = r * cols + q, on = i < n && t > c0 + i * 0.12; fillRR(130 + q * 200, y0 + r * 190, 170, 150, 16, on ? D_W : D_D); if (on) text(label, 215 + q * 200, y0 + 95 + r * 190, 44, 900, '#000', 'center', 0); } };
  const S = [
    { type: 'art', sfx: [[2, 'dmsg', 0.16]], draw(t, a, c, L) { made(); dHead('2:04 AM'); ground(); dMan(250, 1200, 440, D_W, { run: 0 }); card(430, 'THE CLIENT', ['Cake by noon?'], dIn(t, ch(L, 1) - 0.05), true, 56); dStamp('ANSWERED', CX, 960, t, ch(L, 3) - 0.05, 70, -0.04, false); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE TEXT'); card(430, 'THE CLIENT', ['Can you do a', 'birthday cake', 'by noon?'], dIn(t, ch(L, 2) - 0.05), true, 56); dBig('1 MIN', 1160, t, ch(L, 3) - 0.1, 150); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE OTHER NINE'); grid(t, ch(L, 1), 9, '9 AM', 3, 4, 450); dStamp('TOO LATE', CX, 1130, t, ch(L, 3) - 0.05, 70, -0.04, true); } },
    { type: 'art', sfx: [[2, 'dding', 0.16]], draw(t, a, c, L) { made(); dHead('TWO CHOICES'); fillRR(110, 440, 380, 380, 20, D_D); text('SLEEP', 300, 600, 70, 900, D_G, 'center', 0); text('THROUGH', 300, 690, 62, 900, D_G, 'center', 0); if (t > ch(L, 1) - 0.4) { line(130, 460, 470, 800, D_W, 10); line(470, 460, 130, 800, D_W, 10); } const k = dIn(t, ch(L, 1)); fillRR(590, 440, 380, 380, 20, k > 0 ? D_W : D_D); text('REPLY', 780, 600, 70, 900, k > 0 ? '#000' : D_D, 'center', 0); text('NOW', 780, 690, 70, 900, k > 0 ? '#000' : D_D, 'center', 0); dStamp('WHAT NAME?', CX, 1050, t, ch(L, 3) - 0.05, 64, -0.04, true); } },
    { type: 'art', sfx: [[1, 'dmsg', 0.18]], draw(t, a, c, L) { made(); dHead('THE ORDER'); dBig('11 AM', 560, t, ch(L, 1) - 0.1, 200); dBig('$40', 900, t, ch(L, 3) - 0.1, 200); } },
    { type: 'art', sfx: [[2, 'dding', 0.14]], draw(t, a, c, L) { made(); dHead('THE YEAR AFTER'); grid(t, ch(L, 2), 11, 'CAKE', 3, 4, 470); dStamp('11 CAKES', CX, 1130, t, ch(L, 3) - 0.05, 70, -0.04, true); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE LESSON'); ground(); dMan(300, 1200, 470, D_W); dMan(720, 1200, 430, D_L); dStamp('FIRST REPLY WINS', CX, 440, t, ch(L, 1) - 0.05, 62, -0.04, true); dStamp('NOT THE BEST', CX, 590, t, ch(L, 3) - 0.05, 56, 0.03, false); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dana', 92], ['Marcus', 88], ['Jules', 41], ['Kim', 30]], msg: ['Hey Jules, yes we can', 'do noon. What name?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'midnightreply', who: 'Jules', scenes: S };
})();
