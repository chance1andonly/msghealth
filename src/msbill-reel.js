// MsgHealth · msbill (Christmas 1999: Microsoft had not paid the $35 fee for passport.com, Hotmail sign-in broke, Linux consultant Michael Chaney paid it) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos. Sources: Wikipedia "Microsoft account", Slashdot 1999-12-25.
(() => {
  const floor = (y = 1220) => line(60, y, 1020, y, D_D, 8);
  const envl = (x, y, s = 1, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-200, -130, 400, 260, 18, col); line(-188, -118, 0, 26, '#000', 8); line(188, -118, 0, 26, '#000', 8); ctx.restore(); };
  const bill = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-190, -250, 380, 500, 16, D_W); text('INVOICE', 0, -180, 56, 900, '#000', 'center', 0.14); [0, 1, 2].forEach((i) => line(-130, -110 + i * 44, 130, -110 + i * 44, D_G, 12)); text('$35', 0, 120, 170, 900, '#000', 'center', 0); ctx.restore(); };
  const screen = (x, y, label, locked, blank) => { fillRR(x - 340, y - 240, 680, 440, 24, D_W); fillRR(x - 315, y - 215, 630, 390, 8, D_K); fillRR(x - 50, y + 200, 100, 80, 6, D_G); fillRR(x - 170, y + 275, 340, 28, 12, D_L); text(label, x, y - 130, 56, 900, D_W, 'center', 0.1); if (blank) return; if (locked) { ring(x, y - 10, 50, D_W, 20); fillRR(x - 80, y, 160, 130, 16, D_W); circle(x, y + 55, 18, '#000'); } else { fillRR(x - 190, y - 40, 380, 130, 20, D_W); text('SIGNED IN', x, y + 27, 54, 900, '#000', 'center', 0.1); } };
  const tree = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); [0, 1, 2].forEach((i) => poly([[-150 + i * 30, -80 - i * 100], [0, -250 - i * 100], [150 - i * 30, -80 - i * 100]], D_L)); fillRR(-24, -80, 48, 80, 6, D_G); circle(0, -470, 22, D_W); ctx.restore(); };
  const snow = (t) => { for (let i = 0; i < 40; i++) circle((i * 137) % 1040 + 20 + Math.sin(t * 2 + i) * 12, 340 + ((i * 211 + t * 90) % 880), 4 + (i % 3) * 2, 'rgba(255,255,255,0.5)'); };
  const S = [
    { type: 'art', sfx: [[2, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('CHRISTMAS'); snow(t); floor(); tree(180, 1215, 1.1); tree(900, 1215, 1.1);
      bill(CX, 840, 1.15 + 0.03 * Math.sin(t * 3));
      dStamp('A STRANGER', CX, 450, t, -0.4, 92, -0.05);
      dStamp('PAID IT', CX, 1320, t, -0.4, 100, -0.04, true);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('1999'); floor();
      screen(CX, 780, 'HOTMAIL', true);
      for (let i = 0; i < 4; i++) dMan(180 + i * 240, 1215, 150, i % 2 ? D_L : D_G);
      dStamp('LOCKED OUT', CX, 1320, t, ch(L, 2) - 0.05, 92, -0.04, true);
    } },
    { type: 'art', sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('THE REASON');
      fillRR(100, 470, 880, 170, 85, D_W); text('PASSPORT.COM', CX, 560, 90, 900, '#000', 'center', 0.04);
      bill(CX, 960, 0.95);
      const k = pop(t, ch(L, 1), 0.35); if (k > 0) xf(CX, 1060, clamp(k), -0.14, () => { fillRR(CX - 260, 995, 520, 130, 12, '#000'); strokeRR(CX - 260, 995, 520, 130, 12, D_W, 10); text('NOT PAID', CX, 1064, 84, 900, D_W, 'center', 0.08); });
      dStamp('EVERY SIGN IN', CX, 1320, t, ch(L, 3) - 0.05, 76, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.22]], draw(t, a, c, L) {
      dHead('MICHAEL CHANEY'); floor();
      dMan(220, 1215, 480, D_W);
      screen(660, 760, 'PAY', false, true);
      const k = ease.inOut(seg(t, ch(L, 2) - 0.2, ch(L, 2) + 0.5)); if (k > 0) { const x = lerp(300, 660, k), y = lerp(900, 790, k) - Math.sin(k * Math.PI) * 160; fillRR(x - 90, y - 55, 180, 110, 16, D_L); fillRR(x - 90, y - 28, 180, 24, 0, '#000'); }
      dStamp('A LINUX GUY', CX, 420, t, ch(L, 1) - 0.05, 76, -0.04);
      dStamp('PAID $35', CX, 1320, t, ch(L, 2) - 0.05, 100, -0.05, true);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.22]], draw(t, a, c, L) {
      dHead('HOTMAIL'); floor();
      screen(CX, 800, 'HOTMAIL', false);
      dStamp('IT CAME BACK', CX, 1320, t, a - 0.1, 84, -0.04, true);
    } },
    { type: 'art', sfx: [[0, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('ONE BILL');
      for (let i = 0; i < 4; i++) { const x = 150 + i * 260; fillRR(x - 105, 620 - (i % 2) * 120, 210, 600 + (i % 2) * 120, 8, D_D); for (let r = 0; r < 6; r++) for (let q = 0; q < 2; q++) fillRR(x - 65 + q * 80, 660 + r * 82, 50, 50, 4, D_L); }
      const p = seg(t, a, VO_AT[L + 1]); ctx.save(); ctx.translate(lerp(120, 900, p), 760 + Math.sin(t * 5) * 70); ctx.rotate(Math.sin(t * 4) * 0.35); bill(0, 0, 0.45); ctx.restore();
      dStamp('SLIPPED PAST', CX, 1320, t, ch(L, 1) - 0.05, 84, -0.04, true);
    } },
    { type: 'art', noWhoosh: true, sfx: [[4, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('YOUR SHOP'); floor();
      envl(CX, 600, 1.2, D_L); text('NOT SENT', CX, 700, 54, 900, '#000', 'center', 0.12);
      const p = ease.inOut(seg(t, ch(L, 3) - 0.2, VO_AT[L + 1]));
      fillRR(790, 800, 250, 415, 10, D_D); fillRR(840, 870, 150, 345, 8, D_K); text('OTHER SHOP', 915, 840, 30, 900, D_W, 'center', 0.06);
      dMan(lerp(260, 900, p), 1215, 300, D_W, { run: p > 0 && p < 1 ? t * 7 : 0 });
      dStamp('SOMEWHERE ELSE', CX, 1320, t, ch(L, 4) - 0.05, 72, -0.04, true);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'msbill', who: 'Marcus', scenes: S };
})();
