// Series Viết đủ điểm – Tập 1: chứng minh bốn điểm cùng thuộc một đường tròn (cách SGK Toán 9 KNTT tập 1, Ví dụ 1 tr.88).
// Tam giác ABC nhọn, đường cao BE, CF: BEC vuông tại E, BFC vuông tại F, chung cạnh huyền BC; M trung điểm BC -> ME = MF = MB = MC = BC/2.
// Thử sức (ghim): A, E, H, F cùng thuộc đường tròn tâm nào? -> trung điểm AH.
(() => {
  const V = [-3.05, 3.05, -.75, 4.6], G = { c: 'green', w: 6 }, tk = (t, e) => [t, 'tick', e, { c: 'green', n: 2 }];
  const base = [[-1, 'seg', 'AB'], [-1, 'seg', 'BC'], [-1, 'seg', 'CA'], [-1, 'seg', 'BE', { c: 'orange' }], [-1, 'seg', 'CF', { c: 'orange' }]];
  window.VIDEO = {
    tag: 'Viết đủ điểm_Tập 1',
    title: '4 điểm cùng thuộc đường tròn',
    meta: { theme: 'dem', ground: 860, owl: 195, target: [26, 42] },
    figs: { h: { pts: { A: [-.5, 4], B: [-2.5, 0], C: [2.5, 0], E: 'foot B AC', F: 'foot C AB', M: [0, 0] }, view: V,
      lab: { A: [0, -26], B: [-28, 18], C: [28, 18], E: [32, -12], F: [-32, -12], M: [0, 30] } } },
    scenes: [
      { type: 'solid', shape: 'none', center: true, fs: 50, step: 'BẪY',
        lines: [[-1, 'Có 2 góc vuông'], [-1, 'ĐÃ ĐỦ CHƯA?'], [.5, 'Còn thiếu một ý nữa!']], lc: ['#FFFFFF', '#FFD45A', '#C7D2FE'],
        pad: .2, say: '',
        tts: 'Chỉ ra hai góc vuông rồi kết luận luôn là thiếu ý! Bài bốn điểm cùng thuộc đường tròn, viết sao cho đủ?' },
      { type: 'quiz', pre: true, top: { icon: 'cards', lines: ['ΔABC nhọn, đường cao BE, CF', 'Chứng minh B, C, E, F', 'cùng thuộc một đường tròn'] },
        q: 'Tâm đường tròn là điểm nào?', opts: ['Trung điểm của BC', 'Giao điểm của BE và CF'], ans: 0, optW: 280, reveal: .8, pad: .3, say: 'Chuẩn!', sayAt: .88,
        tts: 'Tam giác nhọn A B C, đường cao B E, C F. Tâm đường tròn qua B, C, E, F ở đâu? Đáp án A, trung điểm B C!' },
      { type: 'geo', step: 'Ý 1', fig: 'h', cheer: 2, pad: .3,
        ops: [...base, [-1, 'pt', 'ABCEF'], [.2, 'poly', 'BEC', { fill: 'rgba(96,165,250,.4)' }], [.24, 'right', 'BEC', { c: 'blue', lab: '' }], [.5, 'poly', 'BFC', { fill: 'rgba(250,204,21,.42)' }], [.54, 'right', 'BFC', { c: 'blue', lab: '' }], [.8, 'diag', 'BC', { c: 'red', w: 9 }]],
        lines: [{ t: .06, r: [0, 3], s: 'ΔBEC vuông tại E' }, { t: .42, r: [1, 3], s: 'ΔBFC vuông tại F' }, { t: .76, r: [2, 3], s: 'chung cạnh huyền BC', c: 'red', hl: 'hlY' }],
        tts: 'Ý một, tam giác B E C vuông tại E, tam giác B F C vuông tại F, chung cạnh huyền B C.' },
      { type: 'geo', step: 'Ý 2 VÀ 3', fig: 'h', keep: true, cheer: .9, cam: [[-1, V], [.68, [-3.3, 3.3, -2.75, 4.7]]], pad: .6,
        ops: [...base, [-1, 'right', 'BEC', { c: 'blue', lab: '' }], [-1, 'right', 'BFC', { c: 'blue', lab: '' }], [-1, 'diag', 'BC', { c: 'red', w: 9 }], [-1, 'pt', 'ABCEF'], [.08, 'pt', 'M'], [.36, 'diag', 'ME', G], tk(.4, 'ME'), [.46, 'diag', 'MF', G], tk(.5, 'MF'), tk(.56, 'MB'), tk(.6, 'MC'), [.76, 'circ', 'MB', { c: 'green', w: 7 }]],
        lines: [{ t: .06, r: [0, 3], s: 'M là trung điểm BC' }, { t: .38, r: [1, 3], s: 'ME = MF = MB = MC', c: 'green' }, { t: .76, r: [2, 3], s: '⇒ cùng thuộc (M)', c: 'green', hl: 'hlG' }],
        tts: 'Ý hai, gọi M là trung điểm B C. Trung tuyến ứng với cạnh huyền, nên bốn đoạn này bằng nhau. Ý ba, vậy bốn điểm cùng thuộc đường tròn tâm M.' },
      { type: 'solid', shape: 'none', center: true, fs: 34, step: 'LƯU LẠI',
        lines: [[.02, '1. Hai Δ vuông chung cạnh huyền'], [.3, '2. Gọi trung điểm cạnh huyền'], [.56, '3. Bốn đoạn bằng nhau ⇒ kết luận']], lc: ['#FFD45A', '#FFD45A', '#FFD45A'],
        pad: 1.4, say: 'Lưu lại nha!', sayAt: .8,
        tts: 'Lưu lại ba ý này: hai tam giác vuông chung cạnh huyền, gọi trung điểm, bốn đoạn bằng nhau. Đủ ý rồi mới kết luận nha!' }
    ]
  };
})();
