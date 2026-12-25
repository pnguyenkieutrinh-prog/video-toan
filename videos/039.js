// Series Thống kê – Xác suất – Tập 6 (kiểu Đố nhanh): gia đình có hai con
// SGK Toán 9 KNTT tập 2, bài 8.5 tr.63: chọn ngẫu nhiên gia đình có hai con, giả thiết sinh con trai và con gái đồng khả năng.
// Ω = {(T, T); (T, G); (G, T); (G, G)} (con thứ nhất, con thứ hai), n(Ω) = 4. A "có cả trai và gái": (T, G), (G, T) -> 2/4 = 1/2.
// Bẫy 1/3: coi Ω = {2 trai; 2 gái; 1 trai 1 gái} (3 kết quả không đồng khả năng). Thử sức "có con trai": 3/4 (bẫy 1/2, 2/3).
const TOP = { lines: ['Gia đình có hai con', 'Trai (T), gái (G) đồng khả năng'] };
const Q = 'Xác suất có cả trai và gái?', O = ['\\frac{1}{3}', '\\frac{1}{2}', '\\frac{1}{4}'];
const G = { rl: 'Con 1', cl: 'Con 2', r: ['T', 'G'], c: ['T', 'G'] };
window.VIDEO = {
  tag: 'Series Thống kê – Xác suất_Tập 6',
  title: 'Đố nhanh: gia đình hai con',
  meta: { theme: 'show', ground: 860, target: [38, 65] },
  scenes: [
    { type: 'quiz', pre: true, top: TOP, q: Q, opts: O, ans: 1, count: [.76, 1.04], pad: .7, say: '',
      tts: 'Đố nhanh! Một gia đình có hai con, xác suất để có cả con trai và con gái là bao nhiêu? Ba, hai, một!' },
    { type: 'quiz', keep: true, pre: true, top: TOP, q: Q, opts: O, ans: 1, reveal: .02, pad: .5, say: 'Ai chọn đúng?',
      tts: 'Đáp án B, một phần hai! Chọn A là dính bẫy rồi.' },
    { type: 'quiz', keep: true, pre: true, top: TOP, q: Q, opts: O, ans: 1, reveal: -1, pad: .8, say: '',
      notes: [[.04, 0, 'chỉ đếm 3 trường hợp'], [.4, 2, 'quên thứ tự']],
      rule: { t: .55, lines: ['Kết quả: (con 1, con 2)', 'Một trai một gái gồm', '(T, G) và (G, T)'] },
      tts: 'Hai trai, hai gái, một trai một gái, ba trường hợp này không đồng khả năng. Phải xét con thứ nhất và con thứ hai riêng.' },
    { type: 'grid', step: 'KHÔNG GIAN MẪU', ...G, fill: [.04, .45], badge: [.58, 'n(Ω) = 4'], pad: .8, say: '',
      tts: 'Lập bảng theo con thứ nhất và con thứ hai. Không gian mẫu có bốn phần tử, đồng khả năng.' },
    { type: 'grid', step: 'TRAI + GÁI', keep: true, ...G, badge: [-1, 'n(Ω) = 4'], pad: 1.2, say: 'Chuẩn!', sayAt: .97,
      hl: [[.06, [[0, 1], [1, 0]], 'orange']],
      lines: [[.5, 'P(A) = \\frac{2}{4} = \\frac{1}{2}']], tick: [.92, 0],
      tts: 'Có cả trai và gái là hai ô, T G và G T. Xác suất bằng hai phần bốn, bằng một phần hai.' },
    { type: 'quiz', step: 'THỬ SỨC', top: TOP, q: 'Xác suất gia đình có con trai?', opts: ['\\frac{3}{4}', '\\frac{1}{2}', '\\frac{2}{3}'], cta: { t: .86, s: 'Comment đáp án nhé!' }, pad: 1.4, say: '',
      tts: 'Thử sức, xác suất để gia đình đó có con trai là A, B hay C? Comment nhé!' }
  ]
};
