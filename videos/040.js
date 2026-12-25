// Series Thống kê – Xác suất – Tập 7 (kiểu Đố nhanh): xếp chỗ ngồi
// SGK Toán 9 KNTT tập 2, bài 26 Ví dụ 2 tr.62: Bảo, Châu, Dương xếp ngẫu nhiên ngồi một hàng ghế 3 chỗ.
// Ω = {BCD; BDC; CBD; DBC; CDB; DCB}, n(Ω) = 6 (bẫy 3: chỉ đếm số chỗ; 9: 3 · 3, cho một bạn ngồi hai chỗ).
// E "Bảo không ngồi ngoài cùng bên phải": BCD, BDC, CBD, DBC -> 4/6 = 2/3. Thử sức F "Châu và Dương không ngồi cạnh nhau": CBD, DBC -> 2/6 = 1/3.
const TOP = { lines: ['Xếp ngẫu nhiên Bảo, Châu, Dương', 'ngồi hàng ghế có 3 chỗ'] };
const Q = 'Không gian mẫu có mấy phần tử?', O = ['3', '6', '9'];
const G = { rl: 'Bảo ở', cl: 'Cách', r: ['Trái', 'Giữa', 'Phải'], c: ['1', '2'], cells: [['BCD', 'BDC'], ['CBD', 'DBC'], ['CDB', 'DCB']] };
window.VIDEO = {
  tag: 'Series Thống kê – Xác suất_Tập 7',
  title: 'Đố nhanh: xếp chỗ ngồi',
  meta: { theme: 'show', ground: 860, target: [38, 65] },
  scenes: [
    { type: 'quiz', pre: true, top: TOP, q: Q, opts: O, ans: 1, count: [.76, 1.04], pad: .7, say: '',
      tts: 'Đố nhanh! Xếp ngẫu nhiên ba bạn vào một hàng ghế ba chỗ. Không gian mẫu có bao nhiêu phần tử? Ba, hai, một!' },
    { type: 'quiz', keep: true, pre: true, top: TOP, q: Q, opts: O, ans: 1, reveal: .02, pad: .5, say: 'Ai chọn đúng?',
      tts: 'Đáp án B, sáu! Chọn A hay C đều dính bẫy.' },
    { type: 'quiz', keep: true, pre: true, top: TOP, q: Q, opts: O, ans: 1, reveal: -1, pad: .8, say: '',
      notes: [[.04, 0, 'chỉ đếm số chỗ'], [.3, 2, 'một bạn ngồi 2 chỗ']],
      rule: { t: .56, lines: ['Liệt kê theo chỗ của Bảo', 'Mỗi chỗ: 2 cách xếp', '3 · 2 = 6 cách'] },
      tts: 'Ba là số chỗ, chưa phải số cách xếp. Chín là cho một bạn ngồi hai chỗ. Liệt kê theo chỗ của Bảo, mỗi chỗ có hai cách.' },
    { type: 'grid', step: 'LIỆT KÊ', ...G, fill: [.04, .5], badge: [.62, 'n(Ω) = 6'], pad: .8, say: '',
      tts: 'Bảo ngồi bên trái, ở giữa hay bên phải, mỗi trường hợp có hai cách xếp. Tất cả là sáu cách.' },
    { type: 'grid', step: 'BẢO KHÔNG Ở PHẢI', keep: true, ...G, badge: [-1, 'n(Ω) = 6'], pad: 1.2, say: 'Chuẩn!', sayAt: .97,
      hl: [[.3, [[0, 0], [0, 1], [1, 0], [1, 1]], 'orange']],
      lines: [[.6, 'P(E) = \\frac{4}{6} = \\frac{2}{3}']], tick: [.93, 0],
      tts: 'Biến cố Bảo không ngồi ngoài cùng bên phải có bốn kết quả thuận lợi. Xác suất bằng bốn phần sáu, bằng hai phần ba.' },
    { type: 'quiz', step: 'THỬ SỨC', top: TOP, q: 'P(Châu, Dương không ngồi cạnh nhau)?', opts: ['\\frac{1}{3}', '\\frac{2}{3}', '\\frac{1}{2}'], cta: { t: .86, s: 'Comment đáp án nhé!' }, pad: 1.4, say: '',
      tts: 'Thử sức, xác suất để Châu và Dương không ngồi cạnh nhau là A, B hay C? Comment nhé!' }
  ]
};
