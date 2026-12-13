window.VIDEO = {
  meta: { day: 0, format: 'short', topic: 'toan-9-tim-x-de-p-bang-2', handle: 'Series rút gọn căn thức_Tập 3' },
  tag: 'MẸO THI VÀO 10',
  title: 'CÂU PHỤ: TÌM x ĐỂ P = 2',

  scenes: [
    { type: 'hook', id: 'hook',
      text: 'BẪY CÂU PHỤ\nTÌM x ĐỂ P = 2', hl: 'BẪY', sub: 'Coi chừng quên điều kiện ẩn phụ!',
      tts: 'Sang câu phụ kiểu tìm ích để pê bằng hai, nhiều bạn giải ra nghiệm âm hoặc quên bình phương lại là mất điểm ngay!' },

    { type: 'steps', id: 'recap', step: 'CHO P = 2',
      lines: ['Cho P = 2 với x ≥ 0, x ≠ 1', '\\frac{4\\sqrt{x}}{x − 1} = 2'],
      tts: 'Vẫn với biểu thức pê bằng bốn căn ích chia ích trừ một và điều kiện xác định ích lớn hơn hoặc bằng không, ích khác một. Đặt pê bằng hai rồi nhân chéo quy đồng.' },

    { type: 'steps', id: 'dat-an', step: 'MẸO: ĐẶT ẨN PHỤ',
      lines: ['Đặt t = \\sqrt{x} (t ≥ 0, t ≠ 1)', 'x = t²'],
      tts: 'Mẹo cho đỡ rối mắt, đặt tê bằng căn ích, nhớ kèm điều kiện tê lớn hơn hoặc bằng không và tê khác một. Lúc này ích bằng tê bình phương.' },

    { type: 'steps', id: 'giai', step: 'GIẢI PHƯƠNG TRÌNH',
      lines: ['\\frac{4t}{t² − 1} = 2', 't² − 2t − 1 = 0', 't = 1 + \\sqrt{2} hoặc t = 1 − \\sqrt{2}'],
      tts: 'Thay vào ta được bốn tê chia tê bình trừ một bằng hai, rút gọn thành phương trình bậc hai, tê bình trừ hai tê trừ một bằng không. Giải ra hai nghiệm, tê bằng một cộng căn hai và tê bằng một trừ căn hai.' },

    { type: 'steps', id: 'loai', step: 'BẪY: LOẠI NGHIỆM ÂM',
      lines: ['t ≥ 0 ⇒ loại t = 1 − \\sqrt{2} (< 0)',
              'Nhận t = 1 + \\sqrt{2}',
              'x = (1 + \\sqrt{2})² = 3 + 2\\sqrt{2}',
              'Thỏa ĐKXĐ ✓'],
      tts: 'Vì tê lớn hơn hoặc bằng không nên ta loại nghiệm âm, chỉ nhận tê bằng một cộng căn hai. Bình phương lên để tìm ích, được ích bằng một cộng căn hai, bình phương, bằng ba cộng hai căn hai, thỏa mãn điều kiện!' },

    { type: 'outro', id: 'outro',
      answer: 'Tìm x để P = 0?', answerLabel: 'THỬ SỨC',
      cta: 'COMMENT ĐÁP ÁN', follow: 'Lưu video để ôn nhé',
      tts: 'Nếu đề đổi thành tìm ích để pê bằng không, bạn ra đáp án nào? Lưu video lại ôn và bình luận đáp án bên dưới nhé!' }
  ]
};
