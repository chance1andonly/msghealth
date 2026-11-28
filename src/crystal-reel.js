// MsgHealth · crystal (2013-2016: Kevin Strahle drinks a 20-year-old Crystal Pepsi on camera, campaigns, Pepsi brings it back) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos.
(() => {
  // a clear soda bottle standing on (x, y), about 150 wide and 460 tall at s = 1
  const bottle = (x, y, s = 1, rot = 0, label = true) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-72, 0); ctx.lineTo(-72, -270); ctx.quadraticCurveTo(-72, -325, -30, -355); ctx.lineTo(-30, -420); ctx.lineTo(30, -420); ctx.lineTo(30, -355); ctx.quadraticCurveTo(72, -325, 72, -270); ctx.lineTo(72, 0); ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.fill(); ctx.strokeStyle = D_W; ctx.lineWidth = 9; ctx.stroke(); fillRR(-36, -458, 72, 40, 8, D_L); line(-45, -250, -45, -190, 'rgba(255,255,255,0.8)', 12);
    if (label) { fillRR(-72, -178, 144, 100, 0, D_W); text('CLEAR', 0, -147, 36, 900, '#000', 'center', 0.06); text('COLA', 0, -106, 36, 900, '#000', 'center', 0.14); } ctx.restore(); };
  const barf = (t, x, y, a = 1) => withFade(a, () => { for (let i = 0; i < 44; i++) { const p = (t * 1.5 + hash(i)) % 1, px = x + p * (150 + hash(i + 3) * 190), py = y - p * 120 + p * p * 520; circle(px, Math.min(py, 1190), 8 + hash(i + 9) * 18, i % 3 ? D_G : D_L); } ellipse(x + 270, 1195, 150 * a, 26, D_G); });
  const mega = (x, y, s = 1, dir = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); poly([[0, -30], [150, -90], [150, 90], [0, 30]], D_W); fillRR(-50, -32, 60, 64, 14, D_L); line(-10, 30, 6, 100, D_L, 26); ctx.restore(); };
  const waves = (t, x, y, a0, a1) => { for (let i = 0; i < 3; i++) { const p = (t * 1.3 + i / 3) % 1; ctx.beginPath(); ctx.arc(x, y, 40 + p * 200, a0, a1); ctx.strokeStyle = `rgba(255,255,255,${1 - p})`; ctx.lineWidth = 12; ctx.stroke(); } };
  const sign = (x, y, lines, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); line(0, 0, 0, 230, D_G, 16); fillRR(-160, -150, 320, 180, 14, D_W); lines.forEach((l, i) => text(l, 0, -98 + i * 66, 54, 900, '#000', 'center', 0.02)); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[1, 'dimpact', 0.28], [3, 'punch', 0.28]], draw(t, a, c, L) {
      dHead('ON CAMERA · 2013');
      strokeRR(90, 600, 900, 640, 34, D_D, 8); circle(150, 655, 16, D_W); text('REC', 185, 658, 34, 900, D_W, 'left', 0.14);
      const sick = t > ch(L, 3) - 0.1;
      dMan(sick ? 370 : 360, 1200, 480, D_W, { rot: sick ? 0.22 : 0, arms: sick ? undefined : 'up' });
      if (!sick) bottle(660, 1195, 1.05, -0.06); else { bottle(190, 1195, 0.55, -0.5); barf(t - ch(L, 3), 480, 820, dIn(t, ch(L, 3) - 0.1, 0.2)); }
      dStamp('20 YEARS OLD', CX, 465, t, -0.4, 96, -0.05);
      dStamp('PUKED', CX, 1315, t, ch(L, 3), 100, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.2], [3, 'dthud', 0.26]], draw(t, a, c, L) {
      dHead('THE SODA'); line(0, 1220, W, 1220, D_D, 8);
      const dead = dIn(t, ch(L, 2) - 0.1, 0.4);
      withFade(1 - dead * 0.65, () => bottle(lerp(CX, 270, dead), 1215, 1.45));
      if (dead > 0) withFade(dead, () => { ctx.save(); ctx.translate(0, (1 - dead) * 120); fillRR(560, 680, 420, 535, 190, D_G); fillRR(560, 920, 420, 295, 0, D_G); text('R.I.P.', 770, 830, 100, 900, '#000', 'center', 0.04); text('CLEAR COLA', 770, 960, 48, 900, '#000', 'center', 0.06); text("THE '90s", 770, 1045, 52, 800, '#222', 'center', 0.08); ctx.restore(); });
      dStamp('CRYSTAL PEPSI', CX, 430, t, ch(L, 0) + 0.2, 88, -0.04, true);
      dStamp('DEAD', CX, 1320, t, ch(L, 2) + 0.15, 96, -0.06);
    } },
    { type: 'art', sfx: [[1, 'dcount', 0.18], [2, 'dimpact', 0.28]], draw(t, a, c, L) {
      dHead('THE VIDEO');
      fillRR(140, 430, 800, 450, 36, '#1d1d1d'); strokeRR(140, 430, 800, 450, 36, D_W, 7); circle(CX, 655, 110, D_W); poly([[505, 595], [505, 715], [615, 655]], '#000');
      const n = ease.out(seg(t, a + 0.1, ch(L, 1) + 0.9)), v = n >= 1 ? 11000000 : Math.round(11000000 * n / 250000) * 250000;
      fillRR(160, 825, 760, 20, 10, '#333'); fillRR(160, 825, 760 * n, 20, 10, D_W);
      dNum(v.toLocaleString() + (n >= 1 ? '+' : ''), 1050, 150);
      withFade(dIn(t, ch(L, 1) - 0.1), () => text('VIEWS', CX, 1170, 64, 900, D_L, 'center', 0.2));
      dStamp('BARF VIDEO', CX, 1320, t, ch(L, 2) - 0.05, 88, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dimpact', 0.28], [3, 'whoosh', 0.2]], draw(t, a, c, L) {
      dHead('2015'); line(0, 1220, W, 1220, D_D, 8);
      dMan(330, 1218, 540, D_W); mega(435, 800, 1.15); waves(t, 620, 800, -0.65, 0.65);
      const k = pop(t, ch(L, 3) - 0.15, 0.35); if (k > 0) xf(800, 1000, clamp(k), 0, () => sign(800, 990, ['BRING IT', 'BACK'], 0.08));
      dStamp('WAR', CX, 460, t, ch(L, 1) + 0.1, 150, -0.08);
      dStamp('HE WANTS IT BACK', CX, 1320, t, ch(L, 3) + 0.15, 66, -0.04, true);
    } },
    { type: 'art', sfx: [[2, 'dtype', 0.18], [3, 'dcount', 0.18], [4, 'dding', 0.22]], draw(t, a, c, L) {
      dHead('THE CAMPAIGN');
      const h = pop(t, a - 0.05, 0.35); if (h > 0) xf(CX, 460, clamp(h), -0, () => { fillRR(80, 405, 920, 120, 60, D_W); text('#BringBackCrystalPepsi', CX, 468, fit('#BringBackCrystalPepsi', 66, 840, 900), 900, '#000', 'center', 0); });
      const k = pop(t, ch(L, 1) - 0.15, 0.35); if (k > 0) xf(CX, 900, clamp(k), 0, () => { ctx.save(); ctx.translate(CX, 900); ctx.rotate(-0.02); fillRR(-330, -320, 660, 640, 18, '#ededed'); text('PETITION', 0, -240, 70, 900, '#000', 'center', 0.12);
        const m = Math.floor(dIn(t, ch(L, 1), 2.4) * 6); for (let i = 0; i < 6; i++) { const y = -150 + i * 46; line(-270, y + 18, 270, y + 18, '#aaa', 4); if (i < m) { ctx.beginPath(); for (let j = 0; j <= 18; j++) { const px = -250 + j * 17, py = y + Math.sin(j * 1.9 + i * 3) * 13 * hash(i * 19 + j); j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.strokeStyle = '#111'; ctx.lineWidth = 5; ctx.stroke(); } }
        const n = ease.out(seg(t, ch(L, 2) - 0.2, ch(L, 3) - 0.1)); if (n > 0) { fillRR(-280, 140, 560, 160, 20, '#000'); dNum((n >= 1 ? 35000 : Math.round(35000 * n / 500) * 500).toLocaleString(), 222, 110, D_W, 0); } ctx.restore(); });
      dStamp('ALMOST 35,000', CX, 1320, t, ch(L, 2) + 0.2, 78, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dmsg', 0.22], [2, 'dshutter', 0.16], [4, 'dimpact', 0.26]], draw(t, a, c, L) {
      dHead('JUNE 2015');
      const open = ease.inOut(seg(t, ch(L, 2) - 0.15, ch(L, 2) + 0.35)), ex = 200, ey = 790, ew = 680, eh = 420;
      fillRR(ex, ey, ew, eh, 16, '#9a9a9a');
      if (open > 0) { const y = lerp(840, 470, open); fillRR(260, y, 560, 520, 14, D_W); text('FROM: PEPSI', CX, y + 85, 66, 900, '#000', 'center', 0.04); for (let i = 0; i < 4; i++) fillRR(320, y + 170 + i * 56, i % 2 ? 330 : 440, 18, 9, '#bbb'); }
      poly([[ex, ey + 50], [CX, ey + 280], [ex + ew, ey + 50], [ex + ew, ey + eh], [ex, ey + eh]], D_L); line(ex, ey + 50, CX, ey + 280, '#777', 6); line(CX, ey + 280, ex + ew, ey + 50, '#777', 6);
      dStamp('HE WON', CX, 1320, t, ch(L, 4) - 0.05, 112, -0.07);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.2], [2, 'dimpact', 0.26]], draw(t, a, c, L) {
      dHead('2016');
      for (let r = 0; r < 3; r++) { const y = 660 + r * 270; fillRR(80, y, 920, 26, 8, D_G); for (let i = 0; i < 7; i++) { const e = pop(t, a + 0.05 + (r * 7 + i) * 0.055, 0.22); if (e > 0) bottle(160 + i * 126, y - 2, 0.46 * clamp(e, 0, 1.12), 0, true); } }
      dStamp('BACK ON SHELVES', CX, 1320, t, ch(L, 2) - 0.05, 72, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dhit', 0.2], [3, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('PLOT TWIST'); line(0, 1220, W, 1220, D_D, 8);
      for (let r = 0; r < 3; r++) { const y = 680 + r * 255; fillRR(520, y, 500, 24, 8, D_G); for (let i = 0; i < 4; i++) if (t > a + 0.2 + (r * 4 + i) * 0.17) bottle(590 + i * 120, y - 2, 0.43); }
      const reach = Math.sin(t * 5) * 0.12; dMan(290, 1218, 520, D_W, { rot: reach * 0.4 }); poly([[247, 900], [333, 900], [345, 1060], [235, 1060]], D_G); bottle(455 + reach * 120, 920, 0.45, 0.1);
      dStamp('FORMER EMPLOYEE', CX, 460, t, ch(L, 2) - 0.05, 72, -0.05);
      dStamp('STOCKED SHELVES', CX, 1320, t, ch(L, 3), 70, -0.04, true);
    } },
    { type: 'art', sfx: [[2, 'dhit', 0.2], [4, 'dglitch', 0.18]], draw(t, a, c, L) {
      dHead('THE CATCH'); line(0, 1200, W, 1200, D_D, 8);
      const quiet = dIn(t, ch(L, 3) - 0.1, 0.35);
      withFade(1 - quiet * 0.7, () => { dMan(240, 1198, 420, D_W, { arms: 'up', run: t * 6 }); mega(330, 850, 0.8); waves(t, 460, 850, -0.7, 0.7); });
      if (quiet > 0) { fillRR(760, 700, 250, 498, 8, '#262626'); strokeRR(760, 700, 250, 498, 8, D_W, 8); const go = seg(t, ch(L, 3), a + 4.2); withFade(quiet * (1 - seg(go, 0.7, 1)), () => dMan(lerp(600, 880, go), 1198, 380, D_G, { run: t * 7 })); text('EXIT', 885, 660, 56, 900, D_W, 'center', 0.2); }
      dStamp('HE YELLED', CX, 470, t, ch(L, 2) - 0.05, 96, -0.05);
      dStamp('YOURS JUST LEAVE', CX, 1320, t, ch(L, 4) - 0.1, 70, -0.04);
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.22]], msg: ['Been a while.', 'Want your usual spot?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'crystal', who: 'Marcus', scenes: S };
})();
