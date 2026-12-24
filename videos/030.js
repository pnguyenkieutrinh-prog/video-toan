// Series Lập hệ phương trình – Tập 3 (POV Chấm thi): hệ có ẩn ở mẫu, bẫy thiếu ĐKXĐ và không đối chiếu
// Hệ: 2/(x − 1) + 3/(y + 2) = 5 ; 4/(x − 1) − 1/(y + 2) = 3. ĐKXĐ: x ≠ 1, y ≠ −2.
// Đặt u = 1/(x − 1), v = 1/(y + 2): 2u + 3v = 5 ; 4u − v = 3 -> (nhân PT dưới với 3 rồi cộng) 14u = 14 -> u = 1, v = 1
// -> x − 1 = 1, y + 2 = 1 -> x = 2, y = −1 (thỏa mãn ĐKXĐ). Thử: 2/1 + 3/1 = 5, 4/1 − 1/1 = 3.
// Thử sức: vế phải 2 và 4 -> 2u + 3v = 2 ; 4u − v = 4 -> u = 1, v = 0 -> 1/(y + 2) = 0 vô lí -> hệ vô nghiệm.
// Sửa so với kịch bản Gemini: hệ gốc (vế phải 5 và 1) cho u = 4/7, v = 9/7 (Gemini ghi sai v = 13/7, y = −19/13, màn hình lại ghi u = 1/2, v = 1)
// -> dùng bộ số đẹp vế phải 5 và 3 (Gemini tự đề xuất, đã kiểm lại); câu thử sức "u = 1, v = 1/2" quá dễ -> đổi thành câu bẫy v = 0.
window.VIDEO = {
  tag: 'Series Lập hệ phương trình_Tập 3',
  title: 'POV chấm thi: ẩn ở mẫu',
  meta: { theme: 'cham', target: [40, 65] },
  exam: {
    de: 'Giải hệ phương trình:',
    sys: ['\\frac{2}{x − 1} + \\frac{3}{y + 2} = 5', '\\frac{4}{x − 1} − \\frac{1}{y + 2} = 3'],
    rows: [
      { s: 'ĐKXĐ: x ≠ 1 ; y ≠ −2', c: 'green' },
      { s: 'Đặt u = \\frac{1}{x − 1} ; v = \\frac{1}{y + 2}' },
      { s: '2u + 3v = 5', ind: 26 },
      { s: '4u − v = 3', ind: 26 },
      { s: '14u = 14 , u = 1' },
      { s: 'v = 4u − 3 = 1' },
      { s: 'x − 1 = 1 ; y + 2 = 1' },
      { s: 'x = 2 ; y = −1' },
      { s: 'Đối chiếu ĐKXĐ: thỏa mãn.', c: 'green' },
      { s: 'Vậy hệ có nghiệm (x ; y) = (2 ; −1).', c: 'green' },
      { s: '\\frac{2}{1} + \\frac{3}{1} = 5 ;  \\frac{4}{1} − \\frac{1}{1} = 3', c: 'green' }
    ]
  },
  scenes: [
    { type: 'exam', caption: 'POV: Em chấm thi\nĐáp số đúng mà vẫn bị trừ?', pad: .6,
      ops: [[-1, 'write', 1], [-1, 'write', 2], [-1, 'write', 3], [-1, 'brace', 2, 3], [-1, 'write', 4], [-1, 'write', 5], [-1, 'write', 6], [-1, 'write', 7],
        [.2, 'hl', 7, 'x = 2 ; y = −1'], [.6, 'blank', 0, 'ĐKXĐ ?']],
      tts: 'Bạn là giám khảo! Đáp số đúng, mà vẫn bị trừ điểm, vì sao?' },
    { type: 'exam', step: 'SOI LỖI', keep: true, pad: .6, say: '',
      ops: [[.08, 'ring', 1, '\\frac{1}{x − 1}'], [.18, 'ring', 1, '\\frac{1}{y + 2}'],
        [.42, 'card', -1.6, ['Ẩn ở mẫu: mẫu ≠ 0', 'x − 1 ≠ 0 ; y + 2 ≠ 0'], { gap: .2 }]],
      tts: 'Gặp ẩn ở mẫu, việc đầu tiên là điều kiện xác định, mẫu phải khác không. Bài này bỏ trống, mất điểm oan!' },
    { type: 'exam', step: 'VIẾT ĐKXĐ', keep: true, pad: .6, say: '',
      ops: [[.06, 'write', 0], [.9, 'tick', 0]],
      tts: 'Viết ngay vào dòng đầu, x khác một, y khác âm hai.' },
    { type: 'exam', step: 'SOÁT GIẢI HỆ', keep: true, pad: .6, say: '',
      ops: [[.17, 'tick', 1], [.3, 'hl', 3, '4u − v = 3'], [.72, 'tick', 4], [.92, 'tick', 5]],
      tts: 'Soát tiếp, đặt u, v đúng. Nhân phương trình dưới với ba, cộng lại được mười bốn u bằng mười bốn, nên u bằng một, v bằng một.' },
    { type: 'exam', step: 'ĐỐI CHIẾU', keep: true, pad: 1, say: '',
      ops: [[.05, 'hl', 7, 'x = 2 ; y = −1'], [.45, 'write', 8], [.74, 'write', 9], [.96, 'tick', 9]],
      tts: 'Trả về x bằng hai, y bằng âm một, đối chiếu điều kiện thấy thỏa mãn, mới được kết luận nghiệm.' },
    { type: 'exam', step: 'THỬ LẠI', keep: true, pad: 1.2, cheer: .96, say: 'Chuẩn điểm!', sayAt: .97,
      ops: [[.1, 'write', 10], [.92, 'tick', 10]],
      tts: 'Thử lại vào hệ đầu, hai phần một cộng ba phần một bằng năm, bốn trừ một bằng ba. Khớp!' },
    { type: 'outro', answerLabel: 'Thử sức', answer: 'Đổi vế phải thành 2 và 4\nHệ còn nghiệm không?', grade: false, cta: 'Comment đáp án nhé!', follow: 'Lưu lại để ôn thi vào 10',
      tts: 'Thử sức, đổi vế phải thành hai và bốn, hệ còn nghiệm không? Comment nhé!' }
  ]
};
