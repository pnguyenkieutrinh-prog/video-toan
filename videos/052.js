// Chữa đề cuối kì 1 Toán 9 Sở GD&ĐT Hà Nội, ngày 18/12/2026 – Bài I.3 (kiểu Đố nhanh)
// A = (x − 2)/√x, B = 1/(√x + 1) + 1/(√x − 1) = 2√x/(x − 1), x > 0, x ≠ 1. Tìm x để A·B = (x − 2)/(x + 2).
// A·B = 2(x − 2)/(x − 1) -> (x − 2)[2/(x − 1) − 1/(x + 2)] = 0 -> x = 2 (thỏa mãn) hoặc 2(x + 2) = x − 1 -> x = −5 (loại vì x > 0). Đáp số x = 2.
// Bẫy: chia hai vế cho x − 2 (mất x = 2, kết luận "không có x"); quên đối chiếu x > 0 (giữ x = −5).
// Thử sức (Bài II.1b cùng đề): (x − 1)² < x(x + 3) + 16 -> −5x < 15 -> x > −3 (bẫy quên đổi chiều: x < −3).
const TOP = { icon: 'cards', lines: ['Đề cuối kì 1 Hà Nội 18/12', 'A·B = \\frac{2(x − 2)}{x − 1}, với x > 0, x ≠ 1'] };
const Q = 'Tìm x để A·B = \\frac{x − 2}{x + 2}', O = ['x = 2', 'Không có x', 'x = 2; x = −5'];
window.VIDEO = {
  tag: 'Chữa đề cuối kì 1_Hà Nội 2026',
  title: 'Đề HN: đừng chia cho x − 2!',
  meta: { theme: 'show', ground: 860, target: [38, 65] },
  scenes: [
    { type: 'quiz', pre: true, top: TOP, q: Q, opts: O, ans: 0, count: [.78, 1.04], pad: .7, say: '',
      tts: 'Đố nhanh, câu trong đề cuối kì một Hà Nội! A nhân B bằng x trừ hai trên x cộng hai. Tìm x. Ba, hai, một!' },
    { type: 'quiz', keep: true, pre: true, top: TOP, q: Q, opts: O, ans: 0, reveal: .02, pad: .35, say: 'Ai chọn đúng?',
      tts: 'Đáp án A, x bằng hai! Chọn B hay C là dính bẫy rồi.' },
    { type: 'quiz', keep: true, pre: true, top: TOP, q: Q, opts: O, ans: 0, reveal: -1, pad: .4, say: '',
      notes: [[.04, 1, 'chia x − 2'], [.36, 2, 'quên x > 0']],
      rule: { t: .6, lines: ['Đừng chia cho biểu thức chứa x', 'Chuyển vế, đặt nhân tử chung', 'Cuối cùng đối chiếu điều kiện'] },
      tts: 'B chia hai vế cho x trừ hai nên mất nghiệm. C quên điều kiện x lớn hơn không. Đừng chia, hãy chuyển vế rồi đặt nhân tử chung.' },
    { type: 'solid', shape: 'none', step: 'CHUYỂN VẾ',
      lines: [[.02, '\\frac{2(x − 2)}{x − 1} = \\frac{x − 2}{x + 2}'], [.3, '\\frac{2(x − 2)}{x − 1} − \\frac{x − 2}{x + 2} = 0'], [.62, '(x − 2)(\\frac{2}{x − 1} − \\frac{1}{x + 2}) = 0']],
      pad: .4, say: '',
      tts: 'Chuyển hết sang một vế cho bằng không. Hai phân thức có chung x trừ hai, đặt x trừ hai làm nhân tử chung.' },
    { type: 'solid', shape: 'none', step: 'GIẢI',
      lines: [[.02, '(x − 2)(\\frac{2}{x − 1} − \\frac{1}{x + 2}) = 0'], [.1, 'x − 2 = 0 ⇒ x = 2 (thỏa mãn)'], [.4, '2(x + 2) = x − 1 ⇒ x = −5 (loại)'], [.82, 'Vậy x = 2']], tick: [.92, 3],
      pad: 1.2, say: 'Chuẩn!', sayAt: .97,
      tts: 'x trừ hai bằng không cho x bằng hai, thỏa mãn. Ngoặc còn lại cho x bằng âm năm, loại vì x phải dương. Vậy x bằng hai.' },
    { type: 'quiz', step: 'THỬ SỨC', top: { icon: 'cards', lines: ['Cũng đề này, Bài II.1b', 'Giải: (x − 1)² < x(x + 3) + 16'] }, q: 'Nghiệm của bất phương trình?', opts: ['x < −3', 'x > −3', 'x > 3'], cta: { t: .86, s: 'Comment đáp án nhé!' }, pad: 1.4, say: '',
      tts: 'Thử sức, cũng đề này: giải bất phương trình x trừ một bình phương nhỏ hơn x nhân x cộng ba, cộng mười sáu. A, B hay C? Comment nhé!' }
  ]
};
