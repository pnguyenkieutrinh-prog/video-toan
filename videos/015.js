// Series Hàm số (P) & Vi-ét – Tập 2: Tương giao (d) và (P) – lập PT hoành độ giao điểm & bẫy điều kiện Δ
// (P): y = x^2, (d): y = 2x + m. Tìm m để (d) cắt (P) tại 2 điểm phân biệt. Đáp số m > -1
window.VIDEO = {
  tag: 'Series Hàm số (P) & Vi-ét_Tập 2',
  title: 'Tương giao (d) và (P)',
  meta: { target: [50, 62] },
  scenes: [
    {
      type: 'hook',
      text: 'Bẫy tương giao\n(P) và (d)',
      hl: 'Bẫy',
      sub: 'Nhầm dấu khi chuyển vế & quên Δ',
      tts: 'Tương giao Parabol và đường thẳng, nhầm dấu hay quên đen ta là mất điểm!'
    },
    {
      type: 'problem',
      label: 'Đề bài',
      expr: '(P): y = x^2\n(d): y = 2x + m',
      question: 'Cắt tại 2 điểm phân biệt khi nào?',
      options: ["Δ' > 0", "Δ' ≥ 0"],
      correct: 0,
      tts: 'Cho P, y bằng x bình, và d, y bằng hai x cộng m. Tìm m để d cắt P tại hai điểm phân biệt?'
    },
    {
      type: 'rule',
      title: 'Mẹo lập PT hoành độ giao điểm',
      items: ['Cho hai vế y bằng nhau', 'x^2 = 2x + m', 'Chuyển hết sang vế trái', 'x^2 - 2x - m = 0   (1)'],
      pick: 3, pickLabel: 'Dạng chuẩn',
      other: 1, otherLabel: 'Bước 1',
      apply: 'ax^2 + bx + c = 0',
      tts: 'Mẹo, cho hai vế y bằng nhau, rồi chuyển hết sang vế trái, về dạng chuẩn.'
    },
    {
      type: 'compare',
      left: { lines: ['x^2 = 2x + m', 'x^2 - 2x + m = 0'] },
      right: { lines: ['x^2 = 2x + m', 'x^2 - 2x - m = 0'] },
      tts: 'Nhớ đổi dấu, ra x bình trừ hai x trừ m.'
    },
    {
      type: 'steps',
      step: "TÍNH Δ'",
      lines: ["a = 1 ,  b' = -1 ,  c = -m", "Δ' = (-1)^2 - 1·(-m)", "Δ' = 1 + m"],
      tts: 'b chẵn nên dùng đen ta phẩy, bằng một bình, trừ một nhân âm m, bằng một cộng m.'
    },
    {
      type: 'trap',
      tone: 'orange',
      stamp: 'BẪY DẤU!',
      lines: ['- 1·(-m) = + m', 'Không phải 1 - m'],
      tts: 'Trừ đi âm m là cộng m, không phải một trừ m.'
    },
    {
      type: 'steps',
      step: 'BIỆN LUẬN',
      lines: ["Cắt 2 điểm phân biệt ⇔ Δ' > 0", '⇔ 1 + m > 0', '⇔ m > -1'],
      tts: 'Cần đen ta phẩy dương, một cộng m lớn hơn không, nên m lớn hơn âm một.'
    },
    {
      type: 'graph',
      step: 'NHÌN TRÊN ĐỒ THỊ',
      fn: 'x*x', x: [-2.2, 3.4], y: [-0.45, 4.3], from: -2.05, to: 2.07,
      label: '(P): y = x^2', labelAt: [-1.05, 3.75],
      line: { k: 2, par: 'm', dfn: '1 + m', name: '(d)', keys: [[0, -2.4], [.22, -2.4], [.42, -1], [.62, -1], [.86, 0], [1, 0]] },
      tts: 'Trên đồ thị, m bé hơn âm một, không cắt, bằng âm một thì tiếp xúc, lớn hơn âm một cắt hai điểm.'
    },
    {
      type: 'recap',
      heading: 'Nhớ nhé!',
      items: ["Cắt 2 điểm  ⇔  Δ' > 0", "Tiếp xúc  ⇔  Δ' = 0", "Không cắt  ⇔  Δ' < 0"],
      tts: 'Cắt hai điểm, đen ta phẩy dương, tiếp xúc, đen ta phẩy bằng không, không cắt, đen ta phẩy âm.'
    },
    {
      type: 'outro',
      answerLabel: 'Kết luận',
      answer: 'm > -1',
      cta: 'Comment đáp án nhé!',
      follow: 'Thử sức: tìm m để (d) tiếp xúc (P)?',
      tts: 'Vậy m lớn hơn âm một. Thử sức, tìm m để d tiếp xúc P, comment nhé!'
    }
  ]
};
