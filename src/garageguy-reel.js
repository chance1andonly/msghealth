// MsgHealth · garageguy · labelled fiction, barber POV: a client defects to a bad garage barber who texts first · black/white illustrated
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const chair = (x, y) => { fillRR(x - 190, y - 600, 90, 340, 30, D_G); fillRR(x - 190, y - 300, 400, 90, 34, D_G); line(x, y - 210, x, y - 40, D_D, 52); fillRR(x - 140, y - 46, 280, 46, 18, D_D); line(x + 180, y - 280, x + 260, y - 190, D_D, 26); };
  // garage opening with a rolled-up slatted door
  const garage = () => { fillRR(90, 390, 900, 830, 10, D_K); strokeRR(90, 390, 900, 830, 10, D_G, 10); for (let i = 0; i < 4; i++) fillRR(105, 405 + i * 46, 870, 34, 6, D_D); };
  const bucket = (x, y) => { poly([[x - 105, y - 170], [x + 105, y - 170], [x + 80, y], [x - 80, y]], D_L); fillRR(x - 115, y - 190, 230, 34, 12, D_W); };
  // client sitting, hip at (x, y), facing right
  const seated = (x, y) => { line(x, y - 20, x + 130, y - 20, D_W, 46); line(x + 130, y - 20, x + 145, y + 150, D_W, 46); fillRR(x - 55, y - 220, 112, 210, 46, D_W); circle(x + 8, y - 285, 68, D_W); };
  // big head seen from the front; the right sideburn starts higher once crooked
  const head = (x, y, crooked) => { fillRR(x - 120, y + 190, 240, 220, 50, D_L); circle(x, y, 250, D_W); poly([[x - 250, y - 40], [x - 190, y - 215], [x, y - 280], [x + 190, y - 215], [x + 250, y - 40], [x + 150, y - 150], [x - 150, y - 150]], D_G); fillRR(x - 245, y - 60, 60, 210, 14, D_G); fillRR(x + 185, y - 60, 60, crooked ? 95 : 210, 14, D_G); circle(x - 85, y - 20, 24, '#000'); circle(x + 85, y - 20, 24, '#000'); line(x - 70, y + 115, x + 70, y + 105, '#000', 14); };
  const bubble = (y, lines, k, me) => { if (k <= 0) return; withFade(clamp(k), () => { const x = me ? 190 : 90; fillRR(x, y, 800, 70 + lines.length * 68, 40, me ? '#fff' : D_D); lines.forEach((l, i) => text(l, x + 46, y + 76 + i * 68, 50, 800, me ? '#000' : '#fff', 'left', 0)); }); };
  const S = [
    { type: 'art', step: 1, sfx: [[1, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('A SHORT FICTION'); garage(); chair(420, 1218); seated(410, 915); dMan(800, 1218, 520, D_G); ground();
      dStamp('HE LEFT ME', CX, 1320, t, ch(L, 1), 96, -0.06);
    } },
    { type: 'art', step: 1, sfx: [[2, 'dcheck', 0.12]], draw(t, a, c, L) {
      dHead('GOING UNDERCOVER');
      fillRR(190, 480, 700, 560, 36, D_W); text('NEW BOOKING', CX, 600, 52, 800, '#000', 'center', 0.1); line(260, 650, 820, 650, '#000', 6);
      text('NAME:', CX, 760, 48, 800, D_G, 'center', 0.1); if (t >= ch(L, 2)) text('“GARY”', CX, 910, 130, 900, '#000', 'center', 0);
      dStamp('NOT MY NAME', CX, 1230, t, ch(L, 2) + 0.2, 80, -0.05);
    } },
    { type: 'art', step: 1, sfx: [[2, 'dwhoosh', 0.2]], draw(t, a, c, L) {
      dHead('THE SETUP'); garage(); bucket(420, 1218); seated(410, 1048); dMan(790, 1218, 520, D_G); ground();
      dStamp('BEST CUT EVER?', CX, 1320, t, ch(L, 2), 76, -0.04);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dthud', 0.2], [3, 'dding', 0.12]], draw(t, a, c, L) {
      dHead('THE RESULT'); head(CX, 720, true);
      if (t >= ch(L, 3)) { line(180, 870, 900, 870, D_W, 5); line(700, 755, 900, 755, D_W, 5); line(880, 760, 880, 865, D_W, 8); }
      dStamp('1 INCH HIGHER', CX, 1280, t, ch(L, 3), 84, 0.04);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('SO WHY?'); chair(540, 1010); text('?', 540, 640, 300, 900, D_W, 'center', 0);
      dStamp('HE KEEPS GOING', CX, 1260, t, ch(L, 1), 72, -0.05);
    } },
    { type: 'art', step: 2, sfx: [[3, 'dmsg', 0.2]], draw(t, a, c, L) {
      dHead('THE GARAGE GUY'); garage(); dMan(250, 1218, 560, D_G); ground();
      if (t >= ch(L, 3)) bubble(430, ['you good', 'for Friday?'], dIn(t, ch(L, 3)), true);
    } },
    { type: 'art', step: 3, sfx: [[3, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('MY SIDE');
      [['BETTER CLIPPERS', 520, 0], ['BETTER CHAIR', 700, 1], ['TEXTS TO MARCUS: 0', 880, 2]].forEach(([s, y, k]) => { if (t >= ch(L, k) || k === 0) { fillRR(130, y - 75, 820, 140, 28, k === 2 ? D_W : D_D); text(s, CX, y + 14, 56, 900, k === 2 ? '#000' : '#fff', 'center', 0); } });
      dStamp('NOT ONCE', CX, 1220, t, ch(L, 3), 96, -0.06);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dmsg', 0.2]], draw(t, a, c, L) {
      dHead('THAT NIGHT'); bubble(640, ['Marcus, you good', 'for Friday?'], dIn(t, ch(L, 1)), true);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dmsg', 0.2], [2, 'dding', 0.12]], draw(t, a, c, L) {
      dHead('MARCUS'); bubble(480, ['Marcus, you good', 'for Friday?'], 1, true); bubble(800, ['thought you', 'forgot about me'], dIn(t, ch(L, 1)), false);
      dStamp('FRIDAY. BOOKED.', CX, 1300, t, ch(L, 2) + 0.4, 76, -0.05);
    } },
    { type: 'art', rows: [['Ava', 91], ['Jordan', 84], ['Marcus', 31], ['Priya', 46]], sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  // line 10 is the KEEP call to action over the health list
  window.REEL = { name: 'garageguy', who: 'Marcus', scenes: S };
})();
