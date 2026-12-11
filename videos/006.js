window.VIDEO = {
  meta: { day: 6, format: 'short', topic: 'toan-9-rut-gon-can', handle: '@toan9len10' },
  tag: 'MẸO THI VÀO 10',
  title: 'RÚT GỌN CĂN THỨC',

  scenes: [
    { type: 'hook', id: 'hook',
      text: 'MẸO RÚT GỌN\nCĂN THỨC', hl: 'CĂN THỨC', sub: 'Lỗi nhiều bạn mắc nhất',
      tts: 'Rút gọn căn thức mà em nào cũng sai ở bước trừ phân thức!' },

    { type: 'problem', id: 'problem', label: 'ĐỀ THI VÀO 10',
      expr: 'P = \\frac{\\sqrt{x} + 1}{\\sqrt{x} − 1} − \\frac{\\sqrt{x} − 1}{\\sqrt{x} + 1}',
      question: 'Rút gọn P, kết quả là?',
      options: ['\\frac{4\\sqrt{x}}{x − 1}', '\\frac{4}{x − 1}'], correct: 0,
      pad: 3,
      tts: 'Cho pê bằng căn ích cộng một chia căn ích trừ một, trừ đi căn ích trừ một chia căn ích cộng một. Rút gọn pê. Nghĩ nhanh nào!' },

    { type: 'rule', id: 'rule', title: 'ĐẶT a = √x CHO GỌN',
      items: ['Điều kiện: x ≥ 0, x ≠ 1', 'Suy ra: a ≥ 0, a ≠ 1', 'P = \\frac{a+1}{a−1} − \\frac{a−1}{a+1}'],
      pick: 2, other: 0, pickLabel: 'Thay a', otherLabel: 'Điều kiện',
      apply: '⇒ Quy đồng mẫu (a−1)(a+1)',
      tts: 'Đặt a bằng căn ích cho đỡ rối mắt. Nhớ điều kiện, ích lớn hơn hoặc bằng không, ích khác một, suy ra a lớn hơn hoặc bằng không, a khác một. Thay vào, pê bằng a cộng một chia a trừ một, trừ đi a trừ một chia a cộng một.' },

    { type: 'steps', id: 'steps',
      lines: ['Mẫu chung: (a−1)(a+1) = a² − 1',
              'Tử: (a+1)² − (a−1)² = 4a',
              'Rút gọn: P = \\frac{4a}{a² − 1}',
              'Thay a = √x: P = \\frac{4\\sqrt{x}}{x − 1}'],
      tts: 'Mẫu chung là a trừ một nhân a cộng một, bằng a bình phương trừ một. Tử là a cộng một bình phương, trừ a trừ một bình phương, bằng bốn a. Rút gọn được pê bằng bốn a chia a bình phương trừ một. Thay lại a bằng căn ích, vậy pê bằng bốn căn ích chia ích trừ một.' },

    { type: 'trap', id: 'trap', stamp: 'LỖI SỐ 1',
      lines: ['Quên đóng ngoặc khi trừ phân thức', '⇒ Sai dấu toàn bộ tử', 'Luôn bọc tử thứ hai trong ngoặc!'],
      tts: 'Lỗi số một, quên đóng ngoặc khi trừ phân thức, dẫn đến sai dấu. Luôn đặt tử thứ hai trong ngoặc.' },

    { type: 'compare', id: 'compare',
      left:  { title: '✗ SAI',  lines: ['Tử = (a+1)² − a − 1', '= a² + a', 'Sai dấu!'] },
      right: { title: '✓ ĐÚNG', lines: ['Tử = (a+1)² − (a−1)²', '= 4a', 'Đúng rồi!'] },
      tts: 'So sánh nhé. Bên trái quên ngoặc nên ra a bình phương cộng a, sai. Bên phải có ngoặc nên ra bốn a, đúng.' },

    { type: 'recap', id: 'recap', heading: 'NHỚ 3 ĐIỀU',
      items: ['Đặt a = √x cho gọn', 'Luôn ghi điều kiện: x ≥ 0, x ≠ 1', 'Trừ phân thức: đóng ngoặc tử thứ hai'],
      tts: 'Nhớ ba điều. Một, đặt a bằng căn ích. Hai, luôn ghi điều kiện. Ba, trừ phân thức thì đóng ngoặc tử thứ hai.' },

    { type: 'outro', id: 'outro',
      answer: 'Thử x = 4 → P = 8/3\nĐúng rồi!',
      cta: 'COMMENT "ĐÚNG" NHẬN ĐỀ', follow: 'Follow xem video tiếp theo',
      tts: 'Thử ích bằng bốn, pê bằng tám phần ba. Em nào làm ra đúng, comment đúng nhé. Follow để xem video tiếp theo!' }
  ]
};
