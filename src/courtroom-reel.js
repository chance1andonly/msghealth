// MsgHealth · courtroom · made-up story: courtroom format; a barber is tried for never texting first. Fiction, stamped MADE UP.
(() => {
  const ground = (y = 1200) => line(120, y, 960, y, D_W, 6);
  const made = () => text('MADE UP', CX, 250, 30, 800, D_G, 'center', 0.2);
  const card = (y, who, lines, k, inv = false, size = 52) => withFade(k, () => { fillRR(130, y, 820, 130 + lines.length * 74, 20, inv ? '#000' : D_W); strokeRR(130, y, 820, 130 + lines.length * 74, 20, D_W, 5); text(who, 170, y + 55, 30, 800, inv ? D_G : '#555', 'left', 0.1); lines.forEach((l, i) => text(l, 170, y + 125 + i * 74, size, 800, inv ? D_W : '#000', 'left', 0)); });
  const chair = (x, y, col = D_W) => { fillRR(x - 70, y - 120, 140, 18, 6, col); fillRR(x - 70, y - 120, 18, 120, 6, col); fillRR(x - 70, y - 20, 140, 18, 6, col); fillRR(x + 52, y - 20, 18, 80, 6, col); fillRR(x - 70, y - 20, 18, 80, 6, col); };
  const S = [
    { type: 'art', sfx: [[0, 'dknock', 0.2]], draw(t, a, c, L) { made(); dHead('STATE V. THE QUIET SHOP'); ground(); dMan(300, 1200, 440, D_W); fillRR(560, 780, 400, 420, 12, D_D); strokeRR(560, 780, 400, 420, 12, D_W, 6); dStamp('NEVER TEXTED FIRST', CX, 520, t, ch(L, 1) - 0.05, 54, -0.04, true); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('EXHIBIT A'); ground(); chair(CX, 1200, D_W); dStamp('EMPTY SINCE MARCH', CX, 520, t, ch(L, 3) - 0.05, 56, -0.04, true); dStamp('ONE CHAIR', CX, 700, t, ch(L, 2) - 0.05, 66, 0.03, false); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE WITNESS'); ground(); dMan(CX, 1200, 480, D_L); dStamp('STOPPED COMING', CX, 520, t, ch(L, 3) - 0.05, 62, -0.04, true); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE TESTIMONY'); dBig('90 DAYS', 520, t, ch(L, 1) - 0.1, 200); card(720, 'THE WITNESS', ['No text came.'], dIn(t, ch(L, 3) - 0.05), false, 64); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE DEFENSE'); card(400, 'THE BARBER', ['He was busy.'], dIn(t, ch(L, 1) - 0.05), false, 60); card(700, 'THE JUDGE', ['He was gone.'], dIn(t, ch(L, 3) - 0.05), true, 64); } },
    { type: 'art', sfx: [[1, 'dknock', 0.22]], draw(t, a, c, L) { made(); dHead('THE VERDICT'); dBig('GUILTY', 640, t, ch(L, 1) - 0.1, 250); dStamp('OF ASSUMING', CX, 940, t, ch(L, 2) - 0.05, 66, -0.04, true); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE SENTENCE'); const rows = ['ONE TEXT', 'EVERY QUIET CLIENT', 'TODAY']; rows.forEach((r, i) => { const k = dIn(t, ch(L, i + 0 === 0 ? 1 : i === 1 ? 2 : 3) - 0.05); withFade(k, () => { fillRR(130, 440 + i * 190, 820, 150, 18, i === 2 ? D_W : D_D); text(r, CX, 540 + i * 190, 56, 900, i === 2 ? '#000' : D_W, 'center', 0); }); }); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dana', 92], ['Marcus', 88], ['Jules', 41], ['Kim', 30]], msg: ['Hey Jules, it has been a','while. Your chair is open.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'courtroom', who: 'Jules', scenes: S };
})();
