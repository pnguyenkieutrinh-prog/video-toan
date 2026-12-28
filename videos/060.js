// Series Viết đủ điểm – Tập 2: hai tam giác đồng dạng (g.g) viết đúng thứ tự đỉnh.
// Tam giác ABC vuông tại A, đường cao AH. Góc B chung, góc BAC = góc BHA = 90° -> ΔABC ∽ ΔHBA -> AB/HB = BC/BA -> AB² = BH · BC.
// Thử sức (ghim): AC² bằng tích nào? -> CH · CB.
(() => {
  const V = [-2.3, 3.75, -.7, 3.1], base = [[-1, 'seg', 'AB'], [-1, 'seg', 'BC'], [-1, 'seg', 'CA'], [-1, 'seg', 'AH', { c: 'orange' }]];
  window.VIDEO = {
    tag: 'Viết đủ điểm_Tập 2',
    title: 'Hai tam giác đồng dạng',
    meta: { theme: 'dem', ground: 860, owl: 195, target: [26, 42] },
    figs: { h: { pts: { A: [0, 2.4], B: [-1.8, 0], C: [3.2, 0], H: [0, 0] }, view: V, lab: { A: [0, -26], B: [-6, 28], C: [6, 28], H: [0, 30] } } },
    scenes: [
      { type: 'solid', shape: 'none', center: true, fs: 50, step: 'BẪY',
        lines: [[-1, 'Sai thứ tự đỉnh'], [-1, 'là SAI TỈ SỐ!'], [.5, 'Bài tam giác đồng dạng']], lc: ['#FFFFFF', '#FFD45A', '#C7D2FE'],
        pad: .2, say: '',
        tts: 'Viết sai thứ tự đỉnh là sai luôn tỉ số! Chứng minh hai tam giác đồng dạng, viết sao cho đủ ý?' },
      { type: 'quiz', pre: true, top: { icon: 'cards', lines: ['ΔABC vuông tại A, đường cao AH', 'Chứng minh AB² = BH · BC'] },
        q: 'ΔABC đồng dạng với?', opts: ['ΔHBA', 'ΔHAB'], ans: 0, optW: 300, reveal: .8, pad: .3, say: 'Chuẩn!', sayAt: .88,
        tts: 'Tam giác A B C vuông tại A, đường cao A H. Nó đồng dạng với tam giác nào? Đáp án A, tam giác H B A!' },
      { type: 'geo', step: 'Ý 1 VÀ 2', fig: 'h', cheer: 2, pad: .3,
        ops: [...base, [-1, 'pt', 'ABCH'], [.12, 'ang', 'ABC', { c: 'red', r: 46 }], [.32, 'right', 'BAC', { c: 'blue', lab: '' }], [.42, 'right', 'BHA', { c: 'blue', lab: '' }], [.7, 'poly', 'HBA', { fill: 'rgba(250,204,21,.45)' }]],
        lines: [{ t: .1, r: [0, 3], s: 'Góc B chung', c: 'red' }, { t: .32, r: [1, 3], s: '\\hat{BAC} = \\hat{BHA} = 90°', c: 'blue' }, { t: .68, r: [2, 3], s: 'ΔABC ∽ ΔHBA (g.g)', c: 'green', hl: 'hlG' }],
        tts: 'Ý một, góc B chung, góc B A C bằng góc B H A bằng chín mươi độ. Ý hai, tam giác A B C đồng dạng tam giác H B A.' },
      { type: 'solid', shape: 'none', center: true, fs: 40, step: 'Ý 3',
        lines: [[.02, 'ΔABC ∽ ΔHBA'], [.22, '\\frac{AB}{HB} = \\frac{BC}{BA}'], [.62, 'AB² = BH · BC']], tick: [.92, 2],
        pad: .4, say: '',
        tts: 'Ý ba, lập tỉ số theo đúng thứ tự. A B trên H B, bằng B C trên B A. Nhân chéo là ra điều phải chứng minh.' },
      { type: 'solid', shape: 'none', center: true, fs: 34, step: 'LƯU LẠI',
        lines: [[.02, '1. Hai góc bằng nhau, có lí do'], [.3, '2. Đỉnh đúng thứ tự, ghi (g.g)'], [.56, '3. Tỉ số rồi mới nhân chéo']], lc: ['#FFD45A', '#FFD45A', '#FFD45A'],
        pad: 1.4, say: 'Lưu lại nha!', sayAt: .8,
        tts: 'Lưu lại ba ý: hai góc bằng nhau kèm lí do, viết đỉnh đúng thứ tự, lập tỉ số rồi mới nhân chéo nha!' }
    ]
  };
})();
