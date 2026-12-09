// MsgHealth · joshie · hotel + stuffed giraffe (Ritz-Carlton Amelia Island 2012; Gadling, Jack Morton) · black/white illustrated
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const giraffe = (x, y, s = 1, o = {}) => { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    for (const lx of [-80, -35, 35, 80]) { fillRR(lx - 17, -120, 34, 120, 16, D_L); fillRR(lx - 17, -28, 34, 28, 10, D_D); }
    fillRR(-120, -220, 240, 130, 64, D_L); line(60, -180, 120, -440, D_L, 62); ellipse(135, -465, 82, 56, D_L); ellipse(190, -450, 40, 32, D_W);
    line(105, -505, 95, -565, D_L, 18); line(150, -510, 155, -570, D_L, 18); circle(95, -568, 16, D_D); circle(155, -573, 16, D_D);
    ellipse(70, -500, 34, 15, D_G); for (const [px, py, r] of [[-60, -170, 28], [10, -140, 24], [55, -190, 22], [82, -265, 18], [100, -345, 17]]) circle(px, py, r, D_G);
    line(-118, -170, -165, -115, D_L, 14); circle(-168, -108, 17, D_D);
    if (o.cuke) { for (const ex of [118, 165]) { circle(ex, -478, 23, D_W); ring(ex, -478, 23, '#222', 7); for (let i = 0; i < 5; i++) circle(ex + Math.cos(i * 1.26) * 9, -478 + Math.sin(i * 1.26) * 9, 3, '#555'); } }
    else { circle(125, -480, 10, '#000'); circle(165, -482, 10, '#000'); }
    if (o.badge) { fillRR(40, -215, 76, 96, 8, D_W); strokeRR(40, -215, 76, 96, 8, '#000', 6); circle(78, -185, 15, '#000'); text('SECURITY', 78, -140, 13, 900, '#000', 'center', 0.02); }
    ctx.restore(); };
  const lounger = (x, y) => { line(x - 280, y - 90, x + 200, y - 90, D_W, 40); line(x + 190, y - 90, x + 320, y - 280, D_W, 40); line(x - 240, y - 80, x - 260, y, D_G, 20); line(x + 170, y - 80, x + 190, y, D_G, 20); };
  const pool = (t, y) => { fillRR(60, y, 960, 250, 40, D_D); for (let i = 0; i < 4; i++) { ctx.beginPath(); for (let x = 90; x < 990; x += 20) { const yy = y + 45 + i * 52 + Math.sin(x / 50 + t * 3 + i) * 9; x === 90 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.strokeStyle = D_L; ctx.lineWidth = 7; ctx.stroke(); } };
  const steam = (t, x, y) => { for (let i = 0; i < 3; i++) { const p = (t * 0.55 + i / 3) % 1; circle(x + i * 60 + Math.sin(t * 2 + i) * 15, y - p * 160, 18 + p * 22, `rgba(255,255,255,${0.35 * (1 - p)})`); } };
  const photo = (x, y, rot, label, o) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); fillRR(-190, -210, 380, 440, 12, D_W); fillRR(-165, -185, 330, 320, 6, D_D); giraffe(-15, 128, 0.46, o); text(label, 0, 182, 46, 900, '#000', 'center', 0.05); ctx.restore(); };
  const S = [
    { type: 'art', step: 1, sfx: [[1, 'dding', 0.15]], draw(t, a, c, L) {
      dHead('A TRUE STORY'); ground(); lounger(520, 1210); giraffe(500 + Math.sin(t * 3) * 12, 1110, 1.25, { cuke: true }); steam(t, 130, 760);
      dStamp('SPA DAY', CX, 1320, t, a + 0.1, 84, -0.05);
    } },
    { type: 'art', step: 1, sfx: [[1, 'dthud', 0.12]], draw(t, a, c, L) {
      dHead('AMELIA ISLAND, FLORIDA'); ground(); fillRR(140, 900, 800, 150, 40, D_G); fillRR(130, 1040, 820, 120, 30, D_W); fillRR(170, 860, 220, 120, 50, D_L); giraffe(640, 1060, 0.85);
      dMan(180 + 900 * seg(t, ch(L, 2), ch(L, 2) + 2), 1218, 300, D_L, { run: t * 12 });
      dStamp('LEFT BEHIND', CX, 560, t, ch(L, 2) - 0.05, 92, -0.04, true);
    } },
    { type: 'art', step: 2, sfx: [[2, 'dmsg', 0.1]], draw(t, a, c, L) {
      dHead('BACK HOME'); ground(); dMan(320, 1218, 520, D_W); dMan(700, 1218, 290, D_L);
      fillRR(250, 420, 600, 180, 40, D_W); poly([[360, 590], [440, 590], [350, 670]], D_W); text("HE'S ON", 550, 478, 52, 900, '#000', 'center', 0.03); text('VACATION', 550, 548, 62, 900, '#000', 'center', 0.03);
      dStamp('A SMALL LIE', CX, 1320, t, ch(L, 1) - 0.05, 72, -0.04);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dknock', 0.15], [3, 'dding', 0.15]], draw(t, a, c, L) {
      dHead('THE PHONE RINGS'); const k = t < ch(L, 2) ? Math.sin(t * 40) * 0.05 : 0;
      ctx.save(); ctx.translate(CX, 640); ctx.rotate(k); fillRR(-150, -250, 300, 500, 46, D_W); fillRR(-132, -220, 264, 440, 26, '#000'); text('THE', 0, -50, 54, 900, '#fff', 'center', 0.08); text('HOTEL', 0, 30, 70, 900, '#fff', 'center', 0.06); ctx.restore();
      pool(t, 1060); dStamp('ONE PHOTO?', CX, 1000, t, ch(L, 3) - 0.1, 84, -0.04);
    } },
    { type: 'art', step: 3, sfx: [[2, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('WHAT THE MAIL BROUGHT'); const o = t >= ch(L, 2) - 0.05 ? ease.out(seg(t, ch(L, 2), ch(L, 2) + 0.4)) : 0;
      if (o < 0.5) photo(CX, 750, -0.06, '1 PHOTO?', {});
      else { fillRR(110, 480, 430, 640, 14, D_W); fillRR(540, 480, 430, 640, 14, D_L); line(540, 480, 540, 1120, '#000', 8); photo(325, 770, -0.07, 'THE SPA', { cuke: true }); photo(755, 810, 0.08, 'ON DUTY', { badge: true }); }
      dStamp('A WHOLE BOOK', CX, 1320, t, ch(L, 3) - 0.1, 76, -0.04, true);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dglitch', 0.15], [2, 'dglitch', 0.15], [3, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('THE PHOTOS');
      if (t < ch(L, 1)) { pool(t, 900); giraffe(500, 1050 + Math.sin(t * 3) * 10, 1.1); }
      else if (t < ch(L, 2)) { ground(); lounger(520, 1210); giraffe(500, 1110, 1.2, { cuke: true }); steam(t, 150, 760); }
      else { ground(); fillRR(620, 760, 380, 300, 20, D_D); for (let i = 0; i < 4; i++) fillRR(645 + (i % 2) * 170, 785 + Math.floor(i / 2) * 135, 150, 115, 8, i === Math.floor(t * 3) % 4 ? D_L : '#000'); fillRR(560, 1080, 460, 40, 10, D_W); giraffe(350, 1210, 1.2, { badge: true }); }
      dStamp(t < ch(L, 1) ? 'THE POOL' : t < ch(L, 2) ? 'THE SPA' : 'SECURITY DUTY', CX, 1320, t, a, 72, -0.04);
    } },
    { type: 'art', step: 4, sfx: [[2, 'dding', 0.15]], draw(t, a, c, L) {
      dHead('THE SAME GIRAFFE'); ground(); dNum('2012', 640, 260, '#fff'); giraffe(CX - 40, 1215, 0.8, { badge: true });
      dStamp('STILL BEING TOLD', CX, 1320, t, ch(L, 2) - 0.1, 66, -0.04, true);
    } },
    { type: 'art', step: 4, sfx: [[3, 'dcheck', 0.15]], draw(t, a, c, L) {
      dHead('SOMEONE REMEMBERED'); ground(); dMan(300, 1218, 330, D_L, { arms: 'up', run: t * 6 }); giraffe(680, 1215, 1.05, { cuke: t >= ch(L, 3) });
      dStamp('A KID WAS WAITING', CX, 520, t, ch(L, 2) - 0.1, 68, -0.04);
    } },
    { type: 'art', msg: ['Good seeing you.', 'Same time in 3 weeks?'], sfx: [[3, 'dmsg', 0.2]], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'joshie', who: 'Marcus', scenes: S };
})();
