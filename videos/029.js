// Series Lập hệ phương trình – Tập 2 (POV Chấm thi): bài toán làm chung – làm riêng, bẫy lệch đơn vị "phần việc" với "giờ"
// Đề: làm chung 4 giờ xong; làm riêng, đội I xong sớm hơn đội II 6 giờ.
// Gọi t (giờ) là thời gian đội I làm riêng, t > 0; đội II: t + 6.  1/t + 1/(t + 6) = 1/4  ->  4(t + 6) + 4t = t(t + 6)
// -> t² − 2t − 24 = 0 -> t = 6 (nhận), t = −4 (loại). Đội I: 6 giờ, đội II: 12 giờ. Thử: 1/6 + 1/12 = 3/12 = 1/4.
// Thử sức (vẫn làm chung 4 giờ): chênh 15 giờ -> t² + 7t − 60 = 0 -> t = 5 (nhận), t = −12 (loại): đội I 5 giờ, đội II 20 giờ (1/5 + 1/20 = 1/4).
// Sửa so với kịch bản Gemini: dòng sai "1/x + 1/y = 4" giữ lại nhưng lời đọc nói đúng lỗi (vế trái là phần việc 1 giờ, vế phải là 4 giờ);
// dùng 1 ẩn t như cách lập phương trình (điều kiện t > 0, loại nghiệm âm) thay cho x, y với hai điều kiện không thống nhất;
// câu thử sức "làm chung 6 giờ" ra nghiệm vô tỉ (Δ' = 45) nên đổi thành "chênh 15 giờ".
window.VIDEO = {
  tag: 'Series Lập hệ phương trình_Tập 2',
  title: 'POV chấm thi: làm chung',
  meta: { theme: 'cham', target: [50, 70] },
  exam: {
    de: 'Hai đội công nhân cùng làm chung một công việc thì hoàn thành sau 4 giờ. Nếu làm riêng, đội I hoàn thành sớm hơn đội II là 6 giờ. Hỏi mỗi đội làm riêng thì sau bao lâu xong công việc?',
    rows: [
      { s: 'Gọi thời gian đội I làm riêng là t (giờ),' },
      { s: 'đội II làm riêng hết t + 6 (giờ).' },
      { s: '\\frac{1}{t} + \\frac{1}{t + 6} = 4' },
      { s: 'ĐK: t > 0', c: 'green' },
      { s: '\\frac{1}{t} + \\frac{1}{t + 6} = \\frac{1}{4}', c: 'green' },
      { s: '4(t + 6) + 4t = t(t + 6)', c: 'green' },
      { s: 't^2 − 2t − 24 = 0', c: 'green' },
      { s: 't = 6 ;  t = −4', c: 'green' },
      { s: 'Đội I: 6 giờ ; đội II: 12 giờ.', c: 'green' },
      { s: '\\frac{1}{6} + \\frac{1}{12} = \\frac{3}{12} = \\frac{1}{4}', c: 'green' }
    ]
  },
  scenes: [
    { type: 'exam', caption: 'POV: Em chấm thi\nDòng này sai ở đâu?', pad: .5,
      ops: [[-1, 'write', 0], [-1, 'write', 1], [-1, 'write', 2], [0, 'zoom', 2, 1.28],
        [.35, 'ring', 2, '= 4'], [.66, 'cross', 2], [.92, 'zoom', 2, 1]],
      tts: 'Bạn là giám khảo! Dòng này, gạch thẳng tay, sai ở đâu?' },
    { type: 'exam', step: 'SOI LỖI', keep: true, pad: .7, say: '',
      ops: [[.04, 'hl', 2, '\\frac{1}{t} + \\frac{1}{t + 6}'], [.3, 'hl', 2, '= 4', { c: 'hlP' }], [.3, 'dehl', -1, 'sau 4 giờ', { c: 'hlP' }],
        [.55, 'card', 5, ['Cả công việc = 1', 'Hết t giờ: mỗi giờ \\frac{1}{t}', 'Chung 4 giờ: mỗi giờ \\frac{1}{4}'], { gap: .14 }], [.6, 'arrow', 2, '= 4']],
      tts: 'Vế trái là phần việc trong một giờ, vế phải lại là bốn giờ, lệch đơn vị! Coi cả công việc là một, thì mỗi giờ làm chung được một phần tư.' },
    { type: 'exam', step: 'VIẾT LẠI CHUẨN', keep: true, pad: .6, say: '',
      ops: [[.03, 'strike', 2], [.16, 'write', 3], [.38, 'write', 4]],
      tts: 'Gạch đi, viết lại. Điều kiện t lớn hơn không. Mỗi giờ đội một làm một phần t, đội hai một phần t cộng sáu, cộng lại bằng một phần tư.' },
    { type: 'exam', step: 'GIẢI PHƯƠNG TRÌNH', keep: true, pad: .7, say: '',
      ops: [[.03, 'write', 5], [.2, 'write', 6], [.66, 'write', 7]],
      tts: 'Quy đồng, khử mẫu, được t bình phương trừ hai t trừ hai mươi tư bằng không. Giải ra t bằng sáu, hoặc t bằng âm bốn.' },
    { type: 'exam', step: 'LOẠI NGHIỆM', keep: true, pad: 1, say: '',
      ops: [[.03, 'ring', 7, '−4'], [.22, 'note', 7, '(loại)'], [.4, 'write', 8], [.92, 'tick', 8]],
      tts: 'Âm bốn trái điều kiện, loại! Vậy đội một làm riêng sáu giờ, đội hai mười hai giờ.' },
    { type: 'exam', step: 'THỬ LẠI', keep: true, pad: 1.2, cheer: .96, say: 'Khớp luôn!', sayAt: .97,
      ops: [[.08, 'write', 9], [.9, 'tick', 9]],
      tts: 'Thử lại, một phần sáu cộng một phần mười hai, bằng ba phần mười hai, đúng một phần tư. Khớp!' },
    { type: 'outro', answerLabel: 'Thử sức', answer: 'Vẫn chung 4 giờ, đội I sớm hơn 15 giờ\nMỗi đội làm riêng bao lâu?', grade: false, cta: 'Comment đáp án nhé!', follow: 'Lưu lại để ôn thi vào 10',
      tts: 'Thử sức, vẫn làm chung bốn giờ, nhưng đội một sớm hơn đội hai mười lăm giờ, mỗi đội làm bao lâu? Comment nhé!' }
  ]
};
