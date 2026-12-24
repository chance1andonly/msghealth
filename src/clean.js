// Clance "paper" style (owner 2026-12-24): one physical object that moves through the story, big serif type for the
// words that matter, and plain captions that never repeat a word already on screen.
(() => {
  const W = 1080, H = 1920, CX = 540;
  const BG = '#0a0a0b', INK = '#141311', PAPER = '#efeeea', MUTED = '#8d8b86', ORANGE = '#ff7a45';
  const cv = document.getElementById('c'), x = cv.getContext('2d');
  const V = window.VO_CLIPS, AT = window.VO_AT, N = V.length;
  const DUR = AT[N - 1] + V[N - 1].dur + 1.1;
  window.DURATION = DUR;
  const at = (l, c = 0) => AT[l] + V[l].chunks[c][1];
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const seg = (t, a, d) => clamp((t - a) / d);
  const out = (p) => 1 - Math.pow(1 - p, 3);
  const io = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const back = (p) => 1 + 2.4 * Math.pow(p - 1, 3) + 1.4 * Math.pow(p - 1, 2);
  const lerp = (a, b, p) => a + (b - a) * p;
  const rnd = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

  // chunks shown big in the picture (or written on the card) are never captioned
  const HERO = { 0: [3], 1: [0], 2: [1], 3: [1], 4: [0], 5: [0, 2], 6: [2], 7: [3], 8: [0, 2], 9: [0], 10: [0, 1] };

  const SFX = window.SFX = [];
  const cue = (t, kind, gain) => SFX.push({ t, kind, gain });
  cue(at(0), 'dwhooshsoft', 0.12); cue(at(0, 3), 'dthud', 0.16); cue(at(2, 1), 'dtype', 0.07); cue(at(3, 1), 'dding', 0.12);
  cue(at(4, 3), 'dwhooshsoft', 0.1); cue(at(6, 1), 'dwhooshsoft', 0.12); cue(at(8, 0), 'dding', 0.1); cue(at(8, 4), 'dmsg', 0.16); cue(at(10), 'dwhooshsoft', 0.1);
  window.MUSIC = { bpm: 76, root: 43, brandAt: AT[10], mood: 'quirky' };
  window.VO = V.map((c, i) => ({ file: `assets/audio/oneclean/vo-${String(i).padStart(2, '0')}.wav`, at: AT[i], dur: c.dur }));

  // ---------- static layers, drawn once ----------
  const layer = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const [bg, bx] = layer(W, H);
  bx.fillStyle = BG; bx.fillRect(0, 0, W, H);
  let g = bx.createRadialGradient(CX, 760, 40, CX, 760, 1100);
  g.addColorStop(0, 'rgba(255,236,214,0.11)'); g.addColorStop(0.55, 'rgba(255,236,214,0.03)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  bx.fillStyle = g; bx.fillRect(0, 0, W, H);
  const speck = (ctx, w, h, n, a) => { for (let i = 0; i < n; i++) { ctx.fillStyle = rnd(i) > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a * 2})`; ctx.fillRect(rnd(i + 0.3) * w, rnd(i + 0.7) * h, 2, 2); } };
  speck(bx, W, H, 26000, 0.022);
  const [grain, gx] = layer(600, 800); speck(gx, 600, 800, 9000, 0.035);

  // ---------- helpers ----------
  const text = (s, px, py, size, { font = 'Inter', weight = 600, color = PAPER, a = 1, align = 'center', italic = false, track = 0 } = {}) => {
    if (a <= 0) return;
    x.save(); x.globalAlpha *= a; x.fillStyle = color; x.textAlign = align; x.textBaseline = 'alphabetic';
    x.font = `${italic ? 'italic ' : ''}${weight} ${size}px ${font}`; x.letterSpacing = `${track}px`; x.fillText(s, px, py); x.restore();
  };
  // a big word that rises into place and leaves on cue
  const hero = (t, s, a, b, py, size, o = {}) => {
    const p = out(seg(t, a - 0.06, 0.45)), q = seg(t, b - 0.25, 0.25);
    if (p <= 0 || q >= 1) return;
    text(s, CX, py + (1 - p) * 46 - q * 30, size, { font: 'Fraunces', weight: o.italic ? 600 : 700, ...o, a: p * (1 - q) });
  };
  const rr = (px, py, w, h, r, fill) => { x.beginPath(); x.roundRect(px, py, w, h, r); x.fillStyle = fill; x.fill(); };
  const sheet = (px, py, w, h, shade = 0) => {
    x.save(); x.shadowColor = 'rgba(0,0,0,0.6)'; x.shadowBlur = 60; x.shadowOffsetY = 34; rr(px, py, w, h, 14, PAPER); x.restore();
    x.save(); x.beginPath(); x.roundRect(px, py, w, h, 14); x.clip();
    const k = x.createLinearGradient(px, py, px + w, py + h); k.addColorStop(0, `rgba(255,255,255,0.25)`); k.addColorStop(1, `rgba(60,50,35,${0.14 + shade})`);
    x.fillStyle = k; x.fillRect(px, py, w, h); x.drawImage(grain, px, py, w, h); x.restore();
  };
  const tree = (cx, cy, s) => { // fine line art, one orange star
    x.save(); x.translate(cx, cy); x.scale(s, s); x.strokeStyle = INK; x.lineWidth = 4; x.lineJoin = 'round'; x.lineCap = 'round';
    [[-118, 62], [-58, 94], [8, 128]].forEach(([y, w]) => { x.beginPath(); x.moveTo(0, y - 28); x.lineTo(w, y + 80); x.quadraticCurveTo(0, y + 58, -w, y + 80); x.closePath(); x.stroke(); });
    x.beginPath(); x.moveTo(0, 122); x.lineTo(0, 170); x.stroke();
    x.fillStyle = ORANGE; x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 9 : 22, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(Math.cos(a) * r, -166 + Math.sin(a) * r); } x.fill();
    x.restore();
  };
  const sig = (i) => `${i % 2 ? 'Lee' : 'Gary'} ’${String((61 + i) % 100).padStart(2, '0')}`;

  // ---------- the card: one object, keyframed ----------
  // k: [time, cx, cy, scale, rotation, open 0..1]
  const K = [
    [0, CX, -500, 1.15, -0.35, 0], [at(0) + 0.55, CX, 830, 1.12, -0.05, 0], [at(0, 2), CX, 820, 1.1, -0.03, 0],
    [at(0, 3) + 0.3, 1600, 560, 0.8, 0.5, 0], [at(1) - 0.02, -500, 900, 0.8, -0.4, 0], [at(1) + 0.75, CX, 930, 0.86, 0.04, 0],
    [at(1, 3) + 0.3, CX, 920, 0.9, -0.02, 0], [at(2) + 0.55, CX, 860, 1.0, 0, 1], [at(3, 1) + 0.7, CX, 850, 1.06, 0, 1],
    [at(4) + 0.5, CX, 900, 0.34, -0.08, 0], [at(4, 3), 350, 900, 0.34, -0.1, 0], [at(4, 4) + 0.5, 720, 900, 0.34, 0.1, 0],
    [at(5) - 0.1, 720, 900, 0.34, 0.1, 0], [at(5) + 0.6, CX, 900, 1.0, 0, 1], [at(6, 2) + 0.6, CX, 880, 0.96, 0, 1],
    [at(7) - 0.25, CX, 880, 0.96, 0, 1], [at(7) + 0.3, CX, 2500, 0.7, 0.2, 0], [DUR, CX, 2500, 0.7, 0.2, 0],
  ];
  const state = (t) => {
    let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++;
    const a = K[i], b = K[i + 1], p = io(seg(t, a[0], Math.max(0.01, b[0] - a[0])));
    return [1, 2, 3, 4, 5].map((j) => lerp(a[j], b[j], p));
  };
  const PW = 430, PH = 600; // one panel

  const sigCount = (t) => {
    if (t < at(2, 1)) return t >= at(2) + 0.35 ? 1 : 0;
    if (t < at(3)) return 2;
    return 2 + Math.floor(io(seg(t, at(3), at(3, 1) - at(3) + 0.35)) * 60);
  };
  function insidePages(t, unfold) {
    const left = -PW;
    sheet(left, -PH / 2, PW, PH, 0.04);
    sheet(0, -PH / 2, PW, PH);
    if (unfold > 0) { x.save(); x.translate(0, PH / 2); x.scale(1, unfold); sheet(-PW + 4, 0, PW * 2 - 8, PH * 0.56, 0.02); x.restore(); }
    x.save(); x.strokeStyle = 'rgba(20,19,17,0.16)'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, -PH / 2 + 8); x.lineTo(0, PH / 2 - 8); x.stroke(); x.restore();
    const n = sigCount(t);
    if (t < at(3)) {
      const one = (s, px, py, a, d) => { const p = seg(t, a, d); if (p <= 0) return; x.save(); x.beginPath(); x.rect(px - 190, py - 100, 380 * p, 150); x.clip(); text(s, px, py, 104, { font: 'Caveat', weight: 700, color: INK }); x.restore(); };
      one('Gary ’61', -PW / 2, -40, at(2) + 0.35, 0.5);
      one('Lee ’62', PW / 2, 60, at(2, 1), 0.45);
    } else {
      for (let i = 0; i < n; i++) {
        const page = i < 31 ? 0 : 1, j = i < 31 ? i : i - 31, col = j % 3, row = Math.floor(j / 3);
        const px = -PW + page * PW + 76 + col * 138 + (rnd(i) - 0.5) * 10, py = -PH / 2 + 56 + row * 49 + (rnd(i + 5) - 0.5) * 8;
        x.save(); x.translate(px, py); x.rotate((rnd(i + 9) - 0.5) * 0.12); text(sig(i), 0, 0, 36, { font: 'Caveat', weight: 700, color: i === n - 1 && t < at(4) ? ORANGE : INK }); x.restore();
      }
      if (t > at(5, 3) && unfold < 0.1) { // the last free corner
        const p = out(seg(t, at(5, 4), 0.4)), px = 76 + 138 * 1.02, py = -PH / 2 + 56 + 10 * 49 - 12;
        x.save(); x.globalAlpha = p; x.strokeStyle = ORANGE; x.lineWidth = 5; x.setLineDash([10, 9]); x.beginPath(); x.roundRect(px - 64, py - 30, 128, 58, 10); x.stroke(); x.restore();
      }
    }
    if (unfold > 0.6) for (let i = 0; i < 9; i++) { const p = seg(t, at(6, 1) + 0.6 + i * 0.09, 0.2); if (p > 0) text(sig(62 + i), -PW + 130 + (i % 4) * 200, PH / 2 + 62 + Math.floor(i / 4) * 74, 40, { font: 'Caveat', weight: 700, color: MUTED, a: p }); }
  }
  function card(t) {
    const [cx, cy, s, rot, open] = state(t);
    if (cy > 2300 || cx < -450 || cx > 1530) return;
    const float = Math.sin(t * 1.7) * 6, unfold = out(seg(t, at(6, 1), 0.7)) * (t < at(7) + 0.4 ? 1 : 0);
    x.save(); x.translate(cx, cy + float - unfold * 90 * s); x.rotate(rot); x.scale(s, s);
    const closedW = PW;
    if (open <= 0.001) { sheet(-closedW / 2, -PH / 2, closedW, PH); tree(0, 0, 1.15); }
    else if (open >= 0.999) insidePages(t, unfold);
    else if (t >= at(3)) { if (open < 0.4) { sheet(-closedW / 2, -PH / 2, closedW, PH); tree(0, 0, 1.15); } else { x.scale(lerp(0.55, 1, seg(open, 0.4, 0.6)), 1); insidePages(t, 0); } }
    else { // the cover swings open around the spine
      const spine = lerp(-closedW / 2, 0, out(open)), a = open * Math.PI, fw = Math.cos(a);
      x.translate(spine, 0);
      sheet(0, -PH / 2, PW, PH);
      x.save(); x.scale(Math.abs(fw) < 0.02 ? 0.02 : fw, 1); sheet(0, -PH / 2, PW, PH, fw > 0 ? 0.05 : 0.12); if (fw > 0) tree(PW / 2, 0, 1.15); x.restore();
    }
    x.restore();
    // the return stamp
    const p = seg(t, at(0, 2) + 0.15, 0.22);
    if (p > 0 && t < at(1)) {
      x.save(); x.translate(cx + 90 * s, cy - 150 * s); x.rotate(rot - 0.22); const k = lerp(1.6, 1, out(p)); x.scale(k, k); x.globalAlpha = p * 0.95;
      x.strokeStyle = ORANGE; x.lineWidth = 6; x.beginPath(); x.arc(0, 0, 100, 0, 7); x.stroke(); x.lineWidth = 3; x.beginPath(); x.arc(0, 0, 82, 0, 7); x.stroke();
      text('RETURN', 0, -2, 33, { weight: 800, color: ORANGE, track: 3 }); text('TO SENDER', 0, 36, 21, { weight: 800, color: ORANGE, track: 2 }); x.restore();
    }
  }

  // ---------- the two friends, as monograms ----------
  function friends(t) {
    const p = out(seg(t, at(4) + 0.1, 0.5)) * (1 - seg(t, at(5) - 0.15, 0.3));
    if (p <= 0) return;
    [['G', 230], ['L', 850]].forEach(([ch, px], i) => {
      const y = 900 + (1 - p) * 60 * (i ? -1 : 1);
      x.save(); x.globalAlpha = p; x.strokeStyle = 'rgba(239,238,234,0.55)'; x.lineWidth = 3; x.beginPath(); x.arc(px, y, 150, 0, 7); x.stroke(); x.restore();
      text(ch, px, y + 46, 132, { font: 'Fraunces', weight: 700, a: p * 0.9 });
    });
    x.save(); x.globalAlpha = p * 0.5; x.strokeStyle = PAPER; x.lineWidth = 3; x.setLineDash([4, 16]); x.beginPath(); x.moveTo(390, 900); x.lineTo(690, 900); x.stroke(); x.restore();
  }

  // ---------- rhythm line: visits, then one that doesn't come ----------
  function rhythm(t) {
    const a = at(7), b = at(8) - 0.05;
    if (t < a || t > b + 0.3) return;
    const fade = 1 - seg(t, b, 0.3), y = 860, p = io(seg(t, a + 0.1, at(7, 2) - a));
    x.save(); x.globalAlpha = fade; x.strokeStyle = 'rgba(239,238,234,0.3)'; x.lineWidth = 3; x.beginPath(); x.moveTo(90, y); x.lineTo(90 + 900 * p, y); x.stroke();
    for (let i = 0; i < 4; i++) { const q = back(seg(t, a + 0.25 + i * 0.3, 0.35)); if (q <= 0) continue; x.fillStyle = PAPER; x.beginPath(); x.arc(150 + i * 195, y, 27 * q, 0, 7); x.fill(); }
    const q = seg(t, at(7, 2), 0.3);
    if (q > 0) { const pulse = 1 + 0.09 * Math.sin((t - at(7, 2)) * 7); x.globalAlpha = fade * q; x.strokeStyle = ORANGE; x.lineWidth = 6; x.setLineDash([13, 10]); x.lineDashOffset = -t * 30; x.beginPath(); x.arc(930, y, 42 * pulse, 0, 7); x.stroke(); }
    x.restore();
  }

  // ---------- product moment ----------
  let mark = null;
  function product(t) {
    const a = at(8), b = at(9) - 0.1;
    if (t < a - 0.05 || t > b + 0.25) return;
    const fade = 1 - seg(t, b, 0.25);
    const p = out(seg(t, a, 0.5));
    if (mark) { const w = 430, h = w * mark.height / mark.width; x.save(); x.globalAlpha = p * fade; x.drawImage(mark, CX - w / 2, 420 + (1 - p) * 40, w, h); x.restore(); }
    const c = out(seg(t, a + 0.35, 0.5));
    if (c > 0) {
      x.save(); x.globalAlpha = c * fade; x.translate(0, (1 - c) * 60);
      rr(110, 700, 860, 210, 30, 'rgba(239,238,234,0.07)');
      x.strokeStyle = 'rgba(239,238,234,0.14)'; x.lineWidth = 2; x.beginPath(); x.roundRect(110, 700, 860, 210, 30); x.stroke();
      const score = Math.round(lerp(88, 34, io(seg(t, at(8, 1), 0.9))));
      x.lineWidth = 10; x.strokeStyle = 'rgba(239,238,234,0.14)'; x.beginPath(); x.arc(240, 805, 62, 0, 7); x.stroke();
      x.strokeStyle = score < 40 ? ORANGE : PAPER; x.lineCap = 'round'; x.beginPath(); x.arc(240, 805, 62, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * score / 100); x.stroke();
      text(String(score), 240, 821, 46, { weight: 700 });
      text('Marcus', 345, 795, 52, { weight: 700, align: 'left' });
      text('usually every 3 weeks', 345, 852, 32, { weight: 500, color: MUTED, align: 'left' });
      x.restore();
      hero(t, 'overdue', at(8, 2), b + 0.2, 1045, 118, { italic: true, color: ORANGE });
    }
    const m = back(seg(t, at(8, 4), 0.45));
    if (m > 0) {
      x.save(); x.globalAlpha = clamp(m) * fade; x.translate(970, 1200); x.scale(m, m);
      x.fillStyle = PAPER; x.beginPath(); x.roundRect(-590, -100, 590, 150, [34, 34, 6, 34]); x.fill();
      text('Your usual chair is open', -550, -36, 38, { weight: 600, color: INK, align: 'left' });
      text('Thursday. Want it?', -550, 16, 38, { weight: 600, color: INK, align: 'left' });
      x.restore();
    }
  }

  function ending(t) {
    const a = at(10);
    if (t < a - 0.05) return;
    const p = out(seg(t, a, 0.5));
    if (mark) { const w = 520, h = w * mark.height / mark.width; x.save(); x.globalAlpha = p; x.drawImage(mark, CX - w / 2, 520 + (1 - p) * 30, w, h); x.restore(); }
    text('tryclance.com', CX, 770, 40, { weight: 500, color: MUTED, a: p, track: 2 });
    const q = out(seg(t, a + 0.15, 0.5));
    text('Comment', CX, 1000 + (1 - q) * 40, 60, { weight: 500, a: q });
    text('KEEP', CX, 1170 + (1 - q) * 40, 190, { font: 'Fraunces', weight: 700, color: ORANGE, a: q });
    const r = out(seg(t, at(10, 1), 0.5));
    text('to get a full retention audit.', CX, 1270 + (1 - r) * 30, 50, { weight: 500, a: r });
  }

  // ---------- captions: clean words that arrive as they're said ----------
  function captions(t) {
    let l = -1; for (let i = 0; i < N; i++) if (t >= AT[i] - 0.02) l = i;
    if (l < 0) return;
    const ch = V[l].chunks; let c = 0; for (let i = 0; i < ch.length; i++) if (t >= AT[l] + ch[i][1] - 0.02) c = i;
    if ((HERO[l] || []).includes(c)) return;
    if (t > AT[l] + V[l].dur + 0.18) return;
    const s = ch[c][0], a = AT[l] + ch[c][1], words = s.split(' ');
    x.save(); x.font = '600 58px Inter'; const widths = words.map((w) => x.measureText(w).width), gap = 16;
    let px = CX - (widths.reduce((m, w) => m + w, 0) + gap * (words.length - 1)) / 2;
    x.shadowColor = 'rgba(0,0,0,0.9)'; x.shadowBlur = 18; x.fillStyle = PAPER; x.textAlign = 'left';
    words.forEach((w, i) => { const p = out(seg(t, a - 0.05 + i * 0.07, 0.2)); x.globalAlpha = p; x.fillText(w, px, 1455 + (1 - p) * 16); px += widths[i] + gap; });
    x.restore();
  }

  window.renderFrame = (t) => {
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.drawImage(bg, 0, 0);
    x.save();
    const push = 1 + 0.035 * seg(t, AT[0], AT[10]); x.translate(CX, 860); x.scale(t < at(10) ? push : 1, t < at(10) ? push : 1); x.translate(-CX, -860);
    friends(t); rhythm(t); card(t); product(t); ending(t);
    // the words that matter, big
    hero(t, 'right back.', at(0, 3), at(1), 1300, 150, { italic: true, color: ORANGE });
    hero(t, '1961', at(1), at(2), 500, 260);
    hero(t, '62 years.', at(3, 1), at(4), 1330, 170, { italic: true });
    hero(t, 'After 30 years', at(4, 0), at(4, 3), 560, 128);
    hero(t, 'By 2023', at(5, 0), at(5, 2), 430, 180);
    hero(t, '78', at(5, 2), at(6), 450, 260, { italic: true, color: ORANGE });
    hero(t, 'and keep going.', at(6, 2), at(7), 440, 118, { italic: true });
    hero(t, 'the next one.', at(7, 3), at(8), 1130, 120, { italic: true, color: ORANGE });
    hero(t, 'Merry', at(9), at(10), 780, 230);
    hero(t, 'Christmas.', at(9) + 0.3, at(10), 1010, 200, { italic: true, color: ORANGE });
    x.restore();
    captions(t);
  };

  window.REEL = { name: 'oneclean' };
  window.ready = (async () => {
    await Promise.all(['700 100px Fraunces', 'italic 600 100px Fraunces', '700 60px Caveat', '500 40px Inter', '600 40px Inter', '700 40px Inter', '800 40px Inter'].map((f) => document.fonts.load(f)));
    await new Promise((res) => { const im = new Image(); im.onload = () => { mark = im; res(); }; im.onerror = res; im.src = 'assets/clance-wordmark.png'; });
    window.renderFrame(0);
  })();
})();
