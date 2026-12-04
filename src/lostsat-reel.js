// MsgHealth · NASA's IMAGE satellite: last contact Dec 2005, picked up Jan 2018 by amateur Scott Tilley (Canada) while searching for a spy satellite. POV. Plain drawings only.
(() => {
  const card = (s, small, x, y, k, w = 780) => { if (k <= 0) return; xf(x, y, clamp(k), 0, () => { fillRR(x - w / 2, y - 110, w, 220, 26, '#fff'); text(s, x, y - 18, fit(s, 100, w - 80, 900), 900, '#000', 'center', -0.01); text(small, x, y + 64, fit(small, 40, w - 80, 800), 800, '#000', 'center', 0.08); }); };
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, at === a + 0.15 && a < 0.5 ? -0.4 : at, 72, -0.04); };
  const stars = (t) => dDust(t, 50, 380, 980, 840, 70, 0.8, -6);
  const sat = (x, y, s, rot, dead = false) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); const b = dead ? D_G : D_W, p = dead ? D_D : D_L; [-1, 1].forEach((d) => { line(d * 80, 0, d * 130, 0, D_G, 14); fillRR(d < 0 ? -330 : 130, -70, 200, 140, 8, p); for (let i = 1; i < 4; i++) line((d < 0 ? -330 : 130) + i * 50, -70, (d < 0 ? -330 : 130) + i * 50, 70, '#000', 5); }); fillRR(-80, -90, 160, 180, 20, b); circle(-30, -22, 17, '#000'); circle(30, -22, 17, '#000'); line(-28, 38, 28, 38, '#000', 10); line(0, -90, 0, -150, D_G, 10); circle(0, -158, 16, dead ? D_D : D_W); ctx.restore(); };
  const waves = (x, y, t, from = -Math.PI / 2, a = 1) => { for (let i = 0; i < 4; i++) { const p = (t * 0.8 + i / 4) % 1; ctx.save(); ctx.globalAlpha *= (1 - p) * a; ctx.beginPath(); ctx.arc(x, y, 40 + p * 230, from - 0.8, from + 0.8); ctx.strokeStyle = D_W; ctx.lineWidth = 12; ctx.stroke(); ctx.restore(); } };
  const dish = (x, y, s, rot) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(0, 0, 0, -130, D_G, 24); fillRR(-80, -6, 160, 22, 8, D_D); ctx.translate(0, -150); ctx.rotate(rot); ctx.beginPath(); ctx.arc(0, -70, 140, 0.15 * Math.PI, 0.85 * Math.PI); ctx.closePath(); ctx.fillStyle = D_W; ctx.fill(); line(0, 20, 0, -90, D_L, 10); circle(0, -96, 16, D_L); ctx.restore(); };
  const earth = (y, r) => { circle(CX, y + r, r, D_D); ring(CX, y + r, r + 6, D_L, 5); };
  const S = [
    { type: 'art', sfx: [[2, 'dglitch', 0.18]], draw(t, a, c, L) {
      dHead('YOU, IN ORBIT'); stars(t);
      sat(CX, 760, 1.35, Math.sin(t * 1.7) * 0.25 + t * 0.15);
      card('R.I.P.', 'SAYS NASA', CX, 1100, pop(t, ch(L, 2) - 0.1, 0.35), 460);
      stamp(t, a, [['YOU ARE A SATELLITE'], ['NASA SAYS: DEAD', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('DECEMBER 2005'); stars(t); earth(1060, 700);
      const off = t > ch(L, 2) - 0.1;
      sat(CX, 620, 0.9, 0.1, off); if (!off) waves(CX, 720, t, Math.PI / 2);
      stamp(t, a, [['YOUR SIGNAL'], ['STOPS', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[3, 'dknock', 0.18]], draw(t, a, c, L) {
      dHead('MISSION CONTROL'); stars(t);
      dish(CX, 1170, 1.7, Math.sin(t * 2.2) * 0.4); if (t < ch(L, 1)) waves(CX, 760, t);
      card(t > ch(L, 3) - 0.1 ? 'MISSION OVER' : 'NO REPLY', 'IMAGE SATELLITE', CX, 520, pop(t, ch(L, 1) - 0.1, 0.3), 780);
      stamp(t, a, [['CALLING YOU'], ['GIVEN UP', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('MEANWHILE'); stars(t); earth(1120, 700);
      const on = t > ch(L, 1) - 0.1;
      sat(CX, 700, 1.2, Math.sin(t) * 0.1, !on); if (on) { waves(CX, 830, t, Math.PI / 2); waves(CX, 520, t, -Math.PI / 2); }
      stamp(t, a, [['ASLEEP...'], ['YOU WAKE UP', ch(L, 1)], ['STILL TALKING', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[3, 'dtype', 0.16]], draw(t, a, c, L) {
      dHead('A BACKYARD IN CANADA'); stars(t); line(60, 1180, 1020, 1180, D_D, 8);
      dMan(300, 1175, 440, D_W); dish(740, 1175, 1.5, -0.5 + Math.sin(t * 1.3) * 0.35);
      card('SPY SATELLITE', 'WANTED', CX, 530, pop(t, ch(L, 3) - 0.1, 0.35), 760);
      stamp(t, a, [['AN AMATEUR'], ['SPY HUNTING', ch(L, 3)]]);
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) {
      dHead('ON HIS SCREEN'); stars(t);
      fillRR(130, 460, 820, 640, 28, D_W); fillRR(160, 490, 760, 580, 16, '#000'); fillRR(490, 1100, 100, 80, 6, D_G); fillRR(360, 1170, 360, 24, 12, D_L);
      const hit = t > ch(L, 2) - 0.1;
      for (let i = 0; i < 70; i++) { const x = 190 + i * 10, spike = hit && Math.abs(i - 35) < 3 ? 300 - Math.abs(i - 35) * 80 : 0; line(x, 1020, x, 1020 - 20 - hash(i + Math.floor(t * 12)) * 60 - spike, D_L, 6); }
      if (hit) text('IMAGE', CX, 570, 90, 900, D_W, 'center', 0.08);
      stamp(t, a, [['NOT THE SPY'], ['IT’S YOU', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('JANUARY 2018'); stars(t); earth(1130, 700);
      sat(CX, 960, 0.85, Math.sin(t) * 0.12); waves(CX, 860, t);
      card('12 YEARS', 'OF SILENCE', CX, 520, pop(t, ch(L, 1) - 0.1, 0.35), 720);
      stamp(t, a, [['FOUND'], ['STILL CALLING', ch(L, 3)]]);
    } },
    { type: 'art', noWhoosh: true, draw(t, a, c, L) {
      dHead('YOUR CLIENT LIST');
      [['Tasha', 0], ['Marcus', 1], ['Devin', 0], ['Rosa', 0]].forEach(([n, dead], i) => { const y = 420 + i * 190; fillRR(130, y, 820, 150, 26, dead ? D_W : 'rgba(255,255,255,0.12)'); dotPerson(215, y + 72, 84, dead ? '#000' : '#fff'); text(n, 310, y + 78, 54, 800, dead ? '#000' : '#fff', 'left', 0); if (dead) text('GONE?', 900, y + 78, 54, 900, '#000', 'right', 0.04); });
      stamp(t, a, [['WRITTEN OFF'], ['REALLY DEAD?', ch(L, 3)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'lostsat', who: 'Marcus', scenes: S };
})();
