// Chữa đề cuối kì 1 Hà Nội 18/12/2026 – Bài II.2 (lập hệ, vượt mức %), khung ngắn giữ chân (~30s).
// Kế hoạch: tổ I x, tổ II y sản phẩm (x, y nguyên dương, < 200). x + y = 200; làm được 1,1x + 1,15y = 200 + 24 = 224 (hay 0,1x + 0,15y = 24).
// -> 0,05y = 224 − 220 = 4 -> y = 80, x = 120. Thử: 132 + 92 = 224. Bẫy: 1,1x + 1,15y = 24 (quên cộng 200).
window.VIDEO = {
  tag: 'Chữa đề cuối kì 1_Hà Nội 2026',
  title: 'Đề HN: vượt mức 24 sản phẩm',
  meta: { theme: 'show', ground: 860, target: [22, 40] },
  scenes: [
    { type: 'solid', shape: 'none', center: true, fs: 52, step: 'BẪY',
      lines: [[-1, '1,1x + 1,15y = 24'], [-1, 'là SAI!'], [.45, 'Đề cuối kì 1 Hà Nội 18/12']], lc: ['#FFFFFF', '#FFD45A', '#C7D2FE'],
      pad: .2, say: '',
      tts: 'Viết một phẩy một x cộng một phẩy mười lăm y bằng hai mươi tư là sai! Câu này trong đề Hà Nội.' },
    { type: 'quiz', pre: true, top: { icon: 'cards', lines: ['2 tổ phải làm 200 sp, đã vượt 24 sp', 'x, y: kế hoạch tổ I, II; vượt 10%, 15%'] },
      q: 'Phương trình thứ hai là?', opts: ['1,1x + 1,15y = 224', '1,1x + 1,15y = 24'], ans: 0, optW: 330, reveal: .74, pad: .3, say: 'Chuẩn!', sayAt: .82,
      tts: 'Hai tổ phải làm hai trăm sản phẩm, vượt mức tổng cộng hai mươi tư. Phương trình nào đúng? Đáp án A, bằng hai trăm hai mươi tư!' },
    { type: 'solid', shape: 'none', center: true, fs: 36, step: 'GIẢI',
      lines: [[.02, 'x + y = 200'], [.2, '1,1x + 1,15y = 224'], [.5, '0,05y = 224 − 220 = 4'], [.74, 'y = 80; x = 120']], tick: [.93, 3],
      pad: .3, say: '',
      tts: 'Vượt mười phần trăm thì làm được một phẩy một x. Tổng làm được là hai trăm cộng hai mươi tư. Giải ra tổ hai tám mươi, tổ một trăm hai mươi.' },
    { type: 'solid', shape: 'none', center: true, fs: 34, step: 'LƯU LẠI',
      lines: [[.02, 'Vượt 10%: làm được 1,1x'], [.28, 'Tổng làm được = 200 + 24'], [.52, 'Hoặc: 0,1x + 0,15y = 24']], lc: ['#FFD45A', '#FFD45A', '#FFD45A'],
      pad: 1.4, say: 'Lưu lại nha!', sayAt: .8,
      tts: 'Lưu lại: phần vượt thì bằng hai mươi tư, còn cả phần làm được thì bằng hai trăm hai mươi tư.' }
  ]
};
