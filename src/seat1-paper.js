// Part 1: hook #39 (the quiz). Names and visit gaps are made-up examples and are labelled so on screen.
window.shopReel(1, (K) => {
  const q = (t, l, c, d = 0.35) => K.seg(t, K.at(l, c), d);
  const off = (t, l) => 1 - K.seg(t, K.at(l, 0) - 0.2, 0.25);
  return {
    next: 'Part 2: what to text Marcus',
    hero: { '1.2': { y: 500, size: 130 }, '2.0': { y: 500, size: 140, italic: true, color: '#ff7a45' }, '4.2': { y: 500, size: 108 } },
    nomusic: true,
    sfx: [[1, 0, 'dmsg', 0.05], [1, 1, 'dmsg', 0.05], [2, 0, 'driser', 0.16, -0.05], [1, 2, 'dknock', 0.1, 0.55], [1, 2, 'dknock', 0.13, 0.97], [1, 2, 'dknock', 0.17, 1.39], [2, 0, 'dhit', 0.13], [6, 0, 'driser', 0.12]],
    // [line, chunk, centre x, centre y, zoom]
    camera: [[0, 0, 540, 790, 1.08], [1, 2, 540, 790, 1.14], [2, 0, 540, 790, 1.1], [3, 0, 540, 790, 1.1], [4, 0, 540, 920, 1.3], [5, 0, 1310, 820, 1.45], [6, 0, 540, 900, 1.12], [7, 0, 540, 1080, 0.98]],
    ring: (t) => K.seg(t, K.at(5, 1) - 0.2, 0.7),
    // the hook is readable from the very first frame (drawn above the shading)
    overlay: (t) => {
      const x = K.x, h = 1 - K.seg(t, K.at(1, 0) - 0.2, 0.25);
      x.save(); x.setTransform(1, 0, 0, 1, 0, 0); K.serif('Which one\u2019s', 540, 480, 108, { a: h }); K.serif('overdue?', 540, 600, 124, { a: h, italic: true, color: K.ORANGE }); x.restore();
    },
    props: (t, w) => {
      const x = K.x, O = K.ORANGE, I = K.INK;
      const icon = (kind, py) => { w.D(0, py, 58, '#2f4a52');
        if (kind === 'fade') { w.R(-20, py - 30, 40, 52, 10, '#d9d5cc'); w.R(-24, py - 42, 48, 16, 3, '#8d9095'); for (let i = -2; i <= 2; i++) w.L(i * 9, py - 42, i * 9, py - 52, '#e8eaec', 4); }
        else { w.R(-26, py - 6, 52, 36, 8, '#d9d5cc'); w.L(-8, py - 4, 22, py - 42, O, 12); w.L(22, py - 42, 32, py - 50, '#e8b45a', 16); } };
      const card = (cx, name, service, every, verdict, hot, pop) => {
        if (pop <= 0) return;
        const shown = q(t, 2, 0, 0.3), sc = K.back(pop) * (hot ? 1 + 0.07 * K.out(shown) : 1 - 0.05 * K.out(shown));
        x.save(); x.translate(cx, 760); x.scale(sc, sc); x.rotate(hot ? -0.02 : 0.02);
        w.soft(() => w.R(-145, -200, 290, 410, 18, K.PAPER), 40, 24);
        icon(service, -108); K.text(name, 0, 8, 62, { weight: 800, color: I });
        K.text(service === 'fade' ? 'fade' : 'color', 0, 56, 36, { weight: 500, color: '#6c6a66' });
        const e = hot ? q(t, 2, 1, 0.3) : q(t, 3, 0, 0.3);
        K.text('last visit: 30 days', 0, 108, 27, { weight: 600, color: '#6c6a66', a: 1 - e });
        K.text(every, 0, 108, 32, { weight: 700, color: I, a: e });
        const v = hot ? q(t, 2, 2, 0.35) : q(t, 3, 2, 0.35);
        if (v > 0) { const k = K.back(v); x.save(); x.translate(0, 162); x.scale(k, k); w.R(-124, -30, 248, 60, 30, hot ? O : '#2f4a52'); K.text(verdict, 0, 11, 32, { weight: 800, color: hot ? I : K.PAPER }); x.restore(); }
        if (hot && shown > 0) w.R(-145, -200, 290, 410, 18, null, `rgba(255,122,69,${shown})`, 10);
        x.restore(); };
      const gone = off(t, 4);
      if (gone > 0) { x.save(); x.globalAlpha *= gone;
        card(384, 'Marcus', 'fade', 'every 2 weeks', '16 days late', true, K.clamp(0.75 + t * 0.8));
        card(696, 'Dana', 'color', 'every 8 weeks', '26 days to go', false, K.clamp(0.7 + t * 0.7));
        w.R(440, 996, 200, 38, 19, 'rgba(10,9,8,0.82)'); K.text('example clients', 540, 1023, 24, { weight: 600, color: K.PAPER });
        // three-beat countdown while the viewer guesses
        const g0 = K.at(1, 2) + 0.55, n = Math.floor((t - g0) / 0.42);
        if (n >= 0 && n < 3 && t < K.at(2, 0) - 0.1) { w.D(540, 1090, 56, O); K.text(String(3 - n), 540, 1112, 64, { weight: 800, color: I }); }
        x.restore(); }
      // the book: one column that was missing
      const b = q(t, 4, 0, 0.45) * off(t, 5);
      if (b > 0) { x.save(); x.translate(540, 920 + (1 - K.out(b)) * 200); x.rotate(-0.02); x.globalAlpha *= K.clamp(b * 2);
        w.soft(() => w.R(-270, -170, 540, 340, 14, '#7a3f28'), 50, 30); w.R(-254, -158, 508, 316, 8, K.PAPER);
        w.L(30, -140, 30, 140, 'rgba(200,85,43,0.5)', 3); for (let i = 0; i < 3; i++) w.L(-225, -40 + i * 80, 225, -40 + i * 80, 'rgba(40,70,120,0.25)', 3);
        ['Marcus', 'Dana', 'Jo'].forEach((n, i) => K.hand(n, -220, -54 + i * 80, 66, { align: 'left' }));
        ['2 weeks', '8 weeks', '5 weeks'].forEach((s, i) => { const p = K.seg(t, K.at(4, 2) + i * 0.4, 0.45); if (p > 0) { x.save(); x.beginPath(); x.rect(55, -118 + i * 80, 210 * p, 92); x.clip(); K.hand(s, 60, -54 + i * 80, 62, { align: 'left', color: '#c8552b' }); x.restore(); } });
        x.restore(); }
      // part two teaser: the draft, still hidden
      const d = q(t, 6, 0, 0.4) * off(t, 7);
      if (d > 0) { const k = K.back(d); x.save(); x.translate(540, 860); x.scale(k, k); w.soft(() => w.R(-270, -190, 540, 370, 44, K.PAPER), 50, 30);
        K.text('PART 2', 0, -112, 54, { weight: 800, color: '#c8552b', track: 6 }); K.text('Hey Marcus,', -215, -20, 52, { align: 'left', color: I });
        [[0, 420], [1, 370], [2, 240]].forEach(([i, len]) => w.R(-215, 22 + i * 46, len, 26, 13, 'rgba(20,19,17,0.16)'));
        x.restore(); }
    },
  };
});
