// Series Hình học & Đường tròn – Tập 7: góc có đỉnh bên ngoài đường tròn
// Đề: hai cát tuyến MAB, MCD (A giữa M, B; C giữa M, D); cung nhỏ BD = 110, cung nhỏ AC = 40. Tính BMD.
// Công thức "nửa hiệu hai cung" KHÔNG có trong SGK KNTT -> chỉ là mẹo nhẩm. Lời giải chính:
// nối AD; BAD = 110/2 = 55, ADC = 40/2 = 20 (góc nội tiếp, tr.69 tập 2); BAD là góc ngoài của tam giác MAD -> BMD = 55 - 20 = 35.
// Thử sức: cung BD = 130, cung AC = 50 -> BMD = 65 - 25 = 40 (hình e2 vẽ đúng số đo).
(() => {
  const R = 2, rad = a => a * Math.PI / 180, on = a => [R * Math.cos(rad(a)), R * Math.sin(rad(a))];
  const mk = (ac, bd, sk) => ({ pts: { O: [0, 0], A: on(180 - ac / 2 + sk), C: on(180 + ac / 2 + sk), B: on(bd / 2 + sk * .3), D: on(-bd / 2 + sk * .3), M: 'meet AB CD' }, view: [-4.75, 2.75, -2.85, 3.1], lab: { O: [-2, -26], A: [-6, -28], C: [-4, 29], B: [20, -20], D: [20, 22], M: [-28, 0] } });
  const circ = [-1, 'circ', 'OA'], MB = [-1, 'seg', 'MB'], MD = [-1, 'seg', 'MD'], AD = [-1, 'seg', 'AD', { c: 'orange' }], P = [-1, 'pt', 'OABCDM'];
  const cB = { c: 'red', lab: '110°', off: -46 }, cA = { c: 'blue', lab: '40°', off: -34, m: .8 }, gM = { c: 'purple', r: 46, lab: '35°', lr: 28 };
  const gA = { c: 'red', r: 44, lab: '55°', lr: 28 }, gD = { c: 'blue', r: 66, lab: '20°', lr: 26 };
  window.VIDEO = {
    tag: 'Series Hình học & Đường tròn_Tập 7',
    title: 'Góc có đỉnh bên ngoài',
    meta: { theme: 'hinh', target: [50, 70] },
    figs: { e1: mk(40, 110, 10), e2: mk(50, 130, 10) },
    scenes: [
      { type: 'hook', text: 'Bẫy góc có đỉnh\nbên ngoài', hl: 'Bẫy', sub: 'Cung lớn trừ cung nhỏ, rồi chia đôi!',
        tts: 'Đỉnh bên ngoài đường tròn, mà đem cộng hai cung, là mất điểm ngay!' },
      { type: 'geo', step: 'ĐỀ BÀI', fig: 'e1', cheer: 2, pad: .4,
        ops: [[0, 'circ', 'OA'], [.04, 'pt', 'O'], [.08, 'pt', 'M'], [.1, 'seg', 'MB'], [.14, 'pt', 'AB'], [.17, 'seg', 'MD'], [.21, 'pt', 'CD'], [.4, 'arc', 'OBD', cB], [.64, 'arc', 'OAC', cA], [.88, 'ang', 'BMD', { ...gM, lab: '?', lr: 22 }]],
        lines: [{ t: .06, u: .38, r: [0, 2], s: 'Hai cát tuyến' }, { t: .14, u: .38, r: [1, 2], s: 'MAB và MCD' }, { t: .4, r: [0, 3], s: '\\cung{BD} nhỏ = 110°', c: 'red' }, { t: .64, r: [1, 3], s: '\\cung{AC} nhỏ = 40°', c: 'blue' }, { t: .88, r: [2, 3], s: 'Tính \\hat{BMD}', c: 'purple', hl: 'hlY' }],
        tts: 'Hai cát tuyến M A B, M C D, cắt đường tròn. Cung nhỏ B D một trăm mười độ, cung nhỏ A C bốn mươi độ. Tính góc B M D.' },
      { type: 'geo', step: 'MẸO NHẨM NHANH', fig: 'e1', keep: true, cheer: .82, pad: .6,
        ops: [circ, MB, MD, [-1, 'arc', 'OBD', cB], [-1, 'arc', 'OAC', cA], [-1, 'ang', 'BMD', { c: 'purple', r: 46 }], [.84, 'ang', 'BMD', gM], P],
        lines: [{ t: .12, r: [0, 3], s: 'Nửa hiệu hai cung', hl: 'hlB' }, { t: .5, r: [1, 3], s: '\\frac{1}{2} · (110° − 40°)' }, { t: .84, r: [2, 3], s: '= 35°', c: 'purple', hl: 'hlY' }],
        tts: 'Mẹo nhẩm, góc có đỉnh bên ngoài, bằng nửa hiệu hai cung bị chắn, ra ba mươi lăm độ.' },
      { type: 'geo', step: 'VÀO BÀI: NỐI A VỚI D', fig: 'e1', keep: true, cheer: 2, pad: .4,
        ops: [circ, MB, MD, [-1, 'arc', 'OBD', cB], [-1, 'arc', 'OAC', cA], [-1, 'ang', 'BMD', { ...gM, lab: '?', lr: 22 }], [.76, 'seg', 'AD', { c: 'orange', w: 8 }], P],
        lines: [{ t: .04, r: [0, 3], s: 'SGK KNTT không nêu' }, { t: .4, r: [1, 3], s: '⇒ phải chứng minh', c: 'red', hl: 'hlY' }, { t: .76, r: [2, 3], s: 'Nối A với D', c: 'orange' }],
        tts: 'Sách Kết nối tri thức không nêu sẵn, vào bài phải chứng minh. Nối A với D nhé!' },
      { type: 'geo', step: 'HAI GÓC NỘI TIẾP', fig: 'e1', keep: true, cheer: 2, pad: .7, dim: 0, dimPts: 'O',
        ops: [circ, MB, MD, AD, [-1, 'arc', 'OBD', cB], [-1, 'arc', 'OAC', cA], [.3, 'ang', 'BAD', { c: 'red', r: 44 }], [.5, 'ang', 'BAD', gA], [.68, 'ang', 'ADC', { c: 'blue', r: 66 }], [.86, 'ang', 'ADC', gD], P],
        lines: [{ t: .04, r: [0, 3], s: 'Nửa cung bị chắn', hl: 'hlY' }, { t: .34, r: [1, 3], s: '\\hat{BAD} = 55°', c: 'red' }, { t: .7, r: [2, 3], s: '\\hat{ADC} = 20°', c: 'blue' }],
        tts: 'Góc nội tiếp bằng nửa cung bị chắn, nên góc B A D năm mươi lăm độ, góc A D C hai mươi độ.' },
      { type: 'geo', step: 'GÓC NGOÀI TAM GIÁC MAD', fig: 'e1', keep: true, cheer: .86, pad: 1.1, dim: -9, dimPts: 'O',
        ops: [[.04, 'poly', 'MAD', { fill: 'rgba(253,224,71,.5)' }], circ, MB, MD, AD, [.06, 'edge', 'MAD', { c: 'ink' }], [-1, 'ang', 'BAD', gA], [-1, 'ang', 'ADC', gD], [.14, 'ang', 'BMD', { c: 'purple', r: 46 }], [.88, 'ang', 'BMD', gM], P],
        lines: [{ t: .04, u: .58, r: [0, 3], s: '\\hat{BAD} là góc ngoài', c: 'red' }, { t: .18, u: .58, r: [1, 3], s: 'của ΔMAD' }, { t: .32, u: .58, r: [2, 3], s: '= \\hat{M} + \\hat{ADM}', hl: 'hlY' }, { t: .6, r: [0, 2], s: '\\hat{BMD} = 55° − 20°' }, { t: .88, r: [1, 2], s: '= 35°', c: 'purple', hl: 'hlY' }],
        tts: 'Góc B A D là góc ngoài tam giác M A D, bằng góc M cộng góc D. Vậy góc M bằng năm mươi lăm trừ hai mươi, ba mươi lăm độ.' },
      { type: 'geo', fig: 'e1', stamp: 'BẪY!', bad: .03, cheer: 2, pad: 1.7,
        ops: [circ, MB, MD, [-1, 'arc', 'OBD', cB], [-1, 'arc', 'OAC', cA], [.14, 'ang', 'BMD', { ...gM, c: 'red', lab: '75°', till: .5 }], [.54, 'ang', 'BMD', { ...gM, c: 'red', lab: '70°', till: .9 }], [.93, 'ang', 'BMD', gM], P],
        lines: [{ t: .12, r: [0, 3], s: '\\hat{BMD} = 75°', c: 'red', strike: .46 }, { t: .54, r: [1, 3], s: '\\hat{BMD} = 70°', c: 'red', strike: .86 }, { t: .93, r: [2, 3], s: '\\hat{BMD} = 70° : 2', hl: 'hlG' }],
        tts: 'Bẫy đây, cộng hai cung rồi chia đôi, ra bảy mươi lăm độ, hoặc trừ mà quên chia đôi, ra bảy mươi độ, đều sai!' },
      { type: 'geo', step: 'THỬ SỨC', fig: 'e2', cheer: 2, pad: .6,
        ops: [circ, MB, MD, [.12, 'arc', 'OBD', { ...cB, lab: '130°' }], [.42, 'arc', 'OAC', { ...cA, lab: '50°' }], [.74, 'ang', 'BMD', { ...gM, lab: '?', lr: 22 }], P],
        lines: [{ t: .1, r: [0, 3], s: '\\cung{BD} nhỏ = 130°', c: 'red' }, { t: .42, r: [1, 3], s: '\\cung{AC} nhỏ = 50°', c: 'blue' }, { t: .72, r: [2, 3], s: '\\hat{BMD} = ?', c: 'purple', hl: 'hlY' }],
        tts: 'Thử sức, cung nhỏ B D một trăm ba mươi độ, cung nhỏ A C năm mươi độ, thì góc B M D bằng bao nhiêu?' },
      { type: 'outro', answerLabel: 'Thử sức', answer: '\\cung{BD} = 130°, \\cung{AC} = 50°\n\\hat{BMD} = ?', grade: false, cta: 'Comment đáp án nhé!', follow: 'Lưu lại để ôn thi vào 10',
        tts: 'Lưu video, và comment đáp án nhé!' }
    ]
  };
})();
