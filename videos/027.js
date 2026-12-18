// Series Hình học & Đường tròn – Tập 8 (tập cuối): góc đối của tứ giác nội tiếp
// Đề: ABCD nội tiếp (O), A = 75, B = 100. Tính C, D. (Kịch bản Gemini cho B = 105 → A + B = 180, tức AD // BC:
// đề vô tình "thưởng" cho cách cộng hai góc kề, ngược với bẫy của tập → đổi B = 100.)
// Định lí SGK KNTT tập 2 tr.81: tứ giác nội tiếp có tổng hai góc đối bằng 180 → C = 105, D = 80; kiểm tra tổng 360.
// Thử sức: A = 68 → C = 112. Hình q1, q2 vẽ đúng số đo.
(() => {
  const R = 2, rad = a => a * Math.PI / 180, on = a => [R * Math.cos(rad(a)), R * Math.sin(rad(a))];
  const mk = (a, b, c, d) => ({ pts: { O: [0, 0], A: on(a), B: on(b), C: on(c), D: on(d) }, view: [-2.95, 2.95, -2.6, 2.5], lab: { O: [0, -24], A: [-24, 20], B: [16, 26], C: [28, -4], D: [0, -28] } });
  const circ = [-1, 'circ', 'OA'], Q = [[-1, 'seg', 'AB'], [-1, 'seg', 'BC'], [-1, 'seg', 'CD'], [-1, 'seg', 'DA']], P = [-1, 'pt', 'ABCD'];
  const gA = { c: 'blue', r: 46, lab: '75°', lr: 30 }, gC = { c: 'blue', r: 46, lab: '105°', lr: 36 }, gB = { c: 'orange', r: 44, lab: '100°', lr: 36 }, gD = { c: 'orange', r: 44, lab: '80°', lr: 30 };
  const aA = [-1, 'ang', 'DAB', gA], aB = [-1, 'ang', 'ABC', gB];
  window.VIDEO = {
    tag: 'Series Hình học & Đường tròn_Tập 8',
    title: 'Góc đối tứ giác nội tiếp',
    meta: { theme: 'hinh', target: [50, 70] },
    figs: { q1: mk(220, 300, 20, 90), q2: mk(215, 305, 15, 81) },
    scenes: [
      { type: 'hook', text: 'Tập cuối: bẫy\ntứ giác nội tiếp', hl: 'bẫy', sub: 'Hai góc ĐỐI mới bù nhau!',
        tts: 'Tập cuối! Tứ giác nội tiếp, cộng hai góc kề bằng một trăm tám mươi, là sai!' },
      { type: 'geo', step: 'ĐỀ BÀI', fig: 'q1', cheer: 2, pad: .4,
        ops: [[0, 'circ', 'OA'], [.1, 'seg', 'AB'], [.14, 'seg', 'BC'], [.18, 'seg', 'CD'], [.22, 'seg', 'DA'], [.12, 'pt', 'ABCD'], [.42, 'ang', 'DAB', gA], [.62, 'ang', 'ABC', gB], [.84, 'ang', 'BCD', { ...gC, c: 'red', lab: '?', lr: 24 }], [.88, 'ang', 'CDA', { ...gD, c: 'red', lab: '?', lr: 24 }]],
        lines: [{ t: .08, r: [0, 3], s: 'ABCD nội tiếp' }, { t: .42, r: [1, 3], s: '\\hat{A} = 75°, \\hat{B} = 100°' }, { t: .84, r: [2, 3], s: 'Tính \\hat{C}, \\hat{D}', c: 'red', hl: 'hlY' }],
        tts: 'Tứ giác A B C D nội tiếp đường tròn, góc A bảy mươi lăm độ, góc B một trăm độ. Tính góc C và góc D.' },
      { type: 'geo', step: 'ĐỊNH LÍ SGK', fig: 'q1', keep: true, cheer: .8, pad: .6,
        ops: [circ, ...Q, aA, aB, [.3, 'seg', 'AC', { c: 'blue', dash: 1, w: 4 }], [.55, 'seg', 'BD', { c: 'orange', dash: 1, w: 4 }], P],
        lines: [{ t: .04, r: [0, 3], s: 'Tứ giác nội tiếp' }, { t: .3, r: [1, 3], s: 'Hai góc ĐỐI', c: 'red' }, { t: .62, r: [2, 3], s: 'tổng bằng 180°', hl: 'hlY' }],
        tts: 'Định lí trong sách, tứ giác nội tiếp có tổng hai góc đối, bằng một trăm tám mươi độ.' },
      { type: 'geo', step: 'TÍNH GÓC C', fig: 'q1', keep: true, cheer: .85, pad: .8,
        ops: [circ, ...Q, aA, [-1, 'ang', 'ABC', { ...gB, d: 1 }], [.06, 'seg', 'AC', { c: 'blue', dash: 1, w: 4 }], [.3, 'ang', 'BCD', { c: 'blue', r: 46 }], [.84, 'ang', 'BCD', gC], P],
        lines: [{ t: .04, r: [0, 3], s: '\\hat{A} + \\hat{C} = 180°', c: 'blue' }, { t: .4, r: [1, 3], s: '\\hat{C} = 180° − 75°' }, { t: .84, r: [2, 3], s: '= 105°', c: 'blue', hl: 'hlB' }],
        tts: 'Góc A đối góc C, nên góc C bằng một trăm tám mươi trừ bảy mươi lăm, là một trăm linh năm độ.' },
      { type: 'geo', step: 'TÍNH GÓC D', fig: 'q1', keep: true, cheer: .85, pad: .8,
        ops: [circ, ...Q, [-1, 'ang', 'DAB', { ...gA, d: 1 }], [-1, 'ang', 'BCD', { ...gC, d: 1 }], aB, [.06, 'seg', 'BD', { c: 'orange', dash: 1, w: 4 }], [.3, 'ang', 'CDA', { c: 'orange', r: 44 }], [.84, 'ang', 'CDA', gD], P],
        lines: [{ t: .04, r: [0, 3], s: '\\hat{B} + \\hat{D} = 180°', c: 'orange' }, { t: .4, r: [1, 3], s: '\\hat{D} = 180° − 100°' }, { t: .84, r: [2, 3], s: '= 80°', c: 'orange', hl: 'hlY' }],
        tts: 'Góc B đối góc D, nên góc D bằng một trăm tám mươi trừ một trăm, là tám mươi độ.' },
      { type: 'geo', step: 'KIỂM TRA', fig: 'q1', keep: true, cheer: .5, pad: 1,
        ops: [circ, ...Q, aA, aB, [-1, 'ang', 'BCD', gC], [-1, 'ang', 'CDA', gD], P],
        lines: [{ t: .04, r: [0, 2], s: '75° + 100° + 105° + 80°' }, { t: .5, r: [1, 2], s: '= 360° ✓', c: 'green', hl: 'hlG' }],
        tts: 'Kiểm tra, bốn góc cộng lại, đủ ba trăm sáu mươi độ.' },
      { type: 'geo', fig: 'q1', stamp: 'BẪY!', bad: .03, cheer: 2, pad: 1.4,
        ops: [circ, ...Q, aA, aB, [.1, 'seg', 'BC', { c: 'red', w: 8, till: .62 }], [.14, 'ang', 'BCD', { ...gC, c: 'red', lab: '80°', lr: 30, till: .62 }], [.66, 'ang', 'BCD', gC], P],
        lines: [{ t: .1, r: [0, 3], s: '\\hat{C} = 180° − 100°', c: 'red', strike: .5 }, { t: .4, r: [1, 3], s: 'B, C là hai góc KỀ', c: 'red' }, { t: .7, r: [2, 3], s: 'Đúng: \\hat{C} = 105°', hl: 'hlG' }],
        tts: 'Bẫy đây, lấy một trăm tám mươi trừ góc B, ra tám mươi độ là sai, vì B và C là hai góc kề!' },
      { type: 'geo', step: 'THỬ SỨC', fig: 'q2', cheer: 2, pad: .6,
        ops: [circ, ...Q, [.2, 'ang', 'DAB', { ...gA, lab: '68°' }], [.62, 'ang', 'BCD', { ...gC, c: 'red', lab: '?', lr: 24 }], P],
        lines: [{ t: .18, r: [0, 2], s: '\\hat{A} = 68°', c: 'blue' }, { t: .6, r: [1, 2], s: '\\hat{C} = ?', c: 'red', hl: 'hlY' }],
        tts: 'Thử sức, góc A sáu mươi tám độ, thì góc C bằng bao nhiêu?' },
      { type: 'outro', answerLabel: 'Thử sức', answer: '\\hat{A} = 68°\n\\hat{C} = ?', grade: false, cta: 'Comment đáp án nhé!', follow: 'Lưu trọn bộ 8 tập Hình học',
        tts: 'Lưu trọn bộ tám tập, và comment đáp án nhé!' }
    ]
  };
})();
