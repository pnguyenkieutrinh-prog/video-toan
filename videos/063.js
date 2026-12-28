// Series Viết đủ điểm – Tập 5: tìm giá trị nhỏ nhất, đủ ý dấu bằng.
// P = (x + 4)/√x, x > 0: P − 4 = (√x − 2)²/√x ≥ 0, dấu "=" khi x = 4. Thử sức (ghim): (x + 25)/√x -> 10 khi x = 25.
window.VIDEO = {
  tag: 'Viết đủ điểm_Tập 5',
  title: 'GTNN: thiếu dấu bằng',
  meta: { theme: 'dem', ground: 860, owl: 195, target: [26, 42] },
  scenes: [
    { type: 'solid', shape: 'none', center: true, fs: 50, step: 'BẪY',
      lines: [[-1, 'Chỉ viết P ≥ 4'], [-1, 'là CHƯA ĐỦ!'], [.5, 'Bài tìm giá trị nhỏ nhất']], lc: ['#FFFFFF', '#FFD45A', '#C7D2FE'],
      pad: .2, say: '',
      tts: 'Chỉ viết P lớn hơn hoặc bằng bốn là chưa đủ! Bài tìm giá trị nhỏ nhất còn thiếu một ý.' },
    { type: 'quiz', pre: true, top: { icon: 'cards', lines: ['P = \\frac{x + 4}{\\sqrt{x}} với x > 0'] },
      q: 'P nhỏ nhất khi x bằng?', opts: ['x = 2', 'x = 4'], ans: 1, optW: 330, reveal: .8, pad: .3, say: 'Chuẩn!', sayAt: .9,
      tts: 'P bằng x cộng bốn, trên căn x. P nhỏ nhất khi x bằng mấy? Bạn chọn A hay B? Đáp án B, x bằng bốn!' },
    { type: 'solid', shape: 'none', center: true, fs: 36, step: 'VIẾT CHUẨN',
      lines: [[.02, 'P − 4 = \\frac{(\\sqrt{x} − 2)²}{\\sqrt{x}} ≥ 0'], [.36, 'Dấu “=” khi \\sqrt{x} = 2'], [.58, 'x = 4 (thỏa mãn x > 0)'], [.78, 'GTNN của P là 4 khi x = 4']], tick: [.95, 3],
      pad: .5, say: '',
      tts: 'Xét hiệu P trừ bốn, ra bình phương trên căn x, không âm. Dấu bằng xảy ra khi căn x bằng hai, tức là x bằng bốn. Lúc này mới kết luận.' },
    { type: 'solid', shape: 'none', center: true, fs: 34, step: 'LƯU LẠI',
      lines: [[.02, '1. Chứng minh P ≥ một số'], [.3, '2. Chỉ ra dấu “=” khi x bằng mấy'], [.56, '3. Đối chiếu rồi mới kết luận']], lc: ['#FFD45A', '#FFD45A', '#FFD45A'],
      pad: 1.4, say: 'Lưu lại nha!', sayAt: .8,
      tts: 'Lưu lại ba ý: chứng minh P lớn hơn hoặc bằng một số, chỉ ra dấu bằng, đối chiếu điều kiện rồi mới kết luận nha!' }
  ]
};
