# Builds the voiceover for one ad from scripts/vo/<name>.json with Kokoro TTS, then aligns the caption chunks.
#   python3 scripts/ads-vo.py NAME MODEL.onnx VOICES.bin
# Spec: { "voice": "am_michael", "speed": 1.08, "start": 0.3, "lines": [ { "say": "spoken text", "caps": ["chunk", ...], "gap": 0.25, "speed": 1.0 } ] }  (per-line "speed" and "gap" shape emphasis; see posting/VOICE.md)
# Per-line "voice" and "gain" allow a two-voice reel (af_heart needs gain 1.45 to match am_adam).
# "say" is what is read ("Message Health" for MsgHealth); "caps" are the on-screen caption chunks (*word* = accent).
# Writes assets/audio/NAME/vo-NN.wav (silence trimmed) and src/NAME-vo.js (VO_CLIPS, VO_AT, VO_TEXT).
import sys, json, re, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
name, model, voices = sys.argv[1:4]
spec = json.load(open(f'scripts/vo/{name}.json'))
os.makedirs(f'assets/audio/{name}', exist_ok=True)
k = Kokoro(model, voices)

ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def two(n):
    return ONES[n] if n < 20 else TENS[n // 10] + ('' if n % 10 == 0 else '-' + ONES[n % 10])
def year_words(y):
    if y == 2000: return 'two thousand'
    if 2001 <= y <= 2009: return 'two thousand ' + ONES[y - 2000]
    a, b = divmod(y, 100)
    if b == 0: return two(a) + ' hundred'
    if b < 10: return two(a) + ' oh ' + ONES[b]
    return two(a) + ' ' + two(b)
def spoken_years(t):
    # years must be read as pairs ("nineteen nineteen"), never "nineteen hundred nineteen"
    return re.sub(r'(?<![\d,.$])(1[0-9]{3}|20[0-9]{2})(?![\d%])(?!,\d)(?!\s*(?:dollars|miles|people|views|calls|texts|clients|customers|years))', lambda m: year_words(int(m.group(1))), t)
def num_words(n):
    o = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
    t = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
    if n < 20: return o[n]
    if n < 100: return t[n // 10] + (' ' + o[n % 10] if n % 10 else '')
    for v, w in ((10**9, 'billion'), (10**6, 'million'), (1000, 'thousand'), (100, 'hundred')):
        if n >= v: return num_words(n // v) + ' ' + w + (' ' + num_words(n % v) if n % v else '')
def syl(s):
    s = s.lower().replace('*', '')
    # digits in captions are spoken as words: count them, or number chunks get no time and the captions run early
    s = re.sub(r'(?<![\d,])(1[0-9]{3}|20[0-9]{2})(?![\d,]\d)(?!\d)', lambda m: year_words(int(m.group(1))), s)
    s = re.sub(r'\d[\d,]*', lambda m: ' ' + num_words(int(m.group(0).replace(',', ''))) + ' ', s)
    for a, b in {'tryclance.com': 'try clance dot com', 'msghealth.net': 'try clance dot com', 'msghealth': 'mes sage health', 'fifty-one': 'fif ty one'}.items(): s = s.replace(a, b)
    n = 0
    for w in re.findall(r"[a-z']+", s):
        g = len(re.findall(r'[aeiouy]+', w))
        if w.endswith('e') and not w.endswith(('le', 'ee')) and g > 1: g -= 1
        n += max(1, g)
    return n
clips, at, t = [], [], spec.get('start', 0.3)
for i, ln in enumerate(spec['lines']):
    # PACE (owner 2026-12-23: too fast to follow, "Clance" rushed): never above 1.0; lines naming the brand at most 0.9
    speed = min(ln.get('speed', spec['speed']) * 0.88, 1.0)
    if spec.get('fast'): speed = min(ln.get('speed', spec['speed']), 1.18)  # owner 2026-12-29: word-synced fast cut
    if 'lance' in ln['say']: speed = min(speed, 0.95 if spec.get('fast') else 0.88)
    x, sr = k.create(spoken_years(ln['say']), voice=ln.get('voice', spec['voice']), speed=speed, lang='en-us')
    hop = int(sr * 0.005); e = np.array([np.sqrt((x[j:j + hop] ** 2).mean()) for j in range(0, len(x) - hop, hop)])
    v = np.where(e > e.max() * 0.04)[0]; a = max(0, (v[0] - 4) * hop); b = min(len(x), (v[-1] + 14) * hop)
    x = np.clip(x[a:b] * ln.get('gain', 1.0), -0.98, 0.98); sf.write(f'assets/audio/{name}/vo-{i:02d}.wav', x, sr)
    hop = int(sr * 0.01); e = np.array([np.sqrt((x[j:j + hop] ** 2).mean()) for j in range(0, len(x) - hop, hop)])
    v = np.where(e > e.max() * 0.06)[0]; s0, s1 = v[0], v[-1]
    sm = np.convolve(e, np.ones(5) / 5, 'same'); syls = [syl(c) for c in ln['caps']]; tot = sum(syls); acc = 0; starts = [0.0]
    for s in syls[:-1]:
        acc += s; f = int(s0 + (s1 - s0) * acc / tot); lo, hi = max(s0, f - 18), min(s1, f + 18)
        starts.append(round((lo + int(np.argmin(sm[lo:hi]))) * 0.01 + 0.03, 2))
    if spec.get('fast'):
        from kokoro_onnx.tokenizer import Tokenizer
        tk = globals().setdefault('_tk', Tokenizer()); ws = ln['say'].split(' '); wt = []
        for j, w in enumerate(ws):
            ph = re.sub(r'[ˈˌ\s.,?!]', '', tk.phonemize(w, 'en-us')); u = len(ph) + 0.6 * sum(ph.count(c) for c in 'ːaɪeoɔʊ') + 0.5
            if j == len(ws) - 1: u *= 1.25
            elif w[-1] in ',.?!': u = u * 1.2 + 4.5
            wt.append(u)
        a0, a1 = s0 * 0.01, s1 * 0.01; c = 0; starts = []
        for u in wt: starts.append(round(max(0, a0 + (a1 - a0) * c / sum(wt) - 0.02), 2)); c += u
    dur = round(len(x) / sr, 3); clips.append({'dur': dur, 'chunks': [[c, s] for c, s in zip(ln['caps'], starts)]})
    at.append(round(t, 2)); t += dur + max(ln.get('gap', 0.22) + 0.14, 0.4)
rows = ['  ' + json.dumps(o, ensure_ascii=False).replace('{"dur"', '{ dur').replace('"chunks"', 'chunks').replace('}', ' }') + f', // {i:02d}' for i, o in enumerate(clips)]
js = f"// Generated by scripts/ads-vo.py from scripts/vo/{name}.json (Kokoro TTS, voice {spec['voice']}, speed {spec['speed']}): clip lengths,\n// caption chunk start times and when each clip starts. Don't edit by hand.\n"
js += 'window.VO_CLIPS = [\n' + '\n'.join(rows) + '\n];\n'
js += 'window.VO_AT = ' + json.dumps(at) + ';\n'
js += 'window.VO_SHOW = ' + json.dumps([l.get('show', l['say']) for l in spec['lines']], ensure_ascii=False) + ';\n'
js += 'window.VO_TEXT = ' + json.dumps([l['say'] for l in spec['lines']], ensure_ascii=False) + ';\n'
open(f'src/{name}-vo.js', 'w').write(js); print(name, 'voice ends at', round(t, 2))
