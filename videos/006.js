window.VIDEO = {
  meta: { day: 0, format: 'short', topic: 'toan-9-x-thuc-de-a-nguyen-chan-khoang', handle: 'Series rút gọn căn thức_Tập 6' },
  tag: 'MẸO THI VÀO 10',
  title: 'CÂU PHỤ: x THỰC ĐỂ A NGUYÊN',

  scenes: [
    { type: 'hook', id: 'hook',
      text: 'BẪY CÂU PHỤ\nTÌM x ĐỂ A NGUYÊN', hl: 'NGUYÊN', sub: 'Dùng ước số như Tập 4 là mất điểm!', strike: 'ước số',
      tts: 'Đề hỏi tìm ích để A nguyên mà không cho ích nguyên, dùng ước số như Tập 4 là mất điểm!' },

    { type: 'steps', id: 'de', step: 'ĐỀ BÀI',
      lines: ['Cho A = \\frac{\\sqrt{x} + 1}{\\sqrt{x} − 1} (x ≥ 0, x ≠ 1)',
              'Tìm x thực để A nguyên',
              'A = 1 + \\frac{2}{\\sqrt{x} − 1}'],
      tts: 'Cho A bằng căn ích cộng một chia căn ích trừ một, tìm ích thực để A nguyên. Tách ra, A bằng một cộng hai chia căn ích trừ một.' },

    { type: 'trap', id: 'vi-sao', stamp: 'VÌ SAO?', tone: 'orange',
      lines: ['Ví dụ x = 16/9 thì A = 7 (nguyên)', '\\sqrt{x} − 1 = 1/3, KHÔNG là ước của 2', '⇒ Phải chặn khoảng!'],
      tts: 'Ích bằng mười sáu phần chín thì A bằng bảy, nhưng căn ích trừ một bằng một phần ba, đâu phải ước của hai!' },

    { type: 'steps', id: 'chan', step: 'MẸO: CHẶN KHOẢNG CỦA A',
      lines: ['ĐKXĐ: x ≥ 0, x ≠ 1', 'TH1: 0 ≤ x < 1', 'TH2: x > 1'],
      tts: 'Mẹo: chặn khoảng giá trị của A theo hai trường hợp, không nhỏ hơn hoặc bằng ích nhỏ hơn một, và ích lớn hơn một.' },

    { type: 'steps', id: 'th', step: 'XÉT 2 TRƯỜNG HỢP',
      lines: ['0 ≤ x < 1 ⇒ −1 ≤ \\sqrt{x} − 1 < 0',
              '⇒ \\frac{2}{\\sqrt{x} − 1} ≤ −2 ⇒ A ≤ −1',
              'x > 1 ⇒ \\sqrt{x} − 1 > 0 ⇒ A > 1',
              'Tóm lại: A ≤ −1 hoặc A > 1'],
      tts: 'Trường hợp một, hai chia căn ích trừ một nhỏ hơn hoặc bằng âm hai, nên A nhỏ hơn hoặc bằng âm một. Trường hợp hai, A lớn hơn một.' },

    { type: 'steps', id: 'vd', step: 'A NGUYÊN · VÍ DỤ A = 2',
      lines: ['A nguyên ⇒ A ∈ {…; −2; −1; 2; 3; …}',
              'Ví dụ A = 2 ⇔ \\frac{2}{\\sqrt{x} − 1} = 1',
              '⇔ \\sqrt{x} − 1 = 2',
              '⇔ \\sqrt{x} = 3 ⇔ x = 9 (TMĐK)'],
      tts: 'A nguyên nên A chỉ nhận âm hai, âm một, hai, ba, bốn. Ví dụ A bằng hai, thì hai chia căn ích trừ một bằng một, nên căn ích trừ một bằng hai, ích bằng chín, thỏa mãn.' },

    { type: 'outro', id: 'outro',
      answer: 'Với A = −1\nTìm x = ?', answerLabel: 'THỬ SỨC',
      cta: 'COMMENT ĐÁP ÁN', follow: 'Lưu video để ôn · Follow xem tập sau',
      tts: 'Nếu A bằng âm một thì ích bằng mấy? Comment đáp án nhé!' }
  ]
};
