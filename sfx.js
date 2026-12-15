// Tiếng động cho video (lật trang, bút viết, đóng dấu, ting...) - tự tổng hợp bằng code, không dùng file ngoài nên không lo bản quyền.
// export.js gọi makeSfx(danh sách [giây, tên, âm lượng], tổng giây, file.wav). Tắt: meta: { sfx: false } hoặc SFX=0.
const fs = require('fs');
const SR = 44100, GAIN = +process.env.SFX_GAIN || 1;
let seed = 1; const noise = () => { seed = (seed * 16807) % 2147483647; return seed / 1073741823.5 - 1; };
const TAU = Math.PI * 2;
function tone(len, f) { const n = Math.round(len * SR), a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = f(i / SR, i / n); return a; }
function band(len, lo, hi, env) {                              // tiếng ồn lọc dải (giấy, bút)
  const n = Math.round(len * SR), a = new Float32Array(n); let l1 = 0, l2 = 0;
  const ka = 1 - Math.exp(-TAU * hi / SR), kb = 1 - Math.exp(-TAU * lo / SR);
  for (let i = 0; i < n; i++) { const x = noise(); l1 += ka * (x - l1); l2 += kb * (l1 - l2); a[i] = (l1 - l2) * env(i / SR, i / n); }
  return a;
}
const mix = (...xs) => { const n = Math.max(...xs.map(x => x.length)), a = new Float32Array(n); xs.forEach(x => x.forEach((v, i) => a[i] += v)); return a; };
const late = (x, d) => { const o = Math.round(d * SR), a = new Float32Array(x.length + o); a.set(x, o); return a; };
const bell = (f, len, v = 1) => tone(len, t => v * Math.min(1, t * 400) * (Math.sin(TAU * f * t) * Math.exp(-t * 7) + .35 * Math.sin(TAU * f * 2.01 * t) * Math.exp(-t * 11) + .12 * Math.sin(TAU * f * 3.9 * t) * Math.exp(-t * 18)));
const LIB = {                                                  // [cách tạo, đỉnh biên độ]
  flip: [() => band(.34, 700, 5200, (t, u) => Math.pow(Math.sin(Math.PI * Math.pow(u, .6)), 2) * (1 + .5 * Math.sin(t * 190))), .15],
  pop: [() => { let ph = 0; return tone(.11, t => { ph += TAU * (360 + 520 * Math.min(1, t / .05)) / SR; return Math.sin(ph) * Math.min(1, t * 500) * Math.exp(-t * 38); }); }, .16],
  tap: [() => tone(.06, t => (Math.sin(TAU * 900 * t) + .4 * Math.sin(TAU * 1730 * t)) * Math.min(1, t * 900) * Math.exp(-t * 90)), .10],
  tick: [() => tone(.05, t => Math.sin(TAU * 1900 * t) * Math.min(1, t * 1500) * Math.exp(-t * 120)), .10],
  write: [() => band(.42, 1800, 6500, (t, u) => Math.sin(Math.PI * u) * (.35 + .65 * Math.pow(Math.abs(Math.sin(t * 27)), 1.5))), .09],
  stamp: [() => { let ph = 0; return mix(tone(.3, t => { ph += TAU * (62 + 110 * Math.exp(-t * 34)) / SR; return Math.sin(ph) * Math.min(1, t * 700) * Math.exp(-t * 15); }), band(.09, 300, 2600, t => .9 * Math.exp(-t * 60))); }, .30],
  ding: [() => mix(bell(1046.5, .7), late(bell(1568, .8, .9), .09)), .13],
  tada: [() => mix(...[523.25, 659.25, 783.99, 1046.5].map((f, k) => late(bell(f, 1, k === 3 ? 1.2 : .8), k * .085))), .16]
};
const cache = {};
function get(n) {
  if (!cache[n]) { const [f, pk] = LIB[n]; const a = f(); let m = 1e-6; a.forEach(v => m = Math.max(m, Math.abs(v))); const e = Math.min(300, a.length); for (let i = 0; i < a.length; i++) a[i] *= pk / m * Math.min(1, (a.length - i) / e); cache[n] = a; }
  return cache[n];
}
function makeSfx(events, total, out) {
  const N = Math.ceil(total * SR), A = new Float32Array(N);
  for (const [t, n, v] of events) { if (!LIB[n]) continue; const s = get(n), o = Math.round(t * SR); for (let i = 0; i < s.length && o + i < N; i++) if (o + i >= 0) A[o + i] += s[i] * (v ?? 1) * GAIN; }
  const b = Buffer.alloc(44 + N * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + N * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(N * 2, 40);
  for (let i = 0; i < N; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, A[i])) * 32767), 44 + i * 2);
  fs.writeFileSync(out, b); return out;
}
module.exports = { makeSfx };
