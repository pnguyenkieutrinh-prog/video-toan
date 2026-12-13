window.VIDEO = {
  meta: { day: 0, format: 'short', topic: 'toan-9-tim-x-nguyen-de-a-nguyen', handle: 'Series rút gọn căn thức_Tập 4' },
  tag: 'MẸO THI VÀO 10',
  title: 'CÂU PHỤ: x NGUYÊN ĐỂ A NGUYÊN',

  scenes: [
    { type: 'hook', id: 'hook',
      text: 'BẪY CÂU PHỤ\nBIỂU THỨC NGUYÊN', hl: 'NGUYÊN', sub: 'Đọc thiếu 2 chữ "số nguyên" là sai cả bài!',
      tts: 'Gặp câu phụ tìm ích để biểu thức nhận giá trị nguyên, đọc thiếu đúng hai chữ số nguyên là làm sai cả bài ngay!' },

    { type: 'steps', id: 'recap', step: 'ĐỀ BÀI',
      lines: ['Cho A = \\frac{\\sqrt{x} + 1}{\\sqrt{x} − 1} (x ≥ 0, x ≠ 1)', 'Tìm x nguyên để A nguyên'],
      tts: 'Cho biểu thức đã rút gọn A bằng căn ích cộng một chia căn ích trừ một, với điều kiện ích lớn hơn hoặc bằng không, ích khác một. Đề hỏi: tìm số nguyên ích để A nhận giá trị nguyên.' },

    { type: 'steps', id: 'tach', step: 'MẸO: TÁCH PHẦN NGUYÊN',
      lines: ['A = \\frac{(\\sqrt{x} − 1) + 2}{\\sqrt{x} − 1}',
              '= 1 + \\frac{2}{\\sqrt{x} − 1}',
              'x nguyên: A nguyên ⇔ \\sqrt{x} − 1 ∈ Ư(2)'],
      tts: 'Mẹo làm chuẩn SGK, tách phần nguyên bằng cách chia tử cho mẫu: A bằng căn ích trừ một cộng hai, chia căn ích trừ một, bằng một cộng hai chia căn ích trừ một. Khi ích nguyên, để A nguyên thì căn ích trừ một phải là ước của hai.' },

    { type: 'steps', id: 'uoc', step: 'XÉT TỪNG ƯỚC · LOẠI NGHIỆM ÂM',
      lines: ['Ư(2) = {−2; −1; 1; 2}',
              '\\sqrt{x} − 1 = −2 ⇒ \\sqrt{x} = −1 (Loại)',
              '\\sqrt{x} − 1 ∈ {−1; 1; 2} ⇒ \\sqrt{x} ∈ {0; 2; 3}'],
      tts: 'Tập ước của hai gồm âm hai, âm một, một và hai. Lần lượt cho căn ích trừ một bằng âm hai, âm một, một, hai: loại trường hợp căn ích bằng âm một nhỏ hơn không, nhận căn ích thuộc tập không, hai, ba.' },

    { type: 'steps', id: 'ket-luan', step: 'KẾT LUẬN',
      lines: ['Bình phương: x ∈ {0; 4; 9} (TMĐK)', 'Vậy x ∈ {0; 4; 9}'],
      tts: 'Bình phương lên được ích thuộc tập không, bốn, chín. Cả ba giá trị đều nguyên và thỏa mãn điều kiện ích lớn hơn hoặc bằng không, ích khác một.' },

    { type: 'trap', id: 'luu-y', stamp: 'LƯU Ý', tone: 'orange',
      lines: ['Nếu đề KHÔNG cho x nguyên', '⇒ không được dùng ước số!', 'Phải chặn khoảng của A'],
      tts: 'Lưu ý! Nếu đề không cho ích nguyên, thì không được dùng ước số. Mà phải chặn khoảng của A.' },

    { type: 'outro', id: 'outro',
      answer: 'Tại x = 4, A = ?', answerLabel: 'THỬ SỨC',
      cta: 'COMMENT ĐÁP ÁN', follow: 'Lưu video để ôn nhé',
      tts: 'Thử thay ích bằng bốn, A bằng mấy? Comment nhé!' }
  ]
};
