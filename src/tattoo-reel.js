// MsgHealth · tattoo (31 Aug 2018: Domino's Russia offers 100 pizzas a year for 100 years to anyone who tattoos the logo somewhere visible and posts a photo; planned for two months, shut within five days, capped at about 350 people) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only: a generic pizza slice stands in for the logo, no real logo is drawn.
(() => {
  const slice = (x, y, s = 1, col = D_W, ink = '#000') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-60, -70], [60, -70], [0, 80]], col); fillRR(-66, -88, 132, 26, 12, col); circle(-18, -34, 11, ink); circle(22, -28, 11, ink); circle(2, 14, 10, ink); ctx.restore(); };
  const arm = (x, y, s = 1, rot = 0.25, tat = 1) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-90, -330, 180, 660, 80, D_L); fillRR(-120, 250, 240, 130, 60, D_L); for (let i = 0; i < 4; i++) fillRR(-96 + i * 50, 330, 40, 90, 20, D_L);
    if (tat > 0) { ctx.save(); ctx.globalAlpha *= tat; fillRR(-62, -80, 124, 150, 12, 'rgba(0,0,0,0.12)'); slice(0, -6, 0.62, '#000', D_L); ctx.restore(); } ctx.restore(); };
  const phone = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-90, -160, 180, 320, 26, D_D); fillRR(-76, -140, 152, 270, 14, '#000'); circle(0, 142, 8, D_G); ctx.restore(); };
  const box = (x, y, w, i, on) => { fillRR(x, y, w, w, 6, on ? D_W : D_K); strokeRR(x, y, w, w, 6, on ? '#000' : D_D, 3); if (on) slice(x + w / 2, y + w / 2 + 2, w / 220, '#000', D_W); };
  const S = [
    { type: 'art', sfx: [[2, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('DOMINO’S · RUSSIA');
      const e = pop(t, a + 0.1, 0.4); xf(300, 800, clamp(e), 0, () => arm(300, 800, 1.05, 0.2, ease.out(seg(t, ch(L, 1), ch(L, 1) + 0.5))));
      const p = pop(t, ch(L, 2) - 0.1, 0.4); if (p > 0) xf(790, 780, clamp(p), 0, () => { fillRR(620, 640, 340, 280, 16, D_W); strokeRR(620, 640, 340, 280, 16, '#000', 6); slice(790, 780, 1.15, '#000', D_W); });
      dStamp('PIZZA FOR LIFE', CX, 1325, t, ch(L, 2), 84, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('THE RULES');
      arm(330, 800, 1.0, 0.22, 1);
      const r = ease.out(seg(t, ch(L, 2) - 0.1, ch(L, 2) + 0.4)); if (r > 0) withFade(r, () => { ring(330, 790, 150, D_W, 8); text('VISIBLE', 330, 590, 52, 900, D_W, 'center', 0.1); });
      const p = pop(t, ch(L, 4) - 0.05, 0.4); if (p > 0) xf(780, 760, clamp(p), 0, () => { phone(780, 760, 1.4); fillRR(690, 690, 180, 130, 10, D_W); slice(780, 756, 0.7, '#000', D_W); const f = seg(t, ch(L, 4), ch(L, 4) + 0.12) * (1 - seg(t, ch(L, 4) + 0.12, ch(L, 4) + 0.4)); if (f > 0) { ctx.save(); ctx.globalAlpha *= f * 0.8; ctx.fillStyle = '#fff'; ctx.fillRect(0, 300, W, 1000); ctx.restore(); } });
      dStamp(t > ch(L, 4) - 0.05 ? 'POST THE PHOTO' : 'THEIR LOGO, ON YOU', CX, 1325, t, t > ch(L, 4) - 0.05 ? ch(L, 4) - 0.05 : a + 0.15, 74, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('THE PRIZE');
      const k = seg(t, a + 0.1, ch(L, 3) + 0.6);
      for (let i = 0; i < 100; i++) box(125 + (i % 10) * 84, 380 + Math.floor(i / 10) * 84, 70, i, i < k * 100);
      dStamp(t > ch(L, 3) - 0.05 ? '100 YEARS' : '100 PIZZAS', CX, 1325, t, t > ch(L, 3) - 0.05 ? ch(L, 3) - 0.05 : a + 0.2, 90, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.14]], draw(t, a, c, L) {
      dHead('THE PLAN');
      const e1 = pop(t, a + 0.1, 0.3), e2 = pop(t, ch(L, 2) - 0.1, 0.3);
      if (e1 > 0) xf(300, 700, clamp(e1), 0, () => { fillRR(130, 560, 340, 300, 24, D_W); text('SEPT', 300, 740, 96, 900, '#000', 'center', 0.04); });
      if (e2 > 0) xf(780, 700, clamp(e2), 0, () => { fillRR(610, 560, 340, 300, 24, D_W); text('OCT', 780, 740, 96, 900, '#000', 'center', 0.04); });
      line(130, 1010, 130 + 820 * ease.inOut(seg(t, a + 0.2, ch(L, 2) + 1.0)), 1010, D_W, 22);
      dStamp('TWO MONTHS', CX, 1325, t, ch(L, 2), 90, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('THEY DID IT');
      const n = Math.round(12 * ease.out(seg(t, a + 0.1, ch(L, 3) + 0.4)));
      for (let i = 0; i < n; i++) { const x = 190 + (i % 4) * 230, y = 780 + Math.floor(i / 4) * 0 + (Math.floor(i / 4)) * 0; const col = i % 4, row = Math.floor(i / 4); const px = 190 + col * 235, py = 560 + row * 230; const e = pop(t, a + 0.1 + i * 0.1, 0.25); if (e > 0) xf(px, py, clamp(e), 0, () => { fillRR(px - 70, py - 90, 140, 180, 60, D_L); fillRR(px - 36, py - 40, 72, 86, 8, 'rgba(0,0,0,0.12)'); slice(px, py + 2, 0.3, '#000', D_L); }); void x; }
      dStamp(t > ch(L, 3) - 0.05 ? 'KEPT ROLLING IN' : 'PEOPLE DID IT', CX, 1325, t, t > ch(L, 3) - 0.05 ? ch(L, 3) - 0.05 : a + 0.15, 84, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.28]], draw(t, a, c, L) {
      dHead('SEPTEMBER 2018');
      for (let i = 0; i < 5; i++) { const x = 140 + i * 160, e = pop(t, a + 0.1 + i * 0.12, 0.25), hit = ease.out(seg(t, ch(L, 1) + i * 0.1, ch(L, 1) + 0.3 + i * 0.1)); if (e <= 0) continue; xf(x + 60, 520, clamp(e), 0, () => { fillRR(x, 440, 120, 160, 16, D_W); text(String(i + 1), x + 60, 540, 90, 900, '#000', 'center', 0); if (hit > 0) { line(x + 10, 450, x + 110, 590, '#000', 14); line(x + 110, 450, x + 10, 590, '#000', 14); } }); }
      withFade(seg(t, ch(L, 2) - 0.1, ch(L, 2) + 0.3), () => { text('CLOSED', CX, 800, 150, 900, D_W, 'center', 0.06); });
      withFade(seg(t, ch(L, 4) - 0.1, ch(L, 4) + 0.3), () => { dNum('350', 1010, 190); text('PEOPLE, TOPS', CX, 1130, 56, 900, D_L, 'center', 0.1); });
      dStamp(t > ch(L, 4) - 0.1 ? 'CAPPED' : 'WITHIN 5 DAYS', CX, 1325, t, t > ch(L, 4) - 0.1 ? ch(L, 4) - 0.1 : a + 0.15, 94, -0.04);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('YOUR CLIENTS');
      arm(300, 820, 0.95, 0.2, 0);
      withFade(seg(t, ch(L, 1) - 0.1, ch(L, 1) + 0.3), () => { text('NO TATTOO', 300, 470, 66, 900, D_W, 'center', 0.06); });
      const k = ease.inOut(seg(t, ch(L, 3) - 0.1, ch(L, 4) + 0.5)); dMan(lerp(660, 930, k), 1200, 420, D_G, { run: k > 0 && k < 1 ? t * 9 : 0 });
      withFade(seg(t, ch(L, 3), ch(L, 3) + 0.3), () => text('ANY WEEK', 760, 560, 70, 900, D_L, 'center', 0.06));
      dStamp(t > ch(L, 3) - 0.1 ? 'FREE TO LEAVE' : 'NOT TATTOOED', CX, 1325, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : a + 0.15, 84, -0.04);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'tattoo', who: 'Marcus', scenes: S };
})();
