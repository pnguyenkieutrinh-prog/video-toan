// Series Hình học & Đường tròn – Tập 6: góc có đỉnh bên trong đường tròn
// Đề: (O; R), hai dây AB, CD cắt nhau tại I bên trong đường tròn, cung nhỏ AC = 70, cung nhỏ BD = 50. Tính AIC.
// Công thức "nửa tổng hai cung bị chắn" KHÔNG có trong SGK KNTT (cả hai tập) -> chỉ là mẹo nhẩm. Lời giải chính (dạng bài 9.4 tr.71 tập 2):
// nối AD; ADC = 70/2 = 35, BAD = 50/2 = 25 (góc nội tiếp, tr.69); AIC là góc ngoài của tam giác AID -> AIC = 35 + 25 = 60.
// Thử sức: cung AC = 90, cung BD = 50 -> AIC = 45 + 25 = 70 (hình i2 vẽ đúng số đo).
(() => {
  const R = 2, rad = a => a * Math.PI / 180, on = a => [R * Math.cos(rad(a)), R * Math.sin(rad(a))];
  const mk = (a, c, b, d) => ({ pts: { O: [0, 0], A: on(a), C: on(c), B: on(b), D: on(d), I: 'meet AB CD' }, view: [-2.95, 2.8, -2.6, 2.3], lab: { O: [23, 6], A: [-20, -20], C: [-22, 20], B: [14, 28], D: [26, 8], I: [-5, 31] } });
  const circ = [-1, 'circ', 'OA'], AB = [-1, 'seg', 'AB'], CD = [-1, 'seg', 'CD'], AD = [-1, 'seg', 'AD', { c: 'orange' }], P = [-1, 'pt', 'OABCDI'];
  const cA = { c: 'blue', lab: '70°', off: 38 }, cB = { c: 'green', lab: '50°', off: 34 }, gI = { c: 'red', r: 42, lab: '60°', lr: 30 };
  const gD = { c: 'blue', r: 58, lab: '35°', lr: 27 }, gA = { c: 'green', r: 66, lab: '25°', lr: 29 };
  window.VIDEO = {
    tag: 'Series Hình học & Đường tròn_Tập 6',
    title: 'Góc có đỉnh bên trong',
    meta: { theme: 'hinh', target: [50, 70] },
    figs: { i1: mk(145, 215, 295, 345), i2: mk(140, 230, 300, 350) },
    scenes: [
      { type: 'hook', text: 'Bẫy góc có đỉnh\nbên trong', hl: 'Bẫy', sub: 'Cộng hai cung, rồi chia đôi!',
        tts: 'Góc có đỉnh trong đường tròn, đem trừ hai cung, hay quên chia đôi, là mất điểm ngay!' },
      { type: 'geo', step: 'ĐỀ BÀI', fig: 'i1', cheer: 2, pad: .4,
        ops: [[0, 'circ', 'OA'], [.04, 'pt', 'O'], [.08, 'seg', 'AB'], [.12, 'pt', 'AB'], [.15, 'seg', 'CD'], [.19, 'pt', 'CD'], [.26, 'pt', 'I'], [.44, 'arc', 'OAC', cA], [.64, 'arc', 'OBD', cB], [.88, 'ang', 'AIC', { ...gI, lab: '?', lr: 24 }]],
        lines: [{ t: .06, u: .4, r: [0, 2], s: 'Hai dây AB, CD' }, { t: .24, u: .4, r: [1, 2], s: 'cắt nhau tại I' }, { t: .44, r: [0, 3], s: '\\cung{AC} nhỏ = 70°', c: 'blue' }, { t: .64, r: [1, 3], s: '\\cung{BD} nhỏ = 50°', c: 'green' }, { t: .88, r: [2, 3], s: 'Tính \\hat{AIC}', c: 'red', hl: 'hlY' }],
        tts: 'Hai dây A B, C D cắt nhau tại I, bên trong đường tròn. Cung nhỏ A C bảy mươi độ, cung nhỏ B D năm mươi độ. Tính góc A I C.' },
      { type: 'geo', step: 'MẸO NHẨM NHANH', fig: 'i1', keep: true, cheer: .82, pad: .6,
        ops: [circ, AB, CD, [-1, 'arc', 'OAC', cA], [-1, 'arc', 'OBD', cB], [-1, 'ang', 'AIC', { c: 'red', r: 42 }], [.84, 'ang', 'AIC', gI], P],
        lines: [{ t: .12, r: [0, 3], s: 'Nửa tổng hai cung', hl: 'hlB' }, { t: .5, r: [1, 3], s: '\\frac{1}{2} · (70° + 50°)' }, { t: .84, r: [2, 3], s: '= 60°', c: 'red', hl: 'hlY' }],
        tts: 'Mẹo nhẩm đây, góc này bằng nửa tổng hai cung bị chắn, nên ra sáu mươi độ.' },
      { type: 'geo', step: 'VÀO BÀI: NỐI A VỚI D', fig: 'i1', keep: true, cheer: 2, pad: .4,
        ops: [circ, AB, CD, [-1, 'arc', 'OAC', cA], [-1, 'arc', 'OBD', cB], [-1, 'ang', 'AIC', { ...gI, lab: '?', lr: 24 }], [.76, 'seg', 'AD', { c: 'orange', w: 8 }], P],
        lines: [{ t: .04, r: [0, 3], s: 'SGK KNTT không nêu' }, { t: .4, r: [1, 3], s: '⇒ phải chứng minh', c: 'red', hl: 'hlY' }, { t: .76, r: [2, 3], s: 'Nối A với D', c: 'orange' }],
        tts: 'Nhưng sách Kết nối tri thức không nêu sẵn, nên vào bài phải chứng minh. Ta nối A với D nhé!' },
      { type: 'geo', step: 'HAI GÓC NỘI TIẾP', fig: 'i1', keep: true, dim: 0, dimPts: 'O', cheer: 2, pad: .7,
        ops: [circ, AB, CD, AD, [-1, 'arc', 'OAC', cA], [-1, 'arc', 'OBD', cB], [.3, 'ang', 'ADC', { c: 'blue', r: 58 }], [.48, 'ang', 'ADC', gD], [.66, 'ang', 'BAD', { c: 'green', r: 66 }], [.86, 'ang', 'BAD', gA], P],
        lines: [{ t: .04, r: [0, 3], s: 'Nửa cung bị chắn', hl: 'hlY' }, { t: .34, r: [1, 3], s: '\\hat{ADC} = 35°', c: 'blue' }, { t: .7, r: [2, 3], s: '\\hat{BAD} = 25°', c: 'green' }],
        tts: 'Góc nội tiếp bằng nửa cung bị chắn, nên góc A D C bằng ba mươi lăm độ, góc B A D bằng hai mươi lăm độ.' },
      { type: 'geo', step: 'GÓC NGOÀI TAM GIÁC AID', fig: 'i1', keep: true, dim: -9, dimPts: 'O', cheer: .86, pad: 1.1,
        ops: [[.04, 'poly', 'AID', { fill: 'rgba(253,224,71,.5)' }], circ, AB, CD, AD, [.06, 'edge', 'AID', { c: 'ink' }], [-1, 'ang', 'ADC', gD], [-1, 'ang', 'BAD', gA], [.14, 'ang', 'AIC', { c: 'red', r: 42 }], [.86, 'ang', 'AIC', gI], P],
        lines: [{ t: .04, u: .6, r: [0, 3], s: '\\hat{AIC} là góc ngoài', c: 'red' }, { t: .2, u: .6, r: [1, 3], s: 'của ΔAID' }, { t: .4, u: .6, r: [2, 3], s: '= \\hat{ADI} + \\hat{DAI}', hl: 'hlY' }, { t: .62, r: [0, 2], s: '\\hat{AIC} = 35° + 25°' }, { t: .86, r: [1, 2], s: '= 60°', c: 'red', hl: 'hlY' }],
        tts: 'Góc A I C là góc ngoài của tam giác A I D, nên bằng tổng hai góc trong không kề, ba mươi lăm cộng hai mươi lăm, là sáu mươi độ.' },
      { type: 'geo', fig: 'i1', stamp: 'BẪY!', bad: .03, cheer: 2, pad: 1.7,
        ops: [circ, AB, CD, [-1, 'arc', 'OAC', cA], [-1, 'arc', 'OBD', cB], [.14, 'ang', 'AIC', { ...gI, lab: '20°', till: .46 }], [.5, 'ang', 'AIC', { ...gI, lab: '120°', lr: 36, till: .9 }], [.93, 'ang', 'AIC', gI], P],
        lines: [{ t: .12, r: [0, 3], s: '\\hat{AIC} = 70° − 50°', c: 'red', strike: .42 }, { t: .5, r: [1, 3], s: '\\hat{AIC} = 120°', c: 'red', strike: .84 }, { t: .93, r: [2, 3], s: '\\hat{AIC} = 120° : 2', hl: 'hlG' }],
        tts: 'Bẫy đây, trừ hai cung ra hai mươi độ, hoặc quên chia đôi, ghi một trăm hai mươi độ, đều sai!' },
      { type: 'geo', step: 'THỬ SỨC', fig: 'i2', cheer: 2, pad: .6,
        ops: [circ, AB, CD, [.12, 'arc', 'OAC', { ...cA, lab: '90°' }], [.42, 'arc', 'OBD', cB], [.74, 'ang', 'AIC', { ...gI, lab: '?', lr: 24 }], P],
        lines: [{ t: .1, r: [0, 3], s: '\\cung{AC} nhỏ = 90°', c: 'blue' }, { t: .42, r: [1, 3], s: '\\cung{BD} nhỏ = 50°', c: 'green' }, { t: .72, r: [2, 3], s: '\\hat{AIC} = ?', c: 'red', hl: 'hlY' }],
        tts: 'Thử sức, cung nhỏ A C chín mươi độ, cung nhỏ B D năm mươi độ, thì góc A I C bằng bao nhiêu?' },
      { type: 'outro', answerLabel: 'Thử sức', answer: '\\cung{AC} = 90°, \\cung{BD} = 50°\n\\hat{AIC} = ?', grade: false, cta: 'Comment đáp án nhé!', follow: 'Lưu lại để ôn thi vào 10',
        tts: 'Lưu video, và comment đáp án nhé!' }
    ]
  };
})();
