// Series Thống kê – Xác suất – Tập 3 (kiểu Đố nhanh): bảng tần số ghép nhóm
// SGK Toán 9 KNTT tập 2, bài 24 tr.46–49: tần số của nhóm [a; b) là số giá trị lớn hơn hoặc bằng a và nhỏ hơn b;
// biểu đồ tần số tương đối ghép nhóm dạng cột: các cột liền nhau (tr.49).
// Chiều cao lớp 9C: [150;155) 6, [155;160) 12, [160;165) 15, [165;170) 7 -> n = 40; f = 15%, 30%, 37,5%, 17,5% (tổng 100%).
// 160 cm thuộc [160; 165). Thử sức: từ 160 cm trở lên = (15 + 7)/40 = 55% (bẫy 37,5% chỉ 1 nhóm, 17,5%).
window.VIDEO = {
  tag: 'Series Thống kê – Xác suất_Tập 3',
  title: 'Đố nhanh: bảng ghép nhóm',
  meta: { theme: 'show', ground: 860, target: [38, 65] },
  data: { label: 'Chiều cao (cm)', head: 'Nhóm', hw: 92, vsize: 24,
    vals: ['[150;155)', '[155;160)', '[160;165)', '[165;170)'], freq: [6, 12, 15, 7], edges: [150, 155, 160, 165, 170] },
  scenes: [
    { type: 'quiz', pre: true, q: 'Bạn cao đúng 160 cm thuộc nhóm nào?', opts: ['[155; 160)', '[160; 165)', 'Cả hai'], ans: 1, optW: 200, count: [.76, 1.04], pad: .7, say: '',
      tts: 'Đố nhanh! Bạn cao đúng một trăm sáu mươi xăng ti mét được đếm vào nhóm nào? Ba, hai, một!' },
    { type: 'quiz', keep: true, pre: true, q: 'Bạn cao đúng 160 cm thuộc nhóm nào?', opts: ['[155; 160)', '[160; 165)', 'Cả hai'], ans: 1, optW: 200, reveal: .02, pad: .5, say: 'Ai chọn đúng?',
      tts: 'Đáp án B, nhóm từ một trăm sáu mươi đến dưới một trăm sáu mươi lăm!' },
    { type: 'quiz', keep: true, pre: true, q: 'Bạn cao đúng 160 cm thuộc nhóm nào?', opts: ['[155; 160)', '[160; 165)', 'Cả hai'], ans: 1, optW: 200, reveal: -1, pad: .8, say: '',
      notes: [[.04, 0, 'dưới 160'], [.26, 2, 'đếm 2 lần']],
      rule: { t: .5, lines: ['Nhóm [a; b) gồm các số', 'lớn hơn hoặc bằng a', 'và nhỏ hơn b'] },
      tts: 'Nhóm đầu chỉ lấy số nhỏ hơn một trăm sáu mươi. Mỗi bạn chỉ đếm một lần. Nhóm a đến b gồm số lớn hơn hoặc bằng a, nhỏ hơn b.' },
    { type: 'chart', step: 'CỠ MẪU', grow: [.02, .66], pad: .9, say: '',
      tts: 'Biểu đồ ghép nhóm có các cột liền nhau. Cộng các tần số, được cỡ mẫu bốn mươi.' },
    { type: 'chart', step: 'TÍNH f', keep: true, grow: -1, hl: [.02, 2], pct: .5, pad: 1.2, say: 'Khớp luôn!', sayAt: .97,
      lines: [[.1, 'f = \\frac{15}{40} · 100% = 37,5%'], [.72, '15 + 30 + 37,5 + 17,5 = 100%']], tick: [.95, 1],
      tts: 'Nhóm đông nhất có mười lăm bạn. Mười lăm phần bốn mươi nhân một trăm phần trăm, bằng ba mươi bảy phẩy năm phần trăm. Cộng lại đủ một trăm phần trăm.' },
    { type: 'quiz', step: 'THỬ SỨC', q: 'Tỉ lệ bạn cao từ 160 cm trở lên?', opts: ['37,5%', '55%', '17,5%'], cta: { t: .86, s: 'Comment đáp án nhé!' }, pad: 1.4, say: '',
      tts: 'Thử sức, tỉ lệ các bạn cao từ một trăm sáu mươi xăng ti mét trở lên là A, B hay C? Comment nhé!' }
  ]
};
