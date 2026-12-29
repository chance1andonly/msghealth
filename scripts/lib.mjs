// Shared helpers: tiny static server + headless browser pointed at the film.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.css': 'text/css', '.m4a': 'audio/mp4', '.wav': 'audio/wav' };

export function serve() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
      if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'content-type': TYPES[path.extname(p)] ?? 'application/octet-stream' });
      fs.createReadStream(p).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => resolve(srv));
  });
}

export async function openFilm(entry = process.env.ENTRY || 'index.html') {
  const srv = await serve();
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--disable-gpu-vsync', '--force-color-profile=srgb'],
  });
  const vertical = /ad\.html$|vertical|canary|pizza|uranus|^(motion\w*|fast\w*|hatepizza|breakupsearch|holdout|eggnogrock|swamp|staring|onestar|arrivals|bellboy|cornerroll|dinerseven|streetdog|patchnotes|tomatoes|crackerjack|giftdrawer|techsupport|recall|chatlane|spacecookie|starshut|fiftythree|chickenfries|fridaycup|housekey|voicemails|newyearband|newyearbandb|quittersday|carwashtext|naturedoc|michelintire|skodahonest|gpsrecalc|backinten|twochair|backwalk|courtroom|avistwo|shopnight|kitnote|crackerlogo|lukaninja|thestreak|passportbill|stampcard|jetsorry|nuggsrt|doorcam|crookedline|midnightreply|lostclaim|pizzawatch|slowcook|cactusvm|padboss|pizzaden|muffin|soupstache|loudbag|drycleaner|custardm|custard|erased|worsthotel|icesorry|qr|jet|shed|lost|all|text|btc|emu|orbiter|dance|bucket|rats|crassus|yap|pigwar|norton|railway|petrock|ducks|pigeon|bottle|eliza|wowsig|ducks2|pigeon2|bottle2|eliza2|wowsig2|bicep|itstime|smalltext|brah|polar|slowmo|second|lookgood|shift|seenext|fivex|interview|girard|krispy|hog|chewy|bookit|newcoke|airbnb|tesco|zappos|netflix|latefee|razor|booth4|ghostcut|giraffe|peas|coupon|kongo|lexus|hotdog|espresso|domino|heater|tylenol|molasses|onoda|meux|erfurt|whale|headless|formosus|fortyone|stewrock|chair|wispa|mexpizza|sewell|wendys|szechuan|squire|toydre|toygoat|toyexplain|toyswat|toyparade|toyinbox|toydoor|toymissing|toyfuneral|toyduel|toyexplain3|toyexplain2|toymove|toydetective|stamps|tvdinner|tierlist|tierboard|halfgone|eightyears|wafflehouse|toysheep|twinkie|toybell|toysaturn|toycfa|toywedding|toychase|toyexplain4|marathon|pepsi|meatshower|bullshit|funeral|pixels|gelt|kfc|guitar|bigmac|penney|library|schlitz|hoover|pudding|gorilla|knocker|crystal|regular|plantfire|basket|waitress|aolcall|voyager|hole|centenarian|whiskers|saturnparty|friendster|beanboots|airsteak|kidney|tropicana|jericho|unfriend|monalisa|tattoo|twinkierush|harleyclub|stanleyfire|snapplelady|filetfish|klondike|packers|rudolph|hojob|hojo|sriracha|snowjam|msbill|frostytag|pennycds|stampwash|xmascards|xmascardsf|lifepass|lostsat|quietweeks|hachiko|gymquit|bbshort|bblong|flyerloan|bbbycoupon|kmartlayaway|netflixexit|bordersamazon|sprintfired|knoydartpub|searssanta|summermelt|bookbrigade|fourstardog|finetext|diggv4|giraffebread|detour|thankatm|bourbon|deletedtext|bagelguy|shrimpcook|stylist211|joshie|ohio|pizzaghost|followers|dogalone|dearbarber|stickynote|garageguy|missingposter|wishbelt|ninjawu|surgeboard|devreceipt|cardboard|medbox|extinct|harrahs|ratner|princessmail|iphonecredit|rudebeer|rudebeerlong|chairsuit|dragonphone|gaplogo|marketbasket|tacocast|flavorgrave|kfcxmas|forecast|mailmom|jetblue|marketbasket|freebeef|birdmath|tirereturn|cvsquit|neglect|finefree|soupsplit|briefing|noname|tiecoffee|crownpilot|nuggs|knockdoor|whocalls|colorhands|ninerings|shoebox|aprilbill|emptychair|umbrella|plantcutting|textlater|oneday|seat1|momchair1|momchair2|momchair3|momchair4|momchair5|oneclean|onecard|lockeddoors|tinymuseum|missedorder|lightkeep|burnedpie|saltedcake|daytwentyone|sleepover|trainroll|vwlemon|walldrug|hyundaifear|daleobit|moldywhopper|doughjar|dogbone|signorder)\.html$/.test(entry);
  const page = await browser.newPage({ viewport: vertical ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.error('page error:', e.message));
  await page.goto(`http://127.0.0.1:${srv.address().port}/${entry}?render`);
  await page.evaluate(() => window.ready);
  const duration = await page.evaluate(() => DURATION);
  // Render a frame and return it as an encoded image buffer.
  const frame = async (t, type = 'image/jpeg', q = 0.95) => {
    const b64 = await page.evaluate(async ([t, type, q]) => { await window.renderFrame(t); return document.getElementById('c').toDataURL(type, q).split(',')[1]; }, [t, type, q]);
    return Buffer.from(b64, 'base64');
  };
  const close = async () => { await browser.close(); srv.close(); };
  return { page, frame, duration, close };
}
