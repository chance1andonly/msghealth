#!/usr/bin/env python3
"""Where did people leave? For each reel: the line being spoken at the average watch time. python3 scripts/autopsy.py [how many] (default 8)
Average watch time is a guide, not an exact exit point, and small view counts are noisy."""
import glob, json, os, re, sys
n = int(sys.argv[1]) if len(sys.argv) > 1 else 8; root = os.path.join(os.path.dirname(__file__), '..'); os.chdir(root)
R = [r for r in json.load(open('posting/stats.json'))['reels'] if r.get('retention') and (r.get('views') or 0) >= 100]
def vo(f):
    for d in ('posted', 'queue', 'held'):
        try:
            v = json.load(open(f'posting/{d}/{f}.meta.json')).get('vo')
            if v: return v
        except Exception: pass
    c = re.sub(r'^\d+-', '', f).replace('-', ''); m = [k for k in (os.path.basename(p)[:-5] for p in glob.glob('scripts/vo/*.json')) if k == c or k in c or c in k]
    return min(m, key=lambda k: abs(len(k) - len(c))) if m else None
def show(title, L):
    print(f'\n=== {title}')
    for r in L:
        s, k = r['retention'] * r['dur'], vo(r['file']); print(f"\n{r['file']}: {r['views']} views, watched {s:.0f} of {r['dur']:.0f} s ({r['retention']:.0%}), shares {(r['share_rate'] or 0):.2%}, saves {(r['save_rate'] or 0):.2%}")
        try:
            lines = [l.get('show') or l['say'] for l in json.load(open(f'scripts/vo/{k}.json'))['lines']]; t = re.search(r'VO_AT = \[([^\]]*)\]', open(f'src/{k}-vo.js').read()); src = f'src/{k}-reel.js'
            g = re.search(r"lines: \[([\d., ]+)\]", open(src).read()) if os.path.exists(src) else None
            at = [0.1] + [float(v) * 60 / 118.75 for v in g.group(1).split(',')][1:] if g and k.startswith('fast') and k != 'fast1' else [float(v) for v in t.group(1).split(',')]
            for i, l in enumerate(lines):
                end = at[i + 1] if i + 1 < len(at) else 999; print(f"  {at[i]:5.1f} {'<< average viewer gone' if at[i] <= s < end else '':22} {l}")
        except Exception: print('  (script not found)')
show('MOST WATCHED', sorted(R, key=lambda r: -r['views'])[:n // 2]); show('HELD LONGEST', sorted(R, key=lambda r: -r['retention'])[:n // 2]); show('WEAKEST', sorted(R, key=lambda r: r['retention'])[:max(2, n // 3)])
