// Series Hình học & Đường tròn – Tập 5: góc nội tiếp chắn nửa đường tròn và tiếp tuyến
// Đề: (O; R), đường kính AB, C trên (O), ABC = 35 độ, tia tiếp tuyến Ax cùng phía với C đối với AB. Tính BAC, xAC.
// ACB = 90 (góc nội tiếp chắn nửa đường tròn, SGK KNTT tập 2 tr.69) -> BAC = 90 - 35 = 55; Ax vuông góc OA -> xAB = 90 -> xAC = 90 - 55 = 35.
// Thử sức: ABC = 40 -> BAC = 50 -> xAC = 40 (hình n2 vẽ đúng 40 độ).
(() => {
  const R = 2, rad = a => a * Math.PI / 180, on = a => [R * Math.cos(rad(a)), R * Math.sin(rad(a))];
  const mk = b => ({ pts: { O: [0, 0], A: [-R, 0], B: [R, 0], C: on(180 - 2 * b), x: [-R, 2.25] }, ray: 'x', view: [-2.95, 2.95, -2.6, 2.55], lab: { O: [4, 25], A: [-25, 6], B: [25, 6], C: [10, -26], x: [-22, 2] } });
  const FULL = [-2.95, 2.95, -2.6, 2.55], GAN = [-2.75, 1.25, -.75, 2.6];
  const circ = [-1, 'circ', 'OA'], AB = [-1, 'seg', 'AB'], CA = [-1, 'seg', 'CA'], CB = [-1, 'seg', 'CB'], Ax = [-1, 'seg', 'Ax', { c: 'orange', w: 7 }], P = [-1, 'pt', 'OABCx'];
  const gB = { c: 'green', r: 62, lab: '35°', lr: 32 }, gA = { c: 'blue', r: 46, lab: '55°', lr: 30 }, gx = { c: 'red', r: 64, lab: '35°', lr: 47 };
  const rC = [-1, 'right', 'ACB', { lab: '' }], nua = { c: 'purple', lab: '180°', m: .5 };
  window.VIDEO = {
    tag: 'Series Hình học & Đường tròn_Tập 5',
    title: 'Góc chắn nửa đường tròn',
    meta: { theme: 'hinh', target: [50, 68] },
    figs: { n1: mk(35), n2: mk(40) },
    scenes: [
      { type: 'hook', text: 'Bẫy đường kính\n& tiếp tuyến', hl: 'Bẫy', sub: 'Thấy đường kính, nhớ góc 90°!',
        tts: 'Thấy đường kính, mà quên góc chín mươi độ, là mất điểm ngay!' },
      { type: 'geo', step: 'ĐỀ BÀI', fig: 'n1', cheer: 2, pad: .4,
        ops: [[0, 'circ', 'OA'], [.08, 'pt', 'O'], [.16, 'seg', 'AB'], [.2, 'pt', 'AB'], [.3, 'pt', 'C'], [.36, 'seg', 'CA'], [.4, 'seg', 'CB'], [.48, 'ang', 'ABC', gB], [.74, 'seg', 'Ax', { c: 'orange', w: 7 }], [.82, 'pt', 'x']],
        lines: [{ t: .16, r: [0, 3], s: 'Đường kính AB' }, { t: .46, r: [1, 3], s: '\\hat{ABC} = 35°', c: 'green' }, { t: .74, r: [2, 3], s: 'Tiếp tuyến Ax', c: 'orange' }],
        tts: 'Cho đường tròn tâm O, đường kính A B, điểm C trên đường tròn, góc A B C bằng ba mươi lăm độ. Tia tiếp tuyến A x, cùng phía với C.' },
      { type: 'geo', step: 'YÊU CẦU', fig: 'n1', keep: true, cheer: 2, pad: .5,
        ops: [circ, AB, CA, CB, Ax, [-1, 'ang', 'ABC', gB], [.12, 'ang', 'BAC', { ...gA, lab: '?', lr: 22 }], [.55, 'ang', 'xAC', { ...gx, lab: '?', lr: 30 }], P],
        lines: [{ t: .08, r: [0, 2], s: 'Tính \\hat{BAC}', c: 'blue' }, { t: .5, r: [1, 2], s: 'và \\hat{xAC}', c: 'red' }],
        tts: 'Tính góc B A C, và góc x A C.' },
      { type: 'geo', step: 'MẸO', fig: 'n1', keep: true, cheer: .78, pad: .6,
        ops: [circ, Ax, [-1, 'ang', 'ABC', gB], AB, [.1, 'seg', 'AB', { c: 'purple', w: 8 }], [.2, 'arc', 'OAB', nua], CA, CB, [.72, 'right', 'ACB', { c: 'red' }], P],
        lines: [{ t: .12, r: [0, 3], s: 'Chắn nửa đường tròn', c: 'purple', hl: 'hlB' }, { t: .46, r: [1, 3], s: '⇒ là góc vuông' }, { t: .74, r: [2, 3], s: '\\hat{ACB} = 90°', c: 'red', hl: 'hlY' }],
        tts: 'Mẹo đây, góc nội tiếp chắn nửa đường tròn là góc vuông, nên góc A C B bằng chín mươi độ.' },
      { type: 'geo', step: 'TÍNH GÓC BAC', fig: 'n1', keep: true, cheer: .86, pad: .8,
        ops: [[.02, 'poly', 'ABC', { fill: 'rgba(253,224,71,.42)' }], circ, Ax, [.04, 'edge', 'ABC', { c: 'ink' }], [-1, 'ang', 'ABC', gB], rC, [.46, 'ang', 'BAC', { c: 'blue', r: 46 }], [.84, 'ang', 'BAC', gA], P],
        lines: [{ t: .03, u: .52, r: [0, 2], s: 'ΔABC vuông tại C' }, { t: .18, u: .52, r: [1, 2], s: '\\hat{A} + \\hat{B} = 90°', hl: 'hlY' }, { t: .53, r: [0, 2], s: '\\hat{BAC} = 90° − 35°', c: 'blue' }, { t: .84, r: [1, 2], s: '= 55°', c: 'blue', hl: 'hlB' }],
        tts: 'Tam giác A B C vuông tại C, nên góc B A C bằng chín mươi trừ ba mươi lăm, là năm mươi lăm độ.' },
      { type: 'geo', step: 'TIẾP TUYẾN Ax', fig: 'n1', keep: true, cheer: 2, pad: .4, cam: [[-1, FULL], [0, GAN]], dim: 0,
        ops: [circ, AB, [-1, 'seg', 'CA', { d: 1 }], [-1, 'seg', 'CB', { d: 1 }], Ax, [.06, 'seg', 'Ax', { c: 'orange', w: 9 }], [.36, 'seg', 'OA', { c: 'orange', w: 9 }], [.6, 'right', 'xAB', { c: 'red' }], P],
        lines: [{ t: .1, r: [0, 2], s: 'Ax ⊥ OA', c: 'orange' }, { t: .62, r: [1, 2], s: '⇒ \\hat{xAB} = 90°', c: 'red', hl: 'hlY' }],
        tts: 'Tiếp tuyến A x vuông góc bán kính O A, nên góc x A B bằng chín mươi độ.' },
      { type: 'geo', step: 'TÍNH GÓC xAC', fig: 'n1', keep: true, cheer: .84, pad: 1, cam: [[-1, GAN]],
        ops: [circ, AB, CB, Ax, [-1, 'seg', 'CA'], [.04, 'seg', 'CA', { c: 'blue', w: 8 }], [.3, 'ang', 'BAC', gA], [.44, 'ang', 'xAC', { c: 'red', r: 64 }], [.84, 'ang', 'xAC', gx], P],
        lines: [{ t: .06, r: [0, 3], s: 'AC nằm giữa Ax, AB' }, { t: .44, r: [1, 3], s: '\\hat{xAC} = 90° − 55°', c: 'red' }, { t: .84, r: [2, 3], s: '= 35°', c: 'red', hl: 'hlY' }],
        tts: 'Tia A C nằm giữa A x và A B, nên góc x A C bằng chín mươi trừ năm mươi lăm, là ba mươi lăm độ.' },
      { type: 'geo', fig: 'n1', stamp: 'BẪY!', bad: .03, cheer: 2, pad: 1, cam: [[-1, FULL]],
        ops: [circ, AB, CA, CB, Ax, [-1, 'ang', 'ABC', gB], [.1, 'right', 'ACB', { c: 'red', lab: '' }], [-1, 'ang', 'BAC', gA], [.4, 'ang', 'xAC', { ...gx, lab: '55°', till: .72 }], [.74, 'ang', 'xAC', gx], P],
        lines: [{ t: .08, r: [0, 3], s: 'Nhớ \\hat{ACB} = 90°' }, { t: .4, r: [1, 3], s: '\\hat{xAC} = 55°', c: 'red', strike: .7 }, { t: .74, r: [2, 3], s: '35° + 55° = 90°', hl: 'hlY' }],
        tts: 'Bẫy đây, quên góc A C B vuông, hoặc nhầm góc x A C bằng năm mươi lăm độ. Góc x A C và B A C phụ nhau nhé!' },
      { type: 'geo', step: 'THỬ SỨC', fig: 'n2', cheer: 2, pad: .6,
        ops: [circ, AB, CA, CB, Ax, [.2, 'ang', 'ABC', { ...gB, lab: '40°' }], [.62, 'ang', 'xAC', { ...gx, lab: '?', lr: 30 }], P],
        lines: [{ t: .18, r: [0, 2], s: '\\hat{ABC} = 40°', c: 'green' }, { t: .6, r: [1, 2], s: '\\hat{xAC} = ?', c: 'red', hl: 'hlY' }],
        tts: 'Thử sức, nếu góc A B C bằng bốn mươi độ, thì góc x A C bằng bao nhiêu?' },
      { type: 'outro', answerLabel: 'Thử sức', answer: '\\hat{ABC} = 40°\n\\hat{xAC} = ?', grade: false, cta: 'Comment đáp án nhé!', follow: 'Lưu lại để ôn thi vào 10',
        tts: 'Lưu video, và comment đáp án nhé!' }
    ]
  };
})();
