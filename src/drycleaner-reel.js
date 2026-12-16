// MsgHealth · drycleaner · original fiction (the woman, the cleaner and the comment are made up; labelled on screen). Reply-to-a-comment format.
(() => {
  const ground = (y = 1240) => line(120, y, 960, y, D_W, 6);
  const tag = () => text('MADE-UP COMMENT, MADE-UP STORY', CX, 230, 28, 800, D_G, 'center', 0.12);
  const reply = () => { tag(); fillRR(90, 270, 900, 180, 30, D_W); text('Replying to a comment', 130, 318, 30, 700, '#555', 'left', 0); text('"my customers would tell me"', 130, 388, fit('"my customers would tell me"', 52, 820), 900, '#000', 'left', 0); };
  const shirt = (x, y, s = 1, gap = true) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-90, -200], [-230, -130], [-190, -30], [-120, -60], [-120, 220], [120, 220], [120, -60], [190, -30], [230, -130], [90, -200], [0, -130]], D_W); for (let i = 0; i < 4; i++) { if (gap && i === 2) { strokeRR(-20, -90 + i * 75 - 20, 40, 40, 20, '#000', 5); continue; } ellipse(0, -90 + i * 75, 16, 16, '#000'); } ctx.restore(); };
  const bubble = (rows, y, mine) => { const x = mine ? 300 : 140; fillRR(x, y, 640, 60 + rows.length * 70, 36, mine ? D_D : D_W); rows.forEach((r, i) => text(r, x + 320, y + 68 + i * 70, fit(r, 52, 580), 800, mine ? D_W : '#000', 'center', 0)); };
  const S = [
    { type: 'art', sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) { reply(); ground(); const x = 250 + 560 * seg(t, a, VO_AT[L + 1]); fillRR(x - 150, 1060, 300, 110, 34, D_W); fillRR(x - 80, 990, 160, 90, 30, D_W); ellipse(x - 85, 1180, 46, 46, D_G); ellipse(x + 85, 1180, 46, 46, D_G); fillRR(780 - x * 0.6, 760, 260, 180, 14, D_D); text('CLEANERS', 910 - x * 0.6, 855, 40, 900, D_W, 'center', 0.05); dStamp('40 MINUTES', CX, 620, t, -0.3, 110, -0.04, false); } },
    { type: 'art', draw(t, a, c, L) { reply(); ground(); dMan(540, 1240, 480, D_W, { arms: 'up' }); dStamp('HE\'S GREAT!', CX, 620, t, ch(L, 0), 90, -0.04, false); } },
    { type: 'art', sfx: [[2, 'dding', 0.18]], draw(t, a, c, L) { reply(); shirt(CX, 920, 1.5); dStamp('FRIDAY', CX, 560, t, ch(L, 0), 70, -0.04, false); dStamp('ONE BUTTON', CX, 1310, t, ch(L, 2) - 0.05, 70, 0.04, true); } },
    { type: 'art', sfx: [[3, 'dmsg', 0.2]], draw(t, a, c, L) { reply(); ground(); if (t > ch(L, 1) - 0.1) bubble(['Everything good?'], 620, false); if (t > ch(L, 3) - 0.1) bubble(['Perfect, thank', 'you so much!'], 850, true); } },
    { type: 'art', sfx: [[1, 'dthud', 0.22]], draw(t, a, c, L) { reply(); ground(); const k = seg(t, a + 0.1, VO_AT[L + 1]); withFade(1 - k * 0.8, () => dMan(420 + 380 * k, 1240, 440, D_W, { run: t * 6 })); dStamp('NEVER BACK', CX, 640, t, ch(L, 1) - 0.05, 100, -0.04, false); } },
    { type: 'art', draw(t, a, c, L) { reply(); ground(); fillRR(330, 820, 420, 420, 20, D_D); strokeRR(330, 820, 420, 420, 20, D_W, 8); text('WORSE', 540, 940, 80, 900, D_W, 'center', 0.05); text('CLEANERS', 540, 1040, 56, 800, D_W, 'center', 0.05); line(420, 1100, 660, 1180, D_G, 14); dStamp('BETTER?', CX, 560, t, ch(L, 1) - 0.05, 80, -0.04, false); dStamp('WORSE. FARTHER.', CX, 700, t, ch(L, 3) - 0.05, 66, 0.04, true); } },
    { type: 'art', draw(t, a, c, L) { reply(); ground(); dMan(540, 1240, 500); dStamp('STILL SURE', CX, 620, t, ch(L, 2) - 0.05, 90, -0.04, false); } },
    { type: 'art', sfx: [[1, 'dmsg', 0.2]], draw(t, a, c, L) { reply(); bubble(['Been a few weeks.', 'All good last time?'], 600, false); if (t > ch(L, 3) - 0.1) bubble(['Honestly?', 'A button.'], 890, true); shirt(230, 1180, 0.5); } },
    { type: 'art', draw(t, a, c, L) { reply(); ground(); bubble(['"Perfect, thank', 'you so much!"'], 660, true); dMan(CX, 1240, 300); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Ava', 92], ['Theo', 86], ['Dana', 42], ['Joy', 27]], msg: ['Hey Dana, been a while.', 'All good last time?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'drycleaner', who: 'Dana', scenes: S };
})();
