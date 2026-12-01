// MsgHealth · bookit (1984: Pizza Hut's reading program; company president Arthur Gunther's son had struggled with reading; a monthly goal earned a free personal pan pizza and a button) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const pizza = (x, y, r, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); circle(0, 0, r * 1.1, D_G); circle(0, 0, r * 0.98, D_W); circle(0, 0, r * 0.88, D_L);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; line(0, 0, Math.cos(a) * r * 0.98, Math.sin(a) * r * 0.98, '#000', Math.max(3, r * 0.03)); }
    for (let i = 0; i < 6; i++) { const a = ((i + 0.5) / 6) * Math.PI * 2; circle(Math.cos(a) * r * 0.56, Math.sin(a) * r * 0.56, r * 0.14, D_D); circle(Math.cos(a + 0.28) * r * 0.28, Math.sin(a + 0.28) * r * 0.28, r * 0.07, D_D); } ctx.restore(); };
  const book = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-190, -90], [0, -50], [0, 130], [-190, 90]], D_W); poly([[190, -90], [0, -50], [0, 130], [190, 90]], D_L); line(0, -50, 0, 130, '#000', 8);
    for (let i = 0; i < 4; i++) { line(-160, -45 + i * 32, -35, -19 + i * 32, D_G, 9); line(160, -45 + i * 32, 35, -19 + i * 32, D_G, 9); } ctx.restore(); };
  const button = (x, y, r) => { circle(x, y, r * 1.14, D_G); circle(x, y, r, D_W); ring(x, y, r * 0.82, '#000', Math.max(3, r * 0.05)); star(x, y - r * 0.2, r * 0.32, '#000'); text('I READ', x, y + r * 0.38, r * 0.3, 900, '#000', 'center', 0.04); };
  const box = (x, y, w, h) => { fillRR(x, y, w, h, 28, D_K); strokeRR(x, y, w, h, 28, D_G, 5); };
  const S = [
    { type: 'art', sfx: [[2, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('PIZZA HUT · 1984');
      const k = ease.back(seg(t, -0.2, 0.3)); xf(CX, 640, 0.9 + 0.1 * clamp(k, 0, 1.1), 0, () => pizza(CX, 640, 250, t * 0.12));
      book(CX, 940, 1.05);
      const two = t > ch(L, 3) - 0.1;
      dStamp('READ A BOOK', CX, 1155, t, -0.4, 78, -0.03, true);
      if (two) dStamp('GET A PIZZA', CX, 1315, t, ch(L, 3) - 0.1, 90, 0.02);
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('THE PRESIDENT'); ground();
      dMan(300, 1215, 640, D_G); poly([[285, 790], [315, 790], [300, 900]], D_W);
      const e = ease.out(seg(t, ch(L, 1) - 0.15, ch(L, 1) + 0.4)); if (e > 0) withFade(e, () => { dMan(750, 1215, 380, D_W); book(750, 1000, 0.62); });
      const q = pop(t, ch(L, 2) - 0.1, 0.35); if (q > 0) [[660, 720, 110], [770, 650, 150], [880, 740, 100]].forEach(([x, y, s], i) => text('?', x, y + Math.sin(t * 3 + i) * 12, s * clamp(q), 900, D_L, 'center', 0));
      dStamp(t > ch(L, 2) - 0.1 ? 'HIS SON STRUGGLED' : 'ARTHUR GUNTHER', CX, 1320, t, t > ch(L, 2) - 0.1 ? ch(L, 2) - 0.1 : a + 0.1, 76, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.14], [3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('THE DEAL');
      if (t < ch(L, 3) - 0.15) { box(170, 450, 740, 660); fillRR(170, 450, 740, 150, 28, D_W); text('THIS MONTH', CX, 527, 64, 900, '#000', 'center', 0.12);
        for (let i = 0; i < 6; i++) { const x = 300 + (i % 3) * 240, y = 740 + Math.floor(i / 3) * 220; book(x, y, 0.45); const k = pop(t, ch(L, 1) + i * 0.2, 0.25); if (k > 0) { circle(x + 55, y + 55, 44 * clamp(k), '#000'); check(x + 55, y + 55, 44 * clamp(k), D_W, 10); } }
        dStamp('A READING GOAL', CX, 1305, t, ch(L, 1) - 0.1, 82, -0.04); }
      else { const e = pop(t, ch(L, 3) - 0.15, 0.4); xf(CX, 790, clamp(e), 0, () => { fillRR(110, 500, 860, 580, 30, D_W); ctx.setLineDash([22, 16]); strokeRR(140, 530, 800, 520, 20, '#000', 6); ctx.setLineDash([]); text('FREE', CX, 640, 130, 900, '#000', 'center', 0.1); pizza(CX, 840, 130, t * 0.25); text('PERSONAL PAN PIZZA', CX, 1010, 52, 900, '#000', 'center', 0.04); });
        dStamp('HIT IT, EAT FREE', CX, 1305, t, ch(L, 4) - 0.1, 78, -0.04); }
    } },
    { type: 'art', sfx: [[1, 'dding', 0.18], [4, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('THE BUTTON');
      for (let i = 0; i < 12; i++) { const an = (i / 12) * Math.PI * 2 + t * 0.25, k = seg(t, ch(L, 4) - 0.2, ch(L, 4) + 0.2); if (k > 0) line(CX + Math.cos(an) * 310, 850 + Math.sin(an) * 310, CX + Math.cos(an) * (310 + 65 * k), 850 + Math.sin(an) * (310 + 65 * k), D_G, 16); }
      if (t > ch(L, 4) - 0.2) { poly([[CX - 190, 465], [CX - 60, 465], [CX + 20, 640], [CX - 90, 670]], D_G); poly([[CX + 190, 465], [CX + 60, 465], [CX - 20, 640], [CX + 90, 670]], D_L); }
      const e = pop(t, a + 0.05, 0.4); xf(CX, 850, clamp(e), 0, () => button(CX, 850, 240));
      dStamp(t > ch(L, 4) - 0.1 ? 'OLYMPIC LEVEL' : 'YOU GOT A BUTTON', CX, 1305, t, t > ch(L, 4) - 0.1 ? ch(L, 4) - 0.1 : a + 0.2, 80, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.14], [4, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('NEXT MONTH');
      ['OCT', 'NOV', 'DEC'].forEach((m, i) => { const at = a + 0.15 + i * 0.55, e = pop(t, at, 0.3); if (e <= 0) return; const x = 230 + i * 310; xf(x, 640, clamp(e), 0, () => { box(x - 135, 480, 270, 330); fillRR(x - 135, 480, 270, 100, 28, D_W); text(m, x, 533, 52, 900, '#000', 'center', 0.14); pizza(x, 695, 82, i); }); });
      const k = ease.inOut(seg(t, ch(L, 3) - 0.3, ch(L, 4) + 0.3));
      ground(1180); poly([[640, 960], [790, 870], [940, 960]], D_W); fillRR(660, 955, 260, 225, 8, D_L); fillRR(755, 1050, 70, 130, 8, '#000'); fillRR(680, 990, 55, 55, 8, '#000'); fillRR(845, 990, 55, 55, 8, '#000');
      dMan(lerp(170, 590, k), 1176, 270, D_W, { run: k * 14 });
      dStamp(t > ch(L, 4) - 0.1 ? 'GO BACK' : 'A NEW GOAL', CX, 1315, t, t > ch(L, 4) - 0.1 ? ch(L, 4) - 0.1 : ch(L, 2) - 0.1, 90, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.12], [3, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('YEARS LATER');
      [[230, 640], [790, 560], [520, 830], [220, 1090], [830, 1040]].forEach(([x, y], i) => { dotPerson(x, y + 40, 170, i % 2 ? D_L : D_G); const e = pop(t, a + 0.2 + i * 0.35, 0.3); if (e <= 0) return; xf(x + 95, y - 100, clamp(e), 0, () => { fillRR(x + 15, y - 165, 170, 130, 48, D_W); poly([[x + 50, y - 50], [x + 25, y + 0], [x + 95, y - 40]], D_W); pizza(x + 100, y - 100, 46, i); }); });
      dStamp('STILL TALKING', CX, 1320, t, ch(L, 3) - 0.1, 88, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dmsg', 0.18]], draw(t, a, c, L) {
      dHead('YOUR CHAIR'); ground();
      fillRR(150, 760, 90, 260, 36, D_G); fillRR(180, 940, 330, 100, 34, D_L); fillRR(460, 900, 80, 60, 20, D_G); fillRR(320, 1035, 60, 130, 14, D_G); fillRR(220, 1155, 260, 60, 26, D_W); fillRR(165, 700, 62, 70, 24, D_L);
      const e = pop(t, ch(L, 2) - 0.1, 0.4); if (e > 0) xf(760, 720, clamp(e), 0, () => { fillRR(560, 520, 440, 210, 56, D_W); poly([[640, 715], [600, 800], [720, 725]], D_W); text('Chair’s open', 780, 592, 52, 800, '#000', 'center', 0); text('Thursday.', 780, 662, 52, 800, '#000', 'center', 0); });
      dStamp(t > ch(L, 2) - 0.1 ? 'SEND THE TEXT' : 'A REASON', CX, 1320, t, t > ch(L, 2) - 0.1 ? ch(L, 2) - 0.1 : ch(L, 1) - 0.1, 86, -0.04);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Andre', 93], ['Nia', 85], ['Marcus', 43], ['Leo', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'bookit', who: 'Marcus', scenes: S };
})();
