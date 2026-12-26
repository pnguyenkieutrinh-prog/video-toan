// Chữa đề cuối kì 1 Hà Nội 18/12/2026 – Bài I.3, BẢN NGẮN theo khung giữ chân mới (~30s): giây đầu nói bẫy, lật đáp án trước giây 10, cuối có 3 dòng đáng lưu.
// A·B = 2(x − 2)/(x − 1) = (x − 2)/(x + 2) -> (x − 2)[2/(x − 1) − 1/(x + 2)] = 0 -> x = 2 (nhận), x = −5 (loại vì x > 0).
window.VIDEO = {
  tag: 'Chữa đề cuối kì 1_Hà Nội 2026',
  title: 'Đề HN: đừng chia cho x − 2!',
  meta: { theme: 'show', ground: 860, target: [22, 40] },
  scenes: [
    { type: 'solid', shape: 'none', center: true, fs: 56, step: 'BẪY',
      lines: [[-1, 'Chia cho x − 2'], [-1, 'là MẤT NGHIỆM!'], [.45, 'Đề cuối kì 1 Hà Nội 18/12']], lc: ['#FFFFFF', '#FFD45A', '#C7D2FE'],
      pad: .2, say: '',
      tts: 'Chia hai vế cho x trừ hai là mất nghiệm! Câu này nằm trong đề cuối kì một Hà Nội.' },
    { type: 'quiz', pre: true, top: { icon: 'cards', lines: ['Bài I.3 – đề Hà Nội 18/12', 'A·B = \\frac{2(x − 2)}{x − 1}, với x > 0, x ≠ 1'] },
      q: 'Tìm x để A·B = \\frac{x − 2}{x + 2}', opts: ['x = 2', 'Không có x'], ans: 0, reveal: .72, pad: .3, say: 'Chuẩn!', sayAt: .8,
      tts: 'Tìm x để A nhân B bằng x trừ hai trên x cộng hai. Bạn chọn A hay B? Đáp án A, x bằng hai!' },
    { type: 'solid', shape: 'none', center: true, fs: 34, step: 'GIẢI',
      lines: [[.02, '(x − 2)(\\frac{2}{x − 1} − \\frac{1}{x + 2}) = 0'], [.42, 'x − 2 = 0 ⇒ x = 2 (nhận)'], [.68, 'x = −5 (loại vì x > 0)']], tick: [.92, 1],
      pad: .3, say: '',
      tts: 'Đừng chia. Chuyển vế, đặt x trừ hai ra ngoài. Được x bằng hai, nhận. x bằng âm năm, loại vì x phải dương.' },
    { type: 'solid', shape: 'none', center: true, fs: 34, step: 'LƯU LẠI',
      lines: [[.02, 'Đừng chia cho biểu thức chứa x'], [.28, 'Chuyển vế, đặt nhân tử chung'], [.52, 'Cuối cùng đối chiếu điều kiện']], lc: ['#FFD45A', '#FFD45A', '#FFD45A'],
      pad: 1.4, say: 'Lưu lại nha!', sayAt: .8,
      tts: 'Lưu lại ba bước này trước khi thi. Câu tiếp theo của đề, xem ở video sau nhé!' }
  ]
};
