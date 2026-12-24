// Series Lập hệ phương trình – Tập 4 (POV Chấm thi): hệ có căn và ẩn ở mẫu, bẫy "ra u, v là xong" + quên u ≥ 0
// Hệ: 2√(x − 1) + 3/(y + 2) = 5 ; √(x − 1) − 1/(y + 2) = 0. ĐKXĐ: x ≥ 1, y ≠ −2.
// Đặt u = √(x − 1) (u ≥ 0), v = 1/(y + 2): 2u + 3v = 5 ; u − v = 0 -> u = v, 5u = 5 -> u = v = 1 (u ≥ 0: thỏa mãn)
// -> √(x − 1) = 1 -> x = 2 ; 1/(y + 2) = 1 -> y = −1 (thỏa mãn ĐKXĐ). Thử: 2·1 + 3 = 5 ; 1 − 1 = 0.
// Thử sức: đổi 5 thành −5 -> u = v = −1 < 0, trái điều kiện u ≥ 0 -> hệ vô nghiệm.
// So với kịch bản Gemini: toán đúng; bỏ câu "mất nửa số điểm" (không kiểm chứng được);
// ví dụ chính không có nghiệm âm nên bẫy u ≥ 0 được đưa vào câu thử sức (Gemini hỏi "u = −2 thì sao", mình cho hẳn một hệ ra u = −1).
window.VIDEO = {
  tag: 'Series Lập hệ phương trình_Tập 4',
  title: 'POV chấm thi: ẩn phụ là căn',
  meta: { theme: 'cham', target: [38, 65] },
  exam: {
    de: 'Giải hệ phương trình:',
    sys: ['2\\sqrt{x − 1} + \\frac{3}{y + 2} = 5', '\\sqrt{x − 1} − \\frac{1}{y + 2} = 0'],
    rows: [
      { s: 'ĐKXĐ: x ≥ 1 ; y ≠ −2' },
      { s: 'Đặt u = \\sqrt{x − 1} ; v = \\frac{1}{y + 2}' },
      { s: 'Điều kiện: u ≥ 0', c: 'green' },
      { s: '2u + 3v = 5', ind: 26 },
      { s: 'u − v = 0', ind: 26 },
      { s: 'u = v , 5u = 5' },
      { s: 'u = 1 ; v = 1' },
      { s: 'Vậy hệ có nghiệm (u ; v) = (1 ; 1).' },
      { s: '\\sqrt{x − 1} = 1 , x = 2', c: 'green' },
      { s: '\\frac{1}{y + 2} = 1 , y = −1', c: 'green' },
      { s: 'Đối chiếu ĐKXĐ: thỏa mãn.', c: 'green' },
      { s: 'Vậy (x ; y) = (2 ; −1).', c: 'green' },
      { s: '2\\sqrt{1} + \\frac{3}{1} = 5 ;  \\sqrt{1} − \\frac{1}{1} = 0', c: 'green' }
    ]
  },
  scenes: [
    { type: 'exam', caption: 'POV: Em chấm thi\nRa u, v là xong bài?', pad: .6,
      ops: [[-1, 'write', 0], [-1, 'write', 1], [-1, 'write', 3], [-1, 'write', 4], [-1, 'brace', 3, 4], [-1, 'write', 5], [-1, 'write', 6], [-1, 'write', 7],
        [.3, 'ring', 7, '(u ; v)'], [.66, 'cross', 7]],
      tts: 'Bạn là giám khảo! Giải ra u, v rồi kết luận luôn, đúng chưa?' },
    { type: 'exam', step: 'SOI LỖI', keep: true, pad: .6, say: '',
      ops: [[.06, 'hl', 7, '(u ; v) = (1 ; 1)', { c: 'hlP' }], [.25, 'card', 4.4, ['Đề hỏi x, y', 'u, v chỉ là ẩn phụ'], { gap: .15 }],
        [.6, 'ring', 1, '\\sqrt{x − 1}'], [.75, 'blank', 2, 'u ≥ 0 ?', { w: 200 }]],
      tts: 'Đề hỏi x và y, không hỏi u, v. Lại còn quên, u là căn nên u phải không âm.' },
    { type: 'exam', step: 'VIẾT LẠI', keep: true, pad: .6, say: '',
      ops: [[.03, 'strike', 7], [.3, 'write', 2], [.85, 'tick', 6]],
      tts: 'Gạch dòng kết luận. Ghi thêm, u lớn hơn hoặc bằng không, u bằng một, thỏa mãn.' },
    { type: 'exam', step: 'TRẢ VỀ ẨN CŨ', keep: true, pad: .7, say: '',
      ops: [[.08, 'write', 8], [.54, 'write', 9]],
      tts: 'Trả về ẩn cũ, căn x trừ một bằng một, nên x bằng hai. Một phần y cộng hai bằng một, nên y bằng âm một.' },
    { type: 'exam', step: 'ĐỐI CHIẾU', keep: true, pad: 1, say: '',
      ops: [[.06, 'write', 10], [.45, 'write', 11], [.92, 'tick', 11]],
      tts: 'Đối chiếu điều kiện, thỏa mãn. Kết luận, hệ có nghiệm x bằng hai, y bằng âm một.' },
    { type: 'exam', step: 'THỬ LẠI', keep: true, pad: 1.2, cheer: .96, say: 'Chuẩn điểm!', sayAt: .97,
      ops: [[.1, 'write', 12], [.92, 'tick', 12]],
      tts: 'Thử lại, hai nhân một cộng ba bằng năm, một trừ một bằng không. Khớp!' },
    { type: 'outro', answerLabel: 'Thử sức', answer: 'Đổi số 5 thành −5\nHệ còn nghiệm không?', grade: false, cta: 'Comment đáp án nhé!', follow: 'Lưu lại để ôn thi vào 10',
      tts: 'Thử sức, đổi số năm thành âm năm, hệ còn nghiệm không? Comment nhé!' }
  ]
};
