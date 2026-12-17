// Series Hình học & Đường tròn – Tập 4: hai tiếp tuyến cắt nhau, góc ở tâm và góc nội tiếp
// Đề: (O; R), tiếp tuyến tại A, B cắt nhau tại M, AMB = 50 độ, C trên cung lớn AB. Tính AOB, ACB.
// MAO = MBO = 90 -> AOB = 360 - 90 - 90 - 50 = 130 (AOB và AMB bù nhau); ACB chắn cung nhỏ AB -> 130/2 = 65.
// Thử sức: AMB = 70 -> AOB = 110 -> ACB = 55 (hình t2 vẽ đúng 70 độ).
(() => {
  const R = 2, rad = a => a * Math.PI / 180, on = a => [R * Math.cos(rad(a)), R * Math.sin(rad(a))];
  const mk = (m, view) => { const h = 90 - m / 2; return { pts: { O: [0, 0], A: on(h), B: on(-h), M: [R / Math.cos(rad(h)), 0], C: on(168) }, view, lab: { O: [-18, 22], A: [8, -27], B: [8, 28], M: [2, -27], C: [-23, -27] } }; };
  const FULL = [-2.6, 5.05, -2.65, 2.65], LEFT = [-2.75, 2.55, -2.5, 2.5];
  const circ = [-1, 'circ', 'OA'], MA = [-1, 'seg', 'MA'], MB = [-1, 'seg', 'MB'], OA = [-1, 'seg', 'OA', { c: 'orange' }], OB = [-1, 'seg', 'OB', { c: 'orange' }], CA = [-1, 'seg', 'CA'], CB = [-1, 'seg', 'CB'], P = [-1, 'pt', 'OABMC'];
  const CAd = [-1, 'seg', 'CA', { d: 1 }], CBd = [-1, 'seg', 'CB', { d: 1 }], rA = [-1, 'right', 'MAO', { lab: '' }], rB = [-1, 'right', 'MBO', { lab: '' }];
  const gM = { c: 'red', r: 58, lab: '50°', lr: 30 }, gO = { c: 'blue', r: 30, lab: '130°', lr: 34 }, gC = { c: 'purple', r: 48, lab: '65°', lr: 28 };
  window.VIDEO = {
    tag: 'Series Hình học & Đường tròn_Tập 4',
    title: 'Hai tiếp tuyến cắt nhau',
    meta: { theme: 'hinh', target: [50, 68] },
    figs: { t1: mk(50, FULL), t2: mk(70, [-2.65, 3.85, -2.6, 2.6]) },
    scenes: [
      { type: 'hook', text: 'Bẫy hai\ntiếp tuyến', hl: 'Bẫy', sub: 'Nhìn đúng góc, không mất điểm!',
        tts: 'Hai tiếp tuyến cắt nhau, nhầm góc ở tâm, hay quên chia đôi, là mất điểm ngay!' },
      { type: 'geo', step: 'ĐỀ BÀI', fig: 't1', cheer: 2, pad: .4,
        ops: [[0, 'circ', 'OA'], [.1, 'pt', 'O'], [.2, 'pt', 'AB'], [.22, 'seg', 'AM'], [.3, 'seg', 'BM'], [.42, 'pt', 'M'], [.56, 'ang', 'AMB', gM], [.8, 'pt', 'C'], [.84, 'seg', 'CA'], [.88, 'seg', 'CB']],
        lines: [{ t: .18, r: [0, 3], s: 'Tiếp tuyến MA, MB' }, { t: .54, r: [1, 3], s: '\\hat{AMB} = 50°', c: 'red' }, { t: .8, r: [2, 3], s: 'C trên cung lớn' }],
        tts: 'Cho đường tròn tâm O, hai tiếp tuyến tại A và B cắt nhau tại M, góc A M B bằng năm mươi độ. C nằm trên cung lớn A B.' },
      { type: 'geo', step: 'MẸO', fig: 't1', keep: true, cheer: .78, pad: .7,
        ops: [circ, MA, MB, CA, CB, [-1, 'ang', 'AMB', gM], [.04, 'seg', 'OA', { c: 'orange' }], [.08, 'seg', 'OB', { c: 'orange' }], [.14, 'ang', 'AOB', { c: 'blue', r: 30, lab: '?', lr: 22 }], [.28, 'ang', 'ACB', { c: 'purple', r: 48, lab: '?', lr: 20 }], P],
        lines: [{ t: .04, u: .46, r: [0, 2], s: 'Tính \\hat{AOB}', c: 'blue' }, { t: .26, u: .46, r: [1, 2], s: 'và \\hat{ACB}', c: 'purple' }, { t: .47, r: [0, 2], s: '\\hat{AOB} + \\hat{AMB}' }, { t: .78, r: [1, 2], s: '= 180°', c: 'red', hl: 'hlY' }],
        tts: 'Tính góc A O B và góc A C B. Mẹo đây, hai góc A O B và A M B bù nhau, tổng một trăm tám mươi độ.' },
      { type: 'geo', step: 'VÌ SAO BÙ NHAU?', fig: 't1', keep: true, cheer: 2, pad: .5, dim: 0, dimPts: 'C',
        ops: [circ, MA, MB, CAd, CBd, [-1, 'ang', 'AMB', gM], OA, OB, [.34, 'right', 'MAO', { at: [13, 56] }], [.4, 'right', 'MBO', { at: [13, -56] }], [.62, 'poly', 'MAOB', { fill: 'rgba(253,224,71,.42)' }], [.64, 'edge', 'MAOB', { c: 'ink' }], P],
        lines: [{ t: .08, u: .58, r: [0, 2], s: 'OA ⊥ MA, OB ⊥ MB', c: 'orange' }, { t: .36, u: .58, r: [1, 2], s: '\\hat{A} = \\hat{B} = 90°', hl: 'hlY' }, { t: .62, r: [0, 2], s: 'Tứ giác MAOB' }, { t: .78, r: [1, 2], s: 'tổng 4 góc = 360°', hl: 'hlY' }],
        tts: 'Vì sao? Bán kính vuông góc với tiếp tuyến, nên góc A và góc B đều chín mươi độ. Tứ giác M A O B có tổng ba trăm sáu mươi độ.' },
      { type: 'geo', step: 'TÍNH GÓC AOB', fig: 't1', keep: true, cheer: .72, pad: .8, dim: -9, dimPts: 'C',
        ops: [[-1, 'poly', 'MAOB', { fill: 'rgba(253,224,71,.42)' }], [-1, 'edge', 'MAOB', { c: 'ink' }], circ, MA, MB, CAd, CBd, [-1, 'ang', 'AMB', gM], rA, rB, [.04, 'ang', 'AOB', { c: 'blue', r: 30 }], [.72, 'ang', 'AOB', gO], P],
        lines: [{ t: .04, r: [0, 3], s: '\\hat{AOB}', c: 'blue' }, { t: .28, r: [1, 3], s: '= 180° − 50°' }, { t: .72, r: [2, 3], s: '= 130°', c: 'blue', hl: 'hlB' }],
        tts: 'Nên góc A O B bằng một trăm tám mươi trừ năm mươi, bằng một trăm ba mươi độ.' },
      { type: 'geo', step: 'TÍNH GÓC ACB', fig: 't1', keep: true, cheer: .84, pad: .9, cam: [[-1, FULL], [0, LEFT]],
        ops: [circ, MA, MB, OA, OB, [.02, 'seg', 'CA', { c: 'purple', w: 8 }], [.05, 'seg', 'CB', { c: 'purple', w: 8 }], CA, CB, [.08, 'ang', 'ACB', { c: 'purple', r: 48 }], [.3, 'arc', 'OAB', { c: 'blue' }], [-1, 'ang', 'AOB', gO], [.84, 'ang', 'ACB', gC], P],
        lines: [{ t: .28, u: .64, r: [0, 2], s: 'Cùng chắn', c: 'blue' }, { t: .34, u: .64, r: [1, 2], s: 'cung nhỏ AB', c: 'blue', hl: 'hlB' }, { t: .67, r: [0, 2], s: '\\hat{ACB} = \\frac{1}{2} · 130°' }, { t: .84, r: [1, 2], s: '= 65°', c: 'purple', hl: 'hlY' }],
        tts: 'Góc A C B nội tiếp, cùng chắn cung nhỏ A B với góc ở tâm, nên bằng một nửa, là sáu mươi lăm độ.' },
      { type: 'geo', fig: 't1', stamp: 'BẪY!', bad: .03, cheer: 2, pad: 1.3, cam: [[-1, FULL]],
        ops: [circ, MA, MB, CA, CB, OA, OB, [-1, 'ang', 'AMB', gM], [.12, 'ang', 'AOB', { ...gO, c: 'red', lab: '50°', till: .4 }], [.43, 'ang', 'AOB', gO], [.62, 'ang', 'ACB', { ...gC, c: 'red', lab: '130°', till: .9 }], [.94, 'ang', 'ACB', gC], P],
        lines: [{ t: .12, r: [0, 2], s: '\\hat{AOB} = 50°', c: 'red', strike: .4 }, { t: .62, r: [1, 2], s: '\\hat{ACB} = 130°', c: 'red', strike: .92 }],
        tts: 'Bẫy hay gặp, lấy góc A O B bằng năm mươi độ, hoặc quên chia đôi, ghi góc A C B một trăm ba mươi độ!' },
      { type: 'geo', step: 'THỬ SỨC', fig: 't2', cheer: 2, pad: .6,
        ops: [circ, MA, MB, CA, CB, [.24, 'ang', 'AMB', { c: 'red', r: 52, lab: '70°', lr: 28 }], [.64, 'ang', 'ACB', { c: 'purple', r: 52, lab: '?', lr: 22 }], P],
        lines: [{ t: .2, r: [0, 2], s: '\\hat{AMB} = 70°', c: 'red' }, { t: .62, r: [1, 2], s: '\\hat{ACB} = ?', c: 'purple', hl: 'hlY' }],
        tts: 'Thử sức, nếu góc A M B bằng bảy mươi độ, thì góc A C B bằng bao nhiêu?' },
      { type: 'outro', answerLabel: 'Thử sức', answer: '\\hat{AMB} = 70°\n\\hat{ACB} = ?', grade: false, cta: 'Comment đáp án nhé!', follow: 'Lưu lại để ôn thi vào 10',
        tts: 'Lưu video, và comment đáp án nhé!' }
    ]
  };
})();
