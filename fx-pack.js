/* ==========================================================================
   FX-PACK: nâng cấp template video Toán (chạy SAU engine, không sửa file gốc)
   1. Phụ đề karaoke (MẶC ĐỊNH TẮT; bật bằng meta.subtitles: true)   2. Cú vàng đáng yêu: nói chuyện, chỉ tay theo bài, nghĩ, ăn mừng, vẫy tay (+ nhãn s.step)
   3. Chuyển cảnh kiểu màn quét     4. Camera zoom nhẹ mỗi cảnh
   5. Cảnh mới: compare (SAI/ĐÚNG), recap (nhớ 3 điều)
   6. Nhãn "BÀI n · @handle" (meta.day, meta.handle)   7. Sửa chữ vàng khó đọc
   ========================================================================== */
(() => {
  const VID = () => window.VIDEO, AMB = C.amber || '#FBBF24';
  const sceneAt = t => { const S = VID().scenes; const i = S.findIndex(s => t < s.t0 + s.dur); return i < 0 ? S.length - 1 : i; };

  /* --- MỌI chữ trên màn hình đều hiểu \\sqrt{..} và \\frac{..}{..} (trap, outro, tiêu đề...) ---
     chữ thường có ký tự √ chỉ là dấu căn trơn, KHÔNG có gạch ngang phía trên; muốn gạch ngang phải viết \\sqrt{x} */
  const T0 = window.text;
  window.text = (s, x, y, size, color, align = 'left', weight = 600, maxW = CW) => {
    if (typeof s === 'string' && (s.includes('\\sqrt') || s.includes('\\frac'))) {
      const r = mathRow(s, size, weight, maxW), cx = align === 'center' ? x : align === 'right' ? x - r.w / 2 : x + r.w / 2;
      window.mathDrawRow(r, cx, y, color); return r.w;
    }
    return T0(s, x, y, size, color, align, weight, maxW);
  };

  /* --- parseM sửa lỗi: dấu { } thường (ký hiệu tập hợp {0; 4; 9}) không được cắt ngang dòng công thức --- */
  window.parseM = src => {
    let i = 0;
    function seq() {
      const out = []; let buf = '', pd = 0;
      const flush = () => { if (buf) { out.push({ k: 't', s: buf }); buf = ''; } };
      while (i < src.length) {
        if (src[i] === '{') pd++; else if (src[i] === '}') { if (pd > 0) pd--; else break; }
        if (src.startsWith('\\frac', i)) { flush(); i += 5; const a = grp(), b = grp(); out.push({ k: 'f', a, b }); continue; }
        if (src.startsWith('\\sqrt', i)) { flush(); i += 5; out.push({ k: 'r', a: grp() }); continue; }
        buf += src[i++];
      }
      flush(); return out;
    }
    function grp() { if (src[i] === '{') { i++; const r = seq(); i++; return r; } return []; }
    return seq();
  };

  /* --- màu & thời lượng cho cảnh mới --- */
  C.yellow = '#B45309'; ACC.rule = ACC.chapter = '#D97706';       // chữ vàng trên nền sáng quá nhạt
  ACC.compare = C.purple; ACC.recap = C.green;
  /* --- gọn nhịp: bớt đệm cuối cảnh (khung hình đứng yên) và gõ chữ nhanh gần gấp đôi --- */
  Object.assign(PAD, { hook: .15, steps: .35, trap: .3, outro: 1 });
  const TYPED0 = window.typed;
  window.typed = (s, n, ...a) => TYPED0(s, Math.ceil(n * 1.8), ...a);
  PAD.compare = .8; PAD.recap = 1.2; PAD_LONG.compare = 1.2; PAD_LONG.recap = 1.6;

  /* --- công thức hiện theo từng phần (phân số/căn hiện trọn vẹn, mờ dần) thay vì quét cắt ngang chữ --- */
  window.mathDrawRow = (Ly, cx, cy, color, reveal = 1) => {
    const x = cx - Ly.w / 2;
    if (reveal >= 1) return mDraw(Ly, x, cy, color);
    Ly.items.forEach(it => {
      const a = clamp((reveal * (Ly.w + 40) - it.x) / 40);
      if (a <= 0) return;
      ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, (1 - a) * 6);
      mDraw({ items: [it], sz: Ly.sz, wt: Ly.wt }, x, cy, color); ctx.restore();
    });
  };

  /* --- cảnh compare: 2 thẻ SAI / ĐÚNG, hỗ trợ \\frac \\sqrt --- */
  SCENES.compare = (s, lt) => {
    const cw = 232, y = 180, side = [[s.left, L, C.red, '#FFF1F1', '✗ SAI'], [s.right, L + cw + 16, C.green, '#E7F8F0', '✓ ĐÚNG']];
    const R = side.map(([d]) => d.lines.map(l => mathRow(l, 22, 800, cw - 28)));
    const H_ = R.map(rs => rs.map(r => Math.max(54, r.up + r.dn + 20)));
    const ph = Math.max(...H_.map(h => h.reduce((a, b) => a + b, 0))) + 84;
    side.forEach(([d, x, col, bg, tag], k) => {
      const a = back((lt - .1 - k * .35) / .45), mx = x + cw / 2;
      ctx.save(); ctx.globalAlpha *= clamp(a); ctx.translate(mx, y + ph / 2); ctx.scale(a, a); ctx.translate(-mx, -(y + ph / 2));
      box(x, y, cw, ph, bg, col, 3, 20); chip(d.title || tag, mx, y + 28, '#fff', col, 17);
      let cy = y + 58;
      R[k].forEach((r, j) => {
        ctx.save(); ctx.globalAlpha *= ease((lt - .6 - k * .5 - j * .35) / .3);
        mathDrawRow(r, mx, cy + H_[k][j] / 2, C.text); ctx.restore(); cy += H_[k][j];
      });
      ctx.restore();
    });
  };

  /* --- cảnh recap: danh sách tích xanh --- */
  SCENES.recap = (s, lt) => {
    const rh = 78, y0 = 190;
    ctx.save(); ctx.globalAlpha *= ease(lt / .3); text(s.heading || 'NHỚ NHÉ!', CX, 170, 26, C.muted, 'center', 800); ctx.restore();
    s.items.forEach((it, i) => {
      const a0 = .4 + i * .9; if (lt < a0) return;
      const a = back((lt - a0) / .45), y = y0 + 20 + i * (rh + 14), my = y + rh / 2;
      ctx.save(); ctx.globalAlpha *= clamp(a); ctx.translate((1 - a) * 80, 0);
      box(L, y, CW, rh, C.card, C.border, 2, 18);
      ctx.beginPath(); ctx.arc(L + 40, my, 22, 0, 7); ctx.fillStyle = C.green; ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      polyline([[L + 29, my], [L + 37, my + 8], [L + 52, my - 8]], (lt - a0 - .2) / .3);
      const rr = mathRow(it, 24, 800, CW - 110); mathDrawRow(rr, L + 70 + rr.w / 2, my, C.text);
      ctx.restore();
    });
  };

  /* --- hook: s.strike = 'ước số' → gạch chéo đỏ lên cụm đó trong dòng phụ (s.sub) --- */
  const HOOK0 = SCENES.hook;
  SCENES.hook = (s, lt) => {
    HOOK0(s, lt);
    if (s.badge) {                                   // nhãn pill kiểu "TẬP 8/8 · FINALE" ở đầu hook
      const a = clamp((lt - .15) / .35), sc = .6 + .4 * ease(a);
      ctx.save(); ctx.globalAlpha *= a; ctx.translate(CX, 118); ctx.scale(sc, sc);
      ctx.font = `900 24px ${FONT}`; const w = ctx.measureText(s.badge).width + 44;
      box(-w / 2, -22, w, 44, C.red, null, 0, 22);
      text(s.badge, 0, 1, 24, '#fff', 'center', 900); ctx.restore();
    }
    if (!s.strike || !s.sub) return;
    const lines = s.text.split('\n'); ctx.font = `900 70px ${FONT}`;
    const mw = Math.max(...lines.map(l => ctx.measureText(l).width)), fs = Math.min(70, 480 / mw * 70), lh = fs * 1.2;
    const y = 470 + lines.length * lh / 2 + 56, i0 = s.sub.indexOf(s.strike); if (i0 < 0) return;
    ctx.font = `700 26px ${FONT}`;
    const tot = ctx.measureText(s.sub).width, k = Math.min(1, CW / tot), x0 = CX - tot * k / 2;
    const xa = x0 + ctx.measureText(s.sub.slice(0, i0)).width * k - 4, xb = xa + ctx.measureText(s.strike).width * k + 8;
    const p = clamp((lt - 1.4) / .35); if (p <= 0) return;
    ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(xa, y + 14); ctx.lineTo(xa + (xb - xa) * p, y + 14 - 28 * p); ctx.stroke(); ctx.restore();
  };

  /* --- gạch chéo đỏ trên dòng có chữ "(Loại)" (cảnh steps) --- */
  const STEPS0 = SCENES.steps;
  SCENES.steps = (s, lt) => {
    STEPS0(Object.assign({}, s, { dur: s.dur * (.8 / .55) }), lt);   // template tính nhịp hiện dòng = dur*.55 → kéo giãn thành dur*.8, bớt đứng hình
    const n = s.lines.length, py = 180, span = Math.max(1, s.dur * .8);
    const rows = s.lines.map(l => mathRow(l, 25, 800, CW - 90)), lhs = rows.map(r => Math.max(62, r.up + r.dn + 22));
    let cum = 0;
    s.lines.forEach((ln, i) => {
      const lh = lhs[i], y = py + 14 + cum + lh / 2; cum += lh;
      if (!/\(Loại\)/.test(ln)) return;
      const p = clamp((lt - (.5 + i * span / n + .9)) / .35); if (p <= 0) return;
      const x0 = L + 58, x1 = L + 66 + rows[i].w, yb = y + lh / 2 - 12, yt = y - lh / 2 + 12;
      ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x0, yb); ctx.lineTo(x0 + (x1 - x0) * p, yb + (yt - yb) * p); ctx.stroke(); ctx.restore();
    });
  };

  /* --- thẻ "trap" tông cam (s.tone: 'orange') cho cảnh LƯU Ý, đỡ hù học sinh hơn màn đỏ --- */
  const TRAP0 = SCENES.trap;
  SCENES.trap = (s, lt) => {
    if (s.tone !== 'orange') return TRAP0(s, lt);
    const keep = C.red; C.red = '#EA580C';
    try { TRAP0(s, lt); } finally { C.red = keep; }
  };

  /* --- camera: mỗi cảnh phóng nhẹ 2.5% quanh tâm (vẫn là hàm thuần của t) --- */
  Object.keys(SCENES).forEach(k => {
    const f = SCENES[k];
    SCENES[k] = (s, lt) => {
      const z = 1 + .025 * clamp(lt / s.dur);
      ctx.save(); ctx.translate(CX, 480); ctx.scale(z, z); ctx.translate(-CX, -480); f(s, lt); ctx.restore();
    };
  });

  /* ===== CÚ VÀNG ĐÁNG YÊU: biểu cảm + cử động theo bài học =====
     hook: nhảy mừng | problem: chống cằm suy nghĩ rồi ăn mừng khi lộ đáp án
     rule/steps: chỉ tay vào bảng, mắt nhìn theo dòng đang hiện, gật đầu mỗi bước mới
     outro: vẫy tay, thả tim | trap: hoảng hốt */
  let owlCalled = false;
  const stepIdx = (n, lt, base, span) => { let c = -1; for (let k = 0; k < n; k++) if (lt >= base + k * span / n) c = k; return c; };
  const nod = (d, k = 8) => d >= 0 ? Math.abs(Math.sin(d * 12)) * k * Math.exp(-d * 4) : 0;
  function owlPose(t) {
    const s = VID().scenes[sceneAt(t)], lt = t - s.t0, ty = s.type;
    const P = { talk: lt < (s.audio || 0), lt, hop: 0, wr: -.2, wl: .2, tilt: 0, lx: 0, ly: 0, mood: 'happy', bubble: false, heart: false };
    if (ty === 'hook') { P.mood = 'wow'; P.wr = -2.1; P.wl = 2.1; P.hop = -Math.abs(Math.sin(lt * 14)) * 14 * Math.exp(-lt * .9); }
    else if (ty === 'problem') {
      const d = lt - (s.dur - .7);
      if (d < 0) { P.bubble = true; P.wr = .9; P.lx = 1; P.ly = -1; P.tilt = Math.sin(lt * 2) * .08; }
      else { P.mood = 'cheer'; P.wr = -2.3; P.wl = 2.3; P.hop = -nod(d, 18); }
    } else if (ty === 'rule') {
      const n = s.items.length, span = Math.max(.8, s.dur * .5 - .5), c = Math.max(0, stepIdx(n, lt, .5, span));
      P.wr = -1.9 + Math.sin(lt * 4) * .12; P.lx = .8; P.ly = -(.9 - c * .35); P.hop = -nod(lt - (.5 + c * span / n));
      if (lt >= s.dur * .8) { P.mood = 'cheer'; P.wl = 2.2; P.hop = -nod(lt - s.dur * .8, 14); }
    } else if (ty === 'steps') {
      const n = s.lines.length, span = Math.max(1, s.dur * .8), c = Math.max(0, stepIdx(n, lt, .5, span));
      P.wr = -1.9 + Math.sin(lt * 4) * .12; P.lx = .7; P.ly = -(1 - c * .12); P.hop = -nod(lt - (.5 + c * span / n));
      if (c === n - 1 && lt > .5 + (n - 1) * span / n + .6) { P.mood = 'cheer'; P.wl = 2.2; }
    } else if (ty === 'trap') { P.mood = 'scared'; P.wr = -1; P.wl = 1; P.tilt = Math.sin(lt * 40) * .05; }
    else if (ty === 'outro') { P.mood = 'cheer'; P.heart = true; P.wr = -2.3 + Math.sin(lt * 9) * .4; P.hop = -Math.abs(Math.sin(lt * 5)) * 7; }
    return P;
  }
  window.drawMascot = t => {
    owlCalled = true;
    const P = owlPose(t), ink = '#1E2A4A', blink = (t % 4) < .14, wow = P.mood === 'wow', sc_ = P.mood === 'scared';
    ctx.save(); ctx.translate(86, 842 + Math.sin(t * 2.4) * 2.5 + P.hop); ctx.scale(1.1, 1.1); ctx.rotate(Math.sin(t * 1.5) * .03 + P.tilt);
    ctx.fillStyle = 'rgba(30,42,74,.10)'; ctx.beginPath(); ctx.ellipse(0, 52 - P.hop, 42, 5, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#A78BFA'; ctx.beginPath(); ctx.roundRect(-54, 38, 108, 8, 4); ctx.fill();
    const wing = (px, ang) => { ctx.save(); ctx.translate(px, -2); ctx.rotate(ang); ctx.fillStyle = '#C2650A'; ctx.beginPath(); ctx.ellipse(0, 20, 10, 25, 0, 0, 7); ctx.fill(); ctx.restore(); };
    const frontR = P.wr > .4, frontL = P.wl < -.4;
    if (!frontR) wing(34, P.wr); if (!frontL) wing(-34, P.wl);
    ctx.fillStyle = '#F59E0B';                                   // tai lông
    [-1, 1].forEach(d => { ctx.beginPath(); ctx.moveTo(d * 36, -22); ctx.lineTo(d * 31, -50); ctx.lineTo(d * 14, -38); ctx.closePath(); ctx.fill(); });
    const g = ctx.createRadialGradient(-10, -20, 6, 0, 0, 52); g.addColorStop(0, '#FDE68A'); g.addColorStop(.6, '#F8B02B'); g.addColorStop(1, '#E08A12');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, 40, 43, 0, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,248,214,.9)'; ctx.beginPath(); ctx.ellipse(0, 16, 25, 26, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(224,138,18,.45)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    [[-9, 20], [9, 20], [0, 30]].forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(x - 5, y); ctx.quadraticCurveTo(x, y + 6, x + 5, y); ctx.stroke(); });
    [-13, 13].forEach(x => {                                     // mắt
      const ey = -6;
      if (blink || P.mood === 'cheer') { ctx.strokeStyle = ink; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(x - 8, ey + 2); ctx.quadraticCurveTo(x, ey - 9, x + 8, ey + 2); ctx.stroke(); return; }
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#F2C14E'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, ey, wow || sc_ ? 15 : 13.5, 0, 7); ctx.fill(); ctx.stroke();
      const pr = sc_ ? 3.5 : wow ? 6.5 : 8.5; ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(x + P.lx * 3.5, ey + 1 + P.ly * 3.5, pr, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + P.lx * 3.5 + 2.5, ey - 2 + P.ly * 3.5, pr * .32, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(x + P.lx * 3.5 - 2.5, ey + 4 + P.ly * 3.5, pr * .17, 0, 7); ctx.fill();
    });
    ctx.fillStyle = 'rgba(244,114,182,.5)'; [-1, 1].forEach(d => { ctx.beginPath(); ctx.ellipse(d * 26, 8, 6.5, 3.8, 0, 0, 7); ctx.fill(); });
    ctx.fillStyle = '#FB923C'; ctx.beginPath(); ctx.moveTo(-5.5, 5); ctx.quadraticCurveTo(0, 1, 5.5, 5); ctx.lineTo(0, 15); ctx.closePath(); ctx.fill();
    if (P.talk && !sc_) { ctx.fillStyle = '#7C2D12'; ctx.beginPath(); ctx.ellipse(0, 11, 2.6, 1 + 2.8 * Math.abs(Math.sin(P.lt * 16)), 0, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#F59E0B'; [-12, 12].forEach(x => { ctx.beginPath(); ctx.ellipse(x, 44, 8, 4, 0, 0, 7); ctx.fill(); });
    if (frontR) wing(34, P.wr); if (frontL) wing(-34, P.wl);
    ctx.fillStyle = ink; ctx.fillRect(-15, -44, 30, 10);          // mũ cử nhân
    ctx.beginPath(); ctx.moveTo(0, -58); ctx.lineTo(38, -47); ctx.lineTo(0, -36); ctx.lineTo(-38, -47); ctx.closePath(); ctx.fill();
    ctx.fillStyle = AMB; ctx.beginPath(); ctx.arc(0, -47, 2.6, 0, 7); ctx.fill();
    ctx.strokeStyle = AMB; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(32, -46); ctx.lineTo(35, -30 + Math.sin(t * 5) * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(35, -28 + Math.sin(t * 5) * 2, 3, 0, 7); ctx.fillStyle = AMB; ctx.fill();
    if (P.bubble) {                                               // bong bóng suy nghĩ
      const f = Math.sin(t * 3) * 2; ctx.fillStyle = '#fff'; ctx.strokeStyle = C.border; ctx.lineWidth = 2;
      [[44, -56, 3], [54, -66, 4.5]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y + f, r, 0, 7); ctx.fill(); ctx.stroke(); });
      ctx.beginPath(); ctx.ellipse(76, -88 + f, 24, 16, 0, 0, 7); ctx.fill(); ctx.stroke(); text('?', 76, -87 + f, 22, ink, 'center', 900, INF);
    }
    if (P.heart) [0, 1].forEach(k => { const u = ((t * .7 + k * .5) % 1); ctx.globalAlpha = 1 - u; text('♥', 44 + k * 16, -50 - u * 40, 16 + k * 4, '#EC4899', 'center', 900, INF); ctx.globalAlpha = 1; });
    if (P.mood === 'cheer') [0, 1, 2, 3].forEach(k => {           // lấp lánh
      const a = t * 2 + k * 1.57, r = 62 + Math.sin(t * 6 + k) * 5, x = Math.cos(a) * r, y = -10 + Math.sin(a) * r * .8, z = 4 + 2 * Math.sin(t * 8 + k);
      ctx.fillStyle = AMB; ctx.beginPath(); ctx.moveTo(x, y - z); ctx.lineTo(x + z * .4, y - z * .4); ctx.lineTo(x + z, y); ctx.lineTo(x + z * .4, y + z * .4);
      ctx.lineTo(x, y + z); ctx.lineTo(x - z * .4, y + z * .4); ctx.lineTo(x - z, y); ctx.lineTo(x - z * .4, y - z * .4); ctx.closePath(); ctx.fill();
    });
    if (sc_) { ctx.fillStyle = '#60A5FA'; ctx.beginPath(); ctx.moveTo(34, -22); ctx.quadraticCurveTo(40, -10, 34, -8); ctx.quadraticCurveTo(28, -10, 34, -22); ctx.fill(); }
    ctx.restore();
  };

  /* --- phụ đề karaoke: từ đang đọc được tô vàng --- */
  function subtitles(s, lt) {
    if (!s.tts || lt > s.audio + .3) return;
    const words = s.tts.replace(/\s+/g, ' ').trim().split(' '), wt = words.map(w => w.length + 2), tot = wt.reduce((a, b) => a + b, 0);
    let acc = 0, cur = 0; wt.forEach((w, k) => { if (lt >= .05 + acc / tot * (s.audio - .1)) cur = k; acc += w; });
    const per = 7, c0 = Math.floor(cur / per) * per, chunk = words.slice(c0, c0 + per), size = 22;
    ctx.font = `800 ${size}px ${FONT}`;
    const sp = ctx.measureText(' ').width, ws = chunk.map(w => ctx.measureText(w).width), lines = [[]]; let lw = 0;
    chunk.forEach((w, k) => { if (lw + ws[k] > 380 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(k); lw += ws[k] + sp; });
    const lw_ = l => l.reduce((a, k) => a + ws[k], 0) + sp * (l.length - 1), lh = 30;
    const cw = Math.max(...lines.map(lw_)) + 40, ch = lines.length * lh + 18;
    const cx = s.plot ? 328 : CX, y0 = s.plot ? 838 : 732 - (lines.length - 1) * 15;
    const a = ease((lt - .05) / .25) * (1 - ease((lt - s.audio) / .3));
    ctx.save(); ctx.globalAlpha = a; glow('rgba(30,42,74,.18)', 12);
    box(cx - cw / 2, y0, cw, ch, 'rgba(255,255,255,.96)', C.border, 2, 18); noglow();
    lines.forEach((l, li) => {
      let x = cx - lw_(l) / 2; const y = y0 + 9 + li * lh + lh / 2;
      l.forEach(k => {
        if (c0 + k === cur) box(x - 5, y - 14, ws[k] + 10, 28, rgba(AMB, .38), null, 0, 9);
        text(chunk[k], x, y, size, c0 + k > cur ? C.muted : C.text, 'left', 800, INF); x += ws[k] + sp;
      });
    });
    ctx.restore();
  }

  /* --- chuyển cảnh: màn quét nghiêng theo màu cảnh mới --- */
  function curtain(i, lt, acc) {
    if (i === 0 || lt > .4) return;
    const p = ease(lt / .4), x = W * p;
    [[rgba(acc, .95), 0], ['#FFFFFF', 46]].forEach(([col, off]) => {
      ctx.fillStyle = col; ctx.beginPath();
      ctx.moveTo(x + 60 + off, 0); ctx.lineTo(W + 200, 0); ctx.lineTo(W + 200, H); ctx.lineTo(x - 60 + off, H); ctx.closePath(); ctx.fill();
    });
  }

  /* --- gói render: vẽ thêm lớp phủ sau engine --- */
  const R0 = window.render;
  window.render = t => {
    owlCalled = false; R0(t);
    const V = VID(); t = clamp(t, 0, V.duration - 1e-3);
    const i = sceneAt(t), s = V.scenes[i], lt = t - s.t0;
    ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0); ctx.globalAlpha = 1; noglow();
    if (!owlCalled) window.drawMascot(t);   // template chưa tự vẽ cú thì pack vẽ
    if (s.step) { ctx.save(); ctx.globalAlpha = ease(lt / .3); chip(s.step, CX, 148, '#fff', ACC[s.type] || C.blue, 15); ctx.restore(); }
    curtain(i, lt, ACC[s.type] || C.blue);
    if ((V.meta || {}).subtitles) subtitles(s, lt);   // mặc định tắt
    const m = V.meta || {}, tag = [m.day ? 'BÀI ' + m.day : '', m.handle || ''].filter(Boolean).join(' · ');
    if (tag) text(tag, L + CW, 60, 15, C.muted, 'right', 800, 290);
  };
})();
                                                 
