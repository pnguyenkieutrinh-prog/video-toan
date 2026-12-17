// Series Hình học & Đường tròn – Tập 1: chứng minh tứ giác nội tiếp theo đúng cách của SGK Toán 9 Kết nối tri thức (bài 29)
// Tam giác ABC nhọn, đường cao BD, CE cắt nhau tại H. AEH vuông tại E, ADH vuông tại D, chung cạnh huyền AH.
// I là trung điểm AH -> IA = IH = IE = ID -> A, E, H, D cùng thuộc đường tròn tâm I. (Giống HĐ1 tr.80 và bài 9.40a tr.92)
// SGK chỉ có định lí thuận (nội tiếp -> tổng hai góc đối 180 độ, tr.81), KHÔNG có dấu hiệu nhận biết -> chỉ nhắc để nhận ra nhanh.
// Thử sức: BEDC nội tiếp, tâm là trung điểm BC (giống Luyện tập 1 tr.81).
(() => {
  const FULL = [-2.95, 3.35, -.6, 5.15], NEAR = [-2.3, 2.1, .72, 5.1], Dm = { d: 1 }, Alt = { c: 'orange', d: 1 }, Y = { fill: 'rgba(253,224,71,.42)' }, Bl = { c: 'blue' };
  const base = [[-1, 'seg', 'AB', Dm], [-1, 'seg', 'BC', Dm], [-1, 'seg', 'CA', Dm], [-1, 'seg', 'BD', Alt], [-1, 'seg', 'CE', Alt]];
  const quad = [[-1, 'poly', 'AEHD', Y], [-1, 'edge', 'AEHD', { c: 'ink' }]], vuong = [[-1, 'right', 'AEH', { c: 'blue', lab: '' }], [-1, 'right', 'ADH', { c: 'blue', lab: '' }]], pts = [-1, 'pt', 'ABCDEH'];
  const huyen = [-1, 'diag', 'AH', { c: 'red', w: 7 }], G = { c: 'green', w: 6 }, tk = (t, e) => [t, 'tick', e, { c: 'green', n: 2 }];
  const on = a => [2 * Math.cos(a * Math.PI / 180), 2 * Math.sin(a * Math.PI / 180)];
  window.VIDEO = {
    tag: 'Series Hình học & Đường tròn_Tập 1',
    title: 'Tứ giác nội tiếp',
    meta: { theme: 'hinh', target: [50, 68] },
    figs: {
      h1: {
        pts: { A: [-.2, 4.5], B: [-2.3, 0], C: [2.7, 0], D: 'foot B AC', E: 'foot C AB', H: 'meet BD CE', I: [-.2, (4.5 + 2.1 * 2.9 / 4.5) / 2] }, view: FULL,
        lab: { A: [0, -26], B: [-8, 27], C: [8, 27], D: [35, -17], E: [-36, -14], H: [0, 30], I: [-19, -13] }
      },
      h0: { pts: { O: [0, 0], A: on(118), B: on(180), C: on(-78), D: on(0) }, view: [-2.8, 2.8, -2.6, 2.6], lab: { A: [-12, -26], B: [-26, 0], C: [4, 30], D: [26, 0], O: [0, 26] } }
    },
    scenes: [
      { type: 'hook', text: 'Bẫy tứ giác\nnội tiếp', hl: 'Bẫy', sub: 'Viết đúng sách, chắc điểm hơn!',
        tts: 'Chứng minh tứ giác nội tiếp, mà viết thiếu căn cứ, là dễ mất điểm oan!' },
      { type: 'geo', step: 'CÁCH CỦA SÁCH', fig: 'h0', cheer: 2, pad: .6,
        ops: [[.06, 'pt', 'ABCD'], [.12, 'edge', 'ABCD', { c: 'ink', w: 6 }], [.3, 'circ', 'OA'], [.6, 'poly', 'ABD', { fill: 'rgba(96,165,250,.4)' }], [.66, 'poly', 'CBD', { fill: 'rgba(250,204,21,.45)' }], [.7, 'right', 'BAD', { lab: '' }], [.74, 'right', 'BCD', { lab: '' }], [.84, 'diag', 'BD', { c: 'red', w: 8 }]],
        lines: [{ t: .06, u: .54, r: [0, 2], s: '4 đỉnh cùng nằm trên' }, { t: .3, u: .54, r: [1, 2], s: 'một đường tròn', c: 'green', hl: 'hlG' }, { t: .6, r: [0, 2], s: 'Tìm 2 tam giác vuông' }, { t: .82, r: [1, 2], s: 'chung cạnh huyền!', c: 'red', hl: 'hlY' }],
        tts: 'Tứ giác nội tiếp, là bốn đỉnh cùng nằm trên một đường tròn. Mẹo đây, tìm hai tam giác vuông chung cạnh huyền.' },
      { type: 'geo', step: 'ĐỀ BÀI', fig: 'h1', cheer: 2, pad: .3,
        ops: [[0, 'seg', 'AB'], [.05, 'seg', 'BC'], [.1, 'seg', 'CA'], [.14, 'pt', 'ABC'], [.3, 'seg', 'BD', { c: 'orange' }], [.36, 'pt', 'D'], [.42, 'seg', 'CE', { c: 'orange' }], [.48, 'pt', 'E'], [.56, 'pt', 'H'], [.74, 'poly', 'AEHD', Y], [.76, 'edge', 'AEHD', { c: 'ink' }]],
        lines: [{ t: .24, u: .68, r: [0, 2], s: 'Đường cao BD, CE' }, { t: .52, u: .68, r: [1, 2], s: 'cắt nhau tại H' }, { t: .71, r: [0, 2], s: 'Chứng minh' }, { t: .76, r: [1, 2], s: 'AEHD nội tiếp', hl: 'hlY' }],
        tts: 'Tam giác nhọn A B C, hai đường cao B D và C E cắt nhau tại H, chứng minh tứ giác A E H D nội tiếp.' },
      { type: 'geo', step: 'HAI TAM GIÁC VUÔNG', fig: 'h1', keep: true, cheer: 2, pad: .4, dim: 0, dimPts: 'BC', cam: [[-1, FULL], [0, NEAR]],
        ops: [...base, quad[1], [.22, 'right', 'AEH', Bl], [.3, 'poly', 'AEH', { fill: 'rgba(96,165,250,.4)' }], [.72, 'right', 'ADH', Bl], [.8, 'poly', 'ADH', { fill: 'rgba(250,204,21,.45)' }], pts],
        lines: [{ t: .02, u: .48, r: [0, 2], s: 'CE ⊥ AB' }, { t: .24, u: .48, r: [1, 2], s: '⇒ ΔAEH vuông tại E', c: 'blue', hl: 'hlB' }, { t: .52, r: [0, 2], s: 'BD ⊥ AC' }, { t: .74, r: [1, 2], s: '⇒ ΔADH vuông tại D', c: 'blue', hl: 'hlB' }],
        tts: 'C E vuông góc A B, nên tam giác A E H vuông tại E. B D vuông góc A C, nên tam giác A D H vuông tại D.' },
      { type: 'geo', step: 'CHUNG CẠNH HUYỀN', fig: 'h1', keep: true, cheer: 2, pad: .7, dim: -9, dimPts: 'BC', cam: [[-1, NEAR]],
        ops: [...base, ...quad, ...vuong, [.22, 'diag', 'AH', { c: 'red', w: 7 }], [.46, 'pt', 'I'], tk(.66, 'IA'), tk(.71, 'IH'), [.76, 'diag', 'IE', G], tk(.8, 'IE'), [.86, 'diag', 'ID', G], tk(.9, 'ID'), pts],
        lines: [{ t: .16, r: [0, 3], s: 'Chung cạnh huyền AH', c: 'red' }, { t: .42, r: [1, 3], s: 'I là trung điểm AH' }, { t: .66, r: [2, 3], s: 'IA = IH = IE = ID', c: 'green', hl: 'hlG' }],
        tts: 'Hai tam giác vuông này chung cạnh huyền A H. Gọi I là trung điểm A H, thì I A, I H, I E, I D bằng nhau.' },
      { type: 'geo', step: 'KẾT LUẬN', fig: 'h1', keep: true, cheer: .62, pad: .9, dim: -9, dimPts: 'BC', cam: [[-1, NEAR]],
        ops: [...base, ...quad, ...vuong, huyen, [-1, 'diag', 'IE', G], [-1, 'diag', 'ID', G], tk(-1, 'IA'), tk(-1, 'IH'), tk(-1, 'IE'), tk(-1, 'ID'), [.2, 'circ', 'IA', { c: 'green', w: 7 }], pts, [-1, 'pt', 'I']],
        lines: [{ t: .04, r: [0, 3], s: 'A, E, H, D cùng thuộc' }, { t: .34, r: [1, 3], s: 'đường tròn tâm I', c: 'green' }, { t: .64, r: [2, 3], s: '⇒ AEHD nội tiếp', c: 'green', hl: 'hlG' }],
        tts: 'Vậy bốn điểm A, E, H, D cùng thuộc đường tròn tâm I, nên tứ giác A E H D nội tiếp!' },
      { type: 'geo', fig: 'h1', stamp: 'LƯU Ý!', bad: .03, cheer: 2, pad: .9, dim: -9, dimPts: 'BC', cam: [[-1, NEAR]],
        ops: [...base, ...quad, [.06, 'right', 'AEH', Bl], [.12, 'right', 'ADH', Bl], pts],
        lines: [{ t: .06, r: [0, 3], s: '\\hat{AEH} + \\hat{ADH} = 180°', c: 'blue' }, { t: .34, r: [1, 3], s: 'chỉ để nhận ra nhanh' }, { t: .72, r: [2, 3], s: 'ĐỪNG viết thẳng!', c: 'red', hl: 'hlY' }],
        tts: 'Lưu ý, tổng hai góc đối bằng một trăm tám mươi độ, chỉ để nhận ra nhanh. Sách Kết nối tri thức không nêu dấu hiệu này, đừng viết thẳng nhé!' },
      { type: 'geo', step: 'THỬ SỨC', fig: 'h1', cheer: 2, pad: .5,
        ops: [...base, pts, [.15, 'poly', 'BEDC', { fill: 'rgba(96,165,250,.42)' }], [.18, 'edge', 'BEDC', { c: 'red' }]],
        lines: [{ t: .15, r: [0, 2], s: 'BEDC nội tiếp không?' }, { t: .7, r: [1, 2], s: 'Tâm ở đâu?', c: 'red', hl: 'hlY' }],
        tts: 'Thử sức, tứ giác B E D C có nội tiếp không, và tâm nằm ở đâu?' },
      { type: 'outro', answerLabel: 'Thử sức', answer: 'BEDC nội tiếp?\nTâm ở đâu?', grade: false, cta: 'Comment đáp án nhé!', follow: 'Lưu lại để ôn thi vào 10',
        tts: 'Comment đáp án bên dưới nhé!' }
    ]
  };
})();
