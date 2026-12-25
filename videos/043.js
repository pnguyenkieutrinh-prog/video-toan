// Series Hình không gian – Tập 1 (kiểu Đố nhanh, nền bản vẽ kỹ thuật): thể tích hình trụ, bẫy lấy đường kính làm bán kính
// SGK Toán 9 KNTT tập 2, bài 31 tr.95–96: V = S_đáy · h = πr²h; S_xq = 2πrh; VD tr.96 thùng rác r = 11, h = 30.
// Thùng d = 20 cm, h = 30 cm -> r = 10, V = π·10²·30 = 3000π cm³. Bẫy 12000π (lấy r = 20), 600π (= 2πrh, là S_xq).
// Thử sức: d = 10 cm, h = 20 cm -> V = π·5²·20 = 500π (bẫy 2000π lấy r = 10, 200π = S_xq).
const Q = 'Thể tích thùng nước (cm³)?', O = ['12000π', '3000π', '600π'];
const TOP = { icon: 'cyl', lines: ['Thùng nước hình trụ', 'đường kính đáy 20 cm, cao 30 cm'] };
window.VIDEO = {
  tag: 'Series Hình không gian_Tập 1',
  title: 'Đố nhanh: thể tích hình trụ',
  meta: { theme: 'blue', ground: 860, target: [38, 65] },
  scenes: [
    { type: 'quiz', pre: true, top: TOP, q: Q, opts: O, ans: 1, count: [.76, 1.04], pad: .7, say: '',
      tts: 'Đố nhanh! Thùng nước hình trụ, đường kính đáy hai mươi xăng ti mét, cao ba mươi. Thể tích là bao nhiêu? Ba, hai, một!' },
    { type: 'quiz', keep: true, pre: true, top: TOP, q: Q, opts: O, ans: 1, reveal: .02, pad: .35, say: 'Ai chọn đúng?',
      tts: 'Đáp án B, ba nghìn pi xăng ti mét khối! Chọn A hay C là dính bẫy.' },
    { type: 'quiz', keep: true, pre: true, top: TOP, q: Q, opts: O, ans: 1, reveal: -1, pad: .4, say: '',
      notes: [[.04, 0, 'lấy d làm r'], [.36, 2, 'là diện tích xq']],
      rule: { t: .6, lines: ['Hình trụ: r = d : 2', 'V = πr²h', 'S_{xq} = 2πrh'] },
      tts: 'A lấy đường kính làm bán kính. C là diện tích xung quanh. Nhớ: bán kính bằng nửa đường kính, thể tích bằng pi r bình phương h.' },
    { type: 'solid', shape: 'cyl', step: 'VẼ HÌNH', draw: [.02, .7], lr: 'r = 10 cm', lh: 'h = 30 cm', pad: .4, say: '',
      tts: 'Vẽ hình trụ ra. Đường kính hai mươi, nên bán kính chỉ mười xăng ti mét. Chiều cao ba mươi.' },
    { type: 'solid', shape: 'cyl', step: 'TÍNH V', draw: [-1, -1], lr: 'r = 10 cm', lh: 'h = 30 cm', hl: [.02, 'base'], pad: 1.2, say: 'Chuẩn!', sayAt: .97,
      lines: [[.1, 'V = πr²h'], [.36, '   = π · 10² · 30'], [.66, '   = 3000π (cm³)']], tick: [.93, 2],
      tts: 'Thể tích bằng diện tích đáy nhân chiều cao. Pi nhân mười bình phương nhân ba mươi, bằng ba nghìn pi xăng ti mét khối.' },
    { type: 'quiz', step: 'THỬ SỨC', top: { icon: 'cyl', lines: ['Cốc hình trụ', 'đường kính đáy 10 cm, cao 20 cm'] }, q: 'Thể tích cốc (cm³)?', opts: ['2000π', '500π', '200π'], cta: { t: .86, s: 'Comment đáp án nhé!' }, pad: 1.4, say: '',
      tts: 'Thử sức, cốc hình trụ đường kính mười xăng ti mét, cao hai mươi. Thể tích là A, B hay C? Comment nhé!' }
  ]
};
