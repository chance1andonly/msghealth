// MsgHealth · unfriend (Jan 2009: Burger King's Whopper Sacrifice, unfriend 10 people for a free Whopper; about 233,000 friendships dropped by about 82,000 people; the app told people they had been dropped and Facebook stepped in) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const burger = (x, y, s = 1, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.ellipse(0, -34, 120, 74, 0, Math.PI, 0); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 6; ctx.stroke();
    for (let i = 0; i < 5; i++) ellipse(-60 + i * 30, -80 - (i % 2) * 8, 5, 3, '#000');
    fillRR(-124, -30, 248, 26, 13, D_G); fillRR(-118, -4, 236, 18, 9, D_W); fillRR(-122, 12, 244, 38, 16, D_D);
    fillRR(-120, 52, 240, 34, 16, col); strokeRR(-120, 52, 240, 34, 16, '#000', 5); ctx.restore(); };
  const grid = (n, cols, x0, y0, dx, dy, fn) => { for (let i = 0; i < n; i++) fn(i, x0 + (i % cols) * dx, y0 + Math.floor(i / cols) * dy); };
  const bell = (x, y, s, slash) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-70, 40); ctx.quadraticCurveTo(-70, -80, 0, -90); ctx.quadraticCurveTo(70, -80, 70, 40); ctx.closePath(); ctx.fillStyle = D_W; ctx.fill(); fillRR(-84, 36, 168, 22, 11, D_W); circle(0, 78, 16, D_W); circle(0, -96, 12, D_W); if (slash) { line(-100, -90, 100, 100, '#000', 28); line(-100, -90, 100, 100, D_W, 12); } ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[2, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('FACEBOOK · 2009');
      const k = ease.out(seg(t, a + 0.1, ch(L, 2) + 0.2));
      grid(40, 10, 150, 640, 86, 92, (i, x, y) => { const gone = hash(i + 3) < k; ctx.save(); ctx.globalAlpha *= gone ? 0.14 : 1; dotPerson(x, y, 70, gone ? D_G : D_W); ctx.restore(); });
      withFade(seg(t, a, a + 0.25), () => { fillRR(110, 340, 860, 215, 24, 'rgba(0,0,0,0.88)'); dNum(Math.round(233000 * k).toLocaleString('en-US'), 500, 170); });
      const b = pop(t, ch(L, 2) - 0.05, 0.4); if (b > 0) xf(CX, 1130, clamp(b), 0, () => burger(CX, 1150, 0.9));
      dStamp('FRIENDS FOR BURGERS', CX, 1325, t, ch(L, 2), 72, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('THE DEAL');
      const x0 = ch(L, 2), x1 = ch(L, 3);
      grid(10, 5, 220, 520, 160, 150, (i, x, y) => { const k = ease.out(seg(t, x0 + i * (x1 - x0) / 10, x0 + i * (x1 - x0) / 10 + 0.18)); ctx.save(); ctx.globalAlpha *= 1 - 0.65 * k; dotPerson(x, y, 100, D_W); ctx.restore(); if (k > 0) { line(x - 44, y - 44, x + 44, y + 44, D_W, 12); line(x + 44, y - 44, x - 44, y + 44, D_W, 12); } });
      withFade(seg(t, x0 - 0.1, x0 + 0.2), () => text('UNFRIEND 10', CX, 790, 84, 900, D_W, 'center', 0.04));
      const b = pop(t, x1, 0.4); if (b > 0) { xf(CX, 1060, clamp(b), 0, () => burger(CX, 1090, 1.05)); }
      dStamp(t > x1 ? '1 FREE WHOPPER' : 'BURGER KING', CX, 1325, t, t > x1 ? x1 : a + 0.15, 84, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('A WEEK LATER');
      const k = ease.out(seg(t, a, ch(L, 3)));
      grid(60, 10, 140, 600, 88, 88, (i, x, y) => { const on = hash(i + 9) < k; dotPerson(x, y, 66, on ? D_W : D_D); });
      withFade(seg(t, a, a + 0.25), () => { fillRR(110, 340, 860, 215, 24, 'rgba(0,0,0,0.88)'); dNum(Math.round(82000 * k).toLocaleString('en-US'), 500, 170); });
      for (let i = 0; i < 6; i++) { const e = pop(t, ch(L, 4) + i * 0.12, 0.3); if (e > 0) xf(180 + i * 144, 1130, clamp(e), 0, () => burger(180 + i * 144, 1160, 0.42)); }
      dStamp(t > ch(L, 4) - 0.05 ? 'PICKED LUNCH' : 'PEOPLE', CX, 1325, t, t > ch(L, 4) - 0.05 ? ch(L, 4) - 0.05 : a + 0.1, 86, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('THE MATH');
      const e = pop(t, a + 0.1, 0.4); xf(CX, 560, clamp(e), 0, () => text('1 FRIEND', CX, 520, 120, 900, D_W, 'center', 0.02));
      const e2 = pop(t, ch(L, 1), 0.4); if (e2 > 0) xf(CX, 680, clamp(e2), 0, () => text('= 1/10 BURGER', CX, 680, 100, 900, D_L, 'center', 0.02));
      burger(CX, 1010, 1.8);
      for (let i = 1; i < 10; i++) line(CX - 216 + i * 43.2, 830, CX - 216 + i * 43.2, 1150, 'rgba(0,0,0,0.75)', 4);
      const h = seg(t, ch(L, 1), ch(L, 1) + 0.4); withFade(h, () => { fillRR(CX - 216, 826, 43.2, 330, 4, 'rgba(255,255,255,0.45)'); strokeRR(CX - 216, 826, 43.2, 330, 4, D_W, 6); dotPerson(CX - 194, 760, 90, D_W); });
      dStamp('ONE TENTH', CX, 1325, t, ch(L, 2) - 0.05, 90, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) {
      dHead('THE CATCH');
      dotPerson(300, 900, 360, D_W);
      const e = pop(t, ch(L, 2) - 0.1, 0.4); if (e > 0) xf(640, 640, clamp(e), 0, () => { fillRR(380, 540, 640, 210, 40, D_W); poly([[470, 748], [450, 810], [540, 748]], D_W); circle(450, 640, 38, '#000'); text('!', 450, 646, 56, 900, D_W, 'center', 0); text('You were dumped', 740, 612, 44, 900, '#000', 'center', 0); text('by a friend.', 740, 674, 44, 700, '#000', 'center', 0); });
      dStamp('THE APP TOLD THEM', CX, 1325, t, ch(L, 1), 70, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dhit', 0.22]], draw(t, a, c, L) {
      dHead('FACEBOOK');
      const e = pop(t, a + 0.1, 0.4), s2 = seg(t, ch(L, 1) - 0.1, ch(L, 3));
      xf(CX, 760, clamp(e), 0, () => bell(CX, 760, 2.2, s2 > 0));
      withFade(seg(t, ch(L, 3), ch(L, 3) + 0.3), () => text('SILENT', CX, 1090, 130, 900, D_W, 'center', 0.1));
      dStamp(t > ch(L, 3) ? 'DROPPING = SILENT' : 'FACEBOOK STEPPED IN', CX, 1325, t, t > ch(L, 3) ? ch(L, 3) : a + 0.15, t > ch(L, 3) ? 76 : 70, -0.04);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('YOUR SHOP');
      line(0, 1220, W, 1220, D_D, 8);
      fillRR(300, 700, 100, 300, 40, D_G); fillRR(340, 910, 400, 120, 40, D_L); fillRR(690, 860, 90, 70, 22, D_G); fillRR(500, 1025, 70, 135, 16, D_G); fillRR(380, 1150, 320, 66, 28, D_W); fillRR(315, 630, 70, 80, 26, D_L);
      const w = 1 - ease.in(seg(t, a + 0.1, ch(L, 2))); ctx.save(); ctx.globalAlpha *= w; dMan(900, 1130, 380, D_G); ctx.restore();
      withFade(seg(t, ch(L, 2) - 0.1, ch(L, 2) + 0.3), () => { fillRR(190, 420, 700, 150, 36, D_K); strokeRR(190, 420, 700, 150, 36, D_G, 5); text('0 new notices', CX, 496, 62, 800, D_W, 'center', 0); });
      dStamp(t > ch(L, 3) - 0.1 ? 'EMPTY CHAIR' : 'THEY DROP YOU TOO', CX, 1325, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : a + 0.15, 84, -0.04);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'unfriend', who: 'Marcus', scenes: S };
})();
