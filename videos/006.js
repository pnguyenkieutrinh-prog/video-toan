window.VIDEO = {
  meta: { day: 0, format: 'short', topic: 'toan-9-tim-x-de-p-duong', handle: 'Series rút gọn căn thức_Tập 2' },
  tag: 'MẸO THI VÀO 10',
  title: 'CÂU PHỤ: TÌM x ĐỂ P > 0',

  scenes: [
    { type: 'hook', id: 'hook',
      text: 'BẪY CÂU PHỤ\nTÌM x ĐỂ P > 0', hl: 'BẪY', sub: 'Đừng nhân chéo vội!',
      tts: 'Rút gọn xong rồi mà sang câu phụ tìm ích để pê lớn hơn không lại sai? Coi chừng sập bẫy này!' },

    { type: 'steps', id: 'recap', step: 'TỪ TẬP 1',
      lines: ['Đã có: P = \\frac{4\\sqrt{x}}{x − 1}', 'ĐKXĐ: x ≥ 0, x ≠ 1'],
      tts: 'Từ Tập một ta đã rút gọn được pê bằng bốn căn ích chia ích trừ một, với điều kiện xác định là ích lớn hơn hoặc bằng không và ích khác một.' },

    { type: 'trap', id: 'trap', stamp: 'BẪY NHÂN CHÉO',
      lines: ['Nhân chéo bỏ mẫu: P > 0 ⇒ 4\\sqrt{x} > 0', '⇒ x > 0 ✗ (thiếu dấu của mẫu!)', 'Thử x = \\frac{1}{4}: P = −\\frac{8}{3} < 0'],
      tts: 'Nhiều bạn vội nhân chéo khử mẫu hoặc quên mất tử số đang chứa căn. Với phân thức, muốn xét dấu nhanh hãy nhìn dấu của tử trước.' },

    { type: 'steps', id: 'sign', step: 'XÉT DẤU TỬ TRƯỚC',
      lines: ['Tử: 4\\sqrt{x} > 0 (khi x > 0)', 'P > 0 ⇔ mẫu x − 1 > 0', '⇔ x > 1'],
      tts: 'Với ích lớn hơn không và ích khác một, tử số bốn căn ích luôn dương. Để pê lớn hơn không thì mẫu số ích trừ một cũng phải lớn hơn không, suy ra ích lớn hơn một.' },

    { type: 'steps', id: 'conclude', step: 'ĐỐI CHIẾU ĐKXĐ',
      lines: ['Kết luận: x > 1 (thỏa ĐKXĐ)', 'Thử x = 4 → P = \\frac{8}{3} > 0 ✓'],
      tts: 'Đối chiếu với điều kiện ích lớn hơn hoặc bằng không và ích khác một, ta nhận ích lớn hơn một. Thử lấy ích bằng bốn lớn hơn một thì pê bằng tám phần ba lớn hơn không, chuẩn luôn!' },

    { type: 'outro', id: 'outro',
      answer: 'Tìm x để P < 0?', answerLabel: 'THỬ SỨC',
      cta: 'COMMENT ĐÁP ÁN', follow: 'Lưu video để ôn nhé',
      tts: 'Nếu đề đổi thành tìm ích để pê nhỏ hơn không, với ích lớn hơn không, ích khác một, bạn ra khoảng nào? Bình luận đáp án và lưu lại ôn nhé!' }
  ]
};
