window.VIDEO = {
  meta: { day: 0, format: 'short', topic: 'toan-9-rut-gon-can', handle: 'Series rút gọn căn thức_Tập 1' },
  tag: 'MẸO THI VÀO 10',
  title: 'RÚT GỌN CĂN THỨC',

  scenes: [
    { type: 'hook', id: 'hook',
      text: 'MẸO RÚT GỌN\nCĂN THỨC', hl: 'CĂN THỨC', sub: 'Lỗi nhiều bạn mắc nhất',
      tts: 'Rút gọn căn thức, đừng sai dấu nữa!' },

    { type: 'problem', id: 'problem', label: 'ĐỀ THI VÀO 10',
      expr: 'P = \\frac{\\sqrt{x} + 1}{\\sqrt{x} − 1} − \\frac{\\sqrt{x} − 1}{\\sqrt{x} + 1}',
      question: 'Rút gọn P, kết quả là?',
      options: ['\\frac{4\\sqrt{x}}{x − 1}', '\\frac{4}{x − 1}'], correct: 0,
      pad: 2.5,
      tts: 'Cho pê bằng hiệu hai phân thức này. Rút gọn pê, nghĩ nhanh nào!' },

    { type: 'rule', id: 'rule', title: 'ĐẶT a = √x CHO GỌN',
      items: ['Điều kiện: x ≥ 0, x ≠ 1', 'Suy ra: a ≥ 0, a ≠ 1', 'P = \\frac{a+1}{a−1} − \\frac{a−1}{a+1}'],
      pick: 2, other: 0, pickLabel: 'Thay a', otherLabel: 'Điều kiện',
      apply: '⇒ Quy đồng mẫu (a−1)(a+1)',
      tts: 'Đặt A bằng căn ích. Điều kiện, A lớn hơn hoặc bằng không, A khác một.' },

    { type: 'steps', id: 'steps',
      lines: ['Mẫu chung: (a−1)(a+1) = a² − 1',
              'Tử: (a+1)² − (a−1)² = 4a',
              'Rút gọn: P = \\frac{4a}{a² − 1}',
              'Thay a = √x: P = \\frac{4\\sqrt{x}}{x − 1}'],
      tts: 'Quy đồng, tử bằng bốn A. Vậy pê bằng bốn căn ích chia ích trừ một.' },

    { type: 'trap', id: 'trap', stamp: 'LỖI SỐ 1',
      lines: ['Quên đóng ngoặc khi trừ phân thức', '⇒ Sai dấu toàn bộ tử', 'Luôn bọc tử thứ hai trong ngoặc!'],
      tts: 'Lỗi hay gặp, quên đóng ngoặc khi trừ phân thức, nên sai dấu.' },

    { type: 'outro', id: 'outro',
      answer: 'Thử x = 4 → P = 8/3\nĐúng rồi!',
      cta: 'COMMENT "ĐÚNG" NHẬN ĐỀ', follow: 'Follow xem video tiếp theo',
      tts: 'Thử ích bằng bốn, pê bằng tám phần ba. Comment đúng nhé!' }
  ]
};
