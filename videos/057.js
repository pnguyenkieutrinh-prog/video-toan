// Chữa đề cuối kì 1 Hà Nội 18/12/2026 – Bài III: bồn hoa hình tròn R = 2 m, π ≈ 3,14, 150 nghìn/m². Khung ngắn (~30s).
// C = 2πR ≈ 12,56 m; S = πR² ≈ 12,56 m² (cùng số, khác đơn vị); tiền = 12,56 · 150 = 1 884 nghìn = 1 884 000 đồng.
// Bẫy: ghi 1 884 đồng (quên đơn vị nghìn).
window.VIDEO = {
  tag: 'Chữa đề cuối kì 1_Hà Nội 2026',
  title: 'Đề HN: bồn hoa hình tròn',
  meta: { theme: 'show', ground: 860, target: [22, 40] },
  scenes: [
    { type: 'solid', shape: 'none', center: true, fs: 44, step: 'BẪY',
      lines: [[-1, 'Chu vi = Diện tích = 12,56?'], [-1, 'Khác đơn vị!'], [.45, 'Bài III đề Hà Nội 18/12']], lc: ['#FFFFFF', '#FFD45A', '#C7D2FE'],
      pad: .2, say: '',
      tts: 'Chu vi và diện tích bồn hoa cùng ra mười hai phẩy năm sáu, nhưng khác đơn vị! Câu bồn hoa đề Hà Nội.' },
    { type: 'quiz', pre: true, top: { icon: 'cards', lines: ['Bồn hoa tròn bán kính 2 m, π ≈ 3,14', 'Trồng hoa: 150 nghìn đồng/m²'] },
      q: 'Tiền trồng một bồn hoa?', opts: ['1 884 đồng', '1 884 000 đồng'], ans: 1, optW: 330, reveal: .74, pad: .3, say: 'Chuẩn!', sayAt: .82,
      tts: 'Bồn hoa tròn bán kính hai mét, mỗi mét vuông trồng hết một trăm năm mươi nghìn. Tốn bao nhiêu tiền? Đáp án B, một triệu tám trăm tám mươi tư nghìn!' },
    { type: 'solid', shape: 'none', center: true, fs: 32, step: 'GIẢI',
      lines: [[.02, 'C = 2πR ≈ 2 · 3,14 · 2 = 12,56 m'], [.24, 'S = πR² ≈ 3,14 · 2² = 12,56 m²'], [.5, '12,56 · 150 = 1 884 nghìn'], [.74, '= 1 884 000 đồng']], tick: [.93, 3],
      pad: .3, say: '',
      tts: 'Chu vi khoảng mười hai phẩy năm sáu mét. Diện tích khoảng mười hai phẩy năm sáu mét vuông. Nhân một trăm năm mươi, ra một triệu tám trăm tám mươi tư nghìn.' },
    { type: 'solid', shape: 'none', center: true, fs: 34, step: 'LƯU LẠI',
      lines: [[.02, 'Chu vi 2πR: đơn vị m'], [.28, 'Diện tích πR²: đơn vị m²'], [.52, 'Giá theo nghìn: nhân 1000']], lc: ['#FFD45A', '#FFD45A', '#FFD45A'],
      pad: 1.4, say: 'Lưu lại nha!', sayAt: .8,
      tts: 'Lưu lại: chu vi tính bằng mét, diện tích tính bằng mét vuông, giá cho theo nghìn thì đổi ra đồng cho đủ ba số không.' }
  ]
};
