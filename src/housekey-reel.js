// MsgHealth · housekey · made-up story (clearly fiction, stamped MADE UP): a barber texts a lapsed client "I have your key" after 11 months. No real brands.
(() => {
  const made = () => text('MADE UP', CX, 250, 30, 800, D_G, 'center', 0.2);
  const key = (x, y, s, rot = 0, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ring(-120 * s, 0, 46 * s, col, 20 * s); line(-74 * s, 0, 170 * s, 0, col, 20 * s); [[90, 34], [130, 50], [160, 30]].forEach(([px, h]) => line(px * s, 0, px * s, h * s, col, 18 * s)); ctx.restore(); };
  const card = (y, who, lines, k, inv = false, size = 52) => withFade(k, () => { fillRR(130, y, 820, 130 + lines.length * 74, 20, inv ? '#000' : D_W); strokeRR(130, y, 820, 130 + lines.length * 74, 20, D_W, 5); text(who, 170, y + 55, 30, 800, inv ? D_G : '#555', 'left', 0.1); lines.forEach((l, i) => text(l, 170, y + 125 + i * 74, size, 800, inv ? D_W : '#000', 'left', 0)); });
  const S = [
    { type: 'art', sfx: [[2, 'dding', 0.14]], draw(t, a, c, L) { made(); dHead('A BARBERSHOP'); key(CX, 760 + Math.sin(t * 2) * 10, 2.2, -0.2); dStamp('STRANGER\'S KEY', CX, 1130, t, ch(L, 1), 70, -0.04, true); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE CHAIR'); const k = dIn(t, ch(L, 1)); fillRR(300, 700, 480, 70, 20, D_W); fillRR(330, 440, 420, 270, 30, D_L); line(380, 770, 360, 1000, D_W, 16); line(700, 770, 720, 1000, D_W, 16); key(CX, 640 + (1 - k) * -120 + 90 * k, 1, 0.5, D_G); dStamp('NEVER CAME BACK', CX, 1150, t, ch(L, 3), 66, -0.04, false); } },
    { type: 'art', sfx: [[3, 'dmsg', 0.16]], draw(t, a, c, L) { made(); dHead('THE TEXT'); dStamp('NO COUPON', CX, 480, t, ch(L, 0) + 0.2, 70, 0.03, false); card(620, 'THE BARBER', ['I have your key.'], dIn(t, ch(L, 3) - 0.05), true, 64); } },
    { type: 'art', sfx: [[1, 'dmsg', 0.18]], draw(t, a, c, L) { made(); dHead('THE REPLY'); dBig('2 MIN', 560, t, ch(L, 1) - 0.1, 220); card(760, 'THE CLIENT', ['Changed my locks', 'months ago, lol.'], dIn(t, ch(L, 3) - 0.1), false, 52); } },
    { type: 'art', sfx: [[3, 'dding', 0.14]], draw(t, a, c, L) { made(); dHead('SATURDAY'); strokeRR(150, 470, 780, 620, 24, D_W, 7); for (let i = 0; i < 7; i++) { const on = i === 5 || t > ch(L, 3) + 0.3 && i === 5; fillRR(190 + i * 100, 540, 84, 84, 12, on ? D_W : D_D); } dStamp('BOOKED', CX, 820, t, ch(L, 2), 100, -0.04, true); dStamp('NEXT MONTH TOO', CX, 980, t, ch(L, 3), 56, 0.03, false); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('11 MONTHS'); dBig('4 WORDS', 700, t, ch(L, 1), 210); key(CX, 1000, 1.2, 0, D_G); dStamp('ONE REASON', CX, 1190, t, ch(L, 1) + 0.6, 66, -0.04, true); } },
    { type: 'art', sfx: [[2, 'dding', 0.14]], draw(t, a, c, L) { made(); dHead('RIGHT NOW'); for (let i = 0; i < 6; i++) { const x = 90 + i * 150, hit = i === 2; fillRR(x, 600, 130, 130, 16, hit ? D_W : D_D); dotPerson(x + 65, 665, 90, hit ? '#000' : D_G); } key(90 + 2 * 150 + 65, 520, 0.5, 0.6, D_W); dStamp('TEXT THEM FIRST', CX, 960, t, ch(L, 2), 70, -0.04, true); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dana', 92], ['Marcus', 88], ['Sam', 38], ['Kim', 30]], msg: ['Hey Sam, been a while.', 'Want your usual spot?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'housekey', who: 'Sam', scenes: S };
})();
