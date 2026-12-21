// MsgHealth · voicemails · made-up story (clearly fiction, stamped MADE UP): a client leaves seven voicemails nobody returns. No real brands.
(() => {
  const made = () => text('MADE UP', CX, 250, 30, 800, D_G, 'center', 0.2);
  const rowsVm = (t, n, at, gap, tags) => { for (let i = 0; i < 7; i++) { const k = i < n ? dIn(t, at + i * gap) : 0; if (k <= 0) continue; const y = 420 + i * 120; withFade(k, () => { fillRR(110, y, 860, 100, 22, i === 6 ? D_W : 'rgba(255,255,255,0.08)'); strokeRR(110, y, 860, 100, 22, 'rgba(255,255,255,0.3)', 2); const ink = i === 6 ? '#000' : D_W; circle(180, y + 50, 26, ink); text('▶', 182, y + 52, 26, 900, i === 6 ? D_W : '#000', 'center', 0); text('VOICEMAIL ' + (i + 1), 240, y + 40, 34, 800, ink, 'left', 0.05); text(tags[i], 240, y + 78, 26, 700, i === 6 ? '#444' : D_G, 'left', 0.03); text('UNHEARD', 940, y + 58, 24, 800, i === 6 ? '#444' : D_G, 'right', 0.1); }); } };
  const tags = ['Hey, any openings Friday?', 'Calling back about Friday.', 'Are you open today?', 'Is anyone there?', 'Okay, Saturday maybe?', 'Last try, I promise.', 'Never mind.'];
  const S = [
    { type: 'art', sfx: [[1, 'dmsg', 0.14]], draw(t, a, c, L) { made(); dHead('THE PHONE'); rowsVm(t, 7, a + 0.2, 0.35, tags); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE BACK ROOM'); fillRR(320, 520, 440, 700, 50, D_W); fillRR(350, 580, 380, 520, 20, '#000'); circle(CX, 1160, 26, '#000'); const p = Math.sin(t * 7) > 0.2 ? 1 : 0; ring(CX, 400, 40 + p * 8, D_W, 8); dStamp('NOBODY HEARD', CX, 1300, t, ch(L, 1), 60, -0.04, true); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('GETTING TIRED'); const labels = ['POLITE', 'QUESTION', 'TIRED']; labels.forEach((w, i) => { const k = dIn(t, ch(L, i === 0 ? 0 : i === 1 ? 1 : 3)); withFade(k, () => { fillRR(130, 480 + i * 240, 820, 190, 24, i === 2 ? D_W : 'rgba(255,255,255,0.1)'); text(w, CX, 600 + i * 240, 96, 900, i === 2 ? '#000' : D_W, 'center', 0.02); text('#' + [1, 4, 6][i], 170, 530 + i * 240, 34, 800, i === 2 ? '#444' : D_G, 'left', 0.1); }); }); } },
    { type: 'art', sfx: [[2, 'dglitch', 0.14]], draw(t, a, c, L) { made(); dHead('NUMBER SEVEN'); dBig('1 WORD', 640, t, ch(L, 1), 260); dStamp('NEVER MIND', CX, 1000, t, ch(L, 2), 90, -0.04, true); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('ACROSS TOWN'); const p = clamp((t - ch(L, 3)) / 1.6); dotPerson(180, 800, 120, D_W); line(300, 800, 300 + 440 * p, 800, D_G, 8); dotPerson(300 + 440 * p + 120, 800, 120, D_L); strokeRR(760, 1000, 200, 150, 14, D_G, 5); dStamp('NO COMPLAINT', CX, 480, t, ch(L, 0), 66, -0.04, false); dStamp('GONE', CX, 1230, t, ch(L, 3) + 0.8, 100, 0.03, true); } },
    { type: 'art', draw(t, a, c, L) { made(); dHead('THE MATH'); dNum('7 → 0', 720, 240); dStamp('ZERO CALLBACKS', CX, 1000, t, ch(L, 3), 76, -0.04, true); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dana', 92], ['Marcus', 88], ['Jules', 41], ['Kim', 30]], msg: ['Sorry we missed you,', 'Jules. Want your spot?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'voicemails', who: 'Jules', scenes: S };
})();
