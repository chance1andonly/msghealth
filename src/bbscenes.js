// Shared scene pieces for the Blockbuster reels (bbshort, bblong). Facts: Oregon Encyclopedia + ABC7 (over 9,000 stores, 2004), Fortune (corporate stores closed 2014, Alaska closed 2018, brewery beer), Oregon Encyclopedia (Sandi Harding, regulars every week, Walmart/Target titles).
window.BB = (() => {
  const stamp = (t, a, list) => { let cur = list[0], at = a + 0.15; list.slice(1).forEach(([s, w]) => { if (t > w - 0.1) { cur = [s]; at = w - 0.1; } }); dStamp(cur[0], CX, 1320, t, a < 0.5 && cur === list[0] ? -0.4 : at, 72, -0.04); };
  const shop = (x, y, s, col = D_W, lit = true) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-60, -50, 120, 100, 6, col); fillRR(-68, -64, 136, 24, 4, D_G); fillRR(-40, -10, 80, 60, 4, lit ? '#000' : D_D); fillRR(-14, 6, 28, 44, 3, col); ctx.restore(); };
  const floor = () => line(0, 1180, W, 1180, 'rgba(255,255,255,0.35)', 4);
  const snow = (t) => dDust(t, 0, 260, W, 920, 60, 0.8, 70);
  const bigShop = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-300, -260, 600, 260, 12, D_W); fillRR(-320, -320, 640, 70, 8, D_G); text('VIDEO RENTAL', 0, -270, 46, 900, '#000', 'center', 0.2); fillRR(-260, -190, 280, 170, 8, '#000'); fillRR(60, -190, 190, 190, 8, '#000'); ctx.restore(); };
  const grid = (t, a, k) => { // 8 x 12 shops; k 0..1 = share gone (one stays)
    for (let i = 0; i < 96; i++) { const x = 110 + (i % 8) * 123, y = 590 + Math.floor(i / 8) * 58; const keep = i === 52; const gone = keep ? 0 : clamp((k * 1.25) - hash(i + 5) * 0.25); ctx.save(); ctx.globalAlpha = 1 - gone; shop(x, y, 0.5, keep ? D_W : D_G); ctx.restore(); }
  };
  const chair = (t, a, c, L, goneAt, head = 'YOUR CHAIR', st) => {
    dHead(head);
    const gone = seg(t, ch(L, goneAt) - 0.3, ch(L, goneAt) + 0.5);
    fillRR(380, 760, 320, 90, 30, D_L); fillRR(400, 520, 280, 260, 50, D_L); fillRR(505, 850, 70, 190, 10, D_G); fillRR(390, 1030, 300, 50, 20, D_G); fillRR(330, 700, 70, 130, 30, D_W); fillRR(680, 700, 70, 130, 30, D_W);
    ctx.save(); ctx.globalAlpha = 1 - gone; circle(CX, 560, 74, D_D); fillRR(CX - 100, 645, 200, 150, 60, D_D); fillRR(CX - 90, 775, 70, 230, 30, D_D); fillRR(CX + 20, 775, 70, 230, 30, D_D); ctx.restore();
    withFade(gone, () => text('?', CX, 660, 240, 900, '#000', 'center', 0));
    stamp(t, a, st);
  };
  const scenes = {
    hook: (L) => ({ type: 'art', sfx: [[0, 'dglitch', 0.2]], draw(t, a, c) {
      dHead('BLOCKBUSTER');
      grid(t, a, ease.out(seg(t, ch(L, 2) - 0.6, ch(L, 2) + 0.5)));
      withFade(1, () => dNum('9,000+', 450, 130));
      stamp(t, a, [['9,000 STORES'], ['THEN ONE', ch(L, 2)]]);
    } }),
    stream: (L) => ({ type: 'art', draw(t, a, c) {
      dHead('NOBODY COMPLAINED');
      fillRR(120, 760, 840, 40, 12, D_G); fillRR(120, 800, 90, 380, 8, D_D); fillRR(870, 800, 90, 380, 8, D_D); bigShop(CX, 760, 0.75);
      for (let i = 0; i < 5; i++) { const k = ease.out(seg(t, a + 0.2 + i * 0.35, a + 1.6 + i * 0.35)); ctx.save(); ctx.globalAlpha = 1 - 0.85 * k; dMan(CX - 120 + k * (i % 2 ? 560 : -560), 1180, 300 + (i % 3) * 20, D_G, { run: k < 0.97 ? t * 8 + i : 0 }); ctx.restore(); }
      stamp(t, a, [['THEY JUST'], ['STOPPED COMING', ch(L, 1)]]);
    } }),
    y2014: (L) => ({ type: 'art', sfx: [[1, 'dthud', 0.14]], draw(t, a, c) {
      dHead('2014');
      for (let i = 0; i < 12; i++) { const k = ease.out(seg(t, a + i * 0.09, a + 0.5 + i * 0.09)); ctx.save(); ctx.globalAlpha = 1 - 0.8 * seg(t, ch(L, 2) - 0.2, ch(L, 2) + 0.6); shop(120 + (i % 4) * 280, 520 + Math.floor(i / 4) * 240, 1.4 * k, D_G, false); ctx.restore(); }
      const x = seg(t, ch(L, 2) - 0.2, ch(L, 2) + 0.5); ctx.save(); ctx.globalAlpha = x; text('CLOSED', CX, 930, 190, 900, D_W, 'center', 0.04); ctx.restore();
      stamp(t, a, [['COMPANY STORES'], ['ALL CLOSED', ch(L, 2)]]);
    } }),
    alaska: (L) => ({ type: 'art', sfx: [[2, 'dknock', 0.14]], draw(t, a, c) {
      const k = seg(t, ch(L, 3) - 0.1, ch(L, 3) + 0.3);
      dHead(k > 0 ? 'BEND, OREGON' : 'ALASKA, 2018');
      snow(t);
      if (k <= 0) { floor(); shop(330, 1090, 1.5, D_G, false); shop(760, 1090, 1.5, D_G, false); const f = seg(t, a + 0.4, ch(L, 1)); ctx.save(); ctx.globalAlpha = f; text('CLOSED', CX, 800, 130, 900, D_W, 'center', 0.04); ctx.restore(); }
      else { floor(); bigShop(CX, 1180, 1.25); }
      stamp(t, a, [['THE LAST TWO'], ['IN ALASKA', ch(L, 1)], ['ONE LEFT', ch(L, 3)]]);
    } }),
    bend: (L) => ({ type: 'art', sfx: [[2, 'dknock', 0.14]], draw(t, a, c) {
      dHead('BEND, OREGON 2018');
      snow(t); floor(); bigShop(CX, 1180, 1.25);
      stamp(t, a, [['ONE LEFT'], ['IN AMERICA', ch(L, 2)]]);
    } }),
    sandi: (L) => ({ type: 'art', draw(t, a, c) {
      dHead('EVERY WEEK');
      for (let i = 0; i < 7; i++) { const hit = t > a + 0.5 + i * 0.28; fillRR(110 + i * 128, 520, 112, 112, 14, hit ? D_W : '#1c1c1c'); strokeRR(110 + i * 128, 520, 112, 112, 14, 'rgba(255,255,255,0.3)', 2); if (hit) { fillRR(135 + i * 128, 576, 62, 10, 5, '#000'); fillRR(131 + i * 128, 558, 12, 40, 5, '#000'); fillRR(188 + i * 128, 558, 12, 40, 5, '#000'); } }
      floor(); dMan(CX - 200, 1180, 480, D_L); dMan(CX + 220, 1180, 400, D_G, { run: t * 3 });
      stamp(t, a, [['A CORE GROUP'], ['EVERY WEEK', ch(L, 3)]]);
    } }),
    shelves: (L) => ({ type: 'art', sfx: [[1, 'dding', 0.14]], draw(t, a, c) {
      dHead('NEW TITLES');
      for (let r = 0; r < 3; r++) { fillRR(120, 640 + r * 190, 840, 14, 6, D_G); for (let i = 0; i < 9; i++) { const e = pop(t, a + r * 0.3 + i * 0.07, 0.25); if (e > 0) fillRR(130 + i * 92, 520 + r * 190 + (1 - clamp(e)) * 60, 70, 120, 6, (i + r) % 3 ? D_W : D_L); } }
      const k = ease.out(seg(t, a, a + 1.2)); ctx.save(); ctx.translate(200 + 680 * k, 1150); fillRR(-70, -80, 140, 100, 12, D_L); circle(-40, 40, 20, D_G); circle(40, 40, 20, D_G); line(-70, -80, -100, -140, D_W, 10); ctx.restore();
      stamp(t, a, [['SHE STOCKED'], ['IT HERSELF', ch(L, 1)]]);
    } }),
    beer: (L) => ({ type: 'art', sfx: [[1, 'dding', 0.14]], draw(t, a, c) {
      dHead('A LOCAL BREWERY');
      const k = ease.out(seg(t, a, a + 1)); ctx.save(); ctx.translate(CX, 1000); ctx.rotate(Math.sin(t * 1.3) * 0.04); fillRR(-170, -380 * k, 340, 380 * k, 24, D_W); if (k > 0.6) { fillRR(-130, -300, 260, 150, 8, '#000'); text('LAST', 0, -215, 52, 900, D_W, 'center', 0.2); text('ONE', 0, -150, 52, 900, D_W, 'center', 0.2); } fillRR(-190, -380 * k - 40, 380, 60, 24, D_L); ctx.restore();
      stamp(t, a, [['THEY MADE'], ['A BEER', ch(L, 1)]]);
    } }),
    tourists: (L) => ({ type: 'art', sfx: [[1, 'dding', 0.12]], draw(t, a, c) {
      dHead('OUT FRONT');
      floor(); bigShop(CX, 1180, 0.9);
      for (let i = 0; i < 4; i++) { const x = 130 + i * 250; dMan(x, 1180, 330, D_G); const f = (t * 1.1 + i * 0.4) % 1; if (f < 0.12) { ctx.save(); ctx.globalAlpha = 0.9 * (1 - f / 0.12); fillRR(x - 150, 560, 300, 300, 20, D_W); ctx.restore(); } }
      const r = seg(t, ch(L, 2) - 0.2, ch(L, 2) + 0.4); ctx.save(); ctx.globalAlpha = r; dMan(CX, 1180, 450, D_W); ctx.restore();
      stamp(t, a, [['TOURISTS: PHOTOS'], ['REGULARS: RENT', ch(L, 2)]]);
    } }),
    chair: (L, goneAt = 2) => ({ type: 'art', sfx: [[goneAt, 'dknock', 0.14]], draw(t, a, c) { chair(t, a, c, L, goneAt, 'YOUR CHAIR', [['YOUR REGULARS'], ['WHO WENT QUIET?', ch(L, goneAt)]]); } }),
    health: () => ({ type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 93], ['Andre', 86], ['Marcus', 41], ['Nia', 28]], msg: ['Miss you in the chair.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } }),
  };
  return { scenes, stamp, shop, floor, snow, chair };
})();
