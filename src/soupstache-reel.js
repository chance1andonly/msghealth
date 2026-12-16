// MsgHealth · soupstache · original fiction, Part 2 of soupsplit (labelled on screen). Split-screen.
(() => {
  const INK = '#000';
  const card = (y, h) => fillRR(110, y, 860, h, 30, '#fff');
  const msg = (rows, y, size = 54, col = INK) => rows.forEach((r, i) => text(r, CX, y + i * size * 1.35, size, 800, col, 'center', 0));
  const floor = () => line(120, 1262, 960, 1262, D_W, 6);
  const bowl = (x, y, s = 1, crack = false) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 130, 0, Math.PI); ctx.closePath(); ctx.fillStyle = D_W; ctx.fill(); fillRR(-145, -18, 290, 30, 14, D_L); fillRR(-55, 122, 110, 28, 8, D_L);
    for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let j = 0; j <= 10; j++) { const px = -60 + i * 60 + Math.sin(j * 0.9 + performanceT * 4 + i) * 14, py = -40 - j * 13; if (j) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.strokeStyle = D_G; ctx.lineWidth = 9; ctx.stroke(); }
    if (crack) { line(0, -20, -22, 40, INK, 12); line(-22, 40, 18, 74, INK, 12); line(18, 74, -4, 132, INK, 12); } ctx.restore(); };
  let performanceT = 0;
  const tag = () => text('A MADE-UP STORY', CX, 250, 28, 800, D_G, 'center', 0.16);
  const split = (t, who) => { tag(); [[0, 'WALT'], [1, 'ROSA']].forEach(([i, n]) => { const x = 40 + i * 510, on = who === i || who === 2; fillRR(x, 300, 490, 1060, 26, on ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.03)'); strokeRR(x, 300, 490, 1060, 26, on ? D_W : 'rgba(255,255,255,0.2)', on ? 6 : 2);
      text(n, x + 245, 370, 52, 900, on ? D_W : D_G, 'center', 0.14); const bob = who === i ? Math.abs(Math.sin(t * 7)) * 10 : 0; dMan(x + 245, 1320 - bob, 420, on ? D_W : D_D); if (i) { fillRR(x + 190, 1320 - bob - 500, 110, 60, 20, on ? D_W : D_D); } }); };
  const say = (i, rows) => { const x = 60 + i * 510; fillRR(x, 450, 450, 330, 30, D_W); poly([[x + 190, 778], [x + 260, 778], [x + 225, 830]], D_W); rows.forEach((r, k) => text(r, x + 225, 540 + k * 76, fit(r, 52, 400), 800, INK, 'center', 0)); };
  const tash = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = D_W; ctx.strokeStyle = INK; ctx.lineWidth = 8 / s; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-30, -40, -80, -20, -130, 6); ctx.bezierCurveTo(-90, 50, -40, 40, 0, 14); ctx.bezierCurveTo(40, 40, 90, 50, 130, 6); ctx.bezierCurveTo(80, -20, 30, -40, 0, 0); ctx.closePath(); ctx.stroke(); ctx.fill(); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) { performanceT = t; tag(); dMan(CX, 1330, 820); tash(CX + Math.sin(t * 9) * 8, 660 + Math.sin(t * 5) * 6, 1.3); dStamp('PART 2', CX, 350, t, -0.3, 60, -0.03, false); } },
    { type: 'art', sfx: [[1, 'dding', 0.14]], draw(t, a, c, L) { performanceT = t; tag(); dBig('9 WEEKS', 450, t, ch(L, 0) - 0.1, 160); dMan(CX, 1320, 440); if (t > ch(L, 2)) { tash(CX, 940, 0.55); dStamp('HELLO, I AM GARY', CX, 700, t, ch(L, 2), 62, -0.04, true); } } },
    { type: 'art', draw(t, a, c, L) { performanceT = t; split(t, 0); tash(285, 960, 0.5); say(0, ['She didn\'t', 'even', 'miss me.']); } },
    { type: 'art', draw(t, a, c, L) { performanceT = t; split(t, 1); tash(285, 960, 0.5); say(1, ['Say his', 'name and', 'he\'ll bolt.']); } },
    { type: 'art', sfx: [[1, 'dding', 0.14]], draw(t, a, c, L) { performanceT = t; split(t, 2); tash(285, 960, 0.5); bowl(CX, 650, 1.1); dStamp('ONE MONTH', CX, 470, t, ch(L, 0) + 0.1, 80, -0.04, false); } },
    { type: 'art', sfx: [[1, 'dthud', 0.22]], draw(t, a, c, L) { performanceT = t; tag(); bowl(CX, 900, 2.4); const q = ease.out(seg(t, a, a + 0.9)); tash(CX + Math.sin(t * 6) * 10 * q, 360 + 510 * q, 1.9); dStamp('SPLOOSH', CX, 460, t, ch(L, 1), 90, 0.06, false); } },
    { type: 'art', draw(t, a, c, L) { performanceT = t; split(t, 1); say(1, ['I saved', 'your bowl,', 'Walt.']); bowl(935, 1140, 0.32); } },
    { type: 'art', draw(t, a, c, L) { performanceT = t; split(t, 0); say(0, ['Why did', 'you never', 'call me?']); } },
    { type: 'art', sfx: [[3, 'dding', 0.18]], draw(t, a, c, L) { tag(); card(480, 420); msg(['Saved you a bowl.', 'See you Thursday?'], 650, 70); tash(CX, 1150, 1.2); if (t > ch(L, 3) - 0.05) { line(CX - 190, 1080, CX + 190, 1240, D_W, 22); line(CX + 190, 1080, CX - 190, 1240, D_W, 22); } } },
    { type: 'art', draw(t, a, c, L) { tag(); card(440, 520); msg(['Somebody', 'is too awkward', 'to come back.'], 580, 78); dMan(CX, 1320, 210); tash(CX, 1140, 0.4); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Ava', 93], ['Nina', 85], ['Theo', 43], ['Joy', 28]], msg: ['Hey Theo, been a while.', 'Want your usual?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'soupstache', who: 'Theo', scenes: S };
})();
