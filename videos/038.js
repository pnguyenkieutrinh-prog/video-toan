// Series Thống kê – Xác suất – Tập 5 (kiểu Đố nhanh): rút thẻ không trả lại
// SGK Toán 9 KNTT tập 2, bài 25 Ví dụ 2 tr.58: hộp 4 quả bóng 1; 2; 3; 4, lấy lần lượt 2 quả, không trả lại -> kết quả (a, b), a ≠ b,
// bảng 4 × 4 xoá 4 ô (1,1), (2,2), (3,3), (4,4) -> n(Ω) = 12. Bẫy: 16 (chưa xoá), 6 (bỏ thứ tự).
// Biến cố tổng = 5: (1,4), (2,3), (3,2), (4,1) -> 4/12 = 1/3. Thử sức: số lần 1 lớn hơn lần 2: 6/12 = 1/2 (bẫy 6/16 = 3/8).
const TOP = { icon: 'cards', lines: ['Hộp 4 thẻ: 1; 2; 3; 4', 'Rút lần lượt 2 thẻ,', 'thẻ rút ra không trả lại'] };
const Q = 'Không gian mẫu có mấy phần tử?', O = ['16', '12', '6'];
const G = { rl: 'Lần 1', cl: 'Lần 2', r: [1, 2, 3, 4], c: [1, 2, 3, 4] };
window.VIDEO = {
  tag: 'Series Thống kê – Xác suất_Tập 5',
  title: 'Đố nhanh: không gian mẫu',
  meta: { theme: 'show', ground: 860, target: [38, 65] },
  scenes: [
    { type: 'quiz', pre: true, top: TOP, q: Q, opts: O, ans: 1, count: [.78, 1.04], pad: .7, say: '',
      tts: 'Đố nhanh! Rút lần lượt hai thẻ, thẻ rút ra không trả lại. Không gian mẫu có bao nhiêu phần tử? Ba, hai, một!' },
    { type: 'quiz', keep: true, pre: true, top: TOP, q: Q, opts: O, ans: 1, reveal: .02, pad: .5, say: 'Ai chọn đúng?',
      tts: 'Đáp án B, mười hai! Chọn A hay C đều dính bẫy.' },
    { type: 'quiz', keep: true, pre: true, top: TOP, q: Q, opts: O, ans: 1, reveal: -1, pad: .8, say: '',
      notes: [[.04, 0, 'chưa xoá ô trùng'], [.3, 2, 'bỏ mất thứ tự']],
      rule: { t: .5, lines: ['Kết quả: cặp (a, b)', 'a: lần 1, b: lần 2', 'Không trả lại nên a ≠ b'] },
      tts: 'Kết quả là cặp số a, b theo thứ tự rút. Rút ra không trả lại nên a khác b. Một, hai và hai, một là hai kết quả khác nhau.' },
    { type: 'grid', step: 'LẬP BẢNG', ...G, fill: [.02, .36], diag: .48, badge: [.8, 'n(Ω) = 12'], pad: .9, say: '',
      tts: 'Lập bảng bốn nhân bốn được mười sáu ô. Xoá bốn ô có hai số trùng nhau, còn lại mười hai phần tử.' },
    { type: 'grid', step: 'TỔNG = 5', keep: true, ...G, diag: -.2, badge: [-1, 'n(Ω) = 12'], pad: 1.2, say: 'Chuẩn!', sayAt: .97,
      hl: [[.2, [[0, 3], [1, 2], [2, 1], [3, 0]], 'orange']],
      lines: [[.56, 'P(E) = \\frac{4}{12} = \\frac{1}{3}']], tick: [.93, 0],
      tts: 'Xét biến cố tổng hai số bằng năm. Có bốn kết quả thuận lợi. Xác suất bằng bốn phần mười hai, bằng một phần ba.' },
    { type: 'quiz', step: 'THỬ SỨC', top: TOP, q: 'P(số lần 1 lớn hơn số lần 2)?', opts: ['\\frac{1}{2}', '\\frac{3}{8}', '\\frac{1}{3}'], cta: { t: .86, s: 'Comment đáp án nhé!' }, pad: 1.4, say: '',
      tts: 'Thử sức, xác suất để số ở lần một lớn hơn số ở lần hai là A, B hay C? Comment nhé!' }
  ]
};
