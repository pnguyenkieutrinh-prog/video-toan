// Series Thống kê – Xác suất – Tập 9 (kiểu Đố nhanh, tập cuối): ước lượng xác suất bằng tần số tương đối
// SGK Toán 9 KNTT tập 2, bài 23 tr.39: "Tần số tương đối của một giá trị là ước lượng cho xác suất xuất hiện giá trị đó"; HĐ quay tấm bìa 3 hình quạt.
// Quay 50 lần: Xanh 15, Đỏ 20, Vàng 15 -> f(Đỏ) = 20/50 · 100% = 40%. Bẫy 1/3 (coi 3 màu đồng khả năng, nhưng hình quạt không chắc bằng nhau), 20% (lấy luôn tần số).
// Thử sức: quay thêm 50 lần, đỏ thêm 22 lần -> (20 + 22)/100 = 42% (bẫy 44% = 22/50, 22%).
window.VIDEO = {
  tag: 'Series Thống kê – Xác suất_Tập 9',
  title: 'Đố nhanh: ước lượng xác suất',
  meta: { theme: 'show', ground: 860, target: [38, 65] },
  data: { label: 'Màu', head: 'Quay 50 lần', hw: 150, vals: ['Xanh', 'Đỏ', 'Vàng'], freq: [15, 20, 15], row2: 'Số lần' },
  scenes: [
    { type: 'quiz', pre: true, q: 'Ước lượng xác suất chỉ vào màu Đỏ?', opts: ['\\frac{1}{3}', '40%', '20%'], ans: 1, count: [.76, 1.04], pad: .7, say: '',
      tts: 'Đố nhanh! Quay tấm bìa năm mươi lần, ước lượng xác suất mũi tên chỉ vào màu đỏ là bao nhiêu? Ba, hai, một!' },
    { type: 'quiz', keep: true, pre: true, q: 'Ước lượng xác suất chỉ vào màu Đỏ?', opts: ['\\frac{1}{3}', '40%', '20%'], ans: 1, reveal: .02, pad: .5, say: 'Ai chọn đúng?',
      tts: 'Đáp án B, bốn mươi phần trăm! Chọn A hay C là dính bẫy.' },
    { type: 'quiz', keep: true, pre: true, q: 'Ước lượng xác suất chỉ vào màu Đỏ?', opts: ['\\frac{1}{3}', '40%', '20%'], ans: 1, reveal: -1, pad: .8, say: '',
      notes: [[.04, 0, 'quạt chưa chắc bằng nhau'], [.42, 2, 'là số lần']],
      rule: { t: .62, lines: ['Tần số tương đối f', 'là ước lượng cho xác suất', 'f = \\frac{m}{n} · 100%'] },
      tts: 'Ba hình quạt chưa chắc bằng nhau nên không chia đều được. Hai mươi chỉ là số lần. Tần số tương đối là ước lượng cho xác suất.' },
    { type: 'chart', step: 'KẾT QUẢ', grow: [.02, .55], pad: .8, say: '',
      tts: 'Biểu đồ kết quả năm mươi lần quay. Màu đỏ xuất hiện nhiều nhất, hai mươi lần.' },
    { type: 'chart', step: 'TÍNH f', keep: true, grow: -1, hl: [.02, 1], pct: .55, pad: 1.2, say: 'Khớp luôn!', sayAt: .97,
      lines: [[.05, 'f = \\frac{20}{50} · 100% = 40%'], [.7, 'P(Đỏ) ≈ 40%']], tick: [.94, 1],
      tts: 'Hai mươi phần năm mươi nhân một trăm phần trăm, bằng bốn mươi phần trăm. Vậy xác suất chỉ vào màu đỏ khoảng bốn mươi phần trăm.' },
    { type: 'quiz', step: 'THỬ SỨC', q: 'Quay thêm 50 lần, Đỏ thêm 22 lần?', opts: ['44%', '42%', '22%'], cta: { t: .86, s: 'Comment đáp án nhé!' }, pad: 1.4, say: '',
      tts: 'Thử sức, quay thêm năm mươi lần, màu đỏ thêm hai mươi hai lần. Ước lượng mới là A, B hay C? Comment nhé!' }
  ]
};
