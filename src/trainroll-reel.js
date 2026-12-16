// MsgHealth · trainroll · the Virgin Trains toilet roll tweet (ITV 2015-01-07; HuffPost UK; Consumerist 2015-01-06;
// BroBible 2015-01-06). Drawings are our own; no logo, livery or likeness. Speech on screen is illustrative.
(() => {
  const ground = (y = 1200) => line(120, y, 960, y, D_W, 6);
  const roll = (x, y, r) => { fillRR(x - r, y - r, r * 2.1, r * 2, r * 0.5, D_W); circle(x - r * 0.45, y, r * 0.36, D_D); line(x + r * 0.9, y + r * 0.5, x + r * 1.15, y + r * 1.7, D_W, r * 0.35); };
  const train = (t, y) => { const o = (t * 420) % 200; fillRR(60, y, 960, 270, 70, D_L); for (let i = 0; i < 4; i++) fillRR(130 + i * 220, y + 55, 160, 100, 20, D_K); for (let i = 0; i < 7; i++) circle(140 + i * 133, y + 285, 30, D_G); for (let i = 0; i < 7; i++) line(-100 + i * 200 - o + 200, y + 340, i * 200 - o + 100, y + 340, D_G, 8); };
  const door = (x, y, w, h) => { fillRR(x, y, w, h, 14, D_D); strokeRR(x, y, w, h, 14, D_W, 6); circle(x + w - 45, y + h * 0.55, 18, D_W); };
  const bubbleBox = (y, a, b, k, inv) => withFade(k, () => { fillRR(110, y + (1 - k) * 40, 860, 250, 44, inv ? D_D : D_W); text(a, CX, y + 90 + (1 - k) * 40, 58, 800, inv ? D_W : '#000', 'center', 0); text(b, CX, y + 168 + (1 - k) * 40, 58, 800, inv ? D_W : '#000', 'center', 0); });
  const S = [
    { type: 'art', sfx: [[1, 'dthud', 0.22]], draw(t, a, c, L) { dHead('THIS REALLY HAPPENED'); train(t, 620); roll(CX - 20, 460, 80); line(CX - 110, 400, CX + 110, 560, D_W, 18); dStamp('NO PAPER', CX, 1120, t, ch(L, 1), 120, -0.05, false); dStamp('MOVING TRAIN', CX, 1290, t, ch(L, 2), 76, 0.03, true); } },
    { type: 'art', sfx: [[1, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('FROM INSIDE THE TOILET'); door(330, 420, 420, 640); fillRR(440, 640, 200, 330, 34, D_W); fillRR(458, 672, 164, 250, 10, D_K); circle(540, 800, 26 + Math.sin(t * 9) * 6, D_W); dStamp('HE TWEETED', CX, 1180, t, ch(L, 1), 100, -0.04, false); dStamp('THE TRAIN COMPANY', CX, 1320, t, ch(L, 2), 60, 0.03, true); } },
    { type: 'art', sfx: [[1, 'dmsg', 0.22]], draw(t, a, c, L) { dHead('THE REPLY'); bubbleBox(460, 'Please send help.', 'No toilet roll.', 1, true); text('ILLUSTRATION', CX, 1340, 30, 800, D_G, 'center', 0.12); bubbleBox(780, 'Which carriage', 'are you in?', dIn(t, ch(L, 2) - 0.05), false); dStamp('THEY ANSWERED', CX, 1220, t, ch(L, 1), 84, -0.04, false); } },
    { type: 'art', draw(t, a, c, L) { dHead('ADAM, 16'); door(290, 420, 500, 700); dStamp('J', CX, 620, t, ch(L, 1), 150, 0, false); dMan(CX, 1120, 340, D_W, { arms: 'up', run: t }); dStamp('CHECKED THE DOOR', CX, 1270, t, ch(L, 2), 66, -0.03, true); } },
    { type: 'art', noWhoosh: true, sfx: [[1, 'dknock', 0.3]], draw(t, a, c, L) { dHead('THEN'); door(290, 420, 500, 760); dStamp('KNOCK', 470, 640, t, ch(L, 1), 110, -0.1, false); dStamp('KNOCK', 620, 850, t, ch(L, 1) + 0.25, 110, 0.08, false); } },
    { type: 'art', sfx: [[3, 'dthud', 0.2]], draw(t, a, c, L) { dHead('AT THE DOOR'); ground(); dMan(440, 1200, 640, D_G); fillRR(405, 790, 70, 190, 8, D_K); poly([[428, 795], [452, 795], [460, 930], [440, 965], [420, 930]], D_W); roll(720, 850, 95); line(490, 860, 640, 900, D_G, 34); dStamp('FULL BLACK SUIT', CX, 440, t, ch(L, 1), 74, -0.04, false); dStamp('VERY WORRIED', CX, 1290, t, ch(L, 0) + 0.2, 70, 0.03, true); } },
    { type: 'art', draw(t, a, c, L) { dHead('AFTERWARDS'); bubbleBox(520, '"This wasn\'t awkward', 'at all I swear."', dIn(t, ch(L, 1) - 0.05), false); roll(CX - 20, 1000, 110); dStamp('ADAM\'S VERDICT', CX, 1260, t, a + 0.05, 76, -0.03, true); } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('YOUR CHAIR'); bubbleBox(450, 'Can you', 'fit me in?', dIn(t, ch(L, 2) - 0.05), true); bubbleBox(760, 'Is Friday', 'gone?', dIn(t, ch(L, 3) - 0.05), true); dStamp('CRIES FOR HELP', CX, 1220, t, ch(L, 1), 84, -0.04, false); } },
    { type: 'art', sfx: [[2, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('THE TEXT BACK'); bubbleBox(520, 'Got you.', 'Friday at 5?', dIn(t, ch(L, 2) - 0.05), false); dStamp('WHILE SHE NEEDS YOU', CX, 1000, t, ch(L, 1), 68, -0.04, false); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dana', 92], ['Marcus', 85], ['Jess', 41], ['Kim', 30]], msg: ['Haven\'t seen you.', 'Friday at 5?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'trainroll', who: 'Jess', scenes: S };
})();
