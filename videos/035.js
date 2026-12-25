// Series Thống kê – Xác suất – Tập 2 (kiểu Đố nhanh): biểu đồ hình quạt tròn
// SGK Toán 9 KNTT tập 2, bài 23 tr.40: số đo cung của hình quạt = 360° · f (Bước 1 vẽ biểu đồ hình quạt tròn).
// Môn thể thao yêu thích lớp 9A: 40%, 25%, 20%, 15% (tổng 100%) -> 144°, 90°, 72°, 54° (tổng 360°). Cầu lông: 360° · 25% = 90°.
// Bẫy: 25° (lấy luôn số %), 45° (nhân 180°). Thử sức: cung 108° -> f = 108/360 = 30% (bẫy 108%, 60% = 108/180).
window.VIDEO = {
  tag: 'Series Thống kê – Xác suất_Tập 2',
  title: 'Đố nhanh: biểu đồ quạt tròn',
  meta: { theme: 'show', ground: 860, target: [38, 65] },
  data: { pie: true, label: 'Môn thể thao yêu thích của lớp 9A', head: 'Môn', row2: 'Tần số tương đối', hw: 150, vsize: 24,
    vals: ['Bóng đá', 'Cầu lông', 'Bơi', 'Cờ vua'], freq: [40, 25, 20, 15], cells: ['40%', '25%', '20%', '15%'] },
  scenes: [
    { type: 'quiz', pre: true, q: 'Quạt Cầu lông: cung bao nhiêu độ?', opts: ['25°', '90°', '45°'], ans: 1, count: [.76, 1.04], pad: .7, say: '',
      tts: 'Đố nhanh! Vẽ biểu đồ hình quạt tròn, hình quạt cầu lông ứng với cung bao nhiêu độ? Ba, hai, một!' },
    { type: 'quiz', keep: true, pre: true, q: 'Quạt Cầu lông: cung bao nhiêu độ?', opts: ['25°', '90°', '45°'], ans: 1, reveal: .02, pad: .5, say: 'Ai chọn đúng?',
      tts: 'Đáp án B, chín mươi độ! Chọn A hay C là dính bẫy rồi.' },
    { type: 'quiz', keep: true, pre: true, q: 'Quạt Cầu lông: cung bao nhiêu độ?', opts: ['25°', '90°', '45°'], ans: 1, reveal: -1, pad: .8, say: '',
      notes: [[.06, 0, 'lấy luôn số %'], [.3, 2, 'nhân 180°']],
      rule: { t: .5, lines: ['Cả hình tròn: 360°', 'Số đo cung = 360° · f', 'f: tần số tương đối'] },
      tts: 'Hai mươi lăm là phần trăm, không phải số độ. Một trăm tám mươi độ chỉ là nửa hình tròn. Số đo cung bằng ba trăm sáu mươi độ nhân tần số tương đối.' },
    { type: 'chart', step: 'VẼ QUẠT', grow: [.02, .7], pad: .8, say: '',
      tts: 'Vẽ lần lượt từng hình quạt. Phần trăm càng lớn, hình quạt càng rộng.' },
    { type: 'chart', step: 'TÍNH CUNG', keep: true, grow: -1, hl: [.02, 1], deg: .55, pad: 1.2, say: 'Khớp luôn!', sayAt: .97,
      lines: [[.04, '360° · 25% = 90°'], [.6, '144° + 90° + 72° + 54° = 360°']], tick: [.95, 1],
      tts: 'Ba trăm sáu mươi độ nhân hai mươi lăm phần trăm, bằng chín mươi độ, đúng một góc vuông. Mẹo soát bài, các cung cộng lại đủ ba trăm sáu mươi độ.' },
    { type: 'quiz', step: 'THỬ SỨC', q: 'Quạt có cung 108° thì f bằng?', opts: ['108%', '30%', '60%'], cta: { t: .86, s: 'Comment đáp án nhé!' }, pad: 1.4, say: '',
      tts: 'Thử sức, một hình quạt có cung một trăm linh tám độ. Tần số tương đối là A, B hay C? Comment nhé!' }
  ]
};
