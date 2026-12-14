// Series Hàm số (P) & Vi-ét – Tập 2: Tương giao (d) và (P) – lập PT hoành độ giao điểm & bẫy điều kiện Δ
// (P): y = x^2, (d): y = 2x + m. Tìm m để (d) cắt (P) tại 2 điểm phân biệt. Đáp số m > -1
window.VIDEO = {
  tag: 'Series Hàm số (P) & Vi-ét_Tập 2',
  title: 'Tương giao (d) và (P)',
  meta: { target: [55, 72] },
  scenes: [
    {
      type: 'hook',
      text: 'Bẫy tương giao\n(P) và (d)',
      hl: 'Bẫy',
      sub: 'Nhầm dấu khi chuyển vế & quên Δ',
      tts: 'Gặp bài tương giao Parabol và đường thẳng, mà nhầm dấu khi chuyển vế, hoặc quên đen ta, là mất điểm ngay!'
    },
    {
      type: 'problem',
      label: 'Đề bài',
      expr: '(P): y = x^2\n(d): y = 2x + m',
      question: 'Tìm m để (d) cắt (P) tại 2 điểm phân biệt?',
      options: ["Δ' > 0", "Δ' ≥ 0"],
      correct: 0,
      tts: 'Cho P, y bằng x bình, và d, y bằng hai x cộng m. Tìm m để d cắt P tại hai điểm phân biệt. Điều kiện là gì?'
    },
    {
      type: 'rule',
      title: 'Mẹo lập PT hoành độ giao điểm',
      items: ['Cho hai vế y bằng nhau', 'x^2 = 2x + m', 'Chuyển hết sang vế trái', 'x^2 - 2x - m = 0   (1)'],
      pick: 3, pickLabel: 'Dạng chuẩn',
      other: 1, otherLabel: 'Bước 1',
      apply: 'ax^2 + bx + c = 0',
      tts: 'Mẹo nhanh, cho hai vế y bằng nhau, rồi chuyển hết sang một vế, để đưa về dạng chuẩn, a x bình cộng b x cộng c bằng không.'
    },
    {
      type: 'compare',
      left: { lines: ['x^2 = 2x + m', 'x^2 - 2x + m = 0'] },
      right: { lines: ['x^2 = 2x + m', 'x^2 - 2x - m = 0'] },
      tts: 'Nhớ đổi dấu khi chuyển hai x và m sang vế trái, ra x bình trừ hai x trừ m bằng không.'
    },
    {
      type: 'steps',
      step: "TÍNH Δ'",
      lines: ["a = 1 ,  b' = -1 ,  c = -m", "Δ' = (-1)^2 - 1·(-m)", "Δ' = 1 + m"],
      tts: 'Vì b bằng âm hai là số chẵn, nên dùng đen ta phẩy cho gọn, bằng âm một bình phương, trừ một nhân âm m, bằng một cộng m.'
    },
    {
      type: 'trap',
      tone: 'orange',
      stamp: 'BẪY DẤU!',
      lines: ['- 1·(-m) = + m', 'Không phải 1 - m'],
      tts: 'Cẩn thận, trừ đi âm m thành cộng m, không phải một trừ m nhé.'
    },
    {
      type: 'steps',
      step: 'BIỆN LUẬN',
      lines: ["Cắt 2 điểm phân biệt ⇔ Δ' > 0", '⇔ 1 + m > 0', '⇔ m > -1'],
      tts: 'Để d cắt P tại hai điểm phân biệt, phương trình một phải có hai nghiệm phân biệt, tức đen ta phẩy lớn hơn không, nên một cộng m lớn hơn không, m lớn hơn âm một.'
    },
    {
      type: 'graph',
      step: 'NHÌN TRÊN ĐỒ THỊ',
      fn: 'x*x', x: [-2.2, 3.4], y: [-0.45, 4.3], from: -2.05, to: 2.07,
      label: '(P): y = x^2', labelAt: [-1.05, 3.75],
      line: { k: 2, par: 'm', dfn: '1 + m', name: '(d)', keys: [[0, -2.4], [.22, -2.4], [.42, -1], [.62, -1], [.86, 0], [1, 0]] },
      tts: 'Nhìn trên đồ thị, m nhỏ hơn âm một thì d không cắt P, m bằng âm một thì tiếp xúc, còn m lớn hơn âm một, d cắt P tại hai điểm.'
    },
    {
      type: 'recap',
      heading: 'Nhớ nhé!',
      items: ["Cắt 2 điểm  ⇔  Δ' > 0", "Tiếp xúc  ⇔  Δ' = 0", "Không cắt  ⇔  Δ' < 0"],
      tts: 'Nhớ nhé, cắt hai điểm, đen ta lớn hơn không, tiếp xúc, đen ta bằng không, không cắt, đen ta nhỏ hơn không.'
    },
    {
      type: 'outro',
      answerLabel: 'Kết luận',
      answer: 'm > -1',
      cta: 'Comment đáp án nhé!',
      follow: 'Thử sức: tìm m để (d) tiếp xúc (P)?',
      tts: 'Chốt lại, m lớn hơn âm một. Thử sức, tìm m để d tiếp xúc với P? Comment đáp án bên dưới nhé!'
    }
  ]
};
