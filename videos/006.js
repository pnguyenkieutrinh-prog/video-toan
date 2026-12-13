window.VIDEO = {
  meta: { day: 0, format: 'short', topic: 'toan-9-gtnn-co-si', handle: 'Series rút gọn căn thức_Tập 5' },
  tag: 'MẸO THI VÀO 10',
  title: 'CÂU PHỤ: TÌM GTNN BẰNG CÔ-SI',

  scenes: [
    { type: 'hook', id: 'hook',
      text: 'BẪY CÂU PHỤ\nTÌM GIÁ TRỊ NHỎ NHẤT', hl: 'NHỎ NHẤT', sub: 'Làm đúng Cô-si mà thiếu dòng cuối vẫn bị trừ điểm!',
      tts: 'Gặp câu phụ tìm giá trị nhỏ nhất, làm đúng Cô-si rồi mà thiếu đúng dòng cuối này, vẫn bị trừ điểm!' },

    { type: 'steps', id: 'de', step: 'ĐỀ BÀI',
      lines: ['Cho P = \\frac{x + 16}{\\sqrt{x}} (x > 0)', 'Tìm GTNN của P'],
      tts: 'Cho biểu thức đã rút gọn pê bằng ích cộng mười sáu chia căn ích, với ích lớn hơn không. Đề bài yêu cầu tìm giá trị nhỏ nhất của pê.' },

    { type: 'steps', id: 'tach', step: 'MẸO: CHIA TỪNG HẠNG TỬ',
      lines: ['P = \\frac{x}{\\sqrt{x}} + \\frac{16}{\\sqrt{x}}', '= \\sqrt{x} + \\frac{16}{\\sqrt{x}}'],
      tts: 'Mẹo nhận diện: tử có bậc cao hơn mẫu, thì chia từng hạng tử của tử cho mẫu. Ta được pê bằng căn ích, cộng mười sáu chia căn ích. Đây là tổng hai số nghịch đảo của nhau.' },

    { type: 'steps', id: 'cosi', step: 'ÁP DỤNG BĐT CÔ-SI',
      lines: ['Vì x > 0 ⇒ \\sqrt{x} > 0, \\frac{16}{\\sqrt{x}} > 0',
              'Áp dụng BĐT Cô-si:',
              'P ≥ 2\\sqrt{\\sqrt{x} · \\frac{16}{\\sqrt{x}}} = 8'],
      tts: 'Vì ích lớn hơn không, nên căn ích lớn hơn không, và mười sáu chia căn ích cũng lớn hơn không. Áp dụng bất đẳng thức Cô-si cho hai số dương. Pê lớn hơn hoặc bằng hai nhân căn của tích, bằng tám.' },

    { type: 'steps', id: 'dau-bang', step: 'DÒNG QUYẾT ĐỊNH: DẤU "=" XẢY RA',
      lines: ['Dấu "=" xảy ra ⇔ \\sqrt{x} = \\frac{16}{\\sqrt{x}}',
              '⇔ x = 16 (TMĐK)',
              'Kết luận: min P = 8 khi x = 16'],
      tts: 'Bước quyết định để đủ điểm: chỉ ra dấu bằng xảy ra. Khi căn ích bằng mười sáu chia căn ích, suy ra ích bằng mười sáu, thỏa mãn điều kiện. Vậy giá trị nhỏ nhất của pê bằng tám, khi ích bằng mười sáu.' },

    { type: 'outro', id: 'outro',
      answer: 'P = \\frac{x + 9}{\\sqrt{x}}, min P = ?', answerLabel: 'THỬ SỨC',
      cta: 'COMMENT ĐÁP ÁN', follow: 'Lưu video để ôn · Follow xem tập sau',
      tts: 'Nếu đổi tử số thành ích cộng chín, giá trị nhỏ nhất của pê bằng bao nhiêu? Lưu video lại ôn, và comment đáp án bên dưới nhé!' }
  ]
};
