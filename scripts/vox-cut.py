"""Cut-outs and moving photos for the collage reels, from the clips in assets/bank (list: assets/bank/list.json, pictures: assets/bank/sheet-*.jpg).
  python3 scripts/vox-cut.py foto NAME CLIP START FRAMES        -> assets/vox/f/NAME-001.jpg ... (12 a second), use as clips:{NAME:FRAMES}
  python3 scripts/vox-cut.py cut  NAME CLIP START [N] [STEP] [X0,Y0,X1,Y1] -> assets/vox/NAME.webp, or NAME0..N-1 for a moving cut-out (STEP seconds apart)
The box is in parts of the picture (0 to 1); use it to keep one person. cut works for one clear person or thing; for groups and places use foto. Look at every result before using it.
Setup: pip install --break-system-packages 'rembg[cpu]' opencv-python-headless pillow numpy"""
import sys, glob, os, subprocess, tempfile, numpy as np
from PIL import Image, ImageFilter, ImageOps
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); O = 'assets/vox/'
def grab(clip, ss, n, step):
    d = tempfile.mkdtemp(); subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-ss', str(ss), '-i', f'assets/bank/{clip}.mp4', '-vf', f'fps={1 / step:.4f}', '-frames:v', str(n), d + '/%03d.png'], check=True)
    f = sorted(glob.glob(d + '/*.png')); assert len(f) == n, f'{clip} only gives {len(f)} frames from {ss} s'; ims = [Image.open(q).convert('RGB') for q in f]
    # old film sits between black bars: cut them off
    m = np.max([np.asarray(i.convert('L')) for i in ims], 0); ok = lambda v: np.where(v > 40)[0]; c, r = ok(np.percentile(m, 97, axis=0)), ok(np.percentile(m, 97, axis=1))
    if len(c) < 200 or len(r) < 200: return ims   # a very dark shot: leave it whole
    return [i.crop((c[0] + 4, r[0] + 4, c[-1] - 3, r[-1] - 3)) for i in ims]
def paste(g, a, up, border=9, con=1.15):
    """grey picture + mask -> paper cut-out: halftone dots and a scissor-cut cream border"""
    import cv2
    h, w = g.shape; G = Image.fromarray(g); A = Image.fromarray(a); W, H = int(w * up), int(h * up)
    G = G.resize((W, H), Image.LANCZOS).filter(ImageFilter.UnsharpMask(3, 90, 2)); A = A.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(2.2)).point(lambda v: 0 if v < 100 else 255 if v > 156 else int((v - 100) * 4.55))
    p = border + 6; C = Image.new('L', (W + 2 * p, H + 2 * p), 0); C.paste(A, (p, p)); g2 = Image.new('L', C.size, 245); g2.paste(G, (p, p))
    yy, xx = np.mgrid[0:C.size[1], 0:C.size[0]]; t = np.pi / 4; u = (xx * np.cos(t) + yy * np.sin(t)) / 5.2; v = (-xx * np.sin(t) + yy * np.cos(t)) / 5.2
    d = (np.cos(u * 2 * np.pi) + np.cos(v * 2 * np.pi)) * 9; f = np.clip((np.asarray(g2).astype(float) - 128) * con + 132 + d + np.random.default_rng(3).normal(0, 5, d.shape), 8, 250)
    al = np.asarray(C); E = cv2.dilate(al, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * border + 1,) * 2)); cs, _ = cv2.findContours((E > 128).astype('uint8'), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); B = np.zeros_like(E)
    for c in cs:
        if cv2.contourArea(c) > 900: cv2.fillPoly(B, [cv2.approxPolyDP(c, 2.6, True)], 255, cv2.LINE_AA)
    k = al[..., None] / 255.; rgb = f[..., None].repeat(3, 2) * [1, .985, .955] * k + np.array([246, 241, 230]) * (1 - k)
    return Image.fromarray(np.dstack([np.clip(rgb, 0, 255), np.maximum(B, al)]).astype('uint8'))
mode, name, clip, ss = sys.argv[1:5]; rest = sys.argv[5:]
if mode == 'foto':
    for i, im in enumerate(grab(clip, ss, int(rest[0]), 1 / 12)):
        g = ImageOps.autocontrast(im.convert('L'), cutoff=.5); g.thumbnail((960, 720)); g.save(f'{O}f/{name}-{i + 1:03d}.jpg', quality=84)
    print('clips:{', name, ':', rest[0], '}')
else:
    import cv2
    from rembg import new_session, remove
    n = int(rest[0]) if rest else 1; step = float(rest[1]) if len(rest) > 1 else 1 / 12; box = [float(v) for v in rest[2].split(',')] if len(rest) > 2 else None
    s = new_session('isnet-general-use'); gs, ms = [], []
    for im in grab(clip, ss, n, step):
        if box: im = im.crop((int(box[0] * im.width), int(box[1] * im.height), int(box[2] * im.width), int(box[3] * im.height)))
        a = np.asarray(remove(im, session=s, only_mask=True, post_process_mask=True)); c, l, st, _ = cv2.connectedComponentsWithStats((a > 110).astype('uint8')); assert c > 1, 'nothing found in this picture'
        m = (l == np.argmax(st[1:, 4]) + 1).astype('uint8') * 255; ms.append(cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((13, 13)))); gs.append(np.asarray(ImageOps.autocontrast(im.convert('L'), cutoff=.5)))
    u = np.max(ms, 0); ys, xs = np.where(u > 110); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1; up = min(2.0, 1200 / max(y1 - y0, x1 - x0))
    for i, (g, m) in enumerate(zip(gs, ms)):
        r = paste(g[y0:y1, x0:x1], m[y0:y1, x0:x1], up); f = f'{O}{name}{i if n > 1 else ""}.webp'; r.save(f, quality=86); print(f, r.size)
