// Series Hàm số (P) & Vi-ét – Tập 6 (TẬP CUỐI): Vi-ét không đối xứng – mẹo hạ bậc từ phương trình gốc
// x^2 - 5x + m = 0, 2 nghiệm phân biệt, x1^2 + 5x2 = 16
// Δ = 25 - 4m > 0 -> m < 25/4. x1^2 = 5x1 - m -> 5(x1 + x2) - m = 16 -> 25 - m = 16 -> m = 9 > 6,25 -> LOẠI
// Thử lại m = 9: Δ = 25 - 36 = -11 < 0, vô nghiệm. Kết luận: không có m.
// Thử sức (không hiện đáp án): = 21 -> m = 4 < 25/4 -> nhận (x^2 - 5x + 4 = 0 có nghiệm 1 ; 4, cả 2 thứ tự đều ra 21)
// b = -5 lẻ -> dùng Δ (đọc "đen ta"). Ngân sách lời đọc ~180 âm tiết (~61s)
window.VIDEO = {
  tag: 'Series Hàm số (P) & Vi-ét_Tập 6',
  title: 'Vi-ét không đối xứng',
  meta: { target: [50, 63] },
  scenes: [
    {
      type: 'hook',
      badge: 'TẬP CUỐI',
      text: 'Vi-ét không\nđối xứng?',
      hl: 'đối xứng?',
      sub: 'Mẹo hạ bậc cực gọn!',
      tts: 'Gặp biểu thức Vi-ét không đối xứng, đừng bình phương lung tung, dùng mẹo hạ bậc!'
    },
    {
      type: 'problem',
      label: 'Đề bài',
      expr: 'x^2 - 5x + m = 0\ncó 2 nghiệm phân biệt x_1 , x_2\nx_1^2 + 5x_2 = 16',
      question: 'Biểu thức có đối xứng không?',
      options: ['Không', 'Có'],
      correct: 0,
      tts: 'x bình trừ năm x cộng m bằng không, tìm m để x một bình cộng năm x hai bằng mười sáu. Có đối xứng không?'
    },
    {
      type: 'steps',
      step: 'BƯỚC 1: ĐIỀU KIỆN',
      pad: 1,
      lines: ['Δ = 25 - 4m > 0', 'm < \\frac{25}{4}'],
      tts: 'Bước một, xét đen ta bằng hai mươi lăm trừ bốn m, lớn hơn không, nên m nhỏ hơn hai mươi lăm phần bốn.'
    },
    {
      type: 'rule',
      title: 'Mẹo hạ bậc',
      items: ['x_1 là nghiệm của PT', 'x_1^2 - 5x_1 + m = 0', 'x_1^2 = 5x_1 - m'],
      pick: 2, pickLabel: 'Thay vào',
      dim: false,
      apply: 'Hạ x_1^2 xuống bậc một',
      tts: 'Mẹo, x một là nghiệm, nên x một bình bằng năm x một trừ m. Thay vào đề, hạ bậc ngay!'
    },
    {
      type: 'steps',
      step: 'GIẢI m',
      lines: ['5x_1 - m + 5x_2 = 16', '5(x_1 + x_2) - m = 16', 'Vi-ét: x_1 + x_2 = 5', '25 - m = 16  ⇒  m = 9'],
      tts: 'Năm nhân tổng hai nghiệm, trừ m, bằng mười sáu. Vi-ét cho tổng bằng năm, nên hai mươi lăm trừ m bằng mười sáu, m bằng chín.'
    },
    {
      type: 'trap',
      stamp: 'LOẠI!',
      lines: ['m = 9 > \\frac{25}{4} = 6,25', 'Vi phạm điều kiện!'],
      tts: 'Khoan, chín lớn hơn sáu phẩy hai lăm, vi phạm điều kiện, loại!'
    },
    {
      type: 'steps',
      step: 'THỬ LẠI',
      pad: 1.2,
      lines: ['m = 9:  Δ = 25 - 36 = -11 < 0', 'Vô nghiệm  ⇒  loại là đúng'],
      tts: 'Thử lại, m bằng chín thì đen ta âm, phương trình vô nghiệm, loại là đúng!'
    },
    {
      type: 'recap',
      heading: 'Nhớ nhé!',
      items: ['Xét Δ trước', 'Hạ bậc từ PT gốc', 'Đối chiếu điều kiện'],
      tts: 'Xét đen ta trước, hạ bậc từ phương trình gốc, rồi đối chiếu điều kiện.'
    },
    {
      type: 'outro',
      answerLabel: 'Kết luận',
      answer: 'Không có m\nthỏa mãn',
      cta: 'Lưu trọn bộ 6 tập!',
      follow: 'Thử sức: đổi 16 thành 21, m = ?',
      tts: 'Không có m thỏa mãn. Thử sức, đổi mười sáu thành hai mốt, m bằng mấy, nhận hay loại? Comment nhé!'
    }
  ]
};
