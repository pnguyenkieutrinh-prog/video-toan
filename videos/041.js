// Series Thống kê – Xác suất – Tập 8 (kiểu Đố nhanh): ghép số từ hai túi thẻ
// SGK Toán 9 KNTT tập 2, bài 26 Luyện tập 2 tr.62: hai túi I, II mỗi túi 3 thẻ 2; 3; 7; rút từ mỗi túi 1 thẻ, thẻ túi I là chữ số hàng chục.
// Ω = {22, 23, 27, 32, 33, 37, 72, 73, 77}, n(Ω) = 9. A "chia hết cho 4": 32, 72 -> 2/9 (bẫy 3/9 = 1/3: đếm cả 22 vì chữ số tận cùng chẵn; 1/9: sót 72).
// Thử sức B "số nguyên tố": 23, 37, 73 -> 3/9 = 1/3 (27 = 3 · 9, 77 = 7 · 11 không nguyên tố).
const TOP = { icon: 'cards', nums: [2, 3, 7], lines: ['Hai túi, mỗi túi thẻ 2; 3; 7', 'Thẻ túi I là chữ số hàng chục'] };
const Q = 'Xác suất số tạo thành chia hết cho 4?', O = ['\\frac{1}{3}', '\\frac{2}{9}', '\\frac{1}{9}'];
const G = { rl: 'I', cl: 'II', r: [2, 3, 7], c: [2, 3, 7], cell: 'num' };
window.VIDEO = {
  tag: 'Series Thống kê – Xác suất_Tập 8',
  title: 'Đố nhanh: ghép số từ thẻ',
  meta: { theme: 'show', ground: 860, target: [38, 65] },
  scenes: [
    { type: 'quiz', pre: true, top: TOP, q: Q, opts: O, ans: 1, count: [.76, 1.04], pad: .7, say: '',
      tts: 'Đố nhanh! Ghép thành số có hai chữ số. Xác suất để số đó chia hết cho bốn là bao nhiêu? Ba, hai, một!' },
    { type: 'quiz', keep: true, pre: true, top: TOP, q: Q, opts: O, ans: 1, reveal: .02, pad: .5, say: 'Ai chọn đúng?',
      tts: 'Đáp án B, hai phần chín! Chọn A là dính bẫy rồi.' },
    { type: 'quiz', keep: true, pre: true, top: TOP, q: Q, opts: O, ans: 1, reveal: -1, pad: .8, say: '',
      notes: [[.04, 0, 'đếm cả 22'], [.38, 2, 'sót số 72']],
      rule: { t: .6, lines: ['Tận cùng chẵn: chia hết cho 2', 'chưa chắc chia hết cho 4', '22 = 4 · 5 + 2'] },
      tts: 'Hai mươi hai tận cùng chẵn nhưng không chia hết cho bốn, chia bốn dư hai. Chia hết cho hai chưa chắc chia hết cho bốn.' },
    { type: 'grid', step: 'KHÔNG GIAN MẪU', ...G, fill: [.04, .5], badge: [.62, 'n(Ω) = 9'], pad: .8, say: '',
      tts: 'Lập bảng, chữ số hàng chục lấy ở túi một. Không gian mẫu có chín số, đồng khả năng.' },
    { type: 'grid', step: 'CHIA HẾT CHO 4', keep: true, ...G, badge: [-1, 'n(Ω) = 9'], pad: 1.2, say: 'Chuẩn!', sayAt: .97,
      hl: [[.06, [[1, 0], [2, 0]], 'orange']],
      lines: [[.5, 'P(A) = \\frac{2}{9}']], tick: [.9, 0],
      tts: 'Chỉ có ba mươi hai và bảy mươi hai chia hết cho bốn. Xác suất bằng hai phần chín.' },
    { type: 'quiz', step: 'THỬ SỨC', top: TOP, q: 'Xác suất số tạo thành là số nguyên tố?', opts: ['\\frac{4}{9}', '\\frac{1}{3}', '\\frac{2}{9}'], cta: { t: .86, s: 'Comment đáp án nhé!' }, pad: 1.4, say: '',
      tts: 'Thử sức, xác suất để số tạo thành là số nguyên tố là A, B hay C? Comment nhé!' }
  ]
};
