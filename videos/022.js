// Series Hình học & Đường tròn – Tập 3: góc nội tiếp chắn cung và góc giữa tiếp tuyến với dây, bẫy nhìn nhầm cung bị chắn
// Đề: (O; R), cung nhỏ AB = 120 độ, C trên cung lớn AB, tia tiếp tuyến Ax về phía cung nhỏ AB. Chứng minh xAB = ACB, tính số đo.
// ACB = 120/2 = 60 (góc nội tiếp, SGK KNTT tập 2 tr.69). xAB: tam giác OAB cân, AOB = 120 -> OAB = 30; Ax vuông góc OA -> xAB = 90 - 30 = 60.
// Định lí góc tạo bởi tia tiếp tuyến và dây cung KHÔNG có trong SGK KNTT tập 2 -> chỉ nhắc như mẹo nhận ra nhanh.
// Thử sức: cung nhỏ AB = 80 độ -> ACB = 40 độ (hình g2 vẽ đúng 80 độ).
(() => {
  const R = 2, rad = a => a * Math.PI / 180, on = a => [R * Math.cos(rad(a)), R * Math.sin(rad(a))];
  const mk = (a, b, c, L, lo) => { const A = on(a); return { pts: { O: [0, 0], A, B: on(b), C: on(c), x: [A[0] - L * Math.sin(rad(a)), A[1] + L * Math.cos(rad(a))] }, ray: 'x', view: [-2.9, 2.9, -2.8, 2.5], lab: { O: lo, A: [-25, 4], B: [25, 4], C: [-12, -26], x: [-28, -4] } }; };
  const circ = [-1, 'circ', 'OA'], AB = [-1, 'seg', 'AB'], CA = [-1, 'seg', 'CA'], CB = [-1, 'seg', 'CB'], Ax = [-1, 'seg', 'Ax', { c: 'orange' }], P = [-1, 'pt', 'OABCx'];
  const XA = [-2.9, 2.9, -2.8, 2.5], GAN = [-2.45, 2.45, -2.85, 1.2];
  const cung = { c: 'blue', lab: '120°', m: .62 };
  window.VIDEO = {
    tag: 'Series Hình học & Đường tròn_Tập 3',
    title: 'Góc chắn cung',
    meta: { theme: 'hinh', target: [50, 68] },
    figs: { g1: mk(210, 330, 108, 1.85, [23, -13]), g2: mk(230, 310, 108, 1.5, [-23, -6]) },
    scenes: [
      { type: 'hook', text: 'Bẫy góc\nchắn cung', hl: 'Bẫy', sub: 'Nhìn đúng cung, chắc điểm!',
        tts: 'Tính góc nội tiếp, mà nhìn nhầm cung bị chắn, là mất điểm oan ngay!' },
      { type: 'geo', step: 'ĐỀ BÀI', fig: 'g1', cheer: 2, pad: .4,
        ops: [[0, 'circ', 'OA'], [.1, 'pt', 'O'], [.18, 'pt', 'AB'], [.24, 'arc', 'OAB', cung], [.5, 'pt', 'C'], [.56, 'seg', 'CA'], [.6, 'seg', 'CB'], [.72, 'seg', 'Ax', { c: 'orange', w: 7 }], [.78, 'pt', 'x'], [.9, 'seg', 'AB']],
        lines: [{ t: .2, r: [0, 3], s: '\\cung{AB} nhỏ = 120°', c: 'blue' }, { t: .5, r: [1, 3], s: 'C trên cung lớn' }, { t: .72, r: [2, 3], s: 'Tiếp tuyến Ax', c: 'orange' }],
        tts: 'Cho đường tròn tâm O, cung nhỏ A B bằng một trăm hai mươi độ, C nằm trên cung lớn. Tia tiếp tuyến A x về phía cung nhỏ.' },
      { type: 'geo', step: 'YÊU CẦU', fig: 'g1', keep: true, cheer: 2, pad: .4,
        ops: [circ, [-1, 'arc', 'OAB', cung], CA, CB, AB, Ax, [.08, 'ang', 'xAB', { c: 'red', r: 46, lab: '?', lr: 22 }], [.26, 'ang', 'ACB', { c: 'red', r: 52, lab: '?', lr: 22 }], P],
        lines: [{ t: .02, r: [0, 3], s: 'Chứng minh' }, { t: .1, r: [1, 3], s: '\\hat{xAB} = \\hat{ACB}', c: 'red', hl: 'hlY' }, { t: .6, r: [2, 3], s: 'Tính từng góc!' }],
        tts: 'Chứng minh góc x A B bằng góc A C B. Ta tính riêng từng góc nhé!' },
      { type: 'geo', step: 'GÓC NỘI TIẾP', fig: 'g1', keep: true, cheer: 2, pad: .6,
        ops: [circ, [-1, 'arc', 'OAB', cung], AB, Ax, [.02, 'seg', 'CA', { c: 'blue', w: 8 }], [.06, 'seg', 'CB', { c: 'blue', w: 8 }], CA, CB, [.1, 'ang', 'ACB', { c: 'blue', r: 52 }], [.82, 'ang', 'ACB', { c: 'blue', r: 52, lab: '60°', lr: 30 }], P],
        lines: [{ t: .12, r: [0, 2], s: '\\hat{ACB} nội tiếp', c: 'blue' }, { t: .52, u: .8, r: [1, 2], s: '= \\frac{1}{2} · 120°' }, { t: .82, r: [1, 2], s: '\\hat{ACB} = 60°', c: 'red', hl: 'hlY' }],
        tts: 'Góc A C B nội tiếp, chắn cung nhỏ A B, nên bằng nửa một trăm hai mươi độ, là sáu mươi độ.' },
      { type: 'geo', step: 'TAM GIÁC OAB CÂN', fig: 'g1', keep: true, cam: [[-1, XA], [0, GAN]], cheer: 2, pad: .6,
        ops: [[.04, 'poly', 'OAB', { fill: 'rgba(253,224,71,.5)' }], circ, AB, Ax, [.04, 'seg', 'OA'], [.1, 'seg', 'OB'], [.16, 'tick', 'OA', { c: 'green', n: 2, m: .4 }], [.2, 'tick', 'OB', { c: 'green', n: 2, m: .4 }], [.42, 'ang', 'AOB', { c: 'purple', r: 26, lab: '120°', lr: 20 }], [.84, 'ang', 'OAB', { c: 'green', r: 50, lab: '30°', lr: 28 }], [-1, 'pt', 'OABx']],
        lines: [{ t: .04, r: [0, 3], s: 'ΔOAB cân tại O', c: 'green' }, { t: .4, r: [1, 3], s: '\\hat{AOB} = 120°', c: 'purple' }, { t: .74, r: [2, 3], s: '⇒ \\hat{OAB} = 30°', c: 'green', hl: 'hlG' }],
        tts: 'Tam giác O A B cân, góc ở tâm một trăm hai mươi độ, nên góc O A B bằng ba mươi độ.' },
      { type: 'geo', step: 'GÓC xAB', fig: 'g1', keep: true, cam: [[-1, GAN]], cheer: .78, pad: .9,
        ops: [[-1, 'poly', 'OAB', { fill: 'rgba(253,224,71,.5)' }], circ, AB, Ax, [-1, 'seg', 'OA'], [-1, 'seg', 'OB'], [-1, 'ang', 'AOB', { c: 'purple', r: 26, lab: '120°', lr: 20 }], [-1, 'ang', 'OAB', { c: 'green', r: 50, lab: '30°', lr: 28 }], [.04, 'seg', 'Ax', { c: 'orange', w: 8 }], [.16, 'right', 'OAx', { lab: '', till: .42 }], [.44, 'ang', 'xAB', { c: 'red', r: 46 }], [.7, 'ang', 'xAB', { c: 'red', r: 46, lab: '60°', lr: 30 }], [-1, 'pt', 'OABx']],
        lines: [{ t: .04, u: .74, r: [0, 3], s: 'Ax ⊥ OA', c: 'orange' }, { t: .36, u: .74, r: [1, 3], s: '\\hat{xAB} = 90° − 30°' }, { t: .62, u: .74, r: [2, 3], s: '= 60°', c: 'red', hl: 'hlY' }, { t: .78, r: [0, 2], s: '\\hat{xAB} = \\hat{ACB}', c: 'red' }, { t: .82, r: [1, 2], s: '= 60°', c: 'red', hl: 'hlY' }],
        tts: 'Tiếp tuyến A x vuông góc O A, nên góc x A B bằng chín mươi trừ ba mươi, là sáu mươi độ. Vậy hai góc bằng nhau!' },
      { type: 'geo', step: 'MẸO NHẬN RA NHANH', fig: 'g1', cheer: 2, pad: .7,
        ops: [circ, CA, CB, AB, Ax, [.04, 'ang', 'ACB', { c: 'blue', r: 52 }], [.08, 'ang', 'xAB', { c: 'blue', r: 46 }], [.22, 'arc', 'OAB', cung], P],
        lines: [{ t: .06, r: [0, 3], s: 'Cùng chắn \\cung{AB}', c: 'blue', hl: 'hlB' }, { t: .42, r: [1, 3], s: '⇒ bằng nhau' }, { t: .62, r: [2, 3], s: 'Vẫn phải chứng minh', c: 'red', hl: 'hlY' }],
        tts: 'Nhận ra nhanh, hai góc cùng chắn cung nhỏ A B thì bằng nhau, nhưng vào bài vẫn phải chứng minh nhé!' },
      { type: 'geo', fig: 'g1', stamp: 'BẪY!', bad: .03, cheer: 2, pad: .9,
        ops: [circ, CA, CB, AB, Ax, [-1, 'ang', 'ACB', { c: 'blue', r: 52 }], [.16, 'arc', 'OAB', { c: 'red', big: 1, lab: '240°', m: .2, off: 44 }], [.78, 'arc', 'OAB', cung], P],
        lines: [{ t: .14, r: [0, 3], s: 'Cung lớn = 240°', c: 'red', strike: .74 }, { t: .5, r: [1, 3], s: 'ra góc 120°: SAI', c: 'red' }, { t: .78, r: [2, 3], s: 'Lấy cung TRONG góc', c: 'blue', hl: 'hlB' }],
        tts: 'Bẫy đây, nhìn nhầm cung lớn, hai trăm bốn mươi độ, là ra góc sai. Luôn lấy cung nằm trong góc!' },
      { type: 'geo', step: 'THỬ SỨC', fig: 'g2', cheer: 2, pad: .6,
        ops: [circ, CA, CB, [.2, 'arc', 'OAB', { c: 'blue', lab: '80°' }], [.6, 'ang', 'ACB', { c: 'red', r: 58, lab: '?', lr: 24 }], [-1, 'pt', 'OABC']],
        lines: [{ t: .18, r: [0, 2], s: '\\cung{AB} nhỏ = 80°', c: 'blue' }, { t: .6, r: [1, 2], s: '\\hat{ACB} = ?', c: 'red', hl: 'hlY' }],
        tts: 'Thử sức, nếu cung nhỏ A B bằng tám mươi độ, thì góc A C B bằng bao nhiêu?' },
      { type: 'outro', answerLabel: 'Thử sức', answer: '\\cung{AB} nhỏ = 80°\n\\hat{ACB} = ?', grade: false, cta: 'Comment đáp án nhé!', follow: 'Lưu lại để ôn thi vào 10',
        tts: 'Lưu video, và comment đáp án nhé!' }
    ]
  };
})();
