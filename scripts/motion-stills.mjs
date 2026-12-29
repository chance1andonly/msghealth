// contact sheet of a motion reel: ENTRY=motion1.html node scripts/motion-stills.mjs out.jpg [t1,t2,...]
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { openFilm } from './lib.mjs';
const film = await openFilm(process.env.ENTRY), out = process.argv[2]; await film.page.evaluate(() => { window.PREVIEW = 1; });
const ts = process.argv[3] ? process.argv[3].split(',').map(Number) : Array.from({ length: Math.floor(film.duration / 0.7) }, (_, i) => 0.05 + i * 0.7), dir = fs.mkdtempSync('/tmp/st-');
for (let i = 0; i < ts.length; i++) fs.writeFileSync(`${dir}/${String(i).padStart(3, '0')}.jpg`, await film.frame(ts[i])); await film.close();
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', `${dir}/%03d.jpg`, '-vf', `scale=270:-1,tile=8x${Math.ceil(ts.length / 8)}:padding=4`, '-frames:v', '1', out]);
