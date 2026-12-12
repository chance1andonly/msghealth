// MsgHealth · freebeef · Les Schwab Tire Centers' February "Free Beef" promotion. Sources: Perishable News (Feb 2011: every February for 48 years; two or four new passenger
// or light truck tires; party packs of summer sausage and jerky or frozen steaks and hamburgers; more than 100,000 lb expected), FenderBender (ranching customers),
// Wikipedia (from 1964 to 2011). Drawings are our own generic tire, steak and calendar; no logo or ad is reproduced.
(() => {
  const INK = '#000';
  const tire = (x, y, r, rot = 0) => { circle(x, y, r, D_D); ring(x, y, r - 8, D_W, 10); circle(x, y, r * 0.55, D_G); circle(x, y, r * 0.2, INK); for (let i = 0; i < 6; i++) { const a = rot + i * Math.PI / 3; line(x + Math.cos(a) * r * 0.22, y + Math.sin(a) * r * 0.22, x + Math.cos(a) * r * 0.52, y + Math.sin(a) * r * 0.52, D_W, 14); } };
  const steak = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-190, -60], [-90, -140], [90, -125], [195, -40], [170, 70], [40, 120], [-80, 100], [-185, 55]], D_W); poly([[-160, -48], [-78, -112], [78, -100], [164, -34], [144, 52], [34, 92], [-68, 76], [-156, 40]], D_G); circle(60, -20, 34, D_W); circle(60, -20, 16, D_D); line(-110, -20, -30, 40, D_D, 14); line(-70, -70, 0, -20, D_D, 14); ctx.restore(); };
  const card = (y, h) => fillRR(110, y, 860, h, 30, '#fff');
  const msg = (rows, y, size = 60) => rows.forEach((r, i) => text(r, CX, y + i * size * 1.35, size, 800, INK, 'center', 0));
  const S = [
    { type: 'art', sfx: [[2, 'dimpact', 0.2]], draw(t, a, c, L) { dHead('A TRUE STORY'); tire(330, 900, 200, t * 1.5); steak(720, 900 + Math.sin(t * 5) * 14, 1.15); dStamp('FREE MEAT', CX, 1220, t, ch(L, 2), 100, -0.05, true); } },
    { type: 'art', sfx: [[1, 'dthud', 0.18]], draw(t, a, c, L) { dHead('THE CALENDAR'); card(470, 620); fillRR(110, 470, 860, 130, 30, D_D); text('FEBRUARY', CX, 538, 70, 900, D_W, 'center', 0.1); for (let i = 0; i < 28; i++) { const x = 170 + (i % 7) * 108, y = 630 + Math.floor(i / 7) * 108, on = t > a + 0.2 + i * 0.04; fillRR(x, y, 92, 92, 10, on ? INK : D_L); } dStamp('40+ YEARS', CX, 1220, t, ch(L, 3), 92, 0.04, false); } },
    { type: 'art', sfx: [[0, 'dthud', 0.18]], draw(t, a, c, L) { dHead('OUT WEST'); line(80, 1080, 1000, 1080, D_W, 8); poly([[80, 1080], [260, 790], [380, 960], [520, 730], [720, 1080]], D_D); dMan(770, 1075, 300); fillRR(712, 752, 116, 26, 12, D_W); fillRR(742, 720, 56, 50, 16, D_W); tire(900, 1020, 60); tire(250, 1000, 80); dStamp('LES SCHWAB TIRES', CX, 1220, t, ch(L, 0), 66, -0.03, false); } },
    { type: 'art', sfx: [[1, 'dthud', 0.16]], draw(t, a, c, L) { dHead('TIRE SHOPPING'); tire(CX, 760, 230, t * 0.3); dMan(230, 1150, 300); dStamp('NOBODY IS EXCITED', CX, 1230, t, ch(L, 1), 66, 0.04, true); } },
    { type: 'art', sfx: [[3, 'dimpact2', 0.2]], draw(t, a, c, L) { dHead('THE DEAL'); [0, 1, 2, 3].forEach((i) => { if (t > ch(L, 1) + i * 0.12) tire(225 + i * 210, 620, 95, i); }); text('+', CX, 775, 90, 900, D_W, 'center', 0); if (t > ch(L, 3)) steak(CX, 1040, 1.4); } },
    { type: 'art', sfx: [[2, 'dding', 0.18]], draw(t, a, c, L) { dHead('THE PARTY PACK'); card(480, 640); ['STEAKS', 'BURGERS', 'SAUSAGE', 'JERKY'].forEach((r, i) => { const at = a + 0.15 + i * 0.35; if (t > at) text(r, CX, 580 + i * 140, 90, 900, INK, 'center', 0.04); }); dStamp('THANK YOU', CX, 1230, t, ch(L, 3), 90, -0.05, true); } },
    { type: 'art', sfx: [[3, 'dimpact', 0.2]], draw(t, a, c, L) { dHead('THE 2011 PLAN'); dBig('100,000+', 660, t, ch(L, 2), 250); withFade(dIn(t, ch(L, 3)), () => text('POUNDS OF BEEF', CX, 850, 60, 800, D_W, 'center', 0.1)); [0, 1, 2].forEach((i) => { if (t > a + 0.2 + i * 0.2) steak(250 + i * 290, 1100, 0.6); }); } },
    { type: 'art', sfx: [[3, 'dthud', 0.18]], draw(t, a, c, L) { dHead('YEARS LATER'); tire(330, 760, 180, 0.4); if (t > ch(L, 2)) { fillRR(560, 800, 420, 200, 16, D_D); fillRR(540, 770, 460, 46, 10, D_W); dMan(770, 770, 190); steak(720, 900, 0.5); } dStamp('THAT COUNTER', CX, 1200, t, ch(L, 4), 84, 0.04, false); } },
    { type: 'art', sfx: [[1, 'dding', 0.18]], draw(t, a, c, L) { dHead('YOUR TURN'); steak(CX, 800 + Math.sin(t * 4) * 12, 1.7); dStamp('WHAT IS YOURS?', CX, 1200, t, ch(L, 1), 80, -0.04, true); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 94], ['Andre', 82], ['Mike', 41], ['Chris', 27]], msg: ['Been a while, Mike.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'freebeef', who: 'Mike', scenes: S };
})();
