// MsgHealth · original fiction: two bagel-shop workers argue about a missing regular. Split screen; the speaking half lights up.
(() => {
  const bagel = (x, y, r, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); circle(0, 0, r, '#fff'); circle(0, 0, r * 0.82, '#d8d8d8'); circle(0, 0, r * 0.32, '#000'); for (let i = 0; i < 14; i++) { const an = i / 14 * Math.PI * 2 + hash(i); fillRR(Math.cos(an) * r * 0.6 - 7, Math.sin(an) * r * 0.6 - 4, 14, 8, 4, '#4a4a4a'); } ctx.restore(); };
  // one half of the split: side 0 = left (him), 1 = right (her)
  const half = (t, side, on) => { const x = side ? 560 : 60; fillRR(x, 390, 460, 560, 34, on ? '#fff' : '#121212'); strokeRR(x, 390, 460, 560, 34, on ? '#fff' : 'rgba(255,255,255,0.3)', 5);
    const cx = x + 230, ink = on ? '#000' : '#6a6a6a', face = on ? '#fff' : '#121212', j = on ? Math.sin(t * 13) * 7 : 0;
    fillRR(cx - 130, 780, 260, 140, 60, ink); circle(cx, 640 + j, 125, ink);
    if (side) { circle(cx, 500 + j, 56, ink); } else { fillRR(cx - 110, 495 + j, 220, 60, 28, ink); fillRR(cx - 30, 535 + j, 175, 26, 12, ink); }
    circle(cx - 42, 620 + j, 15, face); circle(cx + 42, 620 + j, 15, face);
    const open = on && Math.sin(t * 15) > -0.1; fillRR(cx - 38, 685 + j, 76, open ? 46 : 12, open ? 22 : 6, face);
    text(side ? 'DEE' : 'RAY', cx, 884, 48, 900, face, 'center', 0.14); };
  const scene = (side, big, o = {}) => ({ type: 'art', sfx: o.sfx || [], noWhoosh: true, draw(t, a, c, L) {
    dHead('A MADE-UP ARGUMENT'); half(t, 0, side === 0); half(t, 1, side === 1);
    const sw = o.swap && t > ch(L, o.swap[0]) - 0.1;
    dStamp(sw ? o.swap[1] : big, CX, 1090, t, sw ? ch(L, o.swap[0]) - 0.1 : (L ? a + 0.05 : -0.4), 70, side ? 0.035 : -0.035);
    if (o.art) o.art(t, a, L);
  } });
  const S = [
    scene(0, 'MISSING: BAGEL GUY', { art: (t) => bagel(CX, 1260, 105, Math.sin(t * 8) * 0.18), sfx: [[1, 'dthud', 0.12]] }),
    scene(1, 'VACATION?', { art: () => bagel(CX, 1260, 90) }),
    scene(0, '9 DAYS GONE', { swap: [2, '6 YEARS DAILY'], art: (t, a) => { for (let i = 0; i < 9; i++) { const x = 140 + i * 100; withFade(dIn(t, a + 0.1 + i * 0.09, 0.15), () => { fillRR(x - 42, 1215, 84, 96, 14, '#262626'); line(x - 24, 1239, x + 24, 1287, '#fff', 9); line(x + 24, 1239, x - 24, 1287, '#fff', 9); }); } } }),
    scene(1, 'ANOTHER BAGEL', { art: () => bagel(CX, 1260, 90), sfx: [[1, 'dthud', 0.12]] }),
    scene(0, 'HE PROPOSED HERE', { swap: [2, 'TABLE TWO'], art: (t) => { ring(CX, 1260, 70, '#fff', 20); poly([[CX - 34, 1180], [CX, 1140 + Math.sin(t * 6) * 5], [CX + 34, 1180], [CX, 1205]], '#fff'); } }),
    scene(1, 'DID ANYONE TEXT?', { art: () => { fillRR(CX - 80, 1160, 160, 210, 26, '#161616'); strokeRR(CX - 80, 1160, 160, 210, 26, '#fff', 5); text('0', CX, 1268, 90, 900, '#fff', 'center', 0); }, sfx: [[1, 'dmsg', 0.18]] }),
    scene(0, 'I THOUGHT YOU DID', {}),
    scene(1, 'THE WINDOW SIGN', { art: (t) => { ctx.save(); ctx.translate(CX, 1265); ctx.rotate(Math.sin(t * 3) * 0.05); fillRR(-230, -85, 460, 170, 18, '#fff'); text('WE MISS YOU', 0, 4, 56, 900, '#000', 'center', 0); ctx.restore(); } }),
    scene(0, 'HE QUIT WALKING BY', { swap: [2, 'GENIUS'], sfx: [[1, 'dthud', 0.14]] }),
    { type: 'art', sfx: [[2, 'dding', 0.1]], draw(t, a, c, L) { dHead('NOW YOU'); fillRR(360, 640, 360, 330, 50, '#d8d8d8'); fillRR(270, 780, 70, 170, 30, '#fff'); fillRR(740, 780, 70, 170, 30, '#fff'); fillRR(300, 920, 480, 130, 40, '#fff'); fillRR(510, 1050, 60, 130, 10, '#8c8c8c'); fillRR(400, 1170, 280, 40, 16, '#fff'); bagel(CX, 760, 75, Math.sin(t * 3) * 0.1); dStamp('YOUR BAGEL GUY', CX, 500, t, a + 0.05, 70, -0.04); dStamp('WEEKS LATE', CX, 1285, t, ch(L, 2) - 0.1, 70, -0.04, true); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 93], ['Andre', 84], ['Marcus', 41], ['Nia', 25]], msg: ['Marcus, been a while.', 'Want your usual spot?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
    scene(0, 'WHO’S TEXTING HIM?', { art: (t) => bagel(CX, 1260, 105, Math.sin(t * 8) * 0.18) }),
  ];
  window.REEL = { name: 'bagelguy', who: 'Marcus', scenes: S };
})();
