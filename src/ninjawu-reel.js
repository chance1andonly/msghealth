// MsgHealth · ninjawu (Luka Apps, 7, lost the Jay minifigure, LEGO's Richard answered via Sensei Wu, January 2013: KSL, Gizmodo, IBTimes) · black/white story reel. Plain original drawings only: no brand figures or logos.
(() => {
  const ground = (y = 1220) => line(0, y, W, y, D_D, 8);

  const sensei = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-95, 40, 190, 230, 60, D_D); circle(0, -30, 92, D_L); poly([[-175, -78], [0, -215], [175, -78]], D_G); line(-175, -78, 175, -78, D_W, 14); poly([[-62, 8], [62, 8], [0, 190]], D_W); line(-52, -50, -16, -40, '#000', 12); line(16, -40, 52, -50, '#000', 12); circle(-30, -22, 9, '#000'); circle(30, -22, 9, '#000'); line(132, -40, 132, 270, D_L, 20); ctx.restore(); };
  const buddy = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-46, -190, 92, 82, 22, D_L); fillRR(-60, -108, 120, 105, 14, D_G); fillRR(-52, 0, 44, 85, 8, D_W); fillRR(8, 0, 44, 85, 8, D_W); circle(-17, -152, 8, '#000'); circle(17, -152, 8, '#000'); line(-18, -128, 18, -128, '#000', 7); line(-62, -95, -92, -30, D_W, 22); line(62, -95, 92, -30, D_W, 22); ctx.restore(); };
  const letter = (x, y, w, h, rot, lines) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); fillRR(-w / 2, -h / 2, w, h, 14, D_W); lines.forEach((s, i) => text(s, 0, -h / 2 + 90 + i * 74, fit(s, 50, w - 60), 800, '#000', 'center', 0)); ctx.restore(); };
  const S = [
    { type: 'art', step: 1, sfx: [[2, 'dding', 0.15]], draw(t, a, c, L) {
      dHead('A TRUE STORY'); ground(); sensei(720, 900 + Math.sin(t * 3) * 14, 1.2); dMan(290 + Math.sin(t * 2) * 10, 1218, 520, D_W, { arms: 'up', run: t * 3 });
      dStamp('MAY I?', 330, 520, t, -0.4, 92, -0.07); dStamp('A PLASTIC NINJA', CX, 1310, t, ch(L, 2), 68, 0.03, true);
    } },
    { type: 'art', step: 1, sfx: [[2, 'dding', 0.12]], draw(t, a, c, L) {
      dHead('AGE SEVEN'); ground(); dMan(300, 1218, 430, D_L, {}); const e = dIn(t, ch(L, 2) - 0.1);
      fillRR(520, 800, 430, 360, 24, D_D); fillRR(550, 830, 370, 300, 14, D_K); buddy(735, 1010, 1.0);
      if (e > 0) withFade(e, () => { for (let i = 0; i < 5; i++) { const x = 220 + i * 70, y = 560 - Math.sin(i + t * 2) * 16; fillRR(x - 55, y - 32, 110, 64, 10, D_L); text('$', x, y + 2, 44, 900, '#000', 'center', 0); } });
      dStamp('ALL OF IT', CX, 1310, t, ch(L, 2) + 0.2, 80, -0.04);
    } },
    { type: 'art', step: 2, sfx: [[2, 'dthud', 0.18]], draw(t, a, c, L) {
      dHead('THE SHOP'); ground(); const f = ease.in(seg(t, ch(L, 2), ch(L, 2) + 0.9));
      dMan(380, 1218, 600, D_L, { run: t * 4 }); buddy(lerp(450, 800, f), lerp(850, 1130, f), 0.7, f * 4.2);
      dStamp('JAY', 780, 560, t, ch(L, 0), 100, 0.06); dStamp('GONE', CX, 1315, t, ch(L, 3), 96, -0.04, true);
    } },
    { type: 'art', step: 2, sfx: [[1, 'dwhoosh', 0.16]], draw(t, a, c, L) {
      dHead('THE LETTER'); const e = dIn(t, a, 0.6);
      letter(CX, 820 + (1 - e) * 60, 800, 700, -0.02, ['Dear LEGO,', 'Jay fell out', 'of my coat.', '', 'I promise', 'never again.', '', 'Luka']);
      dStamp('NOW WHAT?', CX, 1305, t, ch(L, 3), 84, 0.03, true);
    } },
    { type: 'art', step: 3, sfx: [[1, 'dthud', 0.2]], draw(t, a, c, L) {
      dHead('EXPECTED'); letter(CX, 820, 760, 560, 0.025, ['Dear customer,', '', 'We regret to', 'inform you...', '', 'Policy 14-B']);
      dStamp('NO.', CX, 1000, t, ch(L, 1), 210, -0.18, true);
    } },
    { type: 'art', step: 3, sfx: [[3, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('ACTUAL REPLY'); const e = dIn(t, ch(L, 3) - 0.2);
      letter(CX, 580, 760, 300, -0.02, ['I told Sensei Wu', 'it was an accident.']);
      ground(); if (e > 0) withFade(e, () => sensei(CX, 960 + (1 - e) * 80, 1.05));
      dStamp('SIGNED: RICHARD', CX, 1310, t, ch(L, 1), 66, -0.03);
    } },
    { type: 'art', step: 4, sfx: [[1, 'dding', 0.2]], draw(t, a, c, L) {
      dHead('IN THE MAIL'); ground(); const e = dIn(t, ch(L, 1) - 0.1, 0.5), b = ch(L, 3);
      fillRR(260, 880, 560, 340, 20, D_G); poly([[260, 880], [160, 780], [440, 780], [540, 880]], D_D); poly([[820, 880], [920, 780], [640, 780], [540, 880]], D_D);
      if (e > 0) withFade(e, () => buddy(400, 800 - 90 * e, 1.25, -0.1));
      const k = dIn(t, b, 0.4); if (k > 0) withFade(k, () => { circle(700, 700 - 40 * k, 110, D_D); text('?', 700, 710 - 40 * k, 130, 900, D_W, 'center', 0); });
      dStamp('NEW JAY', CX, 1310, t, ch(L, 1) + 0.1, 90, -0.04, true);
    } },
    { type: 'art', step: 4, sfx: [[1, 'dding', 0.15], [3, 'dding', 0.15]], draw(t, a, c, L) {
      dHead('JANUARY 2013'); ground(); dMan(CX, 1218 - Math.abs(Math.sin((t - a) * 6)) * 90, 420, D_W, { arms: 'up', run: 0 });
      const n = Math.min(12, Math.floor(seg(t, ch(L, 2), ch(L, 2) + 1.4) * 12));
      for (let i = 0; i < n; i++) { const x = 130 + (i % 6) * 164, y = 480 + Math.floor(i / 6) * 190; dotPerson(x, y, 100, D_L); }
      dStamp('PASS IT ON', CX, 1315, t, ch(L, 3), 80, 0.03);
    } },
    { type: 'art', step: 4, sfx: [[1, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('YOUR PHONE'); fillRR(280, 400, 520, 900, 70, D_D); fillRR(305, 430, 470, 840, 48, D_K);
      const b = (y, w, x, s, k, inv) => { if (k > 0) withFade(k, () => { fillRR(x, y, w, 120, 46, inv ? D_W : D_D); text(s, x + w / 2, y + 62, 42, 800, inv ? '#000' : D_W, 'center', 0); }); };
      b(540, 400, 330, 'running late :(', dIn(t, a + 0.1)); b(700, 400, 350, 'no stress. come in.', dIn(t, ch(L, 2)), true);
      dStamp('NO NINJA NEEDED', CX, 1335, t, ch(L, 1), 56, -0.03);
    } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) {
      dHead('ONE INBOX');
      [['Marcus', 'can I move to 4?'], ['Priya', 'you open Friday?'], ['Jordan', 'bringing my son'], ['Ava', 'thank you!!']].forEach(([n, m], i) => { const k = dIn(t, a + 0.15 + i * 0.28); if (k <= 0) return; const y = 410 + i * 190; withFade(k, () => { fillRR(110 + (1 - k) * 100, y, 860, 160, 28, D_K); strokeRR(110 + (1 - k) * 100, y, 860, 160, 28, D_G, 3); dotPerson(200, y + 80, 90, D_W); text(n, 290, y + 56, 44, 800, D_W, 'left', 0); text(m, 290, y + 112, 38, 600, D_L, 'left', 0); }); });
      dStamp('ALL IN ONE PLACE', CX, 1280, t, ch(L, 3), 62, -0.03, true);
    } },
  ];
  window.REEL = { name: 'ninjawu', who: 'Marcus', scenes: S };
})();
