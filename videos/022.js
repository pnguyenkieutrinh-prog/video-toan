// Series Hình học & Đường tròn – Tập 3: góc nội tiếp & góc tạo bởi tia tiếp tuyến và dây cung cùng chắn một cung, bẫy nhìn nhầm cung
// Đề: (O; R), cung nhỏ AB = 120 độ, C trên cung lớn AB, tia tiếp tuyến Ax về phía cung nhỏ AB. Chứng minh xAB = ACB, tính số đo.
// ACB = 120/2 = 60. xAB = 60. Kiểm tra lại (không cần định lí tiếp tuyến – dây cung): OA = OB, AOB = 120 -> OAB = 30; OA vuông góc Ax -> xAB = 90 - 30 = 60.
// Thử sức: cung nhỏ AB = 80 độ -> ACB = 40 độ (hình g2 vẽ đúng 80 độ).
(() => {
  const R = 2, rad = a => a * Math.PI / 180, on = a => [R * Math.cos(rad(a)), R * Math.sin(rad(a))];
  const mk = (a, b, c, L, lo) => { const A = on(a); return { pts: { O: [0, 0], A, B: on(b), C: on(c), x: [A[0] - L * Math.sin(rad(a)), A[1] + L * Math.cos(rad(a))] }, ray: 'x', view: [-2.9, 2.9, -2.8, 2.5], lab: { O: lo, A: [-25, 4], B: [25, 4], C: [-12, -26], x: [-28, -4] } }; };
  const circ = [-1, 'circ', 'OA'], AB = [-1, 'seg', 'AB'], CA = [-1, 'seg', 'CA'], CB = [-1, 'seg', 'CB'], Ax = [-1, 'seg', 'Ax', { c: 'orange' }], P = [-1, 'pt', 'OABCx'];
  const cung = { c: 'blue', lab: '120°', m: .62 };
  window.VIDEO = {
    tag: 'Series Hình học & Đường tròn_Tập 3',
    title: 'Góc chắn cung',
    meta: { theme: 'hinh', target: [50, 68] },
    figs: { g1: mk(210, 330, 108, 1.85, [23, -13]), g2: mk(230, 310, 108, 1.5, [-23, -6]) },
    scenes: [
      { type: 'hook', text: 'Bẫy góc\nchắn cung', hl: 'Bẫy', sub: 'Nhìn đúng cung, chắc điểm!',
        tts: 'Góc nội tiếp, góc tiếp tuyến dây cung, nhìn nhầm cung bị chắn, là mất điểm oan!' },
      { type: 'geo', step: 'ĐỀ BÀI', fig: 'g1', cheer: 2, pad: .4,
        ops: [[0, 'circ', 'OA'], [.1, 'pt', 'O'], [.18, 'pt', 'AB'], [.24, 'arc', 'OAB', cung], [.5, 'pt', 'C'], [.56, 'seg', 'CA'], [.6, 'seg', 'CB'], [.72, 'seg', 'Ax', { c: 'orange', w: 7 }], [.78, 'pt', 'x'], [.9, 'seg', 'AB']],
        lines: [{ t: .2, r: [0, 3], s: '\\cung{AB} nhỏ = 120°', c: 'blue' }, { t: .5, r: [1, 3], s: 'C trên cung lớn' }, { t: .72, r: [2, 3], s: 'Tiếp tuyến Ax', c: 'orange' }],
        tts: 'Cho đường tròn tâm O, cung nhỏ A B bằng một trăm hai mươi độ, C nằm trên cung lớn. Tia tiếp tuyến A x về phía cung nhỏ.' },
      { type: 'geo', step: 'MẸO', fig: 'g1', keep: true, cheer: .74, pad: .6,
        ops: [circ, [-1, 'arc', 'OAB', { ...cung, till: .62 }], CA, CB, AB, Ax, [.08, 'ang', 'xAB', { c: 'red', r: 46 }], [.2, 'ang', 'ACB', { c: 'red', r: 52 }], [.62, 'arc', 'OAB', { ...cung, w: 16 }], P],
        lines: [{ t: .02, u: .5, r: [0, 2], s: 'Chứng minh' }, { t: .1, u: .5, r: [1, 2], s: '\\hat{xAB} = \\hat{ACB}', c: 'red', hl: 'hlY' }, { t: .54, r: [0, 2], s: 'Cùng chắn' }, { t: .66, r: [1, 2], s: 'cung nhỏ AB!', c: 'blue', hl: 'hlB' }],
        tts: 'Chứng minh góc x A B bằng góc A C B, và tính số đo. Mẹo đây, hai góc cùng chắn cung nhỏ A B!' },
      { type: 'geo', step: 'GÓC NỘI TIẾP', fig: 'g1', keep: true, cheer: 2, pad: .6,
        ops: [circ, [-1, 'arc', 'OAB', cung], AB, Ax, [.02, 'seg', 'CA', { c: 'blue', w: 8 }], [.06, 'seg', 'CB', { c: 'blue', w: 8 }], CA, CB, [.1, 'ang', 'ACB', { c: 'blue', r: 52 }], [.82, 'ang', 'ACB', { c: 'blue', r: 52, lab: '60°', lr: 30 }], P],
        lines: [{ t: .12, r: [0, 2], s: '\\hat{ACB} nội tiếp', c: 'blue' }, { t: .52, u: .8, r: [1, 2], s: '= \\frac{1}{2} · 120°' }, { t: .82, r: [1, 2], s: '\\hat{ACB} = 60°', c: 'red', hl: 'hlY' }],
        tts: 'Góc A C B là góc nội tiếp, chắn cung nhỏ A B, nên bằng nửa một trăm hai mươi độ, là sáu mươi độ.' },
      { type: 'geo', step: 'GÓC TIẾP TUYẾN', fig: 'g1', keep: true, cheer: .86, pad: .8,
        ops: [circ, [-1, 'arc', 'OAB', cung], CA, CB, AB, Ax, [-1, 'ang', 'ACB', { c: 'blue', r: 52, lab: '60°', lr: 30 }], [.14, 'seg', 'Ax', { c: 'blue', w: 8 }], [.24, 'seg', 'AB', { c: 'blue', w: 8 }], [.3, 'ang', 'xAB', { c: 'blue', r: 46 }], [.68, 'ang', 'xAB', { c: 'blue', r: 46, lab: '60°', lr: 34 }], P],
        lines: [{ t: .02, u: .8, r: [0, 2], s: 'Cũng chắn \\cung{AB}', c: 'blue' }, { t: .62, u: .8, r: [1, 2], s: '⇒ \\hat{xAB} = 60°', hl: 'hlB' }, { t: .84, r: [0, 2], s: '\\hat{xAB} = \\hat{ACB}', c: 'red' }, { t: .86, r: [1, 2], s: '= 60°', c: 'red', hl: 'hlY' }],
        tts: 'Góc x A B tạo bởi tia tiếp tuyến và dây cung, cũng chắn cung nhỏ A B, nên cũng bằng sáu mươi độ. Vậy hai góc bằng nhau!' },
      { type: 'geo', step: 'CHỨNG MINH LẠI', fig: 'g1', keep: true, cam: [[-1, [-2.9, 2.9, -2.8, 2.5]], [0, [-2.45, 2.45, -2.85, 1.2]]], cheer: .86, pad: .8,
        ops: [[.06, 'poly', 'OAB', { fill: 'rgba(253,224,71,.5)' }], circ, AB, Ax, [.08, 'seg', 'OA'], [.12, 'seg', 'OB'], [.18, 'tick', 'OA', { c: 'green', n: 2, m: .4 }], [.22, 'tick', 'OB', { c: 'green', n: 2, m: .4 }], [.3, 'ang', 'AOB', { c: 'purple', r: 26, lab: '120°', lr: 20 }], [.42, 'ang', 'OAB', { c: 'green', r: 50, lab: '30°', lr: 28 }], [.62, 'right', 'OAx', { lab: '' }], [.86, 'ang', 'xAB', { c: 'red', r: 46, lab: '60°', lr: 30 }], [-1, 'pt', 'OABx']],
        lines: [{ t: .1, r: [0, 3], s: 'ΔOAB cân tại O', c: 'green' }, { t: .4, r: [1, 3], s: '⇒ \\hat{OAB} = 30°' }, { t: .64, r: [2, 3], s: '90° − 30° = 60°', c: 'red', hl: 'hlY' }],
        tts: 'Chứng minh lại cho chắc, tam giác O A B cân, góc O A B bằng ba mươi độ, chín mươi trừ ba mươi, đúng sáu mươi độ!' },
      { type: 'geo', fig: 'g1', stamp: 'BẪY!', bad: .03, cheer: 2, pad: .9,
        ops: [circ, CA, CB, AB, Ax, [-1, 'ang', 'ACB', { c: 'blue', r: 52 }], [.16, 'arc', 'OAB', { c: 'red', big: 1, lab: '240°', m: .2, off: 44 }], [.78, 'arc', 'OAB', cung], P],
        lines: [{ t: .14, r: [0, 3], s: 'Cung lớn = 240°', c: 'red', strike: .74 }, { t: .5, r: [1, 3], s: 'ra góc 120°: SAI', c: 'red' }, { t: .78, r: [2, 3], s: 'Lấy cung TRONG góc', c: 'blue', hl: 'hlB' }],
        tts: 'Bẫy đây, nhìn nhầm cung lớn, hai trăm bốn mươi độ, là ra góc sai. Luôn lấy cung nằm bên trong góc nhé!' },
      { type: 'geo', step: 'THỬ SỨC', fig: 'g2', cheer: 2, pad: .6,
        ops: [circ, CA, CB, [.2, 'arc', 'OAB', { c: 'blue', lab: '80°' }], [.6, 'ang', 'ACB', { c: 'red', r: 58, lab: '?', lr: 24 }], [-1, 'pt', 'OABC']],
        lines: [{ t: .18, r: [0, 2], s: '\\cung{AB} nhỏ = 80°', c: 'blue' }, { t: .6, r: [1, 2], s: '\\hat{ACB} = ?', c: 'red', hl: 'hlY' }],
        tts: 'Thử sức, nếu cung nhỏ A B bằng tám mươi độ, thì góc A C B bằng bao nhiêu?' },
      { type: 'outro', answerLabel: 'Thử sức', answer: '\\cung{AB} nhỏ = 80°\n\\hat{ACB} = ?', grade: false, cta: 'Comment đáp án nhé!', follow: 'Lưu lại để ôn thi vào 10',
        tts: 'Lưu video, và comment đáp án nhé!' }
    ]
  };
})();
