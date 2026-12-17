// Series Hình học & Đường tròn – Tập 2: chứng minh tiếp tuyến, đủ 2 ý (điểm thuộc đường tròn + vuông góc với bán kính)
// Đề: (O; R), tiếp tuyến MA. Qua A kẻ đường vuông góc OM tại H, cắt (O) tại C (C khác A). Chứng minh MC là tiếp tuyến.
// OH vuông góc dây AC -> HA = HC; tam giác HAM = HCM -> MA = MC; tam giác OAM = OCM (c.c.c) -> OCM = OAM = 90.
// Thử sức: OM = 2R -> cos AOM = 1/2 -> AOM = 60 độ (hình h3 vẽ đúng tỉ lệ OM = 2R).
(() => {
  const R = 2, mk = (d, view) => { const x = R * R / d, y = Math.sqrt(R * R - x * x); return { pts: { O: [0, 0], M: [d, 0], A: [x, y], C: [x, -y], H: [x, 0] }, view, lab: { O: [-27, -10], M: [8, -28], A: [14, -27], C: [16, 30], H: [-19, 23] } }; };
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
      { type: 'geo', step: 'TRUNG ĐIỂM H', fig: 'h2', keep: true, cheer: 2, pad: .5,
        ops: [circ, MA, MO, AC, MC, vH, [.04, 'seg', 'OA'], [.24, 'right', 'OAM', { at: [-52, -2] }], [.55, 'seg', 'OH', { c: 'red', w: 8 }], tk(.8, 'HA', 'green', 1), tk(.9, 'HC', 'green', 1), P],
        lines: [{ t: .04, u: .51, r: [0, 2], s: 'MA là tiếp tuyến' }, { t: .24, u: .51, r: [1, 2], s: '⇒ \\hat{OAM} = 90°', hl: 'hlY' }, { t: .55, r: [0, 2], s: 'OH ⊥ dây AC', c: 'red' }, { t: .8, r: [1, 2], s: '⇒ HA = HC', c: 'green', hl: 'hlG' }],
        tts: 'M A là tiếp tuyến, nên góc O A M bằng chín mươi độ. O H vuông góc dây A C, nên H A bằng H C.' },
      { type: 'geo', step: 'CẶP TAM GIÁC 1', fig: 'h2', keep: true, cheer: 2, pad: .5,
        ops: [[.04, 'poly', 'HAM', { fill: 'rgba(96,165,250,.42)' }], [.2, 'poly', 'HCM', { fill: 'rgba(250,204,21,.46)' }], circ, MA, MO, AC, OA, MC, vA, vH, tk(-1, 'HA', 'green', 1), tk(-1, 'HC', 'green', 1), [.56, 'seg', 'HM', { c: 'purple', w: 8 }], tk(.84, 'MA', 'red', 2), tk(.9, 'MC', 'red', 2), P],
        lines: [{ t: .04, r: [0, 3], s: 'ΔHAM = ΔHCM' }, { t: .42, r: [1, 3], s: 'HA = HC, HM chung', c: 'purple' }, { t: .82, r: [2, 3], s: '⇒ MA = MC', c: 'red', hl: 'hlY' }],
        tts: 'Hai tam giác vuông H A M, H C M, có H A bằng H C, chung H M, nên bằng nhau, suy ra M A bằng M C.' },
      { type: 'geo', step: 'CẶP TAM GIÁC 2', fig: 'h2', keep: true, cheer: 2, pad: .5,
        ops: [[.04, 'poly', 'OAM', { fill: 'rgba(96,165,250,.42)' }], [.2, 'poly', 'OCM', { fill: 'rgba(250,204,21,.46)' }], circ, MA, MO, [-1, 'seg', 'AC', { c: 'orange', d: 1 }], OA, [.14, 'seg', 'OC'], MC, vA, tk(.36, 'OA', 'green', 3), tk(.4, 'OC', 'green', 3), [.56, 'seg', 'MO', { c: 'purple', w: 8 }], tk(-1, 'MA', 'red', 2), tk(-1, 'MC', 'red', 2), P], dim: 0,
        lines: [{ t: .34, r: [0, 3], s: 'OA = OC, OM chung', c: 'purple' }, { t: .7, r: [1, 3], s: 'MA = MC', c: 'red' }, { t: .87, r: [2, 3], s: '⇒ ΔOAM = ΔOCM', hl: 'hlB' }],
        tts: 'Tam giác O A M và O C M, có O A bằng O C, chung O M, M A bằng M C, nên bằng nhau.' },
      { type: 'geo', step: 'CHỐT ĐỦ 2 Ý', fig: 'h2', keep: true, cheer: .8, pad: 1, dim: -9,
        ops: [circ, MA, MO, [-1, 'seg', 'AC', { c: 'orange', d: 1 }], OA, OC, [-1, 'seg', 'MC', { dash: 1, till: .78 }], vA, [.1, 'right', 'OCM', { at: [-62, 0] }], [.46, 'ring', 'C', { c: 'green' }], [.6, 'seg', 'OC', { c: 'red', w: 8 }], [.78, 'seg', 'MC', { c: 'red', w: 8 }], P],
        lines: [{ t: .06, u: .38, r: [0, 2], s: '\\hat{OCM} = \\hat{OAM}' }, { t: .16, u: .38, r: [1, 2], s: '= 90°', c: 'red', hl: 'hlY' }, { t: .42, r: [0, 3], s: '① C thuộc (O)', c: 'green' }, { t: .6, r: [1, 3], s: '② MC ⊥ OC', c: 'red' }, { t: .78, r: [2, 3], s: '⇒ MC là tiếp tuyến', hl: 'hlG' }],
        tts: 'Vậy góc O C M bằng chín mươi độ. Đủ hai ý, C thuộc đường tròn, M C vuông góc O C, nên M C là tiếp tuyến!' },
      { type: 'geo', step: 'THỬ SỨC', fig: 'h3', cheer: 2, pad: .7,
        ops: [circ, MA, MO, OA, vA, [.2, 'seg', 'MO', { c: 'orange', w: 8 }], [.3, 'seg', 'OA', { c: 'blue', w: 8 }], [.5, 'ang', 'AOM', { c: 'red', r: 50, lab: '?' }], [-1, 'pt', 'OMA']],
        lines: [{ t: .18, r: [0, 2], s: 'Nếu OM = 2R', c: 'orange' }, { t: .5, r: [1, 2], s: '\\hat{AOM} = ?', c: 'red', hl: 'hlY' }],
        tts: 'Thử sức, nếu O M bằng hai R, thì góc A O M bằng bao nhiêu độ?' },
      { type: 'outro', answerLabel: 'Thử sức', answer: 'OM = 2R\n\\hat{AOM} = ?', grade: false, cta: 'Comment đáp án nhé!', follow: 'Lưu lại để ôn thi vào 10',
        tts: 'Lưu video, và comment đáp án nhé!' }
    ]
  };
})();
