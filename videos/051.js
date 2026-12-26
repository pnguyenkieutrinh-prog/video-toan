// Series Hình không gian – video tổng hợp (sau Tập 8): 6 công thức trụ – nón – cầu + 3 bẫy (SGK Toán 9 tập 2 bài 31, 32)
// Trụ: S_xq = 2πrh, V = πr²h. Nón: l² = r² + h², S_xq = πrl, V = 1/3 πr²h. Cầu: S = 4πR², V = 4/3 πR³.
// Thử sức (VD tr.99): nón r = 6, l = 10 -> S_xq = 60π (bẫy 48π = π·6·8 dùng h; 96π là thể tích).
window.VIDEO = {
  tag: 'Series Hình không gian_Tổng hợp',
  title: 'Trụ – nón – cầu: 6 công thức',
  meta: { theme: 'blue', ground: 860, target: [40, 70] },
  scenes: [
    { type: 'solid', shape: 'cyl', center: true, step: 'HÌNH TRỤ', draw: [.02, .3], lr: 'r', lh: 'h', hl: [.4, 'side'], fs: 36,
      lines: [[.42, 'S_{xq} = 2πrh'], [.72, 'V = πr²h']], pad: .3, say: '',
      tts: 'Hai ca mười hai ơi, lưu lại liền! Hình trụ: diện tích xung quanh bằng hai pi r h, thể tích bằng pi r bình phương h.' },
    { type: 'solid', shape: 'cone', center: true, step: 'HÌNH NÓN', draw: [.02, .25], lr: 'r', lh: 'h', ll: 'l', hl: [.3, 'tri'], fs: 29,
      lines: [[.3, 'l² = r² + h²'], [.56, 'S_{xq} = πrl'], [.78, 'V = \\frac{1}{3}πr²h']], pad: .3, say: '',
      tts: 'Hình nón có đường sinh l, l bình phương bằng r bình phương cộng h bình phương. Xung quanh pi r l, thể tích một phần ba pi r bình phương h.' },
    { type: 'solid', shape: 'ball', center: true, step: 'HÌNH CẦU', draw: [.02, .35], lr: 'R', hl: [.42, 'surf'], fs: 36,
      lines: [[.42, 'S = 4πR²'], [.7, 'V = \\frac{4}{3}πR³']], pad: .3, say: '',
      tts: 'Hình cầu bán kính R: diện tích mặt cầu bằng bốn pi R bình phương, thể tích bằng bốn phần ba pi R mũ ba.' },
    { type: 'solid', shape: 'none', center: true, step: '3 BẪY',
      lines: [[.04, 'Cho đường kính: r = d : 2'], [.36, 'Nón: l là đường sinh ≠ h'], [.7, '1 m³ = 1000 dm³ = 1000 lít']], pad: .5, say: '',
      tts: 'Ba bẫy hay gặp: cho đường kính thì chia đôi mới ra bán kính. Nón đừng nhầm đường sinh với chiều cao. Một mét khối bằng một nghìn lít.' },
    { type: 'quiz', step: 'THỬ SỨC', top: { icon: 'cone', lines: ['Hình nón', 'bán kính đáy 6 cm, đường sinh 10 cm'] }, q: 'Diện tích xung quanh (cm²)?', opts: ['48π', '96π', '60π'], cta: { t: .86, s: 'Comment đáp án nhé!' }, pad: 1.4, say: '',
      tts: 'Thử sức: hình nón bán kính đáy sáu, đường sinh mười. Diện tích xung quanh là A, B hay C? Comment nhé!' }
  ]
};
