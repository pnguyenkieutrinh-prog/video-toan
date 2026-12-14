window.VIDEO = {
  meta: { day: 0, format: 'short', topic: 'toan-9-so-sanh-p-voi-so-dkxd', handle: 'Series rút gọn căn thức_Tập 7' },
  tag: 'MẸO THI VÀO 10',
  title: 'CÂU PHỤ: TÌM x ĐỂ P < 1/2',

  scenes: [
    { type: 'hook', id: 'hook',
      text: 'BẪY CÂU PHỤ\nQUÊN ĐKXĐ', hl: 'ĐKXĐ', sub: 'Tìm x để P < 1/2, đừng quên kết hợp ĐKXĐ!',
      tts: 'Gặp câu phụ tìm ích để pê nhỏ hơn một phần hai, nhiều bạn nhân chéo xong quên ngay điều kiện ban đầu là mất nửa số điểm!' },

    { type: 'steps', id: 'de', step: 'ĐỀ BÀI',
      lines: ['Cho P = \\frac{\\sqrt{x} + 1}{\\sqrt{x} + 3} (x ≥ 0)',
              'Tìm x để P < \\frac{1}{2}',
              'Nguyên tắc: Chuyển vế → Quy đồng'],
      tts: 'Cho pê bằng căn ích cộng một chia căn ích cộng ba, với ích lớn hơn hoặc bằng không, tìm ích để pê nhỏ hơn một phần hai. Nguyên tắc chuẩn: chuyển vế rồi quy đồng.' },

    { type: 'steps', id: 'quy-dong', step: 'BƯỚC 1–2: CHUYỂN VẾ, QUY ĐỒNG',
      lines: ['\\frac{\\sqrt{x} + 1}{\\sqrt{x} + 3} − \\frac{1}{2} < 0',
              '\\frac{2(\\sqrt{x} + 1) − (\\sqrt{x} + 3)}{2(\\sqrt{x} + 3)} < 0',
              '⇔ \\frac{\\sqrt{x} − 1}{2(\\sqrt{x} + 3)} < 0'],
      tts: 'Chuyển vế, quy đồng mẫu chung hai nhân căn ích cộng ba, rút gọn tử, được căn ích trừ một chia hai nhân căn ích cộng ba, nhỏ hơn không.' },

    { type: 'steps', id: 'mau', step: 'BƯỚC 3: XÉT DẤU MẪU SỐ',
      lines: ['Vì x ≥ 0 ⇒ 2(\\sqrt{x} + 3) > 0',
              '⇒ \\sqrt{x} − 1 < 0'],
      tts: 'Đến đây đừng vội bỏ mẫu, vì ích lớn hơn hoặc bằng không nên mẫu luôn dương, suy ra tử căn ích trừ một phải nhỏ hơn không.' },

    { type: 'steps', id: 'ket', step: 'BƯỚC 4: KẾT HỢP ĐKXĐ',
      lines: ['\\sqrt{x} < 1 ⇔ x < 1',
              'Kết hợp ĐKXĐ x ≥ 0:',
              'Kết luận: 0 ≤ x < 1'],
      tts: 'Giải ra căn ích nhỏ hơn một, bình phương được ích nhỏ hơn một. Chỗ dễ mất điểm nhất, phải kết hợp điều kiện ích lớn hơn hoặc bằng không, được không nhỏ hơn hoặc bằng ích nhỏ hơn một!' },

    { type: 'outro', id: 'outro',
      answer: 'Tìm x để P > \\frac{2}{3} ?', answerLabel: 'THỬ SỨC',
      cta: 'COMMENT ĐÁP ÁN', follow: 'Lưu video để ôn · Follow xem tập sau',
      tts: 'Nếu đề hỏi pê lớn hơn hai phần ba, đáp án là gì? Lưu video và comment nhé!' }
  ]
};
