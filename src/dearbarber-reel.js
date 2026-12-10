// MsgHealth · dearbarber · labelled fiction, barber POV: a client mails a breakup letter · black/white illustrated
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  // dog, paws at (x, y), s = scale, faces right unless flip
  const chair = (x, y) => { fillRR(x - 190, y - 600, 90, 340, 30, D_G); fillRR(x - 190, y - 300, 400, 90, 34, D_G); line(x, y - 210, x, y - 40, D_D, 52); fillRR(x - 140, y - 46, 280, 46, 18, D_D); line(x + 180, y - 280, x + 260, y - 190, D_D, 26); };
  const door = (x, y) => { fillRR(x - 170, y - 660, 340, 660, 10, D_D); fillRR(x - 140, y - 630, 280, 630, 6, '#000'); };
  const badCut = (x, y, h) => { dMan(x, y, h, D_W); const u = h / 100; // patchy self-cut
    [[-12, -95, -17, -111, -4, -99], [-3, -99, 1, -104, 5, -99], [4, -98, 18, -115, 12, -92]].forEach((p) => poly([[x + p[0] * u, y + p[1] * u], [x + p[2] * u, y + p[3] * u], [x + p[4] * u, y + p[5] * u]], D_G)); };
  const bubble = (y, lines, k, me) => { if (k <= 0) return; withFade(clamp(k), () => { const x = me ? 190 : 90; fillRR(x, y, 800, 70 + lines.length * 68, 40, me ? '#fff' : D_D); lines.forEach((l, i) => text(l, x + 46, y + 76 + i * 68, 50, 800, me ? '#000' : '#fff', 'left', 0)); }); };
  // an unfolded page, centred at (x, y)
  const page = (x, y, w, h, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); fillRR(-w / 2, -h / 2, w, h, 14, D_W); ctx.restore(); };
  const ink = (s, y, size = 56) => text(s, CX, y, size, 800, '#000', 'center', 0);
  const S = [
    { type: 'art', step: 1, sfx: [[1, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('A SHORT FICTION'); const k = dIn(t, a, 0.5);
      const y = 520 - 200 * (1 - k); fillRR(180, y, 720, 480, 18, D_W); line(190, y + 14, CX, y + 280, '#000', 10); line(CX, y + 280, 890, y + 14, '#000', 10); circle(CX, y + 280, 48, '#000'); text('!', CX, y + 298, 54, 900, '#fff', 'center', 0);
      text('FROM: MARCUS', CX, 1120, 62, 900, D_W, 'center', 0.1);
      dStamp('IT’S OVER', CX, 1320, t, ch(L, 1), 90, -0.06);
    } },
    { type: 'art', step: 1, sfx: [[3, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('EVERY OTHER SATURDAY'); ground(); chair(300, 1218);
      if (t < ch(L, 3)) dMan(760, 1218, 480, D_W);
      dStamp('4 YEARS', CX, 480, t, ch(L, 2), 90, -0.05); dStamp('THEN NOTHING', CX, 1320, t, ch(L, 3), 76, 0.04);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dmsg', 0.12]], draw(t, a, c, L) {
      dHead('PAGE ONE'); page(CX, 800, 800, 840, -0.02);
      ink('Dear barber,', 520, 62);
      if (t >= ch(L, 1)) ink('it’s not you,', 700, 66);
      if (t >= ch(L, 2)) ink('it’s me.', 800, 66);
      if (t >= ch(L, 3)) ink('I found someone closer.', 1000, 54);
      dStamp('OUCH', CX, 1320, t, ch(L, 3) + 0.5, 90, -0.06);
    } },
    { type: 'art', step: 2, sfx: [[2, 'dding', 0.12]], draw(t, a, c, L) {
      dHead('PAGE TWO'); page(CX, 800, 800, 840, 0.025);
      ink('The new guy has', 540, 60);
      if (t >= ch(L, 2)) { ctx.save(); fillRR(CX - 200, 660, 400, 400, 40, '#000'); text('P', CX, 960, 300, 900, '#fff', 'center', 0); ctx.restore(); }
      dStamp('FREE PARKING', CX, 1320, t, ch(L, 2), 80, -0.05);
    } },
    { type: 'art', step: 3, sfx: [[3, 'dwhoosh', 0.2]], draw(t, a, c, L) {
      dHead('LET IT GO?'); ground(); chair(280, 1218); dMan(760, 1218, 460, D_W);
      dStamp('FINE.', 760, 600, t, ch(L, 0), 90, 0.05); dStamp('PAGE 3', CX, 1320, t, ch(L, 3), 100, -0.05, true);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dglitch', 0.2], [4, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('PAGE THREE'); page(CX, 800, 800, 900, -0.015);
      if (t >= ch(L, 1)) { fillRR(CX - 310, 420, 620, 640, 20, '#000'); ctx.save(); rr(CX - 310, 420, 620, 640, 20); ctx.clip(); badCut(CX, 1620, 1000); ctx.restore(); }
      if (t >= ch(L, 4)) ink('PLEASE HELP', 1170, 72);
      dStamp('NEW GUY DID THIS', CX, 1320, t, ch(L, 4) + 0.4, 68, -0.04);
    } },
    { type: 'art', step: 4, sfx: [[1, 'dmsg', 0.2]], draw(t, a, c, L) {
      dHead('THE CALL');
      bubble(560, ['Why’d you', 'even leave?'], dIn(t, ch(L, 1)), true);
    } },
    { type: 'art', step: 4, sfx: [[2, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('HIS SIDE');
      bubble(430, ['I missed two', 'Saturdays.'], dIn(t, ch(L, 0)), false);
      bubble(690, ['You never', 'texted.'], dIn(t, ch(L, 2)), false);
      bubble(950, ['I thought', 'we were done.'], dIn(t, ch(L, 3)), false);
    } },
    { type: 'art', rows: [['Ava', 91], ['Jordan', 84], ['Marcus', 31], ['Priya', 46]], msg: ['Missed you Saturday.', 'Same time this week?'], sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'dearbarber', who: 'Marcus', scenes: S };
})();
