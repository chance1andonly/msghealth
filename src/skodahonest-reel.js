// MsgHealth · skodahonest · True story: Skoda's 2000 Fabia "It's a Skoda. Honest." ads joked about the brand's reputation (Campaign Adwatch, IPA case study, Wikipedia). 60% to 42% rejection is the IPA case study only, voiced as "the industry's own case study". Own drawings.
(() => {
  const ground = (y = 1200) => line(120, y, 960, y, D_W, 6);
  const tire = (x, y, r) => { circle(x, y, r, D_W); circle(x, y, r * 0.55, '#000'); circle(x, y, r * 0.18, D_W); };
  const car = (x, y, s, col = D_W) => { fillRR(x - 150 * s, y - 100 * s, 300 * s, 70 * s, 16, col); fillRR(x - 80 * s, y - 160 * s, 160 * s, 64 * s, 16, col); tire(x - 85 * s, y - 28 * s, 38 * s); tire(x + 85 * s, y - 28 * s, 38 * s); };
  const badge = (x, y, r) => { circle(x, y, r, '#000'); ring(x, y, r, D_W, 6); text('S', x, y + r * 0.35, r * 1.1, 900, D_W, 'center', 0); };
  const card = (y, who, lines, k, inv = false, size = 46) => withFade(k, () => { fillRR(130, y, 820, 130 + lines.length * 70, 20, inv ? '#000' : D_W); strokeRR(130, y, 820, 130 + lines.length * 70, 20, D_W, 5); text(who, 170, y + 55, 30, 800, inv ? D_G : '#555', 'left', 0.1); lines.forEach((l, i) => text(l, 170, y + 120 + i * 70, size, 800, inv ? D_W : '#000', 'left', 0)); });
  const S = [
    { type: 'art', sfx: [[0, 'dglitch', 0.15]], draw(t, a, c, L) { dHead('AN ACTUAL CAR AD'); ground(1200); car(CX + Math.sin(t * 2) * 8, 1200, 2.0); dStamp('LAUGHING AT ITSELF', CX, 600, t, ch(L, 1) - 0.05, 56, -0.04, true); dStamp('ITS OWN CARS', CX, 780, t, ch(L, 2) - 0.05, 62, 0.03, false); } },
    { type: 'art', draw(t, a, c, L) { dHead('BRITAIN, 2000'); dBig('JOKES', 640, t, ch(L, 2) - 0.1, 300); dStamp('SKODA, 2000', CX, 380, t, 0.0, 52, -0.03, false); dStamp('EVERYWHERE', CX, 930, t, ch(L, 3) - 0.05, 66, -0.04, true); } },
    { type: 'art', sfx: [[2, 'dmsg', 0.14]], draw(t, a, c, L) { dHead('AD ONE: THE MOTOR SHOW'); card(430, 'THE ORGANIZER', ['That is not', 'a Skoda.'], dIn(t, ch(L, 1) - 0.05), false, 64); card(850, 'THE STAFF', ['It is.'], dIn(t, ch(L, 3) - 0.05), true, 90); dStamp('NO ONE BELIEVES IT', CX, 1230, t, ch(L, 3) - 0.05, 52, -0.04, true); } },
    { type: 'art', draw(t, a, c, L) { dHead('AD TWO: THE BADGE'); ground(1200); car(CX, 1200, 1.7); const k = dIn(t, ch(L, 1) - 0.05, 0.3); if (k > 0) withFade(k, () => badge(CX + 230, 1090, 46)); dStamp('VANDALS', CX, 560, t, ch(L, 0) - 0.05, 60, -0.04, true); dStamp('SORRY ABOUT THAT', CX, 760, t, ch(L, 3) - 0.05, 58, 0.03, false); } },
    { type: 'art', sfx: [[2, 'dding', 0.14]], draw(t, a, c, L) { dHead('THE LINE'); dStamp('IT\'S A SKODA. HONEST.', CX, 540, t, ch(L, 1) - 0.05, 54, -0.03, true); const n = Math.round(60 - 18 * dIn(t, ch(L, 3) - 0.05, 0.8)); dBig(n + '%', 900, t, 0.0, 300); dStamp('RULED IT OUT (CASE STUDY)', CX, 1190, t, ch(L, 2) - 0.05, 40, 0.03, false); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dana', 92], ['Marcus', 88], ['Jules', 41], ['Kim', 30]], msg: ['Hey Jules, it has been a', 'while. Your chair is open.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'skodahonest', who: 'Jules', scenes: S };
})();
