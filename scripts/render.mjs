// Renders a film to MP4 (H.264 + AAC; 24 fps, the promo at 60 fps).
//   npm run render            → dist/msghealth-demo.mp4        (16:9 film, index.html)
//   npm run render:ad         → dist/msghealth-ad-9x16.mp4     (9:16 social ad, ad.html)
//   npm run render:promo      → dist/msghealth-promo.mp4       (16:9 promo, promo.html)
//   npm run render:promo:9x16 → dist/msghealth-promo-9x16.mp4  (9:16 promo, promo-vertical.html)
//   npm run render:screen     → dist/msghealth-screen.mp4       (16:9 "6 hours of this", screen.html)
//   npm run render:screen:9x16 → dist/msghealth-screen-9x16.mp4 (9:16, screen-vertical.html)
//   npm run render:canary     → dist/msghealth-canary-9x16.mp4 (9:16 "The canary", canary.html, 30 fps)
//   npm run render:pizza      → dist/msghealth-pizza-9x16.mp4  (9:16 "Pizza index", pizza.html, 30 fps)
//   npm run render:uranus     → dist/msghealth-uranus-9x16.mp4 (9:16 "Uranus", uranus.html, 30 fps)
//   ENTRY=qr.html / jet.html / shed.html → dist/msghealth-{qr,jet,shed}-9x16.mp4 (kit ads)
// Env: FFMPEG (path to an ffmpeg with libx264), WORKERS (parallel browser pages, default 3)
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn, execFileSync } from 'node:child_process';
import { openFilm, ROOT } from './lib.mjs';

const FFMPEG = process.env.FFMPEG || 'ffmpeg';
const ENTRY = process.env.ENTRY || 'index.html';
const IS_AD = ENTRY === 'ad.html';
const IS_PROMO = /^promo/.test(ENTRY);
const IS_SCREEN = /^screen/.test(ENTRY); // recorded music track + sound effects instead of the synthesised score
const IS_CANARY = /^canary/.test(ENTRY);
const IS_PIZZA = /^pizza/.test(ENTRY);
const IS_URANUS = /^uranus/.test(ENTRY);
const IS_KIT = /^(motion\w*|fast\w*|hatepizza|breakupsearch|holdout|eggnogrock|swamp|staring|onestar|arrivals|bellboy|cornerroll|dinerseven|streetdog|patchnotes|tomatoes|crackerjack|giftdrawer|techsupport|recall|chatlane|spacecookie|starshut|fiftythree|chickenfries|fridaycup|housekey|voicemails|newyearband|newyearbandb|quittersday|carwashtext|naturedoc|michelintire|skodahonest|gpsrecalc|backinten|twochair|backwalk|courtroom|avistwo|shopnight|kitnote|crackerlogo|lukaninja|thestreak|passportbill|stampcard|jetsorry|nuggsrt|doorcam|crookedline|midnightreply|lostclaim|pizzawatch|slowcook|cactusvm|padboss|pizzaden|muffin|soupstache|loudbag|drycleaner|custardm|custard|erased|worsthotel|icesorry|qr|jet|shed|lost|all|text|btc|emu|orbiter|dance|bucket|rats|crassus|yap|pigwar|norton|railway|petrock|ducks|pigeon|bottle|eliza|wowsig|ducks2|pigeon2|bottle2|eliza2|wowsig2|bicep|itstime|smalltext|brah|polar|slowmo|second|lookgood|shift|seenext|fivex|interview|girard|krispy|hog|chewy|bookit|newcoke|airbnb|tesco|zappos|netflix|latefee|razor|booth4|ghostcut|giraffe|peas|coupon|kongo|lexus|hotdog|espresso|domino|heater|tylenol|molasses|onoda|meux|erfurt|whale|headless|formosus|fortyone|stewrock|chair|wispa|mexpizza|sewell|wendys|szechuan|squire|toydre|toygoat|toyexplain|toyswat|toyparade|toyinbox|toydoor|toymissing|toyfuneral|toyduel|toyexplain3|toyexplain2|toymove|toydetective|stamps|tvdinner|tierlist|tierboard|halfgone|eightyears|wafflehouse|toysheep|twinkie|toybell|toysaturn|toycfa|toywedding|toychase|toyexplain4|marathon|pepsi|meatshower|bullshit|funeral|pixels|gelt|kfc|guitar|bigmac|penney|library|schlitz|hoover|pudding|gorilla|knocker|crystal|regular|plantfire|basket|waitress|aolcall|voyager|hole|centenarian|whiskers|saturnparty|friendster|beanboots|airsteak|kidney|tropicana|jericho|legospill|unfriend|monalisa|tattoo|twinkierush|harleyclub|stanleyfire|snapplelady|filetfish|klondike|packers|rudolph|hojob|hojo|sriracha|snowjam|msbill|frostytag|pennycds|stampwash|xmascards|xmascardsf|lifepass|lostsat|quietweeks|hachiko|gymquit|bbshort|bblong|flyerloan|bbbycoupon|kmartlayaway|netflixexit|bordersamazon|sprintfired|knoydartpub|searssanta|summermelt|bookbrigade|fourstardog|finetext|diggv4|giraffebread|detour|thankatm|bourbon|deletedtext|bagelguy|shrimpcook|stylist211|joshie|ohio|pizzaghost|followers|dogalone|dearbarber|stickynote|garageguy|missingposter|wishbelt|ninjawu|surgeboard|devreceipt|cardboard|medbox|extinct|jacket|birthdaydraft|harrierjet|harrahs|ratner|princessmail|iphonecredit|rudebeer|rudebeerlong|chairsuit|dragonphone|jetblue|gaplogo|marketbasket|tacocast|flavorgrave|kfcxmas|forecast|mailmom|freebeef|birdmath|tirereturn|cvsquit|neglect|finefree|soupsplit|briefing|noname|tiecoffee|crownpilot|nuggs|knockdoor|whocalls|colorhands|ninerings|shoebox|aprilbill|emptychair|umbrella|plantcutting|textlater|oneday|seat1|momchair1|momchair2|momchair3|momchair4|momchair5|oneclean|onecard|lockeddoors|tinymuseum|missedorder|lightkeep|burnedpie|saltedcake|daytwentyone|sleepover|arbys|carlsberg|trainroll|vwlemon|walldrug|hyundaifear|daleobit|moldywhopper|doughjar|dogbone|signorder)\.html$/.test(ENTRY); // kit ads: src/kit.js + scripts/ads-audio.mjs
const KIT = ENTRY.replace('.html', '');
const OUT_NAME = IS_KIT ? `msghealth-${KIT}-9x16` : IS_URANUS ? 'msghealth-uranus-9x16' : IS_PIZZA ? 'msghealth-pizza-9x16' : IS_CANARY ? 'msghealth-canary-9x16' : IS_SCREEN ? (/vertical/.test(ENTRY) ? 'msghealth-screen-9x16' : 'msghealth-screen') : IS_PROMO ? (/vertical/.test(ENTRY) ? 'msghealth-promo-9x16' : 'msghealth-promo') : IS_AD ? 'msghealth-ad-9x16' : 'msghealth-demo';
const AUDIO_SCRIPT = /^(motion|fast)/.test(ENTRY) ? 'scripts/motion-audio.mjs' : IS_KIT ? 'scripts/ads-audio.mjs' : IS_URANUS ? 'scripts/uranus-audio.mjs' : IS_PIZZA ? 'scripts/pizza-audio.mjs' : IS_CANARY ? 'scripts/canary-audio.mjs' : IS_SCREEN ? 'scripts/screen-audio.mjs' : IS_PROMO ? 'scripts/promo-audio.mjs' : IS_AD ? 'scripts/ad-audio.mjs' : 'scripts/audio.mjs';
const FPS = IS_KIT || IS_CANARY || IS_PIZZA || IS_URANUS ? 30 : IS_PROMO || IS_SCREEN ? 60 : 24;
const WORKERS = +(process.env.WORKERS || Math.max(1, Math.min(3, os.cpus().length - 1)));
const DIST = path.join(ROOT, 'dist');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'msgh-'));
fs.mkdirSync(DIST, { recursive: true });

const probe = await openFilm(ENTRY);
const duration = probe.duration;
await probe.close();
const total = Math.round(duration * FPS);
console.log(`rendering ${total} frames with ${WORKERS} workers…`);

const t0 = Date.now();
let done = 0;
async function worker(k, from, to) {
  const film = await openFilm(ENTRY);
  const out = path.join(TMP, `part${k}.mp4`);
  const ff = spawn(FFMPEG, ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'slow', ...(/^(motion|fast)/.test(ENTRY) ? ['-crf', '21', '-maxrate', '10M', '-bufsize', '20M'] : ['-crf', '17', '-tune', 'animation']), '-pix_fmt', 'yuv420p', '-r', String(FPS), out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = from; f < to; f++) {
    const buf = await film.frame(f / FPS, 'image/jpeg', 0.96);
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (++done % 48 === 0) {
      const el = (Date.now() - t0) / 1000;
      console.log(`${done}/${total} frames  ${el.toFixed(0)}s elapsed  ~${((el / done) * (total - done)).toFixed(0)}s left`);
    }
  }
  ff.stdin.end();
  await new Promise((r, j) => ff.on('close', (c) => (c === 0 ? r() : j(new Error(`ffmpeg exit ${c}`)))));
  await film.close();
  return out;
}
const per = Math.ceil(total / WORKERS);
const parts = await Promise.all(Array.from({ length: WORKERS }, (_, k) => worker(k, k * per, Math.min(total, (k + 1) * per))));

const list = path.join(TMP, 'list.txt');
fs.writeFileSync(list, parts.map((p) => `file '${p}'`).join('\n'));
const wav = path.join(DIST, IS_KIT ? `${KIT}-audio.wav` : IS_URANUS ? 'uranus-audio.wav' : IS_PIZZA ? 'pizza-audio.wav' : IS_CANARY ? 'canary-audio.wav' : IS_SCREEN ? 'screen-audio.wav' : IS_PROMO ? 'promo-audio.wav' : IS_AD ? 'ad-music-sfx.wav' : 'score.wav');
execFileSync('node', [path.join(ROOT, AUDIO_SCRIPT), wav], { stdio: 'inherit', env: { ...process.env, ENTRY } });
const mp4 = path.join(DIST, `${OUT_NAME}.mp4`);
execFileSync(FFMPEG, ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-i', wav,
  '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', mp4], { stdio: 'inherit' });
fs.rmSync(TMP, { recursive: true, force: true });
console.log(`done → ${mp4}  (${((Date.now() - t0) / 60000).toFixed(1)} min)`);
