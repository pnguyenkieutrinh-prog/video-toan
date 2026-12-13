window.VIDEO = {
  meta: { day: 0, format: 'short', topic: 'toan-9-x-thuc-de-a-nguyen-chan-khoang', handle: 'Series rút gọn căn thức_Tập 6' },
  tag: 'MẸO THI VÀO 10',
  title: 'CÂU PHỤ: x THỰC ĐỂ A NGUYÊN',

  scenes: [
    { type: 'hook', id: 'hook',
      text: 'BẪY CÂU PHỤ\nTÌM x ĐỂ A NGUYÊN', hl: 'NGUYÊN', sub: 'Dùng ước số như Tập 4 là mất điểm!', strike: 'ước số',
      tts: 'Đề hỏi tìm ích để biểu thức nhận giá trị nguyên, mà không có chữ ích nguyên. Dùng ước số như Tập 4 là mất sạch điểm!' },

    { type: 'steps', id: 'de', step: 'ĐỀ BÀI',
      lines: ['Cho A = \\frac{\\sqrt{x} + 1}{\\sqrt{x} − 1} (x ≥ 0, x ≠ 1)',
              'Tìm x thực để A nguyên',
              'A = 1 + \\frac{2}{\\sqrt{x} − 1}'],
      tts: 'Cho A bằng căn ích cộng một chia căn ích trừ một, với ích lớn hơn hoặc bằng không, ích khác một. Tìm ích để A nhận giá trị nguyên. Vẫn tách phần nguyên: A bằng một cộng hai chia căn ích trừ một.' },

    { type: 'trap', id: 'vi-sao', stamp: 'VÌ SAO?', tone: 'orange',
      lines: ['Ví dụ x = 16/9 thì A = 7 (nguyên)', '\\sqrt{x} − 1 = 1/3, KHÔNG là ước của 2', '⇒ Phải chặn khoảng!'],
      tts: 'Vì sao không dùng ước số? Thử ích bằng mười sáu phần chín, A bằng bảy là số nguyên. Nhưng căn ích trừ một bằng một phần ba, đâu phải ước của hai. Nên phải chặn khoảng!' },

    { type: 'steps', id: 'chan', step: 'MẸO: CHẶN KHOẢNG CỦA A',
      lines: ['ĐKXĐ: x ≥ 0, x ≠ 1', 'TH1: 0 ≤ x < 1', 'TH2: x > 1'],
      tts: 'Mẹo giải: vì ích là số thực, nên phải chặn khoảng giá trị của A theo hai trường hợp của điều kiện. Trường hợp một, không nhỏ hơn hoặc bằng ích nhỏ hơn một. Trường hợp hai, ích lớn hơn một.' },

    { type: 'steps', id: 'th', step: 'XÉT 2 TRƯỜNG HỢP',
      lines: ['0 ≤ x < 1 ⇒ −1 ≤ \\sqrt{x} − 1 < 0',
              '⇒ \\frac{2}{\\sqrt{x} − 1} ≤ −2 ⇒ A ≤ −1',
              'x > 1 ⇒ \\sqrt{x} − 1 > 0 ⇒ A > 1',
              'Tóm lại: A ≤ −1 hoặc A > 1'],
      tts: 'Trường hợp một: căn ích trừ một nằm từ âm một đến nhỏ hơn không, nên hai chia căn ích trừ một nhỏ hơn hoặc bằng âm hai, suy ra A nhỏ hơn hoặc bằng âm một. Trường hợp hai: căn ích trừ một dương, nên A lớn hơn một. Tóm lại A nhỏ hơn hoặc bằng âm một, hoặc A lớn hơn một.' },

    { type: 'steps', id: 'vd', step: 'A NGUYÊN · VÍ DỤ A = 2',
      lines: ['A nguyên ⇒ A ∈ {…; −2; −1; 2; 3; …}',
              'Ví dụ A = 2 ⇔ \\sqrt{x} − 1 = 2',
              '⇔ \\sqrt{x} = 3 ⇔ x = 9 (TMĐK)'],
      tts: 'Vì A nguyên, nên A chỉ nhận các giá trị như âm hai, âm một, rồi hai, ba, bốn. Ví dụ A bằng hai, thì căn ích trừ một bằng hai, suy ra căn ích bằng ba, ích bằng chín, thỏa mãn điều kiện.' },

    { type: 'outro', id: 'outro',
      answer: 'Với A = −1\nTìm x = ?', answerLabel: 'THỬ SỨC',
      cta: 'COMMENT ĐÁP ÁN', follow: 'Lưu video để ôn · Follow xem tập sau',
      tts: 'Cũng với biểu thức này, nếu cho A bằng âm một thì ích bằng mấy? Lưu video lại ôn, và comment đáp án bên dưới nhé!' }
  ]
};
