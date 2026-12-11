// MsgHealth · harrierjet · Pepsi Stuff 1996 Harrier jet ad (7,000,000 points), points sold at 10 cents each, Leonard mailed 15 labels + $700,008.50 check from five investors,
// Pepsi: "obviously a joke"; SDNY Judge Kimba Wood ruled for Pepsi Aug 1999 (Wikipedia Leonard v. Pepsico, Snopes, CBS News). Jet, check and tally are illustrations, no logos.
(() => {
  const jet = (x, y, s, col = '#fff') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    poly([[-300, 0], [-180, -30], [180, -30], [330, 0], [180, 30], [-180, 30]], col); poly([[-60, -30], [60, -30], [-20, -150], [-90, -150]], col); poly([[-60, 30], [60, 30], [-20, 150], [-90, 150]], col);
    poly([[-300, 0], [-250, -70], [-215, -70], [-180, -30]], col); circle(190, -12, 22, '#4a4a4a'); ctx.restore(); };
  const check = (x, y, s, rot, t, at) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-380, -170, 760, 340, 18, '#fff');
    text('PAY TO PEPSICO', -340, -90, 36, 800, '#000', 'left', 0.06); fillRR(-340, -50, 680, 4, 2, '#8c8c8c');
    const p = dIn(t, at, 0.7); const n = Math.round(700008 * p); text('$' + n.toLocaleString('en-US') + '.50', -340, 30, 72, 900, '#000', 'left', 0);
    line(-340, 120, -60, 120, '#8c8c8c', 4); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[2, 'dthud', 0.22]], draw(t, a, c, L) { const go = ease.out(seg(t, a, a + 0.6)); jet(CX + (1 - go) * -900, 840, 1.25); dStamp('7,000,000 POINTS', CX, 420, t, ch(L, 3) - 0.2, 74, -0.05); dStamp('PEPSI POINTS', CX, 1260, t, ch(L, 3), 70, 0.04, true); } },
    { type: 'art', sfx: [[4, 'dding', 0.12]], draw(t, a, c, L) { dHead('1996 · THE COMMERCIAL'); fillRR(150, 420, 780, 560, 36, '#fff'); fillRR(180, 450, 720, 500, 20, '#161616'); jet(CX, 700, 0.9, '#d8d8d8'); const n = Math.round(7000000 * ease.out(seg(t, ch(L, 2) - 0.1, ch(L, 2) + 1.2))); if (t > ch(L, 2) - 0.1) { dNum(n.toLocaleString('en-US'), 1160, 130); text('PEPSI POINTS', CX, 1250, 50, 900, '#fff', 'center', 0.2); } } },
    { type: 'art', sfx: [[2, 'dimpact', 0.2]], draw(t, a, c, L) { dHead('THE FINE PRINT'); const k = ease.back(seg(t, a + 0.1, a + 0.5)); ctx.save(); ctx.translate(CX, 640); ctx.scale(k, k); circle(0, 0, 210, '#fff'); circle(0, 0, 170, '#161616'); text('10¢', 0, 28, 150, 900, '#fff', 'center', 0); ctx.restore(); text('PER POINT', CX, 960, 64, 900, '#fff', 'center', 0.14); dStamp('YOU CAN BUY THEM', CX, 1200, t, ch(L, 1), 62, -0.04, true); } },
    { type: 'art', sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) { for (let i = 0; i < 5; i++) { const k = dIn(t, ch(L, 1) + i * 0.1, 0.3); if (k > 0) withFade(k, () => dMan(190 + i * 175, 560, 200, i % 2 ? '#d8d8d8' : '#fff', { arms: 'up', run: t * 3 + i })); } dStamp('5 INVESTORS', CX, 290, t, ch(L, 1), 60, -0.03, true); const k = ease.out(seg(t, ch(L, 2), ch(L, 2) + 0.4)); if (k > 0) withFade(k, () => check(CX, 940 + (1 - k) * 120, 1.0, -0.04, t, ch(L, 4))); dStamp('+ 15 LABELS', CX, 1250, t, ch(L, 3), 58, 0.04); } },
    { type: 'art', sfx: [[1, 'dimpact', 0.22]], draw(t, a, c, L) { dHead('1999 · FEDERAL COURT'); fillRR(180, 430, 720, 520, 24, '#fff'); text('REQUEST', CX, 520, 52, 900, '#000', 'center', 0.12); for (let i = 0; i < 5; i++) fillRR(250, 580 + i * 62, 580 - (i % 3) * 90, 22, 8, '#8c8c8c'); dStamp('JUST KIDDING', CX, 830, t, ch(L, 1), 82, -0.08, true); dStamp('CASE DISMISSED', CX, 1160, t, ch(L, 3), 66, 0.04); } },
    { type: 'art', sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) { dHead('YOUR REGULARS'); const n = Math.min(12, Math.floor(seg(t, ch(L, 4) - 0.2, ch(L, 5) + 1.0) * 13)); for (let i = 0; i < 12; i++) { const x = 190 + (i % 6) * 140, y = 560 + Math.floor(i / 6) * 260; fillRR(x - 18, y - 80, 36, 160, 10, i < n ? '#fff' : 'rgba(255,255,255,0.12)'); } dMan(CX, 1260, 330, '#fff', { arms: 'down' }); dStamp('THEY KEEP COUNT', CX, 1310, t, ch(L, 5), 60, -0.04, true); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 94], ['Andre', 82], ['Marcus', 43], ['Chris', 27]], msg: ['Been a minute, Marcus.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'harrierjet', who: 'Marcus', scenes: S };
})();
