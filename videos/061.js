// Series Viết đủ điểm – Tập 3: gọi ẩn đủ ý khi giải bài toán bằng cách lập phương trình (Đề số 1, câu III.2; SGK tập 2 bài 21).
// 120/x − 120/(x + 10) = 3/5 -> x² + 10x − 2000 = 0 -> x = 40 (nhận), x = −50 (loại).
window.VIDEO = {
  tag: 'Viết đủ điểm_Tập 3',
  title: 'Lập phương trình: gọi ẩn',
  meta: { theme: 'dem', ground: 860, owl: 195, target: [26, 42] },
  scenes: [
    { type: 'solid', shape: 'none', center: true, fs: 50, step: 'BẪY',
      lines: [[-1, '“Gọi vận tốc là x”'], [-1, 'là THIẾU Ý!'], [.5, 'Bài lập phương trình']], lc: ['#FFFFFF', '#FFD45A', '#C7D2FE'],
      pad: .2, say: '',
      tts: 'Viết gọi vận tốc là x là thiếu ý! Giải bài toán bằng cách lập phương trình, viết sao cho đủ?' },
    { type: 'quiz', pre: true, top: { icon: 'cards', lines: ['Quãng đường AB dài 120 km', 'Nhanh hơn dự định 10 km/h', 'nên đến sớm 36 phút'] },
      q: 'Tính vận tốc dự định. Gọi ẩn?', opts: ['Gọi vận tốc là x', 'Dự định: x (km/h), x > 0'], ans: 1, optW: 285, reveal: .76, pad: .3, say: 'Chuẩn!', sayAt: .9,
      tts: 'Đường dài một trăm hai mươi cây, nhanh hơn mười cây một giờ thì sớm ba mươi sáu phút. Đáp án B, đủ tên, đơn vị, điều kiện!' },
    { type: 'solid', shape: 'none', center: true, fs: 36, step: 'VIẾT CHUẨN',
      lines: [[.02, '36 phút = \\frac{3}{5} giờ'], [.24, '\\frac{120}{x} − \\frac{120}{x + 10} = \\frac{3}{5}'], [.56, 'x² + 10x − 2000 = 0'], [.74, 'x = 40 (nhận); x = −50 (loại)']], tick: [.95, 3],
      pad: .5, say: '',
      tts: 'Đổi ba mươi sáu phút ra ba phần năm giờ. Thời gian dự định trừ thời gian thực tế. Giải ra x bằng bốn mươi, nhận. Âm năm mươi thì loại.' },
    { type: 'solid', shape: 'none', center: true, fs: 34, step: 'LƯU LẠI',
      lines: [[.02, '1. Ẩn: tên, đơn vị, điều kiện'], [.3, '2. Đổi về cùng đơn vị'], [.56, '3. Đối chiếu rồi mới trả lời']], lc: ['#FFD45A', '#FFD45A', '#FFD45A'],
      pad: 1.4, say: 'Lưu lại nha!', sayAt: .8,
      tts: 'Lưu lại ba ý này nha. Cả đề số một miễn phí, có ở trang Phây búc Sổ Tay Mẹo Toán!' }
  ]
};
