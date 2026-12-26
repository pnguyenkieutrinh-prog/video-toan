// Chữa đề cuối kì 1 Hà Nội 18/12/2026 – Bài II.1b, khung ngắn giữ chân (~30s).
// (x − 1)² < x(x + 3) + 16 -> x² − 2x + 1 < x² + 3x + 16 -> −5x < 15 -> x > −3 (chia cho −5 phải đổi chiều). Thử x = 0: 1 < 16 đúng; x = −4: 25 < 20 sai.
window.VIDEO = {
  tag: 'Chữa đề cuối kì 1_Hà Nội 2026',
  title: 'Đề HN: chia số âm, đổi chiều!',
  meta: { theme: 'show', ground: 860, target: [22, 40] },
  scenes: [
    { type: 'solid', shape: 'none', center: true, fs: 56, step: 'BẪY',
      lines: [[-1, 'Chia cho số âm'], [-1, 'phải ĐỔI CHIỀU!'], [.45, 'Đề cuối kì 1 Hà Nội 18/12']], lc: ['#FFFFFF', '#FFD45A', '#C7D2FE'],
      pad: .2, say: '',
      tts: 'Chia cho số âm mà quên đổi chiều là mất điểm! Câu này nằm trong đề cuối kì một Hà Nội.' },
    { type: 'quiz', pre: true, top: { icon: 'cards', lines: ['Bài II.1b – đề Hà Nội 18/12', 'Giải bất phương trình'] },
      q: '(x − 1)² < x(x + 3) + 16', opts: ['x > −3', 'x < −3'], ans: 0, reveal: .72, pad: .3, say: 'Chuẩn!', sayAt: .8,
      tts: 'x trừ một bình phương nhỏ hơn x nhân x cộng ba, cộng mười sáu. Bạn chọn A hay B? Đáp án A, x lớn hơn âm ba!' },
    { type: 'solid', shape: 'none', center: true, fs: 36, step: 'GIẢI',
      lines: [[.02, 'x² − 2x + 1 < x² + 3x + 16'], [.36, '−5x < 15'], [.62, 'x > −3 (đổi chiều)']], tick: [.92, 2],
      pad: .3, say: '',
      tts: 'Khai triển, x bình phương triệt tiêu, còn âm năm x nhỏ hơn mười lăm. Chia cho âm năm, đổi chiều: x lớn hơn âm ba.' },
    { type: 'solid', shape: 'none', center: true, fs: 34, step: 'LƯU LẠI',
      lines: [[.02, 'Nhân, chia số âm: ĐỔI chiều'], [.28, 'Nhân, chia số dương: giữ chiều'], [.52, 'Thử lại một số cho chắc']], lc: ['#FFD45A', '#FFD45A', '#FFD45A'],
      pad: 1.4, say: 'Lưu lại nha!', sayAt: .8,
      tts: 'Lưu lại quy tắc này trước khi thi. Thử x bằng không: một nhỏ hơn mười sáu, đúng rồi!' }
  ]
};
