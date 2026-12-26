// Chữa đề cuối kì 1 Hà Nội 18/12/2026 – Bài V (0,5 điểm): máy tính, ba lô, vở tặng, giới hạn 5%. Khung ngắn (~30s).
// x máy tính (600 nghìn, tặng 2 vở), y ba lô (200 nghìn, tặng 1 vở), x, y nguyên dương. Tiêu hết 3 triệu: 600x + 200y = 3000 -> y = 15 − 3x.
// Số vở 2x + y = 15 − x; giá trị quà 12(15 − x) ≤ 5% · 3000 = 150 -> x ≥ 2,5 -> x ≥ 3. Nhiều vở nhất khi x nhỏ nhất: x = 3, y = 6, 12 quyển (144 ≤ 150).
// Bẫy: x = 1, y = 12 được 14 vở nhưng quà 168 nghìn > 150 nghìn.
window.VIDEO = {
  tag: 'Chữa đề cuối kì 1_Hà Nội 2026',
  title: 'Đề HN: câu cuối 0,5 điểm',
  meta: { theme: 'show', ground: 860, target: [22, 40] },
  scenes: [
    { type: 'solid', shape: 'none', center: true, fs: 48, step: 'BẪY',
      lines: [[-1, '1 máy tính, 12 ba lô'], [-1, 'là SAI!'], [.45, 'Câu cuối đề Hà Nội 18/12']], lc: ['#FFFFFF', '#FFD45A', '#C7D2FE'],
      pad: .2, say: '',
      tts: 'Mua một máy tính, mười hai ba lô để được nhiều vở nhất là sai! Câu cuối đề Hà Nội nè.' },
    { type: 'quiz', pre: true, top: { icon: 'cards', lines: ['Máy tính 600k tặng 2 vở', 'Ba lô 200k tặng 1 vở; vở giá 12k', 'Tiêu hết 3 triệu, quà ≤ 5%'] },
      q: 'Mua sao cho nhiều vở nhất?', opts: ['1 máy tính, 12 ba lô', '3 máy tính, 6 ba lô'], ans: 1, optW: 330, reveal: .78, pad: .3, say: 'Chuẩn!', sayAt: .86,
      tts: 'Tiêu hết ba triệu, quà không quá năm phần trăm. Mua sao cho nhiều vở nhất? Đáp án B, ba máy tính, sáu ba lô!' },
    { type: 'solid', shape: 'none', center: true, fs: 34, step: 'GIẢI',
      lines: [[.02, '600x + 200y = 3000'], [.2, 'Số vở: 2x + y = 15 − x'], [.45, '12(15 − x) ≤ 150 ⇒ x ≥ 2,5'], [.74, 'x = 3; y = 6; 12 quyển']], tick: [.93, 3],
      pad: .3, say: '',
      tts: 'Số vở là mười lăm trừ x. Quà không quá một trăm năm mươi nghìn nên x ít nhất là ba. Vậy mua ba máy tính, sáu ba lô.' },
    { type: 'solid', shape: 'none', center: true, fs: 32, step: 'LƯU LẠI',
      lines: [[.02, '1 máy tính: 14 vở = 168k'], [.28, '168k vượt 5% = 150k'], [.52, 'Luôn thử lại điều kiện!']], lc: ['#FFD45A', '#FFD45A', '#FFD45A'],
      pad: 1.4, say: 'Lưu lại nha!', sayAt: .8,
      tts: 'Lưu lại: mua một máy tính được mười bốn vở, nhưng quà một trăm sáu mươi tám nghìn, vượt năm phần trăm. Luôn thử lại điều kiện nha!' }
  ]
};
