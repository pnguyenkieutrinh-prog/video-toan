/* ==========================================================================
   FX-PACK: nâng cấp template video Toán (chạy SAU engine, không sửa file gốc)
   1. Phụ đề karaoke (MẶC ĐỊNH TẮT; bật bằng meta.subtitles: true)   2. Cú nói chuyện + mũ cử nhân + nhảy mừng
   3. Chuyển cảnh kiểu màn quét     4. Camera zoom nhẹ mỗi cảnh
   5. Cảnh mới: compare (SAI/ĐÚNG), recap (nhớ 3 điều)
   6. Nhãn "BÀI n · @handle" (meta.day, meta.handle)   7. Sửa chữ vàng khó đọc
   ========================================================================== */
(() => {
  const VID = () => window.VIDEO, AMB = C.amber || '#FBBF24';
  const sceneAt = t => { const S = VID().scenes; const i = S.findIndex(s => t < s.t0 + s.dur); return i < 0 ? S.length - 1 : i; };

  /* --- màu & thời lượng cho cảnh mới --- */
  C.yellow = '#B45309'; ACC.rule = ACC.chapter = '#D97706';       // chữ vàng trên nền sáng quá nhạt
  ACC.compare = C.purple; ACC.recap = C.green;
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

  /* --- camera: mỗi cảnh phóng nhẹ 2.5% quanh tâm (vẫn là hàm thuần của t) --- */
  Object.keys(SCENES).forEach(k => {
    const f = SCENES[k];
    SCENES[k] = (s, lt) => {
      const z = 1 + .025 * clamp(lt / s.dur);
      ctx.save(); ctx.translate(CX, 480); ctx.scale(z, z); ctx.translate(-CX, -480); f(s, lt); ctx.restore();
    };
  });

  /* --- cú vàng: chỉ tự thêm nếu template chưa có drawMascot --- */
  let ownOwl = false;
  if (!window.drawMascot) {
    ownOwl = true;
    window.getMascotState = type => (type === 'hook' || type === 'outro') ? 'excited' : type === 'trap' ? 'scared' : 'happy';
    window.drawMascot = (t, state) => {
      const ink = '#1E2A4A', blink = (t % 4) < .16;
      ctx.save(); ctx.translate(88, 845 + Math.sin(t * 2.4) * 3); ctx.rotate(Math.sin(t * 1.5) * .04);
      ctx.fillStyle = '#8B5CF6'; ctx.beginPath(); ctx.roundRect(-52, 32, 104, 6, 3); ctx.fill();
      ctx.fillStyle = '#B45309';
      ctx.beginPath(); ctx.ellipse(-31, 6, 9, 24, -.28, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(31, 6, 9, 24, .28, 0, 7); ctx.fill();
      const g = ctx.createRadialGradient(-8, -18, 5, 0, 0, 48);
      g.addColorStop(0, '#FDE68A'); g.addColorStop(.6, '#F59E0B'); g.addColorStop(1, '#D97706');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, 38, 44, 0, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.42)'; ctx.beginPath(); ctx.ellipse(0, 12, 24, 26, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = ink; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
      if (blink) { [-1, 1].forEach(d => { ctx.beginPath(); ctx.moveTo(d * 18, -4); ctx.quadraticCurveTo(d * 12, 2, d * 6, -4); ctx.stroke(); }); }
      else if (state === 'scared') { [-12, 12].forEach(x => { ctx.beginPath(); ctx.moveTo(x - 6, -10); ctx.lineTo(x + 6, 2); ctx.moveTo(x + 6, -10); ctx.lineTo(x - 6, 2); ctx.stroke(); }); }
      else if (state === 'excited') { [-1, 1].forEach(d => { ctx.beginPath(); ctx.moveTo(d * 18, -2); ctx.quadraticCurveTo(d * 12, -12, d * 6, -2); ctx.stroke(); }); }
      else {
        [-12, 12].forEach(x => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, -4, 11, 0, 7); ctx.fill();
          ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(x, -2, 6.5, 0, 7); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + 2, -5, 2.6, 0, 7); ctx.fill(); });
      }
      ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.moveTo(-6, 9); ctx.lineTo(6, 9); ctx.lineTo(0, 19); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.ellipse(-12, 40, 7, 4, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(12, 40, 7, 4, 0, 0, 7); ctx.fill();
      if (state === 'scared') { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(30, -28, 8, 0, 7); ctx.fill(); text('!', 30, -27, 14, '#fff', 'center', 900, INF); }
      ctx.restore();
    };
  }

  /* --- cú: nói chuyện (mỏ mở theo lời đọc), mũ cử nhân, nhảy khi lộ đáp án --- */
  if (window.drawMascot) {
    const M0 = window.drawMascot;
    window.drawMascot = (t, state) => {
      const s = VID().scenes[sceneAt(t)], lt = t - s.t0, talk = lt < (s.audio || 0);
      let hop = 0;
      if (s.type === 'problem') { const d = lt - (s.dur - .7); if (d > 0 && d < 1.2) hop = -Math.abs(Math.sin(d * 9)) * 18 * Math.exp(-d * 3); }
      if (s.type === 'outro') hop = -Math.abs(Math.sin(lt * 6)) * 10;
      ctx.save(); ctx.translate(0, hop); M0(t, state);
      ctx.translate(88, 845 + Math.sin(t * 2.4) * 3); ctx.rotate(Math.sin(t * 1.5) * .04);
      if (talk && state !== 'scared') { ctx.fillStyle = '#7C2D12'; ctx.beginPath(); ctx.ellipse(0, 13.5, 3.2, 1 + 3 * Math.abs(Math.sin(lt * 16)), 0, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#1E2A4A'; ctx.fillRect(-14, -44, 28, 9);                        // mũ cử nhân
      ctx.beginPath(); ctx.moveTo(0, -58); ctx.lineTo(36, -47); ctx.lineTo(0, -36); ctx.lineTo(-36, -47); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = AMB; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(30, -46); ctx.lineTo(33, -30 + Math.sin(t * 5) * 2); ctx.stroke();
      ctx.restore();
    };
  }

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
    R0(t);
    const V = VID(); t = clamp(t, 0, V.duration - 1e-3);
    const i = sceneAt(t), s = V.scenes[i], lt = t - s.t0;
    ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0); ctx.globalAlpha = 1; noglow();
    if (ownOwl) window.drawMascot(t, window.getMascotState(s.type));   // template chưa tự vẽ cú
    curtain(i, lt, ACC[s.type] || C.blue);
    if ((V.meta || {}).subtitles) subtitles(s, lt);   // mặc định tắt
    const m = V.meta || {}, tag = [m.day ? 'BÀI ' + m.day : '', m.handle || ''].filter(Boolean).join(' · ');
    if (tag) text(tag, L + CW, 60, 15, C.muted, 'right', 800, 290);
  };
})();
