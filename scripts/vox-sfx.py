"""Our own paper, projector and rocket sounds for the collage reels, made from noise (nothing recorded, no licence needed)."""
import numpy as np, wave
from scipy.signal import butter, sosfilt
R = 48000; r = np.random.default_rng(5)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=R, output='sos'), x)
def save(n, x, pk=.8):
    x = x / np.abs(x).max() * pk; w = wave.open(f'assets/sfx/{n}.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((x * 32767).astype('<i2').tobytes())
def tear(d, rate, n):
    N = int(d * R); t = np.arange(N) / N; env = np.zeros(N); k = 0
    while k < N:
        g = r.uniform(.3, 1); L = int(r.uniform(.002, .012) * R); env[k:k + L] = np.maximum(env[k:k + L], (g * np.exp(-np.arange(L) / (L * .4)))[:max(0, N - k)][:L]); k += int(r.exponential(1 / rate) * R) + 20
    shape = np.minimum(1, t / .06) * (1 - t) ** .6; z = bp(r.normal(size=N), 900, 9000) + .5 * bp(r.normal(size=N), 300, 1500); save(n, z * (env + .12) * shape)
tear(.62, 190, 'vox-tear'); tear(.3, 260, 'vox-rip')
N = int(.22 * R); t = np.arange(N) / R; save('vox-slap', bp(r.normal(size=N), 200, 4500) * np.exp(-t * 55) + .9 * np.sin(2 * np.pi * 105 * t) * np.exp(-t * 38))
N = 8 * R; t = np.arange(N) / R; x = .25 * bp(r.normal(size=N), 300, 5000)
for i in range(8 * 16):
    k = int(i / 16 * R); L = 900; x[k:k + L] += (bp(r.normal(size=L), 900, 5000) * np.exp(-np.arange(L) / 160) * r.uniform(.7, 1) * 1.6)[:N - k]
save('vox-projector', x, .5)
N = int(2.2 * R); t = np.arange(N) / R; b = bp(r.normal(size=N), 35, 260); save('vox-rumble', b * np.minimum(1, t / .5) * np.exp(-np.maximum(0, t - .8) * 2.4))
# a steel bar landing in its socket: a few ringing partials and a thump
N = int(1.1 * R); t = np.arange(N) / R; save('vox-bar', sum(a * np.sin(2 * np.pi * f * t + i) * np.exp(-t * k) for i, (f, a, k) in enumerate([(183, 1, 9), (412, .8, 7), (743, .7, 8), (1187, .5, 10), (1893, .35, 13), (2741, .25, 18)])) + 1.4 * bp(r.normal(size=N), 120, 3500) * np.exp(-t * 60))
