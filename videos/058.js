// Chữa đề cuối kì 1 Hà Nội 18/12/2026 – Bài II.1a: (x − 7)(2 + x/3) = 0. Khung ngắn (~30s).
// x − 7 = 0 -> x = 7; 2 + x/3 = 0 -> x/3 = −2 -> x = −6. Thử: (−13)·(2 − 2) = 0. Bẫy: chuyển vế quên đổi dấu ra x = 6.
window.VIDEO = {
  tag: 'Chữa đề cuối kì 1_Hà Nội 2026',
  title: 'Đề HN: phương trình tích',
  meta: { theme: 'show', ground: 860, target: [22, 40] },
  scenes: [
    { type: 'solid', shape: 'none', center: true, fs: 48, step: 'BẪY',
      lines: [[-1, '2 + \\frac{x}{3} = 0 ⇒ x = 6?'], [-1, 'SAI DẤU!'], [.45, 'Bài II.1a đề Hà Nội 18/12']], lc: ['#FFFFFF', '#FFD45A', '#C7D2FE'],
      pad: .2, say: '',
      tts: 'Hai cộng x phần ba bằng không, ra x bằng sáu là sai dấu! Câu này trong đề Hà Nội.' },
    { type: 'quiz', pre: true, top: { icon: 'cards', lines: ['Bài II.1a – đề Hà Nội 18/12', '(x − 7)(2 + \\frac{x}{3}) = 0'] },
      q: 'Nghiệm của phương trình?', opts: ['x = 7; x = 6', 'x = 7; x = −6'], ans: 1, optW: 330, reveal: .7, pad: .3, say: 'Chuẩn!', sayAt: .8,
      tts: 'Giải phương trình tích này. Đáp án B, x bằng bảy và x bằng âm sáu!' },
    { type: 'solid', shape: 'none', center: true, fs: 36, step: 'GIẢI',
      lines: [[.02, 'x − 7 = 0 ⇒ x = 7'], [.24, '2 + \\frac{x}{3} = 0 ⇒ \\frac{x}{3} = −2'], [.52, 'x = −6'], [.72, 'S = {7; −6}']], tick: [.93, 3],
      pad: .3, say: '',
      tts: 'Cho từng thừa số bằng không. x trừ bảy bằng không, x bằng bảy. x phần ba bằng âm hai, nên x bằng âm sáu.' },
    { type: 'solid', shape: 'none', center: true, fs: 34, step: 'LƯU LẠI',
      lines: [[.02, 'Tích = 0: một thừa số = 0'], [.28, 'Chuyển vế phải đổi dấu'], [.52, 'Thử lại: (−13) · 0 = 0']], lc: ['#FFD45A', '#FFD45A', '#FFD45A'],
      pad: 1.4, say: 'Lưu lại nha!', sayAt: .8,
      tts: 'Lưu lại: tích bằng không thì cho từng thừa số bằng không, chuyển vế nhớ đổi dấu, rồi thay lại để thử.' }
  ]
};
