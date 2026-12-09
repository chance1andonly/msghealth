// MsgHealth · ohio · original fiction, first person: faked a move to avoid a man (reveal: the barber) · black/white illustrated
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const hat = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-90, -80, 180, 90, 44, D_W); fillRR(10, -6, 150, 26, 13, D_W); text('OHIO', 0, -34, 52, 900, '#000', 'center', 0.04); ctx.restore(); };
  const hatMan = (x, y, h, o = {}) => { dMan(x, y, h, D_W, o); hat(x, y - h * 0.95, h / 520); };
  const house = (x, y, w, h, label) => { fillRR(x - w / 2, y - h, w, h, 8, D_D); poly([[x - w / 2 - 30, y - h], [x, y - h - 130], [x + w / 2 + 30, y - h]], D_G); fillRR(x - 55, y - 170, 110, 170, 8, '#000'); if (label) text(label, x, y - h + 50, 40, 900, '#fff', 'center', 0.08); };
  const win = (x, y) => { fillRR(x - 250, y - 220, 500, 440, 16, D_W); fillRR(x - 225, y - 195, 450, 390, 8, '#000'); line(x, y - 195, x, y + 195, D_W, 14); };
  const bubble = (y, lines, k) => { if (k <= 0) return; withFade(clamp(k), () => { fillRR(130, y, 820, 90 + lines.length * 70, 44, D_W); lines.forEach((l, i) => text(l, 180, y + 82 + i * 70, 52, 800, '#000', 'left', 0)); }); };
  const S = [
    { type: 'art', step: 1, sfx: [[2, 'dknock', 0.15]], draw(t, a, c, L) {
      dHead('A SHORT FICTION'); ground(); win(300, 700); dMan(300, 880, 260, D_G); line(40, 920, 560, 920, D_W, 30);
      hatMan(150 + 170 * t, 1210, 300, { run: t * 14 }); dStamp('NEXT DOOR', CX, 1320, t, ch(L, 2) - 0.1, 84, -0.05);
    } },
    { type: 'art', step: 1, sfx: [[2, 'dthud', 0.12]], draw(t, a, c, L) {
      dHead('IT STARTED SMALL'); fillRR(280, 480, 520, 600, 30, D_W); fillRR(280, 480, 520, 140, 30, D_G); text('MARCH', CX, 560, 70, 900, '#000', 'center', 0.1);
      for (let i = 0; i < 20; i++) fillRR(325 + (i % 5) * 92, 665 + Math.floor(i / 5) * 98, 62, 66, 10, i === 7 ? '#000' : D_L);
      dStamp('SKIPPED ONCE', CX, 1260, t, ch(L, 2) - 0.1, 76, -0.05);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dding', 0.12]], draw(t, a, c, L) {
      dHead('THE WEIRD PART'); ground(); dNum('2', 640, 340, '#fff'); text('MONTHS', CX, 880, 70, 900, '#aaa', 'center', 0.12);
      dMan(250 + Math.sin(t * 2) * 90, 1218, 300, D_W, { run: t * 6 }); fillRR(760, 900, 200, 320, 10, D_W); circle(920, 1060, 14, '#000');
      dStamp('TOO LATE TO GO BACK', CX, 1320, t, ch(L, 3) - 0.1, 54, -0.04);
    } },
    { type: 'art', step: 2, sfx: [[2, 'dglitch', 0.18]], draw(t, a, c, L) {
      dHead('CAUGHT OUTSIDE'); ground(); dMan(300, 1218, 470, D_G); dMan(740 + Math.sin(t * 30) * 5, 1218, 440, D_W, { arms: 'up', run: t * 8 });
      dBig('OHIO.', 580, t, ch(L, 2) - 0.05, 260);
    } },
    { type: 'art', step: 3, sfx: [[2, 'dthud', 0.15]], draw(t, a, c, L) {
      dHead('MY NEW LIFE'); ground();
      if (t < ch(L, 2)) { win(CX, 680); dMan(CX, 860, 270, D_G); line(CX - 260, 910, CX + 260, 910, D_W, 30); hatMan(-60 + 320 * (t - a), 1210, 270, { run: t * 16 }); }
      else { hat(CX - 30, 650, 2.1); dMan(CX, 1215, 380, D_W, { arms: 'up', run: t * 3 }); }
      dStamp(t < ch(L, 2) ? 'DUCK' : 'FULL COMMITMENT', CX, 1320, t, a + 0.1, 70, -0.04);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dmsg', 0.2], [3, 'dknock', 0.15]], draw(t, a, c, L) {
      dHead('LAST WEEK'); ground(); const buzz = t >= ch(L, 1) ? Math.sin(t * 45) * 0.06 : 0;
      const fly = t >= ch(L, 3) ? seg(t, ch(L, 3), ch(L, 3) + 0.8) : 0;
      ctx.save(); ctx.translate(560 + fly * 300, 720 - Math.sin(fly * Math.PI) * 260); ctx.rotate(buzz + fly * 4); fillRR(-140, -240, 280, 480, 44, D_W); fillRR(-122, -210, 244, 420, 24, '#000'); text('HIM', 0, 0, 100, 900, '#fff', 'center', 0.06); ctx.restore();
      hatMan(240, 1215, 400, { arms: 'up', run: t * 8 });
    } },
    { type: 'art', step: 3, sfx: [[1, 'dmsg', 0.18], [3, 'dding', 0.15]], draw(t, a, c, L) {
      dHead('NOT WHAT I EXPECTED');
      bubble(460, ["Hope Ohio's", 'treating you good.'], dIn(t, ch(L, 0)));
      bubble(760, ["Friday's open", 'if you visit.'], dIn(t, ch(L, 2)));
      dStamp('NO GUILT TRIP', CX, 1260, t, ch(L, 3), 70, -0.04, true);
    } },
    { type: 'art', step: 4, sfx: [[2, 'dcheck', 0.15]], draw(t, a, c, L) {
      dHead('THE LONG TRIP HOME'); ground(); house(220, 1218, 260, 420, 'ME'); house(860, 1218, 260, 420, 'HIM');
      const p = seg(t, a + 0.2, ch(L, 2)); hatMan(300 + 480 * p, 1218, 260, { run: p < 1 ? t * 14 : 0 });
      dNum(String(Math.round(11 * p)), 520, 240, '#fff'); text('STEPS', CX, 690, 56, 900, '#aaa', 'center', 0.12);
      dStamp('BACK FROM OHIO', CX, 1320, t, ch(L, 3) - 0.05, 68, -0.04);
    } },
    { type: 'art', step: 4, sfx: [[1, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('WHO HE WAS'); ground();
      fillRR(520, 760, 90, 260, 30, D_G); fillRR(520, 900, 320, 80, 34, D_G); line(660, 980, 660, 1180, D_D, 44); fillRR(540, 1175, 240, 40, 16, D_D); line(800, 900, 900, 820, D_D, 26);
      dMan(270, 1218, 470, D_W); dStamp('MY BARBER', CX, 520, t, ch(L, 0) + 0.2, 96, -0.05, true); dStamp('ONE MESSAGE', CX, 1320, t, ch(L, 2) - 0.1, 70, -0.04);
    } },
    { type: 'art', msg: ['Been a while.', 'Friday at 5?'], sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'ohio', who: 'Marcus', scenes: S };
})();
