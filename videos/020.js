// Series Hình học & Đường tròn – Tập 1: tứ giác nội tiếp – hai dấu hiệu hay dùng, bẫy nhìn nhầm đỉnh đối, cách viết chuẩn
// Tam giác ABC nhọn, đường cao BD, CE cắt nhau tại H. Vòng A-E-H-D: cặp đối (E, D) và (A, H); AEH + ADH = 90 + 90 = 180 -> nội tiếp.
// Viết chuẩn: tam giác AEH vuông tại E, ADH vuông tại D, chung cạnh huyền AH -> A, E, H, D cùng thuộc đường tròn đường kính AH.
// Thử sức: BEDC nội tiếp (E, D kề nhau trong BEDC, cùng nhìn BC dưới góc 90). Ngân sách lời đọc ~190 âm tiết.
(() => {
  const FULL = [-2.95, 3.35, -.6, 5.15], NEAR = [-2.3, 2.1, .72, 5.1], Dm = { d: 1 }, Alt = { c: 'orange', d: 1 }, Y = { fill: 'rgba(253,224,71,.42)' }, Bl = { c: 'blue' };
  const base = [[-1, 'seg', 'AB', Dm], [-1, 'seg', 'BC', Dm], [-1, 'seg', 'CA', Dm], [-1, 'seg', 'BD', Alt], [-1, 'seg', 'CE', Alt]];
  const quad = [[-1, 'poly', 'AEHD', Y], [-1, 'edge', 'AEHD', { c: 'ink' }]], right = [[-1, 'right', 'AEH', Bl], [-1, 'right', 'ADH', Bl]], pts = [-1, 'pt', 'ABCDEH'];
  window.VIDEO = {
    tag: 'Series Hình học & Đường tròn_Tập 1',
    title: 'Tứ giác nội tiếp',
    meta: { theme: 'hinh', target: [50, 66] },
    figs: { h1: {
      pts: { A: [-.2, 4.5], B: [-2.3, 0], C: [2.7, 0], D: 'foot B AC', E: 'foot C AB', H: 'meet BD CE' }, view: FULL,
      lab: { A: [0, -26], B: [-8, 27], C: [8, 27], D: [35, -17], E: [-36, -14], H: [0, 30] }
    } },
    scenes: [
      { type: 'hook', text: 'Bẫy tứ giác\nnội tiếp', hl: 'Bẫy', sub: 'Nhìn đúng đỉnh đối, không mất điểm!',
        tts: 'Chứng minh tứ giác nội tiếp, mà nhìn nhầm đỉnh đối, là mất điểm ngay từ ý đầu!' },
      { type: 'signs', title: '2 dấu hiệu hay dùng', kinds: [0, 2], at: [.12, .48], pick: 0,
        items: ['Tổng hai góc đối\n= 180°', 'Hai đỉnh kề nhìn 1 cạnh\ndưới các góc bằng nhau'],
        tts: 'Hai dấu hiệu hay dùng, một, tổng hai góc đối bằng một trăm tám mươi độ, hai, hai đỉnh kề nhau cùng nhìn một cạnh dưới các góc bằng nhau.' },
      { type: 'geo', step: 'ĐỀ BÀI', fig: 'h1', cheer: 2, pad: .9,
        ops: [[0, 'seg', 'AB'], [.07, 'seg', 'BC'], [.14, 'seg', 'CA'], [.18, 'pt', 'ABC'], [.42, 'seg', 'BD', { c: 'orange' }], [.5, 'pt', 'D'], [.58, 'seg', 'CE', { c: 'orange' }], [.66, 'pt', 'E'], [.78, 'pt', 'H'], [.88, 'poly', 'AEHD', Y], [.88, 'edge', 'AEHD', { c: 'ink' }]],
        lines: [{ t: .3, u: .82, r: [0, 2], s: 'Đường cao BD, CE' }, { t: .72, u: .82, r: [1, 2], s: 'cắt nhau tại H' }, { t: .86, r: [0, 2], s: 'Chứng minh' }, { t: .9, r: [1, 2], s: 'AEHD nội tiếp', hl: 'hlY' }],
        tts: 'Xét tam giác nhọn A B C, có hai đường cao B D và C E cắt nhau tại H.' },
      { type: 'geo', step: 'HAI GÓC VUÔNG', fig: 'h1', keep: true, cheer: 2, pad: .3, dim: 0, dimPts: 'BC', cam: [[-1, FULL], [0, NEAR]],
        ops: [...base, ...quad, [.22, 'right', 'AEH', Bl], [.7, 'right', 'ADH', Bl], pts],
        lines: [{ t: .02, u: .46, r: [0, 2], s: 'CE ⊥ AB' }, { t: .22, u: .46, r: [1, 2], s: '⇒ \\hat{AEH} = 90°', hl: 'hlB' }, { t: .5, r: [0, 2], s: 'BD ⊥ AC' }, { t: .7, r: [1, 2], s: '⇒ \\hat{ADH} = 90°', hl: 'hlB' }],
        tts: 'Vì C E vuông góc A B, nên góc A E H bằng chín mươi độ. Vì B D vuông góc A C, nên góc A D H bằng chín mươi độ.' },
      { type: 'geo', step: 'CHỐT LỜI GIẢI', fig: 'h1', keep: true, cheer: .74, pad: .7, dim: -9, dimPts: 'BC', cam: [[-1, NEAR]],
        ops: [...base, ...quad, ...right, pts, [.44, 'ring', 'E', { c: 'red' }], [.5, 'ring', 'D', { c: 'red' }]],
        lines: [{ t: .02, r: [0, 3], s: '\\hat{AEH} + \\hat{ADH} = 180°' }, { t: .44, r: [1, 3], s: 'Hai góc đối nhau', c: 'red' }, { t: .74, r: [2, 3], s: '⇒ AEHD nội tiếp', c: 'green', hl: 'hlG' }],
        tts: 'Tổng hai góc bằng một trăm tám mươi độ, mà hai góc này ở vị trí đối nhau, nên A E H D nội tiếp.' },
      { type: 'geo', fig: 'h1', stamp: 'BẪY!', bad: .03, cheer: .84, pad: .9, dim: -9, dimPts: 'BC', cam: [[-1, NEAR]],
        ops: [...base, ...quad, pts, [.1, 'loop', 'AEHD', { c: 'red', gap: .45 }], [.46, 'ring', 'E', { c: 'blue' }], [.5, 'ring', 'D', { c: 'blue' }], [.5, 'diag', 'ED', { c: 'blue', dash: 1, w: 6 }], [.68, 'diag', 'AH', { c: 'purple', dash: 1, w: 6 }]],
        lines: [{ t: .1, r: [0, 3], s: 'A → E → H → D', c: 'red' }, { t: .48, r: [1, 3], s: 'E, D đối nhau', c: 'blue', hl: 'hlY' }, { t: .68, r: [2, 3], s: 'A, H đối nhau', c: 'purple' }],
        tts: 'Bẫy đây, đọc theo vòng, A, E, H, D, thì E và D đối nhau, còn A và H cũng đối nhau, đừng gọi nhầm nhé!' },
      { type: 'geo', step: 'VIẾT CHUẨN', fig: 'h1', cheer: .8, pad: .9, dim: -9, dimPts: 'BC', cam: [[-1, NEAR]],
        ops: [...base, ...quad, ...right, pts, [.32, 'diag', 'AH', { c: 'red', w: 8 }], [.6, 'circle', 'AH']],
        lines: [{ t: .04, u: .56, r: [0, 2], s: '2 tam giác vuông' }, { t: .32, u: .56, r: [1, 2], s: 'chung cạnh huyền AH', c: 'red' }, { t: .6, r: [0, 2], s: 'Cùng thuộc đường tròn', c: 'green' }, { t: .78, r: [1, 2], s: 'đường kính AH', c: 'green', hl: 'hlG' }],
        tts: 'Cách viết chuẩn, hai tam giác vuông chung cạnh huyền A H, nên bốn điểm cùng thuộc đường tròn đường kính A H.' },
      { type: 'geo', step: 'THỬ SỨC', fig: 'h1', cheer: 2, pad: .5,
        ops: [...base, pts, [.15, 'poly', 'BEDC', { fill: 'rgba(96,165,250,.42)' }], [.18, 'edge', 'BEDC', { c: 'red' }]],
        lines: [{ t: .15, r: [0, 2], s: 'Tứ giác BEDC' }, { t: .5, r: [1, 2], s: 'nội tiếp không?', hl: 'hlY' }],
        tts: 'Thử sức, tứ giác B E D C có nội tiếp không?' },
      { type: 'outro', answerLabel: 'Thử sức', answer: 'BEDC nội tiếp\nkhông?', grade: false, cta: 'Comment đáp án nhé!', follow: 'Lưu lại để ôn thi vào 10',
        tts: 'Comment đáp án bên dưới nhé!' }
    ]
  };
})();
