import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./relief.js";$run.rule=3;

import { BI } from "./person.js";
const EASE = 0.07, FINE = 4, SIDE = FINE + 1, EACH = SIDE * SIDE, STEP = 5e-5, U = 1 / 16000;

const OWN = new Set(["hips", "spine", "chest", "neck", "leftUpperArm", "leftLowerArm", "rightUpperArm", "rightLowerArm", "leftUpperLeg", "leftLowerLeg", "rightUpperLeg", "rightLowerLeg"].map((b) => BI[b]));



const INNER = FINE - 1;
function slots(n, edges, faces) {
  const first = new Int32Array(n), ids = new Int32Array(n + edges * (2 + INNER) + faces * (2 + INNER * INNER)).fill(-1);
  let end = n;
  function start(a, b) {
    for (let k = first[a]; k; k = ids[k]) if (ids[k + 1] === b) return k + 2;
    const k = end;
    ids[k] = first[a]; first[a] = k; ids[k + 1] = b;
    end += 2 + (b < 0 ? INNER * INNER : INNER);
    return k + 2;
  }
  const edge = (a, b, k) => a < b ? start(a, b) + k - 1 : start(b, a) + FINE - k - 1;
  return { start, edge, ids };
}
function inside(base, k, u, v, back) {
  for (let i = 0; i < k; i++) { const t = u; u = v; v = FINE - t; }
  return base + ((back ? v : u) - 1) * INNER + (back ? u : v) - 1;
}

const NETS = new WeakMap(); export function latticeOf(B) {
  const was = NETS.get(B.q); if (was) return was;
  const { n, nq, q, twin, bones, w } = B, own = new Uint8Array(n); for (let i = 0; i < n; i++) { let s = 0; for (let k = i * 4; k < i * 4 + 4; k++) if (OWN.has(bones[k])) s += w[k]; own[i] = +(s > 127); }
  const faces = []; for (let f = 0; f < nq; f++) if (own[q[f * 4]] && own[q[f * 4 + 1]] && own[q[f * 4 + 2]] && own[q[f * 4 + 3]]) faces.push(f);
  const at = new Int32Array(faces.length * EACH), of = new Map(), sent = new Int32Array(faces.length * (EACH - 4)), rim = new Uint8Array(n); let N = 0; for (let i = 0; i < n; i++) if (own[i]) rim[i] = 1;
  for (let f = 0; f < nq; f++) if (!(own[q[f * 4]] && own[q[f * 4 + 1]] && own[q[f * 4 + 2]] && own[q[f * 4 + 3]])) for (let k = 0; k < 4; k++) rim[q[f * 4 + k]] = 0;
  
  const { start, edge, ids } = slots(n, faces.length * 8, faces.length * 2);
  let count = 0;
  const put = (key, over, says) => {
    if (ids[key] >= 0) return ids[key];
    const id = ids[key] = N * 2;
    if (ids[over] < 0) ids[over] = id + 1;
    if (says) sent[count++] = N;
    N++; return id;
  };
  const c = new Uint16Array(4), m = new Uint16Array(4);
  for (let s = 0; s < faces.length; s++) {
    const f = faces[s], o = s * EACH;
    let low = 0, lowM = 0;
    for (let k = 0; k < 4; k++) {
      c[k] = q[f * 4 + k]; m[k] = twin[c[k]];
      if (c[k] < c[low]) low = k;
      if (m[k] < m[lowM]) lowM = k;
    }
    const mine = start(c[low], ~c[(low + 2) & 3]), its = start(m[lowM], ~m[(lowM + 2) & 3]);
    of.set((c[0] * n + c[1]) * n + c[2], o * 2); of.set((c[0] * n + c[2]) * n + c[3], o * 2 + 1);
    for (let v = 0; v < SIDE; v++) for (let u = 0; u < SIDE; u++) {
      const cu = u === 0 || u === FINE, cv = v === 0 || v === FINE; let key, over;
      if (cu && cv) { const k = v === 0 ? (u === 0 ? 0 : 1) : u === 0 ? 3 : 2; key = c[k]; over = m[k]; }
      else if (cv) { const x = v === 0 ? 0 : 3, y = v === 0 ? 1 : 2; key = edge(c[x], c[y], u); over = edge(m[x], m[y], u); }
      else if (cu) { const x = u === 0 ? 0 : 1, y = u === 0 ? 3 : 2; key = edge(c[x], c[y], v); over = edge(m[x], m[y], v); }
      else { key = inside(mine, low, u, v, false); over = inside(its, lowM, u, v, true); }
      at[o + v * SIDE + u] = put(key, over, !(cu && cv));
    }
  }
  const home = new Int32Array(N * 2).fill(-1); for (let j = at.length - 1; j >= 0; j--) home[at[j]] = j;
  const L = { at, home, of, n: N, sent: sent.slice(0, count), faces: Int32Array.from(faces), rim, own, point: ids.slice(0, n) }; NETS.set(B.q, L); return L;
}

const between = (T, q, o, u, v, out) => { const a = (1 - u) * (1 - v), b = u * (1 - v), c = u * v, d = (1 - u) * v; for (let e = 0; e < 3; e++) out[e] = a * T[q[o + 0] * 3 + e] + b * T[q[o + 1] * 3 + e] + c * T[q[o + 2] * 3 + e] + d * T[q[o + 3] * 3 + e]; return out; };


function lengthOf(x, y, z) {
  const m = Math.max(Math.abs(x), Math.abs(y), Math.abs(z));
  if (!m) return 1;
  const a = x / m, b = y / m, c = z / m, u = a * a, v = b * b, s = u + v;
  return m * Math.sqrt(s + (c * c - (s - u - v)));
}
function scaled(S) {
  const P = new Float32Array(S.length);
  for (let i = 0; i < P.length; i++) P[i] = S[i] * U;
  return P;
}
export function facesOf(P, B) {
  const N = new Float32Array(B.n * 3);
  for (let f = 0; f < B.nq * 4; f += 4) for (let k = 1; k < 3; k++) {
    const a = B.q[f] * 3, b = B.q[f + k] * 3, c = B.q[f + k + 1] * 3;
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    for (let j = 0; j < 3; j++) { const i = j === 0 ? a : j === 1 ? b : c; N[i] += nx; N[i + 1] += ny; N[i + 2] += nz; }
  }
  for (let i = 0; i < N.length; i += 3) {
    const l = lengthOf(N[i], N[i + 1], N[i + 2]);
    N[i] /= l; N[i + 1] /= l; N[i + 2] /= l;
  }
  return N;
}

const OPEN = new WeakMap(); function opened(sent, B, S) {
  const was = OPEN.get(sent); if (was) return was; const L = latticeOf(B), { at, n, faces } = L, b = new Int8Array(sent), out = new Float32Array(n), P = scaled(S), N = facesOf(P, B), n9 = new Float32Array(n * 3), big = new Float32Array(n * 3), deep = new Float32Array(n), X = new Float32Array(EACH * 3), p = new Float64Array(3), m = new Float64Array(3), stood = new Float32Array(n * 3);
  for (let k = 0; k < L.sent.length; k++) out[L.sent[k]] = b[k] * STEP;
  for (let s = 0; s < faces.length; s++) { const q = faces[s] * 4, o = s * EACH;
    for (let k = 0; k < EACH; k++) { const id = at[o + k], i = id >> 1, g = id & 1 ? -1 : 1, u = (k % SIDE) / FINE, v = ((k / SIDE) | 0) / FINE; between(P, B.q, q, u, v, p); between(N, B.q, q, u, v, m); const l = lengthOf(m[0], m[1], m[2]); for (let e = 0; e < 3; e++) { m[e] /= l; X[k * 3 + e] = p[e] + m[e] * out[i]; } const i3 = i * 3; big[i3] = g * m[0]; big[i3 + 1] = m[1]; big[i3 + 2] = m[2]; stood[i3] = g * X[k * 3]; stood[i3 + 1] = X[k * 3 + 1]; stood[i3 + 2] = X[k * 3 + 2]; }
    for (let v = 0; v < FINE; v++) for (let u = 0; u < FINE; u++) { const k = v * SIDE + u, a = k * 3, b9 = a + 3, c = a + SIDE * 3, d = c + 3, ux = X[d] - X[a], uy = X[d + 1] - X[a + 1], uz = X[d + 2] - X[a + 2], vx = X[c] - X[b9], vy = X[c + 1] - X[b9 + 1], vz = X[c + 2] - X[b9 + 2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; for (let t = 0; t < 4; t++) { const j = k + (t & 1) + (t >> 1) * SIDE, id = at[o + j], i = (id >> 1) * 3, g = id & 1 ? -1 : 1; n9[i] += g * nx; n9[i + 1] += ny; n9[i + 2] += nz; } }
  }
  const way = n9, rim = new Float32Array(n).fill(1), r = new Uint8Array(4); for (let s = 0; s < faces.length; s++) { const q = faces[s] * 4; for (let k = 0; k < 4; k++) r[k] = L.rim[B.q[q + k]]; if (r[0] + r[1] + r[2] + r[3] < 4) for (let k = 0; k < EACH; k++) { const u = (k % SIDE) / FINE, v = ((k / SIDE) | 0) / FINE, i = at[s * EACH + k] >> 1; rim[i] = Math.min(rim[i], (1 - u) * (1 - v) * r[0] + u * (1 - v) * r[1] + u * v * r[2] + (1 - u) * v * r[3]); } }
  for (let i = 0; i < n; i++) { const o = i * 3, l = lengthOf(n9[o], n9[o + 1], n9[o + 2]); for (let e = 0; e < 3; e++) way[o + e] = (n9[o + e] / l - big[o + e]) * rim[i]; deep[i] = (b[L.sent.length + i] / 127) * rim[i]; }
  
  
  for (let i = 0; i < n; i++) { const j = L.home[i * 2], q = faces[(j / EACH) | 0] * 4, k = j % EACH; between(P, B.q, q, (k % SIDE) / FINE, ((k / SIDE) | 0) / FINE, p); if (p[1] > 0.7) continue; const t = 0.515 - p[1], s9 = Math.max(0, Math.min(1, (0.07 - Math.abs(t)) / 0.052)), to = EASE * Math.max(-1, Math.min(1, t / 0.014)) + big[i * 3 + 1] + way[i * 3 + 1], w = s9 * s9 * (3 - 2 * s9) * Math.max(0, Math.min(1, 0.35 - big[i * 3 + 2])); if (w > 0) way[i * 3 + 1] -= w * to; }
   const rose = new Float32Array(n); for (let k = L.sent.length + n; k < b.length; k += 3) { const i = (b[k] & 255) + (b[k + 1] & 255) * 256; rose[i] = b[k + 2] / 127; }
  const R = { L, out, way, deep, rose, big, stood }; OPEN.set(sent, R); return R;
}

export const reliefOf = (sent, B, S, man) => { const R = opened(sent, B, S); return man ? R : (R.plain ??= { ...R, rose: new Float32Array(R.rose.length) }); };

export function blended(all) {
  if (all.length < 2) return all[0][0]; const R = { L: all[0][0].L }; for (const k of ["out", "way", "deep", "rose", "stood", "big"]) { const to = (R[k] = new Float32Array(all[0][0][k].length)); for (const [r, s] of all) { const from = r[k]; for (let i = 0; i < to.length; i++) to[i] += s * from[i]; } } return R;
}

const CELL = 0.02, cell = (v) => Math.floor(v / CELL) + 128;
export function farLattice(B, tri) {
  const L = latticeOf(B); if (L.coarse?.tri === tri.length) return L.coarse;
  const P = scaled(B.shape[1]), N = facesOf(P, B), S = new Float32Array(L.n * 6), M = new Float32Array(L.n * 6);
  const p = new Float64Array(3), m = new Float64Array(3), cells = new Int32Array(L.home.length).fill(-1), next = new Int32Array(L.home.length), codes = new Int32Array(L.home.length);
  const offsets = new Int32Array(9);
  
  for (let id = L.home.length - 1; id >= 0; id--) {
    const j = L.home[id]; if (j < 0) continue;
    const s = (j / EACH) | 0, k = j - s * EACH, q = L.faces[s] * 4, u = (k % SIDE) / FINE, v = ((k / SIDE) | 0) / FINE;
    between(P, B.q, q, u, v, p); between(N, B.q, q, u, v, m);
    const c = (cell(p[0]) * 256 + cell(p[1])) * 256 + cell(p[2]), h = (c >>> 0) % cells.length;
    for (let e = 0; e < 3; e++) { S[id * 3 + e] = p[e]; M[id * 3 + e] = m[e]; }
    codes[id] = c; next[id] = cells[h]; cells[h] = id;
  }
  const nearest = (a, b, c, u, v, w) => {
    for (let e = 0; e < 3; e++) {
      p[e] = u * S[a * 3 + e] + v * S[b * 3 + e] + w * S[c * 3 + e];
      m[e] = u * M[a * 3 + e] + v * M[b * 3 + e] + w * M[c * 3 + e];
    }
    for (let j = 0; j < 3; j++) {
      const d = (j - 1) * CELL;
      offsets[j] = cell(p[0] + d) * 65536; offsets[3 + j] = cell(p[1] + d) * 256; offsets[6 + j] = cell(p[2] + d);
    }
    const px = p[0], py = p[1], pz = p[2], mx = m[0], my = m[1], mz = m[2];
    let best = a, most = 9;
    for (let x = 0; x < 3; x++) for (let y = 3; y < 6; y++) for (let z = 6; z < 9; z++) {
      const h = offsets[x] + offsets[y] + offsets[z];
      for (let id = cells[(h >>> 0) % cells.length]; id >= 0; id = next[id]) {
        if (codes[id] !== h) continue;
        const o = id * 3, dx = S[o] - px, dy = S[o + 1] - py, dz = S[o + 2] - pz, d = dx * dx + dy * dy + dz * dz;
        if (d < most && M[o] * mx + M[o + 1] * my + M[o + 2] * mz > 0.3) { most = d; best = id; }
      }
    }
    return best;
  };
  const table = slots(L.home.length, tri.length, 0), edge = (a, b, k) => {
    if (a > b) return edge(b, a, FINE - k);
    if (k === 0) return a;
    if (k === FINE) return b;
    const i = table.edge(a, b, k);
    if (table.ids[i] < 0) table.ids[i] = nearest(a, b, a, 1 - k / FINE, k / FINE, 0);
    return table.ids[i];
  };
  const at = new Int32Array((tri.length / 3) * EACH).fill(-1); for (let f = 0; f < tri.length; f += 3) { const a = L.point[tri[f]], b = L.point[tri[f + 1]], c = L.point[tri[f + 2]]; if (a < 0 || b < 0 || c < 0) continue; for (let v = 0; v < SIDE; v++) for (let u = v; u < SIDE; u++) at[(f / 3) * EACH + v * SIDE + u] = v === 0 ? edge(a, b, u) : u === FINE ? edge(b, c, v) : u === v ? edge(a, c, v) : nearest(a, b, c, 1 - u / FINE, (u - v) / FINE, v / FINE); }
  return (L.coarse = { tri: tri.length, at });
}

const SOFT = 3, SOFTS = new WeakMap();
function soften(A, T, L, degree) {
  const { at, n } = L, x = A.way, y = T.way;
  const add = (p, q) => {
    const i = p >> 1, j = q >> 1, a = i * 3, b = j * 3, g = (p ^ q) & 1 ? -1 : 1;
    y[a] += g * x[b]; y[a + 1] += x[b + 1]; y[a + 2] += x[b + 2];
    T.deep[i] += A.deep[j]; T.rose[i] += A.rose[j];
    y[b] += g * x[a]; y[b + 1] += x[a + 1]; y[b + 2] += x[a + 2];
    T.deep[j] += A.deep[i]; T.rose[j] += A.rose[i];
  };
  for (let o = 0; o < at.length; o += EACH) for (let v = 0; v < SIDE; v++) for (let u = 0; u < SIDE; u++) {
    const k = o + v * SIDE + u;
    if (u < FINE) add(at[k], at[k + 1]);
    if (v < FINE) add(at[k], at[k + SIDE]);
  }
  for (let i = 0; i < n; i++) {
    const c = degree[i];
    for (let j = i * 3; j < i * 3 + 3; j++) y[j] = c ? (x[j] + y[j] / c) / 2 : x[j];
    T.deep[i] = c ? (A.deep[i] + T.deep[i] / c) / 2 : A.deep[i];
    T.rose[i] = c ? (A.rose[i] + T.rose[i] / c) / 2 : A.rose[i];
  }
}
function channels(L) {
  return { way: new Float32Array(L.n * 3), deep: new Float32Array(L.n), rose: new Float32Array(L.n) };
}
export function farForm(R) {
  const was = SOFTS.get(R); if (was) return was;
  const L = R.L, soft = { ...R, ...channels(L) };
  
  
  const work = channels(L), degree = new Uint32Array(L.n);
  for (let i = 0; i < L.at.length; i++) {
    const u = i % SIDE, v = (i % EACH / SIDE) | 0;
    degree[L.at[i] >> 1] += 2 + +(u > 0 && u < FINE) + +(v > 0 && v < FINE);
  }
  let A = R;
  for (let r = 0; r < SOFT; r++) {
    const T = (SOFT - r) & 1 ? soft : work;
    if (r > 1) { T.way.fill(0); T.deep.fill(0); T.rose.fill(0); }
    soften(A, T, L, degree); A = T;
  }
  SOFTS.set(R, soft); return soft;
}

export const HOW = [[0.006, 0.024, 8e-4, 0.06, 0.2], [0.012, 0.048, 1.6e-3, 0.28, 0.4], [0.012, 9, 6e-3, 0.08, 0.15]];
export function finely(R, at, o, long, [least, most, off, tone, turn], put) {
  const W = R.way, S = R.stood, N = R.big, base = o & ~1, f = base / 2, i = (u, v) => at[f + v * SIDE + u], near = (a, b) => { const u = (a[0] + b[0]) / 2, v = (a[1] + b[1]) / 2; if (u % 1 || v % 1) return null; const l = long(a, b); if (!(l > least)) return null; if (l > most) return [u, v];
    const p = i(a[0], a[1]), q = i(b[0], b[1]), m = i(u, v), x = (p >> 1) * 3, y = (q >> 1) * 3, z = (m >> 1) * 3, s = p & 1 ? -1 : 1, t = q & 1 ? -1 : 1, r = m & 1 ? -1 : 1; return Math.abs((S[z] - (r * (s * S[x] + t * S[y])) / 2) * N[z] + (S[z + 1] - (S[x + 1] + S[y + 1]) / 2) * N[z + 1] + (S[z + 2] - (S[x + 2] + S[y + 2]) / 2) * N[z + 2]) > off || Math.abs(R.deep[m >> 1] - (R.deep[p >> 1] + R.deep[q >> 1]) / 2) > tone || Math.abs(R.rose[m >> 1] - (R.rose[p >> 1] + R.rose[q >> 1]) / 2) > tone || Math.abs(r * W[z] - (s * W[x] + t * W[y]) / 2) + Math.abs(W[z + 1] - (W[x + 1] + W[y + 1]) / 2) + Math.abs(W[z + 2] - (W[x + 2] + W[y + 2]) / 2) > turn ? [u, v] : null; };
  
  const go = (a, b, c) => { const p = near(a, b), q = near(b, c), r = near(c, a), k = +!!p + !!q + !!r; if (k === 0) return put(a, b, c); if (k === 3) { go(a, p, r); go(p, b, q); go(r, q, c); go(p, q, r); } else if (k === 1) { if (p) { go(a, p, c); go(p, b, c); } else if (q) { go(a, b, q); go(a, q, c); } else { go(a, b, r); go(r, b, c); } } else if (!r) { go(p, b, q); go(a, p, q); go(a, q, c); } else if (!p) { go(r, q, c); go(a, b, q); go(a, q, r); } else { go(a, p, r); go(p, b, c); go(p, c, r); } };
  if (o & 1) go([0, 0], [FINE, FINE], [0, FINE]); else go([0, 0], [FINE, 0], [FINE, FINE]);
}
export const placeOf = (at, o, u, v) => at[(o >> 1) + v * SIDE + u], QUARTERS = FINE;

;$run.rule=2;$module("avatar/relief.js",$m,{});
