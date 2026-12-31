// Xuất phim ra MP4: node render.js [số luồng]   (cần playwright và ffmpeg)
const {chromium} = require('playwright'), fs = require('fs'), path = require('path');
const {execFileSync} = require('child_process'), {pathToFileURL} = require('url');
const FPS = 24, W = 1280, H = 720, WORKERS = +process.argv[2] || 4;
const dir = path.join(__dirname, 'frames'), url = pathToFileURL(path.join(__dirname, 'index.html')) + '#render';

async function worker(k) {
  const b = await chromium.launch({args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const p = await b.newPage({viewport: {width: W, height: H}});
  await p.goto(url);
  await p.waitForFunction('window.film');
  const n = Math.round(await p.evaluate('film.DUR') * FPS);
  for (let i = k; i < n; i += WORKERS) {
    await p.evaluate(t => film.seek(t), i / FPS);
    await p.screenshot({path: path.join(dir, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 93});
  }
  await b.close();
}

(async () => {
  fs.mkdirSync(dir, {recursive: true});
  await Promise.all(Array.from({length: WORKERS}, (_, k) => worker(k)));
  execFileSync('ffmpeg', ['-y', '-framerate', String(FPS), '-i', path.join(dir, '%05d.jpg'), '-c:v', 'libx264', '-crf', '19',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(__dirname, 'phim.mp4')], {stdio: 'inherit'});
})().catch(e => { console.error(e); process.exit(1); });
