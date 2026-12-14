// MsgHealth · tinymuseum · original fiction: a museum audio tour of small things someone remembered about a regular (labelled made-up; no real museum or person).
(() => {
  const INK = '#000';
  const tag = () => text('MADE UP · A MUSEUM AUDIO TOUR', CX, 250, 28, 800, D_G, 'center', 0.14);
  const floor = () => line(120, 1262, 960, 1262, D_W, 6);
  const caseBox = (label, y0 = 440) => { fillRR(220, 1090, 640, 172, 8, D_D); strokeRR(220, y0, 640, 650, 16, D_W, 8); line(250, y0 + 40, 250, y0 + 220, 'rgba(255,255,255,0.5)', 10); fillRR(330, 1135, 420, 84, 8, D_W); text(label, CX, 1179, fit(label, 38, 380), 900, INK, 'center', 0.06); };
  const cup = (t, x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ring(96, -110, 52, D_W, 22); fillRR(-100, -200, 190, 200, 30, D_W); fillRR(-140, 6, 280, 26, 13, D_L); for (let i = 0; i < 3; i++) line(-50 + i * 48, -230, -50 + i * 48 + Math.sin(t * 3 + i) * 18, -300, D_G, 10); ctx.restore(); };
  const bubble2 = (x, y, rows) => { fillRR(x - 260, y - 110, 520, 240, 44, D_W); poly([[x - 120, y + 120], [x - 170, y + 200], [x - 40, y + 125]], D_W); rows.forEach((r, i) => text(r, x, y - 30 + i * 72, fit(r, 50, 440), 800, INK, 'center', 0)); };
  const chair = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-90, -300, 180, 230, 40, D_L); fillRR(-120, -80, 240, 56, 18, D_W); line(-90, -30, -110, 120, D_W, 18); line(90, -30, 110, 120, D_W, 18); ctx.restore(); };
  const rope = () => { [140, 940].forEach((x) => { fillRR(x - 10, 1180, 20, 160, 8, D_W); circle(x, 1180, 20, D_W); }); line(150, 1200, CX, 1290, D_G, 10); line(CX, 1290, 930, 1200, D_G, 10); };
  const S = [
    { type: 'art', sfx: [[3, 'dding', 0.2]], draw(t, a, c, L) { tag(); caseBox('DO NOT TOUCH'); cup(t, CX, 1050, 1.35); rope(); dStamp('BULLETPROOF', CX, 340, t, ch(L, 3), 80, -0.06, false); } },
    { type: 'art', draw(t, a, c, L) { tag(); caseBox('THE USUAL'); cup(t, CX - 70, 1060, 1.0); [0, 1].forEach((i) => { const y = 520 + 340 * ease.in(seg(t, ch(L, 1) + i * 0.3, ch(L, 1) + 0.7 + i * 0.3)); if (t > ch(L, 1) + i * 0.3) fillRR(560 + i * 90, y, 64, 64, 8, D_W); }); dStamp('2 SUGARS', CX, 570, t, ch(L, 1), 70, -0.05, false); } },
    { type: 'art', draw(t, a, c, L) { tag(); caseBox('THE QUESTION'); bubble2(CX, 640, ['"How did your', "mom's surgery go?\""]); dMan(CX, 1080, 230); if (t > ch(L, 5)) [440, 640].forEach((x) => circle(x, 900 + ((t * 120) % 120), 14, D_W)); } },
    { type: 'art', sfx: [[2, 'dthud', 0.16]], draw(t, a, c, L) { tag(); caseBox('THE SAVED SEAT'); strokeRR(330, 500, 420, 300, 10, D_G, 8); line(540, 500, 540, 800, D_G, 6); chair(CX, 970, 0.9); dStamp('SAVED', CX, 740, t, ch(L, 2), 80, -0.08, true); dStamp('RUNNING LATE', CX, 390, t, ch(L, 5), 58, 0.03, false); } },
    { type: 'art', sfx: [[1, 'dthud', 0.22]], draw(t, a, c, L) { tag(); caseBox('?'); dStamp('EMPTY', CX, 760, t, ch(L, 1), 120, -0.07, false); } },
    { type: 'art', draw(t, a, c, L) { tag(); caseBox('A REGULAR'); ctx.save(); ctx.globalAlpha = 0.25; dMan(CX, 1060, 480, D_G); ctx.restore(); dStamp('LAST SEEN: MARCH', CX, 620, t, ch(L, 2), 62, -0.05, false); dStamp('NOBODY ASKED', CX, 840, t, ch(L, 4), 76, 0.05, true); } },
    { type: 'art', draw(t, a, c, L) { tag(); floor(); for (let i = 0; i < 6; i++) { const x = 230 + (i % 3) * 310, y = 640 + Math.floor(i / 3) * 420, on = t > ch(L, 1) + i * 0.18; strokeRR(x - 120, y - 260, 240, 340, 12, D_W, 6); if (on) { ctx.save(); ctx.globalAlpha = 0.6; dMan(x, y + 60, 260, D_G); ctx.restore(); } } dStamp('FILLING UP', CX, 800, t, ch(L, 3), 80, -0.06, false); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Ava', 91], ['Nina', 84], ['Sam', 38], ['Joy', 26]], msg: ['Hey Sam, been a while.', 'Coffee and a cut?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
    { type: 'art', sfx: [[3, 'dding', 0.18]], draw(t, a, c, L) { tag(); floor(); cup(t, 380, 1220, 1.3); fillRR(600, 640, 260, 500, 40, D_W); fillRR(620, 690, 220, 390, 8, INK); if (t > ch(L, 0)) { fillRR(636, 760, 188, 110, 28, D_W); text('Hey Sam,', 730, 798, 34, 800, INK, 'center', 0); text('coffee?', 730, 842, 34, 800, INK, 'center', 0); } dStamp('NOT AN EXHIBIT', CX, 440, t, ch(L, 3), 72, -0.05, false); } },
  ];
  window.REEL = { name: 'tinymuseum', who: 'Sam', scenes: S };
})();
