// Series Thống kê – Xác suất – Tập 1 (kiểu Đố nhanh): tần số tương đối
// Bảng tần số điểm: 5,6,7,8,9,10 có tần số 1,3,5,6,3,2 -> cỡ mẫu n = 20.
// f = m/n · 100% (SGK Toán 9 KNTT tập 2, bài 23 tr.38): 5%, 15%, 25%, 30%, 15%, 10% (tổng 100%). Điểm 8: 6/20 · 100% = 30%.
// Thử sức: thêm 5 bạn điểm 8 -> n = 25, m = 11 -> 11/25 · 100% = 44% (bẫy: 11/20 = 55%).
window.VIDEO = {
  tag: 'Series Thống kê – Xác suất_Tập 1',
  title: 'Đố nhanh: tần số tương đối',
  meta: { theme: 'show', ground: 860, target: [38, 65] },
  data: { label: 'Điểm', vals: [5, 6, 7, 8, 9, 10], freq: [1, 3, 5, 6, 3, 2] },
  scenes: [
    { type: 'quiz', pre: true, q: 'Tần số tương đối của điểm 8 là?', opts: ['6', '6%', '30%'], ans: 2, count: [.74, 1.04], pad: .7, say: '',
      tts: 'Đố nhanh! Tần số tương đối của điểm tám là bao nhiêu? Ba, hai, một!' },
    { type: 'quiz', keep: true, pre: true, q: 'Tần số tương đối của điểm 8 là?', opts: ['6', '6%', '30%'], ans: 2, reveal: .02, pad: .5, say: 'Ai chọn đúng?',
      tts: 'Đáp án C, ba mươi phần trăm! Chọn A hay B là dính bẫy rồi.' },
    { type: 'quiz', keep: true, pre: true, q: 'Tần số tương đối của điểm 8 là?', opts: ['6', '6%', '30%'], ans: 2, reveal: -1, pad: .7, say: '',
      notes: [[.08, 0, 'là tần số'], [.3, 1, 'thêm % vào tần số']],
      rule: { t: .5, lines: ['Tần số m: số lần xuất hiện', 'f = \\frac{m}{n} · 100%', 'n: cỡ mẫu'] },
      tts: 'Sáu chỉ là tần số, số lần xuất hiện. Muốn có tần số tương đối, phải chia cho cỡ mẫu, rồi nhân một trăm phần trăm.' },
    { type: 'chart', step: 'CỠ MẪU', grow: [.02, .72], pad: .9, say: '',
      tts: 'Cộng hết các tần số, được cỡ mẫu bằng hai mươi.' },
    { type: 'chart', step: 'TÍNH f', keep: true, grow: -1, hl: [.02, 3], pct: .56, pad: 1.2, cheer: .96, say: 'Khớp luôn!', sayAt: .97,
      lines: [[.04, 'f = \\frac{6}{20} · 100% = 30%'], [.62, '5 + 15 + 25 + 30 + 15 + 10 = 100%']], tick: [.95, 1],
      tts: 'Sáu phần hai mươi nhân một trăm phần trăm, bằng ba mươi phần trăm. Mẹo soát bài, cả hàng cộng lại đúng một trăm phần trăm.' },
    { type: 'quiz', step: 'THỬ SỨC', q: 'Thêm 5 bạn điểm 8, f của điểm 8?', opts: ['55%', '44%', '30%'], bump: [.12, 3, 11], cta: { t: .86, s: 'Comment đáp án nhé!' }, pad: 1.4, say: '',
      tts: 'Thử sức, thêm năm bạn cùng được điểm tám, tần số tương đối của điểm tám là A, B hay C? Comment nhé!' }
  ]
};
