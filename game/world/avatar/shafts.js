import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./shafts.js";$run.rule=3;
"no things";
import { clamp, mix, smooth } from "./person.js";
const TURN = 2 * Math.PI, NA = 24, NY = 37, LOW = 0.06, STEP = 0.02, RIM = 0.035, LEAST = 0.006, kept = new WeakMap();

function cutsOf(S, u, q, nq, leg) {
  const x0 = new Float32Array(NY).fill(9), x1 = new Float32Array(NY).fill(-9), z0 = new Float32Array(NY).fill(9), z1 = new Float32Array(NY).fill(-9), found = Array.from({ length: NY }, () => []), far = new Float32Array(NY * NA), at = new Array(NY * NA).fill(null);
  for (let f = 0; f < nq * 4; f += 4) for (let k = 0; k < 4; k++) {
    const i = q[f + k], j = q[f + ((k + 1) & 3)]; if (i >= j || !(leg[i] > 0.5 && leg[j] > 0.5) || S[i * 3] < 0 || S[j * 3] < 0) continue; const a = S[i * 3 + 1] * u, b = S[j * 3 + 1] * u; if (a === b) continue;
    for (let n = Math.max(0, Math.ceil((Math.min(a, b) - LOW) / STEP)), e = Math.min(NY - 1, Math.floor((Math.max(a, b) - LOW) / STEP)); n <= e; n++) { const t = (LOW + n * STEP - a) / (b - a), x = mix(S[i * 3], S[j * 3], t) * u, z = mix(S[i * 3 + 2], S[j * 3 + 2], t) * u; found[n].push([x, z, i, j, t]); x0[n] = Math.min(x0[n], x); x1[n] = Math.max(x1[n], x); z0[n] = Math.min(z0[n], z); z1[n] = Math.max(z1[n], z); }
  }
  const x = x0.map((v, n) => (v + x1[n]) / 2), z = z0.map((v, n) => (v + z1[n]) / 2);
  for (let n = 0; n < NY; n++) {
    if (found[n].length < 3) { if (n === 0) return null; x[n] = x[n - 1]; z[n] = z[n - 1]; for (let a = 0; a < NA; a++) { far[n * NA + a] = far[n * NA - NA + a]; at[n * NA + a] = at[n * NA - NA + a]; } continue; }
    
    const ring = found[n].map((p) => ({ p, a: ((Math.atan2(p[0] - x[n], p[1] - z[n]) / TURN + 1) % 1) * NA, r: Math.hypot(p[0] - x[n], p[1] - z[n]) })).sort((p, o) => p.a - o.a);
    for (let a = 0; a < NA; a++) { let h = ring.findIndex((p) => p.a >= a); if (h < 0) h = ring.length; const p = ring[(h + ring.length - 1) % ring.length], o = ring[h % ring.length], d = (o.a - p.a + NA) % NA, t = d > 0 ? ((a - p.a + NA) % NA) / d : 0; far[n * NA + a] = mix(p.r, o.r, t); at[n * NA + a] = (t < 0.5 ? p : o).p; }
  }
  return { x, z, far, at };
}

const level = (y) => { const f = clamp((y - LOW) / STEP, 0, NY - 1.001), n = Math.floor(f); return [n, f - n]; };
const middle = (A, y) => { const [n, t] = level(y); return [mix(A.x[n], A.x[n + 1], t), mix(A.z[n], A.z[n + 1], t)]; };
function each(y, a, f) { const [n, t] = level(y), b = Math.floor(a), s = a - b; for (const [m, k] of [[n, 1 - t], [n + 1, t]]) for (const [c, w] of [[b % NA, 1 - s], [(b + 1) % NA, s]]) f(m * NA + c, k * w); }
const farAt = (A, y, a) => { let r = 0; each(y, a, (c, w) => { r += A.far[c] * w; }); return r; };

export function shaftOn(made, theirs, its, to, of, stiff = 0, close = false) {
  let A = kept.get(made[0]); if (A === undefined) kept.set(made[0], (A = cutsOf(...made))); const B = cutsOf(...theirs), from = its.shaft; if (!A || !B) return null;
  
  if (stiff > 0) { const skin = B.far.slice(); for (let k = 0; k < 7; k++) for (const [l, w, least] of [[B.x, 1, 0], [B.z, 1, 0], [B.far, NA, 1]]) { const was = l.slice(); for (let i = w; i < w * NY - w; i++) { if (((i / w) | 0) * STEP + LOW < from) continue; const v = (was[i - w] + was[i] + was[i + w]) / 3; l[i] = mix(was[i], least ? Math.max(v, skin[i] + mix(0.003, -0.004, smooth(to - 0.03, to - 0.07, ((i / w) | 0) * STEP + LOW))) : v, stiff); } } }
  const rim = Math.min(RIM, 0.4 * (to - from), 0.4 * (its.top - from)), grows = (to - rim - from) / (its.top - rim - from);
  return (x, y, z, wide, least = LEAST, stands = 0) => {
    const y1 = y <= from ? y : y >= its.top - rim ? y - its.top + to : from + (y - from) * grows, [ax, az] = middle(A, y), a = ((Math.atan2(x - ax, z - az) / TURN + 1) % 1) * NA, made = Math.hypot(x - ax, z - az) - farAt(A, y, a),  off = close ? mix(made, Math.min(made, least + 0.002), smooth(0.52, 0.58, y1)) : made, [bx, bz] = middle(B, y1), r = farAt(B, y1, a) + Math.max(least, off) / wide + stands * smooth(to - 0.08, to - 0.005, y1), s = Math.sin((a / NA) * TURN), c = Math.cos((a / NA) * TURN);
    return { x: bx + s * r, y: y1, z: bz + c * r, bones: (add, share) => each(y1, a, (k, w) => { const p = B.at[k]; if (p !== null && w > 0) { of(p[2], share * w * (1 - p[4]), add); of(p[3], share * w * p[4], add); } }) };
  };
}


export function lacedUp(p, C, b, w, y0, gone, few = false) {
  let top = -9; for (let i = 1; i < p.length; i += 3) top = Math.max(top, p[i]); const y1 = top - 0.016; if (y1 - y0 < 0.06) return null;
  
  const F = [], NL = 33, lo = new Float32Array(NL).fill(9), hi = new Float32Array(NL).fill(-9), zf = new Float32Array(NL).fill(-9); for (let f = 0; f < C.length; f += 3) { const [i, j, k] = [C[f] * 3, C[f + 1] * 3, C[f + 2] * 3], a = Math.min(p[i + 1], p[j + 1], p[k + 1]), o = Math.max(p[i + 1], p[j + 1], p[k + 1]); if (o < y0 - 0.03 || a > top + 0.01) continue; F.push([i, j, k, a, o]); for (let l = 0; l < NL; l++) { const y = mix(y0 - 0.02, top, l / (NL - 1)); if (y < a || y > o) continue; for (const [e, g] of [[i, j], [j, k], [k, i]]) { const d = p[g + 1] - p[e + 1]; if (Math.abs(d) < 1e-7) continue; const t = (y - p[e + 1]) / d; if (t < 0 || t > 1) continue; const x = mix(p[e], p[g], t); lo[l] = Math.min(lo[l], x); hi[l] = Math.max(hi[l], x); zf[l] = Math.max(zf[l], mix(p[e + 2], p[g + 2], t)); } } }
  for (let l = 1; l < NL; l++) if (hi[l] < -8) { lo[l] = lo[l - 1]; hi[l] = hi[l - 1]; } const eased = (v) => { for (let it = 0; it < 6; it++) v = v.map((x, l) => (v[Math.max(0, l - 1)] + 2 * x + v[Math.min(NL - 1, l + 1)]) / 4); return v; }, cx = eased(Array.from(lo, (v, l) => (v + hi[l]) / 2)), half = eased(Array.from(lo, (v, l) => (hi[l] - v) / 2)), inL = (v, y) => { const q = clamp((y - y0 + 0.02) / (top - y0 + 0.02)) * (NL - 1.001), l = Math.floor(q); return mix(v[l], v[l + 1], q - l); };
  
  const wide = (y) => 0.3 * inL(half, y), at = (u, y, h) => { const x = inL(cx, y) + u * wide(y); let z = -9, on = null; for (const f of F) { if (y < f[3] || y > f[4]) continue; const [i, j, k] = f, ax = p[i] - p[k], ay = p[i + 1] - p[k + 1], bx = p[j] - p[k], by = p[j + 1] - p[k + 1], d = ax * by - bx * ay; if (Math.abs(d) < 1e-10) continue; const s = ((x - p[k]) * by - bx * (y - p[k + 1])) / d, t = (ax * (y - p[k + 1]) - (x - p[k]) * ay) / d; if (s < -1e-4 || t < -1e-4 || s + t > 1.0001) continue; const z1 = s * p[i + 2] + t * p[j + 2] + (1 - s - t) * p[k + 2]; if (z1 > z) { z = z1; on = [f, s, t]; } } if (!on) return null;
    const [[i, j, k], s, t] = on, a = [0, 1, 2].map((e) => p[j + e] - p[i + e]), c = [0, 1, 2].map((e) => p[k + e] - p[i + e]); let n = [a[1] * c[2] - a[2] * c[1], a[2] * c[0] - a[0] * c[2], a[0] * c[1] - a[1] * c[0]]; const l = (Math.hypot(...n) || 1) * (n[2] < 0 ? -1 : 1); n = n.map((v) => v / l); return { p: [x + n[0] * h, y + n[1] * h, z + n[2] * h], n, of: [[i / 3, s], [j / 3, t], [k / 3, 1 - s - t]] }; };
  const P = [], N = [], T = [], B = [], W = [], idx = [], add = (q, n, tone) => { const m = new Map(); for (const [i, s] of q.of) for (let e = 0; e < 4; e++) if (w[i * 4 + e] > 0) m.set(b[i * 4 + e], (m.get(b[i * 4 + e]) ?? 0) + s * w[i * 4 + e]); const l = [...m].sort((x, y) => y[1] - x[1]).slice(0, 4), all = l.reduce((x, y) => x + y[1], 0) || 1; for (let e = 0; e < 4; e++) { B.push(l[e]?.[0] ?? 0); W.push((l[e]?.[1] ?? 0) / all); } P.push(...q.p); N.push(...n); T.push(tone); return T.length - 1; }, quad = (a, c, d, e) => idx.push(a, c, d, a, d, e), hid = (q) => !q || q.of.every(([i]) => gone(i));
  const rows = Math.max(3, Math.round((y1 - y0) / 0.024)), Y = Array.from({ length: rows + 1 }, (_, j) => mix(y0, y1 - 0.01, j / rows)), tilt = (q, s) => { const n = [q.n[0] + s, q.n[1], q.n[2]], l = Math.hypot(...n); return n.map((v) => v / l); };
  
  const row = [[-1.75, -0.001, -0.7, 0], [-1.66, 0.0022, -0.2, 0], [-0.62, 0.0026, 0.2, 0], [-0.56, 0.0006, 0.9, 1], [0.56, 0.0006, -0.9, 1], [0.62, 0.0026, -0.2, 0], [1.66, 0.0022, 0.2, 0], [1.75, -0.001, 0.7, 0]]; let was = null; for (const y of [...Y, y1]) { const qs = row.map(([u, h]) => at(u, y, h)); if (qs.some(hid)) { was = null; continue; } const is = qs.map((q, e) => add(q, tilt(q, row[e][2]), row[e][3])); if (was) for (let e = 0; e + 1 < is.length; e++) quad(was[e], was[e + 1], is[e + 1], is[e]); was = is; }
  
  const cord = (l, r = 0.0021) => { const q = l.map(([u, y, h]) => at(u, y, h)); if (q.some(hid)) return; let last = null; q.forEach((c, k) => { const a = q[Math.max(0, k - 1)].p, o = q[Math.min(q.length - 1, k + 1)].p, d = [0, 1, 2].map((e) => o[e] - a[e]), n = c.n, x = [d[1] * n[2] - d[2] * n[1], d[2] * n[0] - d[0] * n[2], d[0] * n[1] - d[1] * n[0]], m = Math.hypot(...x) || 1, is = [[-1, -0.0012, -0.75], [0, r * 0.9, 0], [1, -0.0012, 0.75]].map(([s, h, t]) => { const g = [0, 1, 2].map((e) => n[e] + (t * x[e]) / m), z = Math.hypot(...g); return add({ ...c, p: [0, 1, 2].map((e) => c.p[e] + (s * r * x[e]) / m + h * n[e]) }, g.map((v) => v / z), 2); }); if (last) for (let e = 0; e < 2; e++) idx.push(last[e], is[e], is[e + 1], last[e], is[e + 1], last[e + 1]); last = is; }); };
  for (let j = 0; j < rows; j++) for (const s of [1, -1]) { const over = s > 0 ? 0.0022 : 0.0008; cord([[-s * 1.1, Y[j], 0.0034], [-s * 0.36, mix(Y[j], Y[j + 1], 1 / 3), 0.0036 + over], [s * 0.36, mix(Y[j], Y[j + 1], 2 / 3), 0.0036 + over], [s * 1.1, Y[j + 1], 0.0034]]); } cord([[-1.1, Y[0], 0.0034], [-0.4, Y[0] - 0.001, 0.0036], [0.4, Y[0] - 0.001, 0.0036], [1.1, Y[0], 0.0034]]);
  if (few) return { p: P, n: N, b: B, w: W, tone: T, idx };
  
  for (const y of Y) for (const s of [1, -1]) { const q = at(s * 1.12, y, 0.0028); if (hid(q)) continue; const n = q.n, x = [n[2], 0, -n[0]], m = Math.hypot(...x) || 1, u = [n[1] * x[2] - n[2] * x[1], n[2] * x[0] - n[0] * x[2], n[0] * x[1] - n[1] * x[0]], ring = Array.from({ length: 6 }, (_, e) => { const c = Math.cos(e * 1.0472), v = Math.sin(e * 1.0472), g = [0, 1, 2].map((k) => (c * x[k]) / m + (v * u[k]) / m); return add({ ...q, p: q.p.map((z, k) => z + 0.0038 * g[k] - 0.0008 * n[k]) }, n.map((z, k) => (z + 0.6 * g[k]) / 1.1662), 3); }), mid = add({ ...q, p: q.p.map((z, k) => z + 0.0012 * n[k]) }, n, 3); for (let e = 0; e < 6; e++) idx.push(ring[e], ring[(e + 1) % 6], mid); }
  const yb = Y[rows] - 0.004, k1 = 0.012 / wide(yb); for (const s of [1, -1]) { cord([[0, 0, 7], [0.9, 8, 9], [1.9, 9, 10], [2.5, 2, 9], [2.1, -7, 8], [1, -6, 7.5], [0, 0, 7]].map(([u, v, h]) => [s * u * k1, yb + v * 0.001, h * 0.001]), 0.0024); cord([[0, 0, 7], [0.6, -12, 8], [1.0, -26, 7], [0.9, -42, 6.5]].map(([u, v, h]) => [s * u * k1, yb + v * 0.001, h * 0.001]), 0.0022); } cord([[0, yb + 0.004, 0.0085], [0, yb, 0.0105], [0, yb - 0.004, 0.0085]], 0.0038);
  return { p: P, n: N, b: B, w: W, tone: T, idx };
}

export const goesDown = (its, y, z, more = 1) => { const waist = (its.thick[2] ?? 0) * (more < 1 ? smooth(0.012, 0.03, more) : 0) * smooth(0.07, -0.018, z); return y < its.thick[0] + its.thick[1] * smooth(0.14, 0.222, z) + waist ? more + clamp(y + 0.0052, 0, waist) : 0; };

export function offSkin(q, nq, std, sn, of) {
  const at = new Map(), F = [], add = (a, b, c) => { const f = F.length; F.push([a, b, c]); for (const i of [a, b, c]) { let l = at.get(i); if (!l) at.set(i, (l = [])); l.push(f); } }; for (let f = 0; f < nq * 4; f += 4) { const a = q[f], b = q[f + 1], c = q[f + 2], d = q[f + 3]; if (!(of(a) && of(b) && of(c) && of(d))) continue; if (a !== b && b !== c && c !== a) add(a, b, c); if (a !== c && c !== d && d !== a) add(a, c, d); }
  const A = [0, 0, 0], B = [0, 0, 0], C = [0, 0, 0], seen = new Int32Array(F.length).fill(-1); let turn = 0;
  return (x, y, z, j) => { turn++; let best = Infinity, off = 0; const way = [0, 1, 0], ask = (f) => { if (seen[f] === turn) return; seen[f] = turn; const [a, b, c] = F[f]; for (let e = 0; e < 3; e++) { const p = e ? (e > 1 ? z : y) : x; A[e] = p - std[a * 3 + e]; B[e] = std[b * 3 + e] - std[a * 3 + e]; C[e] = std[c * 3 + e] - std[a * 3 + e]; }
      
      const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2], bb = dot(B, B), bc = dot(B, C), cc = dot(C, C), ab = dot(A, B), ac = dot(A, C), k = bb * cc - bc * bc; let u = k > 1e-18 ? (cc * ab - bc * ac) / k : -1, v = k > 1e-18 ? (bb * ac - bc * ab) / k : -1; if (u < 0 || v < 0 || u + v > 1) { let least = Infinity; const side = (s, t) => { const d = (A[0] - B[0] * s - C[0] * t) ** 2 + (A[1] - B[1] * s - C[1] * t) ** 2 + (A[2] - B[2] * s - C[2] * t) ** 2; if (d < least) { least = d; u = s; v = t; } }, part = (n, d) => (d > 1e-18 ? Math.min(1, Math.max(0, n / d)) : 0); side(part(ab, bb), 0); side(0, part(ac, cc)); const t = part(bb - bc - ab + ac, bb - 2 * bc + cc); side(1 - t, t); }
      const dx = A[0] - B[0] * u - C[0] * v, dy = A[1] - B[1] * u - C[1] * v, dz = A[2] - B[2] * u - C[2] * v, d = dx * dx + dy * dy + dz * dz; if (d >= best) return; best = d; for (let e = 0; e < 3; e++) way[e] = sn[a * 3 + e] * (1 - u - v) + sn[b * 3 + e] * u + sn[c * 3 + e] * v; off = Math.sqrt(d) * (dx * way[0] + dy * way[1] + dz * way[2] < 0 ? -1 : 1); };
    for (const f of at.get(j) ?? []) { ask(f); for (const i of F[f]) for (const g of at.get(i)) ask(g); } const l = Math.hypot(...way) || 1; return best < Infinity ? [off, way[0] / l, way[1] / l, way[2] / l] : null; };
}



export function closeOn(its, F, much, reference, points, unit) {
  const heeled = (its.lift ?? 0) > 0.05, stout = its.thick[0] > 0.005, [high, long] = heeled ? [0.9, 0] : stout ? [0.68, -0.06] : [0.6, 0];
  let lo = Infinity, hi = 0;
  for (let i = 0; i < points.length; i += 3) {
    if (points[i + 1] * unit > LOW) continue;
    const x = Math.abs(points[i]) * unit;
    lo = Math.min(lo, x); hi = Math.max(hi, x);
  }
  const width = (hi - lo) * (F.w / reference.w), wide = (F.w + 2 * LEAST) / width, heel = (F.heel + 2 * LEAST) / width;
  return (p, down) => {
    const x = Math.abs(p[0]), y = p[1] + down, t = (p[2] - F.z) / F.l, low = smooth(its.shaft, LOW, y) * much, sole = its.thick[0] + its.thick[1] * smooth(0.14, 0.222, p[2]);
    p[0] = Math.sign(p[0]) * (F.x + (x - F.x) * mix(1, mix(heel, wide, smooth(-0.3, 0.12, t)), low)); if (y > sole) p[1] = sole + (y - sole) * mix(1, high, smooth(-0.08, 0.32, t) * smooth(0.17, 0.07, y) * much) - down; p[2] += long * F.l * smooth(0, 0.5, t) * much;
  };
}

;$run.rule=2;$module("avatar/shafts.js",$m,{});
