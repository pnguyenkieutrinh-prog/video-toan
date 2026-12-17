// Series Hình học & Đường tròn – Tập 2: chứng minh tiếp tuyến, đủ 2 ý (điểm thuộc đường tròn + vuông góc với bán kính)
// Đề: (O; R), tiếp tuyến MA. Qua A kẻ đường vuông góc OM tại H, cắt (O) tại C (C khác A). Chứng minh MC là tiếp tuyến.
// Theo Ví dụ 1 tr.101 SGK KNTT tập 1: tam giác OAC cân, đường cao OH là phân giác -> AOM = COM; tam giác OAM = OCM (c.g.c) -> OCM = OAM = 90.
// Thử sức: OM = 2R -> cos AOM = 1/2 -> AOM = 60 độ (hình h3 vẽ đúng tỉ lệ OM = 2R).
(() => {
  const R = 2, mk = (d, view) => { const x = R * R / d, y = Math.sqrt(R * R - x * x); return { pts: { O: [0, 0], M: [d, 0], A: [x, y], C: [x, -y], H: [x, 0] }, view, lab: { O: [-27, -10], M: [8, -28], A: [14, -27], C: [31, 30], H: [-19, 23] } }; };
  const circ = [-1, 'circ', 'OA'], MA = [-1, 'seg', 'MA'], MO = [-1, 'seg', 'MO'], AC = [-1, 'seg', 'AC', { c: 'orange' }], OA = [-1, 'seg', 'OA'], OC = [-1, 'seg', 'OC'], MC = [-1, 'seg', 'MC', { dash: 1 }], P = [-1, 'pt', 'OMACH'];
  const vA = [-1, 'right', 'OAM', { lab: '' }], vH = [-1, 'right', 'MHC', { lab: '', c: 'orange' }], tk = (t, e, c, n) => [t, 'tick', e, { c, n }];
  window.VIDEO = {
    tag: 'Series Hình học & Đường tròn_Tập 2',
    title: 'Chứng minh tiếp tuyến',
    meta: { theme: 'hinh', target: [50, 68] },
    figs: { h2: mk(3.3, [-2.35, 3.85, -2.65, 2.65]), h3: mk(4, [-2.4, 4.5, -2.75, 2.75]) },
    scenes: [
      { type: 'hook', text: 'Bẫy chứng minh\ntiếp tuyến', hl: 'Bẫy', sub: 'Đủ 2 ý, không mất điểm!',
        tts: 'Chứng minh tiếp tuyến, mà chỉ nêu vuông góc, vẫn có thể bị trừ điểm!' },
      { type: 'signs', title: '2 ý bắt buộc', kinds: [4, 5], at: [.28, .64], pick: 'all',
        items: ['Đi qua điểm nằm\ntrên đường tròn', 'Vuông góc bán kính\ntại điểm đó'],
        tts: 'Muốn chứng minh tiếp tuyến, cần đủ hai ý, một, đi qua điểm nằm trên đường tròn, hai, vuông góc với bán kính tại điểm đó.' },
      { type: 'geo', step: 'ĐỀ BÀI', fig: 'h2', cheer: 2, pad: .5,
        ops: [[0, 'circ', 'OA'], [.04, 'pt', 'O'], [.08, 'seg', 'MA'], [.14, 'pt', 'MA'], [.36, 'seg', 'MO'], [.42, 'seg', 'AC', { c: 'orange' }], [.5, 'pt', 'H'], [.52, 'right', 'MHC', { lab: '', c: 'orange' }], [.66, 'pt', 'C'], [.78, 'seg', 'MC', { c: 'red', dash: 1, w: 7 }]],
        lines: [{ t: .06, u: .72, r: [0, 3], s: 'Tiếp tuyến MA' }, { t: .36, u: .72, r: [1, 3], s: 'AC ⊥ OM tại H', c: 'orange' }, { t: .6, u: .72, r: [2, 3], s: 'C thuộc (O)' }, { t: .76, r: [0, 2], s: 'Chứng minh' }, { t: .82, r: [1, 2], s: 'MC là tiếp tuyến', hl: 'hlY' }],
        tts: 'Cho tiếp tuyến M A của đường tròn tâm O. Kẻ A C vuông góc O M tại H, C thuộc đường tròn. Chứng minh M C là tiếp tuyến.' },
      { type: 'geo', step: 'TAM GIÁC OAC CÂN', fig: 'h2', keep: true, cheer: 2, pad: .6, dim: 0,
        ops: [[.04, 'poly', 'OAC', { fill: 'rgba(253,224,71,.5)' }], circ, [-1, 'seg', 'MA', { d: 1 }], MO, AC, [-1, 'seg', 'MC', { dash: 1, d: 1 }], [.02, 'seg', 'OA'], [.06, 'seg', 'OC'], vH, tk(.24, 'OA', 'green', 2), tk(.28, 'OC', 'green', 2), [.46, 'seg', 'OH', { c: 'red', w: 8 }], [.72, 'ang', 'AOM', { c: 'blue', r: 40 }], [.78, 'ang', 'COM', { c: 'blue', r: 40 }], P],
        lines: [{ t: .04, u: .44, r: [0, 2], s: 'ΔOAC cân tại O' }, { t: .22, u: .44, r: [1, 2], s: 'vì OA = OC', c: 'green', hl: 'hlG' }, { t: .46, r: [0, 3], s: 'OH là đường cao', c: 'red' }, { t: .6, r: [1, 3], s: '⇒ cũng là phân giác' }, { t: .74, r: [2, 3], s: '\\hat{AOM} = \\hat{COM}', c: 'blue', hl: 'hlB' }],
        tts: 'Tam giác O A C cân tại O, vì O A bằng O C. Đường cao O H cũng là phân giác, nên góc A O M bằng góc C O M.' },
      { type: 'geo', step: 'HAI TAM GIÁC BẰNG NHAU', fig: 'h2', keep: true, cheer: 2, pad: .6, dim: 0,
        ops: [[.04, 'poly', 'OAM', { fill: 'rgba(96,165,250,.36)' }], [.14, 'poly', 'OCM', { fill: 'rgba(250,204,21,.46)' }], circ, MA, MO, [-1, 'seg', 'AC', { c: 'orange', d: 1 }], OA, OC, MC, tk(-1, 'OA', 'green', 2), tk(-1, 'OC', 'green', 2), [-1, 'ang', 'AOM', { c: 'blue', r: 40 }], [-1, 'ang', 'COM', { c: 'blue', r: 40 }], [.62, 'seg', 'MO', { c: 'purple', w: 8 }], P],
        lines: [{ t: .02, u: .25, r: [0, 2], s: 'Xét hai tam giác' }, { t: .1, u: .25, r: [1, 2], s: 'OAM và OCM', hl: 'hlY' }, { t: .28, u: .72, r: [0, 3], s: 'OA = OC', c: 'green' }, { t: .42, u: .72, r: [1, 3], s: '\\hat{AOM} = \\hat{COM}', c: 'blue' }, { t: .6, u: .72, r: [2, 3], s: 'OM chung', c: 'purple' }, { t: .74, r: [0, 2], s: 'ΔOAM = ΔOCM', hl: 'hlY' }, { t: .84, r: [1, 2], s: '(c.g.c)', c: 'red' }],
        tts: 'Tam giác O A M và O C M, có O A bằng O C, hai góc ở O bằng nhau, chung O M, nên bằng nhau theo cạnh góc cạnh.' },
      { type: 'geo', step: 'GÓC OCM', fig: 'h2', keep: true, cheer: 2, pad: .6, dim: -9,
        ops: [circ, MA, MO, [-1, 'seg', 'AC', { c: 'orange', d: 1 }], OA, OC, MC, [.04, 'seg', 'MA', { c: 'blue', w: 8 }], [.3, 'right', 'OAM', { at: [-62, 0] }], [.7, 'right', 'OCM', { at: [-62, 0] }], P],
        lines: [{ t: .04, r: [0, 3], s: 'MA là tiếp tuyến', c: 'blue' }, { t: .3, r: [1, 3], s: '⇒ \\hat{OAM} = 90°' }, { t: .68, r: [2, 3], s: '⇒ \\hat{OCM} = 90°', c: 'red', hl: 'hlY' }],
        tts: 'M A là tiếp tuyến, nên góc O A M bằng chín mươi độ, suy ra góc O C M cũng bằng chín mươi độ.' },
      { type: 'geo', step: 'CHỐT ĐỦ 2 Ý', fig: 'h2', keep: true, cheer: .72, pad: 1, dim: -9,
        ops: [circ, MA, MO, [-1, 'seg', 'AC', { c: 'orange', d: 1 }], OA, OC, [-1, 'seg', 'MC', { dash: 1, till: .72 }], vA, [-1, 'right', 'OCM', { lab: '' }], [.16, 'ring', 'C', { c: 'green' }], [.42, 'seg', 'OC', { c: 'red', w: 8 }], [.7, 'seg', 'MC', { c: 'red', w: 8 }], P],
        lines: [{ t: .14, r: [0, 3], s: '① C thuộc (O)', c: 'green' }, { t: .42, r: [1, 3], s: '② MC ⊥ OC', c: 'red' }, { t: .7, r: [2, 3], s: '⇒ MC là tiếp tuyến', hl: 'hlG' }],
        tts: 'Đủ hai ý, C thuộc đường tròn, M C vuông góc O C, nên M C là tiếp tuyến!' },
      { type: 'geo', step: 'THỬ SỨC', fig: 'h3', cheer: 2, pad: .7,
        ops: [circ, MA, MO, OA, vA, [.2, 'seg', 'MO', { c: 'orange', w: 8 }], [.3, 'seg', 'OA', { c: 'blue', w: 8 }], [.5, 'ang', 'AOM', { c: 'red', r: 50, lab: '?' }], [-1, 'pt', 'OMA']],
        lines: [{ t: .18, r: [0, 2], s: 'Nếu OM = 2R', c: 'orange' }, { t: .5, r: [1, 2], s: '\\hat{AOM} = ?', c: 'red', hl: 'hlY' }],
        tts: 'Thử sức, nếu O M bằng hai R, thì góc A O M bằng bao nhiêu độ?' },
      { type: 'outro', answerLabel: 'Thử sức', answer: 'OM = 2R\n\\hat{AOM} = ?', grade: false, cta: 'Comment đáp án nhé!', follow: 'Lưu lại để ôn thi vào 10',
        tts: 'Lưu video, và comment đáp án nhé!' }
    ]
  };
})();
