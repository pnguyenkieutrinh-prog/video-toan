const fs = require('fs'), vm = require('vm'), path = require('path');

/** Đọc file videos/NNN.js (dạng window.VIDEO = {...}) mà không cần trình duyệt */
function loadVideo(file) {
  const sb = { window: {} };
  vm.createContext(sb);
  vm.runInContext(fs.readFileSync(file, 'utf8'), sb, { filename: file });
  return sb.window.VIDEO;
}

/** Nhận danh sách file hoặc thư mục, trả về danh sách .js đã sắp xếp */
function collect(args) {
  const files = [];
  for (const a of args) {
    if (fs.statSync(a).isDirectory())
      fs.readdirSync(a).filter(f => /\.js$/.test(f)).sort().forEach(f => files.push(path.join(a, f)));
    else files.push(a);
  }
  return files;
}

module.exports = { loadVideo, collect };
