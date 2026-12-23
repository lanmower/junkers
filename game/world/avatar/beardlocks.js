import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./beardlocks.js";$run.rule=3;


"no things";
import { bent, clamp, mix, smooth } from "./forms.js";
import { MARK } from "./headnet.js";
import { leansOut } from "./locks.js";


const MID = [0, -0.05, 0.015], NEAR = 1e-5, NA = 97, NE = 81, AZ = 2.1, E0 = -1.5, E1 = 0.8;
const ways = (n, of) => Float64Array.from({ length: n }, (_, i) => of(i)), turnOf = (i) => i * ((2 * AZ) / (NA - 1)) - AZ, riseOf = (j) => E0 + j * ((E1 - E0) / (NE - 1)), SINA = ways(NA, (i) => Math.sin(turnOf(i))), COSA = ways(NA, (i) => Math.cos(turnOf(i))), SINE = ways(NE, (j) => Math.sin(riseOf(j))), COSE = ways(NE, (j) => Math.cos(riseOf(j)));

export function skinOf(p, tri, nf, jaw, by = 1) {
  const A = (NA - 1) / by + 1, E = (NE - 1) / by + 1, all = A * E, R = new Float32Array(all), J = new Float32Array(all * 4), N = new Float32Array(all * 3), da = (2 * AZ) / (A - 1), de = (E1 - E0) / (E - 1), nv = p.length / 3, turn = new Float64Array(nv), rise = new Float64Array(nv), far = new Float64Array(nv), seen = new Uint8Array(nv);
  
  const sees = (v) => { const o = v * 3, x = p[o] - MID[0], y = p[o + 1] - MID[1], z = p[o + 2] - MID[2], l = x * x + z * z, h = Math.sqrt(l); if (z < 0 && z * z > 0.43 * l) return (seen[v] = 2); turn[v] = (Math.atan2(x, z) + AZ) / da; if (turn[v] < -4 || turn[v] > A + 3) return (seen[v] = 2); rise[v] = (Math.atan2(y, h) - E0) / de; far[v] = Math.sqrt(l + y * y); return (seen[v] = rise[v] > E ? 4 : 1); };
  for (let f = 0; f < nf; f++) {
    const v0 = tri(f, 0); if (v0 < 0) continue; const v1 = tri(f, 1), v2 = tri(f, 2), s0 = seen[v0] || sees(v0), s1 = seen[v1] || sees(v1), s2 = seen[v2] || sees(v2); if ((s0 | s1 | s2) & 2 || s0 & s1 & s2 & 4) continue;
    const a0 = turn[v0], b0 = turn[v1], c0 = turn[v2], a1 = rise[v0], b1 = rise[v1], c1 = rise[v2], x0 = Math.max(0, Math.ceil(Math.min(a0, b0, c0))), x1 = Math.min(A - 1, Math.floor(Math.max(a0, b0, c0))), y0 = Math.max(0, Math.ceil(Math.min(a1, b1, c1))), y1 = Math.min(E - 1, Math.floor(Math.max(a1, b1, c1)));
    if (x1 - x0 > 20) continue; const den = (b0 - a0) * (c1 - a1) - (c0 - a0) * (b1 - a1); if (Math.abs(den) < 1e-9) continue;
    for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) { const s = ((i - a0) * (c1 - a1) - (c0 - a0) * (j - a1)) / den, t = ((b0 - a0) * (j - a1) - (i - a0) * (b1 - a1)) / den, u = 1 - s - t; if (s < -1e-4 || t < -1e-4 || u < -1e-4) continue; const r = u * far[v0] + s * far[v1] + t * far[v2], o = j * A + i; if (r <= R[o]) continue; R[o] = r; if (jaw) for (let e = 0; e < 4; e++) J[o * 4 + e] = u * jaw[v0 * 4 + e] + s * jaw[v1 * 4 + e] + t * jaw[v2 * 4 + e]; }
  }
  
  const beside = (o, k) => { const i = o % A; return k === 0 ? (i > 0 ? o - 1 : -1) : k === 1 ? (i < A - 1 ? o + 1 : -1) : k === 2 ? o - A : o + A < all ? o + A : -1; }, next = new Uint8Array(all); let edge = []; const asks = (o) => { for (let k = 0; k < 4; k++) { const q = beside(o, k); if (q >= 0 && !(R[q] > 0) && !next[q]) { next[q] = 1; edge.push(q); } } };
  for (let o = 0; o < all; o++) if (R[o] > 0) asks(o);
  while (edge.length) { const now = edge, had = new Float64Array(now.length * 5); now.forEach((o, w) => { let n = 0; for (let k = 0; k < 4; k++) { const q = beside(o, k); if (q < 0 || !(R[q] > 0)) continue; n++; had[w * 5] += R[q]; for (let e = 0; e < 4; e++) had[w * 5 + 1 + e] += J[q * 4 + e]; } for (let e = 0; e < 5; e++) had[w * 5 + e] /= n; }); now.forEach((o, w) => { R[o] = had[w * 5]; for (let e = 0; e < 4; e++) J[o * 4 + e] = had[w * 5 + 1 + e]; }); edge = []; for (const o of now) asks(o); }
  const X = new Float64Array(all), Y = new Float64Array(all), Z = new Float64Array(all); for (let j = 0, o = 0; j < E; j++) for (let i = 0; i < A; i++, o++) { const c = COSE[j * by] * R[o]; X[o] = SINA[i * by] * c; Y[o] = SINE[j * by] * R[o]; Z[o] = COSA[i * by] * c; }
  for (let j = 0, o = 0; j < E; j++) for (let i = 0; i < A; i++, o++) { const a = i > 0 ? o - 1 : o, b = i < A - 1 ? o + 1 : o, c = j > 0 ? o - A : o, d = j < E - 1 ? o + A : o, ux = X[b] - X[a], uy = Y[b] - Y[a], uz = Z[b] - Z[a], vx = X[d] - X[c], vy = Y[d] - Y[c], vz = Z[d] - Z[c], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.sqrt(x * x + y * y + z * z) || 1; N[o * 3] = x / l; N[o * 3 + 1] = y / l; N[o * 3 + 2] = z / l; }
  
  const reads = (a, e, o) => {
    const i = a | 0, j = e | 0, s = a - i, t = e - j, q = j * A + i, w0 = (1 - s) * (1 - t), w1 = s * (1 - t), w2 = (1 - s) * t, w3 = s * t;
    for (let k = 0; k < 3; k++) o[1 + k] = w0 * N[q * 3 + k] + w1 * N[q * 3 + 3 + k] + w2 * N[(q + A) * 3 + k] + w3 * N[(q + A) * 3 + 3 + k]; const m = Math.sqrt(o[1] * o[1] + o[2] * o[2] + o[3] * o[3]) || 1; o[1] /= m; o[2] /= m; o[3] /= m;
    for (let k = 0; k < 4; k++) o[6 + k] = w0 * J[q * 4 + k] + w1 * J[q * 4 + 4 + k] + w2 * J[(q + A) * 4 + k] + w3 * J[(q + A) * 4 + 4 + k]; o[4] = w0 * R[q] + w1 * R[q + 1] + w2 * R[q + A] + w3 * R[q + A + 1]; return o;
  };
  
  const S = { at(x, y, z, o) {
    y -= MID[1]; z -= MID[2]; const h = Math.sqrt(x * x + z * z), l = Math.sqrt(x * x + z * z + y * y); reads(clamp((Math.atan2(x, z) + AZ) / da, 0, A - 1.001), clamp((Math.atan2(y, h) - E0) / de, 0, E - 1.001), o);
    o[5] = l; o[0] = (l - o[4]) * Math.max(0.35, (x * o[1] + y * o[2] + z * o[3]) / l); return o;
  },
  
  on(x, y, h, o) { let z = 0.09; for (let it = 0; it < 7; it++) { S.at(x, y, z, o); const to = MID[2] + Math.sqrt(Math.max(1e-4, o[4] * o[4] - x * x - (y - MID[1]) ** 2)); if (it === 6 || Math.abs(to - z) < NEAR) break; z = to; } return [x + o[1] * h, y + o[2] * h, z + o[3] * h]; },
  
  round(turn, y, h, o) { let r = 0.08; const c = Math.sin(turn), e = Math.cos(turn); for (let it = 0; it < 7; it++) { S.at(r * c, y, MID[2] + r * e, o); const to = Math.sqrt(Math.max(1e-4, o[4] * o[4] - (y - MID[1]) ** 2)); if (it === 6 || Math.abs(to - r) < NEAR) break; r = to; } return [r * c + o[1] * h, y + o[2] * h, MID[2] + r * e + o[3] * h]; },
  
  way: (i, j, o) => reads(Math.min(i / by, A - 1.001), Math.min(j / by, E - 1.001), o),
  between(i, j, out) { const u = i / by, v = j / by, a = Math.min(A - 2, Math.floor(u)), b = Math.min(E - 2, Math.floor(v)), s = u - a, t = v - b, c = b * A + a, w0 = (1 - s) * (1 - t), w1 = s * (1 - t), w2 = (1 - s) * t, w3 = s * t; out[0] = w0 * X[c] + w1 * X[c + 1] + w2 * X[c + A] + w3 * X[c + A + 1] + MID[0]; out[1] = w0 * Y[c] + w1 * Y[c + 1] + w2 * Y[c + A] + w3 * Y[c + A + 1] + MID[1]; out[2] = w0 * Z[c] + w1 * Z[c + 1] + w2 * Z[c + A] + w3 * Z[c + A + 1] + MID[2]; return out; } };
  return S;
}

export const chopsEnd = (ax, half, chin) => chin + 0.002 + 0.6 * Math.max(0, half + 0.05 - ax);
const STEP = 0x6d2b79f5, rolled = (seed) => { let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }, diced = (seed) => () => rolled((seed = (seed + STEP) | 0));
const unit = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; v[0] /= l; v[1] /= l; v[2] /= l; return v; }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];


function lockOf(q, up, wide, thick, { hold = 0.42, ...more }) { const n = q.length, L = { n, q, up, w: [], d: [], back: false, deep: 0, jaw: [0, 0, 0, 0], seed: 0, ...more }; for (let k = 0; k < n; k++) { const t = k / (n - 1); L.w.push(wide * (k === n - 1 ? 0 : (0.85 + 0.15 * smooth(0, 0.3, t)) * (1 - smooth(hold, 1.05, t) ** 1.25))); L.d.push(thick * ((0.3 + 0.7 * smooth(0, 0.4, t)) * (1 - 0.7 * smooth(0.55, 1, t)))); } return L; }

function lined(S, at, n, wide, thick, { mid, ...more }) {
  const o = new Float64Array(10), q = [], up = [], m = at.length - 1, far = [0]; const on = (t) => { const i = Math.min(m - 1, Math.floor(t)); return bent(at, i, t - i); };
  const fine = []; for (let k = 0; k <= 8 * m; k++) { fine.push(on(k / 8)); if (k) far.push(far[k - 1] + Math.hypot(...fine[k].map((v, e) => v - fine[k - 1][e]))); }
  for (let k = 0, i = 0; k < n; k++) { const s = (far[8 * m] * k) / (n - 1); while (i < 8 * m - 1 && far[i + 1] < s) i++; const f = clamp((s - far[i]) / Math.max(1e-9, far[i + 1] - far[i])); q.push(fine[i].map((v, e) => mix(v, fine[i + 1][e], f))); S.at(q[k][0], q[k][1], q[k][2], o); const own = [o[1], o[2], o[3]], t = smooth(0.012, 0.03, o[0]); const c = mid?.(k / (n - 1)), off = c ? unit([q[k][0] - c[0], 0.1 * Math.abs(q[k][2] - c[1]), q[k][2] - c[1]]) : up[k - 1]; up.push(k ? unit(own.map((v, e) => mix(v, off[e], t))) : own); if (!k) more = { ...more, jaw: [...o.subarray(6, 10)] }; }
  return lockOf(q, up, wide, thick, more);
}

const edgeOf = (K, S) => { const o = new Float64Array(10), mouth = (K[MARK.lipUp][1] + K[MARK.lipLow][1]) / 2; return (f) => { let y = mix(K[MARK.lipFoot][1] - 0.014, mouth - 0.004, smooth(0.35, 0.7, Math.abs(f))); for (; y > K[MARK.chin][1] + 0.002; y -= 0.002) { S.round(f, y, 0, o); if (o[2] < -0.5) break; } return y; }; };
const leavesAt = (K, f, y0) => Math.max(y0 + 0.006, mix(K[MARK.lipFoot][1] - 0.001, y0 + 0.022, smooth(0.15, 0.75, Math.abs(f))));

export function locksOf(words, a, K, S, grow, down, fine, tall = 1) {
  const { word, FULL, LONG, BRAID, GOATEE, HANDLE, MOUSTACHE } = words, all = [], dice = diced(7 + word), o = new Float64Array(10), small = fine < 0.5, hangs = word === LONG || word === BRAID;
  const mouth = (K[MARK.lipUp][1] + K[MARK.lipLow][1]) / 2, half = Math.abs(K[MARK.cornerA][0] - K[MARK.cornerB][0]) / 2, top = K[MARK.lipTop][1], nose = K[MARK.under][1], chin = K[MARK.chin][1], L = a.length;
   const own = Math.min(1, down / 0.45), part = down / 0.46, aside = words.aside ?? 0.088, near = aside / 0.088, thin = Math.min(1, part) ** 0.45, longs = (s) => Math.max(0.17, 1 + own * (0.6 * smooth(0, 0.13, s) + 0.12 * smooth(0.13, 0.3, s)) - (1.03 + 0.72 * own) * smooth(0.5, 1, s)), AXIS = 0.05;
  const edge = edgeOf(K, S);
  
  
  const lean = (far) => leansOut(down * tall, far * tall), middle = () => [0, AXIS], mass = smooth(0.08, 0.15, L), closes = (r) => ([bx, y0, bz], f, k, far, s) => { const g = r((far * s) / down) * mix(1, k, smooth(0, 0.3, s)) * (1 - 0.22 * smooth(0.5, 1, Math.abs(f)) * smooth(0, 0.5, s)); return [bx * g, y0 - far * s, Math.max(AXIS + (bz - AXIS) * g, 0.03) + lean(far * s), 0, AXIS + lean(far * s)]; };
  const hungs = {
    [FULL]: closes((s) => 1.04 + 0.12 * smooth(0, 0.35, s) - mix(0.5, 0.84, mass) * smooth(0.35, 1, s) ** 1.4), [GOATEE]: closes((s) => 1 - 0.62 * s ** 1.3),
    [LONG]: ([bx, y0, bz], f, k, far, s) => { const d = far * s, n = Math.abs(f), on = smooth(0, 0.2, d / down), g = longs(d / down) * mix(1, k, smooth(0, 0.3, s)) * (1 + 0.1 * n * on * Math.sin((6.2832 * d) / 0.15 - 1.2)), a = 0.9 * f + (6.2832 * d) / 0.18, w = 0.021 * own * (1 - 0.7 * n) * on * (1 - 0.6 * smooth(0.8, 1, d / down)); return [bx * g + w * Math.sin(a), y0 - d, Math.max(AXIS + (bz - AXIS) * (bz > AXIS ? mix(1, g, 0.7) : g) - 0.022 * on * smooth(0.5, 1, n), mix(-0.03, 0.02, smooth(0.07, 0.2, d))) + 0.3 * w * Math.cos(a) + lean(d), 0, AXIS + lean(d)]; },
    [BRAID]: ([bx, y0, bz], f, k, far, s) => { const n = Math.abs(f), c = n < GATHER, e = Math.sign(f), d = far * s, in_ = smooth(0.45, 0.95, s), turn = (c ? (f / GATHER) * 1.9 : e * mix(-1.3, 2.3, (n - GATHER) / (1 - GATHER))) + (c ? 0.2 : 1.1) * e * (0.45 - s), out = k * (1 - 0.8 * smooth(0.85, 1, s)), x = c ? 0 : e * aside, z = (c ? mix(0.072, 0.098, smooth(0.2, 1, s)) : mix(mix(0.138, 0.008, near), 0.088, smooth(0.35, 1, s))) + lean(d), on = smooth(c ? 0 : -0.12, c ? 0.6 : 0.42, s), w = 0.011 * Math.sin(11 * s + 4 * f + 2 * k) * on * (1 - 0.6 * in_);
      return [mix(bx, x + out * near * (c ? mix(0.05, 0.034, in_) : mix(0.055, 0.024, in_)) * Math.sin(turn), on) + w, y0 - d, mix(bz, z + out * near * (c ? mix(0.036, 0.03, in_) : mix(0.054, 0.024, in_)) * Math.cos(turn), on), mix(0, x, on), mix(AXIS, z, on)]; },
  }, GATHER = 0.36;
  
  
  const falls = { [FULL]: [[[-1, 1, 13]], 1.3, 2 + Math.min(down, 0.2) / 0.015 + Math.max(0, down - 0.2) / 0.05], [GOATEE]: [[[-1, 1, 5]], 0.3, 2 + down / 0.014], [LONG]: [[[-1, 1, 14]], 1.45, Math.max(9, Math.min(down, 0.45) / 0.0173 + Math.max(0, down - 0.45) / 0.05)], [BRAID]: [[[-1, -GATHER, 5],  [-0.97 * GATHER, 0.97 * GATHER, 6], [GATHER, 1, 5]], 1.5, 12] }[word];
  if (falls) {
    const short = word === FULL || word === GOATEE, [parts, turn, deep] = falls, way = hungs[word], rows = Math.max(3, Math.round(deep * (small ? 0.16 : fine < 1 ? 0.4 : 1)));
    for (const [f0, f1, count] of parts) {
      
      const m = small ? Math.ceil(count / 4) : fine < 1 ? Math.ceil(count / 1.6) : count, said = Array.from({ length: m + 1 }, () => [dice(), dice(), dice()]), broad = said.slice(0, m).map(([a]) => mix(0.55, 1.45, a)), all9 = broad.reduce((a, b) => a + b, 0), from = [f0], tube = []; for (const b of broad) from.push(from[from.length - 1] + ((f1 - f0) * b) / all9);
      const groove = (i, s) => (i <= 0 ? f0 : i >= m ? f1 : from[i] + 0.3 * Math.min(from[i] - from[i - 1], from[i + 1] - from[i]) * Math.sin(7 * s * smooth(0, 0.3, s) + 6.3 * said[i][1]));
      for (let c = 0; c <= 2 * m; c++) {
        const i = c >> 1, e = c & 1, lobe = said[Math.min(i, m - 1)], big = e ? broad[i] / 1.45 : 0, at = (s) => (e ? (groove(i, s) + groove(i + 1, s)) / 2 : groove(i, s)), f = at(0), th = f * turn, n = Math.abs(f), e0 = edge(th), y0 = e0 + (word === LONG || word === BRAID ? 0.01 * smooth(0.5, 0.2, n) : 0) + (word === BRAID ? ((0.042 * Math.min(1, part)) / tall) * smooth(0.35, 0.75, n) : 0), ends = (j) => 0.9 + 0.14 * said[clamp(j, 0, m - 1)][2],  point = small ? 0.97 : e ? ends(i) : Math.min(ends(i - 1), ends(i)) - 0.02;
        const far = word === BRAID ? y0 - chin + (n < GATHER ? 0.095 : 0.155) * part : down * (word === LONG ? 1 - 0.38 * f * f : 1 - (word === GOATEE ? 0.35 : 0.45) * n ** 2) * point + 0.006;
        
        let high = leavesAt(K, th, e0) + (word === BRAID ? y0 - e0 : 0) - (e ? 0.003 * lobe[2] : 0.001); for (const g = [0, 0, 0, 0, 0, 0]; high > y0 + (word === GOATEE ? 0.001 : 0.006); high -= 0.003) { const p = S.round(th, high, 0, o); grow(p[0], p[1], p[2], g); if (g[1] > (word === GOATEE ? 0.0005 : 0.0025)) break; }
        const q = [], up = [], w = [], d = [], rises = fine < 1 ? [0, 1] : [0, 0.15, 0.5, 1],  thick = word === GOATEE ? mix(0.0115, 0.0005, n ** 3) : 0.0095, least = word === GOATEE ? 0.001 : 0.003; let jaw = null;
        for (const t of rises) { q.push(S.round(th, mix(high, y0 + 0.001, t), mix(least, thick, Math.sqrt(t)) - 0.0015 * (1 - e) * t, o)); jaw ??= [...o.subarray(6, 10)]; }
        const root = S.round(th, y0 + 0.001, thick, o);
        for (let j = 1; j <= rows; j++) {
          const s = j / rows, out = 1 - (word === FULL || word === GOATEE ? 0.16 - 0.1 * big : e ? 0.1 * (1 - big) : 0.24) * smooth(0, 0.16, s) - 0.05 * smooth(0, 0.2, s) * (0.5 + 0.5 * Math.sin(5 * s + 6.3 * lobe[1])), p = way(root, at(s), out, far, s).slice(0, 3);
           S.at(p[0], p[1], p[2], o); const in_ = p[1] > chin - 0.03 ? clamp(0.004 - o[0], 0, 0.006) * smooth(1.2, 0.8, Math.abs(th)) : 0; for (let c = 0; c < 3; c++) p[c] += o[1 + c] * in_; q.push(p);
        }
        for (let j = 0; j < q.length; j++) { const s = Math.max(0, j + 1 - rises.length) / rows, c = way(root, at(s), 1, far, s), [x0, z0] = c.length > 3 ? c.slice(3) : middle(); up.push(unit([q[j][0] - x0, 0, q[j][2] - z0])); w.push(e * 0.03 * turn * ((f1 - f0) * broad[i % m]) / all9 * (1 - smooth(0.6, 1, s))); d.push(0.002 + 0.004 * e); }
        const l = { n: q.length, q, up, w, d, back: false, deep: 0, jaw, seed: lobe[0], tube, high: q.map((_, j) => (e ? mix(0.75, 1, big) : c % (2 * m) && j >= rises.length - 1 ? 0 : 0.6)), across: q.map(() => th * (short ? 0.085 : 0.075)), along: q.map((p) => clamp(0.4 * (0.06 - p[1]), 0.001, 0.249)), even: true }; tube.push(l); all.push(l);
      }
    }
  }
  
  if (word === BRAID) for (const [x, A, y1] of [[-aside, 0.023 * thin, chin - 0.265 * part], [0, 0.033 * thin, chin - 0.37 * part], [aside, 0.023 * thin, chin - 0.265 * part]]) {
    const y0 = chin - (x ? 0.1 : 0.045) * part, z0 = x ? 0.1 : 0.11, long = y0 - y1, per = small ? 1 : fine < 1 ? 2 : 4, over = Math.round(long / (1.35 * A)), n = over * per + 1, tied = y1 - 0.004, z1 = z0 + leansOut(down, chin - y1), tube = [];
    for (const turn of small ? [0, 1.5, 3.14, -1.5] : [0, 0.65, 1.4, 2.3, 3.14, -2.3, -1.4, -0.65]) {
      const q = [], up = [], high = [], across = [], sx = Math.sin(turn), sz = Math.cos(turn), mid = turn === 0 || turn > 3;
      for (let k = 0; k < n; k++) {
        const s = k / (n - 1), v = ((k / per + (turn < 0 ? 0.5 : 0)) % 1 + 1) % 1, e = mid ? 0.35 : Math.sqrt(Math.sin(Math.PI * v)), R = A * mix(1.12, 0.74, s) * mix(0.72, 1.08, e) * mix(1, 0.62, smooth(0.94, 1, s)) * mix(0.3, 1, smooth(0, 0.09, s)), y = y0 - long * s + 0.55 * A * Math.abs(sx) * smooth(0, 0.1, s) * smooth(1, 0.9, s);
        q.push([x + R * sx, y, z0 + leansOut(down, chin - y) + 0.8 * R * sz - 0.3 * A * smooth(0.1, 0, s)]); up.push(unit([sx, 0, sz])); high.push(e); across.push(1.35 * A * (k / per));
      }
      tube.push({ n, q, up, w: q.map(() => 0.4 * A), d: q.map(() => 0.004), back: false, deep: 0, jaw: [0, 0, 0, 0], seed: 0.5, tube, high, across });
    } all.push(...tube);
    for (let i = small ? 2 : 0; i < (small ? 3 : 5); i++) { const b = (i - 2) / 2; all.push(lined(S, [[x + 0.2 * A * b, tied + 0.004, z1 + 0.002], [x + 0.66 * A * b, tied - 0.026 * Math.min(1, part), z1 + 0.005 - 0.004 * b * b], [x + 0.14 * A * b, tied - (x ? 0.07 : 0.085) * Math.min(1, part) * (1 - 0.15 * b * b), z1 + 0.003]], 6, A * 0.5, A * 0.36, { mid: () => [x, z1 - A], back: true, seed: dice() })); }
    all.push(Object.assign(lined(S, [[x, tied + 0.008, z1], [x, tied, z1], [x, tied - 0.007, z1]], 4, A * 0.7, A * 0.7, { mid: () => [x, z1 - A], back: true, deep: 0.75, seed: 0.5 }), { w: [0.62 * A, 0.74 * A, 0.74 * A, 0.6 * A], d: [0.5 * A, 0.66 * A, 0.66 * A, 0.5 * A] }));
  }
  
  const alone = word === MOUSTACHE || word === HANDLE, thick = alone ? clamp(2 * a.moustache - 1) : 0, slim = word === MOUSTACHE ? clamp(1 - 2 * a.moustache) : 0;
  if (alone || (hangs && a.moustache > 0.05)) for (const s of [1, -1]) {
    const on = (x, y, h) => S.on(s * x, y, h, o), over = nose - 0.0035;
    
    if (word === HANDLE || hangs) {
      
      const H = half, fat = word === BRAID ? 2.3 : word === LONG ? 1.8 : 1, room = clamp((nose - top + 0.001) / (0.0085 + 0.0054 * fat), 0.3, 1), mass = (f, y) => { const y0 = edge(1.45 * f), b = S.round(s * 1.45 * f, y0 + 0.001, 0.0064, o), q = hungs[LONG]([b[0], y0, b[2]], s * f, 0.9, down, Math.max(0, y0 - y) / down); return [s * q[0] + 0.007 * Math.sin(1.45 * f), y, 0.017, q[2] + 0.007 * Math.cos(1.45 * f)]; },   ends = Math.min(1, down / 0.2), full = (f) => 1 + (hangs ? 0 : thick * (0.3 + 0.75 * smooth(-0.15, 0.3, f) * smooth(0.8, 0.4, f))), t = thick, P = word === HANDLE ? [[-0.0015, over - 0.004 - 0.001 * t, 0.003 + 0.001 * t], [0.014, over - 0.005 - 0.0015 * t, 0.007 + 0.002 * t], [H + 0.006 - 0.002 * t, mouth - 0.001, 0.009 + 0.0035 * t], [H + 0.021, mouth - 0.009, 0.013 + 0.003 * t, 0.102], [H + 0.034, mouth - 0.003, 0.017, 0.093], [H + 0.042, mouth + 0.01, 0.02, 0.085], [H + 0.037, mouth + 0.021, 0.022, 0.081]] : word === BRAID ? [[-0.0015, over - 0.004 * room, 0.003], [0.7 * H, over - 0.004 * room, 0.008], [H + 0.004, mouth - 0.002, 0.013], [H + 0.02, mouth - 0.013, 0.017, 0.108], [H + 0.034, mouth - 0.018, 0.021, 0.102], [H + 0.046, mouth - 0.015, 0.023, 0.097]]
        : [[-0.0015, over - 0.003 * room, 0.003], [0.7 * H, over - 0.004 * room, 0.007], [H + 0.003, mouth - 0.003, 0.011], mass(0.33, mouth - 0.03), mass(0.33, chin - 0.01), mass(0.38, chin - 0.01 - 0.03 * ends), mass(0.46, chin - 0.01 - 0.06 * ends), mass(0.5, chin - 0.01 - 0.078 * ends)];
      for (const [b, e, w] of [[0, 1, small ? 1.9 : 1], [-0.5, 0.86, 0.8], [0.55, 0.86, 0.8], [-0.95, 0.66, 0.62], [0.9, 0.6, 0.6]].slice(0, small ? 1 : 5)) {
        const m = P.length - 1, at = P.map(([x, y, h, z], i) => { const c = P[Math.min(m, i + 1)], a = P[Math.max(0, i - 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, g = b * 0.0052 * full(i / m) * Math.sin(Math.PI * Math.min(1, i / m + 0.2)) ** 0.8, px = x - (g * (c[1] - a[1])) / l, py = y + (g * (c[0] - a[0])) / l, q = y < chin + 0.012 ? [s * px, py, 0] : on(px, py, h - Math.abs(b) * 0.0025); if (z) q[2] = Math.max(q[2], z - Math.abs(b) * 0.0025); return q; }).slice(0, Math.max(3, Math.round((m + 1) * e)));
        const lay = lined(S, at, small ? 5 : fine < 1 ? 7 : word === HANDLE ? (e < 1 ? 13 : 22) : 11, 0.0054 * w * fat, 0.0042 * w * fat, { mid: middle, back: true, seed: dice(), hold: word === HANDLE ? (e < 1 ? 0.62 - 0.3 * t : 0.62) : word === BRAID ? 0.76 : 0.72 });
        for (let k = 0; k < lay.n; k++) { const f = full((k / (lay.n - 1)) * ((at.length - 1) / m)); lay.w[k] *= f * mix(room, 1, smooth(0.7 * H, H + 0.012, Math.abs(lay.q[k][0]))); lay.d[k] *= f; } all.push(lay);
      }
    }
    else {
      const N = 5, grows = mix(0.9, 1.25, clamp(L / 0.03)) * (1 + 0.12 * thick) * (1 - 0.3 * slim), ends = mix(mouth - 0.012 * grows, top + 0.0002, slim), thin = 1 - 0.5 * slim;
       if (fine < 1) { all.push(lined(S, [on(-0.0005, over - 0.0035, 0.001), on(0.55 * half, over - 0.0045, 0.0042), on(half + 0.003, mix(mouth + 0.001, top + 0.002, slim), 0.004), on(half * 0.5 + 0.022 * grows, ends, 0.0024)], 5, 0.007 * thin * (small ? 1.15 : 1) * (1 + 0.5 * thick), 0.0034 * grows * (1 + 0.6 * thick), { seed: dice(), hold: 0.5 })); continue; }
      for (let i = 0; i < N; i++) { const u = i / (N - 1), x0 = 0.0004 + half * 0.5 * u, y0 = mix(over - 0.0012 - 0.0012 * u, top + 0.0045, 0.7 * slim), x1 = x0 + mix(0.0125, 0.0215, u) * grows, y1 = mix(top - 0.0006 + 0.001 * slim, ends, smooth(0.4, 1, u)), h = 0.004 * grows * thin;
        all.push(lined(S, [on(x0, y0, -0.001), on(mix(x0, x1, 0.42), mix(y0, y1, 0.22), 0.9 * h), on(mix(x0, x1, 0.8), mix(y0, y1, 0.62), h), on(x1, y1, 0.6 * h)], 6, 0.0042 * thin * (1.12 + 0.6 * thick) * mix(0.94, 1.08, dice()), 0.003 * grows * (1 + 0.6 * thick), { seed: dice(), hold: 0.5 })); }
    }
  }
  return all;
}


const tuft = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j), of = (a, b) => rolled((a * 7919 + b * 104729 + STEP) | 0); return mix(mix(of(i, j), of(i + 1, j), u), mix(of(i, j + 1), of(i + 1, j + 1), u), v); };
export function massOf(long, K, S, grow, fine, hangs = false) {
  
  const step = fine < 0.5 ? 3 : fine < 1 ? 2 : 1, EDGE = 0.0012, tall = 0.0034 + 0.12 * Math.min(long, 0.05), chin = K[MARK.chin][1], mouth = (K[MARK.lipUp][1] + K[MARK.lipLow][1]) / 2, half = Math.abs(K[MARK.cornerA][0] - K[MARK.cornerB][0]) / 2, cols = [(NA - 1) / 2], ups = [], g = [0, 0, 0, 1, 2, 0.006], o = new Float64Array(10), q = [0, 0, 0], out = [], leaves = [], edge = edgeOf(K, S);
  for (let i = cols[0], m = i; i < NA - 1; ) { i += step * (i - m < 14 ? 0.7 : 2.2); if (i <= NA - 1) { cols.push(i); cols.unshift(NA - 1 - i); } }
  for (let j = Math.floor((NE - 1) / step) * step, by = step; j >= 0; j -= by) { ups.unshift(j); S.between((NA - 1) / 2, j, q); if (hangs ? q[1] < chin + 0.029 + 0.006 * step : q[1] < chin && S.way((NA - 1) / 2, j, o)[2] < -0.7) by = 2 * step; }
  const w = cols.length, rows = ups.length, at = new Array(w * rows).fill(null), mean = (a, b, f) => [mix(a[0], b[0], f), mix(a[1], b[1], f), mix(a[2], b[2], f)];
  
  const stood = (s, skin, way, jaw, across, along, tuft, tall, full, near, rise) => { const h = 0.0003 + 0.0011 * (1 - full) + full * (tall - 0.0003) * (1 - (1 - clamp((s - EDGE) / rise)) ** 2) + 0.002 * (tuft - 0.5) * smooth(EDGE, 0.005, s); return { s, skin, way, jaw, across, along, tuft, tall, full, near, rise, p: [skin[0] + way[0] * h, skin[1] + way[1] * h, skin[2] + way[2] * h], n: way, high: mix(0.6, 0.4, full) }; };
  for (let j = 0; j < rows; j++) for (let i = 0; i < w; i++) {
    S.between(cols[i], ups[j], q); const x = q[0], y = q[1], z = q[2]; if (y > 0.04 || z < -0.03) continue; grow(x, y, z, g);  if (g[1] < -0.015 * step) continue;
     if (hangs && y < (leaves[i] ??= Math.abs(turnOf(cols[i + Math.sign(cols[i] - cols[w >> 1])])) < 1.2 ? leavesAt(K, turnOf(cols[i]), edge(turnOf(cols[i]))) - 0.014 - 0.002 * step : -1)) continue;
    S.way(cols[i], ups[j], o); const a = turnOf(cols[i]), ax = Math.abs(a), across = Math.sign(a) * (0.085 * ax - 0.6 * smooth(0.4, 1.1, ax) * (y + 0.075)), X = Math.abs(x);
     at[j * w + i] = stood(g[1], [x, y, z], [o[1], o[2], o[3]], [o[6], o[7], o[8], o[9]], across, 0.06 - y, tuft(across / 0.0048 + 50, y / 0.0075 + 50), mix(tall * (1 + (hangs ? 0 : 0.7) * smooth(0.06, 0.02, X) * smooth(chin + 0.03, chin + 0.006, y)), Math.min(tall, 0.0046), smooth(mouth - 0.014, mouth - 0.002, y) * smooth(half + 0.035, half + 0.015, X)), g[3], g[4], g[5]);
  }
  for (let j = 0; j < rows; j++) for (let i = 0; i < w; i++) { const k = j * w + i, t = at[k]; if (t === null) continue; const a = ((i > 0 && at[k - 1]) || t).p, b = ((i < w - 1 && at[k + 1]) || t).p, c = ((j > 0 && at[k - w]) || t).p, d = ((j < rows - 1 && at[k + w]) || t).p, ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - c[0], vy = d[1] - c[1], vz = d[2] - c[2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z); if (l > 1e-12) t.n = [x / l, y / l, z / l]; }
  const cut = (a, b, f) => { const t = stood(mix(a.s, b.s, f), mean(a.skin, b.skin, f), mean(a.way, b.way, f), a.jaw.map((v, e) => mix(v, b.jaw[e], f)), mix(a.across, b.across, f), mix(a.along, b.along, f), mix(a.tuft, b.tuft, f), mix(a.tall, b.tall, f), mix(a.full, b.full, f), mix(a.near, b.near, f), mix(a.rise, b.rise, f)); t.n = mean(a.n, b.n, f); t.high = mix(a.high, b.high, f); return t; };
  
  const parted = (r, what, at) => { const two = [[], []]; for (let k = 0; k < r.length; k++) { const p = r[k], q = r[(k + 1) % r.length], on = p[what] > at; two[+on].push(p); if (on !== q[what] > at) { const c = cut(p, q, (at - p[what]) / (q[what] - p[what])); two[0].push(c); two[1].push(c); } } return two; };
  
  const apart = (a, b) => (a.skin[0] - b.skin[0]) ** 2 + (a.skin[1] - b.skin[1]) ** 2 + (a.skin[2] - b.skin[2]) ** 2 > (0.018 * step) ** 2, faded = (t) => (t.faded ??= { ...t, ends: true, across: 30 * t.across, high: mix(0.318, 0.366, t.near) }), face = (a, b, c) => { if (a === null || b === null || c === null) return; const least = Math.min(a.s, b.s, c.s); if (Math.max(a.s, b.s, c.s) <= EDGE || apart(a, b) || apart(b, c) || apart(c, a)) return; if (least > EDGE && (step > 1 || Math.min(a.near, b.near, c.near) > 1)) { out.push(a, b, c); return; } const [, of] = parted([a, b, c], "s", EDGE), [fades, whole] =  step > 1 ? [[], of] : parted(of, "near", 1); for (const r of [fades.map(faded), whole]) for (let k = 1; k + 1 < r.length; k++) out.push(r[0], r[k], r[k + 1]); };
  for (let j = 0; j + 1 < rows; j++) for (let i = 0; i + 1 < w; i++) { const k = j * w + i, a = at[k], b = at[k + 1], c = at[k + w], d = at[k + w + 1];  if (2 * i < w - 1) { face(a, b, c); face(b, d, c); } else { face(a, b, d); face(a, d, c); } }
  return out;
}


export function tubed(lines, put, under = 1 / 0) {
  const m = lines.length, n = lines[0].n, at = (i, k) => lines[(i + m) % m].q[clamp(k, 0, n - 1)], N = lines.map((l, i) => l.q.map((_, k) => { const a = at(i - 1, k), b = at(i + 1, k), c = at(i, k + 1), d = at(i, k - 1), [ux, uy, uz, vx, vy, vz] = [b[0] - a[0], b[1] - a[1], b[2] - a[2], d[0] - c[0], d[1] - c[1], d[2] - c[2]]; return unit([uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]); }));
  for (let i = 0; i < m; i++) for (let k = 0; k + 1 < n; k++) { const j = (i + 1) % m; if (j === 0 && Math.min(at(i, k + 1)[1], at(j, k + 1)[1]) > under) continue; for (const [a, b] of [[i, k], [i, k + 1], [j, k + 1], [i, k], [j, k + 1], [j, k]]) { const l = lines[a]; put(l.q[b], N[a][b], mix(0.322, 0.408, l.high[b]), l.across[b], b, l); } }
  const ends = lines.map((l) => [...l.q[n - 1]]), a = ends[0], b = ends[m - 1], c = ends[m >> 1], x = b[0] - a[0], z = b[2] - a[2], dx = c[0] - (a[0] + b[0]) / 2, dy = c[1] - (a[1] + b[1]) / 2, dz = c[2] - (a[2] + b[2]) / 2, N9 = unit([-z * dy, z * dx - x * dz, x * dy]), back = (...of) => { for (const i of of) put(ends[i], N9, 0.36, lines[i].across[n - 1], n - 1, lines[i]); };
  for (let i = 0, e = lines[0].even ? m - 1 : 0; i + 1 < e; i++, e--) { back(i, e, i + 1); if (i + 1 < e - 1) back(i + 1, e, e - 1); }
}


export function sided(L, put) {
  const { n, q, up, w, d, seed, back, deep } = L, rows = [], lean = 0.5 * (seed - 0.5), from = seed * 0.9, wide = Math.max(...w);
  for (let k = 0; k < n; k++) {
    const a = q[Math.max(0, k - 1)], b = q[Math.min(n - 1, k + 1)], T = unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), c = dot(up[k], T), N = unit(up[k].map((v, e) => v - T[e] * c)), B = [T[1] * N[2] - T[2] * N[1], T[2] * N[0] - T[0] * N[2], T[0] * N[1] - T[1] * N[0]], t = k / (n - 1), p = q[k], W = w[k], D = d[k], R = lean * W;
    const tip = 0.35 * smooth(0.5, 1, t), dark = 0.1 * (1 - smooth(0, 0.35, t)) + 0.24 * deep, at = (x, y) => p.map((v, e) => v + B[e] * x + N[e] * y), way = (x, y) => unit(N.map((v, e) => v * y + B[e] * x + T[e] * tip));
    rows.push([[at(-W, -0.35 * D), way(-0.82, 0.58), 0.3 - dark, from, k], [at(R, D), way(0, 1), 0.56 + 0.22 * Math.exp(-(((t - 0.42) / 0.2) ** 2)) - dark, from + wide, k], [at(W, -0.35 * D), way(0.82, 0.58), 0.34 - dark, from + 2 * wide, k], [at(R, -0.8 * D), way(0, -1), 0.16, from + 3 * wide, k]]);
  }
  const m = back ? 4 : 2, face = (a, b, c) => { for (const r of [a, b, c]) put(r[0], r[1], r[2], r[3], r[4]); };
  for (let k = 0; k + 1 < n; k++) for (let i = 0; i < m; i++) { const j = (i + 1) % 4, a = rows[k][i], b = rows[k][j], c = rows[k + 1][i], e = rows[k + 1][j]; if (w[k + 1] > 0) { face(a, e, c); face(a, b, e); } else face(a, b, c); }
}

;$run.rule=2;$module("avatar/beardlocks.js",$m,{});
