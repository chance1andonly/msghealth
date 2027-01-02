"""Our own music for a collage reel, written to its picture, so nothing is licensed from anyone. Sounds: FluidR3 GM (MIT licence).
  python3 scripts/score.py NAME   reads scripts/score/NAME.json, writes assets/music/NAME-score.m4a (loops without a seam)
{ "dur": 34.0,            about how long; the bars are fitted to it, and the exact length is PRINTED: use that as `dur` in the reel
  "bpm": 117, "seed": 7,  a new seed gives a new tune; change key (0 to 11 half steps) and lead too, so no two reels sound alike
  "key": 0, "lead": "pizz",   pizz, clar, vib, marimba, guitar, accordion, brass, whistle
  "parts": [[0,"sneaky"],[8.4,"quiet"],[14,"roll"],[16.2,"happy"],[24,"thin"],[30,"happy"]],   moods from that second on (moved to the nearest beat)
  "hits": [16.2, 22.0] }   full band stabs, on the words that matter
Moods: sneaky (minor, tiptoe), quiet (suspense), roll (drum roll into the next part), happy (major, full band), thin (almost only drums, so a question is heard), warm (slow strings), stop (silence).
Setup: apt-get install -y fluidsynth fluid-soundfont-gm; pip install --break-system-packages mido"""
import json, os, random, subprocess, sys, mido
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); name = sys.argv[1]; J = json.load(open(f'scripts/score/{name}.json')); R = random.Random(J.get('seed', 1)); J['bpm'] = J.get('bpm', 117)
BARS = max(4, round(J['dur'] * J['bpm'] / 240)); B = J['dur'] / (BARS * 4); DUR = BARS * 4 * B; key = (J.get('key', 0) + 6) % 12 - 6; beat = lambda t: round(t / B) * B
LEAD = dict(pizz=45, clar=71, vib=11, marimba=12, guitar=25, accordion=21, brass=61, whistle=78)[J.get('lead', 'pizz')]
CH = {'bass': (0, 32, 112, 64), 'lead': (1, LEAD, 106, 50), 'vib': (2, 11, 92, 84), 'brass': (3, 61, 96, 72), 'str': (4, 48, 74, 64), 'tbn': (5, 57, 100, 40), 'chop': (6, 45, 92, 78), 'trem': (7, 44, 80, 64), 'dr': (9, 0, 104, 64)}
ev = []
def n(i, t, p, v=90, d=.2): ev.append((max(0, t + R.uniform(-.004, .006)), CH[i][0], p if i == 'dr' else p + key, max(1, min(127, int(v + R.uniform(-7, 7)))), d))
sw = lambda b, e: (b + (0 if e == 0 else .64)) * B
MIN = [[38, 38, 43, 45], [38, 46, 43, 45], [38, 36, 46, 45], [38, 41, 43, 45]][R.randrange(4)]; MAJ = [[41, 38, 46, 36], [41, 46, 41, 36], [41, 45, 46, 36], [41, 36, 38, 46]][R.randrange(4)]
def chord(root, maj):   # three notes near middle D, F major and D minor share the scale
    q = {38: [62, 65, 69], 43: [62, 67, 70], 45: [61, 64, 69], 41: [60, 65, 69], 46: [62, 65, 70], 36: [60, 64, 67]}[root]; return [60, 64, 69] if maj and root == 45 else q
def tune(maj):   # a four bar tune made once, so it comes back and people remember it
    sc = [72, 74, 76, 77, 79, 81, 82, 84, 86]; rh = [[(0, 0), (0, 1), (1, 1), (2, 0), (2, 1), (3, 1)], [(0, 0), (1, 0), (1, 1), (2, 1), (3, 0)], [(0, 0), (0, 1), (1, 1), (2, 1), (3, 0), (3, 1)], [(0, 1), (1, 1), (2, 0), (3, 0)]]; A = R.choice(rh); Z = R.choice(rh); out = []; p = R.choice([77, 81])
    for bar in range(4):
        c = [q + 12 for q in chord((MAJ if maj else MIN)[bar], maj)]; c += [q + 12 for q in c if q < 76]; l = []
        for j, (b, e) in enumerate(Z if bar == 3 else A):
            p = min(c, key=lambda q: abs(q - p - R.choice([-4, -2, 3, 5]))) if e == 0 or j == 0 else min(sc, key=lambda q: abs(q - p - R.choice([-2, 2]))); l.append((b, e, p))
        out.append(l)
    return out
TM, TJ = tune(False), tune(True); P = [(beat(t), m) for t, m in J['parts']] + [(DUR, 'end')]
def mood(t): i = max(j for j, q in enumerate(P) if q[0] <= t + .01); return P[i][1], P[i][0], P[i + 1][0]
for k in range(BARS * 4):
    t = k * B; b = k % 4; bar = k // 4; m, a, z = mood(t); maj = m in ('happy', 'warm'); root = (MAJ if maj else MIN)[bar % 4]; ch = chord(root, maj)
    if m == 'stop': continue
    if m == 'quiet':
        n('dr', t, 76, 66); n('dr', t + B / 2, 77, 50)
        if b == 0: n('bass', t, 38, 74, B * 3.6); [n('trem', t, p, 60, B * 4) for p in (62, 63, 69)]
        if b == 2: n('vib', sw(k, 1), 81, 58, 1.2); n('vib', sw(k + 1, 0), 80, 50, 1.2)
        continue
    if m == 'roll':
        for j in range(6): n('dr', t + j * B / 6, 38, 40 + 70 * (t + j * B / 6 - a) / (z - a), .05)
        q = int((t - a) / B) % 12; [n('str', t, p + q, min(110, 74 + q * 6), B) for p in (62, 68, 74)]; n('bass', t, 38 + q, 98, B * .8); continue
    if m == 'warm':
        if b == 0: n('bass', t, root, 84, B * 3.6); [n('str', t, p, 76, B * 4) for p in ch]
        n('chop', t, ch[b % 3], 60); n('dr', t, 42, 34)
        for bb, e, p in TJ[bar % 4]:
            if bb == b and e == 0: n('vib', sw(k, 0), p, 72, 1)
        continue
    thin = m == 'thin'; wk = [0, 4 if root in (41, 46, 36) else 3, 7, 9 if maj else 10] if maj else [0, 7, 12, 10]; n('bass', t, root + wk[b], 104 if b % 2 == 0 else 90, B * .8)
    if b == 3: n('bass', sw(k, 1), root + wk[b] - 1, 74, B * .3)
    n('dr', t, 37 if thin else 42, 74 if b % 2 else 48)
    if thin:
        if b % 2: n('dr', t, 39, 84)
        if b == 0: n('lead', t, ch[0] + 12, 86); n('lead', sw(k, 1), ch[1] + 12, 74)
        continue
    n('dr', sw(k, 1), 42, 50)
    if b % 2 == 0: n('dr', t, 36, 96)
    else: n('dr', t, 38, 88 if maj else 66); n('dr', t, 39, 70)
    if maj: n('dr', t, 51, 58); n('dr', sw(k, 1), 51, 44)
    if b == 3 and bar % 2: [n('dr', t + j * B / 3, 45 - j * 2, 70 + j * 8) for j in range(3)]
    [n('chop', sw(k, 1), p, 64) for p in ch]
    for bb, e, p in (TJ if maj else TM)[bar % 4]:
        if bb == b: n('lead', sw(k, e), p, 104, B * .45); n('brass' if maj else 'vib', sw(k, e), p - 12 if maj else p, 78, B * .4)
for t in J.get('hits', []):
    t = beat(t) % DUR; c = chord(41, True); [n('brass', t, p, 112, .28) for p in (53, 60, 65, 69, 72, 77)]; n('dr', t, 49, 100, 1); n('dr', t, 36, 118); n('tbn', t, 41, 110, .3)
TPB = 480; M = mido.MidiFile(ticks_per_beat=TPB); tr = mido.MidiTrack(); M.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo', tempo=int(B * 1e6))); ms = []
for c, pg, vol, pan in CH.values(): ms += [(0, mido.Message('program_change', channel=c, program=40 if c == 9 else pg)), (0, mido.Message('control_change', channel=c, control=7, value=vol)), (0, mido.Message('control_change', channel=c, control=10, value=pan))]
# played twice; the second pass is kept, so the last notes ring into the first bar
for r in (0, 1):
    for t, c, p, v, d in ev: ms += [(t + r * DUR, mido.Message('note_on', channel=c, note=p, velocity=v)), (t + r * DUR + d, mido.Message('note_off', channel=c, note=p, velocity=0))]
ms.sort(key=lambda a: (a[0], a[1].type == 'note_on')); last = 0
for t, q in ms: k = round(t / B * TPB); tr.append(q.copy(time=max(0, k - last))); last = max(last, k)
M.save(f'/tmp/{name}.mid'); subprocess.run(f'fluidsynth -ni -g 0.5 -r 48000 -F /tmp/{name}.wav /usr/share/sounds/sf2/FluidR3_GM.sf2 /tmp/{name}.mid >/dev/null 2>&1', shell=True, check=True)
subprocess.run(f'ffmpeg -loglevel error -y -ss {DUR} -t {DUR} -i /tmp/{name}.wav -af "acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=2,bass=g=2.5:f=95,treble=g=1.5:f=6500,loudnorm=I=-15:TP=-1.5:LRA=9" -ar 48000 -c:a aac -b:a 192k assets/music/{name}-score.m4a', shell=True, check=True)
print(json.dumps(dict(dur=round(DUR, 4), bars=BARS, beat=round(B, 4), bpm=round(60 / B, 1), parts=[[round(t, 2), m] for t, m in P[:-1]], hits=[round(beat(t), 2) for t in J.get('hits', [])])))
