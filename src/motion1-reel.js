// "Save their seat" part 1, one continuous take (owner 2026-12-28: "always have something come from something").
// No cuts: band -> pill -> countdown circle -> burst -> timeline dot -> dial -> calendar -> empty chair -> list -> message -> chair.
// Track: "Thunder" (Arulo, Mixkit free licence), 95 BPM, drop on "It's Marcus". Marcus and Dana are made-up examples (labelled).
(() => {
  const K = window.motionKit(), { x, W, H, CX, CY, C, E, clamp, lerp, seg, rnd, clip, fill, shade, vig, glow, type, fitSize, lineW, scrim, slam, rr, lift, track, shape, line, seat, cursor, wordmark } = K;
  const B = 60 / 95, D = 7.9, b = (n) => D + n * B;
  window.VO_AT = [0.1, b(-9), b(-7), 4.8, D, b(2), b(7), b(12), b(17.5), b(22.5), b(26.5), b(29.5)];
  const A = window.VO_AT, V = window.VO_CLIPS, say = (l, c = 0) => A[l] + V[l].chunks[c][1], DUR = 30.3, LP = DUR - 1.2; // 48 beats = 12 bars, so picture and music both loop
  const Q = A[1] - 0.12, M = A[2] - 0.12, N = A[3] - 0.14, K3 = b(-3), R = b(2) - 0.05, L8 = say(5, 1) - 0.15, G = b(7) - 0.1, CAL = b(12) - 0.1, DIVE = say(7, 1) + 0.25, UI = b(17.5) - 0.12, ROW = A[9] + 0.1, TAP = say(9, 1) + 0.12, MSG = b(26.5) - 0.2, END = b(29.5) - 0.12;
  const foot = (name, t, o) => (w, h) => clip(x, name, t, -w / 2, -h / 2, w, h, o);

  // ---------- backgrounds: each one spreads out of (or shrinks into) the object on stage
  const night = (t) => glow(t, C.ink, [[C.orange, 0.15, 0.1, 0.8, 0.6], [C.hot, 1.05, 1.0, 0.5, 0.8]], 1), red = (t) => glow(t, C.ink, [[C.hot, 0.8, 1.02, 0.8 * E.out(seg(t, L8, 0.9)) + 0.001, 0.8], [C.orange, 0.2, 0.12, 0.7, 0.6]], 1), day = (t) => glow(t, C.cream, [[C.orange, 0.05, 0.08, 0.8, 0.7], [C.amber, 1, 0.95, 0.8, 0.6]], 1);
  const spread = (t, at, px, py, d, draw, e = E.out) => { const p = seg(t, at, d); if (p <= 0) return; if (p >= 1) return draw(t); x.save(); x.beginPath(); x.arc(px, py, e(p) * 2000, 0, 7); x.clip(); draw(t); x.restore(); };
  const shrink = (t, at, px, py, d, draw) => { const p = seg(t, at, d); if (p >= 1) return; x.save(); x.beginPath(); x.arc(px, py, Math.max(0, (1 - E.out(p)) * 1500 * (1 - 0.2 * p)), 0, 7); x.clip(); draw(t); x.restore(); };

  // ---------- the two clients: halves of the screen -> cards -> thumbnails
  const mBox = (t) => track(t, [[0, [540, 490, 1080, 980, 0, 0]], [Q, [292, 1290, 430, 580, 46, -0.05], 0.8], [M, [540, 1030, 640, 860, 52, 0.035], 0.8], [N, [190, 1600, 250, 330, 36, -0.12], 0.8], [K3 - 0.08, [262, 520, 380, 460, 44, -0.07], 0.8], [D - 0.03, [540, 985, 690, 940, 56, -0.03], 0.7], [R, [630, 960, 300, 300, 150, 0], 0.6]]);
  const dBox = (t) => track(t, [[0, [540, 1430, 1080, 980, 0, 0]], [Q + 0.05, [788, 1290, 430, 580, 46, 0.05], 0.8], [M, [900, 1600, 250, 330, 36, 0.12], 0.8], [N, [540, 1030, 640, 860, 52, -0.035], 0.8], [K3 - 0.08, [818, 520, 380, 460, 44, 0.07], 0.8], [D - 0.03, [1500, 200, 380, 460, 44, 0.9], 0.45, E.out]]);
  const quick = ['lineup', 'cut', 'barber', 'fade'];
  const marcusClip = (t) => (t < D ? 'clippers' : quick[Math.min(3, Math.floor((t - D) / (B / 2)))]);
  const cardNote = (t, a, z, title) => (w, h) => { const p = E.out(seg(t, a, 0.35)) * (1 - seg(t, z - 0.15, 0.15)); if (p <= 0) return; const g = x.createLinearGradient(0, h * 0.05, 0, h / 2); g.addColorStop(0, 'rgba(8,7,7,0)'); g.addColorStop(1, `rgba(8,7,7,${0.85 * p})`); x.fillStyle = g; x.fillRect(-w / 2, 0, w, h / 2); type('last visit: 30 days ago', -w / 2 + 46, h / 2 - 104 + (1 - p) * 30, 42, { al: 'left', f: 'mid', c: C.cream, a: p, tr: 0 }); };
  const name = (t, a, z, s, c, box) => { if (t < a || t > z) return; const p = E.spring(seg(t, a, 0.8)), q = E.in(seg(t, z - 0.22, 0.22)), sz = fitSize(s, 930), k = lerp(0.35, 1, p) * (1 - 0.6 * q); // the name comes out from behind the card and goes back
    for (const [dy, col] of [[-1, c]]) { const y = lerp(box[1], dy < 0 ? 655 - sz * 0.0 : 1470 + sz * 0.72, p * (1 - q)); x.save(); x.translate(CX, y - sz * 0.36 + (1 - p * (1 - q)) * sz * 0.36); x.scale(k, k); type(s, 0, sz * 0.36, sz, { c: col, a: 1 - q }); x.restore(); } };

  // ---------- the orange thing: band -> "overdue?" pill -> service tag -> countdown circle -> burst
  const oBox = (t) => track(t, [[0, [540, 970, 1500, 270, 0, -0.09]], [Q, [540, 810, 800, 250, 125, -0.03], 0.8], [M, [350, 640 + 830, 300, 118, 59, 0.035], 0.75], [N, [350, 1470, 320, 118, 59, -0.035], 0.6], [K3 - 0.08, [540, 1180, 640, 640, 320, 0], 0.65], [b(-2), [540, 1180, 740, 740, 370, 0], 0.6], [b(-1), [540, 1180, 860, 860, 430, 0], 0.6], [D - 0.14, [540, 1180, 700, 700, 350, 0], 0.13, E.out], [D, [540, 1000, 3400, 3400, 1700, 0], 0.32, E.out]]);
  const swap = (t, a, z) => clamp(Math.min(seg(t, a, 0.16), z == null ? 1 : 1 - seg(t, z - 0.1, 0.12)));
  const orange = (t) => { const bx = oBox(t), n = t < K3 ? -1 : Math.min(2, Math.floor((t - K3) / B)), dark = n === 1;
    shape(bx, { fill: dark ? C.ink : C.orange, shadow: t > Q && t < D ? 0.35 : 0 }, (w, h) => {
      if (n === 0) { clip(x, 'clock', t * 1.6, -w / 2, -h / 2, w, h, { z: 1.62 }); shade(0.42); }
      const s0 = fitSize('30 DAYS AGO', 960); type('30 DAYS AGO', 14 - t * 14, s0 * 0.36, s0, { c: C.ink, a: swap(t, -1, Q + 0.08) });
      type('overdue?', 0, 70, 236, { f: 'it', c: C.ink, a: swap(t, Q + 0.12, M + 0.06) });
      type('fade', 0, 26, 76, { f: 'bold', c: C.ink, a: swap(t, M + 0.12, N + 0.06) }); type('color', 0, 26, 76, { f: 'bold', c: C.ink, a: swap(t, N + 0.12, K3 - 0.02) });
      if (n >= 0 && t < D) { const p = E.expo(seg(t, b(-3 + n), 0.35)), k = h / 860; x.save(); x.scale(k, k); if (n) type(String(4 - n), 0, 250 - p * 900, 700, { c: n === 2 ? C.ink : C.cream, a: 1 - p }); type(String(3 - n), 0, 250 + (1 - p) * 700, 700, { c: n === 2 ? C.ink : C.cream }); x.restore(); } }); };

  // ---------- the drop
  const rows = (t) => { const a = D + 0.04, z = R + 0.05; if (t < a || t > z + 0.25) return; const sz = 350, wd = lineW('MARCUS', sz) + 60, p = E.expo(seg(t, a, 0.5)), q = E.in(seg(t, z - 0.05, 0.28)); x.save(); x.translate(CX, 985); x.scale(1 - 0.75 * q, lerp(0.15, 1, p) * (1 - 0.85 * q)); x.globalAlpha *= 1 - q; for (let i = 0; i < 8; i++) { const dir = i % 2 ? 1 : -1, off = ((t - a) * 420 * dir) % wd; for (let k = -2; k < 3; k++) type('MARCUS', off + k * wd, -735 + i * 262, sz, { c: C.ink }); } x.restore(); };

  // ---------- Marcus's timeline: his card is the first visit, the dot leaves it and draws the line
  const px = 78, road = (d) => 120 * Math.sin(d * 0.21), HX0 = 630, dayAt = (t) => (t < L8 ? lerp(-28, 0, E.io(seg(t, R + 0.3, 1.3))) : lerp(0, 16, E.io(seg(t, L8, 1.2))));
  const time = (t) => { if (t < R + 0.12 || t > G + 0.3) return; const d = dayAt(t), out = E.in(seg(t, G - 0.12, 0.25)), inn = E.out(seg(t, R + 0.2, 0.4));
    x.save(); x.translate(HX0, 960); x.scale(1 - 0.5 * out, 1 - out); x.globalAlpha *= inn * (1 - out); x.rotate(-0.05 * inn); x.translate(-d * px, -road(d));
    for (let i = -46; i <= 26; i++) { x.fillStyle = 'rgba(243,238,230,0.35)'; x.fillRect(i * px - 2, road(i) + 78, 4, i % 7 ? 18 : 40); }
    const path = (f, to, c, w) => { x.beginPath(); for (let k = f; k < to; k += 0.25) k === f ? x.moveTo(k * px, road(k)) : x.lineTo(k * px, road(k)); x.lineTo(to * px, road(to)); x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; x.stroke(); };
    path(-28, Math.min(d, 0), C.cream, 14); if (d > 0) path(0, d, C.hot, 16);
    [[-28, 'fade'], [-14, 'lineup']].forEach(([v, f]) => { const g = v === -28 ? 1 : E.spring(seg(d, v - 1, 4)); if (g <= 0 || (v === -28 && t < R + 0.45)) return; x.save(); x.translate(v * px, road(v)); x.scale(g, g); x.beginPath(); x.arc(0, 0, 162, 0, 7); x.fillStyle = C.cream; x.fill(); x.beginPath(); x.arc(0, 0, 150, 0, 7); x.clip(); clip(x, f, t, -150, -150, 300, 300, {}); x.restore(); });
    const due = E.spring(seg(d, -9, 5)); if (due > 0) { x.save(); x.translate(0, road(0)); x.scale(due, due); x.setLineDash([22, 20]); x.lineDashOffset = -t * 60; x.lineWidth = 9; x.strokeStyle = C.orange; x.beginPath(); x.arc(0, 0, 158, 0, 7); x.stroke(); type('due here', 0, 252, 92, { f: 'it', c: C.orange }); x.restore(); }
    x.restore();
    const late = Math.max(0, Math.round(d)); // the number pops out of the dot and drops back into it
    if (t > L8 + 0.05) { const p = E.spring(seg(t, L8 + 0.05, 0.8)), k = Math.max(0, p * (1 - out)); x.save(); x.translate(lerp(HX0, CX, p * (1 - out)), lerp(960, 535, p * (1 - out))); x.scale(k, k); type(String(late), 0, 165, 460); x.restore(); } };

  // ---------- the dot: rides the line, turns red, swells into Dana's dial, then becomes the empty square
  const cell = 180, gx = (c) => CX + (c - 2) * cell, gy = (r) => 1045 + (r - 2.5) * cell, HC = 3, HR = 3;
  const dot = (t) => track(t, [[0, [HX0, 960, 0, 0, 0, 0]], [R + 0.25, [HX0, 960, 56, 56, 28, 0], 0.4], [G, [CX, 1000, 620, 620, 310, 0], 0.8], [CAL, [gx(HC), gy(HR), cell - 8, cell - 8, 24, 0], 0.7, E.io]]);
  const names = ['Jo', 'Ana', 'Rob', 'Tia', 'Lee', 'Max', 'Kim', 'Sam', 'Eva', 'Dre', 'Mia', 'Ty', 'Bea', 'Cal', 'Ivy', 'Gus', 'Nia', 'Ray', 'Zoe'];
  const zoomAt = (t) => { const p = E.io(seg(t, DIVE, 0.95)); return [Math.exp(Math.log(11.6) * p), p]; };
  const cam = (t, fn) => { const [z, p] = zoomAt(t); x.save(); x.translate(lerp(CX, CX, p), lerp(1045, CY, p)); x.scale(z, z); x.rotate(-0.06 * E.out(seg(t, CAL + 0.1, 0.8)) * (1 - p)); x.translate(-lerp(CX, gx(HC), Math.min(1, p * 1.6)), -lerp(1045, gy(HR), Math.min(1, p * 1.6))); fn(); x.restore(); };
  const dial = (t) => { if (t < G + 0.05 || t > UI + 0.4) return; const p = E.io(seg(t, G + 0.35, 1.3)), born = E.spring(seg(t, G + 0.12, 0.8)), m = seg(t, CAL, 1);
    for (let i = 0; i < 56; i++) { const q = i / 56 * Math.PI * 2 - Math.PI / 2, on = i < 30 * p, rad = lerp(300, on ? 432 : 410, born), lm = E.io(seg(t, CAL + 0.012 * i, 0.62)), len = on ? 105 : 60; if (i === HR * 5 + HC && lm > 0.5) continue;
      if (i >= 30) { if (m < 0.4) { x.save(); x.globalAlpha *= 1 - m / 0.4; x.translate(CX + Math.cos(q) * rad, 1000 + Math.sin(q) * rad); x.rotate(q); rr(-len / 2, -11, len, 22, 11, 'rgba(11,10,10,0.2)'); x.restore(); } continue; }
      const c = i % 5, r = Math.floor(i / 5), tx = gx(c), ty = gy(r) + 12; x.save(); x.translate(lerp(CX + Math.cos(q) * rad, tx, lm), lerp(1000 + Math.sin(q) * rad, ty, lm)); x.rotate(lerp(q, 0, lm)); const w = lerp(len, 142, lm), h = lerp(22, 68, lm), hi = i % 4 === 1; rr(-w / 2, -h / 2, w, h, h / 2, !on ? 'rgba(11,10,10,0.2)' : hi && lm > 0.6 ? C.orange : C.ink);
      const na = seg(t, CAL + 0.55 + 0.012 * i, 0.2); if (na > 0) { type(names[i % 19], 0, 14, 40, { f: 'bold', c: hi ? C.ink : C.cream, a: na }); type(String(i + 1), -70, -50, 24, { al: 'left', f: 'mid', c: C.mute, a: na, tr: 0 }); } x.restore(); } };
  const page = (t) => track(t, [[0, [CX, CY, 1500, 2300, 0, 0]], [CAL, [CX, 1045, cell * 5 + 36, cell * 6 + 36, 54, 0], 0.75]]); // the cream background itself folds up into the calendar page
  const hero = (t) => { if (t > UI) return; const bx = dot(t); shape(bx, { fill: t < L8 ? C.cream : C.hot }, (w, h) => { const d = seg(t, G + 0.05, 0.25), c = seg(t, CAL + 0.2, 0.3); if (d > 0 && c < 1) clip(x, 'dye', t, -w / 2, -h / 2, w, h, { a: d, z: 1.05 }); if (c > 0) clip(x, 'chair', t, -w / 2, -h / 2, w, h, { a: c, z: lerp(1.0, 1.35, zoomAt(t)[1]), ox: 0.55 }); }); };

  // ---------- the empty chair folds into the list; a row stretches into the message; the message opens onto the chair
  const list = [['Marcus', '2 weeks', '16 days late'], ['Dana', '8 weeks'], ['Jo', '5 weeks']];
  const sheet = (t) => track(t, [[0, [CX, CY, 1080, 1920, 0, 0]], [UI, [CX, 1010, 940, 800, 60, -0.02], 0.85], [MSG, [CX, 1090, 700, 420, 80, 0], 0.4, E.in]]);
  const rowY = (i) => 1010 + (i - 1) * 250;
  const mRow = (t) => track(t, [[0, [CX, rowY(0), 860, 216, 44, -0.02]], [ROW, [CX, rowY(0) - 10, 980, 250, 52, -0.02], 0.6], [TAP, [CX, rowY(0) - 10, 930, 232, 52, -0.02], 0.1, E.out], [TAP + 0.1, [CX, rowY(0) - 10, 980, 250, 52, -0.02], 0.5], [MSG, [CX, 1090, 880, 440, 90, -0.03], 0.75], [END, [CX, CY, 1120, 1960, 0, 0], 0.55, E.io]]);
  const listUI = (t) => { if (t < UI || t > MSG + 0.35) return; const bx = sheet(t), gone = seg(t, MSG, 0.3), pic = 1 - seg(t, UI + 0.12, 0.35);
    shape([bx[0], bx[1], bx[2] + 14, bx[3] + 14, bx[4] + 7, bx[5]], { fill: C.orange, shadow: 0.5, a: seg(t, UI + 0.1, 0.2) * (1 - gone) }); shape(bx, { fill: C.cream, a: 1 - gone }, (w, h) => { if (pic > 0) clip(x, 'chair', t, -w / 2, -h / 2, w, h, { a: pic, z: 1.35, ox: 0.55 });
      const hit = E.out(seg(t, ROW, 0.4)); for (let i = 1; i < 3; i++) { const p = E.spring(seg(t, UI + 0.25 + i * 0.09, 0.7)); if (p <= 0) continue; x.save(); x.translate((1 - p) * 700, (i - 1) * 250); x.globalAlpha *= 1 - 0.6 * hit; rr(-430, -108, 860, 216, 44, 'rgba(11,10,10,0.06)'); type(list[i][0], -385, 34, 96, { al: 'left', f: 'bold', c: C.ink }); typed(t, i, 385); x.restore(); } }); };
  const typed = (t, i, px0, a = 1) => { const st = UI + 0.75 + i * 0.42, g = list[i][1], n = Math.floor(seg(t, st, 0.38) * g.length + 0.001); type(g.slice(0, n) + (t > st - 0.1 && t < st + 0.5 ? '|' : ''), px0, 28, 74, { al: 'right', f: 'mid', c: '#c8431a', tr: -0.02, a }); };
  const row = (t) => { if (t < UI + 0.2) return; const bx = mRow(t), p = E.spring(seg(t, UI + 0.25, 0.7)), hit = E.out(seg(t, ROW, 0.35)), m = E.io(seg(t, MSG, 0.45)), end = seg(t, END + 0.05, 0.35); bx[0] += (1 - p) * 700; if (p < 0.2) return;
    if (hit < 1) shape(bx, { fill: 'rgba(11,10,10,0.06)' }); shape(bx, { fill: C.orange, a: hit, shadow: 0.35 * hit * (1 - end) }); shape(bx, {}, (w, h) => { if (end > 0) { clip(x, 'chair', t - END + 0.3, -w / 2, -h / 2, w, h, { a: end, z: 1.16 - 0.03 * (t - END), ox: 0.62, filter: 'contrast(1.05) saturate(1.1)' }); }
      const ta = 1 - seg(t, END - 0.05, 0.15), hey = lineW('Hey ', 108, 'bold') + 12; type('Hey', -w / 2 + 70, lerp(34, -44, m), 108, { al: 'left', f: 'bold', c: C.ink, a: seg(t, MSG + 0.2, 0.2) * ta }); type(m > 0.6 ? 'Marcus,' : 'Marcus', lerp(-385, -w / 2 + 70 + hey, m), lerp(34, -44, m), lerp(96, 108, m), { al: 'left', f: 'bold', c: C.ink, a: ta });
      if (t < MSG + 0.2) { typed(t, 0, 385, 1 - seg(t, ROW + 0.05, 0.15)); type(list[0][2], 400, 28, 80, { al: 'right', f: 'it', c: C.ink, a: Math.min(seg(t, ROW + 0.15, 0.2), 1 - seg(t, MSG - 0.05, 0.15)) }); } }); };

  // typing dots -> the five seats
  const dots = (t) => { if (t < MSG + 0.35) return; for (let i = 0; i < 5; i++) { const src = Math.min(i, 2), born = E.spring(seg(t, MSG + 0.35 + src * 0.07, 0.5)), f = E.io(seg(t, END + 0.08 + i * 0.05, 0.75)), j = t < END ? Math.max(0, Math.sin(t * 9 - src * 0.7)) : 0, sx = 212 + src * 92, sy = 1196 - src * 3 - j * 26; if (i > 2 && f <= 0) continue;
      const lv = seg(t, LP + i * 0.03, 0.25); if (lv >= 1 || (i === 0 && t > LP)) continue; const px1 = lerp(sx, CX + (i - 2) * 100, f), py1 = lerp(sy, 1490, f) - Math.sin(f * Math.PI) * 160; if (f < 0.75) { x.beginPath(); x.arc(px1, py1, 29 * born, 0, 7); x.fillStyle = f > 0.3 && i ? 'rgba(243,238,230,0.7)' : f > 0.3 ? C.orange : C.ink; x.fill(); } else seat(lerp(px1, CX - 200, E.in(lv)), py1, (1 - lv) * 1.5 * lerp(0.7, 1, E.spring(seg(f, 0.75, 0.25))), i ? 'rgba(243,238,230,0.5)' : C.orange); } };

  const loop = (t) => { const u = t - DUR, q = E.io(seg(t, LP + 0.56, 0.56)), rev = (y, h, name, tt, o, cy, oy) => { if (q <= 0) return; x.save(); x.beginPath(); x.rect(0, y, W, h); x.clip(); shape([540, cy, 1080, 980, 0, 0], {}, (w, k) => { foot(name, tt, o)(w, k); if (oy) shade(0.2); }); x.restore(); };
    rev(965, 960 * q, 'dye2', u + 1.6, { z: 1.1 }, 1430, 0); rev(975 - 980 * q, 980 * q, 'clippers', u + 1.3, { z: 1.12, oy: -0.2 }, 490, 1);
    line(t, LP + 0.5, 99, 'they both came in', CX, 640, 150, { f: 'it', st: 0.05 });
    const bx = track(t, [[0, [CX - 200, 1486, 62, 90, 16, 0]], [LP, [CX, 1200, 420, 150, 75, -0.03], 0.32, E.io], [LP + 0.24, [540, 970, 1500, 270, 0, -0.09], 0.5, E.io]]);
    if (t > LP) shape(bx, { fill: C.orange }, () => { const s0 = fitSize('30 DAYS AGO', 960); type('30 DAYS AGO', 14 - u * 14, s0 * 0.36 + (1 - E.out(seg(t, LP + 0.45, 0.4))) * 300, s0, { c: C.ink }); }); };

  const draw = (t) => {
    // backgrounds
    if (t < D + 0.4) { night(t); spread(t, N + 0.05, 900, 1600, 0.6, day); }
    else if (t < G + 0.7) { red(t); }
    if (t >= G) spread(t, G + 0.02, HX0, 960, 0.55, t < CAL ? day : night);
    if (t >= CAL && t < UI + 0.9) night(t); if (t >= UI + 0.9) night(t);
    if (t < D + 0.45) {
      name(t, M + 0.08, N + 0.12, 'MARCUS', C.cream, mBox(t)); name(t, N + 0.08, K3 + 0.02, 'DANA', C.ink, dBox(t));
      const order = t > N ? ['m', 'd'] : ['d', 'm'];
      for (const o of order) { if (o === 'm' && t < D) shape(mBox(t), { shadow: t > Q ? 0.45 : 0 }, (w, h) => { foot('clippers', t + 1.3, { z: 1.12, oy: -0.2 })(w, h); { const f = seg(t, M + 0.02, 0.3); if (f > 0) clip(x, 'fade', t, -w / 2, -h / 2, w, h, { a: f, z: 1.05 }); } if (t < Q + 0.3) shade(0.2 * (1 - seg(t, Q, 0.3))); cardNote(t, M + 0.35, N)(w, h); }); if (o === 'd') shape(dBox(t), { shadow: t > Q ? 0.45 : 0 }, (w, h) => { foot('dye2', t + 1.6, { z: 1.1 })(w, h); cardNote(t, N + 0.35, K3 - 0.1)(w, h); }); }
      line(t, -1, Q + 0.12, 'they both came in', CX, 640, 150, { f: 'it' }); line(t, Q + 0.08, M + 0.1, 'WHICH ONE\u2019S', CX, 590, 175);
      line(t, K3 + 0.1, D - 0.02, 'take a guess', CX, 1780, 120, { f: 'it', c: C.ink }); orange(t);
    }
    if (t >= D) { // orange floods from the burst, then drains back into the dot
      if (t > D + 0.3) shrink(t, R + 0.02, HX0, 960, 0.5, () => fill(C.orange)); rows(t); if (t < R + 0.5) shape([...mBox(t).slice(0, 2), mBox(t)[2] + 24 * seg(t, R, 0.3), mBox(t)[3] + 24 * seg(t, R, 0.3), mBox(t)[4] + 12, mBox(t)[5]], { fill: C.cream, a: seg(t, R + 0.1, 0.2) });
      time(t); if (t < R + 0.5) { shape(mBox(t), { shadow: 0.45 }, foot(marcusClip(t), t + Math.floor((t - D) / (B / 2)) * 0.6, { z: 1.05 })); if (t < R + 0.1) { const q = 1 - seg(t, R - 0.12, 0.15); x.save(); x.globalAlpha *= q; slam(t, D, 'it\u2019s', 215, 560, 250, { f: 'it', rot: -0.08 }); x.restore(); } }
      line(t, b(2) + 0.02, L8 + 0.05, 'every 2 weeks', CX, 560, 170); line(t, L8 + 0.15, G + 0.05, 'days late', CX, 1590, 250, { f: 'it' });
    }
    if (t >= R + 0.2 && t < UI + 0.4) { const go = t >= CAL; const all = () => { if (go) shape(page(t), { fill: C.cream, shadow: zoomAt(t)[1] ? 0 : 0.5 }); dial(t); hero(t); };
      if (t < UI + 0.02) go ? cam(t, all) : all();
      if (t > CAL) { const s2 = say(7, 1); scrim(330, 260, 0.75 * seg(t, CAL + 0.2, 0.4)); scrim(1720, 260, 0.85 * seg(t, CAL + 0.2, 0.4)); line(t, A[7], s2 - 0.02, 'your calendar', CX, 400, 165); line(t, A[7] + 0.65, s2 - 0.02, 'won\u2019t tell you', CX, 1760, 180, { f: 'it', c: C.orange }); line(t, s2, UI + 0.12, 'it only shows', CX, 400, 165); line(t, s2 + 0.45, UI + 0.12, 'who\u2019s coming', CX, 1760, 200, { f: 'it', c: C.orange }); }
      else { const s2 = say(6, 1); line(t, A[6], s2 - 0.03, 'every 8 weeks', CX, 480, 160, { c: C.ink }); line(t, s2, CAL + 0.12, 'right on time', CX, 480, 165, { c: C.ink }); const p = E.io(seg(t, G + 0.35, 1.3)); if (t < s2) line(t, A[6] + 0.3, s2 - 0.0, `day ${Math.round(30 * p)} of 56`, CX, 1650, 120, { f: 'it', c: C.ink }); else line(t, s2 + 0.1, CAL + 0.12, '26 days to go', CX, 1650, 130, { f: 'it', c: '#c8431a' }); }
    }
    listUI(t); row(t);
    if (t > END + 0.1) vig(0.9 * seg(t, END + 0.1, 0.4));
    if (t > UI) { line(t, A[8], A[9] - 0.02, 'write how often', CX, 480, 158); line(t, say(8, 1), A[9] - 0.02, 'next to every name', CX, 1640, 150, { f: 'it', c: C.orange }); line(t, A[9], MSG + 0.1, 'past their number?', CX, 480, 140); line(t, say(9, 1), MSG + 0.1, 'TEXT THEM FIRST', CX, 1640, 130, { tr: -0.01 }); line(t, A[10] - 0.05, END + 0.1, 'PART 2', CX, 700, 330); line(t, A[10] + 0.35, END + 0.1, 'what to say', CX, 1600, 230, { f: 'it', c: C.orange });
      if (t > ROW && t < MSG + 0.2) { const p = E.io(seg(t, ROW, 0.6)), pr = Math.max(0, 1 - Math.abs(t - TAP) / 0.12), q = E.in(seg(t, MSG - 0.05, 0.25)); cursor(lerp(1180, 730, p) + q * 500, lerp(1500, 790, p) + q * 700, 1.5, pr); } }
    dots(t);
    if (t > END) { line(t, A[11], LP + 0.12, 'save their', CX, 470, 230, { f: 'it' }); { const z = E.in(seg(t, LP, 0.28)); if (z < 1) { x.save(); x.translate(0, -900 * z); slam(t, say(11) + 0.42, 'SEAT', CX, 790, fitSize('SEAT', 900), { c: C.orange, a: 1 - z }); x.restore(); } } const q = E.expo(seg(t, END + 1.05, 0.5)) * (1 - seg(t, LP, 0.18)); type('part 2 next', CX, 1630 + (1 - q) * 30, 84, { f: 'it', a: q }); wordmark(1705, 210, q); if (t > LP) loop(t); }
  };

  const S = (t, kind, gain) => ({ t, kind, gain });
  window.motionReel(K, { name: 'motion1', dur: DUR, scenes: [[0, DUR, draw]], punches: [[D, 0.14]], blurs: [Q, M, N, K3 - 0.08, D, R, G, CAL, DIVE + 0.2, DIVE + 0.5, UI, MSG, END, END + 0.25, LP, LP + 0.3, LP + 0.6],
    header: (t) => { if (t > END + 0.1 && t < LP + 0.5) return; x.save(); if (t > LP) x.translate(0, -260 * (1 - E.out(seg(t, LP + 0.5, 0.5)))); const lit = (t > N + 0.3 && t < D) || (t > G + 0.3 && t < CAL + 0.2); rr(CX - 262, 150, 524, 74, 37, 'rgba(11,10,10,0.85)'); type('SAVE THEIR SEAT', CX - 226, 198, 32, { al: 'left', f: 'bold', tr: 0.04 }); rr(CX + 106, 162, 144, 50, 25, C.orange); type('PART 1/5', CX + 178, 197, 28, { f: 'bold', c: C.ink, tr: -0.01 }); if (t > M && t < CAL) type('example clients', CX, 268, 28, { f: 'mid', c: lit ? C.ink : C.cream, a: 0.75, tr: 0 }); x.restore(); },
    // signature track (owner's pick 2026-12-28): "Lo-Fi 03" by Lily J, lounge jazz, 4-bar pattern; loop: the last half second fades into the lead-in
    track: { file: 'assets/music/lounge.m4a', from: 16.2 - D, dropAt: D, pre: 0.2, post: 0.22, calm: true, loop: 0.5 },
    sfx: [S(Q + 0.1, 'swoosh-soft', 0.35), S(M + 0.1, 'swoosh-soft', 0.3), S(N + 0.12, 'swoosh-soft', 0.3), S(K3, 'data-tick', 0.3), S(b(-2), 'data-tick', 0.35), S(b(-1), 'data-tick', 0.4), S(D, 'scissors', 0.4), S(R + 0.15, 'sweep-short', 0.3), S(L8 + 0.05, 'data-countup-short', 0.18), S(G + 0.2, 'sweep-small', 0.22), ...[0, 1, 2, 3, 4, 5].map((i) => S(CAL + 0.3 + i * 0.09, 'pop-light', 0.13)), S(DIVE + 0.5, 'air-zoom', 0.16), S(UI + 0.1, 'slide-tech', 0.3), S(UI + 0.8, 'type', 0.18), S(TAP, 'click-mouse-soft', 0.6), S(MSG + 0.35, 'msg', 0.25), S(END + 0.25, 'swoosh-soft', 0.3), S(b(31), 'chime', 0.45), S(LP + 0.3, 'swoosh-soft', 0.3), S(LP + 0.55, 'sweep-short', 0.2)] });
})();
