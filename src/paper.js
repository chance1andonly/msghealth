// Clance "paper" style kit (owner approved 2026-12-24). A reel is src/<name>-paper.js calling window.paper({...}).
// Captions never repeat on-screen words: a caps chunk starting "^" is shown big by the kit, one starting "~" is
// shown by the picture itself. Everything else is a plain caption.
window.paper = (cfg) => {
  const W = 1080, H = 1920, CX = 540;
  const BG = '#0a0a0b', INK = '#141311', PAPER = '#efeeea', MUTED = '#8d8b86', ORANGE = '#ff7a45';
  const cv = document.getElementById('c'), x = cv.getContext('2d');
  const V = window.VO_CLIPS, AT = window.VO_AT, N = V.length, CTA = N - 1;
  const DUR = AT[CTA] + V[CTA].dur + 1.1;
  window.DURATION = DUR;
  const at = (l, c = 0) => AT[l] + V[l].chunks[Math.min(c, V[l].chunks.length - 1)][1];
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const seg = (t, a, d) => clamp((t - a) / d);
  const out = (p) => 1 - Math.pow(1 - p, 3);
  const io = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const back = (p) => (p <= 0 ? 0 : 1 + 2.4 * Math.pow(p - 1, 3) + 1.4 * Math.pow(p - 1, 2));
  const lerp = (a, b, p) => a + (b - a) * p;
  const rnd = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

  const layer = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const speck = (ctx, w, h, n, a) => { for (let i = 0; i < n; i++) { ctx.fillStyle = rnd(i) > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a * 2})`; ctx.fillRect(rnd(i + 0.3) * w, rnd(i + 0.7) * h, 2, 2); } };
  const [bg, bx] = layer(W, H);
  bx.fillStyle = BG; bx.fillRect(0, 0, W, H);
  const g = bx.createRadialGradient(CX, 760, 40, CX, 760, 1100);
  g.addColorStop(0, 'rgba(255,236,214,0.11)'); g.addColorStop(0.55, 'rgba(255,236,214,0.03)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  bx.fillStyle = g; bx.fillRect(0, 0, W, H); speck(bx, W, H, 26000, 0.022);
  const [grain, gx] = layer(600, 800); speck(gx, 600, 800, 9000, 0.035);

  // ---------- drawing helpers ----------
  const font = (size, f = 'Inter', weight = 600, italic = false) => `${italic ? 'italic ' : ''}${weight} ${size}px ${f}`;
  const text = (s, px, py, size, o = {}) => {
    const { f = 'Inter', weight = 600, color = PAPER, a = 1, align = 'center', italic = false, track = 0, max = 0 } = o;
    if (a <= 0) return;
    x.save(); x.globalAlpha *= clamp(a); x.fillStyle = color; x.textAlign = align; x.textBaseline = 'alphabetic'; x.letterSpacing = `${track}px`;
    x.font = font(size, f, weight, italic);
    if (max) { const w = x.measureText(s).width; if (w > max) x.font = font(size * max / w, f, weight, italic); }
    x.fillText(s, px, py); x.restore();
  };
  const serif = (s, px, py, size, o = {}) => text(s, px, py, size, { f: 'Fraunces', weight: o.italic ? 600 : 700, ...o });
  const hand = (s, px, py, size, o = {}) => text(s, px, py, size, { f: 'Caveat', weight: 700, color: INK, ...o });
  const box = (px, py, w, h, r, fill, stroke, lw = 3) => { x.beginPath(); x.roundRect(px, py, w, h, r); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.stroke(); } };
  const disc = (px, py, r, fill, stroke, lw = 3) => { x.beginPath(); x.arc(px, py, Math.max(0, r), 0, 7); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.stroke(); } };
  const line = (x1, y1, x2, y2, color = PAPER, lw = 3, dash) => { x.save(); x.strokeStyle = color; x.lineWidth = lw; x.lineCap = 'round'; if (dash) x.setLineDash(dash); x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2); x.stroke(); x.restore(); };
  const shadow = (fn) => { x.save(); x.shadowColor = 'rgba(0,0,0,0.6)'; x.shadowBlur = 60; x.shadowOffsetY = 34; fn(); x.restore(); };
  // a piece of paper centred on (cx, cy); draw(w, h) paints on it in its own coordinates (origin at the centre)
  const sheet = (cx, cy, w, h, { rot = 0, s = 1, shade = 0.14 } = {}, draw) => {
    x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(s, s);
    shadow(() => box(-w / 2, -h / 2, w, h, 14, PAPER));
    x.save(); x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, 14); x.clip();
    const k = x.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); k.addColorStop(0, 'rgba(255,255,255,0.25)'); k.addColorStop(1, `rgba(60,50,35,${shade})`);
    x.fillStyle = k; x.fillRect(-w / 2, -h / 2, w, h); x.drawImage(grain, -w / 2, -h / 2, w, h); x.restore();
    if (draw) draw(w, h);
    x.restore();
  };
  // a text message; rows are [string]; side 1 = from the shop (paper), -1 = the reply (dark)
  const bubble = (cy, rows, p, side = 1, size = 46) => {
    if (p <= 0) return;
    x.save(); x.font = font(size); const w = Math.max(...rows.map((r) => x.measureText(r).width)) + 96, h = rows.length * size * 1.34 + 56;
    const px = side > 0 ? 990 - w : 90; x.globalAlpha *= clamp(p);
    x.translate(side > 0 ? 990 : 90, cy + h / 2); const k = back(clamp(p)); x.scale(k, k); x.translate(side > 0 ? -990 : -90, -cy - h / 2);
    shadow(() => box(px, cy, w, h, side > 0 ? [40, 40, 8, 40] : [40, 40, 40, 8], side > 0 ? PAPER : '#2a2927'));
    rows.forEach((r, i) => text(r, px + 48, cy + 28 + size * 1.02 + i * size * 1.34, size, { align: 'left', color: side > 0 ? INK : PAPER }));
    x.restore();
  };
  // visits on a line, then one that doesn't come
  const rhythm = (t, a, miss, y = 860, n = 4) => {
    const p = io(seg(t, a, 0.9)); line(90, y, 90 + 900 * p, y, 'rgba(239,238,234,0.3)');
    for (let i = 0; i < n; i++) disc(150 + i * (780 / n), y, 27 * back(seg(t, a + 0.15 + i * 0.22, 0.35)), PAPER);
    const q = seg(t, miss, 0.3);
    if (q > 0) { x.save(); x.globalAlpha *= q; x.setLineDash([13, 10]); x.lineDashOffset = -t * 30; disc(930, y, 42 * (1 + 0.09 * Math.sin((t - miss) * 7)), null, ORANGE, 6); x.restore(); }
  };
  // weeks as a calendar: rows x 7; mark(i) returns 'on' | 'off' | 'hot' | null for each day
  const calendar = (cx, cy, rows, mark, p = 1, num) => {
    const cw = 108, w = cw * 7 + 70, h = cw * rows + 70;
    sheet(cx, cy + (1 - out(p)) * 80, w, h, {}, () => {
      for (let i = 0; i < rows * 7; i++) {
        const px = -w / 2 + 35 + (i % 7) * cw + cw / 2, py = -h / 2 + 35 + Math.floor(i / 7) * cw + cw / 2, m = mark(i);
        if (!num) disc(px, py, 7, 'rgba(20,19,17,0.18)');
        if (m === 'on') disc(px, py, 30, INK);
        if (m === 'hot') disc(px, py, 34, ORANGE);
        if (m === 'off') { x.save(); x.setLineDash([9, 8]); disc(px, py, 30, null, ORANGE, 5); x.restore(); }
        const n = num && num(i); if (n) text(String(n), px, py + 14, 40, { color: m === 'on' || m === 'hot' ? PAPER : INK });
      }
    });
  };
  const star = (px, py, r, color = ORANGE) => { x.fillStyle = color; x.beginPath(); for (let i = 0; i < 10; i++) { const k = i % 2 ? r * 0.42 : r, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(px + Math.cos(a) * k, py + Math.sin(a) * k); } x.fill(); };

  const K = { wordmark: (a, b, c) => wordmark(a, b, c), AT0: 2.6, x, W, H, CX, INK, PAPER, MUTED, ORANGE, at, seg, out, io, back, lerp, rnd, clamp, text, serif, hand, box, disc, line, shadow, sheet, bubble, rhythm, calendar, star };
  let mark = null;
  const wordmark = (cy, w, a) => { if (!mark || a <= 0) return; x.save(); x.globalAlpha *= clamp(a); x.drawImage(mark, CX - w / 2, cy, w, w * mark.height / mark.width); x.restore(); };

  // the product line: a client's health score drops, then the drafted text
  function product(t, P) {
    const l = P.line, a = at(l);
    wordmark(330 + (1 - out(seg(t, a, 0.5))) * 40, 430, out(seg(t, a, 0.5)));
    const c = out(seg(t, a + 0.35, 0.5));
    if (c > 0) {
      x.save(); x.globalAlpha *= c; x.translate(0, (1 - c) * 60);
      box(110, 660, 860, 210, 30, 'rgba(239,238,234,0.07)', 'rgba(239,238,234,0.14)', 2);
      const score = Math.round(lerp(88, 34, io(seg(t, a + 0.7, 0.9))));
      disc(240, 765, 62, null, 'rgba(239,238,234,0.14)', 10);
      x.strokeStyle = score < 40 ? ORANGE : PAPER; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.arc(240, 765, 62, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * score / 100); x.stroke();
      text(String(score), 240, 781, 46, { weight: 700 });
      text(P.name, 345, 755, 52, { weight: 700, align: 'left' });
      text(P.every, 345, 812, 32, { weight: 500, color: MUTED, align: 'left' });
      x.restore();
    }
    bubble(1080, P.msg, seg(t, a + 1.3, 0.45), 1, 40);
  }
  function ending(t) {
    if (cfg.ending) return cfg.ending(t, at(CTA));
    const a = at(CTA), p = out(seg(t, a, 0.5));
    wordmark(520 + (1 - p) * 30, 520, p);
    text('tryclance.com', CX, 770, 40, { weight: 500, color: MUTED, a: p, track: 2 });
    const q = out(seg(t, a + 0.15, 0.5));
    text('Comment', CX, 1000 + (1 - q) * 40, 60, { weight: 500, a: q });
    serif('KEEP', CX, 1170 + (1 - q) * 40, 190, { color: ORANGE, a: q });
    const r = out(seg(t, a + 0.75, 0.5));
    text('to get a full retention audit.', CX, 1270 + (1 - r) * 30, 50, { weight: 500, a: r });
  }

  const chunk = (t) => {
    let l = 0; for (let i = 0; i < N; i++) if (t >= AT[i] - 0.02) l = i;
    let c = 0; for (let i = 0; i < V[l].chunks.length; i++) if (t >= at(l, i) - 0.02) c = i;
    return [l, c];
  };
  function captions(t) {
    const [l, c] = chunk(t), s = V[l].chunks[c][0];
    if (l === CTA || /^[\^~]/.test(s) || t < at(l, c) - 0.05 || t > AT[l] + V[l].dur + 0.18) return;
    const words = s.split(' ');
    x.save(); x.font = font(58); const ws = words.map((w) => x.measureText(w).width), gap = 16;
    let px = CX - (ws.reduce((m, w) => m + w, 0) + gap * (words.length - 1)) / 2;
    x.shadowColor = 'rgba(0,0,0,0.9)'; x.shadowBlur = 18; x.fillStyle = PAPER; x.textAlign = 'left';
    words.forEach((w, i) => { const p = out(seg(t, at(l, c) - 0.05 + i * 0.07, 0.2)); x.globalAlpha = p; x.fillText(w, px, 1455 + (1 - p) * 16); px += ws[i] + gap; });
    x.restore();
  }
  // big words: every "^" chunk rises into place and holds until the line ends (or the next big chunk)
  const heroes = [];
  V.forEach((v, l) => v.chunks.forEach(([s], c) => { if (s[0] === '^') heroes.push({ l, c, s: s.slice(1), a: at(l, c) }); }));
  heroes.forEach((h, i) => { const n = heroes[i + 1]; h.b = n && n.l === h.l ? n.a : (h.l + 1 < N ? AT[h.l + 1] : DUR); });
  function hero(t) {
    for (const h of heroes) {
      const p = out(seg(t, h.a - 0.06, 0.4)), q = seg(t, h.b - 0.16, 0.16);
      if (p <= 0 || q >= 1 || h.l === CTA) continue;
      const o = { y: 430, size: 150, italic: false, color: PAPER, ...(cfg.hero || {})[`${h.l}.${h.c}`] };
      serif(h.s, CX, o.y + (1 - p) * 46 - q * 30, o.size, { italic: o.italic, color: o.color, a: p * (1 - q), max: 960 });
    }
  }

  const SFX = window.SFX = [];
  const cue = (t, kind, gain) => SFX.push({ t, kind, gain });
  (cfg.sfx || []).forEach(([l, c, kind, gain, off]) => cue(at(l, c) + (off || 0), kind, gain));
  if (cfg.product) { cue(at(cfg.product.line), 'dding', 0.1); cue(at(cfg.product.line) + 1.3, 'dmsg', 0.15); }
  cue(at(CTA), 'dwhooshsoft', 0.1);
  window.MUSIC = { bpm: 76, root: 43, brandAt: AT[CTA], mood: 'quirky' };
  window.VO = V.map((c, i) => ({ file: `assets/audio/${cfg.name}/vo-${String(i).padStart(2, '0')}.wav`, at: AT[i], dur: c.dur }));
  window.REEL = { name: cfg.name, nomusic: !!cfg.nomusic };

  window.renderFrame = (t) => {
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.drawImage(bg, 0, 0);
    // scenes: [firstLine, draw]; each runs until the next one starts, with a short fade and lift
    const S = cfg.scenes;
    for (let i = 0; i < S.length; i++) {
      const a = i ? AT[S[i][0]] - 0.12 : 0, b = i + 1 < S.length ? AT[S[i + 1][0]] - 0.12 : (cfg.product ? AT[cfg.product.line] - 0.12 : AT[CTA] - 0.1);
      if (t < a || t >= b) continue;
      const p = i ? out(seg(t, a, 0.3)) : 1, q = seg(t, b - 0.14, 0.14), push = 1 + 0.035 * seg(t, a, b - a);
      x.save(); x.globalAlpha = p * (1 - q); x.translate(CX, 860 + (1 - p) * 40); x.scale(push, push); x.translate(-CX, -860); S[i][1](t, a + 0.12); x.restore();
    }
    const P = cfg.product;
    if (P) {
      const a = AT[P.line] - 0.12, b = AT[P.after ?? CTA] - 0.1;
      if (t >= a && t < b) { x.save(); x.globalAlpha = 1 - seg(t, b - 0.18, 0.18); product(t, P); x.restore(); }
      if (P.after && t >= b && t < AT[CTA] - 0.1) { x.save(); x.globalAlpha = seg(t, b, 0.25) * (1 - seg(t, AT[CTA] - 0.28, 0.18)); P.outro(t, AT[P.after]); x.restore(); }
    }
    if (t >= AT[CTA] - 0.05) ending(t);
    if (cfg.fiction && t < AT[1]) text('a made-up story', CX, 230, 32, { color: MUTED, track: 4 });
    if (cfg.series && t < AT[CTA] - 0.05) { text(cfg.seriesTitle || "MOM\u2019S CHAIR", CX, 214, 34, { weight: 800, color: ORANGE, track: 8 }); text(cfg.series, CX, 262, 28, { weight: 500, color: MUTED, track: 4 }); }
    hero(t); captions(t);
  };
  window.ready = (async () => {
    await Promise.all(['700 100px Fraunces', 'italic 600 100px Fraunces', '700 60px Caveat', '500 40px Inter', '600 40px Inter', '700 40px Inter', '800 40px Inter'].map((f) => document.fonts.load(f)));
    await new Promise((res) => { const im = new Image(); im.onload = () => { mark = im; res(); }; im.onerror = res; im.src = 'assets/clance-wordmark.png'; });
    window.renderFrame(0);
  })();
  return K;
};
// kit helpers are needed inside scene code before paper() returns, so scenes are written as (K) => [...]
window.paperReel = (make) => { const K = {}; const cfg = make(K); const real = window.paper(cfg); Object.assign(K, real); };
