window.VIDEO = {
  meta: { day: 0, format: 'short', topic: 'toan-9-rut-gon-can', handle: 'Series rút gọn căn thức_Tập 1' },
  tag: 'MẸO THI VÀO 10',
  title: 'RÚT GỌN CĂN THỨC',

  scenes: [
    { type: 'hook', id: 'hook',
      text: 'MẸO ĂN TRỌN\nĐIỂM RÚT\nGỌN CĂN', hl: 'TRỌN ĐIỂM', sub: 'Câu 1 đề thi vào 10, dễ ăn 2 điểm',
      tts: 'Câu một đề thi vào mười dễ ăn trọn hai điểm nhất, nhưng nhiều bạn vẫn mất điểm oan vì quên bước đầu tiên!' },

    { type: 'rule', id: 'b1', step: 'BƯỚC 1 · KIỂM TRA ĐKXĐ', title: 'LUÔN VIẾT ĐKXĐ TRƯỚC KHI ĐẶT BÚT',
      items: ['P = \\frac{\\sqrt{x} + 1}{\\sqrt{x} − 1} − \\frac{\\sqrt{x} − 1}{\\sqrt{x} + 1}', 'Biểu thức trong căn ≥ 0', 'Mẫu số ≠ 0'],
      pick: 1, other: 2, pickLabel: 'Căn', otherLabel: 'Mẫu',
      apply: '⇒ ĐKXĐ: x ≥ 0, x ≠ 1',
      tts: 'Bước một, luôn kiểm tra điều kiện xác định trước khi đặt bút. Biểu thức trong căn phải lớn hơn hoặc bằng không, mẫu số phải khác không.' },

    { type: 'steps', id: 'b2', step: 'BƯỚC 2 · QUY ĐỒNG, RÚT GỌN',
      lines: ['Mẫu: x − 1 = (√x−1)(√x+1)',
              'Tử: (√x+1)² − (√x−1)² = 4√x',
              'P = \\frac{4\\sqrt{x}}{x − 1}'],
      tts: 'Bước hai, quy đồng và rút gọn. Nhớ phân tích mẫu thành nhân tử bằng hằng đẳng thức, sau đó đổi dấu cẩn thận trước dấu trừ.' },

    { type: 'steps', id: 'b3', step: 'BƯỚC 3 · CÂU HỎI PHỤ',
      lines: ['Câu phụ: tìm x để P > 0',
              'Tử 4√x > 0 (x > 0) ⇒ mẫu x − 1 > 0',
              'x > 1 → thỏa ĐKXĐ ✓'],
      tts: 'Bước ba, câu hỏi phụ. Tìm ích để pê lớn hơn không. Vì tử dương khi ích lớn hơn không, nên mẫu ích trừ một cũng phải lớn hơn không, được ích lớn hơn một. Đối chiếu với điều kiện xác định là thỏa mãn!' },

    { type: 'steps', id: 'check', step: 'MẸO THỬ LẠI NHANH',
      lines: ['Chọn x = 4 (thỏa ĐKXĐ)',
              'Thay x = 4: \\frac{2+1}{2−1} − \\frac{2−1}{2+1}',
              '= 3 − \\frac{1}{3} = \\frac{8}{3}',
              'Rút gọn: \\frac{4\\sqrt{4}}{4 − 1} = \\frac{8}{3}',
              'Hai kết quả bằng nhau ⇒ đúng ✓'],
      tts: 'Mẹo kiểm tra nhanh. Thay ích bằng bốn vào đề bài, được ba trừ một phần ba, bằng tám phần ba. Rút gọn cũng ra tám phần ba. Hai kết quả bằng nhau là bạn làm đúng!' },

    { type: 'outro', id: 'outro',
      answer: 'Lưu lại để không\nmất điểm câu mở đầu!', answerLabel: 'GHI NHỚ',
      cta: 'COMMENT DẠNG TIẾP THEO', follow: 'Follow Mẹo Toán Vào 10',
      tts: 'Lưu lại để không mất điểm câu mở đầu nhé. Tiếp theo bạn muốn ôn dạng nào?' }
  ]
};
