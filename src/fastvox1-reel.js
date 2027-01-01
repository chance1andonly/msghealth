// Vox style test: a seat saved for a wife he had not met (sound effects only, no music).
// Story: Jeffrey Gates, 20, rang Pan Am the day after the first Moon landing (July 21, 1969) and reserved two seats, one for a wife he did not have yet:
// "Just put down Mrs. Gates." His card, number 1043, is in the National Air and Space Museum since 2018. He did marry.
// Sources: smithsonianmag.com/smithsonian-institution/i-was-card-carrying-member-first-moon-flights-club-180960817 (his own account);
// airandspace.si.edu/collection-objects/card-club-pan-am-first-moon-flights/nasm_A20180010000 (card 1043, over 93,000 issued); neh.gov/article/long-spacex-pan-am-was-booking-flights-moon
// Pictures: assets/vox/SOURCES.md. The card on screen is our own drawing, not a copy of the real one.
window.voxReel((K) => {
  const { W, H, CX, C, E, clamp, lerp, seg, rnd, step, w, at, spr, sil, paper, foto, txt, wid, words, hl, ink, ring, line, cross, tape, pin, bg, fly, view, layer } = K, AT = window.VO_AT, DUR = 37.2;
  const T = [0, 4.12, 7.92, 9.9, 14.1, 16.4, 20.55, 26.0, 30.62, 33.36];
  const stars = (t, n = 70) => { const x = K.x; for (let i = 0; i < n; i++) { x.fillStyle = `rgba(244,238,223,${0.35 + 0.5 * rnd(i + Math.floor(t * 4) * (i % 7 === 0 ? 1 : 0))})`; x.beginPath(); x.arc(rnd(i) * 1300 - 110, rnd(i + 99) * 1500 - 60, 1.5 + 2.6 * rnd(i + 5), 0, 7); x.fill(); } };
  // the saved seat card; who and when change, the card does not
  const card = (px, py, wd, rot, o = {}) => at(px, py, rot, wd / 860, () => { const x = K.x; x.save(); x.shadowColor = 'rgba(0,0,0,0.5)'; x.shadowBlur = 36; x.shadowOffsetY = 22; x.fillStyle = '#f7f1e2'; x.beginPath(); x.roundRect(-430, -265, 860, 530, 22); x.fill(); x.restore(); x.save(); x.beginPath(); x.roundRect(-430, -265, 860, 530, 22); x.clip(); x.globalAlpha = 0.5; x.drawImage(K.I['p-cream'], -430, -265, 900, 1480); x.globalAlpha = 1; x.fillStyle = C.navy; x.fillRect(-430, -265, 860, 128); x.restore(); x.strokeStyle = C.navy; x.lineWidth = 5; x.beginPath(); x.roundRect(-412, -247, 824, 494, 14); x.stroke();
    txt(o.top || 'FIRST FLIGHT TO THE MOON', 0, -178, 56, { c: C.cream, max: 780 }); txt(o.l1 || 'RESERVED FOR', -380, -72, 34, { f: 'type', al: 'left', c: '#5a5348' }); if (o.name) txt(o.name, -380, 24, 86, { f: o.nf || 'type', al: 'left', max: 520, c: o.nc || C.ink }); x.fillStyle = C.ink; x.fillRect(-380, 46, 520, 4); if (o.hand) { const s = o.hand, p = o.hp, n = wid(s, 104, 'mark'); x.save(); x.beginPath(); x.rect(-390, -60, 20 + n * p, 130); x.clip(); txt(s, -380, 32, 104, { f: 'mark', al: 'left', c: '#1d3f9a' }); x.restore(); }
    txt(o.l2 || 'SEAT HELD SINCE 1969', -380, 122, 36, { f: 'type', al: 'left', c: '#5a5348' }); txt(o.no ?? 'No. 1043', -380, 204, 70, { f: 'big', al: 'left', c: C.red }); spr(o.pic || 'moon', 0, 292, 96, o.pw || 210, { lift: 6, still: 1 }); });
  // 0: the day after, a call, two seats
  const s0 = (t) => view(t, [[0, 0, 0, 1.0, 0], [1.7, 0, 20, 1.05, 0.006], [3.0, 0, 20, 1.04, -0.006], [4.5, 20, -10, 1.1, -0.012]], () => {
    layer(0.3, () => { bg('p-navy'); stars(t); });
    layer(0.6, () => { spr('moon', t, 720, 850, 760, { lift: 26, rot: 0.12 }); ring(720, 850, 415, 410, seg(t, w(0, 15) - 0.1, 0.5), { w: 14, sh: 1 }); });
    layer(0.85, () => { const q = E.in(seg(t, w(0, 7) - 0.15, 0.3)); foto('launch', t, 290 - 900 * q, 1150, 470, { rot: -0.07 - q * 0.3, seed: 3, cap: 'JULY 1969', bb: 92, cs: 52, b: 24 }); });
    // the line he draws to the Moon, and the plane that follows it
    const P = (q) => [lerp(560, 760, q) + 250 * Math.sin(q * Math.PI) * (1 - q * 0.35), lerp(1290, 790, q)];
    layer(0.95, () => { const p = E.io(seg(t, w(0, 11), 1.1)); if (p > 0) { const pts = []; for (let i = 0; i <= 60; i++) pts.push(P(i / 60)); ink(pts, p, { dash: [30, 24], w: 12, sh: 1 }); const [a, b] = P(p), [c, d] = P(Math.max(0, p - 0.03)); spr('jet', t, a, b, lerp(430, 210, p), { rot: lerp(0.15, 0.55, Math.sin(p * Math.PI)), flip: 1, lift: 30 }); } });
    layer(1.15, () => { const [dx, dy] = fly(t, w(0, 7) - 0.12, 0, 1300, 0.45); if (t > w(0, 7) - 0.14) spr('man', t, 290 + dx, 1260 + dy, 720, { rot: 0.03, lift: 24, flip: 1 }); paper(t, 'p-cream', 540, 1930, 1500, 760, 11, 't'); tape(t, 'AGE 20', 215, 1440, 70, { at: w(0, 8), rot: -0.05, bg: C.yel, c: C.ink });
      [[2, 11], [1, 12]].forEach(([k, i]) => { const a = w(0, i) - 0.1, [ex, ey] = fly(t, a, 900, 300 * k, 0.4); if (t > a) at(830 + ex, (k === 2 ? 1210 : 1385) + ey, k === 2 ? -0.08 : 0.06, 1, () => { paper(t, 'p-cream', 0, 0, 430, 170, 20 + k, 'lr'); txt(k === 2 ? 'SEAT 1' : 'SEAT 2', 0, 28, 84, { c: k === 2 ? C.ink : C.red }); }); }); });
    layer(0.35, () => { if (t < 1.62) { txt('The day after', CX, 330, 104, { f: 'it', c: C.cream, glow: 'rgba(0,0,0,0.8)' }); words(t, [[w(0, 3), 'the'], [w(0, 4), 'Moon'], [w(0, 5), 'landing']], CX, 455, 132, { c: C.cream, glow: 'rgba(0,0,0,0.85)' }); } else { words(t, [[w(0, 11), 'two'], [w(0, 12), 'seats']], CX, 385, 180, { c: C.cream, glow: 'rgba(0,0,0,0.85)' }); words(t, [[w(0, 13), 'to'], [w(0, 14), 'the'], [w(0, 15), 'Moon']], CX, 520, 140, { f: 'it', c: C.yel, glow: 'rgba(0,0,0,0.85)' }); } });
  });
  // 1: seat one, seat two, nobody in it
  const s1 = (t) => view(t, [[3.8, -40, 0, 1.0, -0.01], [6.3, 0, 30, 1.04, 0.004], [8.2, 90, 130, 1.2, 0.016]], () => {
    layer(0.3, () => bg('p-grey')); layer(0.7, () => foto('cabin', t - 3.9, 540, 560, 880, { rot: 0.02, seed: 8, torn: 'tb', b: 26 }));
    const tick = (px, a, n, s, id, f) => { const [dx, dy] = fly(t, a, 0, 1200, 0.45); if (t < a) return; at(px + dx, 1120 + dy, id ? 0.03 : -0.035, 1, () => { paper(t, 'p-cream', 0, 0, 470, 720, 30 + id, 'b'); txt(n, 0, -268, 74, { c: C.ink }); K.x.save(); K.x.beginPath(); K.x.rect(-215, -235, 430, 420); K.x.clip(); K.x.fillStyle = id ? '#cfc6b2' : '#b9c3cc'; K.x.fillRect(-215, -235, 430, 420); f(); K.x.restore(); txt(s, 0, 282, 84, { f: 'it', c: id ? C.red : C.ink }); }); pin(px + dx, 785 + dy); };
    layer(1, () => { tick(285, 3.98, 'SEAT 1', 'him', 0, () => spr('man', t, 25, 30, 440, { lift: 10 }));
      tick(795, w(1, 3) - 0.05, 'SEAT 2', 'his wife', 1, () => { const g = E.in(seg(step(t), w(2, 2), 0.34)); if (g > 0) { spr(sil('woman', '#8f8774'), t, 0, 20, 450, { lift: 0, still: 1 }); } if (g < 1) { K.x.save(); K.x.translate(700 * g, -260 * g); K.x.rotate(g * 0.7); spr('woman', t, 0, 20, 450, { lift: 10 }); paper(t, 'p-red', 0, -20, 210, 220, 40, 'b', 0.06); txt('?', 0, 50, 200, { c: C.cream }); K.x.restore(); } });
      const q = seg(t, w(2, 5) - 0.05, 0.12); if (q > 0) at(795, 1130, 0.03, lerp(1.6, 1, E.out(q)), () => txt('?', 0, 130, 400, { f: 'mark', c: C.red })); line([585, 1428], [1000, 1385], seg(t, w(2, 2), 0.3), { w: 14 }); });
  });
  // 2: the series card
  const s2 = (t, a) => view(t, [[7.7, 0, 40, 1.12, 0.02], [10.2, 0, -10, 1.0, -0.006]], () => {
    layer(0.3, () => bg('p-red')); layer(0.7, () => paper(t, 'p-cream', 540, 920, 1010, 1240, 50, 'tb', -0.015));
    layer(1, () => { words(t, [[a - 0.1, 'Welcome'], [w(3, 1), 'back'], [w(3, 2), 'to']], CX, 430, 84, { f: 'it' }); hl(215, 655, 650, 150, E.io(seg(t, w(3, 5) - 0.1, 0.35))); words(t, [[w(3, 3), 'Save'], [w(3, 4), 'Their']], CX, 600, 176); words(t, [[w(3, 5), 'SEAT']], CX, 790, 200); });
    layer(1.15, () => { spr('chair', t, 540, 1190, 800, { lift: 26 }); const sw = Math.sin((t - a) * 4) * 0.05; at(505, 1010, sw - 0.04, 1, () => { paper(t, 'p-cream', 0, 70, 340, 130, 52, ''); txt('RESERVED', 0, 92, 62, { f: 'type', c: C.red }); }); pin(505, 1020); });
  });
  // 3: the airline needs a name
  const s3 = (t, a) => view(t, [[9.6, 0, -30, 1.1, -0.012], [12.0, 20, 10, 1.03, 0.004], [14.4, 60, 140, 1.24, 0.012]], () => {
    layer(0.3, () => bg('p-kraft')); layer(0.65, () => foto('type', t - a, 560, 620, 940, { rot: -0.025, seed: 9, torn: 'rb', b: 24 }));
    layer(1, () => { paper(t, 'p-cream', 590, 1265, 920, 560, 60, 'b', 0.02); at(590, 1265, 0.02, 1, () => { txt('PASSENGER LIST', 0, -190, 62, { f: 'type' }); K.x.fillStyle = C.ink; K.x.fillRect(-390, -160, 780, 5); txt('1.  Mr. Gates', -370, -50, 86, { f: 'type', al: 'left' }); txt('2.', -370, 130, 86, { f: 'type', al: 'left' }); K.x.fillRect(-250, 148, 590, 5); const s = 'Mrs. Gates', n = t < w(4, 12) ? 0 : t < w(4, 13) ? Math.min(5, 1 + Math.floor((t - w(4, 12)) / 0.05)) : Math.min(10, 6 + Math.floor((t - w(4, 13)) / 0.05)); txt(s.slice(0, n), -240, 130, 100, { f: 'type', al: 'left', c: C.red }); if (!n && Math.floor(t * 4) % 2) K.x.fillRect(-240, 50, 44, 84); ring(50, 100, 365, 96, seg(t, w(4, 13) + 0.28, 0.4), { w: 12 }); const q = seg(t, w(4, 4), 0.15); if (q && n === 0) { at(60, 110, -0.06, lerp(1.5, 1, q), () => txt('name?', 0, 0, 120, { f: 'mark', c: C.red })); } }); });
    layer(1.2, () => { const [dx] = fly(t, a + 0.05, -900, 0, 0.45); spr('agent', t, 265 + dx, 690, 660, { lift: 26, rot: 0.02, flip: 1 }); tape(t, 'THE AIRLINE', 235, 945, 50, { at: w(4, 1), rot: -0.04 }); });
  });
  // 4: the card comes out of the mailbox
  const s4 = (t, a) => view(t, [[13.8, 0, 0, 1.0, 0.008], [16.5, 30, 20, 1.1, -0.006]], () => {
    layer(0.3, () => bg('p-cream')); layer(0.7, () => foto('mail', t - a - 0.2, 540, 850, 930, { rot: -0.015, seed: 10, torn: 'tb', b: 28 }));
    layer(1, () => words(t, [[AT[5] - 0.05, 'Weeks'], [w(5, 1), 'later']], CX, 400, 130, { f: 'it' }));
    const p = E.io(seg(t, w(5, 3) - 0.1, 0.75)); if (p > 0) layer(1.1, () => card(lerp(735, 540, p), lerp(800, 960, p) - 190 * Math.sin(p * Math.PI), lerp(70, 900, p), lerp(1.3, -0.03, p), { name: 'Gates' }));
  });
  // 5: nobody flew, he kept it
  const s5 = (t) => view(t, [[16.3, 30, 20, 1.1, -0.006], [17.6, 0, 0, 1.0, 0.004], [20.8, 0, 60, 1.07, -0.008]], () => {
    layer(0.3, () => { bg('p-navy'); stars(t, 50); }); const k = w(6, 3), q = E.in(seg(t, k - 0.1, 0.4));
    layer(0.7, () => { if (t < k + 0.4) foto('crowd', t - 16.4, 540, 1420 + 900 * q + fly(t, 16.35, 0, 900, 0.5)[1], 1040, { rot: 0.02, seed: 12, torn: 't', b: 24 }); });
    const r = E.io(seg(t, w(6, 7) - 0.3, 0.55));
    layer(1, () => { card(540, lerp(960, 1010, r), lerp(900, 700, r), lerp(-0.03, -0.1, r), { name: 'Gates' }); });
    layer(1.1, () => { const [, dy] = fly(t, k + 0.15, 0, 1100, 0.5); if (t > k + 0.15) spr('suitcase', t, 540, 1330 + dy, 980, { lift: 30, rot: -0.01 }); });
    layer(0.35, () => { if (t < k) { words(t, [[AT[6] - 0.02, 'NOBODY']], CX, 400, 180, { c: C.cream }); words(t, [[w(6, 1), 'ever'], [w(6, 2), 'flew']], CX, 540, 140, { f: 'it', c: C.yel }); tape(t, '90,000+ on the list', 540, 1250, 56, { at: w(6, 1), rot: 0.03 }); }
      else { const y = Math.round(lerp(1969, 2018, E.io(seg(t, k + 0.1, w(6, 11) - k)))); txt(String(y), CX, 520, 270, { c: C.cream }); tape(t, 'NOW IN THE SMITHSONIAN', 540, 625, 54, { at: w(6, 11), rot: -0.02, bg: C.yel, c: C.ink }); } });
  });
  // 6: your chair, your client, nothing to hold on to
  const s6 = (t, a) => view(t, [[20.3, 0, -20, 1.06, 0.01], [22.6, 0, 20, 1.0, 0], [26.2, 0, 50, 1.09, -0.01]], () => {
    layer(0.3, () => bg('p-cream')); layer(0.6, () => paper(t, 'p-red', 540, 1700, 1500, 1300, 70, 't', -0.02));
    const go = w(7, 7), n = Math.max(0, step(t) - go), dx = 620 * E.in(clamp(n / 0.75)), hop = n > 0 ? -Math.abs(Math.sin(n * 9)) * 34 : 0;
    layer(0.5, () => { const k2 = w(7, 11); if (t < k2 - 0.1) { words(t, [[AT[7], 'Look'], [w(7, 2), 'at']], CX, 420, 130, { f: 'it' }); hl(150, 455, 780, 150, E.io(seg(t, w(7, 4), 0.3))); words(t, [[w(7, 3), 'your'], [w(7, 4), 'chair']], CX, 580, 170); }
      else { const nn = w(7, 14); foto('cal', t - w(7, 10), 285, 440, 350, { rot: -0.05, seed: 13, b: 20, once: 1 }); cross(285, 440, 140, t, w(7, 11) + 0.12); if (t > w(7, 13) - 0.14) { const [ex] = fly(t, w(7, 13) - 0.14, 700, 0, 0.35); card(780 + ex, 440, 460, 0.05, { name: '', top: 'NEXT VISIT', l1: 'NAME', l2: 'WHEN', no: '', pic: 'chair', pw: 230 }); cross(780 + ex, 440, 140, t, w(7, 13) + 0.14); } words(t, [[nn, 'Nothing'], [w(7, 15), 'to'], [w(7, 16), 'hold'], [w(7, 17), 'on'], [w(7, 18), 'to']], CX, 735, 108, { f: 'it', c: C.red, max: 860 }); } });
    layer(1.05, () => { spr('chair', t, 690, 1390, 690, { lift: 20 }); if (dx < 619) spr('client', t, 668 + dx, 1270 + hop, 590, { rot: n > 0 ? 0.03 * Math.sin(n * 9) + 0.05 : 0, lift: 24 }); spr('barber', t, 320, 1245, 530, { lift: 24, rot: 0.01 * Math.sin(t * 7) }); paper(t, 'p-cream', 540, 1960, 1500, 740, 71, 't'); });
  });
  // 7: the exact words
  const s7 = (t, a) => view(t, [[25.7, 0, 60, 1.16, -0.012], [27.6, 0, 0, 1.02, 0.004], [30.8, 0, -40, 1.08, 0.01]], () => {
    layer(0.3, () => bg('p-grey')); layer(0.9, () => { const i = [0, 1, 2, 3, 4, 3, 2, 1][Math.floor(t * 6) % 8]; spr('cut' + i, 0, 530, 1320, 1060, { lift: 28, still: 1 }); paper(t, 'p-red', 540, 2050, 1500, 760, 72, 't'); });
    layer(1, () => { const f = w(8, 6); if (t < f + 0.2) { words(t, [[AT[8], 'Before'], [w(8, 2), 'the'], [w(8, 3), 'cape']], CX, 470, 140, { f: 'it' }); words(t, [[w(8, 4), 'comes'], [w(8, 5), 'off']], CX, 620, 150); }
      if (t > f - 0.05) { const [, dy] = fly(t, f - 0.05, 0, -900, 0.42); at(540, 545 + dy, -0.015, 1, () => { paper(t, 'p-cream', 0, 0, 980, 560, 80, 'tb'); hl(-395, -62, 790, 122, E.io(seg(t, w(8, 10), 0.55))); words(t, [[w(8, 7), '\u201cWant'], [w(8, 8), 'me'], [w(8, 9), 'to']], 0, -120, 120, { max: 840 }); words(t, [[w(8, 10), 'save'], [w(8, 11), 'your'], [w(8, 12), 'seat,']], 0, 36, 140, { max: 800 }); words(t, [[w(8, 13), 'four'], [w(8, 14), 'weeks'], [w(8, 15), 'from'], [w(8, 16), 'today?\u201d']], 0, 180, 104, { f: 'it', max: 860 }); line([-400, 212], [30, 206], seg(t, w(8, 14) + 0.1, 0.3), { w: 12 }); }); tape(t, 'ASK THIS', 220, 290, 56, { at: f, rot: -0.05, bg: C.red }); } });
  });
  // 8: write it, hand it over
  const s8 = (t, a) => view(t, [[30.3, 0, 0, 1.0, 0.01], [33.5, 0, 20, 1.08, -0.008]], () => {
    layer(0.3, () => bg('p-kraft')); layer(0.7, () => foto('write', t - a, 540, 620, 960, { rot: 0.02, seed: 14, torn: 'tb', b: 26 }));
    const p = E.in(seg(t, w(9, 9), 0.75)); layer(1.1, () => card(540, lerp(1160, 1000, p) + fly(t, a, 0, 900, 0.4)[1], lerp(900, 1500, p), lerp(-0.03, 0.05, p), { top: 'YOUR SEAT IS SAVED', l1: 'FOR', l2: 'COME BACK IN', no: '4 weeks', hand: 'Marcus', hp: seg(t, w(9, 1), 0.9), pic: 'chair', pw: 250 }));
  });
  // 9: he found her
  const s9 = (t, a) => { const g = w(10, 4), q = E.in(seg(step(t), g - 0.12, 0.36)); view(t, [[33.2, 0, 0, 1.0, 0], [g, 0, 0, 1.04, 0], [DUR, 0, -50, 1.16, -0.01]], () => {
    layer(0.25, () => { bg('p-navy'); stars(t, 110); }); layer(0.45, () => spr('earth', t, 850, 860, 230, { lift: 0, rot: 0.25 }));
    layer(0.9, () => { spr('ground', t, 560, 1640, 1500, { lift: 0, still: 1, rot: -0.06 }); }); layer(1, () => spr('couple', t, 560, 1130, 345, { lift: 16 }));
    layer(1, () => { const s = AT[11]; if (t < s - 0.06) words(t, [[g, 'He'], [w(10, 5), 'found'], [w(10, 6), 'her.']], CX, 460, 176, { c: C.cream }); else { words(t, [[w(11, 0), 'Save'], [w(11, 1), 'their']], CX, 430, 150, { f: 'it', c: C.cream }); words(t, [[w(11, 2), 'seat.']], CX, 610, 230, { c: C.yel }); } });
    if (q < 1) layer(1.1, () => { K.x.save(); K.x.translate(-1200 * q, 200 * q); K.x.rotate(-0.5 * q); paper(t, 'p-cream', 540, 940, 820, 1060, 90, 'b', -0.02); K.x.save(); K.x.beginPath(); K.x.rect(170, 450, 740, 790); K.x.clip(); K.x.fillStyle = '#cfc6b2'; K.x.fillRect(170, 450, 740, 790); spr('woman', t, 540, 890, 800, { lift: 14 }); K.x.restore(); paper(t, 'p-red', 540, 820, 380, 400, 41, 'b', 0.05); txt('?', 540, 950, 360, { c: C.cream }); txt('Mrs. Gates', 540, 1380, 110, { f: 'type' }); K.x.restore(); pin(540, 430); }); }); };
  const f = [], F = (t, k, g) => f.push([t, k, g]);
  for (let i = 0; i < 7; i++) F(0.03 + i * 5.8, 'vox-projector', 0.42); F(0.1, 'vox-rumble', 0.55); F(w(0, 4), 'foley-paper-touch', 0.4);
  F(w(0, 7) - 0.1, 'foley-paper-slide', 0.5); F(w(0, 8), 'props-tape', 0.4); F(w(0, 11), 'vox-slap', 0.45); F(w(0, 12), 'vox-slap', 0.5); F(w(0, 13), 'whoosh-slow-soft', 0.5); F(w(0, 15) - 0.1, 'writing-marker-draw', 0.5); F(4.02, 'whoosh-medium-soft', 0.5);
  F(4.2, 'vox-slap', 0.4); F(w(1, 3), 'vox-slap', 0.5); F(w(2, 2), 'vox-rip', 0.5); F(w(2, 5), 'writing-marker-tick', 0.6); F(7.72, 'foley-paper-slide', 0.5); F(7.92, 'vox-slap', 0.65); F(w(3, 5) - 0.1, 'writing-highlighter', 0.5);
  F(9.75, 'vox-tear', 0.55); for (let i = 0; i < 3; i++) F(10.1 + i * 0.14, 'keyboard-letter-soft', 0.4); F(w(4, 4), 'writing-marker-tick', 0.55); for (let i = 0; i < 5; i++) F(w(4, 12) + i * 0.05, 'keyboard-letter-firm', 0.5); for (let i = 0; i < 5; i++) F(w(4, 13) + i * 0.05, 'keyboard-letter-medium', 0.5); F(w(4, 13) + 0.26, 'writing-marker-draw', 0.45);
  F(14.0, 'whoosh-medium-soft', 0.5); F(w(5, 3) - 0.1, 'foley-card-slide', 0.6); F(w(5, 3) + 0.5, 'foley-card-touch', 0.6); F(16.4, 'foley-paper-slide', 0.4); F(w(6, 2), 'impact-medium-soft', 0.5); F(w(6, 3) + 0.4, 'impact-light-firm', 0.55); F(w(6, 7), 'foley-card-slide', 0.5); for (let i = 0; i < 14; i++) F(w(6, 4) + i * 0.11, 'data-tick', 0.3); F(w(6, 11), 'props-tape', 0.45);
  F(20.45, 'vox-tear', 0.55); F(w(7, 4), 'writing-highlighter', 0.45); for (let i = 0; i < 3; i++) F(w(7, 7) + 0.15 + i * 0.33, 'foley-fabric-touch', 0.6); F(w(7, 11) - 0.05, 'props-page-turn', 0.5); F(w(7, 11) + 0.12, 'writing-marker-tick', 0.5); F(w(7, 11) + 0.27, 'writing-marker-tick', 0.5); F(w(7, 13) - 0.1, 'foley-card-slide', 0.5); F(w(7, 13) + 0.14, 'writing-marker-tick', 0.5); F(w(7, 13) + 0.29, 'writing-marker-tick', 0.5); F(w(7, 14), 'impact-light-soft', 0.5);
  F(25.95, 'whoosh-medium-soft', 0.5); F(26.3, 'scissors', 0.35); F(27.0, 'scissors', 0.3); F(w(8, 6), 'vox-slap', 0.5); F(w(8, 10), 'writing-highlighter', 0.5); F(w(8, 14) + 0.1, 'writing-marker-draw', 0.4); F(30.42, 'foley-paper-slide', 0.5); F(30.62, 'vox-slap', 0.6); F(w(9, 1), 'writing-pencil-write', 0.6); F(w(9, 9), 'foley-card-slide', 0.55);
  F(33.25, 'vox-tear', 0.5); F(w(10, 4) - 0.1, 'vox-rip', 0.55); F(w(10, 5), 'shimmer-medium-soft', 0.45); F(w(11, 2), 'impact-medium-soft', 0.5); F(DUR - 0.25, 'foley-paper-slide', 0.5); F(DUR - 0.02, 'vox-slap', 0.5);
  const im = {}; ['man', 'agent', 'woman', 'jet', 'client', 'barber', 'couple', 'suitcase', 'chair', 'moon', 'earth', 'ground', 'cut0', 'cut1', 'cut2', 'cut3', 'cut4'].forEach((k) => (im[k] = k + '.webp')); ['p-cream', 'p-grey', 'p-navy', 'p-kraft', 'p-red'].forEach((k) => (im[k] = k + '.jpg'));
  return { name: 'fastvox1', dur: DUR, badge: 'TRUE STORY', images: im, clips: { launch: 60, cabin: 48, type: 34, crowd: 34, write: 36, cal: 35, mail: 36 }, sfx: f, scenes: [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9].map((d, i) => [T[i], d]),
    trans: { 1: { kind: 'pan', d: 0.6, dx: 1 }, 2: { kind: 'drop', d: 0.5 }, 3: { kind: 'tear', d: 0.6, dir: 'v' }, 4: { kind: 'pan', d: 0.55, dy: 1 }, 5: { kind: 'cut' }, 6: { kind: 'tear', d: 0.6, dir: 'h' }, 7: { kind: 'pan', d: 0.55, dx: -1 }, 8: { kind: 'drop', d: 0.5 }, 9: { kind: 'tear', d: 0.55, dir: 'v' }, 10: { kind: 'drop', d: 0.55 } } };
});
