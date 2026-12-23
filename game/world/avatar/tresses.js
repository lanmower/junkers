import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./tresses.js";$run.rule=3;





import { clamp, mix, smooth } from "./person.js";
import { PLAITED } from "./plait.js";
export const KIND = { leaf: 0, rope: 1, braid: 2 }, TRES = 0x54524553;

export const MID = [0, 1.6, 0.001];
export const FRAME = [[1518, 1398, 1287, 1161, 1044, 959, 903, 865, 873, 894, 898, 901, 897], [1373, 1286, 1218, 1084, 944, 870, 877, 829, 822, 845, 856, 858, 856], [1330, 1214, 1108, 994, 891, 824, 831, 807, 803, 825, 838, 837, 831], [1287, 927, 863, 974, 851, 775, 786, 773, 784, 809, 818, 817, 815], [1088, 941, 938, 915, 821, 747, 756, 751, 772, 789, 798, 802, 803], [1094, 988, 942, 905, 802, 739, 738, 751, 766, 783, 797, 807, 810], [1092, 1060, 972, 902, 796, 748, 750, 764, 772, 791, 810, 821, 825], [1119, 1083, 1014, 914, 814, 774, 776, 784, 787, 805, 826, 837, 842], [1118, 1098, 1041, 940, 854, 816, 806, 804, 805, 823, 845, 853, 852], [1110, 1094, 1044, 965, 893, 843, 820, 820, 829, 846, 862, 870, 866], [1085, 1072, 1037, 982, 923, 873, 845, 843, 857, 873, 883, 886, 880], [1044, 1038, 1017, 982, 940, 903, 879, 876, 882, 891, 896, 900, 896], [1011, 1007, 993, 973, 944, 919, 907, 902, 901, 904, 907, 904, 907], [987, 983, 973, 959, 943, 930, 923, 919, 917, 916, 915, 914, 916], [960, 958, 954, 948, 943, 937, 933, 931, 929, 928, 927, 927, 928], [945, 945, 945, 945, 945, 945, 945, 945, 945, 945, 945, 945, 945]].flat().map((v) => v / 10000);
const COLS = 13, ROWS = 16, AT = [0, 0, 0, 0, 0, 0];

function spot(x, y, z, r) { const a = clamp(Math.atan2(Math.abs(x), z) * (12 / Math.PI), 0, 11.9999), e = clamp((Math.asin(clamp(y / r, -1, 1)) + Math.PI / 4) * (20 / Math.PI), 0, 14.9999); AT[0] = a | 0; AT[1] = e | 0; AT[2] = a - AT[0]; AT[3] = e - AT[1]; }
const read = (G) => { const o = AT[1] * COLS + AT[0], a = AT[2], e = AT[3]; return (G[o] * (1 - a) + G[o + 1] * a) * (1 - e) + (G[o + COLS] * (1 - a) + G[o + COLS + 1] * a) * e; };
export function frameAt(x, y, z) { spot(x, y, z, Math.hypot(x, y, z) || 1e-6); return read(FRAME); }

export function fitOf(p, pair) {
  const D = new Float32Array(COLS * ROWS), W = new Float32Array(COLS * ROWS);
  for (let o = 0; o < p.length; o += 3) {
    const x = p[o], y = p[o + 1] - 0.015, z = p[o + 2] + 0.005, r = Math.hypot(x, y, z); if (y < -0.72 * r) continue; const ax = Math.abs(x); if (ax > 0.0735 && z < 0.53 * ax && z > -0.78 * ax && y < 0.25 * r) continue;
    spot(x, y, z, r); const d = r - read(FRAME), q = AT[1] * COLS + AT[0]; for (let k = 0; k < 4; k++) { const w = (k & 1 ? AT[2] : 1 - AT[2]) * (k & 2 ? AT[3] : 1 - AT[3]), i = q + (k & 1) + (k & 2 ? COLS : 0); D[i] += d * w; W[i] += w; }
  }
  for (let i = 0; i < D.length; i++) if (W[i] > 0.3) D[i] = clamp(D[i] / W[i], -0.02, 0.02); else D[i] = NaN;
  for (let it = 0; it < 10; it++) { const was = D.slice(); let holes = false, s, n; const add = (q) => { const v = was[q]; if (v === v) { s += v; n++; } }; for (let e = 0; e < ROWS; e++) for (let a = 0; a < COLS; a++) { const i = e * COLS + a; s = n = 0; if (a) add(i - 1); if (a + 1 < COLS) add(i + 1); if (e) add(i - COLS); if (e + 1 < ROWS) add(i + COLS); if (was[i] !== was[i]) { if (n) D[i] = s / n; else holes = true; } else if (it === 0 && n) D[i] = 0.5 * was[i] + (0.5 * s) / n; } if (!holes && it) break; }
  
  if (pair) D.pair = { at: pair.at + 0.007, y: pair.y + MID[1] - 0.015, tall: pair.tall + 0.003, wide: pair.wide };
  return D;
}
const BEHIND = 0.035, AHEAD = 0.044;

function before({ at, y, tall, wide }, to) {
  const t = to[2] - at + BEHIND; if (!(t > 0 && t < AHEAD)) return to; const on = smooth(wide + 0.002, wide - 0.012, Math.abs(to[0])) * smooth(tall + 0.02, tall, Math.abs(to[1] - y)); to[2] += on * BEHIND * smooth(0, 0.012, t) * (1 - t / AHEAD); return to;
}

export function fitted(fit, x, y, z, to) {
  const a = x - MID[0], b = y - MID[1], c = z - MID[2], r = Math.hypot(a, b, c) || 1e-6; if (y <= 1.46 || r >= 0.242) { to[0] = MID[0] + a; to[1] = MID[1] + b; to[2] = MID[2] + c; return to; } spot(a, b, c, r); const k = read(fit) * smooth(0.09, 0.02, r - read(FRAME)) * smooth(1.46, 1.53, y), g = 1 + k / r; to[0] = MID[0] + a * g; to[1] = MID[1] + b * g; to[2] = MID[2] + c * g; return fit.pair ? before(fit.pair, to) : to;
}
export function tressTable(buf) {
  const h = new Uint32Array(buf, 0, 5); if (h[0] !== TRES) throw new Error("lib/avatar: no table of locks"); let at = 20; const part = (Kind, n) => { const a = new Kind(buf, at, n); at += (n * Kind.BYTES_PER_ELEMENT + 3) & ~3; return a; };
  const list = (n, np) => { const g = { n, np, count: part(Uint8Array, n), kind: part(Uint8Array, n), across: part(Uint8Array, n), tone: part(Uint8Array, n), P: part(Int16Array, np * 3), W: part(Uint8Array, np), H: part(Uint8Array, np), A: part(Uint8Array, np), O: part(Uint8Array, np * 2), from: new Uint16Array(n + 1) }; for (let i = 0; i < n; i++) g.from[i + 1] = g.from[i] + g.count[i]; return g; };
  const near = list(h[1], h[2]), far = h[3] ? list(h[3], h[4]) : near; return { tress: true, near, far };
}

export const tintOf = (h) => (h.other || h.front ? (x, z) => (h.front && z - MID[2] > 1.3 * Math.abs(x) ? h.front : h.other && x < 0 ? h.other : null) : null);


const FRINGE = [[-22, 11, 14, 6, 10, 4, 250], [2, -5, 19, 7.5, 17, 6, 255], [-50, 1, 21, 7, 11, 4.5, 250], [40, 9, 17, 6.5, 13, 4, 250], [66, -9, 17, 6, 10, 3, 245], [-80, -30, 15, 5, -2, 0.5, 235], [87, -34, 14, 4.5, 2, 0, 235], [-35, 16, 14, 5, 7, 1.5, 190], [22, 15, 14, 5, 10, 1.5, 190], [-4, 20, 18, 4, 4, 0.5, 170]];
const oct = (x, y, z) => { const s = Math.abs(x) + Math.abs(y) + Math.abs(z), u = x / s, v = y / s; return (z >= 0 ? [u, v] : [(1 - Math.abs(v)) * (u < 0 ? -1 : 1), (1 - Math.abs(u)) * (v < 0 ? -1 : 1)]).map((k) => Math.round((k + 1) * 127.5)); };
export function bangsOf(hair) {
  
  const D = new Float32Array(COLS * ROWS), RAD = Math.PI / 180;
  if (hair) for (let o = 0; o < hair.length; o += 3) { const x = hair[o] - MID[0], y = hair[o + 1] - MID[1], z = hair[o + 2] - MID[2], r = Math.hypot(x, y, z) || 1e-6; spot(x, y, z, r); const i = Math.round(AT[1] + AT[3]) * COLS + Math.round(AT[0] + AT[2]); D[i] = Math.max(D[i], Math.min(0.045, r - read(FRAME))); }
  const list = (L, T, across) => {
    const K = T.length, np = L.length * K, g = { n: L.length, np, count: new Uint8Array(L.length).fill(K), kind: new Uint8Array(L.length), across: new Uint8Array(L.length), tone: new Uint8Array(L.length), P: new Int16Array(np * 3), W: new Uint8Array(np), H: new Uint8Array(np), A: new Uint8Array(np), O: new Uint8Array(np * 2), from: Uint16Array.from({ length: L.length + 1 }, (_, i) => i * K) };
    L.forEach(([aside, foot, half, thick, lean, out, open], i) => {
      g.across[i] = Math.max(3, Math.round(half / across));
      T.forEach((t, k) => {
        const x = (mix(0.35 * aside, aside, smooth(0, 0.7, t)) + lean * t * t * t) / 1000 / 0.107, c = Math.sqrt(1 - x * x), e = mix(74, foot, t) * RAD, d = [x, c * Math.sin(e), c * Math.cos(e)], o = i * K + k,  wide = half * smooth(-0.35, 0.4, t) * (1 - smooth(0.5, 1.02, t) ** 1.3), tall = thick * (0.2 + 0.8 * Math.sin(Math.PI * Math.min(1, 0.1 + t))) * (1 - 0.75 * smooth(0.7, 1, t)); spot(...d, 1);
        const r = read(FRAME) + Math.max(0.004 + out / 1000, smooth(18, 46, Math.asin(d[1]) / RAD) * (read(D) + (k ? 0.001 + out / 1000 : -0.014)));
        for (let e9 = 0; e9 < 3; e9++) g.P[o * 3 + e9] = Math.round((MID[e9] + d[e9] * r) * 16000); g.O.set(oct(...d), o * 2); g.W[o] = k === K - 1 ? 0 : Math.round(wide * 4); g.H[o] = Math.round(tall * 10); g.A[o] = k === 0 ? 120 : Math.round(open * mix(0.8, 1, smooth(0.2, 0.7, t)));
      });
    });
    return g;
  };
  return { tress: true, near: list(FRINGE, [0, 0.16, 0.32, 0.48, 0.62, 0.75, 0.88, 1], 4), far: list(FRINGE.slice(0, 9), [0, 0.35, 0.65, 0.85, 1], 6) };
}

export function plaited(T) {
  const LINE = PLAITED, at = (t) => { const u = clamp(t) * (LINE.length - 1), k = Math.min(LINE.length - 2, Math.floor(u)), f = u - k, P = (i) => LINE[clamp(i, 0, LINE.length - 1)]; return [0, 1, 2].map((e) => { const a = P(k - 1)[e], b = P(k)[e], c = P(k + 1)[e], d = P(k + 2)[e]; return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a))); }); };
  
  const lock = (n, kind, tone, across, t0, t1, off, wide, thick, open) => ({ kind, tone, across, rows: Array.from({ length: n }, (_, k) => { const t = mix(t0, t1, k / (n - 1)), q = at(t), a = at(Math.min(1, t + 0.01)), b = at(Math.max(0, t - 0.01)), unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((e) => e / l); }, down = unit(a.map((e, i) => e - b[i])),  o9 = unit([q[0], q[1] - Math.min(q[1], 1.6), q[2] + 0.03]), dot = o9.reduce((s, e, i) => s + e * down[i], 0), out = unit(o9.map((e, i) => e - dot * down[i])), side = [1, 2, 0].map((i, e) => down[i] * out[[2, 0, 1][e]] - down[[2, 0, 1][e]] * out[i]), [x, h] = off(t), w = wide(t); return { p: q.map((e, i) => e + side[i] * x + out[i] * h), o: oct(...out), w: Math.round(w * 4000), h: Math.round(clamp(w * thick * 10000, 0, 255)), a: open(t) }; }) });
  const size = (t) => mix(0.0145, 0.0105, t) * smooth(-0.02, 0.1, t), turns = 7.5, end = 0.9;
  const tie = lock(4, KIND.rope, 2, 4, end - 0.015, end + 0.015, () => [0, 0], () => 0.0155, 1, () => 220), tuft = [-1, 1].map((s) => lock(5, KIND.leaf, 3, 5, end, 1, (t) => [s * 0.005, s * 0.004], (t) => (t > 0.995 ? 0 : 0.016 * (1 - 0.4 * smooth(0.9, 1, t))), 0.7, () => 240));
  const join = (g, L) => {
    const keep = Array.from({ length: g.n }, (_, i) => i).filter((i) => { const z = (g.from[i + 1] - 1) * 3; return !(g.P[z + 1] < 1.45 * 16000 && g.P[z + 2] < -0.1 * 16000); }), n = keep.length + L.length, count = Uint8Array.from([...keep.map((i) => g.count[i]), ...L.map((l) => l.rows.length)]), from = new Uint16Array(n + 1); count.forEach((c, i) => { from[i + 1] = from[i] + c; }); const np = from[n], to = { n, np, count, from, P: new Int16Array(np * 3), O: new Uint8Array(np * 2) };
    for (const k of ["kind", "across", "tone"]) to[k] = Uint8Array.from([...keep.map((i) => g[k][i]), ...L.map((l) => l[k])]); for (const k of ["W", "H", "A"]) to[k] = new Uint8Array(np);
    keep.forEach((i, j) => { const a = g.from[i], z = g.from[i + 1], o = from[j]; to.P.set(g.P.subarray(a * 3, z * 3), o * 3); to.O.set(g.O.subarray(a * 2, z * 2), o * 2); for (const k of ["W", "H", "A"]) to[k].set(g[k].subarray(a, z), o); });
    L.forEach((l, j) => l.rows.forEach((r, k) => { const o = from[keep.length + j] + k; to.P.set(r.p.map((v) => Math.round(v * 16000)), o * 3); to.O.set(r.o, o * 2); to.W[o] = r.w; to.H[o] = r.h; to.A[o] = r.a; })); return to;
  };
  return { tress: true, near: join(T.near, [...[0, 1, 2].map((i) => lock(56, KIND.rope, 0, 6, 0.1, end, (t) => { const a = 6.28319 * (turns * t + i / 3); return [1.05 * size(t) * Math.sin(a), 0.55 * size(t) * Math.sin(2 * a)]; }, size, 1, (t) => Math.round(150 + 100 * Math.cos(2 * 6.28319 * (turns * t + i / 3))))), tie, ...tuft]), far: join(T.far, [lock(9, KIND.rope, 0, 12, 0.08, end, () => [0, 0], (t) => 1.7 * size(t), 0.75, () => 225), tuft[0]]) };
}

const flips = (V, every, to) => V.map((v, i) => (i % every ? v : to(v))), faces = (C, many = 1) => C.map((_, i) => { const c = Math.floor(i / many), k = c % 3; return C[(k ? c + 3 - 2 * k : c) * many + (i % many)]; }), net = (g) => g && { ...g, P: flips(g.P, 3, (v) => -v), ...(g.O && { O: flips(g.O, 2, (v) => 255 - v) }), ...(g.way && { way: flips(g.way, 2, (v) => 255 - v) }), ...(g.C && { C: faces(g.C), ...(g.CP ? { CP: faces(g.CP) } : g.uv && { uv: faces(g.uv, 2) }) }) };
export const otherWay = (g) => (g.tress ? { ...g, near: net(g.near), far: net(g.far) } : { ...net(g), lo: net(g.lo), old: net(g.old) });
export function wayAt(O, i, to, o) { let x = O[i * 2] / 127.5 - 1, y = O[i * 2 + 1] / 127.5 - 1; const z = 1 - Math.abs(x) - Math.abs(y), t = Math.max(-z, 0); x += x >= 0 ? -t : t; y += y >= 0 ? -t : t; const l = Math.hypot(x, y, z) || 1; to[o] = x / l; to[o + 1] = y / l; to[o + 2] = z / l; }

const LEAF = { 0: [-1, -0.6, 0, 0.6, 1], 1: [-1, -0.5, 0.5, 1], 2: [-1, 0, 1], 3: [-1, 0, 1], 4: [-1, 1] }, ROUND = { 2: 4, 3: 3, 4: 3 },  roundOf = (w, h, fine) => (fine > 1 ? ROUND[fine] : w <= 22 || h < 1.5 * w ? 4 : 6);

function rowsOf(q, a, n, fine) {
  const at = []; if (fine === 2 && n > 4) { for (let k = 0; k < n - 1; k += 2) at.push(k); at.push(n - 1); return at; }
  for (let k = 0; k < n; k++) { at.push(k); if (fine > 1 || k + 1 === n) continue; const i = (a + k) * 3, way = (u, v) => { const x = q[v] - q[u], y = q[v + 1] - q[u + 1], z = q[v + 2] - q[u + 2], l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; }, m = way(i, i + 3), turn = (b) => b[0] * m[0] + b[1] * m[1] + b[2] * m[2]; if ((k && turn(way(i - 3, i)) < 0.98) || (k + 2 < n && turn(way(i + 3, i + 6)) < 0.98)) at.push(k + 0.5); }
  return at;
}


let V = new Float64Array(9); 
export function swept(g, i, q, o, fine, put) {
  const a = g.from[i], n = g.count[i], flat = g.kind[i] === KIND.leaf, cols = flat ? LEAF[fine] : null, K = flat ? cols.length : roundOf(g.W[a + (n >> 1)], g.H[a + (n >> 1)], fine) + 1, rows = rowsOf(q, a, n, fine);
  let long = 0; for (let k = 1, b = a * 3; k < n; k++, b += 3) long += Math.hypot(q[b + 3] - q[b], q[b + 4] - q[b + 1], q[b + 5] - q[b + 2]);
  let along = 0, px = 0, py = 0, pz = 0;
  for (let r = 0; r < rows.length; r++) {
    const k = Math.min(n - 2, Math.floor(rows[r])), t = rows[r] - k, i1 = a + k, i2 = i1 + 1, i0 = k ? i1 - 1 : i1, i3 = k + 2 < n ? i2 + 1 : i2, t2 = t * t, t3 = t2 * t;
    for (let e = 0; e < 3; e++) { const A = q[i0 * 3 + e], B = q[i1 * 3 + e], C = q[i2 * 3 + e], D = q[i3 * 3 + e], m1 = i0 === i1 ? C - B : (C - A) / 2, m2 = i3 === i2 ? C - B : (D - B) / 2; V[e] = (2 * t3 - 3 * t2 + 1) * B + (t3 - 2 * t2 + t) * m1 + (3 * t2 - 2 * t3) * C + (t3 - t2) * m2; V[3 + e] = (6 * t2 - 6 * t) * (B - C) + (3 * t2 - 4 * t + 1) * m1 + (3 * t2 - 2 * t) * m2; V[6 + e] = mix(o[i1 * 3 + e], o[i2 * 3 + e], t); }
    const x = V[0], y = V[1], z = V[2]; if (r) along += Math.hypot(x - px, y - py, z - pz); px = x; py = y; pz = z;
    const tl = Math.hypot(V[3], V[4], V[5]) || 1e-6, tx = V[3] / tl, ty = V[4] / tl, tz = V[5] / tl, d = V[6] * tx + V[7] * ty + V[8] * tz; let nx = V[6] - d * tx, ny = V[7] - d * ty, nz = V[8] - d * tz; const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
    const sx = ty * nz - tz * ny, sy = tz * nx - tx * nz, sz = tx * ny - ty * nx, w = mix(g.W[i1], g.W[i2], t) * 0.00025, h = mix(g.H[i1], g.H[i2], t) * 0.0001, open = mix(g.A[i1], g.A[i2], t) / 255, v = long > 0 ? Math.min(1, along / long) : 0,  lean = clamp(((g.W[i1] - g.W[i2]) * 0.00025) / tl, -0.5, 0.7); put.row(i1, t);
    for (let c = 0; c < K; c++) {
      if (flat) { const s = cols[c], m = Math.abs(s), up = h * (1 - m * m), side = (clamp(w > 0 ? (2 * h * m) / w : 0, 0, 1.1) + 0.35 * m) * Math.sign(s), on = lean * m, l = Math.hypot(1, side, on); put.at(x + sx * w * s + nx * up, y + sy * w * s + ny * up, z + sz * w * s + nz * up, (nx + sx * side + tx * on) / l, (ny + sy * side + ty * on) / l, (nz + sz * side + tz * on) / l, open, (s + 1) / 2, v, along, tx, ty, tz); }
      else { const f = (c / (K - 1)) * 2 * Math.PI, u = Math.cos(f), b = Math.sin(f), l = Math.hypot(1, lean), ax = nx * u + sx * b, ay = ny * u + sy * b, az = nz * u + sz * b; put.at(x + nx * u * h + sx * b * w, y + ny * u * h + sy * b * w, z + nz * u * h + sz * b * w, (ax + tx * lean) / l, (ay + ty * lean) / l, (az + tz * lean) / l, open * (0.7 + 0.3 * u), c / (K - 1), v, along, tx, ty, tz); }
    }
  }
  put.faces(rows.length, K, g.W[a + n - 1] === 0);
}

;$run.rule=2;$module("avatar/tresses.js",$m,{});
