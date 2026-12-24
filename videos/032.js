// Series Lập hệ phương trình – Tập 5 (POV Chấm thi): hệ có tham số m, bẫy chia vội cho m + 2
// Hệ: mx + y = 5 ; 2x − y = 1. Cộng vế: (m + 2)x = 6, y = 2x − 1.
// m = −2: 0x = 6 vô lí -> hệ vô nghiệm. m ≠ −2: x = 6/(m + 2) duy nhất, y = (10 − m)/(m + 2). Vậy m ≠ −2.
// Thử m = 0: x = 3, y = 5 (0·3 + 5 = 5 ; 6 − 5 = 1). Thử sức: x = 1 -> 6/(m + 2) = 1 -> m = 4 (≠ −2, nhận), y = 1.
// So với kịch bản Gemini: phần chính đúng; câu thử sức gốc "(m − 1)x = 0" là một phương trình chứ không phải hệ,
// và đáp án Gemini tự mâu thuẫn ("không có m" rồi lại "m ≠ 1") -> đổi thành "tìm m để hệ có nghiệm với x = 1" (m = 4).
window.VIDEO = {
  tag: 'Series Lập hệ phương trình_Tập 5',
  title: 'POV chấm thi: tham số m',
  meta: { theme: 'cham', target: [36, 65] },
  exam: {
    de: 'Tìm m để hệ phương trình sau có nghiệm duy nhất:',
    sys: ['mx + y = 5', '2x − y = 1'],
    rows: [
      { s: 'Cộng hai phương trình:' },
      { s: '(m + 2)x = 6' },
      { s: 'x = \\frac{6}{m + 2}' },
      { s: 'y = 2x − 1 = \\frac{10 − m}{m + 2}' },
      { s: 'Kết luận: đúng với mọi m.' },
      { s: 'm = −2: 0x = 6 (vô lí)', c: 'green' },
      { s: 'm ≠ −2: x = \\frac{6}{m + 2} duy nhất', c: 'green' },
      { s: 'Vậy m ≠ −2.', c: 'green' },
      { s: 'Thử m = 0: x = 3 ; y = 5', c: 'green' },
      { s: '0 . 3 + 5 = 5 ;  2 . 3 − 5 = 1', c: 'green' }
    ]
  },
  scenes: [
    { type: 'exam', caption: 'POV: Em chấm thi\nChia vội cho m + 2?', pad: .6,
      ops: [[-1, 'write', 0], [-1, 'write', 1], [-1, 'write', 2], [-1, 'write', 3], [-1, 'write', 4],
        [.3, 'ring', 2, '\\frac{6}{m + 2}'], [.55, 'ring', 4, 'mọi m'], [.75, 'cross', 4]],
      tts: 'Bạn là giám khảo! Chia luôn cho m cộng hai, rồi kết luận với mọi m, đúng không?' },
    { type: 'exam', step: 'SOI LỖI', keep: true, pad: .6, say: '',
      ops: [[.05, 'hl', 1, '(m + 2)'], [.2, 'card', 5.3, ['Chia cho m + 2', 'cần m + 2 ≠ 0'], { gap: .15 }],
        [.55, 'note', 1, 'm = −2 ?'], [.8, 'hl', 1, '= 6', { c: 'hlP' }]],
      tts: 'Chỉ được chia khi m cộng hai khác không. Nếu m bằng âm hai, vế trái bằng không, vế phải bằng sáu, vô lí!' },
    { type: 'exam', step: 'HAI TRƯỜNG HỢP', keep: true, pad: .7, say: '',
      ops: [[.03, 'strike', 4], [.18, 'write', 5], [.55, 'write', 6]],
      tts: 'Gạch kết luận. Xét hai trường hợp, m bằng âm hai thì hệ vô nghiệm. m khác âm hai thì x bằng sáu phần m cộng hai, duy nhất.' },
    { type: 'exam', step: 'KẾT LUẬN', keep: true, pad: 1, say: '',
      ops: [[.08, 'write', 7], [.85, 'tick', 7]],
      tts: 'Kết luận, hệ có nghiệm duy nhất khi m khác âm hai.' },
    { type: 'exam', step: 'THỬ LẠI', keep: true, pad: 1.2, cheer: .96, say: 'Chuẩn điểm!', sayAt: .97,
      ops: [[.05, 'write', 8], [.5, 'write', 9], [.92, 'tick', 9]],
      tts: 'Thử m bằng không, x bằng ba, y bằng năm. Thay vào, năm bằng năm, một bằng một. Khớp!' },
    { type: 'outro', answerLabel: 'Thử sức', answer: 'Tìm m để hệ có nghiệm\nvới x = 1', grade: false, cta: 'Comment đáp án nhé!', follow: 'Lưu lại để ôn thi vào 10',
      tts: 'Thử sức, tìm m để hệ có nghiệm với x bằng một. Comment nhé!' }
  ]
};
