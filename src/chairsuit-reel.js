// MsgHealth · chairsuit · ORIGINAL FICTION (labelled on screen): an empty chair takes its owner to court over a regular who stopped coming.
(() => {
  const chair = (x, y, s, col = '#fff') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); // armchair, feet at 0
    fillRR(-130, -520, 260, 290, 60, col); fillRR(-170, -250, 340, 90, 30, col); fillRR(-200, -350, 60, 130, 24, col); fillRR(140, -350, 60, 130, 24, col);
    fillRR(-28, -165, 56, 110, 10, col); fillRR(-150, -60, 300, 40, 20, col); ctx.restore(); };
  const bench = (y) => { fillRR(160, y, 760, 260, 16, '#161616'); strokeRR(160, y, 760, 260, 16, '#fff', 7); fillRR(120, y - 40, 840, 46, 10, '#fff'); };
  const gavel = (x, y, t, at) => { const k = ease.quint(seg(t, at, at + 0.22)); ctx.save(); ctx.translate(x, y); ctx.rotate(-0.9 + 0.9 * k); line(0, 0, -200, 0, '#fff', 30); fillRR(-270, -90, 100, 180, 22, '#fff'); ctx.restore(); };
  const HEAD = 'CHAIR v. OWNER  ·  MADE UP';
  const calendar = (t, a, n) => { for (let i = 0; i < n; i++) { const x = 180 + (i % 3) * 270, y = 440 + Math.floor(i / 3) * 250, k = pop(t, a + i * 0.14, 0.25); if (k <= 0) continue; xf(x + 90, y + 100, clamp(k), 0, () => { fillRR(x, y, 180, 200, 18, '#fff'); fillRR(x, y, 180, 50, 18, '#8c8c8c'); text('FRI', x + 90, y + 27, 30, 900, '#000', 'center'); line(x + 45, y + 85, x + 135, y + 170, '#000', 12); line(x + 135, y + 85, x + 45, y + 170, '#000', 12); }); } };
  const art = (draw, sfx) => ({ type: 'art', sfx: sfx || [], draw });
  const S = [
    art((t, a, c, L) => { dHead(HEAD); const sh = t < 1 ? Math.sin(t * 30) * 0.07 * (1 - t) : 0; ctx.save(); ctx.translate(CX, 1040); ctx.rotate(sh); ctx.translate(-CX, -1040); chair(CX, 1070, 0.98); ctx.restore(); bench(1100); gavel(1040, 1000, t, 0.35); dStamp('LAWSUIT', CX, 450, t, -0.2, 96, -0.06, true); }, [[1, 'dthud', 0.25]]),
    art((t, a, c, L) => { dHead(HEAD); chair(CX, 1240, 1.0); dMan(CX, 1010, 330, '#8c8c8c', { arms: 'down' }); text('THE CHAIR TESTIFIES', CX, 440, 56, 900, '#fff', 'center', 0.1); dStamp('6 YEARS', CX, 1310, t, ch(L, 3), 72, -0.04, true); }),
    art((t, a, c, L) => { dHead(HEAD); chair(CX, 1240, 1.0); const k = seg(t, ch(L, 1), ch(L, 1) + 0.4); withFade(1 - k, () => dMan(CX, 1010, 330, '#8c8c8c', { arms: 'down' })); dStamp('OWNER DID NOTHING', CX, 470, t, ch(L, 3), 60, -0.04, true); }, [[1, 'dglitch', 0.16]]),
    art((t, a, c, L) => { dHead(HEAD); dBig('?', 650, t, a, 420); bench(1100); gavel(760, 990, t, a + 0.1); }, [[0, 'dthud', 0.18]]),
    art((t, a, c, L) => { dHead('EXHIBIT A'); calendar(t, a + 0.3, 9); dStamp('"PROBABLY BUSY"', CX, 1260, t, ch(L, 1), 66, -0.04, true); }, [[2, 'dmsg', 0.18]]),
    art((t, a, c, L) => { dHead('THE DEFENSE'); dMan(CX, 1100, 560, '#fff', { arms: 'up', run: 0 }); dStamp('NEVER COMPLAINED', CX, 1270, t, ch(L, 1), 64, 0.04, true); }),
    art((t, a, c, L) => { dHead('SURPRISE WITNESS'); for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) { const me = r === 0 && i === 2; dMan(200 + i * 230, 640 + r * 280, 210, me && t > ch(L, 2) ? '#fff' : '#4a4a4a', { arms: me && t > ch(L, 2) ? 'up' : 'down' }); } dStamp('DEVON', 660, 370, t, ch(L, 3), 64, -0.05, false); }, [[0, 'dimpact', 0.18]]),
    art((t, a, c, L) => { dHead(HEAD); bench(1100); gavel(760, 990, t, a + 0.05); B_words(['WHY DID', 'YOU LEAVE?'], 520, t, a); }),
    art((t, a, c, L) => { dHead('DEVON'); dMan(CX, 960, 440, '#fff', { arms: 'down' }); dStamp('"I DIDN\'T LEAVE."', CX, 1070, t, ch(L, 0), 66, -0.03, true); dStamp('NOBODY TEXTED', CX, 1240, t, ch(L, 2), 70, 0.04, false); }, [[2, 'dmsg', 0.2]]),
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 94], ['Andre', 82], ['Devon', 41], ['Chris', 27]], msg: ['Devon, it has been a while.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
    art((t, a, c, L) => { dHead('VERDICT'); chair(CX, 1070, 0.98); bench(1100); gavel(1040, 1000, t, a + 0.1); dStamp('TEXT HIM FIRST', CX, 450, t, ch(L, 0), 76, -0.05, true); }, [[0, 'dthud', 0.22]]),
  ];
  function B_words(rows, y, t, at) { rows.forEach((r, i) => withFade(Math.max(0.001, dIn(t, at + i * 0.15, 0.25)), () => text(r, CX, y + i * 150, 120, 900, '#fff', 'center', 0.02))); }
  window.REEL = { name: 'chairsuit', who: 'Devon', scenes: S };
})();
