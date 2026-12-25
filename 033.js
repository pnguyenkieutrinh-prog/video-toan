// Series Lập hệ phương trình – Tập 6 (POV Chấm thi): xuôi dòng – ngược dòng, bẫy đảo dấu vận tốc nước
// Gọi x là vận tốc ca nô khi nước yên lặng, y là vận tốc dòng nước (km/h), ĐK x > y > 0. Xuôi: x + y, ngược: x − y.
// 24/(x + y) + 16/(x − y) = 4 ; 12/(x + y) + 24/(x − y) = 4. Đặt u = 1/(x + y), v = 1/(x − y):
// 24u + 16v = 4 ; 12u + 24v = 4 -> u = 1/12, v = 1/8 -> x + y = 12, x − y = 8 -> x = 10, y = 2 (TMĐK).
// Thử: 24/12 + 16/8 = 4 ; 12/12 + 24/8 = 4. Thử sức: xuôi 36 km rồi ngược về: 36/12 + 36/8 = 7,5 giờ.
// So với kịch bản Gemini: toán đúng. Đổi ký hiệu v, v_n thành x, y (chữ viết tay không có chỉ số dưới, TTS đọc "v_n" khó nghe),
// ẩn phụ dùng u, v (Gemini dùng w); câu thử sức "xuôi 3 giờ" chỉ là 3·12 nên đổi thành "xuôi 36 km rồi ngược về hết bao lâu" (7,5 giờ).
window.VIDEO = {
  tag: 'Series Lập hệ phương trình_Tập 6',
  title: 'POV chấm thi: xuôi – ngược',
  meta: { theme: 'cham', target: [42, 65] },
  exam: {
    de: 'Ca nô đi xuôi dòng 24 km và ngược dòng 16 km hết 4 giờ; đi xuôi dòng 12 km và ngược dòng 24 km cũng hết 4 giờ. Tính vận tốc ca nô khi nước yên lặng và vận tốc dòng nước.',
    rows: [
      { s: 'Gọi vận tốc ca nô là x (km/h),' },
      { s: 'vận tốc dòng nước là y (km/h).' },
      { s: 'Xuôi: x − y ; ngược: x + y' },
      { s: '\\frac{24}{x − y} + \\frac{16}{x + y} = 4' },
      { s: 'ĐK: x > y > 0', c: 'green' },
      { s: '\\frac{24}{x + y} + \\frac{16}{x − y} = 4', c: 'green' },
      { s: '\\frac{12}{x + y} + \\frac{24}{x − y} = 4', c: 'green' },
      { s: 'Đặt u = \\frac{1}{x + y} ; v = \\frac{1}{x − y}', c: 'green' },
      { s: '24u + 16v = 4', c: 'green', ind: 26 },
      { s: '12u + 24v = 4', c: 'green', ind: 26 },
      { s: 'u = \\frac{1}{12} ; v = \\frac{1}{8}', c: 'green' },
      { s: 'x + y = 12 ; x − y = 8', c: 'green' },
      { s: 'x = 10 ; y = 2 (TMĐK)', c: 'green' },
      { s: '\\frac{24}{12} + \\frac{16}{8} = 4 ;  \\frac{12}{12} + \\frac{24}{8} = 4', c: 'green' }
    ]
  },
  scenes: [
    { type: 'exam', caption: 'POV: Em chấm thi\nXuôi dòng mà lại trừ?', pad: .6,
      ops: [[-1, 'write', 0], [-1, 'write', 1], [-1, 'write', 2], [-1, 'write', 3], [0, 'zoom', 2.5, 1.2],
        [.35, 'ring', 2, 'x − y'], [.7, 'cross', 2], [.92, 'zoom', 2.5, 1]],
      tts: 'Bạn là giám khảo! Xuôi dòng mà lại trừ vận tốc nước, sai ở đâu?' },
    { type: 'exam', step: 'SOI LỖI', keep: true, pad: .6, say: '',
      ops: [[.06, 'card', 5.2, ['Xuôi dòng: x + y', 'Ngược dòng: x − y', 'ĐK: x > y > 0'], { gap: .2 }],
        [.25, 'hl', 2, 'ngược: x + y', { c: 'hlP' }], [.85, 'strike', 3]],
      tts: 'Xuôi dòng thì nước đẩy thêm, vận tốc là x cộng y. Ngược dòng mới trừ, x trừ y. Nên phải có x lớn hơn y lớn hơn không.' },
    { type: 'exam', step: 'VIẾT LẠI', keep: true, pad: .6, say: '',
      ops: [[.02, 'strike', 2], [.06, 'write', 4], [.44, 'write', 5], [.74, 'write', 6]],
      tts: 'Viết lại, điều kiện x lớn hơn y lớn hơn không. Thời gian xuôi cộng thời gian ngược, hai lần đều bằng bốn giờ.' },
    { type: 'exam', step: 'ĐẶT ẨN PHỤ', keep: true, pad: .7, say: '',
      ops: [[.03, 'write', 7], [.33, 'write', 8], [.33, 'brace', 8, 9], [.45, 'write', 9], [.72, 'write', 10]],
      tts: 'Đặt u, v là nghịch đảo hai vận tốc, được hệ bậc nhất. Giải ra u bằng một phần mười hai, v bằng một phần tám.' },
    { type: 'exam', step: 'TRẢ ẨN', keep: true, pad: 1, say: '',
      ops: [[.04, 'write', 11], [.44, 'write', 12], [.93, 'tick', 12]],
      tts: 'Vậy x cộng y bằng mười hai, x trừ y bằng tám. Ca nô mười ki lô mét giờ, dòng nước hai ki lô mét giờ, thỏa mãn.' },
    { type: 'exam', step: 'THỬ LẠI', keep: true, pad: 1.2, cheer: .96, say: 'Chuẩn điểm!', sayAt: .97,
      ops: [[.08, 'write', 13], [.9, 'tick', 13]],
      tts: 'Thử lại, hai cộng hai bằng bốn, một cộng ba bằng bốn. Khớp!' },
    { type: 'outro', answerLabel: 'Thử sức', answer: 'Xuôi 36 km rồi ngược về\nhết bao lâu?', grade: false, cta: 'Comment đáp án nhé!', follow: 'Lưu lại để ôn thi vào 10',
      tts: 'Thử sức, ca nô xuôi ba mươi sáu ki lô mét rồi ngược về, hết bao lâu? Comment nhé!' }
  ]
};
