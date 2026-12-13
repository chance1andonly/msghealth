// MsgHealth · soupsplit · original fiction (Walt, Rosa and the soup are made up; labelled on screen). Split-screen format.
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
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) { performanceT = t; tag(); const q = ease.out(seg(t, a, a + 1.6)), dx = 40 * q + Math.sin(t * 8) * 4; ctx.save(); ctx.beginPath(); ctx.rect(0, 0, CX - 4, 1400); ctx.clip(); bowl(CX - dx, 760, 2.2, false); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(CX + 4, 0, CX, 1400); ctx.clip(); bowl(CX + dx, 760, 2.2, false); ctx.restore(); line(CX, 330, CX, 1180, D_W, 8); dMan(240, 1320, 240); dMan(840, 1320, 240); dStamp('DUMPED', 270, 440, t, 0.05, 70, -0.08, false); dStamp('DUMPED', 810, 440, t, ch(L, 1), 70, 0.08, false); } },
    { type: 'art', sfx: [[1, 'dding', 0.14]], draw(t, a, c, L) { performanceT = t; split(t, 2); bowl(CX, 650, 1.1); dStamp('THURSDAYS', CX, 480, t, ch(L, 0) + 0.1, 72, -0.04, false); } },
    { type: 'art', sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) { performanceT = t; split(t, 2); bowl(CX, 650, 1.1, t > ch(L, 1)); dStamp('SOLD OUT', CX, 480, t, ch(L, 1), 82, -0.06, false); } },
    { type: 'art', draw(t, a, c, L) { split(t, 0); say(0, ['She didn\'t', 'save me', 'a bowl.']);  } },
    { type: 'art', draw(t, a, c, L) { split(t, 1); say(1, ['Not one', 'word from', 'him.']);  } },
    { type: 'art', draw(t, a, c, L) { split(t, 0); say(0, ['Not going', 'where I\'m', 'not wanted.']);  } },
    { type: 'art', draw(t, a, c, L) { split(t, 1); say(1, ['Not chasing', 'a man over', 'noodles.']);  } },
    { type: 'art', sfx: [[4, 'dding', 0.18]], draw(t, a, c, L) { performanceT = t; tag(); dBig('9 WEEKS', 430, t, ch(L, 0), 170); line(CX, 580, CX, 1330, D_W, 6); fillRR(210, 940, 130, 190, 18, D_L); fillRR(210, 990, 130, 80, 4, D_K); text('SOUP', 275, 1032, 34, 900, D_W, 'center', 0.05); dMan(275, 1320, 150); if (t > ch(L, 3) - 0.1) { bowl(805, 1000, 0.9); dStamp('STILL SAVED', 805, 760, t, ch(L, 4), 48, -0.05, false); } dMan(805, 1320, 150); } },
    { type: 'art', sfx: [[2, 'dthud', 0.18]], draw(t, a, c, L) { tag(); card(440, 520); msg(['Somebody thinks', 'you dumped', 'them.'], 580, 78); dMan(CX, 1320, 210); if (t > ch(L, 2)) dStamp('NO TEXT SENT', CX, 1040, t, ch(L, 2), 56, -0.05, false); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Ava', 93], ['Nina', 85], ['Theo', 43], ['Joy', 28]], msg: ['Hey Theo, your chair', 'misses you. This week?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'soupsplit', who: 'Theo', scenes: S };
})();
