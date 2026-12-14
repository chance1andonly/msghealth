// MsgHealth · knockdoor · Trader Joe's delivers free to a snowed-in 89-year-old in Pennsylvania (family's Reddit post, Dec 2009, as retold by cxredefined.substack.com and brandworksva.wordpress.com 2015; attributed to the family on screen). Plain drawings, no logos.
(() => {
  const INK = '#000';
  const floor = () => line(120, 1262, 960, 1262, D_W, 6);
  const head = (s = 'PENNSYLVANIA') => dHead(s);
  const rowsT = (rows, y, size = 60, col = D_W) => rows.forEach((r, i) => text(r, CX, y + i * size * 1.35, fit(r, size, 800), 800, col, 'center', 0));
  const snow = (t, n = 70) => { for (let i = 0; i < n; i++) circle(130 + (hash(i) * 820 + Math.sin(t + i) * 24), 340 + ((hash(i + 7) * 900 + t * (60 + hash(i + 3) * 90)) % 900), 4 + hash(i + 11) * 6, D_W); };
  const house = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-260, -300], [0, -500], [260, -300]], D_W); fillRR(-220, -310, 440, 310, 8, D_L); fillRR(-60, -200, 120, 200, 8, INK); fillRR(90, -240, 90, 90, 8, D_D); fillRR(-180, -240, 90, 90, 8, D_D); ctx.restore(); };
  const bag = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(-40, -135, 46, D_G); circle(40, -150, 38, D_L); fillRR(14, -215, 34, 110, 14, D_W); poly([[-110, -120], [110, -120], [92, 110], [-92, 110]], D_W); line(-60, -60, 60, -60, D_D, 10); ctx.restore(); };
  const phone = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-70, -140, 140, 280, 28, D_W); fillRR(-56, -114, 112, 214, 10, INK); circle(0, 120, 11, D_D); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[2, 'dthud', 0.22]], draw(t, a, c, L) { floor(); house(CX, 1262, 1.25); snow(t); const k = t > ch(L, 2) ? Math.sin(t * 22) * 8 : 0; bag(CX + 190 + k, 1150, 0.95); dStamp('NO DELIVERY', CX, 470, t, ch(L, 1), 92, -0.08, true); dStamp('KNOCK KNOCK', CX, 1322, t, ch(L, 2), 58, -0.04, false); } },
    { type: 'art', draw(t, a, c, L) { head('THE FAMILY\'S STORY'); floor(); dBig('89', 560, t, ch(L, 2), 320); dMan(CX, 1262, 340); snow(t, 90); dStamp('SNOWED IN', CX, 720, t, ch(L, 3), 76, -0.05, false); } },
    { type: 'art', draw(t, a, c, L) { head(); fillRR(300, 440, 480, 800, 24, 'rgba(255,255,255,0.1)'); strokeRR(300, 440, 480, 800, 24, D_G, 6); [640, 860, 1060].forEach((y) => line(320, y, 760, y, D_G, 8)); fillRR(360, 990, 70, 70, 10, D_W); line(540, 460, 540, 1220, D_D, 4); dStamp('ALMOST EMPTY', CX, 540, t, ch(L, 1), 72, -0.06, false); dStamp('ROADS: SNOW', CX, 1322, t, ch(L, 4), 56, -0.03, false); } },
    { type: 'art', sfx: [[1, 'dthud', 0.16]], draw(t, a, c, L) { head('HIS DAUGHTER'); floor(); phone(CX + (t > ch(L, 1) ? Math.sin(t * 24) * 6 : 0), 760, 1.7); for (let i = 0; i < 3; i++) { const at = ch(L, 1) + i * 0.5; dStamp('STORE ' + (i + 1), 230 + i * 310, 1130 + (i % 2) * 70, t, at, 46, (i - 1) * 0.08, false); } dStamp('CALLING...', CX, 440, t, ch(L, 2), 76, -0.05, false); } },
    { type: 'art', sfx: [[4, 'dding', 0.18]], draw(t, a, c, L) { head('TRADER JOE\'S SAID'); fillRR(110, 480, 860, 520, 36, '#fff'); rowsT(['"We don\'t', 'normally', 'deliver..."'], 590, 90, INK); phone(CX, 1210, 0.7, Math.sin(t * 2) * 0.08); dStamp('BUT FOR HIM', CX, 1010, t, ch(L, 3), 90, -0.07, true); } },
    { type: 'art', draw(t, a, c, L) { head('THE ORDER'); floor(); bag(CX, 1000, 1.9); dStamp('LOW SALT', CX, 560, t, ch(L, 3), 96, -0.06, false); snow(t, 30); } },
    { type: 'art', sfx: [[1, 'dding', 0.2]], draw(t, a, c, L) { floor(); house(720, 1262, 0.85); const q = ease.out(seg(t, ch(L, 2), ch(L, 3) + 0.6)); dMan(120 + 370 * q, 1262, 300, D_W, { run: q > 0 && q < 0.98 ? t * 8 : 0 }); bag(195 + 370 * q, 1110, 0.55); snow(t); dBig('$0', 600, t, ch(L, 1), 300); dStamp('ABOUT 30 MIN', CX, 750, t, ch(L, 3), 60, -0.04, false); } },
    { type: 'art', draw(t, a, c, L) { rowsT(['Who showed up', 'for your', 'regulars?'], 440, 86); floor(); dMan(360, 1262, 380); dMan(720, 1262, 380, D_L, { arms: 'up', run: t * 2 }); dStamp('REMEMBERED', CX, 790, t, ch(L, 3), 70, -0.05, false); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Ava', 91], ['Nina', 84], ['Rose', 43], ['Joy', 29]], msg: ['Hey Rose, been a while.', 'Want your usual?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'knockdoor', who: 'Rose', scenes: S };
})();
