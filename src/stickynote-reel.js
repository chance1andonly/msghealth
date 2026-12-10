// MsgHealth · stickynote · original fiction, stylist POV: one remembered detail brings a regular back · black/white illustrated
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const chair = (x, y) => { fillRR(x - 190, y - 600, 90, 340, 30, D_G); fillRR(x - 190, y - 300, 400, 90, 34, D_G); line(x, y - 210, x, y - 40, D_D, 52); fillRR(x - 140, y - 46, 280, 46, 18, D_D); line(x + 180, y - 280, x + 260, y - 190, D_D, 26); };
  const woman = (x, y, h, col = D_W) => { const u = h / 100; fillRR(x - 17 * u, y - 99 * u, 34 * u, 30 * u, 14 * u, D_G); circle(x, y - 104 * u, 7 * u, D_G); dMan(x, y, h, col); poly([[x - 12.5 * u, y - 88 * u], [x - 9 * u, y - 100 * u], [x + 8 * u, y - 99 * u], [x + 13 * u, y - 87 * u], [x + 2 * u, y - 95 * u]], D_G); };
  // client sitting in the chair, hip at (x, y), facing right
  const seated = (x, y) => { line(x, y - 20, x + 150, y - 20, D_W, 46); line(x + 150, y - 20, x + 165, y + 215, D_W, 46); fillRR(x - 55, y - 210, 112, 200, 46, D_W); fillRR(x - 70, y - 345, 142, 125, 58, D_G); circle(x, y - 355, 30, D_G); circle(x + 8, y - 270, 55, D_W); line(x + 10, y - 165, x + 110, y - 80, D_W, 34); };
  // sticky note centred at (x, y), size s, with optional words
  const note = (x, y, s, words = [], rot = -0.05) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); fillRR(-s / 2, -s / 2, s, s, 8, D_W); fillRR(-s * 0.17, -s / 2 - s * 0.06, s * 0.34, s * 0.12, 4, D_G);
    words.forEach((w, i) => text(w, 0, -s * 0.2 + i * s * 0.2, s * 0.105, 900, '#000', 'center', 0)); ctx.restore(); };
  const bubble = (y, lines, k, me) => { if (k <= 0) return; withFade(clamp(k), () => { const x = me ? 190 : 90; fillRR(x, y, 800, 70 + lines.length * 68, 40, me ? '#fff' : D_D); lines.forEach((l, i) => text(l, x + 46, y + 76 + i * 68, 50, 800, me ? '#000' : '#fff', 'left', 0)); }); };
  const S = [
    { type: 'art', step: 1, sfx: [[2, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('A SHORT FICTION'); note(CX, 760, 640, ['? ? ?', '? ? ?', '? ?']);
      dStamp('SHE CRIED', CX, 1280, t, ch(L, 1), 100, -0.06);
    } },
    { type: 'art', step: 1, sfx: [[1, 'dcheck', 0.12]], draw(t, a, c, L) {
      dHead('AFTER EVERY CUT'); ground();
      fillRR(430, 380, 560, 620, 30, D_K); strokeRR(430, 380, 560, 620, 30, D_G, 6);
      [[560, 520], [800, 500], [690, 720], [880, 740], [570, 880]].forEach(([x, y], i) => { if (t >= a + 0.2 + i * 0.3) note(x, y, 170, ['—', '—'], (i % 2 ? 0.08 : -0.07)); });
      woman(230, 1218, 520);
      dStamp('ONE THING EACH', CX, 1320, t, ch(L, 1), 66, -0.04);
    } },
    { type: 'art', step: 1, sfx: [[1, 'dding', 0.12]], draw(t, a, c, L) {
      dHead('NINA’S NOTE');
      const w = []; if (t >= ch(L, 1)) w.push('DAUGHTER'); if (t >= ch(L, 2)) w.push('DRIVING TEST'); if (t >= ch(L, 3)) w.push('REALLY SCARED');
      note(CX, 800, 760, w, -0.03);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('THEN SHE VANISHED'); ground(); chair(520, 1218);
      for (let i = 0; i < 11; i++) { const x = 130 + i * 82; fillRR(x, 420, 66, 90, 12, D_D); if (t >= a + 0.15 + i * 0.1) { line(x + 12, 434, x + 54, 496, D_W, 8); line(x + 54, 434, x + 12, 496, D_W, 8); } }
      dStamp('11 WEEKS', CX, 1320, t, ch(L, 1), 100, 0.04);
    } },
    { type: 'art', step: 2, sfx: [[3, 'dwhoosh', 0.2]], draw(t, a, c, L) {
      dHead('MY FIRST DRAFT');
      const gone = t >= ch(L, 3) + 0.35;
      if (!gone) bubble(640, ['We miss you!', 'Here’s 10% off.'], dIn(t, ch(L, 1)), true);
      else { fillRR(190, 640, 800, 206, 40, D_K); strokeRR(190, 640, 800, 206, 40, D_D, 4); text('|', 236, 750, 70, 400, D_W, 'left', 0); }
      dStamp('DELETED', CX, 1200, t, ch(L, 3) + 0.35, 100, -0.06, true);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dmsg', 0.2]], draw(t, a, c, L) {
      dHead('WHAT I SENT'); bubble(640, ['Did your daughter', 'ever pass?'], dIn(t, ch(L, 1)), true);
      note(CX, 1140, 300, ['DAUGHTER', 'DRIVING TEST', 'REALLY SCARED'], 0.06);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dmsg', 0.2], [3, 'dding', 0.12]], draw(t, a, c, L) {
      dHead('NINA'); bubble(480, ['She failed', 'twice.'], dIn(t, ch(L, 1)), false); bubble(740, ['She passed', 'this morning!'], dIn(t, ch(L, 2)), false);
      dStamp('SHE PASSED', CX, 1300, t, ch(L, 3), 90, -0.05);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('SATURDAY'); ground(); chair(330, 1218); seated(320, 915); woman(800, 1218, 540, D_L);
      dStamp('HOW’D YOU REMEMBER?', CX, 1320, t, ch(L, 2), 60, -0.04);
    } },
    { type: 'art', step: 3, sfx: [[2, 'dding', 0.12]], draw(t, a, c, L) {
      dHead('THE NOTE'); note(CX, 760, 640, ['DAUGHTER', 'DRIVING TEST', 'REALLY SCARED'], 0.03);
      if (t >= ch(L, 2)) for (const x of [300, 780]) { const y = 1090 + ((t - ch(L, 2)) * 120) % 90; circle(x, y, 22, D_L); poly([[x - 20, y - 8], [x, y - 62], [x + 20, y - 8]], D_L); }
      dStamp('THAT DID IT', CX, 1320, t, ch(L, 2), 84, -0.05);
    } },
    { type: 'art', rows: [['Ava', 91], ['Jordan', 84], ['Nina', 31], ['Priya', 46]], sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'stickynote', who: 'Nina', scenes: S };
})();
