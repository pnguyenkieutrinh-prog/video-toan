// Series Hàm số (P) & Vi-ét – Tập 3: Giải PT bậc hai – khi nào dùng Δ, khi nào dùng Δ' & bẫy dấu âm của c
// 2x^2 - 6x - 8 = 0: a = 2, b' = -3, c = -8, Δ' = 9 + 16 = 25, x1 = 4, x2 = -1 (đã thử lại)
// Thử sức (không hiện đáp án): x^2 + 4x - 5 = 0 -> Δ' = 9, x1 = 1, x2 = -5
window.VIDEO = {
  tag: 'Series Hàm số (P) & Vi-ét_Tập 3',
  title: "Dùng Δ hay Δ' cho nhanh?",
  meta: { target: [55, 75] },
  scenes: [
    {
      type: 'hook',
      text: 'Giải PT bậc hai\nmất điểm oan!',
      hl: 'oan!',
      sub: 'Sai dấu ở -4ac & chọn sai công thức',
      tts: 'Giải phương trình bậc hai mà tính nhầm dấu ở trừ bốn a c, hoặc chọn sai công thức, là mất điểm oan ngay từ bước đầu!'
    },
    {
      type: 'problem',
      label: 'Đề bài',
      expr: 'Giải: 2x^2 - 6x - 8 = 0',
      question: "Nên dùng Δ hay Δ' ?",
      options: ["Δ'", 'Δ'],
      correct: 0,
      tts: 'Ví dụ, giải phương trình hai x bình trừ sáu x trừ tám bằng không. Nên dùng đen ta, hay đen ta phẩy?'
    },
    {
      type: 'rule',
      title: "Mẹo chọn Δ hay Δ'",
      items: ["b chẵn  ⇒  Δ' = b'^2 - ac", 'b lẻ  ⇒  Δ = b^2 - 4ac', "với b' = \\frac{b}{2}"],
      pick: 0, pickLabel: 'Số nhẹ',
      other: 1, otherLabel: 'Khi b lẻ',
      apply: "b = -6 chẵn  ⇒  dùng Δ'",
      tts: 'Mẹo chọn nhanh, nếu b chẵn, dùng đen ta phẩy, bằng b phẩy bình trừ a c, số nhẹ hơn nhiều. Nếu b lẻ, mới dùng đen ta. Ở đây b bằng âm sáu, chẵn, nên dùng đen ta phẩy.'
    },
    {
      type: 'steps',
      step: 'TÍNH Δ\'',
      lines: ["a = 2 ,  b' = -3 ,  c = -8", "Δ' = (-3)^2 - 2·(-8)", "Δ' = 9 + 16 = 25 > 0"],
      tts: 'Ta có a bằng hai, b phẩy bằng âm ba, c bằng âm tám. Đen ta phẩy bằng âm ba bình phương, trừ hai nhân âm tám, bằng chín cộng mười sáu, bằng hai mươi lăm.'
    },
    {
      type: 'trap',
      tone: 'orange',
      stamp: 'BẪY DẤU!',
      lines: ['- 2·(-8) = + 16', 'Không phải 9 - 16 = -7', 'rồi kết luận vô nghiệm!'],
      tts: 'Chú ý bẫy dấu, trừ hai nhân âm tám là cộng mười sáu, không phải chín trừ mười sáu bằng âm bảy, rồi kết luận vô nghiệm.'
    },
    {
      type: 'steps',
      step: 'TÍNH NGHIỆM',
      lines: ["Δ' > 0  ⇒  2 nghiệm phân biệt", "\\sqrt{Δ'} = \\sqrt{25} = 5", 'x_1 = \\frac{3 + 5}{2} = 4', 'x_2 = \\frac{3 - 5}{2} = -1'],
      tts: 'Đen ta phẩy dương nên có hai nghiệm phân biệt, căn đen ta phẩy bằng năm. x một bằng ba cộng năm, trên hai, bằng bốn. x hai bằng ba trừ năm, trên hai, bằng âm một.'
    },
    {
      type: 'compare',
      left: { title: '✗ Mẫu 2a', lines: ["x = \\frac{-b' ± \\sqrt{Δ'}}{2a}"] },
      right: { title: '✓ Mẫu a', lines: ["x = \\frac{-b' ± \\sqrt{Δ'}}{a}"] },
      size: 34,
      tts: 'Lưu ý, khi dùng đen ta phẩy, mẫu số là a, không phải hai a nhé!'
    },
    {
      type: 'steps',
      step: 'THỬ LẠI NHANH',
      lines: ['x = 4:  2·16 - 24 - 8 = 0', 'x = -1:  2 + 6 - 8 = 0'],
      tts: 'Thử lại nhanh, thay x bằng bốn, ra không, thay x bằng âm một, cũng ra không. Chuẩn!'
    },
    {
      type: 'outro',
      answerLabel: 'Kết luận',
      answer: 'x_1 = 4 ;  x_2 = -1',
      cta: 'Comment đáp án nhé!',
      follow: 'Thử sức: giải x^2 + 4x - 5 = 0',
      tts: 'Chốt hai nghiệm, x một bằng bốn, x hai bằng âm một. Thử sức, giải x bình cộng bốn x trừ năm bằng không, comment đáp án bên dưới nhé!'
    }
  ]
};
