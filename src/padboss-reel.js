// MsgHealth · padboss · Bodyform's video reply to Richard Neill, October 2012 (The Drum 2012-10-16; Marketing Week; The Register
// 2012-10-24; HuffPost UK). Drawings are our own; no logo or likeness. Hooks tried: invented a boss to apologize to one man (used) /
// apologized with a fake CEO / a man accused a pad company of lying / one rant got a fake CEO / a pad company confessed to a man.
(() => {
  const ground = (y = 1200) => line(120, y, 960, y, D_W, 6);
  const bubbleBox = (y, a, b, k, inv) => withFade(k, () => { fillRR(110, y + (1 - k) * 40, 860, 250, 44, inv ? D_D : D_W); text(a, CX, y + 90 + (1 - k) * 40, 58, 800, inv ? D_W : '#000', 'center', 0); text(b, CX, y + 168 + (1 - k) * 40, 58, 800, inv ? D_W : '#000', 'center', 0); });
  const phone = (x, y, w, h) => { fillRR(x, y, w, h, 46, D_W); fillRR(x + 18, y + 36, w - 36, h - 72, 16, D_K); };
  const chute = (x, y, r) => { for (let i = 0; i < 3; i++) circle(x + (i - 1) * r, y, r * 0.62, D_W); line(x - r * 1.5, y, x, y + r * 2.2, D_W, 4); line(x + r * 1.5, y, x, y + r * 2.2, D_W, 4); dMan(x, y + r * 3.9, r * 2, D_W, { arms: 'up' }); };
  const bike = (x, y, t) => { for (const d of [-80, 80]) { circle(x + d, y, 62, D_W); circle(x + d, y, 46, D_K); line(x + d, y, x + d + Math.cos(t * 6) * 46, y + Math.sin(t * 6) * 46, D_G, 5); } line(x - 80, y, x, y - 90, D_W, 10); line(x, y - 90, x + 80, y, D_W, 10); line(x - 80, y, x + 20, y, D_W, 10); };
  const lectern = (t, sad) => { dMan(CX, 1050, 520, D_L, {}); fillRR(330, 860, 420, 320, 20, D_D); strokeRR(330, 860, 420, 320, 20, D_W, 6); text('THE CEO', CX, 1010, 56, 800, D_W, 'center', 0.1); text(sad, CX, 1085, 32, 800, D_G, 'center', 0.1); };
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.22]], draw(t, a, c, L) { dHead('THIS REALLY HAPPENED'); lectern(t, '(DOES NOT EXIST)'); dStamp('INVENTED BOSS', CX, 500, t, a, 92, -0.04, false); dStamp('FOR ONE MAN', CX, 1300, t, ch(L, 3), 90, 0.03, true); ground(1180); } },
    { type: 'art', draw(t, a, c, L) { dHead('RICHARD'); ground(); dMan(CX, 1200, 620, D_W, { arms: 'up' }); dStamp('FURIOUS', CX, 440, t, ch(L, 1), 120, -0.05, false); } },
    { type: 'art', sfx: [[1, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('THE COMPLAINT'); if (t < ch(L, 2)) { phone(280, 390, 520, 860); text('WHY HAVE YOU', CX, 720, 46, 800, D_W, 'center', 0); text('LIED TO US?', CX, 800, 64, 800, D_W, 'center', 0); } else { bike(330 + Math.sin(t * 2) * 30, 1020, t); chute(720, 520 + Math.sin(t * 2) * 25, 90); dStamp('THE ADS', CX, 1280, t, ch(L, 2), 90, -0.04, true); } } },
    { type: 'art', draw(t, a, c, L) { dHead('THE INTERNET'); for (let i = 0; i < 48; i++) withFade(dIn(t, a + i * 0.02), () => circle(200 + (i % 8) * 97, 480 + Math.floor(i / 8) * 105, 32, i % 3 ? D_W : D_G)); dStamp('80,000+ LIKES', CX, 1270, t, ch(L, 1), 100, -0.04, false); } },
    { type: 'art', draw(t, a, c, L) { dHead('WHAT YOU EXPECT'); dStamp('A LAWSUIT?', CX, 1220, t, a, 90, -0.04, false); bubbleBox(520, 'Our lawyers', 'will be in touch.', dIn(t, ch(L, 1) - 0.05), false); bubbleBox(850, '. . .', '', dIn(t, ch(L, 2) - 0.05), true); } },
    { type: 'art', sfx: [[3, 'dthud', 0.18]], draw(t, a, c, L) { dHead('INSTEAD'); lectern(t, '"CAROLINE"'); ground(1180); bubbleBox(330, 'We lied to you,', 'Richard.', dIn(t, ch(L, 3) - 0.05), false); dStamp('SORRY', CX, 1300, t, ch(L, 4), 110, -0.05, false); } },
    { type: 'art', noWhoosh: true, sfx: [[1, 'dthud', 0.25]], draw(t, a, c, L) { dHead('THEN'); lectern(t, '(EXCUSE HER)'); ground(1180); const k = seg(t, ch(L, 1), ch(L, 1) + 0.9); if (k > 0) for (let i = 0; i < 5; i++) withFade(1 - k * 0.7, () => circle(760 + i * 40 * k, 1000 - i * 30 * k, 28 + i * 14 * k, D_G)); dStamp('PFFT', 780, 640, t, ch(L, 1), 120, 0.1, false); } },
    { type: 'art', draw(t, a, c, L) { dHead('YOUR VERSION'); ground(); dMan(360, 1200, 560, D_W, {}); dMan(760, 1200, 520, D_G, {}); dStamp('NO FAKE BOSS', CX, 450, t, ch(L, 1), 86, -0.04, false); dStamp('ONE CLIENT', CX, 1300, t, ch(L, 3), 90, 0.03, true); } },
    { type: 'art', sfx: [[1, 'dmsg', 0.22]], draw(t, a, c, L) { dHead('THE TEXT'); bubbleBox(450, "You're right,", 'I ran late.', dIn(t, ch(L, 1) - 0.05), false); bubbleBox(760, 'Next one on time.', "Coffee's on me.", dIn(t, ch(L, 3) - 0.05), false); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dana', 92], ['Marcus', 85], ['Jess', 41], ['Kim', 30]], msg: ['You were right.', 'Coffee on me Friday?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'padboss', who: 'Dana', scenes: S };
})();
