// Clance · eggnogrock · TRUE: Stew Leonard's (store opened 1969), a sour-eggnog argument behind the "customer is always right" rock.
// Sources: Inc. (2018), Long Island Press (2020), returnonhappiness.com. No rock weight is claimed (single source).
window.paperReel((K) => {
  const carton = (cx, cy, s, rot = 0, sour = false) => { if (s <= 0) return; const { x, shadow, box, line, disc, ORANGE, INK } = K; x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(s, s);
    shadow(() => box(-110, -130, 220, 320, 10, '#f3ecd9'));
    x.fillStyle = '#d9d0b8'; x.beginPath(); x.moveTo(-110, -130); x.lineTo(0, -215); x.lineTo(110, -130); x.fill(); box(-42, -232, 84, 26, 4, '#cfc5ab');
    box(-110, -40, 220, 140, 0, sour ? '#9a9a4a' : '#e2a93b'); disc(0, 30, 46, '#f3ecd9');
    if (sour) { line(-20, 14, -8, 26, INK, 7); line(-8, 14, -20, 26, INK, 7); line(8, 14, 20, 26, INK, 7); line(20, 14, 8, 26, INK, 7); line(-20, 55, 0, 44, INK, 7); line(0, 44, 20, 55, INK, 7); }
    else { disc(-15, 18, 7, INK); disc(15, 18, 7, INK); line(-18, 46, 18, 46, INK, 7); }
    x.restore(); };
  const rock = (cx, cy, s, draw) => { if (s <= 0) return; const { x, shadow, rnd, line } = K; x.save(); x.translate(cx, cy); x.scale(s, s);
    const P = [[-420, 250], [-440, 40], [-360, -170], [-180, -270], [70, -290], [290, -215], [420, -40], [430, 250]];
    shadow(() => { x.fillStyle = '#6d6a66'; x.beginPath(); P.forEach((p, i) => (i ? x.lineTo(...p) : x.moveTo(...p))); x.closePath(); x.fill(); });
    x.save(); x.beginPath(); P.forEach((p, i) => (i ? x.lineTo(...p) : x.moveTo(...p))); x.closePath(); x.clip();
    for (let i = 0; i < 900; i++) { x.fillStyle = rnd(i) > 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.18)'; x.fillRect(-440 + rnd(i + 0.2) * 880, -300 + rnd(i + 0.6) * 560, 5, 5); }
    x.restore(); line(-520, 252, 520, 252, 'rgba(239,238,234,0.25)', 4); if (draw) draw(); x.restore(); };
  const shop = (t, a) => { const { seg, out, sheet, box, x, hand, disc, INK, ORANGE, PAPER } = K, p = out(seg(t, a, 0.5));
    sheet(540, 960 + (1 - p) * 90, 760, 560, {}, () => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#b23a2e' : '#f3ecd9'; x.fillRect(-380 + i * 95, -280, 95, 100); disc(-332.5 + i * 95, -180, 47.5, i % 2 ? '#b23a2e' : '#f3ecd9'); }
      box(-300, -70, 250, 330, 8, '#2a2927'); disc(-90, 100, 11, '#e2a93b'); box(30, -70, 280, 190, 8, '#2a2927'); hand('est. 1969', 170, 220, 76); });
    carton(710, 1000, 0.42 * p); };
  return { name: 'eggnogrock', product: { line: 8, after: 9, name: 'Dana', every: 'every other week', msg: ['It’s been a while, Dana.', 'Want your usual time?'], outro: (t) => { const { text, ORANGE } = K; rock(540, 960, 0.95, () => text('?', 0, 80, 300, { weight: 800, color: ORANGE })); } },
  hero: { '0.2': { y: 440, size: 190, color: '#ff7a45', italic: true }, '1.0': { y: 440, size: 130 }, '4.2': { y: 440, size: 120, italic: true }, '5.3': { y: 440, size: 120, color: '#ff7a45', italic: true }, '7.4': { y: 440, size: 120, italic: true }, '9.1': { y: 440, size: 150, color: '#ff7a45', italic: true } },
  sfx: [[0, 0, 'dthud', 0.14], [3, 0, 'dding', 0.07], [4, 2, 'dthud', 0.1], [6, 0, 'dthud', 0.12]],
  scenes: [
    [0, (t) => { rock(540, 1050, 0.92); carton(540, 700, 0.85, Math.sin(t * 7) * 0.05, true); }],
    [1, (t, a) => shop(t, a)],
    [2, (t, a) => { const { seg, bubble, at } = K; bubble(560, ['This eggnog', 'is sour.'], seg(t, at(2, 2), 0.35), -1, 62); carton(540, 1070, 1.15, Math.sin(t * 9) * 0.03, true); }],
    [3, (t, a) => { const { seg, bubble, at } = K; bubble(560, ['It’s fine.'], seg(t, at(3, 2), 0.35), 1, 72); carton(540, 1070, 1.15, -0.03, false); }],
    [4, (t, a) => { const { seg, out, io, sheet, hand, disc, box, line, at, INK, PAPER, MUTED } = K;
      box(590, 640, 320, 620, 8, '#2a2927', PAPER, 6); disc(630, 960, 14, '#e2a93b');
      const g = io(seg(t, a + 0.1, 1.9)); for (let i = 0; i < 6; i++) if (g > i / 6) disc(200 + i * 100, 1350 - (i % 2) * 34, 17, MUTED);
      const p = out(seg(t, a + 0.15, 0.45)); sheet(330, 880 - (1 - p) * 200, 380, 180, { rot: -0.08 + (1 - p) * 0.4 }, () => { box(-170, -72, 340, 144, 6, null, '#3f6b4a', 6); disc(0, 0, 52, null, '#3f6b4a', 6); hand('$1', 0, 24, 76, { color: '#3f6b4a' }); }); }],
    [5, (t, a) => { const { seg, out, io, back, star, disc, line, at, ORANGE, PAPER } = K;
      star(290, 940, 190 * back(seg(t, a, 0.45)), '#e2a93b');
      const q = io(seg(t, at(5, 2), 1.1)), px = 720 + q * 230, py = 880; line(560, 1180, 1040, 1180, 'rgba(239,238,234,0.3)', 5); disc(px, py, 75, ORANGE); line(px, py + 80, px, py + 210, ORANGE, 26); line(px, py + 200, px - 50 - Math.sin(t * 9) * 25, py + 295, ORANGE, 22); line(px, py + 200, px + 50 + Math.sin(t * 9) * 25, py + 295, ORANGE, 22); }],
    [6, (t, a) => { const { seg, out, back, serif, text, at, PAPER, ORANGE } = K; rock(540, 930 + (1 - out(seg(t, a, 0.5))) * 250, 1.05, () => {
      text('RULE 1', 0, -150, 40, { color: ORANGE, weight: 800, track: 8 });
      ['The customer is', 'always right.'].forEach((s, i) => serif(s, 0, -60 + i * 88, 80, { a: out(seg(t, at(6, 3) + i * 0.25, 0.35)) }));
      const r = out(seg(t, at(6, 3) + 1.0, 0.4)); text('RULE 2: if the customer is ever', 0, 130, 38, { a: r }); text('wrong, reread rule 1.', 0, 182, 38, { a: r }); }); }],
    [7, (t, a) => K.calendar(540, 920, 5, (i) => (i % 7 === 4 ? (i < 14 ? 'on' : t > a + 1.2 + Math.floor(i / 7) * 0.3 ? 'off' : null) : null))],
  ] };
});
