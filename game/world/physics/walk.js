import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./walk.js";$run.rule=3;


export const RUN = 16;



export const ROWS = new Float64Array(4);
let KX = 1, KZ = 1;
export function sized(sx, sy, sz) { KX = sx > 0 ? sy / sx : 1; KZ = sz > 0 ? sy / sz : 1; }
export function rows(s, i, a, b, c, d) {
  const C = s.copies, cos = Math.cos(C[i + 3]), sin = Math.sin(C[i + 3]), sx = C[i + 4], sz = C[i + 6], kx = s.model ? KX : 1, kz = s.model ? KZ : 1;
  ROWS[0] = kx * (a * cos - b * sin) * sx; ROWS[1] = kx * (a * sin + b * cos) * sz; ROWS[2] = kz * (c * cos - d * sin) * sx; ROWS[3] = kz * (c * sin + d * cos) * sz;
}

export const astray = (k, out, inn) => (k > 1 ? (k - 1) * out : (1 - k) * inn);




export const ids = (M) => M.B && (M.B.i ??= Uint32Array.from({ length: 3 * M.n }, (_, q) => q));
export const grown = (a, n) => { const b = new a.constructor(n); b.set(a); return b; };
const STILL = new Float64Array(11), WIDE = 17, SIZE = new Float64Array(3), QC = new Float64Array(3), QH = new Float64Array(3), QW = new Float64Array(3), OFF = new Float64Array(2), P = new Float32Array(9);
let FR = new Float64Array(8 * WIDE), deep = 0, LINE = STILL, each = null, met = 0, most = 0;

export function within(p, i, j, k, nx, ny, nz, does, to = 0) {
  for (let a = 0; a < 3; a++) {
    const w = p.side / 2, n = a === 0 ? nx : a === 1 ? ny : nz, at = a === 0 ? i : a === 1 ? j : k, s = p.size[a];
    
    QC[a] = s > 0 ? ((2 * at + n) * w) / s : 0; QH[a] = s > 0 ? (n * w) / s : 1e30; QH[a] += 1e-6 * (Math.abs(QC[a]) + QH[a]);
  }
  met = 0; most = to;
  return walks(p, does);
}

export function along(p, line, does) {
  LINE = line;
  for (let a = 0; a < 3; a++) { const s = p.size[a]; QC[a] = s > 0 ? line[a] / s : 0; QH[a] = s > 0 ? (2e-5 * p.far) / s : 1e30; QW[a] = s > 0 ? line[3 + a] / s : 0; }
  walks(p, does); LINE = STILL; QW.fill(0);
}
function walks(p, does) {
  let base = 0;
  each = does; deep = 0; SIZE.set(p.size);
  sized(p.size[0], p.size[1], p.size[2]);
  for (const [M, model] of p.roots) { framed(0, 0, 0, model ? p.size[1] / p.size[0] : 1, 0, 0, model ? p.size[1] / p.size[2] : 1, 1); visits(M, base); base += M.all; }
  return met;
}
function framed(ox, oy, oz, a, b, c, d, e) {
  const f = WIDE * deep;
  if (f + WIDE > FR.length) FR = grown(FR, 2 * FR.length);
  FR[f] = ox; FR[f + 1] = oy; FR[f + 2] = oz; FR[f + 3] = a; FR[f + 4] = b; FR[f + 5] = c; FR[f + 6] = d; FR[f + 7] = e;
  const det = a * d - b * c, x = QC[0] - ox, z = QC[2] - oz;
  
  let X = 0, Y = 0, Z = 0, hx = 1e30, hy = 1e30, hz = 1e30, wx = 0, wy = 0, wz = 0;
  if (det !== 0) { X = (d * x - b * z) / det; Z = (a * z - c * x) / det; hx = (Math.abs(d) * QH[0] + Math.abs(b) * QH[2]) / Math.abs(det); hz = (Math.abs(c) * QH[0] + Math.abs(a) * QH[2]) / Math.abs(det); wx = (d * QW[0] - b * QW[2]) / det; wz = (a * QW[2] - c * QW[0]) / det; }
  if (e !== 0) { Y = (QC[1] - oy) / e; hy = QH[1] / Math.abs(e); wy = QW[1] / e; }
  FR[f + 8] = X - hx; FR[f + 9] = Y - hy; FR[f + 10] = Z - hz; FR[f + 11] = X + hx; FR[f + 12] = Y + hy; FR[f + 13] = Z + hz;
  FR[f + 14] = 1 / (wx || 1e-200); FR[f + 15] = 1 / (wy || 1e-200); FR[f + 16] = 1 / (wz || 1e-200);
}
function visits(M, base) {
  const of = M.B.of, far = M.B.far, f = WIDE * deep, flat = FR[f + 4] === 0 && FR[f + 5] === 0;
  OFF.fill(0);
  down(of[0], of[0][1].length - 1, 0, M, null, base);
  base += M.n;
  for (let q = 0; q < M.subs.length; q++) {
    const s = M.subs[q], fx = astray(KX, far[4 * q], far[4 * q + 2]), fz = astray(KZ, far[4 * q + 1], far[4 * q + 3]);
    OFF[0] = fx === 0 || flat ? fx : 1e30; OFF[1] = fz === 0 || flat ? fz : 1e30;
    down(of[1 + q], of[1 + q][1].length - 1, 0, M, s, base); base += (s.copies.length / 7) * s.node.all;
  }
}

function meets(L, o, f) {
  const x0 = L[o] - OFF[0] - FR[f + 11], x1 = L[o + 3] + OFF[0] - FR[f + 8], y0 = L[o + 1] - FR[f + 12], y1 = L[o + 4] - FR[f + 9], z0 = L[o + 2] - OFF[1] - FR[f + 13], z1 = L[o + 5] + OFF[1] - FR[f + 10], x = FR[f + 14], y = FR[f + 15], z = FR[f + 16];
  return Math.max(0, Math.min(x0 * x, x1 * x), Math.min(y0 * y, y1 * y), Math.min(z0 * z, z1 * z)) <= Math.min(LINE[10], Math.max(x0 * x, x1 * x), Math.max(y0 * y, y1 * y), Math.max(z0 * z, z1 * z));
}

function down(is, l, i, M, s, base) {
  const T = is[1], L = T[l], to = l === T.length - 1 ? L.length : Math.min(L.length, 6 * RUN * (i + 1)), f = WIDE * deep;
  for (let o = 6 * RUN * i, k = RUN * i; o < to; o += 6, k++) {
    if (!meets(L, o, f)) continue;
    if (l > 0) down(is, l - 1, k, M, s, base);
    else if (s !== null) for (let c = RUN * k, e = Math.min(is[0].length, c + RUN); c < e; c++) copied(s, is[0][c], base);
    else if (each === null) met += Math.min(RUN, M.n - RUN * k);
    else lies(M, is[0], RUN * k, base);
    if (each === null && met > most) return;
  }
}
function copied(s, k, base) {
  const C = s.copies, i = 7 * k, f = WIDE * deep, ox = FR[f], oy = FR[f + 1], oz = FR[f + 2], a = FR[f + 3], b = FR[f + 4], c = FR[f + 5], d = FR[f + 6], e = FR[f + 7];
  const x = C[i], y = C[i + 1], z = C[i + 2], gx = OFF[0], gz = OFF[1];
  rows(s, i, a, b, c, d);
  deep++;
  framed(ox + a * x + b * z, oy + e * y, oz + c * x + d * z, ROWS[0], ROWS[1], ROWS[2], ROWS[3], e * C[i + 5]);
  visits(s.node, base + k * s.node.all);
  deep--; OFF[0] = gx; OFF[1] = gz;
}

function lies(M, order, r, base) {
  const v = M.v, I = ids(M), f = WIDE * deep, ox = FR[f], oy = FR[f + 1], oz = FR[f + 2], a = FR[f + 3], b = FR[f + 4], c = FR[f + 5], d = FR[f + 6], e = FR[f + 7], sx = SIZE[0], sy = SIZE[1], sz = SIZE[2];
  for (const to = Math.min(M.n, r + RUN); r < to; r++) {
    const t = order[r];
    for (let k = 0; k < 9; k += 3) { const q = 3 * I[3 * t + k / 3], x = v[q], z = v[q + 2]; P[k] = Math.fround(ox + a * x + b * z) * sx; P[k + 1] = Math.fround(oy + e * v[q + 1]) * sy; P[k + 2] = Math.fround(oz + c * x + d * z) * sz; }
    each(P, base + t);
  }
}

;$run.rule=2;$module("physics/walk.js",$m,{});
