// Sinh giọng đọc bằng edge-tts (miễn phí, không cần API key), cache theo hash, đo độ dài bằng ffprobe.
// Ghi cache/timing/<tên>.json = [{ audio: giây, file: đường dẫn mp3 | null }, ...] cho từng cảnh.
const { spawnSync } = require('child_process');
const crypto = require('crypto'), fs = require('fs'), path = require('path');
const { loadVideo, collect } = require('./lib');

// ====== CẤU HÌNH GIỌNG ĐỌC ======
// Giọng nam: vi-VN-NamMinhNeural  (mặc định, nghe uy tín cho video Toán)
// Giọng nữ:  vi-VN-HoaiMyNeural   (nhẹ nhàng, phù hợp video giải thích chậm)
const DEFAULT_VOICE = 'vi-VN-NamMinhNeural';
const VOICE = process.env.TTS_VOICE || DEFAULT_VOICE;
const RATE_ENV = process.env.TTS_RATE;    // ghi đè nếu cần; mặc định: short +8%, long -3%
// ================================

const AUDIO = 'cache/audio', TIMING = 'cache/timing';
fs.mkdirSync(AUDIO, { recursive: true }); fs.mkdirSync(TIMING, { recursive: true });

function duration(file) {
  const r = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { encoding: 'utf8' });
  const d = parseFloat(r.stdout);
  if (!(d > 0)) throw new Error('ffprobe không đọc được ' + file);
  return d;
}

function synth(text, out, RATE) {
  const tmp = out + '.txt'; fs.writeFileSync(tmp, text, 'utf8');
  for (let k = 1; k <= 3; k++) {
    const r = spawnSync('edge-tts', ['--voice', VOICE, '--rate=' + RATE, '--file', tmp, '--write-media', out], { encoding: 'utf8' });
    if (r.status === 0 && fs.existsSync(out) && fs.statSync(out).size > 1000) { fs.unlinkSync(tmp); return; }
    console.warn(`  edge-tts lỗi lần ${k}: ${(r.stderr || r.error || '').toString().trim().split('\n').pop()}`);
    if (fs.existsSync(out)) fs.unlinkSync(out);
  }
  throw new Error('edge-tts thất bại: ' + text.slice(0, 40));
}

console.log(`🎙️  Giọng đọc: ${VOICE}`);
for (const f of collect(process.argv.slice(2))) {
  const name = path.basename(f, '.js'), V = loadVideo(f), timing = [];
  const RATE = RATE_ENV || (V.meta && V.meta.format === 'long' ? '-3%' : '+8%');
  let fresh = 0;
  V.scenes.forEach((s, i) => {
    if (!s.tts) return timing.push({ audio: 0, file: null });
    const h = crypto.createHash('sha1').update(VOICE + RATE + s.tts).digest('hex').slice(0, 12);
    const file = path.join(AUDIO, h + '.mp3');
    if (!fs.existsSync(file)) { synth(s.tts, file, RATE); fresh++; }
    timing.push({ audio: duration(file), file });
  });
  fs.writeFileSync(path.join(TIMING, name + '.json'), JSON.stringify(timing, null, 1));
  console.log(`${name}: ${timing.length} cảnh, ${fresh} đoạn mới, audio ${timing.reduce((a, b) => a + b.audio, 0).toFixed(1)}s`);
}
