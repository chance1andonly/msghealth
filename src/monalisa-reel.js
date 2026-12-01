// MsgHealth · monalisa (Mon 21 Aug 1911: the Mona Lisa is stolen from the Louvre; nobody notices for more than a day because paintings were often pulled for photos; a visiting artist asks a guard; thousands come to stare at the empty wall; about two years missing, recovered when the thief tries to sell it to a dealer) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain generic portrait silhouette only.
(() => {
  const wall = () => { fillRR(0, 400, W, 820, 0, D_K); line(0, 1220, W, 1220, D_D, 8); line(0, 1160, W, 1160, 'rgba(255,255,255,0.12)', 4); };
  // a framed portrait (generic seated silhouette), or an empty frame with a nail; k = fraction still on the wall
  const frame = (x, y, w, h, k = 1, ghost = true) => { fillRR(x - w / 2 - 22, y - h / 2 - 22, w + 44, h + 44, 10, k > 0.5 ? D_L : 'rgba(255,255,255,0.12)'); fillRR(x - w / 2, y - h / 2, w, h, 4, '#000');
    if (k > 0.02) { ctx.save(); ctx.globalAlpha *= k; fillRR(x - w / 2, y - h / 2, w, h, 4, D_D); circle(x, y - h * 0.14, w * 0.15, D_L); poly([[x - w * 0.36, y + h / 2], [x - w * 0.26, y + h * 0.04], [x + w * 0.26, y + h * 0.04], [x + w * 0.36, y + h / 2]], D_L); ctx.restore(); }
    else if (ghost) { circle(x, y - h / 2 - 8, 8, D_G); } };
  const camera = (x, y, s = 1, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-80, -40, 160, 100, 14, col); fillRR(-30, -62, 60, 28, 8, col); circle(0, 8, 34, '#000'); circle(0, 8, 20, col); circle(52, -20, 7, '#000'); ctx.restore(); };
  const parcel = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-90, -120, 180, 240, 10, D_G); strokeRR(-90, -120, 180, 240, 10, D_W, 6); line(-90, 0, 90, 0, D_W, 6); line(0, -120, 0, 120, D_W, 6); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('PARIS · 1911'); wall();
      const gone = ease.in(seg(t, ch(L, 1) - 0.2, ch(L, 1) + 0.2));
      frame(CX, 800, 380, 500, 1 - gone);
      withFade(seg(t, ch(L, 2) - 0.1, ch(L, 2) + 0.3), () => text('24+ HOURS', CX, 1110, 96, 900, D_W, 'center', 0.06));
      dStamp(t > ch(L, 1) ? 'GONE' : 'THE MONA LISA', CX, 1325, t, t > ch(L, 1) ? ch(L, 1) : a + 0.15, t > ch(L, 1) ? 110 : 82, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('MONDAY · AUGUST 21');
      fillRR(100, 520, 880, 520, 0, D_K); for (let i = 0; i < 5; i++) fillRR(150 + i * 170, 470, 56, 580, 4, D_D); fillRR(80, 440, 920, 50, 4, D_G); poly([[80, 440], [CX, 330], [1000, 440]], D_D); line(0, 1040, W, 1040, D_D, 8);
      const k = ease.inOut(seg(t, a + 0.1, ch(L, 3) + 0.2)); dMan(lerp(200, 880, k), 1190, 420, D_W, { run: k < 1 ? k * 14 : 0 });
      parcel(lerp(200, 880, k) + 56, 1090, 0.62, 0.1);
      dStamp(t > ch(L, 2) - 0.1 ? 'WALKED OUT' : 'THE LOUVRE', CX, 1325, t, t > ch(L, 2) - 0.1 ? ch(L, 2) - 0.1 : a + 0.15, 90, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('THE GALLERY'); wall();
      frame(250, 760, 230, 320, 1); frame(830, 760, 230, 320, 1); frame(CX, 760, 230, 320, 0, false);
      const e = pop(t, ch(L, 1), 0.4); if (e > 0) xf(CX, 560, clamp(e), 0, () => { camera(CX, 560, 1.2); });
      for (let i = 0; i < 5; i++) { const x = ((t - a) * 120 + i * 260) % 1400 - 160; dotPerson(x, 1100 + (i % 2) * 30, 150, i % 2 ? D_G : D_W); }
      dStamp(t > ch(L, 3) - 0.1 ? 'NOBODY LOOKED' : 'PULLED FOR PHOTOS', CX, 1325, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : a + 0.15, 80, -0.04);
    } },
    { type: 'art', sfx: [[4, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('A DAY LATER'); wall();
      frame(CX, 700, 300, 400, 0, false);
      const e = pop(t, a + 0.1, 0.4); if (e > 0) xf(300, 1090, clamp(e), 0, () => { dMan(300, 1190, 400, D_W); circle(380, 1030, 30, D_G); fillRR(200, 790, 120, 20, 4, D_G); });
      const g = pop(t, ch(L, 2) - 0.1, 0.4); if (g > 0) xf(800, 1090, clamp(g), 0, () => { dMan(800, 1190, 400, D_G); poly([[742, 895], [858, 895], [848, 868], [752, 868]], D_W); });
      const q = pop(t, ch(L, 3), 0.4); if (q > 0) xf(CX, 460, clamp(q), 0, () => { fillRR(330, 370, 420, 160, 50, D_W); poly([[600, 528], [650, 580], [680, 528]], D_W); text('???', CX, 450, 100, 900, '#000', 'center', 0.04); });
      dStamp('ASKED A GUARD', CX, 1325, t, ch(L, 2), 80, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('THE ANSWER'); wall();
      camera(CX, 640, 2.2); const x = seg(t, ch(L, 1) - 0.1, ch(L, 1) + 0.3);
      if (x > 0) withFade(x, () => { line(CX - 230, 480, CX + 230, 800, '#000', 44); line(CX - 230, 480, CX + 230, 800, D_W, 22); });
      frame(CX, 1020, 150, 190, 0, false);
      dStamp(t > ch(L, 3) - 0.1 ? 'IT WAS GONE' : 'NOT AT THE PHOTOGRAPHER', CX, 1325, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : a + 0.2, t > ch(L, 3) - 0.1 ? 100 : 62, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('THE LOUVRE REOPENS'); wall();
      frame(CX, 600, 340, 440, 0, false);
      const n = Math.round(60 * ease.out(seg(t, a + 0.1, ch(L, 4))));
      for (let i = 0; i < n; i++) { const r = Math.floor(i / 12), q = i % 12, x = 90 + q * 82 + (r % 2) * 38, y = 960 + r * 70; dotPerson(x, y, 78, (i + r) % 3 ? D_W : D_G); }
      withFade(seg(t, ch(L, 1), ch(L, 1) + 0.3), () => text('THOUSANDS', CX, 410, 94, 900, D_W, 'center', 0.06));
      dStamp(t > ch(L, 4) - 0.1 ? 'STARING AT NOTHING' : 'THE CROWD', CX, 1325, t, t > ch(L, 4) - 0.1 ? ch(L, 4) - 0.1 : a + 0.15, 76, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('1911 TO 1913');
      const y = Math.round(lerp(1911, 1913, ease.inOut(seg(t, a + 0.2, ch(L, 2) + 0.3))));
      withFade(seg(t, a, a + 0.3), () => dNum(String(y), 500, 230));
      withFade(seg(t, ch(L, 1) - 0.1, ch(L, 1) + 0.3), () => text('STILL MISSING', CX, 650, 70, 900, D_L, 'center', 0.08));
      const k = ease.out(seg(t, ch(L, 3) - 0.1, ch(L, 4) + 0.4));
      parcel(lerp(250, 340, k), 960, 0.9, -0.1); dMan(lerp(160, 250, k), 1200, 420, D_G);
      const d = pop(t, ch(L, 3), 0.4); if (d > 0) xf(800, 1000, clamp(d), 0, () => { dMan(800, 1200, 420, D_W); fillRR(740, 1190, 120, 18, 4, D_D); fillRR(700, 790, 200, 60, 20, D_W); text('DEALER', 800, 822, 34, 900, '#000', 'center', 0.06); });
      dStamp(t > ch(L, 3) - 0.1 ? 'TRIED TO SELL IT' : 'ABOUT 2 YEARS', CX, 1325, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : a + 0.15, 78, -0.04);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('YOUR BOOK');
      line(60, 1000, 1020, 1000, D_D, 8);
      for (let i = 0; i < 6; i++) { const x = 140 + i * 160, gone = i === 3, f = gone ? 1 - ease.out(seg(t, ch(L, 1), ch(L, 1) + 0.6)) : 1; ctx.save(); ctx.globalAlpha *= pop(t, a + 0.05 + i * 0.08, 0.3) > 0 ? 1 : 0; ctx.save(); ctx.globalAlpha *= f; dotPerson(x, 900, 150, D_W); ctx.restore(); if (gone && f < 0.5) text('?', x, 880, 110, 900, D_G, 'center', 0); ctx.restore(); }
      withFade(seg(t, ch(L, 3) - 0.1, ch(L, 3) + 0.3), () => text('“THEY’RE BUSY”', CX, 640, 76, 900, D_W, 'center', 0.04));
      for (let i = 0; i < 3; i++) { const x = ((t - a) * 110 + i * 420) % 1300 - 120; dMan(x, 1210, 230, D_G, { run: t * 8 }); }
      dStamp(t > ch(L, 3) - 0.1 ? 'NOBODY CHECKED' : 'THE EMPTY SPOT', CX, 1325, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : a + 0.15, 80, -0.04);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'monalisa', who: 'Marcus', scenes: S };
})();
