// Sound for motion reels: the licensed track (window.TRACK: {file, from, dropAt, pre, post}), the voice and quiet effects.
// The track is turned up before the drop, cut dead for a moment, then hits; it ducks under the voice. Final level -14 LUFS.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync, spawnSync } from 'node:child_process'; import { openFilm, ROOT } from './lib.mjs';
const out = process.argv[2], film = await openFilm(process.env.ENTRY);
const { sfx, vo, T, DUR } = await film.page.evaluate(() => ({ sfx: window.SFX, vo: window.VO, T: window.TRACK, DUR: DURATION })); await film.close();
const D = 'assets/sfx/drive/', S = { whoosh: [D + 'woosh-fav1.mp3', 0.341], riser: [D + 'riser-2.mp3', 1.513], tick: [D + 'knock-wood.mp3', 0.287, 0.7], msg: [D + 'ui-message.mp3', 0.281], click: ['assets/sfx/click-mouse-soft.wav', 0.009], type: [D + 'typing-fast.mp3', 0.086, 1.5], count: [D + 'counter-readout.mp3', 0.589, 1.3], chime: ['assets/audio/doorchime.wav', 0], hit: [D + 'impact-2.mp3', 0.148] };
// any name from assets/sfx/cinema/library.json works as a kind; so does any file of the CC0 kit in assets/sfx (without .wav)
for (const [k, v] of Object.entries(JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sfx/cinema/library.json'))))) S[k] = [`assets/sfx/cinema/${k}.mp3`, v.anchor];
const px = path.join(ROOT, 'assets/sfx/pixabay/library.json'); if (fs.existsSync(px)) for (const [k, v] of Object.entries(JSON.parse(fs.readFileSync(px)))) if (fs.existsSync(path.join(ROOT, `assets/sfx/pixabay/${k}.mp3`))) S[k] = [`assets/sfx/pixabay/${k}.mp3`, v.anchor];
// the Pixabay sounds are locked away in a public repo (scripts/sfx-unpack.sh); without them use open-licence stand-ins
const STAND = [[/click|snap/, 'click-toggle-firm'], [/pop/, 'pop-light'], [/metal|boom|stutter|pulse/, 'impact-light-soft'], [/swell|sweep|reveal|rev/, 'swipe-slow-soft'], [/./, 'swipe-fast-firm']];
for (const c of sfx) if (/^px-/.test(c.kind) && !S[c.kind]) { const k = STAND.find(([r]) => r.test(c.kind))[1]; S[c.kind] = S[k] || [`assets/sfx/${k}.wav`, 0.02]; }
// a sound whose tail runs past the end carries on at the start, so the loop has no gap
if (T.loop) for (const c of [...sfx]) if (c.t > DUR - 2.2) sfx.push({ ...c, t: c.t - DUR });
for (const c of sfx) if (!S[c.kind] && fs.existsSync(path.join(ROOT, `assets/sfx/${c.kind}.wav`))) S[c.kind] = [`assets/sfx/${c.kind}.wav`, 0.02];
for (const c of sfx) if (!S[c.kind]) throw new Error('unknown sound ' + c.kind);
const inp = ['-ss', String(Math.max(0, T.from)), '-t', String(DUR), '-i', T.file], g = [], a = T.dropAt || 0;
// loop: [from, from + DUR] with its last T.loop seconds crossfaded into what comes just before `from`, so the end runs straight into the start
const lufs = (args) => +spawnSync('ffmpeg', ['-hide_banner', ...args, '-f', 'null', '-'], { encoding: 'utf8', cwd: ROOT }).stderr.match(/I:\s+(-?[\d.]+) LUFS\s*\n\s*Threshold/)[1];
// ratio: music loudness as a share of the voice's (0.2 to 0.3), measured, not guessed
if (T.ratio) { fs.writeFileSync('/tmp/vo.txt', vo.map((v) => `file '${path.join(ROOT, v.file)}'`).join('\n')); const V = lufs(['-f', 'concat', '-safe', '0', '-i', '/tmp/vo.txt', '-af', 'volume=1.6,ebur128']), M = lufs(['-ss', String(T.from), '-t', String(DUR), '-i', T.file, '-af', 'ebur128']); T.pre = T.post = +(T.ratio * 10 ** ((V - M) / 20)).toFixed(3); console.log(`voice ${V} LUFS, track ${M} LUFS → music gain ${T.pre}`); }
if (T.loop) { const L = T.loop; g.push(`[0:a]aresample=48000,volume='if(lt(t,${a}),${T.pre},${T.post})':eval=frame,afade=t=out:st=${DUR - L}:d=${L}:curve=qsin[m1]`, `amovie=${T.file}:sp=${T.from - L},atrim=0:${L},asetpts=PTS-STARTPTS,aresample=48000,volume=${T.pre},afade=t=in:d=${L}:curve=qsin,adelay=${Math.round((DUR - L) * 1000)}:all=1[m2]`, `[m1][m2]amix=inputs=2:normalize=0:duration=longest,atrim=0:${DUR}[mus]`); }
else g.push(`[0:a]aresample=48000,volume='${T.calm ? `if(lt(t,${a - 0.02}),${T.pre},${T.post})` : `if(lt(t,${a - 0.22}),${T.pre},if(lt(t,${a - 0.02}),0.05,${T.post}))`}':eval=frame,afade=t=in:d=0.3,afade=t=out:st=${DUR - 1.1}:d=1.1[mus]`);
vo.forEach((v, i) => { inp.push('-i', v.file); const ms = Math.round(v.at * 1000); g.push(`[${i + 1}:a]aresample=48000,pan=stereo|c0=c0|c1=c0,volume=1.6,adelay=${ms}|${ms}[v${i}]`); });
sfx.forEach((c, i) => { const [f, an, len] = S[c.kind]; inp.push('-i', f); const st = c.t - an, ms = Math.max(0, Math.round(st * 1000)); g.push(`[${vo.length + 1 + i}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=${Math.max(0, -st)}:${len || 6},asetpts=PTS-STARTPTS,volume=${c.gain * 0.5},adelay=${ms}|${ms}[s${i}]`); });
g.push(`${vo.map((_, i) => `[v${i}]`).join('')}amix=inputs=${vo.length}:normalize=0,apad=whole_dur=${DUR},asplit=2[voice][key]`);
// muffle: [[from, to]...] the track sinks behind a wall (low-pass) while a line is stressed, then opens on the next beat
const win = (a, b, d = 0.14, u = 0.05) => `min(clip((t-${a.toFixed(3)})/${d},0,1),clip((${b.toFixed(3)}-t)/${u},0,1))`, mu = (T.muffle || []).map(([a, b]) => win(a, b)).join('+') || '0';
g.push(`[mus]asplit=2[dry][wet]`, `[dry]volume='1-min(1,${mu})':eval=frame[dry2]`, `[wet]lowpass=f=260,lowpass=f=260,volume='1.25*min(1,${mu})':eval=frame[wet2]`, `[dry2][wet2]amix=inputs=2:normalize=0[mm]`);
// quiet: [from, to] and it drops lower still for a beat of near silence
const [q0, q1] = T.quiet || [-9, -9]; g.push(`[mm]volume='1-${T.muffle ? 0.6 : 0.96}*${win(q0 - 0.05, q1, 0.12, 0.06)}':eval=frame[musq]`);
if (T.ratio) g.push(`[key]anullsink`, `[musq]anull[duck]`); else g.push(`[musq][key]sidechaincompress=threshold=0.04:ratio=${T.calm ? 2 : 3.2}:attack=${T.calm ? 40 : 12}:release=${T.calm ? 450 : 220}[duck]`);
g.push(`[duck][voice]${sfx.map((_, i) => `[s${i}]`).join('')}amix=inputs=${2 + sfx.length}:normalize=0:duration=longest,atrim=0:${DUR}[mix]`);
if (process.env.STEM) { g.pop(); g.push('[duck]anull[stem]', '[voice]anullsink'); g.push(...sfx.map((_, i) => `[s${i}]anullsink`)); } // STEM=1: the music alone, to check levels
if (process.env.NOMUSIC) g.splice(-1, 0, '[duck]volume=0[duck0]') && (g[g.length - 1] = g[g.length - 1].replace('[duck]', '[duck0]')); // NOMUSIC=1: voice and effects only, for adding a song inside Instagram
const tmp = out.replace('.wav', '-raw.wav'); execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...inp, '-filter_complex', g.join(';'), '-map', process.env.STEM ? '[stem]' : '[mix]', '-ar', '48000', '-c:a', 'pcm_f32le', tmp], { cwd: ROOT, stdio: 'inherit' });
const m = spawnSync('ffmpeg', ['-hide_banner', '-i', tmp, '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' }).stderr, I = +m.match(/I:\s+(-?[\d.]+) LUFS\s*\n\s*Threshold/)[1];
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', tmp, '-af', `volume=${(-14 - I).toFixed(2)}dB,alimiter=limit=0.88:level=disabled${T.loop ? `,afade=t=in:d=0.004,afade=t=out:st=${DUR - 0.004}:d=0.004` : ""}`, '-ar', '48000', '-c:a', 'pcm_s16le', out]); fs.unlinkSync(tmp); console.log(`audio → ${out} (was ${I} LUFS)`);
