// Tự tải font chữ viết tay (Patrick Hand) + Be Vietnam Pro từ kho Google Fonts (miễn phí, giấy phép OFL)
// rồi đóng gói thành fonts/fonts.js cho template-vo.html.
// - export.js tự gọi file này trước khi xuất video (không cần chạy tay).
// - Chạy riêng: "node tai-font.js" (hoặc "npm run fonts"). Muốn tải lại: xóa thư mục fonts/.
const https = require('https'), fs = require('fs'), path = require('path');
const { spawnSync } = require('child_process');

const DIR = path.join(__dirname, 'fonts');
const FILES = [
  'patrickhand/PatrickHand-Regular.ttf',        // chữ viết tay (có tiếng Việt)
  'bevietnampro/BeVietnamPro-SemiBold.ttf',     // chữ in cho công thức
  'bevietnampro/BeVietnamPro-Bold.ttf',
  'bevietnampro/BeVietnamPro-ExtraBold.ttf',
  'bevietnampro/BeVietnamPro-Black.ttf'
];
const MIRRORS = [
  'https://raw.githubusercontent.com/google/fonts/main/ofl/',
  'https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/',
  'https://github.com/google/fonts/raw/main/ofl/'
];

function get(url, hops = 0) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'video-toan' } }, res => {
      if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location && hops < 5) {
        res.resume(); return resolve(get(new URL(res.headers.location, url).href, hops + 1));
      }
      if (res.statusCode !== 200) { res.resume(); return reject(new Error('HTTP ' + res.statusCode)); }
      const chunks = []; res.on('data', c => chunks.push(c)); res.on('end', () => resolve(Buffer.concat(chunks)));
    }).on('error', reject).setTimeout(30000, function () { this.destroy(new Error('quá thời gian')); });
  });
}
const isFont = b => b.length > 10000 && ['00010000', '74727565', '4f54544f'].includes(b.subarray(0, 4).toString('hex'));
const hasHand = () => [path.join(DIR, 'fonts.js'), path.join(__dirname, 'fonts.js')].some(f => {   // fonts/fonts.js hoặc fonts.js ở gốc
  try { return /"family":"VoHand"/.test(fs.readFileSync(f, 'utf8')); } catch { return false; }
});

/** Đảm bảo có fonts/fonts.js chứa font viết tay. Không bao giờ ném lỗi (mất mạng thì dùng font dự phòng). */
async function ensureFonts() {
  try {
    if (hasHand()) { console.log('🔤 Font viết tay: đã có (fonts/fonts.js)'); return true; }
    fs.mkdirSync(DIR, { recursive: true });
    let ok = 0;
    for (const f of FILES) {
      const out = path.join(DIR, path.basename(f));
      if (fs.existsSync(out) && isFont(fs.readFileSync(out))) { ok++; continue; }
      let done = false;
      for (const m of MIRRORS) {
        try {
          const b = await get(m + f);
          if (!isFont(b)) throw new Error('file tải về không phải font');
          fs.writeFileSync(out, b); console.log(`🔤 Đã tải ${path.basename(f)} (${(b.length / 1024).toFixed(0)} KB)`);
          done = true; ok++; break;
        } catch (e) { console.warn(`   ${path.basename(f)}: ${m.split('/')[2]} lỗi (${e.message}), thử nguồn khác…`); }
      }
      if (!done) console.warn(`!  Không tải được ${path.basename(f)}`);
    }
    if (ok) spawnSync(process.execPath, [path.join(__dirname, 'make-fonts.js')], { stdio: 'inherit' });
    if (hasHand()) return true;
    console.warn('⚠️  CHƯA CÓ FONT VIẾT TAY (không tải được, kiểm tra mạng). Video vẫn xuất với font dự phòng.');
    return false;
  } catch (e) { console.warn('⚠️  Lỗi tải font:', e.message, '- video vẫn xuất với font dự phòng.'); return false; }
}

module.exports = { ensureFonts };
if (require.main === module) ensureFonts();
