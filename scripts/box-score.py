"""Our own music for the crate story, written to the picture: 18 bars in 37 s, so it loops. Instruments: FluidR3 GM (MIT licence)."""
import json, re, random, subprocess, mido
random.seed(4); BARS, B = 22, 37 / 72; DUR = BARS * 4 * B; TPB = 480
AT, V = json.loads(subprocess.run(['node', '-e', "global.window={};require('./src/fastbox-vo.js');console.log(JSON.stringify([window.VO_AT,window.VO_CLIPS]))"], capture_output=True, text=True, check=True).stdout)
W = lambda l, i: AT[l] + (V[l]['chunks'][i][1] if V else 0)
ev = []  # (time s, channel, note, velocity, length s)
CH = {'bass': (0, 32, 112, 64), 'pizz': (1, 45, 108, 50), 'vib': (2, 11, 92, 84), 'brass': (3, 61, 96, 72), 'str': (4, 48, 70, 64), 'tbn': (5, 57, 100, 40), 'clar': (6, 71, 92, 78), 'trem': (7, 44, 80, 64), 'dr': (9, 0, 104, 64)}
def n(i, t, p, v=90, d=.2): ev.append((max(0, t + random.uniform(-.004, .006)), CH[i][0], p, max(1, min(127, int(v + random.uniform(-7, 7)))), d))
sw = lambda b, e: (b + (0 if e == 0 else .64)) * B   # swung eighths
burst = round(W(5, 4) / B) * B; fog, ind, hrs, back, brk, say, end = [round(x / B) * B for x in (11.42, 14.32, 17.68, 23.52, 27.05, 29.58, 34.1)]
MIN = [(38, [62, 65, 69]), (38, [62, 65, 69]), (43, [62, 67, 70]), (45, [61, 64, 69])]; MAJ = [(41, [60, 65, 69]), (38, [62, 65, 69]), (46, [62, 65, 70]), (36, [60, 64, 67])]
RIFF = [[(0, 0, 74), (0, 1, 77), (1, 1, 81), (2, 0, 80), (2, 1, 81), (3, 1, 77)], [(0, 0, 74), (0, 1, 72), (1, 1, 74), (2, 1, 69), (3, 0, 72), (3, 1, 73)], [(0, 0, 74), (0, 1, 77), (1, 1, 82), (2, 0, 81), (2, 1, 79), (3, 1, 77)], [(0, 0, 76), (1, 0, 73), (1, 1, 76), (2, 1, 79), (3, 0, 76), (3, 1, 73)]]
HAP = [[(0, 0, 77), (0, 1, 81), (1, 1, 84), (2, 1, 81), (3, 0, 84), (3, 1, 86)], [(0, 0, 84), (1, 0, 81), (1, 1, 77), (2, 1, 81), (3, 1, 77)], [(0, 0, 82), (0, 1, 86), (1, 1, 89), (2, 0, 86), (3, 0, 82), (3, 1, 81)], [(0, 0, 79), (1, 0, 84), (1, 1, 79), (2, 1, 76), (3, 0, 79), (3, 1, 76)]]
stop = round(36.5 / B) * B   # the band stops dead for the twist
for bar in range(BARS):
    for b in range(4):
        k = bar * 4 + b; t = k * B
        if t >= stop - .01: continue
        maj = burst <= t < brk - .01 or t >= end - .01; root, ch = (MAJ if maj else MIN)[bar % 4]; quiet = fog <= t < ind; roll = hrs <= t < burst; thin = brk <= t < say
        if quiet:
            n('dr', t, 76, 70); n('dr', t + B / 2, 77, 52)
            if b == 0: n('bass', t, 38, 74, B * 3.6); [n('trem', t, p, 62, B * 4) for p in (62, 63, 69)]
            if b == 2: n('vib', sw(k, 1), 81, 60, 1.2); n('vib', sw(k + 1, 0), 80, 52, 1.2)
            continue
        if roll:
            for j in range(6): n('dr', t + j * B / 6, 38, 40 + 70 * (t + j * B / 6 - hrs) / (burst - hrs), .05)
            q = int((t - hrs) / B); [n('str', t, p + q, 78 + q * 9, B) for p in (62, 68, 74)]; n('bass', t, 38 + q, 100, B * .8); continue
        # bass walks in two, then in four when it is happy
        wk = [0, 7, 12, 10] if not maj else [0, 4, 7, 9]; n('bass', t, root + wk[b], 104 if b % 2 == 0 else 90, B * .8)
        if b == 3: n('bass', sw(k, 1), root + wk[b] - 1, 74, B * .3)
        # kit
        n('dr', t, 37 if thin else 42, 74 if b % 2 else 48)
        if thin and b % 2: n('dr', t, 39, 84)
        if not thin:
            n('dr', sw(k, 1), 42, 50)
            if b in (0, 2): n('dr', t, 36, 96)
            if b in (1, 3): n('dr', t, 38, 88 if maj else 66); n('dr', t, 39, 70)
            if b == 2: n('dr', sw(k, 1), 36, 74)
            if maj or t < 3.5: n('dr', t, 51, 58); n('dr', sw(k, 1), 51, 44)
        if b == 3 and bar % 2 and not thin: [n('dr', t + j * B / 3, 45 - j * 2, 70 + j * 8) for j in range(3)]
        # off beat chords
        if not thin: [n('pizz', sw(k, 1), p, 66) for p in ch]
        if thin and b == 0: n('pizz', t, 74, 88); n('pizz', sw(k, 1), 77, 76)
        for (bb, e, p) in (HAP if maj else RIFF)[bar % 4]:
            if bb != b or thin: continue
            T = sw(k, e); india = ind <= t < hrs
            if india: n('tbn', T, p - 24, 98, B * .45); n('clar', T, p - 12, 66, B * .4)
            else:
                n('pizz', T, p, 104)
                if maj: n('brass', T, p - 12, 82, B * .35); n('vib', T, p, 74, .5)
                elif t >= say or t < 3.5: n('vib', T, p, 76, .5)
                elif 3.5 <= t < fog: n('clar', T, p - 12, 62, B * .4)
def hit(t, g=1): [n('brass', t, p, 112 * g, .28) for p in (53, 60, 65, 69, 72, 77)]; n('dr', t, 49, 100 * g, 1); n('dr', t, 36, 118 * g); n('tbn', t, 41, 110 * g, .3)
hit(burst); hit(round(W(6, 1) / B) * B, .9); hit(round((W(7, 12)) / B) * B, .9); [n('dr', say - B + j * B / 4, 38, 60 + 12 * j) for j in range(4)]
m = mido.MidiFile(ticks_per_beat=TPB); tr = mido.MidiTrack(); m.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo', tempo=int(B * 1e6))); msgs = []
for c, pg, vol, pan in CH.values(): msgs += [(0, mido.Message('program_change', channel=c, program=40 if c == 9 else pg)), (0, mido.Message('control_change', channel=c, control=7, value=vol)), (0, mido.Message('control_change', channel=c, control=10, value=pan)), (0, mido.Message('control_change', channel=c, control=91, value=46))]
# played twice; the second pass is kept, so the last notes ring into the first bar
for rep in (0, 1):
    for t, c, p, v, d in ev: o = rep * DUR; msgs += [(t + o, mido.Message('note_on', channel=c, note=p, velocity=v)), (t + o + d, mido.Message('note_off', channel=c, note=p, velocity=0))]
msgs.sort(key=lambda a: (a[0], a[1].type != 'note_off')); last = 0
for t, x in msgs: k = round(t / B * TPB); tr.append(x.copy(time=k - last)); last = k
m.save('/tmp/box.mid')
subprocess.run('fluidsynth -ni -g 0.5 -r 48000 -F /tmp/box.wav /usr/share/sounds/sf2/FluidR3_GM.sf2 /tmp/box.mid >/dev/null 2>&1', shell=True, check=True)
subprocess.run(f"ffmpeg -loglevel error -y -ss {DUR} -t {DUR} -i /tmp/box.wav -af \"acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=2,bass=g=2.5:f=95,treble=g=1.5:f=6500,loudnorm=I=-15:TP=-1.5:LRA=9\" -ar 48000 -c:a aac -b:a 192k assets/music/box-score.m4a", shell=True, check=True)
print('score', {k: round(v, 2) for k, v in dict(beat=B, burst=burst, spoke=W(5, 4), brk=brk, say=say, end=end).items()}, len(ev), 'notes', 'words timed' if V else 'NO WORD TIMES')
