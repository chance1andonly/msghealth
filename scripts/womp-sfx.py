"""The sad trombone at the end of a joke, played by us: four falling notes, the last one long and wobbling. FluidR3 GM (MIT licence)."""
import mido, math, subprocess
m = mido.MidiFile(ticks_per_beat=1000); t = mido.MidiTrack(); m.tracks.append(t); t.append(mido.MetaMessage('set_tempo', tempo=1000000)); M = mido.Message
ev = [(0, M('program_change', channel=0, program=57)), (0, M('program_change', channel=1, program=59)), (0, M('control_change', channel=0, control=91, value=50))]
for i, (s, d, p) in enumerate([(0, .36, 58), (.43, .36, 57), (.86, .36, 56), (1.3, 1.15, 55)]):
    for c, v in ((0, 118), (1, 96)): ev += [(s, M('note_on', channel=c, note=p, velocity=v)), (s + d, M('note_off', channel=c, note=p))]
    for k in range(int(d / .01)):
        u = k * .01; bend = -1500 * max(0, 1 - u / .07) - (900 * (u / d) ** 2 if i < 3 else 2600 * (u / d) ** 3) + (1000 * math.sin(u * 2 * math.pi * 5.2) * min(1, u / .25) if i == 3 else 0); wah = .5 + .5 * math.sin(math.pi * min(1, u / d * (1 if i < 3 else 1.1))) ** .6
        for c in (0, 1): ev += [(s + u, M('pitchwheel', channel=c, pitch=int(max(-8191, bend)))), (s + u, M('control_change', channel=c, control=11, value=int(127 * wah)))]
ev.sort(key=lambda e: e[0]); last = 0
for a, x in ev: k = round(a * 1000); t.append(x.copy(time=k - last)); last = k
m.save('/tmp/womp.mid'); subprocess.run('fluidsynth -ni -g 0.9 -r 48000 -F /tmp/womp.wav /usr/share/sounds/sf2/FluidR3_GM.sf2 /tmp/womp.mid >/dev/null 2>&1 && ffmpeg -loglevel error -y -i /tmp/womp.wav -af "highpass=f=110,equalizer=f=900:t=q:w=1:g=4,loudnorm=I=-14:TP=-1.5,afade=t=out:st=2.45:d=0.25" -t 2.7 -ac 1 -ar 48000 assets/sfx/womp.wav', shell=True, check=True)
