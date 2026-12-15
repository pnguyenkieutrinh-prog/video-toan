// Series Hàm số (P) & Vi-ét – Tập 5: Bẫy quên điều kiện có nghiệm trước khi dùng Vi-ét
// x^2 - 2(m+1)x + m^2 + 2m = 0: b' = -(m+1), c = m^2 + 2m, Δ' = 1 > 0 ∀m
// Vi-ét: S = 2(m+1), P = m^2 + 2m. S = 6 -> m = 2. Thử lại m = 2: x^2 - 6x + 8 = 0 -> 2 ; 4, tổng 6
// Thử sức (không hiện đáp án): P = 3 -> m^2 + 2m - 3 = 0 -> m = 1 hoặc m = -3 (đều thỏa vì Δ' = 1)
// Ngân sách lời đọc ~160 âm tiết (~55s)
window.VIDEO = {
  tag: 'Series Hàm số (P) & Vi-ét_Tập 5',
  title: 'Có nghiệm mới được dùng Vi-ét',
  meta: { target: [50, 62] },
  scenes: [
    {
      type: 'hook',
      text: 'Dùng Vi-ét\nchưa xét Δ?',
      hl: 'Δ?',
      sub: 'Mất trắng điểm điều kiện!',
      tts: 'Lao vào viết Vi-ét mà chưa xét đen ta, là mất trắng điểm điều kiện!'
    },
    {
      type: 'problem',
      label: 'Đề bài',
      expr: 'x^2 - 2(m + 1)x + m^2 + 2m = 0\ncó 2 nghiệm phân biệt x_1 , x_2\nthỏa mãn x_1 + x_2 = 6',
      question: 'Bước đầu tiên là gì?',
      options: ["Xét Δ'", 'Viết Vi-ét'],
      correct: 0,
      tts: 'Đề bài này, tìm m để có hai nghiệm phân biệt, tổng bằng sáu. Làm gì trước?'
    },
    {
      type: 'rule',
      title: 'Có nghiệm mới dùng Vi-ét',
      items: ["Phân biệt  ⇔  Δ' > 0", "Có 2 nghiệm  ⇔  Δ' ≥ 0", 'Có nghiệm rồi mới Vi-ét'],
      pick: 0, pickLabel: 'Đề này',
      other: 1, otherLabel: 'Có =',
      dim: false,
      apply: "Đề này: cần Δ' > 0",
      tts: 'Mẹo nhớ, hai nghiệm phân biệt thì đen ta phẩy dương, có hai nghiệm thì đen ta phẩy không âm. Có nghiệm rồi mới dùng Vi-ét.'
    },
    {
      type: 'steps',
      step: "XÉT Δ'",
      lines: ["b' = -(m + 1) ,  c = m^2 + 2m", "Δ' = (m + 1)^2 - (m^2 + 2m)", "Δ' = m^2 + 2m + 1 - m^2 - 2m", "Δ' = 1 > 0  với mọi m"],
      tts: 'Đen ta phẩy bằng m cộng một bình phương, trừ m bình cộng hai m, bằng một, luôn dương với mọi m.'
    },
    {
      type: 'trap',
      tone: 'orange',
      stamp: 'BẪY DẤU!',
      lines: ['-(m^2 + 2m) = -m^2 - 2m', 'Trừ cả ngoặc: đổi dấu hết!'],
      tts: 'Phá ngoặc có dấu trừ, phải đổi dấu cả m bình lẫn hai m.'
    },
    {
      type: 'steps',
      step: 'ÁP DỤNG VI-ÉT',
      lines: ['x_1 + x_2 = 2(m + 1)', 'x_1x_2 = m^2 + 2m', '2(m + 1) = 6  ⇔  m + 1 = 3', 'm = 2'],
      tts: 'Có nghiệm rồi, theo Vi-ét tổng bằng hai m cộng một, tích bằng m bình cộng hai m. Cho tổng bằng sáu, m cộng một bằng ba, m bằng hai.'
    },
    {
      type: 'steps',
      step: 'THỬ LẠI',
      pad: 1.2,                     // giữ thêm ở bước ra nghiệm để người xem kịp nhẩm theo
      lines: ['m = 2:  x^2 - 6x + 8 = 0', 'x_1 = 2 ;  x_2 = 4  ⇒  2 + 4 = 6'],
      tts: 'Thử lại, m bằng hai, nghiệm là hai và bốn, tổng đúng bằng sáu!'
    },
    {
      type: 'recap',
      heading: 'Nhớ nhé!',
      items: ["Xét Δ' trước", 'Rồi mới dùng Vi-ét', 'Thử lại đáp số'],
      tts: 'Nhớ nhé, xét đen ta phẩy trước, rồi mới dùng Vi-ét, cuối cùng thử lại.'
    },
    {
      type: 'outro',
      answerLabel: 'Kết luận',
      answer: 'm = 2',
      cta: 'Comment đáp án nhé!',
      follow: 'Thử sức: tìm m để tích hai nghiệm = 3',
      tts: 'Vậy m bằng hai. Thử sức, tìm m để tích hai nghiệm bằng ba, comment nhé!'
    }
  ]
};
