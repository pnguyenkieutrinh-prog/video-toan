// Series Hàm số (P) & Vi-ét – Tập 4: Nhẩm nghiệm đặc biệt a + b + c = 0 và a - b + c = 0
// Ví dụ 5x^2 - 8x + 3 = 0: 5 - 8 + 3 = 0 -> x1 = 1, x2 = 3/5 (thử lại: 9/5 - 24/5 + 15/5 = 0)
// Cách dài để so sánh: Δ' = 16 - 15 = 1, x = (4 ± 1)/5 -> 1 ; 3/5
// Luyện nhanh x^2 + 5x + 4 = 0: 1 - 5 + 4 = 0 -> dạng a - b + c = 0 (nghiệm -1 ; -4)
// Thử sức (không hiện đáp án): 3x^2 + 7x + 4 = 0 -> 3 - 7 + 4 = 0 -> x1 = -1, x2 = -4/3
// Ngân sách lời đọc: ~155 âm tiết (~57s)
window.VIDEO = {
  tag: 'Series Hàm số (P) & Vi-ét_Tập 4',
  title: 'Nhẩm nghiệm trong 3 giây',
  meta: { target: [50, 62] },
  scenes: [
    {
      type: 'hook',
      text: 'Giải PT bậc hai\ntrong 3 giây!',
      hl: '3 giây',
      sub: 'Không cần tính Δ',
      tts: 'Không cần tính đen ta, nhẩm mẹo này, ra nghiệm trong ba giây!'
    },
    {
      type: 'problem',
      label: 'Đề bài',
      expr: 'Giải: 5x^2 - 8x + 3 = 0',
      question: 'Đoán nhanh: một nghiệm là?',
      options: ['x = 1', 'x = -1'],
      correct: 0,
      tts: 'Giải phương trình năm x bình trừ tám x cộng ba bằng không. Đoán xem, nghiệm là một hay âm một?'
    },
    {
      type: 'rule',
      title: 'Mẹo nhẩm nghiệm',
      items: ['a + b + c = 0', '⇒  x_1 = 1 ;  x_2 = \\frac{c}{a}', 'a - b + c = 0', '⇒  x_1 = -1 ;  x_2 = -\\frac{c}{a}'],
      pick: 1, pickLabel: 'Tổng = 0',
      other: 3, otherLabel: 'Đan dấu',
      dim: false,
      apply: 'Điều kiện: a ≠ 0',
      tts: 'Nếu a cộng b cộng c bằng không, nghiệm là một và c trên a. Nếu a trừ b cộng c bằng không, nghiệm là âm một và trừ c trên a.'
    },
    {
      type: 'steps',
      step: 'ÁP DỤNG',
      lines: ['a = 5 ,  b = -8 ,  c = 3', 'a + b + c = 5 - 8 + 3 = 0', 'x_1 = 1 ;  x_2 = \\frac{c}{a} = \\frac{3}{5}'],
      tts: 'Ở đây a bằng năm, b bằng âm tám, c bằng ba. Tổng năm trừ tám cộng ba bằng không, nên x một bằng một, x hai bằng ba phần năm.'
    },
    {
      type: 'compare',
      left: { title: "Tính Δ' (dài)", lines: ["Δ' = 16 - 15 = 1", 'x = \\frac{4 ± 1}{5}'] },
      right: { title: '✓ Nhẩm 3 giây', lines: ['5 - 8 + 3 = 0', 'x = 1 ; \\frac{3}{5}'] },
      size: 28,
      tts: 'Cùng đáp số, nhưng nhẩm nhanh hơn tính đen ta phẩy nhiều!'
    },
    {
      type: 'trap',
      tone: 'orange',
      stamp: 'BẪY!',
      lines: ['x_2 = \\frac{c}{a} , không phải \\frac{a}{c}', 'b = -8  ⇒  -b = +8'],
      tts: 'Bẫy hay gặp, viết nhầm a trên c, hoặc quên đổi dấu b.'
    },
    {
      type: 'problem',
      label: 'Luyện nhanh',
      expr: 'x^2 + 5x + 4 = 0',
      question: 'Thuộc dạng nào?',
      options: ['a - b + c = 0', 'a + b + c = 0'],
      correct: 0,
      tts: 'Luyện nhanh, x bình cộng năm x cộng bốn bằng không, thuộc dạng nào?'
    },
    {
      type: 'outro',
      answerLabel: 'Kết luận',
      answer: 'x_1 = 1 ;  x_2 = \\frac{3}{5}',
      cta: 'Comment đáp án nhé!',
      follow: 'Thử sức: 3x^2 + 7x + 4 = 0',
      tts: 'Đáp số một và ba phần năm. Thử sức, ba x bình cộng bảy x cộng bốn bằng không, comment nhé!'
    }
  ]
};
