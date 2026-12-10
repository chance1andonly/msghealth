// MsgHealth · surgeboard (SURGE soda fan billboard 2013 and return 2014: GeekWire, ABC7, MSUM) · black/white story reel. Plain original drawings only: no logos or brand art.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);

  const can = (x, y, s = 1, rot = 0, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-90, -160, 180, 320, 30, col); fillRR(-78, -178, 156, 28, 10, D_G); fillRR(-78, 150, 156, 28, 10, D_G); poly([[18, -105], [-52, 20], [-4, 20], [-28, 110], [55, -22], [6, -22], [40, -105]], '#000'); ctx.restore(); };
  const board = (y, lines, s = 1) => { ctx.save(); ctx.translate(CX, y); ctx.scale(s, s); line(-280, 200, -280, 520, D_D, 40); line(280, 200, 280, 520, D_D, 40); fillRR(-480, -240, 960, 480, 18, D_G); fillRR(-456, -216, 912, 432, 10, D_W); lines.forEach((l, i) => text(l, 0, -120 + i * 118, fit(l, 80, 860), 900, '#000', 'center', 0)); ctx.restore(); };
  const S = [
    { type: 'art', step: 1, sfx: [[1, 'dding', 0.15]], draw(t, a, c, L) {
      dHead('A TRUE STORY'); board(700, ['PLEASE', 'BRING IT', 'BACK']); dMan(170, 1330, 280, D_W, { arms: 'up', run: t * 5 }); dMan(910, 1330, 280, D_L, { arms: 'up', run: t * 5 + 2 });
      can(CX, 1190 + Math.sin(t * 4) * 18, 0.7, Math.sin(t * 3) * 0.15);
    } },
    { type: 'art', step: 1, sfx: [[4, 'dthud', 0.15]], draw(t, a, c, L) {
      dHead('SURGE'); const gone = dIn(t, ch(L, 4), 0.7); ground();
      withFade(1 - gone * 0.92, () => can(CX, 850 - 60 * gone, 2.2, Math.sin(t * 2) * 0.06));
      dStamp('1996', 270, 480, t, ch(L, 2), 70, -0.08); dStamp('GONE', CX, 1310, t, ch(L, 4), 96, 0.03, true);
    } },
    { type: 'art', step: 2, sfx: [[2, 'dding', 0.15]], draw(t, a, c, L) {
      dHead('THE HOLDOUTS'); ground();
      const n = Math.floor(2 + seg(t, ch(L, 2), ch(L, 4) + 0.6) * 13);
      for (let i = 0; i < n; i++) dotPerson(160 + (i % 5) * 190, 520 + Math.floor(i / 5) * 230, 120, i % 2 ? D_L : D_W);
      dStamp('BRING IT BACK', CX, 1310, t, ch(L, 3), 76, -0.04);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dding', 0.15], [2, 'dding', 0.15]], draw(t, a, c, L) {
      dHead('THE JAR'); fillRR(300, 520, 480, 700, 90, 'rgba(255,255,255,0.08)'); strokeRR(300, 520, 480, 700, 90, D_L, 10); fillRR(340, 470, 400, 60, 20, D_G);
      const f = seg(t, a, ch(L, 3) + 0.4); fillRR(325, 1200 - 600 * f, 430, 600 * f + 2, 40, D_D);
      for (let i = 0; i < 6; i++) { const p = ((t - a) * 0.45 + i / 6) % 1; fillRR(470 + Math.sin(i * 2.3) * 120, 360 + p * 700, 130, 62, 8, D_W); text('$', 535 + Math.sin(i * 2.3) * 120, 392 + p * 700, 44, 900, '#000', 'center', 0); }
      dStamp('ALMOST $4,000', CX, 1310, t, ch(L, 2), 76, -0.04, true);
    } },
    { type: 'art', step: 3, sfx: [[0, 'dwhoosh', 0.16]], draw(t, a, c, L) {
      dHead('ATLANTA'); const k = dIn(t, a, 0.7);
      fillRR(760, 430, 220, 820, 10, D_D); for (let i = 0; i < 24; i++) fillRR(790 + (i % 3) * 60, 470 + Math.floor(i / 3) * 90, 36, 50, 4, D_G);
      board(720 + (1 - k) * 90, ['(YOUR AD', 'HERE)'], 0.62); ground(1225);
      dStamp('NEXT DOOR TO COKE', CX, 1315, t, ch(L, 2), 62, -0.03);
    } },
    { type: 'art', step: 3, sfx: [[3, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('THE BILLBOARD'); const e = [ch(L, 1) - 0.1, ch(L, 2) - 0.1, ch(L, 3) - 0.1];
      line(260, 920, 260, 1330, D_D, 40); line(820, 920, 820, 1330, D_D, 40); fillRR(60, 430, 960, 520, 18, D_G); fillRR(84, 454, 912, 472, 10, D_W);
      [["Dear Coke,", 560], ["we couldn't buy SURGE,", 665], ['so we bought this', 765], ['billboard instead.', 855]].forEach(([s, y], i) => { const k = dIn(t, e[Math.max(0, i - 1)] + (i ? 0 : -0.6), 0.25); if (k > 0) withFade(k, () => text(s, CX, y, fit(s, 74, 780), 900, '#000', 'center', 0)); });
    } },
    { type: 'art', step: 3, sfx: [[2, 'dwhoosh', 0.18]], draw(t, a, c, L) {
      dHead('SURELY NOT'); board(660, ['we bought this', 'billboard'], 0.7); line(0, 1180, W, 1180, D_G, 10); for (let i = 0; i < 8; i++) fillRR(((i * 170 - (t - a) * 200) % 1360 + 1360) % 1360 - 140, 1262, 90, 14, 6, D_D);
      const x = -260 + (t - a) * 330; fillRR(x, 1070, 300, 80, 34, D_W); fillRR(x + 60, 1010, 170, 80, 30, D_L); circle(x + 65, 1152, 38, D_G); circle(x + 240, 1152, 38, D_G);
      dStamp('KEEP DRIVING?', CX, 1330, t, ch(L, 2), 66, 0.03, true);
    } },
    { type: 'art', step: 4, sfx: [[1, 'dding', 0.2], [3, 'dcheck', 0.15]], draw(t, a, c, L) {
      dHead('SEPTEMBER 2014'); const k = dIn(t, ch(L, 1) - 0.15, 0.4); ground();
      if (k > 0) withFade(k, () => [220, 430, 640, 850].forEach((x, i) => can(x, 850 + (1 - k) * 100 + Math.sin(t * 3 + i) * 10, 0.95)));
      dStamp("IT'S BACK", CX, 480, t, ch(L, 1), 100, -0.05); dStamp('SOLD OUT', CX, 1305, t, ch(L, 2), 110, -0.08, true);
    } },
    { type: 'art', step: 4, sfx: [[3, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('YOUR CHAIR'); ground(); fillRR(330, 640, 100, 340, 34, D_G); fillRR(330, 940, 440, 90, 34, D_G); line(540, 1030, 540, 1190, D_D, 52); fillRR(390, 1175, 300, 46, 18, D_D);
      const g = dIn(t, ch(L, 3), 1.4); withFade(1 - g, () => dMan(600 + 380 * g, 1180, 430, D_L, { run: g * 14 }));
      dStamp('NO BILLBOARD', CX, 480, t, ch(L, 2), 76, -0.04); dStamp('NO SIGN AT ALL', CX, 1315, t, ch(L, 4), 70, 0.03, true);
    } },
    { type: 'art', rows: [['Ava', 91], ['Jordan', 84], ['Marcus', 31], ['Priya', 46]], sfx: [[1, 'dmsg', 0.2]], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'surgeboard', who: 'Marcus', scenes: S };
})();
