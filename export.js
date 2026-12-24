const puppeteer = require('puppeteer');
const { spawn, spawnSync } = require('child_process');
const { pathToFileURL } = require('url');
const path = require('path'), fs = require('fs'), os = require('os');
const { collect, loadVideo } = require('./lib');
const { ensureFonts } = require('./tai-font');
let makeSfx = null; try { ({ makeSfx } = require('./sfx')); } catch { /* chưa có sfx.js thì xuất không tiếng động */ }

const FPS = +process.env.FPS || 30;
// Template mặc định: "Vở học sinh giỏi". Video cũ muốn giữ giao diện cũ: thêm meta.template: 'template.html'
// (hoặc chạy TEMPLATE=template.html node export.js ...)
const DEFAULT_TEMPLATE = process.env.TEMPLATE || 'template-vo.html';
const BGM = path.resolve(__dirname, 'assets/bgm.mp3');       // tùy chọn: nhạc nền, tự nhận nếu có
const NOAUDIO = process.env.NOAUDIO === '1';

function run(cmd, args) {
  const r = spawnSync(cmd, args, { stdio: ['ignore', 'inherit', 'inherit'] });
  if (r.status !== 0) throw new Error(`${cmd} lỗi, mã ${r.status}`);
}

/** Ghép audio từng cảnh (đệm im lặng cho đủ độ dài cảnh) + nhạc nền nhỏ + video */
function mux(silent, outFile, scenes, timing, total, sfxFile) {
  const inputs = ['-i', silent], fc = [];
  scenes.forEach((s, i) => {
    const f = timing[i] && timing[i].file, d = s.dur.toFixed(3);
    if (f) { inputs.push('-i', f); fc.push(`[${i + 1}:a]aresample=44100,aformat=channel_layouts=mono,apad=whole_dur=${d},atrim=0:${d}[a${i}]`); }
    else { inputs.push('-f', 'lavfi', '-t', d, '-i', 'anullsrc=r=44100:cl=mono'); fc.push(`[${i + 1}:a]atrim=0:${d}[a${i}]`); }
  });
  fc.push(scenes.map((_, i) => `[a${i}]`).join('') + `concat=n=${scenes.length}:v=0:a=1[voice]`);
  const mixIn = ['[voice]']; let n = scenes.length + 1;
  if (sfxFile) { inputs.push('-i', sfxFile); fc.push(`[${n++}:a]aformat=channel_layouts=mono[sfx]`); mixIn.push('[sfx]'); }
  if (fs.existsSync(BGM)) {
    inputs.push('-stream_loop', '-1', '-i', BGM);
    fc.push(`[${n++}:a]volume=0.10,aformat=channel_layouts=mono,atrim=0:${total.toFixed(3)},afade=t=out:st=${(total - 1).toFixed(3)}:d=1[bgm]`); mixIn.push('[bgm]');
  }
  let map = '[voice]';
  if (mixIn.length > 1) { fc.push(`${mixIn.join('')}amix=inputs=${mixIn.length}:duration=first:normalize=0,alimiter=limit=0.95:level=false[mix]`); map = '[mix]'; }
  run('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-filter_complex', fc.join(';'),
    '-map', '0:v', '-map', map, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ac', '2', '-shortest', '-movflags', '+faststart', outFile]);
}

async function renderOne(browser, file) {
  const name = path.basename(file, '.js');
  fs.mkdirSync('out', { recursive: true });
  const outFile = path.join('out', name + '.mp4'), silent = path.join('out', name + '.silent.mp4');
  const tfile = path.join('cache/timing', name + '.json');
  let timing = null;
  if (!NOAUDIO) {
    if (!fs.existsSync(tfile)) throw new Error(`Thiếu ${tfile}. Chạy "node tts.js ${file}" trước (hoặc NOAUDIO=1).`);
    timing = JSON.parse(fs.readFileSync(tfile, 'utf8'));
  }

  const V0 = loadVideo(file), TEMPLATE = path.resolve(__dirname, (V0.meta && V0.meta.template) || DEFAULT_TEMPLATE);
  console.log(`${name}: template ${path.basename(TEMPLATE)}`);
  const page = await browser.newPage();
  page.on('pageerror', e => { throw e; });
  const rel = path.relative(__dirname, path.resolve(file)).split(path.sep).join('/');
  await page.goto(pathToFileURL(TEMPLATE).href + '?export=1&v=' + encodeURIComponent(rel));
  await page.waitForFunction('window.__ready === true', { timeout: 15000 });
  if (/template-vo/.test(TEMPLATE)) {                          // báo rõ font viết tay đã nạp vào trang hay chưa
    const fz = await page.evaluate(() => ({ n: (window.FONT_DATA || []).length,
      hand: [...document.fonts].some(f => f.family.replace(/["']/g, '') === 'VoHand' && f.status === 'loaded') }));
    console.log(fz.hand ? `${name}: ✓ font viết tay đã nạp` : `${name}: ⚠️ font viết tay CHƯA nạp (fonts.js có ${fz.n} font)`);
  }
  if (timing) await page.evaluate(tm => window.__applyTiming(tm), timing);

  const { D, scenes } = await page.evaluate(() => ({ D: VIDEO.duration, scenes: VIDEO.scenes.map(s => ({ t0: s.t0, dur: s.dur })) }));
  const sfx = process.env.SFX === '0' ? [] : await page.evaluate(() => (window.__sfx ? window.__sfx() : []));
  if (/template-vo/.test(TEMPLATE)) console.log(await page.evaluate(() => !!window.OWL) ? `${name}: ✓ cú giáo viên (owl.js)` : `${name}: ⚠️ thiếu owl.js, dùng cú vẽ tay cũ`);
  const N = Math.round(D * FPS);
  // Render song song: chia video thành W đoạn, mỗi đoạn một tab Chrome + một ffmpeg riêng, rồi nối lại (không mã hóa lại).
  // render(t) chỉ phụ thuộc t nên các đoạn ghép lại giống hệt render tuần tự. WORKERS=1 để quay lại cách cũ.
  const W = Math.max(1, Math.min(+process.env.WORKERS || Math.min(4, os.cpus().length), Math.ceil(N / (FPS * 2))));
  console.log(`${name}: ${D.toFixed(1)}s, ${N} frame, ${W} luồng`);
  const pages = [page];
  for (let k = 1; k < W; k++) {
    const pg = await browser.newPage(); pg.on('pageerror', e => { throw e; });
    await pg.goto(pathToFileURL(TEMPLATE).href + '?export=1&v=' + encodeURIComponent(rel));
    await pg.waitForFunction('window.__ready === true', { timeout: 15000 });
    if (timing) await pg.evaluate(tm => window.__applyTiming(tm), timing);
    pages.push(pg);
  }
  const parts = [], progress = new Array(W).fill(0), t0 = Date.now();
  const show = () => process.stdout.write(`\r${name}: ${progress.reduce((a, b) => a + b, 0)}/${N} frame (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
  await Promise.all(pages.map(async (pg, k) => {
    const a = Math.floor(N * k / W), b = Math.floor(N * (k + 1) / W), part = path.join('out', `${name}.part${k}.mp4`); parts.push(part);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-vcodec', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'veryfast', '-threads', '1', '-pix_fmt', 'yuv420p', '-crf', '20', part],
      { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((res, rej) => { ff.on('error', rej); ff.on('close', c => (c === 0 ? res() : rej(new Error('ffmpeg lỗi, mã ' + c)))); });
    for (let i = a; i < b; i++) {
      const b64 = await pg.evaluate(t => { render(t); return document.getElementById('canvas').toDataURL('image/jpeg', 0.92).split(',')[1]; }, i / FPS);
      if (!ff.stdin.write(Buffer.from(b64, 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
      progress[k] = i - a + 1; if (k === 0 && i % FPS === 0) show();
    }
    ff.stdin.end(); await done; await pg.close();
  }));
  show();
  parts.sort((x, y) => +x.match(/part(\d+)/)[1] - +y.match(/part(\d+)/)[1]);
  const list = path.join('out', name + '.parts.txt');
  fs.writeFileSync(list, parts.map(f => `file '${path.basename(f)}'`).join('\n'));
  run('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', '-movflags', '+faststart', silent]);
  parts.forEach(f => fs.unlinkSync(f)); fs.unlinkSync(list);

  if (timing) {
    const sfxFile = sfx.length && makeSfx ? makeSfx(sfx, D, path.join('out', name + '.sfx.wav')) : null;
    console.log(`\n${name}: ${sfxFile ? `✓ ${sfx.length} tiếng động` : 'không có tiếng động'}`);
    mux(silent, outFile, scenes, timing, D, sfxFile); fs.unlinkSync(silent); if (sfxFile) fs.unlinkSync(sfxFile);
  }
  else fs.renameSync(silent, outFile);
  console.log(`\r${name}: xong -> ${outFile}        `);
}

(async () => {
  const files = collect(process.argv.slice(2));
  if (!files.length) { console.log('Cách dùng: node export.js videos/001.js  hoặc  node export.js videos'); process.exit(1); }
  await ensureFonts();                                           // tự tải font viết tay nếu chưa có
  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'], executablePath: process.env.CHROME || undefined });
  try { for (const f of files) await renderOne(browser, f); } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });