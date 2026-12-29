window.shopReel(1, (K) => {
  const q = (t, l, c, d = 0.35) => K.seg(t, K.at(l, c), d);
  const off = (t, l) => 1 - K.seg(t, K.at(l, 0) - 0.2, 0.25);
  // speech bubble with a tail; content drawn by fn
  const talk = (w, px, py, bw, bh, p, fn) => { if (p <= 0) return; const x = K.x; x.save(); x.translate(px, py); const s = K.back(p); x.scale(s, s); w.soft(() => w.R(-bw / 2, -bh / 2, bw, bh, 44, K.PAPER)); w.poly([[-40, bh / 2 - 4], [30, bh / 2 - 4], [-30, bh / 2 + 54]], K.PAPER); fn(); x.restore(); };
  const polaroid = (w, px, py, rot, p, icon) => { if (p <= 0) return; const x = K.x; x.save(); x.translate(px, py); x.rotate(rot); const s = K.back(p); x.scale(s, s); w.soft(() => w.R(-95, -110, 190, 228, 6, K.PAPER)); w.R(-80, -95, 160, 160, 4, '#2f4a52'); icon(); w.R(-34, -128, 68, 34, 2, 'rgba(255,214,150,0.75)'); x.restore(); };
  return {
    hero: { '0.3': { y: 430, size: 130, italic: true, color: '#ff7a45' }, '2.3': { y: 430, italic: true, color: '#ff7a45' }, '3.2': { y: 430, size: 130 }, '5.3': { y: 430, size: 130, italic: true, color: '#ff7a45' } },
    sfx: [[1, 1, 'dmsg', 0.05], [1, 2, 'dmsg', 0.05], [1, 3, 'dmsg', 0.05], [3, 2, 'dwhooshsoft', 0.07]],
    // [line, chunk, centre x, centre y, zoom]
    camera: [[0, 0, 540, 1000, 1.02], [0, 2, 540, 780, 1.45], [1, 0, 540, 700, 1.3], [2, 0, 540, 850, 1.12], [3, 0, 540, 1000, 0.82], [4, 0, 540, 920, 1.55], [5, 0, 1310, 840, 1.6], [5, 3, 900, 900, 0.95], [6, 0, 540, 1080, 0.98]],
    ring: (t) => K.seg(t, K.at(5, 2) - 0.2, 0.7),
    props: (t, w) => {
      const x = K.x, O = K.ORANGE;
      // 0: the thing they told you, fading out of memory
      talk(w, 660, 660, 280, 150, q(t, 0, 1) * off(t, 1), () => { const f = q(t, 0, 2, 0.9); for (let i = -1; i <= 1; i++) w.D(i * 66, 0, 17, `rgba(20,19,17,${1 - f})`); K.serif('?', 0, 40, 120, { color: O, a: f }); });
      // 1: what it might have been
      const gone = off(t, 2);
      polaroid(w, 370, 640, -0.1, q(t, 1, 1) * gone, () => { w.R(-48, -40, 96, 72, 8, '#8a5a3b'); w.R(-20, -58, 40, 22, 6, null, '#8a5a3b', 8); w.R(-48, -14, 96, 8, 0, '#5d3a24'); });
      polaroid(w, 560, 560, 0.05, q(t, 1, 2) * gone, () => { w.D(0, -12, 46, '#d9a56b'); [-1, 1].forEach((s) => { x.save(); x.translate(s * 46, -30); x.rotate(-s * 0.4); x.beginPath(); x.ellipse(0, 12, 17, 34, 0, 0, 7); x.fillStyle = '#8a5a3b'; x.fill(); x.restore(); }); w.D(-17, -22, 6, K.INK); w.D(17, -22, 6, K.INK); w.D(0, 0, 9, K.INK); w.D(0, 20, 8, O); });
      polaroid(w, 730, 680, 0.11, q(t, 1, 3) * gone, () => { w.R(-44, -52, 88, 100, 30, '#c8552b'); w.R(-30, -2, 60, 40, 8, '#e8b45a'); w.R(-18, -68, 36, 24, 10, null, '#c8552b', 8); });
      // 2: asking next time
      talk(w, 600, 700, 520, 190, q(t, 2, 1) * off(t, 3), () => { K.text('How did the', 0, -14, 52, { color: K.INK }); K.text('interview go?', 0, 50, 52, { color: K.INK }); });
      // 3, 4: the book on the counter
      const b = q(t, 3, 2, 0.5) * off(t, 5);
      if (b > 0) { x.save(); x.translate(540, 920 + (1 - K.out(b)) * 260); x.rotate(-0.025); x.globalAlpha *= K.clamp(b * 2); w.soft(() => w.R(-260, -190, 520, 370, 14, '#7a3f28'), 50, 30); w.R(-244, -178, 488, 346, 8, K.PAPER); for (let i = 0; i < 4; i++) w.L(-215, -74 + i * 70, 215, -74 + i * 70, 'rgba(40,70,120,0.25)', 3); w.L(-170, -178, -170, 168, 'rgba(200,85,43,0.5)', 3);
        const write = (s, y, a) => { if (a <= 0) return; x.save(); x.beginPath(); x.rect(-160, y - 70, 400 * a, 95); x.clip(); K.hand(s, -150, y, 70, { align: 'left' }); x.restore(); };
        write('Dana', -86, q(t, 4, 0, 0.6)); write('new puppy', -16, q(t, 4, 1, 0.7)); write('every 5 weeks', 54, q(t, 4, 2, 0.8)); if (t > K.at(4, 2) + 0.7) w.R(-160, 8, 370, 62, 30, null, O, 6);
        const tip = t < K.at(4, 0) ? [180, 110] : t < K.at(4, 1) ? [-150 + 190 * q(t, 4, 0, 0.6), -80] : t < K.at(4, 2) ? [-150 + 300 * q(t, 4, 1, 0.7), -10] : [-150 + 350 * q(t, 4, 2, 0.8), 60];
        x.save(); x.translate(tip[0], tip[1]); x.rotate(0.65); w.R(-9, -170, 18, 140, 4, O); w.poly([[-9, -30], [9, -30], [0, 0]], '#2a2421'); x.restore(); x.restore(); }
    },
  };
});
