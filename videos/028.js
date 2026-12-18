// Series Hệ phương trình & Lập hệ – Tập 1 (POV Chấm thi): bẫy quên đổi phút ra giờ
// Đề: tăng 10 km/h thì sớm 30 phút, giảm 10 km/h thì muộn 45 phút. Gọi v (km/h), t (giờ), ĐK v > 10, t > 0,5.
// (v + 10)(t − 0,5) = vt -> −v + 20t = 10 ; (v − 10)(t + 0,75) = vt -> 3v − 40t = 30 -> v = 50, t = 3, AB = 150 km.
// Thử: 150 : 60 = 2,5 = 3 − 0,5 ; 150 : 40 = 3,75 = 3 + 0,75.
// Sửa so với kịch bản Gemini: ĐK là t > 0,5 (không phải t > 0,75); câu thử sức "sớm 1 giờ" cho v = −70 (vô nghiệm)
// nên đổi thành "muộn 90 phút" -> v = 20 km/h, t = 1,5 giờ, AB = 30 km (đã thử lại: 30 km/h hết 1 giờ, 10 km/h hết 3 giờ).
window.VIDEO = {
  tag: 'Series Lập hệ phương trình_Tập 1',
  title: 'POV chấm thi: bẫy đơn vị',
  meta: { theme: 'cham', target: [50, 70] },
  exam: {
    de: 'Một ô tô đi từ A đến B. Nếu tăng vận tốc thêm 10 km/h thì đến B sớm hơn dự định 30 phút; nếu giảm vận tốc 10 km/h thì đến muộn 45 phút. Tính vận tốc dự định và quãng đường AB.',
    rows: [
      { s: 'Gọi vận tốc dự định là v (km/h),' },
      { s: 'thời gian dự định là t (giờ).' },
      { s: '(v + 10)(t − 30) = vt' },
      { s: '(v − 10)(t + 45) = vt' },
      { s: 'ĐK: v > 10 ; t > 0,5', c: 'green' },
      { s: '(v + 10)(t − 0,5) = vt', c: 'green' },
      { s: '(v − 10)(t + 0,75) = vt', c: 'green' },
      { s: '−v + 20t = 10', c: 'green', ind: 26 },
      { s: '3v − 40t = 30', c: 'green', ind: 26 },
      { s: 'v = 50 ; t = 3', c: 'green' },
      { s: 'AB = 50 . 3 = 150 (km)', c: 'green' },
      { s: '150 : 60 = 2,5 = 3 − 0,5', c: 'green' },
      { s: '150 : 40 = 3,75 = 3 + 0,75', c: 'green' }
    ]
  },
  scenes: [
    { type: 'exam', caption: 'POV: Em chấm thi\nHai dòng này sai ở đâu?', pad: .5,
      ops: [[-1, 'write', 0], [-1, 'write', 1], [-1, 'write', 2], [-1, 'write', 3], [0, 'zoom', 2.6, 1.28],
        [.3, 'ring', 2, '30'], [.5, 'ring', 3, '45'], [.66, 'cross', 2], [.74, 'cross', 3], [.92, 'zoom', 2.6, 1]],
      tts: 'Bạn là giám khảo! Hai dòng này bị gạch thẳng tay, sai ở đâu?' },
    { type: 'exam', step: 'SOI LỖI', keep: true, pad: .6, say: '',
      ops: [[.02, 'dehl', -1, 'km/h'], [.2, 'dehl', -1, '30 phút'], [.26, 'dehl', -1, '45 phút', { c: 'hlP' }],
        [.4, 'hl', 2, '30', { c: 'hlP' }], [.44, 'hl', 3, '45', { c: 'hlP' }],
        [.46, 'card', 4.6, ['30 phút = 0,5 giờ', '45 phút = 0,75 giờ'], { gap: .3 }], [.5, 'arrow', 2, '30']],
      tts: 'Vận tốc tính theo ki lô mét giờ, nên phút phải đổi ra giờ. Ba mươi phút là không phẩy năm giờ, bốn mươi lăm phút là không phẩy bảy lăm giờ.' },
    { type: 'exam', step: 'VIẾT LẠI CHUẨN', keep: true, pad: .6, say: 'Chuẩn chưa?', sayAt: .9,
      ops: [[.03, 'strike', 2], [.1, 'strike', 3], [.22, 'write', 4], [.62, 'write', 5], [.82, 'write', 6]],
      tts: 'Gạch đi, viết lại cho chuẩn. Điều kiện, v lớn hơn mười, t lớn hơn không phẩy năm. Rồi thay đúng không phẩy năm, và không phẩy bảy lăm.' },
    { type: 'exam', step: 'RÚT GỌN', keep: true, pad: .7, say: '',
      ops: [[.26, 'write', 7], [.3, 'brace', 7, 8], [.6, 'write', 8]],
      tts: 'Nhân ra rồi rút gọn, được hệ, trừ v cộng hai mươi t bằng mười, và ba v trừ bốn mươi t bằng ba mươi.' },
    { type: 'exam', step: 'GIẢI HỆ', keep: true, pad: 1, say: '',
      ops: [[.04, 'write', 9], [.34, 'note', 9, '(TMĐK)'], [.48, 'write', 10], [.9, 'tick', 10]],
      tts: 'Giải hệ, v bằng năm mươi, t bằng ba, thỏa mãn điều kiện. Quãng đường A B, bằng một trăm năm mươi ki lô mét.' },
    { type: 'exam', step: 'THỬ LẠI', keep: true, pad: 1.2, cheer: .97, say: 'Khớp luôn!', sayAt: .98,
      ops: [[.04, 'write', 11], [.5, 'tick', 11], [.6, 'write', 12], [.92, 'tick', 12]],
      tts: 'Thử lại, đi sáu mươi ki lô mét giờ mất hai phẩy năm giờ, sớm nửa giờ. Đi bốn mươi, mất ba phẩy bảy lăm giờ, muộn bốn lăm phút. Khớp!' },
    { type: 'outro', answerLabel: 'Thử sức', answer: 'Muộn 45 phút thành 90 phút\nv = ?', grade: false, cta: 'Comment đáp án nhé!', follow: 'Lưu lại để ôn thi vào 10',
      tts: 'Thử sức, nếu muộn chín mươi phút thay vì bốn lăm phút, thì v bằng bao nhiêu? Comment đáp án nhé!' }
  ]
};
