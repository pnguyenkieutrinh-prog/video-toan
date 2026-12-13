window.VIDEO = {
  meta: { day: 0, format: 'short', topic: 'toan-9-tim-x-de-p-bang-2', handle: 'Series rút gọn căn thức_Tập 3' },
  tag: 'MẸO THI VÀO 10',
  title: 'CÂU PHỤ: TÌM x ĐỂ P = 2',

  scenes: [
    { type: 'hook', id: 'hook',
      text: 'BẪY CÂU PHỤ\nTÌM x ĐỂ P = 2', hl: 'BẪY', sub: 'Nghiệm âm, quên bình phương là mất điểm!',
      tts: 'Sang câu phụ tìm ích để pê bằng hai, nhiều bạn giải ra nghiệm âm hoặc quên bình phương tìm ích là mất điểm ngay!' },

    { type: 'steps', id: 'recap', step: 'CHO P = 2',
      lines: ['Cho P = 2 (x ≥ 0, x ≠ 1)', '\\frac{4\\sqrt{x}}{x − 1} = 2'],
      tts: 'Với biểu thức đã rút gọn pê bằng bốn căn ích chia ích trừ một và điều kiện xác định ích lớn hơn hoặc bằng không, ích khác một. Ta đặt pê bằng hai rồi nhân chéo quy đồng.' },

    { type: 'steps', id: 'dat-an', step: 'ĐẶT ẨN PHỤ',
      lines: ['Đặt ẩn phụ: t = \\sqrt{x}', 'ĐK: t ≥ 0, t ≠ 1', '⇒ x = t²'],
      tts: 'Đặt ẩn phụ tê bằng căn ích. Vì ích lớn hơn hoặc bằng không và ích khác một nên điều kiện của tê là tê lớn hơn hoặc bằng không và tê khác một. Khi đó ích bằng tê bình phương.' },

    { type: 'steps', id: 'giai', step: 'GIẢI PHƯƠNG TRÌNH',
      lines: ['\\frac{4t}{t² − 1} = 2 ⇒ 2t² − 4t − 2 = 0', '⇔ t² − 2t − 1 = 0'],
      tts: 'Thay vào phương trình ta được bốn tê chia tê bình trừ một bằng hai. Quy đồng khử mẫu và chuyển vế, rút gọn được phương trình bậc hai: tê bình trừ hai tê trừ một bằng không.' },

    { type: 'steps', id: 'doi-chieu', step: 'ĐỐI CHIẾU ĐK · LOẠI NGHIỆM ÂM',
      lines: ['t = 1 + \\sqrt{2} (Nhận)',
              't = 1 − \\sqrt{2} < 0 (Loại)',
              '⇒ \\sqrt{x} = 1 + \\sqrt{2}'],
      tts: 'Giải phương trình này được hai nghiệm, tê bằng một cộng căn hai và tê bằng một trừ căn hai. Đối chiếu điều kiện tê lớn hơn hoặc bằng không, tê khác một: loại tê bằng một trừ căn hai nhỏ hơn không, nhận tê bằng một cộng căn hai.' },

    { type: 'steps', id: 'ket-luan', step: 'KẾT LUẬN',
      lines: ['Bình phương hai vế:',
              'x = (1 + \\sqrt{2})² = 3 + 2\\sqrt{2} (TMĐK)'],
      tts: 'Bình phương hai vế ta tìm được ích bằng một cộng căn hai bình phương, bằng ba cộng hai căn hai, thỏa mãn điều kiện xác định.' },

    { type: 'outro', id: 'outro',
      answer: 'Tìm x để P = 0?', answerLabel: 'THỬ SỨC',
      cta: 'COMMENT ĐÁP ÁN', follow: 'Lưu video để ôn nhé',
      tts: 'Đổi thành pê bằng không, bạn ra ích bằng mấy? Comment đáp án nhé!' }
  ]
};
