window.VIDEO = {
  meta: { day: 0, format: 'short', topic: 'toan-9-gtln-mau-so-nghich-dao', handle: 'Series rút gọn căn thức_Tập 8' },
  tag: 'MẸO THI VÀO 10',
  title: 'CÂU PHỤ: TÌM GTLN CỦA P',

  scenes: [
    { type: 'hook', id: 'hook',
      text: 'TẬP CUỐI\nTÌM GIÁ TRỊ LỚN NHẤT', hl: 'LỚN NHẤT', sub: 'Đừng đảo ngược chiều bất đẳng thức!', badge: 'TẬP 8/8 · FINALE',
      tts: 'Tập cuối chốt series rút gọn căn thức! Gặp câu hỏi tìm giá trị lớn nhất của pê, nhiều bạn đánh giá ngược chiều dấu là mất sạch điểm!' },

    { type: 'steps', id: 'de', step: 'ĐỀ BÀI',
      lines: ['Cho P = \\frac{6}{\\sqrt{x} + 2} (x ≥ 0)',
              'Tìm GTLN của P',
              'Mẹo: P lớn nhất ⇔ mẫu nhỏ nhất!'],
      tts: 'Cho pê bằng sáu chia căn ích cộng hai, với ích lớn hơn hoặc bằng không, tìm giá trị lớn nhất của pê. Tư duy ngược cực dễ nhớ: tử dương không đổi, muốn phân số lớn nhất thì mẫu phải nhỏ nhất!' },

    { type: 'steps', id: 'nghich-dao', step: 'BƯỚC 1–2: ĐÁNH GIÁ MẪU, NGHỊCH ĐẢO',
      lines: ['Vì x ≥ 0 ⇒ \\sqrt{x} ≥ 0',
              '⇒ \\sqrt{x} + 2 ≥ 2 > 0',
              'Nghịch đảo (đổi chiều):',
              '\\frac{1}{\\sqrt{x} + 2} ≤ \\frac{1}{2}'],
      tts: 'Vì ích lớn hơn hoặc bằng không, nên căn ích lớn hơn hoặc bằng không, cộng thêm hai, mẫu số lớn hơn hoặc bằng hai, và dương. Khi nghịch đảo hai vế dương, dấu bất đẳng thức đổi chiều: một chia căn ích cộng hai, nhỏ hơn hoặc bằng một phần hai.' },

    { type: 'steps', id: 'nhan', step: 'BƯỚC 3: NHÂN TỬ · TÌM DẤU "="',
      lines: ['Nhân hai vế với 6 > 0:',
              'P = \\frac{6}{\\sqrt{x} + 2} ≤ 3',
              'Dấu "=" xảy ra ⇔ \\sqrt{x} = 0',
              '⇔ x = 0 (TMĐK)'],
      tts: 'Nhân cả hai vế với số dương sáu, ta có pê nhỏ hơn hoặc bằng ba. Dấu bằng xảy ra khi và chỉ khi căn ích bằng không, tương đương ích bằng không, thỏa mãn điều kiện.' },

    { type: 'steps', id: 'ket-luan', step: 'KẾT LUẬN',
      lines: ['max P = 3 khi x = 0', 'Trọn bộ 8 tập Rút gọn căn thức!'],
      tts: 'Vậy giá trị lớn nhất của pê bằng ba, khi ích bằng không. Thế là chúng ta đã đi trọn tám tập series rút gọn căn thức, từ cơ bản đến nâng cao rồi!' },

    { type: 'outro', id: 'outro',
      answer: 'P = \\frac{10}{\\sqrt{x} + 2}, max P = ?', answerLabel: 'THỬ SỨC CÂU CHỐT',
      cta: 'COMMENT CHỦ ĐỀ MỚI', follow: 'Lưu playlist để ôn thi vào 10',
      tts: 'Thử sức câu chốt: đổi tử số thành mười, giá trị lớn nhất của pê bằng mấy? Lưu trọn playlist để ôn thi vào mười, và comment chủ đề tiếp theo bạn muốn xem nhé!' }
  ]
};
