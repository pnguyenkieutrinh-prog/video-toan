// Kiểm tra schema + lời đọc TTS trước khi tốn thời gian render. Thoát mã 1 nếu có lỗi.
const path = require('path');
const { loadVideo, collect } = require('./lib');

const TYPES = {
  hook: ['text'], problem: ['expr', 'question', 'options', 'correct'], rule: ['title', 'items', 'apply'],
  trap: ['lines'], steps: ['lines'], outro: ['answer', 'cta'], chapter: ['num', 'title'],
  compare: ['left', 'right'], recap: ['items'], table: ['x', 'y', 'order'], graph: ['fn', 'x', 'y'],
  signs: ['title', 'items'], geo: ['fig', 'ops'], exam: ['ops']
, quiz: ['q', 'opts'], chart: [], grid: ['r', 'c'], solid: ['shape']};
const PAD = { hook: .25, chapter: .3, problem: 2.2, rule: .6, trap: .5, steps: .8, outro: 1.6, compare: .8, recap: 1.2, table: .6, graph: .8, signs: .8, geo: .7, exam: .6, quiz: .6, chart: .8, grid: .8, solid: .8 };
const PAD_LONG = { hook: .5, chapter: .5, problem: 3.2, rule: 1, trap: .8, steps: 1.4, outro: 2, compare: 1.2, recap: 1.6, table: 1, graph: 1.2 };
const BAD_TTS = /[\^²³₀-₉∫√∈≈⇒→−=\/·×÷π∞≤≥≠∑*_{}<>|\\]/;

// Đo trên video thật: giọng NamMinh (+8%) đọc ~3,37 âm tiết/giây (1 từ tiếng Việt = 1 âm tiết)
const SYL_PER_SEC = 3.37, words = t => (t || '').trim() ? t.trim().split(/\s+/).length : 0;
const MAX_SCENE = { hook: 18, problem: 30, trap: 18, compare: 16, outro: 24, recap: 22 };   // âm tiết tối đa / cảnh, quá là đứng hình
let bad = 0;
for (const f of collect(process.argv.slice(2))) {
  const err = [], warn = [];
  let V;
  try { V = loadVideo(f); } catch (e) { console.error(`✗ ${f}: lỗi cú pháp: ${e.message}`); bad++; continue; }
  if (!V || !Array.isArray(V.scenes) || !V.scenes.length) { console.error(`✗ ${f}: thiếu mảng scenes`); bad++; continue; }
  if (!V.tag) err.push('thiếu tag');
  if (!V.title) err.push('thiếu title');
  let est = 0;
  const long = V.meta && V.meta.format === 'long';
  V.scenes.forEach((s, i) => {
    const w = `scene ${i + 1} (${s.type})`;
    if (!TYPES[s.type]) return err.push(`${w}: type không hợp lệ`);
    TYPES[s.type].forEach(k => { if (s[k] == null || s[k] === '') err.push(`${w}: thiếu "${k}"`); });
    if (!s.tts || !s.tts.trim()) err.push(`${w}: thiếu tts`);
    else {
      const m = s.tts.match(BAD_TTS);
      if (m) err.push(`${w}: tts còn ký tự "${m[0]}" (TTS sẽ đọc sai, hãy viết bằng chữ)`);
      if (/\d[a-z]/i.test(s.tts)) warn.push(`${w}: tts có chữ dính số, kiểm tra cách đọc`);
    }
    const wc = words(s.tts); est += wc / SYL_PER_SEC + (s.pad ?? (long ? PAD_LONG : PAD)[s.type] ?? .3);
    if (!long && wc > (MAX_SCENE[s.type] || 32)) warn.push(`${w}: lời đọc ${wc} âm tiết (~${(wc / SYL_PER_SEC).toFixed(1)}s), nên ≤ ${MAX_SCENE[s.type] || 32} để không đứng hình`);
    if (s.type === 'outro' && String(s.answer).split('\n').length > 2) err.push(`${w}: answer tối đa 2 dòng`);
    if (s.type === 'hook' && s.text && s.text.split('\n').length > 3) err.push(`${w}: hook tối đa 3 dòng`);
    if (s.type === 'problem' && s.options && (s.options.length !== 2 || !(s.correct in s.options))) err.push(`${w}: cần đúng 2 options và correct là 0/1`);
    if (s.type === 'rule' && s.items) {
      if (s.items.length > 5) err.push(`${w}: tối đa 5 items`);
      [s.pick, s.other].forEach(k => { if (k != null && !(k in s.items)) err.push(`${w}: pick/other ngoài phạm vi items`); });
    }
    if (s.type === 'geo') {                                       // hình: tên điểm trong ops phải có trong figs
      const F = (V.figs || {})[s.fig];
      if (!F) err.push(`${w}: không có hình "${s.fig}" trong figs`);
      else {
        (s.ops || []).forEach(o => [...String(o[2])].forEach(q => { if (!(q in F.pts)) err.push(`${w}: điểm "${q}" chưa khai báo trong figs.${s.fig}`); }));
        (s.ops || []).forEach(o => { if (!['seg', 'diag', 'edge', 'loop', 'poly', 'circ', 'arc', 'ang', 'tick', 'circle', 'right', 'ring', 'pt'].includes(o[1])) err.push(`${w}: nét vẽ "${o[1]}" không hợp lệ`); });
      }
    }
    if (((s.type === 'quiz' && !s.top) || s.type === 'chart') && !(V.data && V.data.vals && V.data.freq && V.data.vals.length === V.data.freq.length)) err.push(`${w}: thiếu VIDEO.data { vals, freq } cùng độ dài`);
    if (s.type === 'quiz' && (s.ans != null && !s.opts[s.ans])) err.push(`${w}: ans không khớp opts`);
    if (s.type === 'chart' && V.data && V.data.pie && Math.abs(V.data.freq.reduce((a, b) => a + b, 0) - 100) > 1e-9) err.push(`${w}: biểu đồ quạt: tổng tần số tương đối phải bằng 100%`);
    if (s.type === 'chart' && V.data && V.data.edges && V.data.edges.length !== V.data.vals.length + 1) err.push(`${w}: edges phải có (số nhóm + 1) đầu mút`);
    if (s.type === 'grid') (s.hl || []).forEach(h => h[1].forEach(([i, j]) => { if (!(i in s.r) || !(j in s.c)) err.push(`${w}: ô (${i}, ${j}) ngoài bảng`); }));
    if (s.type === 'exam') {                                      // POV chấm thi: dòng phải có trong VIDEO.exam.rows
      const R = (V.exam || {}).rows || [], K = ['write', 'ring', 'hl', 'strike', 'cross', 'tick', 'note', 'brace', 'dehl', 'score', 'card', 'arrow', 'stamp', 'zoom', 'blank'];
      if (!V.exam) err.push(`${w}: thiếu VIDEO.exam (de, rows)`);
      (s.ops || []).forEach(o => {
        if (!K.includes(o[1])) err.push(`${w}: nét "${o[1]}" không hợp lệ`);
        else if (['write', 'ring', 'hl', 'strike', 'cross', 'tick', 'note', 'arrow', 'blank'].includes(o[1]) && !R[o[2]]) err.push(`${w}: dòng ${o[2]} không có trong exam.rows`);
        else if (['ring', 'hl', 'arrow'].includes(o[1]) && !R[o[2]].s.includes(o[3])) err.push(`${w}: dòng ${o[2]} không chứa "${o[3]}"`);
        else if (o[1] === 'dehl' && !String(V.exam.de).includes(o[3])) err.push(`${w}: đề không chứa "${o[3]}"`);
      });
    }
    if (s.plot) try {
      const fn = new Function('x', 'with(Math){return (' + s.plot.fn + ')}');
      if (/\^/.test(s.plot.fn)) err.push(`${w}: plot.fn dùng ^ (là XOR trong JS), hãy viết x*x hoặc pow(x,2)`);
      if (!Number.isFinite(fn((s.plot.x[0] + s.plot.x[1]) / 2))) err.push(`${w}: plot.fn không ra số`);
    } catch (e) { err.push(`${w}: plot.fn lỗi: ${e.message}`); }
  });
  if (V.scenes[0].type !== 'hook' && !V.scenes[0].caption && V.scenes[0].type !== 'quiz') warn.push('cảnh đầu nên là hook');
  const [lo, hi] = long ? [240, 420] : (V.meta && V.meta.target) || [50, 65];
  if (est < lo || est > hi) warn.push(`độ dài ước tính ${est.toFixed(0)}s (mục tiêu ${long ? '4-7 phút' : lo + '-' + hi + 's'})`);
  const name = path.basename(f);
  err.forEach(m => console.error(`✗ ${name}: ${m}`));
  warn.forEach(m => console.warn(`! ${name}: ${m}`));
  if (!err.length) console.log(`✓ ${name} (ước tính ${est.toFixed(1)}s, ${V.scenes.reduce((a, s) => a + words(s.tts), 0)} âm tiết)`);
  bad += err.length;
}
process.exit(bad ? 1 : 0);
