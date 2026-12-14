// Series Hàm số (P) & Vi-ét – Tập 1: Vẽ Parabol y = 1/2 x^2 – mẹo lập bảng giá trị & bẫy vẽ đồ thị
window.VIDEO = {
  tag: 'Series Hàm số (P) & Vi-ét_Tập 1',
  title: 'Vẽ Parabol không mất điểm',
  meta: { target: [50, 70] },
  scenes: [
    {
      type: 'hook',
      text: 'Vẽ Parabol\nmất điểm\nvì 2 lỗi này!',
      hl: 'mất điểm',
      sub: 'Chọn số lẻ & vẽ gãy khúc',
      tts: 'Vẽ Parabol ở đề thi vào mười, mà chọn số lẻ, hoặc vẽ bị gãy khúc, là mất điểm trình bày ngay!'
    },
    {
      type: 'problem',
      label: 'Đề bài',
      expr: 'Vẽ (P): y = \\frac{1}{2}x^2',
      question: 'Nên chọn những giá trị x nào?',
      options: ['-2; -1; 0; 1; 2', '1; 3; 5'],
      correct: 0,
      tts: 'Ví dụ, vẽ đồ thị P, y bằng một phần hai x bình. Bạn sẽ chọn những giá trị x nào?'
    },
    {
      type: 'rule',
      title: 'Mẹo chọn x',
      items: ['Ưu tiên x chẵn', 'Lấy đối xứng qua 0', 'Luôn có x = 0'],
      pick: 0, pickLabel: 'Số đẹp',
      other: 1, otherLabel: 'Cân đối',
      apply: 'x ∈ {-2; -1; 0; 1; 2}',
      tts: 'Mẹo chọn x, ưu tiên số chẵn, để nhân với một phần hai ra số nguyên đẹp, và luôn lấy đối xứng qua không, âm hai, âm một, không, một, hai.'
    },
    {
      type: 'table',
      step: 'BẢNG GIÁ TRỊ',
      head: ['x', 'y = \\frac{1}{2}x^2'],
      x: ['-2', '-1', '0', '1', '2'],
      y: ['2', '0,5', '0', '0,5', '2'],
      order: [[0, 4], [1, 3], [2]],
      note: 'y = \\frac{1}{2}·(-2)^2 = \\frac{1}{2}·4 = 2',
      tts: 'Thay lần lượt, với x bằng âm hai, y bằng một phần hai nhân âm hai bình phương, bằng hai, x bằng hai cũng ra y bằng hai. Tương tự, x bằng cộng trừ một cho y bằng không phẩy năm, x bằng không thì y bằng không.'
    },
    {
      type: 'trap',
      tone: 'orange',
      stamp: 'NHỚ NHÉ!',
      lines: ['(-2)^2 = 4 , không phải -4', 'Bình phương số âm luôn dương', 'x đối nhau ⇒ cùng một y'],
      tts: 'Nhớ, bình phương số âm luôn dương, hai giá trị x đối nhau, luôn cho cùng một y.'
    },
    {
      type: 'graph',
      step: 'DỰNG HÌNH',
      fn: 'x*x/2', x: [-3.2, 3.2], y: [-0.7, 4.3], from: -2.85, to: 2.85,
      points: [[-2, 2], [-1, 0.5], [0, 0], [1, 0.5], [2, 2]],
      label: '(P): y = \\frac{1}{2}x^2', labelAt: [0.55, 3.7],
      tts: 'Chấm năm điểm lên mặt phẳng tọa độ, rồi nối thành một đường cong trơn tru, liền nét, đi qua gốc tọa độ O. Xong nhớ ghi tên đồ thị lên nét vẽ nhé.'
    },
    {
      type: 'graph',
      step: 'BẪY NÉT VẼ',
      bad: true,
      fn: 'x*x/2', x: [-3.2, 3.2], y: [-0.7, 4.3],
      points: [[-2, 2], [-1, 0.5], [0, 0], [1, 0.5], [2, 2]],
      notes: [
        { text: 'Gãy khúc', at: [0.08, 0.1], text_at: [1.7, -0.35] },
        { text: 'Cụt đầu', at: [2, 2.05], text_at: [2.1, 3.5] }
      ],
      tts: 'Tuyệt đối không nối từng đoạn thẳng thành hình chữ V, hay kéo cụt hai đầu!'
    },
    {
      type: 'outro',
      answerLabel: 'Thử sức',
      answer: '(P): y = -x^2 ,  x = -3\ny = ?',
      grade: false,
      cta: 'Comment đáp án nhé!',
      follow: 'Lưu lại để ôn thi vào 10',
      tts: 'Thử sức nhé, với P, y bằng âm x bình, khi x bằng âm ba thì y bằng mấy? Comment đáp án bên dưới nhé!'
    }
  ]
};
