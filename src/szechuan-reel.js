// MsgHealth · szechuan (7 Oct 2017: McDonald's brings back a 1998 dipping sauce for one day, some stores get about 20 packets for crowds of hundreds, police are called, the company admits the batch clearly wasn't enough) · black/white story reel for src/hist.js (drawings use src/doc.js). Plain drawings only, no logos, no show characters.
(() => {
  // dipping sauce cup, centre (x, y), scale s
  const cup = (x, y, s, col = D_W) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-54, -26], [54, -26], [40, 44], [-40, 44]], col); line(-36, -4, -29, 32, 'rgba(0,0,0,0.35)', 7); fillRR(-64, -44, 128, 22, 8, D_G); strokeRR(-64, -44, 128, 22, 8, '#000', 4); fillRR(-28, 2, 56, 24, 5, '#000'); ctx.restore(); };
  // a queue of people, rows from back to front; up = share of them with arms raised
  const crowd = (t, y0, up = 0, n = [9, 8, 7]) => n.forEach((c, r) => { for (let i = 0; i < c; i++) { const k = r * 20 + i, x = 90 + (i + 0.5) * (900 / c) + (hash(k) - 0.5) * 34, y = y0 + r * 118 + Math.sin(t * 3.2 + k * 1.7) * 6; dMan(x, y, 150 + r * 36, [D_D, D_G, D_W][r], { arms: hash(k + 4) < up ? 'up' : 'down', run: t * 3 + k }); } });
  const sign = (x, y, s, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); line(0, 40, 0, 170, D_L, 12); fillRR(-135, -62, 270, 114, 10, D_W); text(s, 0, -3, fit(s, 40, 238, 900), 900, '#000', 'center', 0); ctx.restore(); };
  const police = (t, x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const on = (Math.sin(t * 5) + 1) / 2;
    fillRR(-92, -206, 86, 42, 14, `rgba(255,255,255,${0.45 + 0.55 * on})`); fillRR(6, -206, 86, 42, 14, `rgba(255,255,255,${1 - 0.55 * on})`);
    poly([[-190, -60], [-120, -164], [122, -164], [196, -60]], D_L); poly([[-148, -74], [-104, -140], [-12, -140], [-12, -74]], '#000'); poly([[12, -74], [12, -140], [106, -140], [150, -74]], '#000');
    fillRR(-300, -70, 600, 130, 40, D_W); fillRR(-300, -20, 600, 34, 0, '#000'); text('POLICE', 0, -2, 36, 900, D_W, 'center', 0.18);
    [-182, 182].forEach((wx) => { circle(wx, 66, 60, '#000'); ring(wx, 66, 60, D_G, 10); circle(wx, 66, 20, D_L); }); ctx.restore(); };
  const chair = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-120, -330, 80, 250, 30, D_L); fillRR(-110, -110, 260, 80, 28, D_W); fillRR(-12, -34, 52, 110, 12, D_G); fillRR(-110, 70, 250, 52, 22, D_L); line(150, -70, 200, 10, D_G, 22); ctx.restore(); };
  const S = [
    { type: 'art', sfx: [[2, 'dthud', 0.24]], draw(t, a, c, L) {
      dHead('ONE DIPPING SAUCE');
      crowd(t, 915, 0.18);
      const g = ch(L, 2) - 0.12;
      if (t < g) cup(CX, 560 + Math.sin(t * 2.4) * 10, 2.5);
      else for (let i = 0; i < 20; i++) { const e = pop(t, g + i * 0.028, 0.25), x = 220 + (i % 5) * 160, y = 405 + Math.floor(i / 5) * 98; if (e > 0) xf(x, y, clamp(e), 0, () => cup(x, y, 0.85)); }
      dStamp(t > g ? 'SOME STORES: 20' : 'HUNDREDS IN LINE', CX, 1330, t, t > g ? g : -0.4, 80, -0.04);
    } },
    { type: 'art', sfx: [[1, 'dding', 0.14], [3, 'dding', 0.16]], draw(t, a, c, L) {
      dHead('OCTOBER 7, 2017');
      const back = ease.inOut(seg(t, ch(L, 3) - 0.35, ch(L, 3) + 0.35));
      const n = pop(t, a + 0.02, 0.35); if (n > 0) xf(CX, 540, clamp(n), 0, () => dNum(String(Math.round(2017 - 19 * back)), 540, 270));
      [[230, 'BRING IT BACK', -0.08], [540, 'PLEASE', 0.04], [850, 'WE WANT SAUCE', 0.09]].forEach(([x, s, r], i) => { const e = pop(t, ch(L, 1) - 0.1 + i * 0.18, 0.3); if (e <= 0) return; const y = 860 + (i === 1 ? -40 : 20) + Math.sin(t * 3 + i * 2) * 12; xf(x, y, clamp(e), 0, () => sign(x, y, s, r)); });
      [230, 540, 850].forEach((x, i) => dMan(x - 34, 1220, 270, i === 1 ? D_W : D_L, { arms: 'up', run: t * 2 + i }));
      dStamp(back > 0.5 ? 'FIRST OUT IN 1998' : t > ch(L, 1) - 0.1 ? 'FANS WANTED IT' : 'A COMEBACK', CX, 1330, t, back > 0.5 ? ch(L, 3) : t > ch(L, 1) - 0.1 ? ch(L, 1) - 0.1 : a + 0.15, 80, -0.04);
    } },
    { type: 'art', sfx: [[0, 'dthud', 0.22]], draw(t, a, c, L) {
      dHead('OUTSIDE SOME STORES');
      const k = ease.out(seg(t, a - 0.1, a + 0.7));
      crowd(t, 650, 0.8, [9, 8]);
      fillRR(0, 840, W, 400, 0, 'rgba(0,0,0,0.55)');
      police(t, lerp(-260, CX, k), 1060, 1.25);
      const e = pop(t, ch(L, 2) - 0.1, 0.35); if (e > 0) xf(850, 440, clamp(e), 0, () => { circle(850, 440, 100, '#000'); ring(850, 440, 100, D_W, 8); cup(850, 440, 1.2); });
      dStamp(t > ch(L, 2) - 0.1 ? 'OVER SAUCE' : 'POLICE CALLED', CX, 1330, t, t > ch(L, 2) - 0.1 ? ch(L, 2) - 0.1 : a + 0.1, 92, -0.04);
    } },
    { type: 'art', sfx: [[3, 'dding', 0.18]], draw(t, a, c, L) {
      dHead('THEN McDONALD’S SAID');
      const e = pop(t, a + 0.05, 0.35); if (e > 0) xf(CX, 630, clamp(e), 0, () => { fillRR(110, 420, 860, 420, 36, D_W); text('“Our super limited batch…', CX, 505, 54, 800, '#000', 'center', 0);
        withFade(seg(t, ch(L, 2) - 0.15, ch(L, 2) + 0.15), () => { text('clearly wasn’t enough', CX, 615, 70, 900, '#000', 'center', -0.02); text('to meet that demand.”', CX, 710, 62, 800, '#000', 'center', -0.01); });
        withFade(1 - seg(t, ch(L, 2) - 0.3, ch(L, 2) - 0.1), () => cup(CX, 660, 1.7, D_D)); });
      const m = ch(L, 3) - 0.15; if (t > m) for (let i = 0; i < 21; i++) { const at = m + i * 0.035, q = pop(t, at, 0.25), x = 150 + (i % 7) * 130, y = 940 + Math.floor(i / 7) * 100; if (q > 0) xf(x, y, clamp(q), 0, () => cup(x, y, 0.85)); }
      else { const q = pop(t, ch(L, 1) - 0.1, 0.35); if (q > 0) xf(CX, 1030, clamp(q), 0, () => { for (let i = 0; i < 3; i++) cup(400 + i * 140, 1030, 0.9, D_G); }); }
      dStamp(t > m ? 'MORE ON THE WAY' : 'THEY ADMITTED IT', CX, 1330, t, t > m ? m : a + 0.15, 80, -0.04);
    } },
    { type: 'art', noWhoosh: true, draw(t, a, c, L) {
      dHead('YOUR SHOP');
      line(60, 1180, 1020, 1180, D_D, 8);
      chair(250, 1055, 1.0); text('EMPTY', 250, 640, 52, 900, D_G, 'center', 0.14);
      dMan(800, 1175, 430, D_W, { rot: Math.sin(t * 1.4) * 0.03 });
      fillRR(886, 920, 66, 112, 12, D_L); fillRR(894, 932, 50, 82, 5, '#000');
      const e = pop(t, ch(L, 2) - 0.12, 0.35); if (e > 0) xf(740, 580, clamp(e), 0, () => { fillRR(520, 500, 470, 160, 40, D_W); poly([[720, 655], [790, 655], [775, 715]], D_W); text('I liked that place', 755, 582, 46, 800, '#000', 'center', 0); });
      const q = pop(t, ch(L, 3) - 0.1, 0.35); if (q > 0) xf(CX, 430, clamp(q), 0, () => text('?', CX, 430, 150, 900, D_W, 'center', 0));
      dStamp(t > ch(L, 3) - 0.1 ? 'ANYBODY ASK?' : 'QUIET CLIENTS', CX, 1330, t, t > ch(L, 3) - 0.1 ? ch(L, 3) - 0.1 : a + 0.15, 86, -0.04);
    } },
    { type: 'art', noWhoosh: true, sfx: [[3, 'dmsg', 0.2]], rows: [['Dee', 92], ['Andre', 85], ['Marcus', 43], ['Nia', 29]], msg: ['Been a minute.', 'Chair’s open Thursday.'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'szechuan', who: 'Marcus', scenes: S };
})();
