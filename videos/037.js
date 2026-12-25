// Series Thống kê – Xác suất – Tập 4 (kiểu Đố nhanh): gieo hai con xúc xắc
// SGK Toán 9 KNTT tập 2, bài 25–26: không gian mẫu Ω, kết quả đồng khả năng, P(E) = n(E)/n(Ω) (tr.61); bài 8.6 tr.63 "hai con xúc xắc cân đối, đồng chất I và II".
// n(Ω) = 36. Tổng = 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) -> 6/36 = 1/6. Bẫy 1/11 (11 tổng từ 2 đến 12 không đồng khả năng), 7/36.
// Thử sức: tổng = 10: (4,6), (5,5), (6,4) -> 3/36 = 1/12.
const TOP = { icon: 'dice', lines: ['Gieo hai con xúc xắc', 'cân đối, đồng chất I và II'] };
const Q = 'Xác suất tổng số chấm bằng 7?', O = ['\\frac{1}{11}', '\\frac{1}{6}', '\\frac{7}{36}'];
window.VIDEO = {
  tag: 'Series Thống kê – Xác suất_Tập 4',
  title: 'Đố nhanh: hai con xúc xắc',
  meta: { theme: 'show', ground: 860, target: [38, 65] },
  scenes: [
    { type: 'quiz', pre: true, top: TOP, q: Q, opts: O, ans: 1, count: [.76, 1.04], pad: .7, say: '',
      tts: 'Đố nhanh! Gieo hai con xúc xắc, xác suất để tổng số chấm bằng bảy là bao nhiêu? Ba, hai, một!' },
    { type: 'quiz', keep: true, pre: true, top: TOP, q: Q, opts: O, ans: 1, reveal: .02, pad: .5, say: 'Ai chọn đúng?',
      tts: 'Đáp án B, một phần sáu! Chọn A là dính bẫy kinh điển.' },
    { type: 'quiz', keep: true, pre: true, top: TOP, q: Q, opts: O, ans: 1, reveal: -1, pad: .8, say: '',
      notes: [[.04, 0, 'tổng 2 → 12'], [.62, 2, 'lấy 7 làm tử']],
      rule: { t: .4, lines: ['P(E) = \\frac{n(E)}{n(Ω)}', 'Các kết quả phải đồng khả năng'] },
      tts: 'Từ hai đến mười hai có mười một tổng, nhưng chúng không đồng khả năng. Tổng bằng hai chỉ có một cách, tổng bằng bảy có sáu cách.' },
    { type: 'grid', step: 'KHÔNG GIAN MẪU', rl: 'I', cl: 'II', r: [1, 2, 3, 4, 5, 6], c: [1, 2, 3, 4, 5, 6], fill: [.02, .5], badge: [.6, 'n(Ω) = 36'], pad: .8, say: '',
      tts: 'Lập bảng, mỗi ô là một kết quả có thể. Không gian mẫu có ba mươi sáu phần tử, đồng khả năng vì xúc xắc cân đối.' },
    { type: 'grid', step: 'TỔNG = 7', keep: true, rl: 'I', cl: 'II', r: [1, 2, 3, 4, 5, 6], c: [1, 2, 3, 4, 5, 6], badge: [-1, 'n(Ω) = 36'], pad: 1.2, say: 'Chuẩn!', sayAt: .97,
      hl: [[.04, [[0, 5], [1, 4], [2, 3], [3, 2], [4, 1], [5, 0]], 'orange']],
      lines: [[.5, 'P(E) = \\frac{6}{36} = \\frac{1}{6}']], tick: [.92, 0],
      tts: 'Các kết quả thuận lợi nằm trên một đường chéo, đúng sáu ô. Xác suất bằng sáu phần ba mươi sáu, bằng một phần sáu.' },
    { type: 'quiz', step: 'THỬ SỨC', top: TOP, q: 'Xác suất tổng số chấm bằng 10?', opts: ['\\frac{1}{11}', '\\frac{1}{12}', '\\frac{1}{6}'], cta: { t: .86, s: 'Comment đáp án nhé!' }, pad: 1.4, say: '',
      tts: 'Thử sức, xác suất để tổng số chấm bằng mười là A, B hay C? Comment nhé!' }
  ]
};
