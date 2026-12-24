// Clance · dinerseven · ORIGINAL FICTION (labelled on screen and in the script): a waitress keeps Seven Down blank. Plain drawings only.
(() => {
  const head = (s) => { dHead(s); text('MADE-UP STORY', CX, 390, 28, 800, D_G, 'center', 0.16); };
  const grid = (x0, y0, c, seven = true, fill = '') => { const rows = ['11111.11', '1..1..1.', '11111111', '1..1..1.', '..111111', '1..1....', '11111111']; rows.forEach((r, j) => [...r].forEach((v, i) => { if (v !== '1') return; const sv = seven && i === 3 && j >= 1; fillRR(x0 + i * c, y0 + j * c, c - 6, c - 6, 8, sv ? '#ff7a45' : '#efeeea'); if (!sv && hash(i * 7 + j) > 0.35) text('ABCDEFGHIKLMNOPRSTUW'[Math.floor(hash(i + j * 11) * 20)], x0 + i * c + c / 2 - 3, y0 + j * c + c / 2 - 1, c * 0.55, 800, '#141414', 'center', 0); if (sv && fill && fill[j - 1]) text(fill[j - 1], x0 + i * c + c / 2 - 3, y0 + j * c + c / 2 - 1, c * 0.55, 900, '#141414', 'center', 0); })); };
  const paper = (t, y = 500, fill = '') => { fillRR(130, y, 820, 760, 26, 'rgba(255,255,255,0.08)'); grid(180, y + 60 + Math.sin(t * 2) * 5, 90, true, fill); };
  const pen = (x, y, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); fillRR(-18, -170, 36, 280, 14, D_W); poly([[-18, 110], [18, 110], [0, 160]], D_L); fillRR(-18, -150, 36, 34, 6, '#4a4a4a'); ctx.restore(); };
  const bubble = (y, lines, k) => { if (k <= 0) return; withFade(k, () => { fillRR(200, y, 750, 80 + lines.length * 72, 56, '#fff'); lines.forEach((l, i) => text(l, 255, y + 76 + i * 72, 52, 700, '#000', 'left', 0)); }); };
  const S = [
    { type: 'art', sfx: [[0, 'dglitch', 0.16]], draw(t, a, c, L) { head('HELD SINCE NOVEMBER'); paper(t); const d = Math.sin(t * 7) * 10; line(60, 790 + d, 1020, 790 - d, D_G, 18); line(60, 960 - d, 1020, 960 + d, D_G, 18); dStamp('HOSTAGE', CX, 1310, t, ch(L, 2), 84, -0.05, true); } },
    { type: 'art', draw(t, a, c, L) { head('7 DOWN'); paper(t); dStamp('6 WEEKS', CX, 1310, t, ch(L, 2), 80, -0.04, true); } },
    { type: 'art', draw(t, a, c, L) { head('EVERY TUESDAY'); fillRR(120, 950, 840, 60, 20, D_D); dMan(330, 1180, 520, D_L); dMan(750, 1180, 520, D_W, { arms: 'wave', run: t * 4 }); fillRR(430, 870, 220, 80, 12, '#efeeea'); pen(690, 760, 0.5 + Math.sin(t * 5) * 0.15); dStamp('TUESDAY', CX, 520, t, ch(L, 3), 90, -0.05, true); } },
    { type: 'art', draw(t, a, c, L) { head('THE BOOTH'); fillRR(200, 620, 680, 520, 60, D_D); fillRR(240, 700, 600, 260, 40, D_K); fillRR(330, 1040, 420, 50, 20, D_G); dStamp('NO WALT', CX, 830, t, ch(L, 1), 96, -0.06, true); dStamp('AGAIN', CX, 1250, t, ch(L, 2), 72, 0.05); } },
    { type: 'art', sfx: [[2, 'dding', 0.12]], draw(t, a, c, L) { head('HER CHOICE'); paper(t); pen(560 + Math.sin(t * 3) * 30, 700, 0.7); dStamp('SHE TEXTED', CX, 1300, t, ch(L, 2), 76, -0.04, true); } },
    { type: 'art', sfx: [[0, 'dmsg', 0.2]], draw(t, a, c, L) { head('THE TEXT'); bubble(560, ['Walt, seven down', 'is still yours.'], dIn(t, a + 0.1, 0.3)); dMan(540, 1300, 420, D_L); } },
    { type: 'art', sfx: [[1, 'dding', 0.14]], draw(t, a, c, L) { head('THAT FRIDAY'); paper(t, 480, t > ch(L, 2) ? 'FRIDAY' : ''); pen(720, 690 + Math.sin(t * 8) * 14, 0.6); dStamp('HE CAME IN', CX, 1310, t, ch(L, 1), 72, -0.05, true); } },
    { type: 'art', draw(t, a, c, L) { head('YOUR SHOP'); dMan(540, 1140, 500, D_W, { arms: t > ch(L, 1) ? 'wave' : 'down', run: t * 3 }); dStamp('MADE UP', CX, 520, t, ch(L, 0), 72, -0.05, true); dStamp('YOU KNOW ONE', CX, 1260, t, ch(L, 1), 66, -0.04, true); } },
    { type: 'art', noWhoosh: true, sfx: [[1, 'dmsg', 0.2]], rows: [['Ana', 91], ['Dev', 84], ['Walt', 33], ['Mo', 27]], msg: ['Walt, your Friday', 'spot is open.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
    { type: 'art', sfx: [[1, 'dglitch', 0.12]], draw(t, a, c, L) { head('WHO IS YOURS?'); paper(t); dStamp('STILL BLANK?', CX, 1300, t, ch(L, 1), 72, -0.04, true); } },
  ];
  window.REEL = { name: 'dinerseven', who: 'Walt', scenes: S };
})();
