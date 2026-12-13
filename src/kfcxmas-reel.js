// MsgHealth · kfcxmas · Japan's Christmas fried chicken: 1974 "Kentucky for Christmas" campaign, about 3.6M families (BBC via SCMP), order ahead (Smithsonian, AP/Fortune). Generic bucket and figures: no logo, stripes or mascot.
(() => {
  const INK = '#000';
  const ground = (y = 1100) => line(0, y, W, y, D_W, 6);
  const drum = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); line(0, 20, 0, 120, D_W, 26); circle(-16, 128, 18, D_W); circle(16, 128, 18, D_W); ctx.beginPath(); ctx.ellipse(0, -30, 58, 82, 0, 0, Math.PI * 2); ctx.fillStyle = D_L; ctx.fill(); ctx.strokeStyle = D_D; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); };
  const bucket = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); drum(-100, -300, 1, -0.45); drum(100, -300, 1, 0.45); drum(0, -340, 1.1, 0.05); poly([[-200, -270], [200, -270], [150, 0], [-150, 0]], D_W); fillRR(-215, -295, 430, 46, 16, D_W); strokeRR(-215, -295, 430, 46, 16, INK, 6); text('CHICKEN', 0, -130, 66, 900, INK, 'center', 0.1); ctx.restore(); };
  const tree = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); [[0, -330, 90], [0, -240, 130], [0, -140, 170]].forEach(([, yy, w]) => poly([[-w, yy + 90], [w, yy + 90], [0, yy - 50]], D_D)); fillRR(-25, -50, 50, 50, 6, D_G); ctx.restore(); };
  const snow = (t) => dDust(t, 40, 380, 1000, 760, 46, 0.6, 60);
  const cal = (y, marked, label) => { fillRR(160, y, 760, 600, 30, '#fff'); fillRR(160, y, 760, 110, 30, D_D); text(label, CX, y + 58, 56, 900, D_W, 'center', 0.1); for (let i = 0; i < 28; i++) { const x = 200 + (i % 7) * 102, yy = y + 140 + Math.floor(i / 7) * 108; strokeRR(x, yy, 80, 86, 10, INK, 4); text(String(i + 1), x + 40, yy + 45, 32, 800, INK, 'center', 0); if (marked.includes(i + 1)) { ring(x + 40, yy + 43, 56, INK, 12); } } };
  const S = [
    { type: 'art', sfx: [[2, 'dimpact2', 0.2]], draw(t, a) { dHead('CHRISTMAS IN JAPAN'); snow(t); ground(1150); tree(190, 1150, 1.1); tree(890, 1150, 0.9); const k = ease.back(seg(t, a, a + 0.45)); bucket(CX, 1150, 1.25 + 0.15 * (1 - k)); } },
    { type: 'art', sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) { dHead('THE FIRST CAMPAIGN'); snow(t); dBig('1974', 680, t, a, 300); dStamp('KENTUCKY', CX, 960, t, ch(L, 2), 100, -0.04); dStamp('FOR CHRISTMAS', CX, 1120, t, ch(L, 3), 76, 0.03, true); } },
    { type: 'art', sfx: [[3, 'dimpact', 0.18]], draw(t, a, c, L) { dHead('AS THE COMPANY TELLS IT'); ground(1100); dMan(260, 1100, 420); tree(880, 1100, 1.2); fillRR(330, 520, 420, 220, 40, '#fff'); poly([[380, 735], [450, 735], [340, 800]], '#fff'); text('No turkey?', 540, 632, 62, 800, INK, 'center', 0); if (t > ch(L, 3)) bucket(590, 1100, 0.7); } },
    { type: 'art', sfx: [[2, 'dimpact', 0.2]], draw(t, a, c, L) { dHead('EVERY HOLIDAY SEASON'); for (let i = 0; i < 40; i++) { if (t > a + 0.15 + i * 0.04) bucket(150 + (i % 8) * 112, 560 + Math.floor(i / 8) * 115, 0.22); } dBig('3.5 MILLION', 1150, t, ch(L, 1), 150); dStamp('FAMILIES', CX, 1280, t, ch(L, 2), 62, -0.03, true); } },
    { type: 'art', sfx: [[4, 'dthud', 0.2]], draw(t, a, c, L) { dHead('NO ORDER?'); snow(t); ground(1100); for (let i = 0; i < 7; i++) { const x = 140 + i * 135; if (t > a + 0.2 + i * 0.14) dMan(x, 1100, 300 + (i % 2) * 30, i === 0 ? D_W : D_G); } dStamp('ORDER WEEKS AHEAD', CX, 560, t, ch(L, 1), 62, -0.04); dStamp('OR GET IN LINE', CX, 1210, t, ch(L, 4), 72, 0.03, true); } },
    { type: 'art', sfx: [[2, 'dimpact2', 0.2]], draw(t, a, c, L) { dHead('THE SMART PART'); cal(440, t > ch(L, 2) ? [24] : [], 'DECEMBER'); dStamp('SPOT TAKEN', CX, 1200, t, ch(L, 3), 90, -0.05, true); } },
    { type: 'art', sfx: [[2, 'dthud', 0.18]], draw(t, a, c, L) { dHead('YOUR DECEMBER'); cal(440, [5, 12, 19, 23].filter((_, i) => t > ch(L, 0) + i * 0.3), 'YOUR CHAIR'); dStamp('ALREADY BOOKED', CX, 1200, t, ch(L, 2), 72, 0.04, false); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 91], ['Andre', 80], ['Mike', 45], ['Chris', 30]], msg: ['December is filling up.', 'Want your usual spot?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'kfcxmas', who: 'Mike', scenes: S };
})();
