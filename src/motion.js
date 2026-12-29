// Clance "motion" kit (owner references 2026-12-28): real footage + giant type + moving camera + motion blur, cut to the music.
// A reel calls window.motionReel({ name, scenes:[[start, end, draw(t, a, b)]], dur, whips:[[time, dx, dy]], flashes:[[time,color,len]], header }).
// Footage lives in assets/footage/NAME.mp4 (sources in assets/footage/SOURCES.md); scripts/footage.sh unpacks it to frames before a render.
window.motionKit = () => {
  const W = 1080, H = 1920, CX = 540, CY = 960;
  const cv = document.getElementById('c'), main = cv.getContext('2d');
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const [scn, x] = mk(W, H);
  const C = { ink: '#0b0a0a', cream: '#f3eee6', orange: '#ff6a2b', hot: '#ff3d5a', amber: '#ffb03a', mute: '#8d867e' };
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, p) => a + (b - a) * p, seg = (t, a, d) => clamp((t - a) / d);
  const E = { out: (p) => 1 - Math.pow(1 - p, 4), in: (p) => p * p * p, io: (p) => (p < 0.5 ? 8 * p ** 4 : 1 - Math.pow(-2 * p + 2, 4) / 2), expo: (p) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p)),
    spring: (p) => (p <= 0 ? 0 : p >= 1 ? 1 : 1 - Math.exp(-6.5 * p) * Math.cos(9 * p)) };
  const rnd = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

  // ---- footage: frames are loaded on demand, renderFrame waits for them and redraws
  const cache = new Map(); let wait = [];
  const frame = (name, t) => {
    const n = window.FOOTAGE[name]; let i = Math.floor(Math.max(0, t) * 30) % (2 * n - 2); if (i >= n) i = 2 * n - 2 - i; // ping-pong loop
    const k = `${name}/${String(i + 1).padStart(4, '0')}`; let e = cache.get(k);
    if (!e) { const im = new Image(); e = { im, ok: false }; cache.set(k, e); wait.push(new Promise((r) => { im.onload = () => { e.ok = true; r(); }; im.onerror = () => { throw new Error('missing footage ' + k); }; im.src = `assets/footage/frames/${k}.jpg`; }));
      if (cache.size > 90) cache.delete(cache.keys().next().value); }
    return e.ok ? e.im : null;
  };
  // draw footage to cover a box; z = zoom, ox/oy pan (-1..1)
  const clip = (ctx, name, t, px, py, w, h, { z = 1, ox = 0, oy = 0, a = 1, filter } = {}) => {
    const im = frame(name, t); if (!im) return; const s = Math.max(w / im.width, h / im.height) * z, iw = im.width * s, ih = im.height * s;
    ctx.save(); ctx.globalAlpha *= a; if (filter) ctx.filter = filter; ctx.beginPath(); ctx.rect(px, py, w, h); ctx.clip();
    ctx.drawImage(im, px + (w - iw) / 2 + ox * (iw - w) / 2, py + (h - ih) / 2 + oy * (ih - h) / 2, iw, ih); ctx.restore();
  };
  const fill = (c, ctx = x) => { ctx.fillStyle = c; ctx.fillRect(-W, -H, W * 3, H * 3); };
  const shade = (a, ctx = x) => fill(`rgba(8,7,7,${a})`, ctx);
  const vig = (a = 0.75) => { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(8,7,7,${a})`); g.addColorStop(0.3, 'rgba(8,7,7,0)'); g.addColorStop(0.62, 'rgba(8,7,7,0)'); g.addColorStop(1, `rgba(8,7,7,${a})`); x.fillStyle = g; x.fillRect(0, 0, W, H); };

  // soft moving colour, drawn tiny and scaled up
  const [gl, gx] = mk(216, 384);
  const glow = (t, base, blobs, a = 1) => { gx.globalCompositeOperation = 'source-over'; gx.fillStyle = base; gx.fillRect(0, 0, 216, 384);
    blobs.forEach(([c, bx, by, r, sp], i) => { const px = (bx + 0.12 * Math.sin(t * sp + i * 2)) * 216, py = (by + 0.08 * Math.cos(t * sp * 0.9 + i)) * 384, g = gx.createRadialGradient(px, py, 0, px, py, r * 216); g.addColorStop(0, c); g.addColorStop(1, c + '00'); gx.fillStyle = g; gx.fillRect(0, 0, 216, 384); });
    x.save(); x.globalAlpha *= a; x.imageSmoothingQuality = 'high'; x.drawImage(gl, -20, -20, W + 40, H + 40); x.restore(); };

  // ---- type
  const F = { big: (s) => `900 ${s}px "Inter Tight"`, bold: (s) => `800 ${s}px "Inter Tight"`, mid: (s) => `600 ${s}px "Inter Tight"`, it: (s) => `400 italic ${s}px "Instrument Serif"` };
  const type = (s, px, py, size, { f = 'big', c = C.cream, a = 1, al = 'center', tr = -0.035, stroke, ctx = x, max } = {}) => {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(a); ctx.textAlign = al; ctx.textBaseline = 'alphabetic'; ctx.letterSpacing = `${(f === 'it' ? -0.02 : tr) * size}px`; ctx.font = F[f](size);
    if (max) { const w = ctx.measureText(s).width; if (w > max) { size *= max / w; ctx.letterSpacing = `${(f === 'it' ? -0.02 : tr) * size}px`; ctx.font = F[f](size); } }
    if (stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = stroke; ctx.strokeStyle = c; ctx.strokeText(s, px, py); } else { ctx.fillStyle = c; ctx.fillText(s, px, py); } ctx.restore();
  };
  const fitSize = (s, w, f = 'big', tr = -0.035) => { x.save(); x.letterSpacing = `${tr * 100}px`; x.font = F[f](100); const m = x.measureText(s).width; x.restore(); return 100 * w / m; };
  const lineW = (s, size, f = 'big', tr = -0.035) => { x.save(); x.letterSpacing = `${(f === 'it' ? -0.02 : tr) * size}px`; x.font = F[f](size); const w = x.measureText(s).width; x.restore(); return w; };
  // soft dark patch so words stay readable over busy shots
  const scrim = (cy, h, a = 0.8) => { const g = x.createLinearGradient(0, cy - h, 0, cy + h); g.addColorStop(0, 'rgba(8,7,7,0)'); g.addColorStop(0.5, `rgba(8,7,7,${a})`); g.addColorStop(1, 'rgba(8,7,7,0)'); x.fillStyle = g; x.fillRect(-W, cy - h, W * 3, h * 2); };
  // words rise out of a slot one after another
  const rise = (t, a, s, px, py, size, o = {}) => { const ws = s.split(' '), f = o.f || 'big'; size = Math.min(size, size * (o.max || 960) / lineW(s, size, f, o.tr)); x.save(); x.letterSpacing = `${(f === 'it' ? -0.02 : o.tr ?? -0.035) * size}px`; x.font = F[f](size); const sp = size * (f === 'it' ? 0.2 : 0.22), wd = ws.map((w) => x.measureText(w).width); x.restore();
    let cur = px - (wd.reduce((m, w) => m + w, 0) + sp * (ws.length - 1)) / 2;
    ws.forEach((w, i) => { const p = E.expo(seg(t, a + i * (o.st ?? 0.07), 0.42)); if (p > 0) { x.save(); x.beginPath(); x.rect(cur - size * 0.15, py - size * 1.02, wd[i] + size * 0.3, size * 1.32); x.clip(); type(w, cur, py + (1 - p) * size * 1.25, size, { ...o, al: 'left' }); x.restore(); } cur += wd[i] + sp; }); };
  // text slams down from huge
  const slam = (t, a, s, px, py, size, o = {}) => { const p = E.expo(seg(t, a, 0.3)); if (t < a) return; const k = lerp(2.6, 1, p) * (1 + 0.03 * seg(t, a, 2)); x.save(); x.translate(px, py - size * 0.36); x.scale(k, k); if (o.rot) x.rotate(o.rot); type(s, 0, size * 0.36, size, { ...o, a: clamp(p * 3) * (o.a ?? 1) }); x.restore(); };
  // footage seen through letters
  const [ml, mx] = mk(W, H);
  const masked = (drawText, drawFill) => { mx.setTransform(1, 0, 0, 1, 0, 0); mx.globalCompositeOperation = 'source-over'; mx.clearRect(0, 0, W, H); drawText(mx); mx.globalCompositeOperation = 'source-in'; drawFill(mx); x.drawImage(ml, 0, 0); };

  const rr = (px, py, w, h, r, f, ctx = x) => { ctx.beginPath(); ctx.roundRect(px, py, w, h, r); ctx.fillStyle = f; ctx.fill(); };
  const lift = (fn, b = 70, oy = 40, c = 'rgba(0,0,0,0.55)') => { x.save(); x.shadowColor = c; x.shadowBlur = b; x.shadowOffsetY = oy; fn(); x.restore(); };
  // a flat layer turned in 3D: ry = turn, rx = tilt (one at a time), drawn as thin slices with perspective
  const card3d = (src, cx, cy, w, h, { ry = 0, rx = 0, rz = 0, s = 1, a = 1, f = 1700, shadow = true } = {}) => {
    if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(rz); x.scale(s, s);
    if (shadow) { x.save(); x.shadowColor = 'rgba(0,0,0,0.6)'; x.shadowBlur = 90; x.shadowOffsetY = 60; const k = Math.cos(ry), l = Math.cos(rx); x.fillStyle = '#000'; x.beginPath(); x.roundRect(-w * k / 2 + 14, -h * l / 2 + 14, w * k - 28, h * l - 28, 36); x.fill(); x.restore(); }
    const n = rx ? 640 : 320;
    if (rx) { for (let i = 0; i < n; i++) { const v0 = (i / n - 0.5) * h, v1 = ((i + 1) / n - 0.5) * h, p0 = f / (f + v0 * Math.sin(-rx)), p1 = f / (f + v1 * Math.sin(-rx)), y0 = v0 * Math.cos(rx) * p0, y1 = v1 * Math.cos(rx) * p1, pm = (p0 + p1) / 2; x.drawImage(src, 0, i * src.height / n, src.width, src.height / n, -w * pm / 2, y0, w * pm, y1 - y0 + 0.9); } }
    else if (ry) { for (let i = 0; i < n; i++) { const v0 = (i / n - 0.5) * w, v1 = ((i + 1) / n - 0.5) * w, p0 = f / (f + v0 * Math.sin(ry)), p1 = f / (f + v1 * Math.sin(ry)), x0 = v0 * Math.cos(ry) * p0, x1 = v1 * Math.cos(ry) * p1, pm = (p0 + p1) / 2; x.drawImage(src, i * src.width / n, 0, src.width / n, src.height, x0, -h * pm / 2, x1 - x0 + 0.9, h * pm); } }
    else x.drawImage(src, -w / 2, -h / 2, w, h);
    x.restore();
  };
  const layer = (w, h) => { const [c, k] = mk(w, h); return { c, k, w, h, clear() { k.setTransform(1, 0, 0, 1, 0, 0); k.globalAlpha = 1; k.clearRect(0, 0, w, h); } }; };
  // the seat: the series mark
  const seat = (px, py, s, c, ctx = x) => { ctx.save(); ctx.translate(px, py); ctx.scale(s, s); rr(-17, -34, 34, 36, [14, 14, 5, 5], c, ctx); rr(-24, 5, 48, 14, 7, c, ctx); rr(-4, 19, 8, 12, 2, c, ctx); rr(-14, 30, 28, 6, 3, c, ctx); ctx.restore(); };
  const cursor = (px, py, s = 1, press = 0) => { x.save(); x.translate(px, py); x.scale(s * (1 - 0.18 * press), s * (1 - 0.18 * press)); lift(() => { x.beginPath(); [[0, 0], [0, 74], [20, 56], [34, 88], [50, 81], [36, 50], [62, 48]].forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fillStyle = C.ink; x.fill(); x.lineWidth = 5; x.lineJoin = 'round'; x.strokeStyle = '#fff'; x.stroke(); }, 24, 12); x.restore(); };

  // film grain, a new offset each frame
  const [gr, gc] = mk(512, 512); { const d = gc.createImageData(512, 512); for (let i = 0; i < d.data.length; i += 4) { const v = rnd(i * 0.37) * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } gc.putImageData(d, 0, 0); }
  // ---- morphing: one object keeps turning into the next. keys = [[at, [values], seconds, ease]]; every value list has the same length
  const track = (t, keys) => { let v = keys[0][1].slice(); for (const [at, to, d = 0.75, e = E.spring] of keys.slice(1)) { if (t <= at) break; const p = e(clamp((t - at) / d)); v = v.map((q, i) => lerp(q, to[i], p)); } return v; };
  // a rounded shape [cx, cy, w, h, r, rot]; draw(ctx, w, h) paints inside it, origin at its centre
  const shape = ([cx, cy, w, h, r, rot = 0], { fill: f, shadow = 0, a = 1 } = {}, draw) => { w = Math.max(0, w); h = Math.max(0, h); if (w < 1 || h < 1 || a <= 0) return; x.save(); x.globalAlpha *= clamp(a); x.translate(cx, cy); x.rotate(rot); r = clamp(r, 0, Math.min(w, h) / 2);
    if (shadow) { x.save(); x.shadowColor = `rgba(0,0,0,${shadow})`; x.shadowBlur = 80; x.shadowOffsetY = 45; rr(-w / 2, -h / 2, w, h, r, f || C.ink); x.restore(); } else if (f) rr(-w / 2, -h / 2, w, h, r, f);
    if (draw) { x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, r); x.clip(); draw(w, h); } x.restore(); };
  // a line of type that rises in at a and leaves upward at z
  const line = (t, a, z, s, px, py, size, o = {}) => { if (t < a || t > z) return; const q = E.in(seg(t, z - 0.2, 0.2)); if (q <= 0) return rise(t, a, s, px, py, size, o); const f = o.f || 'big'; size = Math.min(size, size * (o.max || 960) / lineW(s, size, f, o.tr)); x.save(); x.beginPath(); x.rect(-W, py - size * 1.02, W * 3, size * 1.32); x.clip(); type(s, px, py - q * size * 1.3, size, { ...o, al: 'center' }); x.restore(); };
  // ---- the five transitions from the owner's reference (2026-12-28). at = moment of the switch; a, b = functions that draw each scene.
  // 1 SWIPE: something in the scene grows, crosses the camera and leaves the next scene behind it. obj(t) draws it at the origin, ~600 px wide.
  const swipe = (t, at, d, a, b, obj, dir = 1) => { const l = seg(t, at - d / 2, d), p = l * l * (3 - 2 * l); if (p <= 0) return a(t); if (p >= 1) return b(t); const cx = lerp(dir > 0 ? -1100 : W + 1100, dir > 0 ? W + 1100 : -1100, p); a(t); x.save(); x.beginPath(); dir > 0 ? x.rect(-W, -H, W + cx, H * 3) : x.rect(cx, -H, W * 3, H * 3); x.clip(); b(t); x.restore(); x.save(); x.translate(cx, CY); x.scale(3.6, 3.6); obj(t); x.restore(); };
  // 2 THROUGH: the next scene is seen through a hole in an object (a letter, a ring, a window) and we fly in. hole(k) traces the hole path centred on [hx, hy].
  const through = (t, at, d, a, b, [hx, hy], hole, zoom = 40) => { const p = seg(t, at, d); if (p >= 1) return b(t); const z = Math.exp(Math.log(zoom) * E.in(p)); x.save(); x.translate(lerp(hx, CX, E.io(p)), lerp(hy, CY, E.io(p))); x.scale(z, z); x.translate(-hx, -hy); a(t); x.restore(); x.save(); x.beginPath(); x.save(); x.translate(lerp(hx, CX, E.io(p)), lerp(hy, CY, E.io(p))); x.scale(z, z); x.translate(-hx, -hy); hole(x); x.restore(); x.clip(); b(t); x.restore(); };
  // 3 MORPH: K.track + K.shape above.
  // 4 GLITCH: white blocks in difference mode for a few frames around the switch. Use at most once per reel.
  const glitch = (t, at, a, b) => { (t < at ? a : b)(t); const f = Math.floor((t - at) * 30); if (f < -4 || f > 4 || f === 2) return; x.save(); x.globalCompositeOperation = 'difference'; x.fillStyle = '#fff'; for (let i = 0; i < 5; i++) { const h = 40 + rnd(f * 7 + i) * 420; x.fillRect(rnd(f * 3 + i) * W - W * 0.3, rnd(f * 5 + i * 2) * H, W * (0.4 + rnd(f + i)), h); } x.restore(); };
  // 5 MATCH CUT: two different things share one movement. Leaves over 5 frames, lands over 10 (1:2), both eased 80%. Returns [which, offset 0..1] to place them.
  const match = (t, at) => { const o = 5 / 30, n = 10 / 30; if (t < at) return [0, Math.pow(seg(t, at - o, o), 3.5) * 0.5]; return [1, 0.5 + 0.5 * (1 - Math.pow(1 - seg(t, at, n), 3.5))]; };
  let mark = null; const wordmark = (cy, w, a = 1) => { if (mark && a > 0) { x.save(); x.globalAlpha *= clamp(a); x.drawImage(mark, CX - w / 2, cy, w, w * mark.height / mark.width); x.restore(); } };
  return { W, H, CX, CY, x, C, E, F, clamp, lerp, seg, rnd, clip, fill, shade, vig, glow, type, fitSize, lineW, scrim, rise, slam, masked, rr, lift, card3d, layer, track, shape, line, swipe, through, glitch, match, seat, cursor, wordmark, main, scn, gr, cache,
    take: () => { const w = wait; wait = []; return w; }, load: () => new Promise((r) => { const im = new Image(); im.onload = () => { mark = im; r(); }; im.onerror = r; im.src = 'assets/clance-wordmark.png'; }) };
};
window.motionReel = (K, cfg) => {
  const { x, W, H, main, scn, gr } = K;
  window.DURATION = cfg.dur; window.REEL = { name: cfg.name };
  const V = window.VO_CLIPS; window.VO = V.map((c, i) => ({ file: `assets/audio/${cfg.name}/vo-${String(i).padStart(2, '0')}.wav`, at: window.VO_AT[i], dur: c.dur }));
  window.SFX = cfg.sfx || []; window.TRACK = cfg.track;
  const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; const tx = tmp.getContext('2d');
  const shot = (t) => {
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; x.fillStyle = K.C.ink; x.fillRect(0, 0, W, H);
    // whip: the outgoing shot accelerates away, the incoming one lands from the other side
    let dx = 0, dy = 0, z = 1;
    for (const [w, wx, wy] of cfg.whips || []) { if (t >= w - 0.13 && t < w) { const p = K.E.in((t - w + 0.13) / 0.13); dx += wx * p; dy += wy * p; } else if (t >= w && t < w + 0.3) { const p = 1 - K.E.expo((t - w) / 0.3); dx -= wx * p * 0.55; dy -= wy * p * 0.55; } }
    for (const [p0, k] of cfg.punches || []) if (t >= p0 && t < p0 + 0.5) z *= 1 + k * Math.pow(1 - (t - p0) / 0.5, 3);
    const s = cfg.scenes.find(([a, b]) => t >= a && t < b) || cfg.scenes[cfg.scenes.length - 1];
    x.save(); x.translate(W / 2, H / 2); x.scale(z, z); x.translate(-W / 2, -H / 2); s[2](t, s[0], s[1]); x.restore();
    if (dx || dy) { tx.drawImage(scn, 0, 0); const ox = ((dx % W) + W) % W, oy = ((dy % H) + H) % H; for (const ax of dx ? [ox, ox - W] : [0]) for (const ay of dy ? [oy, oy - H] : [0]) x.drawImage(tmp, ax, ay); }
    for (const [f, c, d, m = 0.9] of cfg.flashes || []) if (t >= f && t < f + d) { x.save(); x.globalAlpha = m * Math.pow(1 - (t - f) / d, 2); x.fillStyle = c; x.fillRect(0, 0, W, H); x.restore(); }
    if (cfg.header) cfg.header(t);
  };
  const near = (t) => (cfg.whips || []).some(([w]) => t > w - 0.16 && t < w + 0.14) || (cfg.blurs || []).some((b) => t > b - 0.05 && t < b + 0.3);
  window.renderFrame = async (t) => {
    const n = window.PREVIEW ? 1 : near(t) ? 12 : 4, shutter = 0.5 / 30;
    for (let guard = 0; guard < 4; guard++) { for (let i = 0; i < n; i += Math.max(1, n - 1)) shot(Math.max(0, t + shutter * i / n)); const w = K.take(); if (!w.length) break; await Promise.all(w); }
    main.setTransform(1, 0, 0, 1, 0, 0); main.globalCompositeOperation = 'source-over';
    for (let i = 0; i < n; i++) { shot(Math.max(0, t + shutter * i / n)); main.globalAlpha = 1 / (i + 1); main.drawImage(scn, 0, 0); }
    main.globalAlpha = 0.09; main.globalCompositeOperation = 'overlay'; const f = Math.round(t * 30), ox = -Math.floor(K.rnd(f) * 400), oy = -Math.floor(K.rnd(f + 7) * 400);
    for (let gx = ox; gx < W; gx += 512) for (let gy = oy; gy < H; gy += 512) main.drawImage(gr, gx, gy);
    main.globalAlpha = 1; main.globalCompositeOperation = 'source-over';
  };
  window.ready = (async () => { await Promise.all(['900 90px "Inter Tight"', '800 90px "Inter Tight"', '600 90px "Inter Tight"', 'italic 400 90px "Instrument Serif"'].map((f) => document.fonts.load(f))); await K.load(); await window.renderFrame(0); })();
};
