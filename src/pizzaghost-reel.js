// MsgHealth · pizzaghost · wild format: reply to a comment (no real user or business) · black/white illustrated
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);
  const ghost = (x, y, s, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, -250, 110, col); fillRR(-110, -250, 220, 200, 0, col); for (let i = 0; i < 4; i++) circle(-82 + i * 55, -52, 29, col); circle(-38, -270, 18, '#000'); circle(38, -270, 18, '#000'); ellipse(0, -215, 22, 30, '#000'); ctx.restore(); };
  const shop = (x, y, name) => { fillRR(x - 250, y - 520, 500, 520, 10, D_D); fillRR(x - 280, y - 570, 560, 100, 14, D_W); text(name, x, y - 518, 58, 900, '#000', 'center', 0.08); fillRR(x - 200, y - 420, 190, 190, 8, D_L); fillRR(x + 40, y - 360, 150, 360, 8, '#000'); };
  const slice = (x, y, s, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); poly([[-130, -110], [130, -110], [0, 190]], D_L); fillRR(-140, -145, 280, 50, 25, D_G); for (const [px, py] of [[-45, -50], [48, -35], [0, 45]]) circle(px, py, 30, D_D); ctx.restore(); };
  const comment = (y, k) => { if (k <= 0) return; withFade(clamp(k), () => { fillRR(90, y, 900, 260, 40, D_W); circle(185, y + 80, 42, D_G); text('REPLYING TO A COMMENT', 250, y + 82, 34, 800, '#555', 'left', 0.05); text('"They\'d tell me if', 140, y + 165, 54, 800, '#000', 'left', 0); text('they were leaving."', 140, y + 225, 54, 800, '#000', 'left', 0); }); };
  const S = [
    { type: 'art', sfx: [[1, 'dglitch', 0.15]], draw(t, a, c, L) {
      dHead('YES, YOU'); ground(); shop(640, 1218, 'PIZZA'); ghost(330 - 60 * t, 1190 + Math.sin(t * 5) * 20, 1.15); slice(900, 480 + Math.sin(t * 4) * 20, 0.7, t * 0.8);
      dStamp('NO GOODBYE', CX, 1320, t, ch(L, 2) - 0.1, 80, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dmsg', 0.15]], draw(t, a, c, L) {
      dHead('THE COMMENT'); ground(); comment(520, dIn(t, a)); dMan(CX, 1218, 340, D_W, { arms: t >= ch(L, 2) ? 'up' : 'down' });
    } },
    { type: 'art', sfx: [[1, 'dknock', 0.12], [3, 'dknock', 0.12]], draw(t, a, c, L) {
      dHead('QUICK QUESTION'); ground();
      if (t < ch(L, 3)) { fillRR(400, 450, 280, 420, 120, D_W); fillRR(450, 820, 70, 200, 34, D_W); fillRR(560, 820, 70, 200, 34, D_W); circle(480, 610, 18, '#000'); circle(600, 610, 18, '#000'); ellipse(540, 710, 55, 18, '#000'); dStamp('DID YOU CALL?', CX, 1320, t, ch(L, 1), 72, -0.04); }
      else { fillRR(230, 760, 620, 220, 50, D_W); fillRR(340, 640, 380, 180, 60, D_L); circle(350, 990, 70, D_G); circle(740, 990, 70, D_G); for (let i = 0; i < 14; i++) { const p = (t * 0.9 + hash(i)) % 1; circle(200 + hash(i + 20) * 680, 420 + p * 380, 12 + hash(i + 5) * 22, `rgba(255,255,255,${0.7 * (1 - p)})`); } dStamp('DID YOU EXPLAIN?', CX, 1320, t, ch(L, 3), 68, -0.04); }
    } },
    { type: 'art', sfx: [[3, 'dthud', 0.15]], draw(t, a, c, L) {
      dHead('THE BREAKUP TALK'); ground(); fillRR(560, 960, 380, 34, 14, D_W); line(750, 994, 750, 1215, D_G, 26);
      fillRR(680, 780, 140, 180, 20, D_W); ring(835, 860, 42, D_W, 20); for (let i = 0; i < 2; i++) { const p = (t * 0.7 + i / 2) % 1; circle(730 + i * 50 + Math.sin(t * 3 + i) * 10, 760 - p * 120, 14 + p * 14, `rgba(255,255,255,${0.4 * (1 - p)})`); }
      dMan(280, 1218, 460, D_W); dStamp("IT'S NOT YOU", CX, 520, t, ch(L, 2) - 0.05, 78, -0.04); dStamp("IT'S PARKING", CX, 1320, t, ch(L, 3) - 0.05, 78, 0.04, true);
    } },
    { type: 'art', sfx: [[3, 'dding', 0.12]], draw(t, a, c, L) {
      dHead('WHAT REALLY HAPPENED'); ground(); for (const [sx, n] of [[290, 'OLD'], [790, 'CLOSER']]) xf(sx, 1218, 0.8, 0, () => shop(sx, 1218, n)); const p = seg(t, a + 0.2, a + 2.6); dMan(300 + 520 * p, 1218, 240, D_W, { run: p < 1 ? t * 13 : 0 });
      dStamp('ONCE', CX, 470, t, ch(L, 2) - 0.05, 90, -0.05); dStamp('AGAIN', CX, 1320, t, ch(L, 3) - 0.05, 90, 0.04, true);
    } },
    { type: 'art', sfx: [[2, 'dding', 0.15]], draw(t, a, c, L) {
      dHead('THE WILD PART'); const b = 1 + Math.sin(t * 6) * 0.05; slice(CX, 760, 1.7 * b, Math.sin(t * 2) * 0.12); dStamp('STILL LIKE IT', CX, 1280, t, ch(L, 1), 80, -0.05);
    } },
    { type: 'art', sfx: [[1, 'dmsg', 0.2]], draw(t, a, c, L) {
      dHead('WHAT IF'); ground(); fillRR(130, 370, 820, 220, 44, D_W); text('Miss you.', 180, 455, 56, 800, '#000', 'left', 0); text('Friday slice?', 180, 535, 56, 800, '#000', 'left', 0);
      shop(760, 1218, 'PIZZA'); const p = seg(t, ch(L, 1), ch(L, 1) + 1.6); dMan(140 + 640 * p, 1218, 300, D_W, { run: p > 0 && p < 1 ? t * 13 : 0 });
    } },
    { type: 'art', sfx: [[2, 'dthud', 0.15]], draw(t, a, c, L) {
      dHead('SAME THING, YOUR SHOP'); ground();
      fillRR(380, 620, 100, 320, 36, D_W); fillRR(380, 820, 360, 90, 40, D_W); line(530, 910, 530, 1150, D_G, 50); fillRR(390, 1140, 290, 48, 18, D_G); line(700, 840, 810, 750, D_G, 30);
      ghost(900 + 40 * (t - a), 1150 + Math.sin(t * 5) * 14, 0.7, D_L); dStamp('NO GOODBYE', CX, 1320, t, ch(L, 2) - 0.1, 76, -0.05);
    } },
    { type: 'art', msg: ['Miss you in the chair.', 'Friday open?'], sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'pizzaghost', who: 'Marcus', scenes: S };
})();
