// MsgHealth · twochair · made-up story: a barber double-books two men into one chair, texts the second first with a free cut; he books three months ahead. Fiction, stamped MADE UP.
(() => {
  const ground = (y = 1200) => line(120, y, 960, y, D_W, 6);
  const made = () => text('MADE UP', CX, 250, 30, 800, D_G, 'center', 0.2);
  const card = (y, who, lines, k, inv = false, size = 52) => withFade(k, () => { fillRR(130, y, 820, 130 + lines.length * 74, 20, inv ? '#000' : D_W); strokeRR(130, y, 820, 130 + lines.length * 74, 20, D_W, 5); text(who, 170, y + 55, 30, 800, inv ? D_G : '#555', 'left', 0.1); lines.forEach((l, i) => text(l, 170, y + 125 + i * 74, size, 800, inv ? D_W : '#000', 'left', 0)); });
  const chair = (x, y, col = D_W) => { fillRR(x - 70, y - 120, 140, 18, 6, col); fillRR(x - 70, y - 120, 18, 120, 6, col); fillRR(x - 70, y - 20, 140, 18, 6, col); fillRR(x + 52, y - 20, 18, 80, 6, col); fillRR(x - 70, y - 20, 18, 80, 6, col); };
  const S = [
    { type: 'art', draw(t, a, c, L) { made(); dHead('THREE O\'CLOCK'); ground(); chair(CX, 1200, D_G); dMan(230, 1200, 430, D_W, { run: 0 }); dMan(850, 1200, 430, D_L, { run: 0 }); dStamp('ONE CHAIR', CX, 560, t, ch(L, 2) - 0.05, 80, -0.04, false); } },
    { type: 'art', sfx: [[1, 'dknock', 0.12]], draw(t, a, c, L) { made(); dHead('THE SHOP'); ground(); chair(CX, 1200, D_W); const k1 = dIn(t, ch(L, 2), 1.2), k2 = dIn(t, ch(L, 2) + 0.15, 1.2); dMan(170 + 240 * k1, 1200, 430, D_W, { run: k1 < 1 ? t * 8 : 0 }); dMan(910 - 240 * k2, 1200, 430, D_L, { run: k2 < 1 ? t * 8 : 0 }); dStamp('BOTH ARRIVED', CX, 560, t, ch(L, 2) - 0.05, 66, 0.03, true); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE FREEZE'); dBig('6 WEEKS', 640, t, ch(L, 2) - 0.1, 220); dStamp('HE WAITED', CX, 900, t, ch(L, 1) - 0.05, 66, -0.04, true); dStamp('SHE FROZE', CX, 1080, t, ch(L, 0) - 0.05, 56, 0.03, false); } },
    { type: 'art', sfx: [[1, 'dmsg', 0.16]], draw(t, a, c, L) { made(); dHead('THE TEXT'); card(430, 'THE BARBER', ['I messed up.', 'Next cut is free.'], dIn(t, ch(L, 1) - 0.05), true, 56); dStamp('TOLD HIM FIRST', CX, 960, t, ch(L, 3) - 0.05, 66, -0.04, false); } },
    { type: 'art', sfx: [[1, 'dmsg', 0.18]], draw(t, a, c, L) { made(); dHead('THE REPLY'); dBig('2 MIN', 560, t, ch(L, 1) - 0.1, 220); card(760, 'THE CLIENT', ['Thanks for', 'telling me.'], dIn(t, ch(L, 2) - 0.05), false, 56); } },
    { type: 'art', sfx: [[2, 'dding', 0.14]], draw(t, a, c, L) { made(); dHead('THREE MONTHS'); for (let q = 0; q < 3; q++) { const on = t > ch(L, 2) + q * 0.25; fillRR(120 + q * 290, 520, 250, 250, 18, on ? D_W : D_D); if (on) text('CUT', 245 + q * 290, 670, 64, 900, '#000', 'center', 0); } dStamp('BOOKED AHEAD', CX, 980, t, ch(L, 2) - 0.05, 70, -0.04, true); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE LESSON'); ground(); dMan(300, 1200, 470, D_W); dMan(720, 1200, 430, D_L); dStamp('FORGIVE THE MESS', CX, 440, t, ch(L, 1) - 0.05, 62, -0.04, true); dStamp('NOT THE SILENCE', CX, 590, t, ch(L, 3) - 0.05, 56, 0.03, false); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dana', 92], ['Marcus', 88], ['Jules', 41], ['Kim', 30]], msg: ['Hey Jules, I double-booked','you. Next cut is free.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'twochair', who: 'Jules', scenes: S };
})();
