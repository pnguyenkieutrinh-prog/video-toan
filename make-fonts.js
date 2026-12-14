// Đóng gói font trong thư mục fonts/ thành fonts/fonts.js (base64) cho template-vo.html.
// Cách dùng: bỏ file .ttf vào fonts/ rồi chạy:  node make-fonts.js
//  - Font viết tay (1 file, vd PatrickHand-Regular.ttf hoặc Pangolin-Regular.ttf) -> dùng cho chữ viết tay
//  - BeVietnamPro-SemiBold/Bold/ExtraBold/Black.ttf -> dùng cho công thức và chữ in
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'fonts');
const WEIGHT = { Thin: 100, ExtraLight: 200, Light: 300, Regular: 400, Medium: 500, SemiBold: 600, Bold: 700, ExtraBold: 800, Black: 900 };
const MIME = { ttf: 'font/ttf', otf: 'font/otf', woff: 'font/woff', woff2: 'font/woff2' };
const out = []; let hand = 0;
for (const f of fs.readdirSync(dir).filter(f => /\.(ttf|otf|woff2?)$/i.test(f)).sort()) {
  const m = f.match(/^BeVietnamPro-([A-Za-z]+?)(Italic)?\.\w+$/);
  if (m && m[2]) continue;                                   // bỏ bản nghiêng
  if (m && !(WEIGHT[m[1]] >= 600)) continue;                 // chỉ cần đậm 600-900 cho nhẹ file
  const family = m ? 'Be Vietnam Pro' : 'VoHand', weight = m ? WEIGHT[m[1]] : 400;
  if (!m && hand++) { console.warn(`! bỏ qua ${f}: chỉ dùng 1 font viết tay`); continue; }
  out.push({ family, weight: String(weight), mime: MIME[path.extname(f).slice(1).toLowerCase()], data: fs.readFileSync(path.join(dir, f)).toString('base64') });
  console.log(`+ ${f} -> ${family} ${weight}`);
}
if (!hand) console.warn('! chưa có font viết tay, template sẽ dùng font dự phòng');
fs.writeFileSync(path.join(dir, 'fonts.js'), 'window.FONT_DATA = ' + JSON.stringify(out) + ';\n');
console.log(`Đã ghi fonts/fonts.js (${out.length} font)`);
