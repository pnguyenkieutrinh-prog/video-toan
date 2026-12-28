// Series Viết đủ điểm – Tập 4: tìm m có dùng Viète (SGK tập 2 bài 20).
// x² − 2x + m = 0, x₁² + x₂² = 1: Δ' = 1 − m > 0 ⇔ m < 1; 4 − 2m = 1 -> m = 3/2 (loại) -> không có m. Thử sức (ghim): = 10 -> m = −3 (nhận).
window.VIDEO = {
  tag: 'Viết đủ điểm_Tập 4',
  title: 'Tìm m: đừng quên xét Δ\'',
  meta: { theme: 'dem', ground: 860, owl: 195, target: [26, 42] },
  scenes: [
    { type: 'solid', shape: 'none', center: true, fs: 50, step: 'BẪY',
      lines: [[-1, 'Ra m = 1,5'], [-1, 'mà vẫn SAI!'], [.5, 'Bài tìm m dùng Viète']], lc: ['#FFFFFF', '#FFD45A', '#C7D2FE'],
      pad: .2, say: '',
      tts: 'Tính ra m bằng một phẩy năm mà vẫn sai! Bài tìm m dùng Vi ét, quên một bước là hỏng cả câu.' },
    { type: 'quiz', pre: true, top: { icon: 'cards', lines: ['x² − 2x + m = 0 có hai nghiệm', 'phân biệt thỏa mãn x₁² + x₂² = 1'] },
      q: 'Tìm m?', opts: ['m = 1,5', 'Không có m'], ans: 1, optW: 330, reveal: .8, pad: .3, say: 'Chuẩn!', sayAt: .9,
      tts: 'Tìm m để phương trình có hai nghiệm phân biệt, tổng bình phương hai nghiệm bằng một. Đáp án B, không có m nào!' },
    { type: 'solid', shape: 'none', center: true, fs: 36, step: 'VIẾT CHUẨN',
      lines: [[.02, 'Δ\' = 1 − m > 0 ⇔ m < 1'], [.3, 'x₁ + x₂ = 2; x₁x₂ = m'], [.52, '2² − 2m = 1 ⇒ m = 1,5'], [.76, 'Loại, vì cần m < 1']], tick: [.95, 3],
      pad: .5, say: '',
      tts: 'Xét đen ta phẩy trước, được m nhỏ hơn một. Dùng Vi ét, bốn trừ hai m bằng một, nên m bằng một phẩy năm. Loại, vì m phải nhỏ hơn một.' },
    { type: 'solid', shape: 'none', center: true, fs: 34, step: 'LƯU LẠI',
      lines: [[.02, '1. Xét Δ trước, ghi điều kiện m'], [.3, '2. Rồi mới dùng Viète'], [.56, '3. Đối chiếu m với điều kiện']], lc: ['#FFD45A', '#FFD45A', '#FFD45A'],
      pad: 1.4, say: 'Lưu lại nha!', sayAt: .8,
      tts: 'Lưu lại ba ý: xét đen ta trước, rồi mới dùng Vi ét, cuối cùng đối chiếu m với điều kiện nha!' }
  ]
};
