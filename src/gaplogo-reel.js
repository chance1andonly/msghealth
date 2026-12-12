// MsgHealth · gaplogo · the 2010 Gap logo change, withdrawn after about a week. Sources: Gap Inc. statement 2010-10-11 ("All roads were leading us back to
// the blue box"; "we missed the opportunity to engage with the online community"), CSMonitor 2010-10-12 (one week; more than a thousand negative Facebook
// comments), NPR 2010-10-12 (black letters and a little blue square). Drawings are our own generic tiles; no real logo is reproduced.
(() => {
  const INK = '#000';
  const card = (y, h) => fillRR(110, y, 860, h, 30, '#fff');
  const msg = (rows, y, size = 54) => rows.forEach((r, i) => text(r, CX, y + i * size * 1.35, size, 800, INK, 'center', 0));
  const oldTile = (x, y, s) => { fillRR(x - s / 2, y - s / 2, s, s, 16, D_D); strokeRR(x - s / 2, y - s / 2, s, s, 16, D_W, 6); text('OLD', x, y, s * 0.24, 900, D_W, 'center', 0.1); };
  const newTile = (x, y, s) => { fillRR(x - s / 2, y - s / 2, s, s, 16, '#fff'); text('New', x - s * 0.05, y + s * 0.08, s * 0.3, 900, INK, 'center', -0.02); fillRR(x + s * 0.22, y - s * 0.18, s * 0.16, s * 0.16, 4, D_G); };
  const bubble = (s, x, y, t, at) => { const k = dIn(t, at, 0.25); if (k <= 0) return; withFade(k, () => { const w = tw(s, 46, 800, 0) + 80; fillRR(x - w / 2, y - 52 + (1 - k) * 30, w, 104, 40, '#fff'); text(s, x, y + 3 + (1 - k) * 30, 46, 800, INK, 'center', 0); }); };
  const S = [
    { type: 'art', sfx: [[1, 'dimpact', 0.2]], draw(t, a, c, L) { dHead('A TRUE STORY'); newTile(CX, 760, 520); dStamp('ONE WEEK', CX, 1210, t, ch(L, 3), 96, -0.05, true); } },
    { type: 'art', sfx: [[2, 'dthud', 0.2]], draw(t, a, c, L) { dHead('OCTOBER 2010'); oldTile(300, 700, 340); if (t > ch(L, 3)) newTile(780, 700, 340); line(495, 700, 585, 700, D_W, 14); poly([[575, 672], [620, 700], [575, 728]], D_W); dStamp('THE SWAP', CX, 1150, t, ch(L, 2), 80, 0.04, false); } },
    { type: 'art', sfx: [[1, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('THE COMMENTS'); ['bring it back', 'why??', 'who asked for this', 'the old one was fine', 'no thank you', 'change it back'].forEach((s, i) => bubble(s, i % 2 ? 660 : 420, 440 + i * 114, t, a + 0.1 + i * 0.22)); text('COMMENTS ILLUSTRATED', CX, 1140, 30, 800, D_G, 'center', 0.14); dBig('1,000+', 1260, t, ch(L, 1), 180); } },
    { type: 'art', sfx: [[1, 'dimpact2', 0.2]], draw(t, a, c, L) { dHead('THE REVERSAL'); oldTile(CX, 700, 430); dStamp("IT'S BACK", CX, 1020, t, ch(L, 1), 90, -0.06, false); if (t > ch(L, 2)) { card(1120, 200); msg(['"All roads were leading', 'us back to the blue box."'], 1185, 52); } } },
    { type: 'art', sfx: [[1, 'dthud', 0.18]], draw(t, a, c, L) { dHead('THE COMPANY SAID'); card(540, 560); msg(['"We missed the', 'opportunity to', 'engage with the', 'online community."'], 680, 66); } },
    { type: 'art', sfx: [[3, 'dimpact', 0.2]], draw(t, a, c, L) { dHead('YOUR SHOP'); dMan(300, 900, 330); dMan(CX, 900, 330); dMan(780, 900, 330); dStamp('SAME CHAIR', CX, 1020, t, a + 0.3, 64, -0.04, false); dStamp('SAME PRICE', CX, 1140, t, ch(L, 1), 64, 0.04, true); dStamp('SAME DAY', CX, 1260, t, ch(L, 2), 64, -0.03, false); } },
    { type: 'art', sfx: [[3, 'dmsg', 0.2]], draw(t, a, c, L) { dHead('BEFORE YOU CHANGE IT'); card(480, 420); msg(['Thinking about new', 'Saturday hours.', 'Would that work', 'for you?'], 565, 62); const k = dIn(t, ch(L, 3), 0.35); if (k > 0) withFade(k, () => { fillRR(250, 960, 720, 220, 40, '#8c8c8c'); ['ask me first lol', 'yes, mornings'].forEach((r, i) => text(r, CX + 70, 1035 + i * 82, 60, 800, INK, 'center', 0)); }); } },
    { type: 'art', noWhoosh: true, sfx: [[2, 'dmsg', 0.2]], rows: [['Dee', 94], ['Andre', 82], ['Mike', 41], ['Chris', 27]], msg: ['Been a while, Mike.', 'Friday at 3?'], draw(t, a, c, L) { dHealth(t, a, c, L); } },
  ];
  window.REEL = { name: 'gaplogo', who: 'Mike', scenes: S };
})();
