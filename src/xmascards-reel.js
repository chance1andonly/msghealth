// MsgHealth · Phillip Kunz's 1974 Christmas card experiment (NPR: about 600 names from town directories, 200+ replies, some 3-4 pages, cards for years).
// Shared by xmascards (male) and xmascardsf (female voice), E-voice-01.
(() => {
  const mail = (x, y, s, rot = 0, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); fillRR(-75 * s, -48 * s, 150 * s, 96 * s, 8, col); line(-70 * s, -42 * s, 0, 8 * s, '#000', 5 * s); line(0, 8 * s, 70 * s, -42 * s, '#000', 5 * s); ctx.restore(); };
  const rain = (t, n, vy, y0 = 380, y1 = 1180) => { for (let i = 0; i < n; i++) { const sp = vy * (0.7 + hash(i + 4) * 0.7), y = y0 + ((hash(i + 20) * (y1 - y0) + t * sp) % (y1 - y0)); mail(110 + hash(i) * 860, y, 0.55 + hash(i + 8) * 0.45, Math.sin(t * 2 + i) * 0.4, i % 3 ? D_L : D_W); } };
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, at === a + 0.15 && a < 0.5 ? -0.4 : at, 72, -0.04); };
  const mailbox = (x, y, s, open) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-14, 0, 28, 210, 6, D_G); fillRR(-150, -150, 300, 170, 70, D_L); fillRR(-150, -60, 300, 80, 10, D_L); fillRR(-130, -110, 120, 110, 14, open ? '#000' : D_D); fillRR(112, -230, 14, 130, 4, D_W); fillRR(126, -230, 70, 46, 4, D_W); ctx.restore(); };
  const family = (x, y, k = 1) => { fillRR(x - 190 * k, y - 140 * k, 380 * k, 250 * k, 12, '#000'); dMan(x - 100 * k, y + 95 * k, 190 * k, D_W); dMan(x, y + 95 * k, 175 * k, D_L); dMan(x + 90 * k, y + 95 * k, 120 * k, D_G); dMan(x + 150 * k, y + 95 * k, 95 * k, D_L); };
  const S = [
    { type: 'art', sfx: [[1, 'dwhooshsoft', 0.2]], draw(t, a, c, L) {
      dHead('A TOTAL STRANGER');
      rain(t + 1.3, 16, 230);
      dMan(CX, 1190, 430, D_W, { arms: 'up', run: t * 3 });
      for (let i = 0; i < 14; i++) mail(150 + i * 62 + hash(i) * 30, 1195 - hash(i + 2) * 90 * clamp(0.4 + t / 2), 0.9, (hash(i + 5) - 0.5) * 1.2, i % 2 ? D_L : D_W);
      stamp(t, a, [['200 STRANGERS'], ['WROTE BACK', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[2, 'dcount', 0.14]], draw(t, a, c, L) {
      dHead('1974');
      fillRR(120, 420, 840, 700, 20, D_L); line(CX, 440, CX, 1100, D_G, 6);
      for (let col = 0; col < 2; col++) for (let r = 0; r < 12; r++) { const x = 165 + col * 420, y = 480 + r * 52; fillRR(x, y, 190 + hash(r + col * 20) * 130, 14, 7, D_D); if ((r * 3 + col * 5) % 4 === 1) { const k = clamp((t - (a + 0.2 + (r + col * 6) * 0.09)) / 0.2); if (k > 0) { ctx.save(); ctx.globalAlpha *= k; strokeRR(x - 18, y - 18, 360, 50, 25, '#000', 7); ctx.restore(); } } }
      stamp(t, a, [['A PROFESSOR'], ['600 RANDOM NAMES', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[1, 'dwhooshsoft', 0.2]], draw(t, a, c, L) {
      dHead('TO EVERY ONE');
      fillRR(190, 440, 700, 520, 24, D_W); family(CX, 650, 1.15); text('MERRY CHRISTMAS', CX, 850, 56, 900, '#000', 'center', 0.04); text('love, Phil, Joyce & family', CX, 920, 36, 600, D_D, 'center', 0);
      const p = ease.in(seg(t, ch(L, 2), ch(L, 2) + 0.9)); mailbox(CX, 1160, 0.7, p > 0.1); mail(lerp(150, CX - 50, p), lerp(1060, 1112, p), 1 - p * 0.45, p * 0.5);
      stamp(t, a, [['CHRISTMAS NOTE'], ['LIKE AN OLD FRIEND', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('THEN THE MAIL');
      fillRR(340, 410, 400, 330, 24, D_W); fillRR(340, 410, 400, 90, 24, D_D); text('DAY', CX, 462, 44, 900, D_W, 'center', 0.2); text('5', CX, 625, 200, 900, '#000', 'center', 0);
      mailbox(CX, 1060, 1.1, true);
      const n = Math.floor(clamp((t - ch(L, 1)) / 1.8) * 15); for (let i = 0; i < n; i++) mail(CX - 170 + (i % 5) * 70 + hash(i) * 30, 1000 + Math.floor(i / 5) * 55 + hash(i + 9) * 20, 0.8, (hash(i + 3) - 0.5), i % 2 ? D_L : D_W);
      stamp(t, a, [['REPLIES LANDED'], ['15 AT A TIME', ch(L, 2)]]);
    } },
    { type: 'art', draw(t, a, c, L) {
      dHead('DEAR PHIL,');
      for (let p = 3; p >= 0; p--) { const k = pop(t, a + 0.1 + (3 - p) * 0.3, 0.3); if (k <= 0) continue; const x = 270 + p * 150, y = 720 + p * 18; xf(x, y, clamp(k), (p - 1.5) * 0.06, () => { fillRR(x - 180, y - 300, 360, 600, 10, D_W); strokeRR(x - 180, y - 300, 360, 600, 10, '#000', 6); for (let r = 0; r < 11; r++) fillRR(x - 150, y - 240 + r * 46, 300 - hash(r + p * 13) * 120, 11, 5, D_G); }); }
      stamp(t, a, [['3 AND 4 PAGES'], ['FROM STRANGERS', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('THE COUNT');
      rain(t, 9, 110, 930, 1200);
      dBig('200+', 600, t, a + 0.1, 330);
      withFade(dIn(t, a + 0.5), () => text('REPLIES', CX, 810, 70, 900, D_L, 'center', 0.2));
      stamp(t, a, [['MORE THAN 200'], ['FOR YEARS', ch(L, 2)]]);
    } },
    { type: 'art', sfx: [[1, 'dknock', 0.16]], draw(t, a, c, L) {
      dHead('NOW YOUR LIST');
      for (let i = 0; i < 12; i++) { const x = 215 + (i % 4) * 217, y = 640 + Math.floor(i / 4) * 250, k = pop(t, a + 0.05 + i * 0.05, 0.3); if (k <= 0) continue; xf(x, y - 80, clamp(k), 0, () => dMan(x, y, 190, i % 3 === 1 ? D_D : D_W)); if (i % 3 === 1) { const m = clamp((t - (ch(L, 1) + i * 0.08)) / 0.25); if (m > 0) mail(x + 40, y - 190, 0.55 * m, -0.2); } }
      stamp(t, a, [['THEY KNOW YOU'], ['REACH OUT FIRST', ch(L, 2)]]);
    } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 91], ['Andre', 84], ['Marcus', 42], ['Nia', 30]], msg: ['Been a minute.', 'Holiday cut Friday?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: window.REEL_NAME || 'xmascards', who: 'Marcus', scenes: S };
})();
