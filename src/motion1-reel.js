// "Save their seat" part 1 in the motion style. Track: "Thunder" (Arulo, Mixkit free licence), 95 BPM, drop on "It's Marcus".
// Marcus and Dana are made-up examples (labelled on screen).
(() => {
  const K = window.motionKit(), { x, W, H, CX, CY, C, E, clamp, lerp, seg, rnd, clip, fill, shade, vig, glow, type, fitSize, rise, slam, masked, scrim, lineW, rr, lift, card3d, layer, seat, cursor, wordmark } = K;
  const B = 60 / 95, D = 7.9, b = (n) => D + n * B;
  window.VO_AT = [0.1, b(-9), b(-7), 4.8, D, b(2), b(7), b(12), b(17.5), b(21.5), b(25), b(27.5)];
  const A = window.VO_AT, V = window.VO_CLIPS, say = (l, c = 0) => A[l] + V[l].chunks[c][1];
  const beat = (t) => { const p = ((t - D) / B) % 1; return Math.pow(1 - (p < 0 ? p + 1 : p), 3); };
  const warm = [[C.orange, 0.2, 0.2, 1.0, 0.9], [C.hot, 0.9, 0.55, 0.9, 0.7], [C.amber, 0.3, 1.0, 0.8, 1.1]];

  // 0-1: the two clients, split screen; the ticker band carries "30 days ago" from the first frame
  const L0 = layer(W, 300);
  const split = (t, a) => {
    const open = E.expo(seg(t, A[1] - 0.05, 0.5)), z = 1.25 - 0.22 * E.expo(seg(t, 0, 1.2)) + 0.03 * t;
    x.save(); x.translate(0, -70 * open); clip(x, 'clippers', t, 0, 0, W, 980, { z: z * 1.05, oy: -0.35 }); x.restore();
    x.save(); x.translate(0, 70 * open); clip(x, 'dye2', t + 0.3, 0, 940, W, 980, { z, ox: 0.1 }); x.restore();
    shade(0.18 + 0.5 * open);
    if (open < 1) {
      x.save(); x.translate(CX, CY + 10); x.rotate(-0.09); x.translate(-1500 * E.in(open), 0);
      lift(() => rr(-900, -140, 1800, 280, 0, C.orange), 60, 20); 
      const s = '30 DAYS AGO', sz = fitSize(s, 960), wd = lineW(s, sz) + 90; for (let i = -1; i < 3; i++) type(s, -470 + i * wd - t * 18, sz * 0.36, sz, { c: C.ink, al: 'left' });
      x.restore();
      const q = 1 - seg(t, A[1] - 0.1, 0.1); type('they both came in', CX, 640, 150, { f: 'it', a: q });
    }
    if (t > A[1] - 0.05) { slam(t, A[1], 'WHICH ONE\u2019S', CX, 890, fitSize('WHICH ONE\u2019S', 960)); slam(t, A[1] + 0.32, 'overdue?', CX, 1160, 320, { f: 'it', c: C.orange }); }
  };

  // 2-3: each client gets a card floating in front of their own name
  const cards = {}; const face = (key, name, sub, foot, o) => (t) => { const L = (cards[key] ||= layer(620, 860)); L.clear(); const k = L.k; k.save(); k.beginPath(); k.roundRect(0, 0, 620, 860, 44); k.clip(); clip(k, foot, t, 0, 0, 620, 860, o);
    const g = k.createLinearGradient(0, 500, 0, 860); g.addColorStop(0, 'rgba(8,7,7,0)'); g.addColorStop(1, 'rgba(8,7,7,0.88)'); k.fillStyle = g; k.fillRect(0, 400, 620, 460);
    K.type(sub, 44, 758, 74, { ctx: k, al: 'left', f: 'bold' }); K.type('last visit: 30 days ago', 46, 812, 36, { ctx: k, al: 'left', f: 'mid', c: '#e9ded0', tr: 0 }); k.restore(); return L.c; };
  const mCard = face('m', 'Marcus', 'fade', 'fade', { z: 1.05 }), dCard = face('d', 'Dana', 'color', 'dye', { z: 1.05 });
  const client = (name, card, foot, dir, light) => (t, a, z) => {
    if (light) glow(t, C.cream, [[C.orange, 0.1, 0.1, 0.9, 0.8], [C.hot, 1, 0.95, 0.9, 0.6]], 1); else { clip(x, foot, t + 1, 0, 0, W, H, { z: 1.3, filter: 'blur(14px) brightness(0.5)' }); shade(0.3); }
    const p = E.expo(seg(t, a, 0.7)), sz = fitSize(name, 940), c = light ? C.ink : C.cream, y = 640, drift = (t - a) * 40 * dir;
    type(name, CX + drift - 400 * dir * (1 - p), y, sz, { c }); type(name, CX - drift + 400 * dir * (1 - p), y + 1010 + sz * 0.1, sz, { c: C.orange });
    card3d(card(t), CX, 1010 + 14 * Math.sin(t * 2), 620, 860, { ry: dir * lerp(1.35, 0.3 - 0.28 * seg(t, a, 1.5), p), rz: dir * 0.045, s: lerp(0.7, 1.06, p) });
  };

  // countdown: one number per beat, the whole frame changes colour each time
  const count = (t) => { const i = Math.min(2, Math.floor((t - b(-3)) / B)), a = b(-3 + i), p = seg(t, a, B), bg = [C.ink, C.cream, C.orange][i], fg = [C.cream, C.ink, C.ink][i];
    fill(bg); if (i === 0) clip(x, 'clock', t * 1.6, 0, 0, W, H, { z: 1.5 + p * 0.4 }), shade(0.35);
    x.save(); x.translate(CX, CY); const k = 1.15 - 0.15 * E.expo(p * 1.4) + p * 0.05; for (let r = 5; r >= 0; r--) { x.save(); x.scale(k * (1 + r * 0.34 * p), k * (1 + r * 0.34 * p)); type(String(3 - i), 0, 400, 1150, { c: fg, a: r ? 0.28 * (1 - r / 6) : 1, stroke: r ? 5 : 0 }); x.restore(); } x.restore();
    type('take a guess', CX, 1690, 120, { f: 'it', c: fg }); };

  // the drop: his name, everywhere
  const cuts = ['lineup', 'cut', 'barber', 'fade'];
  const drop = (t, a) => { const n = Math.floor((t - a) / (B / 2)), f = cuts[n % 4]; fill(C.orange);
    const s = 'MARCUS', sz = 350, wd = lineW(s, sz) + 60; for (let i = 0; i < 8; i++) { const dir = i % 2 ? 1 : -1, off = ((t - a) * 420 * dir) % wd; for (let k = -2; k < 3; k++) type(s, CX + off + k * wd, 250 + i * 262, sz, { c: C.ink, a: 0.93 }); }
    const k = 1.12 - 0.12 * E.expo(seg(t, a + n * B / 2, 0.25)); x.save(); x.translate(CX, CY); x.scale(k, k); x.rotate(-0.03 + 0.03 * (n % 3)); lift(() => rr(-340, -470, 680, 940, 0, C.ink), 90, 50); clip(x, f, t + n * 0.7, -340, -470, 680, 940, { z: 1.1, filter: 'contrast(1.15)' }); x.restore();
    slam(t, a, 'it\u2019s', 215, 560, 250, { f: 'it', c: C.cream, rot: -0.08 }); };

  // 5-6: visits on a line, the camera rides along it. px(day) is the road
  const dayPx = 78, road = (d) => 960 + 120 * Math.sin(d * 0.21);
  const photo = (foot, t, px, py, r, ring, a = 1) => { if (a <= 0) return; x.save(); x.translate(px, py); x.scale(a, a); x.beginPath(); x.arc(0, 0, r + 12, 0, 7); x.fillStyle = ring; x.fill(); x.beginPath(); x.arc(0, 0, r, 0, 7); x.clip(); clip(x, foot, t, -r, -r, r * 2, r * 2, { z: 1.15 }); x.restore(); };
  const line = (from, to, c, w, dash) => { x.save(); x.beginPath(); for (let d = from; d <= to + 0.001; d += 0.25) { const m = Math.min(d, to); d === from ? x.moveTo(m * dayPx, road(m)) : x.lineTo(m * dayPx, road(m)); } x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; if (dash) x.setLineDash(dash); x.stroke(); x.restore(); };
  const ruler = (from, to, c) => { for (let d = from; d <= to; d++) { x.fillStyle = c; x.fillRect(d * dayPx - 2, road(d) + 78, 4, d % 7 ? 18 : 40); } };
  const marcus = (t, a, z) => { const s2 = say(5, 1);
    glow(t, C.ink, [[C.hot, 0.8, 0.9, 0.9 * seg(t, s2 - 0.3, 0.6), 0.8], [C.orange, 0.2, 0.15, 0.6, 0.6]], 0.75);
    const day = t < s2 - 0.25 ? lerp(-28, 0, E.io(seg(t, a - 0.1, 1.5))) : lerp(0, 16, E.io(seg(t, s2 - 0.25, 1.25))), late = Math.max(0, Math.round(day)), zoom = lerp(1.0, 0.86, seg(t, a, 3));
    x.save(); x.translate(CX + 90, CY); x.scale(zoom, zoom); x.rotate(-0.05); x.translate(-day * dayPx, -960);
    ruler(-46, 26, 'rgba(243,238,230,0.35)'); line(-46, Math.min(day, 0), C.cream, 14); if (day > 0) line(0, day, C.hot, 16);
    [-42, -28, -14].forEach((d, i) => photo(['cut', 'fade', 'lineup'][i], t, d * dayPx, road(d), 150, C.cream, E.spring(seg(day, d - 1.5, 3))));
    x.save(); x.setLineDash([22, 20]); x.lineDashOffset = -t * 60; x.lineWidth = 9; x.strokeStyle = C.orange; x.beginPath(); x.arc(0, road(0), 158, 0, 7); x.stroke(); x.restore();
    type('due here', 0, road(0) + 250, 92, { f: 'it', c: C.orange, a: seg(day, -6, 5) });
    x.beginPath(); x.arc(day * dayPx, road(day), 26 + 10 * beat(t), 0, 7); x.fillStyle = day > 0 ? C.hot : C.cream; x.fill(); x.restore();
    if (t < s2 - 0.25) { rise(t, a + 0.05, 'every 2', CX, 560, 250); rise(t, a + 0.3, 'weeks', CX, 1560, 300, { f: 'it', c: C.orange }); }
    else { const p = E.expo(seg(t, s2 - 0.2, 0.4)); type(String(late), CX, 690, 460, { a: p, c: C.cream }); rise(t, s2, 'days late', CX, 1590, 250, { f: 'it', c: C.hot }); } };
  const dana = (t, a) => { const s2 = say(6, 1); glow(t, C.cream, [[C.amber, 0.1, 0.9, 0.9, 0.7], [C.orange, 1, 0.1, 0.7, 0.8]], 1);
    const p = E.io(seg(t, a + 0.1, 1.5)), r = 380, y = 1000; x.save(); x.translate(CX, y); x.rotate(-Math.PI / 2 + (1 - p) * -0.6); const k = 1 + 0.025 * beat(t); x.scale(k, k);
    x.lineCap = 'butt'; for (let i = 0; i < 56; i++) { const q = i / 56 * Math.PI * 2, on = i < 30 * p; x.save(); x.rotate(q); rr(r, -11, on ? 105 : 60, 22, 11, on ? C.ink : 'rgba(11,10,10,0.2)'); x.restore(); } x.restore();
    photo('dye', t, CX, y, 310, C.cream, E.spring(seg(t, a + 0.05, 0.9)));
    if (t < s2 - 0.05) { rise(t, a, 'every 8 weeks', CX, 480, 160, { c: C.ink }); type('day ' + Math.round(30 * p) + ' of 56', CX, 1640, 110, { f: 'it', c: C.ink, a: seg(t, a + 0.4, 0.3) }); }
    else { rise(t, s2, 'right on time', CX, 480, 165, { c: C.ink }); type('26 days to go', CX, 1640, 130, { f: 'it', c: '#c8431a', a: E.expo(seg(t, s2 + 0.1, 0.3)) }); } };

  // 7: the calendar only shows bookings; dive into the empty square and it is an empty chair
  const cal = layer(1400, 1900), names = ['Jo', 'Ana', 'Rob', 'Tia', 'Lee', 'Max', 'Kim', 'Sam', 'Eva', 'Dre', 'Mia', 'Ty', 'Bea', 'Cal', 'Ivy', 'Gus', 'Nia', 'Ray', 'Zoe'];
  const HX = 3, HY = 3, cw = 1400 / 5, ch = 1900 / 6;
  const calendar = (t, a) => { const s2 = say(7, 1), k = cal.k; cal.clear(); k.fillStyle = C.cream; k.beginPath(); k.roundRect(0, 0, 1400, 1900, 50); k.fill();
    for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) { const i = r * 5 + c, px = c * cw, py = r * ch, hole = c === HX && r === HY; k.strokeStyle = 'rgba(11,10,10,0.16)'; k.lineWidth = 3; k.strokeRect(px, py, cw, ch); if (!hole) type(String(i + 1), px + 24, py + 58, 42, { ctx: k, al: 'left', f: 'mid', c: C.mute });
      if (hole) clip(k, 'chair', t, px + 2, py + 2, cw - 4, ch - 4, { z: 1.05, ox: 0.55 });
      else { const p = E.spring(seg(t, a + 0.1 + rnd(i) * 0.8, 0.6)); if (p > 0) { k.save(); k.translate(px + cw / 2, py + ch / 2 + 26); k.scale(p, p); K.rr(-112, -52, 224, 104, 52, i % 4 === 1 ? C.orange : C.ink, k); type(names[i % names.length], 0, 20, 58, { ctx: k, f: 'bold', c: i % 4 === 1 ? C.ink : C.cream }); k.restore(); } } }
    glow(t, C.ink, [[C.orange, 0.15, 0.1, 0.8, 0.6], [C.hot, 0.95, 0.9, 0.7, 0.8]], 0.8);
    const dive = E.io(seg(t, s2 + 0.3, 0.85)), tilt = lerp(0.75, 0.42, seg(t, a, 2)) * (1 - E.out(seg(t, s2 + 0.1, 0.7))), s = lerp(lerp(0.78, 0.86, seg(t, a, 2)), 6.3, dive * dive);
    const hx = (HX + 0.5) * cw - 700, hy = (HY + 0.5) * ch - 950, q = E.out(seg(t, s2 + 0.2, 0.95));
    card3d(cal.c, CX - hx * s * q, CY + 60 * (1 - q) - hy * s * q, 1400, 1900, { rx: tilt, rz: -0.16 * (1 - q), s, shadow: false });
    if (q > 0.97) clip(x, 'chair', t, CX - cw * s / 2, CY - ch * s / 2, cw * s, ch * s, { z: 1.05, ox: 0.55 });
    scrim(430, 330, 0.9); scrim(1560, 360, 0.92); { const g = x.createLinearGradient(0, 1540, 0, 1700); g.addColorStop(0, 'rgba(8,7,7,0)'); g.addColorStop(1, 'rgba(8,7,7,0.9)'); x.fillStyle = g; x.fillRect(0, 1540, W, H - 1540); }
    if (t < s2 - 0.05) { rise(t, a, 'your calendar', CX, 480, 170); rise(t, a + 0.75, 'won\u2019t tell you', CX, 1600, 190, { f: 'it', c: C.orange }); }
    else { rise(t, s2, 'it only shows', CX, 480, 170); rise(t, s2 + 0.45, 'who\u2019s coming', CX, 1600, 210, { f: 'it', c: C.orange }); } };

  // 8-9: the fix, typed in, then the overdue row jumps out
  const rows = [['Marcus', '2 weeks', '16 days late'], ['Dana', '8 weeks', ''], ['Jo', '5 weeks', '']];
  const ui = (t, a) => { const s9 = A[9], hit = E.io(seg(t, s9 + 0.1, 0.5)), push = E.out(seg(t, a, 0.7));
    clip(x, 'tools', t, 0, 0, W, H, { z: 1.25 + 0.04 * (t - a), filter: 'blur(7px) brightness(0.55)' }); glow(t, '#000000', warm, 0.0); shade(0.25);
    if (t < s9) { rise(t, a, 'write how often', CX, 470, 158); } else rise(t, s9, 'past their number?', CX, 470, 132);
    x.save(); x.translate(CX, 1000); const tz = lerp(0.8, 1, push) * (1 + 0.012 * beat(t)); x.scale(tz, tz); x.rotate(lerp(-0.09, -0.025, push)); x.translate(0, (1 - push) * 900);
    lift(() => { const g = x.createLinearGradient(-470, -400, 470, 400); g.addColorStop(0, C.amber); g.addColorStop(0.5, C.orange); g.addColorStop(1, C.hot); rr(-476, -396, 952, 792, 60, g); }, 120, 60, 'rgba(255,90,40,0.5)'); rr(-466, -386, 932, 772, 52, C.cream);
    rows.forEach(([n, g, l], i) => { const y = -262 + i * 262, on = i === 0 ? hit : 0; x.save(); x.translate(0, y); if (i && hit) x.globalAlpha *= 1 - 0.65 * hit; x.scale(1 + 0.07 * on, 1 + 0.07 * on); rr(-430, -108, 860, 216, 40, i === 0 && hit > 0 ? `rgba(255,106,43,${hit})` : 'rgba(11,10,10,0.06)');
      type(n, -385, 34, 96, { al: 'left', f: 'bold', c: C.ink }); const st = a + 0.35 + i * 0.5, chars = Math.floor(seg(t, st, 0.42) * g.length + 0.001), txt = g.slice(0, chars), caret = t > st - 0.15 && t < st + 0.5; 
      if (i === 0 && hit > 0.5) type(l, 385, 28, 74, { al: 'right', f: 'it', c: C.ink, a: seg(hit, 0.5, 0.5) }); else type(txt + (caret ? '|' : ''), 385, 28, 74, { al: 'right', f: 'mid', c: '#c8431a', tr: -0.02 }); x.restore(); });
    x.restore();
    const cp = E.io(seg(t, s9 + 0.15, 0.55)), press = Math.max(0, 1 - Math.abs(t - (say(9, 1) + 0.02)) / 0.12); 
    if (t > say(9, 1) - 0.1) slam(t, say(9, 1), 'TEXT THEM FIRST', CX, 1640, fitSize('TEXT THEM FIRST', 960, 'big', -0.01), { c: C.cream, tr: -0.01 }); else if (t < s9) rise(t, say(8, 1), 'next to every name', CX, 1600, 150, { f: 'it', c: C.orange });
    if (t > s9) cursor(lerp(1150, 700, cp), lerp(1500, 770, cp), 1.5, press); 
    const wipe = E.in(seg(t, say(9, 1) + 0.62, 0.4)); if (wipe > 0) { x.beginPath(); x.arc(700, 770, wipe * 1700, 0, 7); x.fillStyle = C.orange; x.fill(); } };

  // 10: next part
  const next = (t, a) => { fill(C.orange); const p = E.expo(seg(t, a, 0.5)); for (let r = 0; r < 4; r++) type('PART 2', CX, 560 + r * 330 + (t - a) * 30 * (r % 2 ? 1 : -1), fitSize('PART 2', 1040), { c: C.ink, stroke: r === 0 ? 0 : 4, a: r === 0 ? 1 : 0.28 });
    x.save(); x.translate(CX, 1130); x.rotate(-0.04); x.scale(p, p); lift(() => rr(-430, -230, 860, 430, 84, C.cream), 90, 50); type('Hey Marcus,', -350, -60, 108, { al: 'left', f: 'bold', c: C.ink }); for (let i = 0; i < 3; i++) { const j = Math.max(0, Math.sin(t * 9 - i * 0.7)); x.beginPath(); x.arc(-310 + i * 92, 86 - j * 26, 30, 0, 7); x.fillStyle = C.orange; x.fill(); } x.restore();
    rise(t, a + 0.35, 'what to say', CX, 1660, 230, { f: 'it', c: C.ink }); };

  // 11: sign-off, always the same: the real chair, "save their seat", five seats
  const end = (t, a) => { const p = seg(t, a, 3); clip(x, 'chair', 0.3 + (t - a) * 0.7, 0, 0, W, H, { z: 1.16 - 0.1 * p, ox: 0.62, filter: 'contrast(1.05) saturate(1.1)' }); shade(0.12); vig(0.9);
    rise(t, a, 'save their', CX, 470, 230, { f: 'it' }); slam(t, say(11) + 0.42, 'SEAT', CX, 790, fitSize('SEAT', 900), { c: C.orange });
    const q = E.expo(seg(t, a + 0.8, 0.5)); x.save(); x.globalAlpha = q; for (let i = 0; i < 5; i++) seat(CX + (i - 2) * 96, 1500, 1.45, i === 0 ? C.orange : 'rgba(243,238,230,0.4)'); type('part 2 next', CX, 1640, 84, { f: 'it' }); x.restore(); wordmark(1715, 210, q); };

  const cutsAt = [0, A[2] - 0.05, A[3] - 0.03, b(-3), D, b(2), b(7), b(12), b(17.5) - 0.04, b(25) - 0.06, b(27.5) - 0.02, 28.3];
  const F = [split, client('MARCUS', mCard, 'lineup', 1, false), client('DANA', dCard, 'dye2', -1, true), count, drop, marcus, dana, calendar, ui, next, end];
  const S = (t, kind, gain) => ({ t, kind, gain });
  window.motionReel(K, { name: 'motion1', dur: 28.3, scenes: F.map((f, i) => [cutsAt[i], cutsAt[i + 1], f]),
    whips: [[cutsAt[1], -1500, 0], [cutsAt[2], 1500, 0], [cutsAt[5], -1600, 0], [cutsAt[6], 0, -2100], [cutsAt[7], 1500, 0], [cutsAt[8], 0, 2100], [cutsAt[10], 0, -2100]],
    punches: [[D, 0.35], [b(1), 0.08], [A[1], 0.12]], flashes: [[D, '#ffffff', 0.35]],
    header: (t) => { if (t > cutsAt[10]) return; const dark = t > cutsAt[2] && t < cutsAt[3] || t > cutsAt[6] && t < cutsAt[7]; rr(CX - 262, 150, 524, 74, 37, 'rgba(11,10,10,0.82)'); type('SAVE THEIR SEAT', CX - 226, 198, 32, { al: 'left', f: 'bold', tr: 0.04 }); rr(CX + 106, 162, 144, 50, 25, C.orange); type('PART 1/5', CX + 178, 197, 28, { f: 'bold', c: C.ink, tr: -0.01 });
      if (t > cutsAt[1] && t < cutsAt[7]) type('example clients', CX, 268, 28, { f: 'mid', c: dark ? C.ink : C.cream, a: 0.7, tr: 0 }); },
    track: { file: 'assets/music/thunder.mp3', from: 20.2 - D, dropAt: D, pre: 2.6, post: 0.5 },
    sfx: [S(cutsAt[1], 'whoosh', 0.5), S(cutsAt[2], 'whoosh', 0.5), S(b(-3), 'tick', 0.8), S(b(-2), 'tick', 0.9), S(b(-1), 'tick', 1), S(D, 'riser', 0.5), S(cutsAt[5], 'whoosh', 0.45), S(say(5, 1) - 0.1, 'count', 0.2), S(cutsAt[6], 'whoosh', 0.45), S(cutsAt[7], 'whoosh', 0.45), S(cutsAt[8], 'whoosh', 0.45), S(A[8] + 0.35, 'type', 0.3), S(say(9, 1) + 0.02, 'click', 0.8), S(A[10] + 0.05, 'msg', 0.35), S(cutsAt[10], 'whoosh', 0.45), S(b(29), 'chime', 0.6)] });
})();
