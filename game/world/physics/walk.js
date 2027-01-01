import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./walk.js";$run.rule=3;


export const RUN = 16;
import { local, COPY, compose, determinant, axis } from "../mesh/axes.js";


let KX = 1, KZ = 1;
export function sized(sx, sy, sz) { KX = sx > 0 ? sy / sx : 1; KZ = sz > 0 ? sy / sz : 1; }
export function root(m, model) {
  m.set(local);
  if (model) { m[0] = KX; m[8] = KZ; }
  return m;
}
export function child(m, s, i, parent) {
  compose(parent, s.copies, m, i);
  if (s.model) for (let j = 0; j < 9; j += 3) { m[j] *= KX; m[j + 2] *= KZ; }
  return m;
}


export function placed(P, o, v, i, m, size) {
  const x = v[i], y = v[i + 1], z = v[i + 2];
  for (let a = 0; a < 3; a++) {
    const q = axis(m, a, x, y, z);
    P[o + a] = size ? Math.fround(q) * size[a] : q;
  }
}

export const astray = (k, out, inn) => (k > 1 ? (k - 1) * out : (1 - k) * inn);



export const ids = (M) => M.B && (M.B.i ??= Uint32Array.from({ length: 3 * M.n }, (_, q) => q));
export const grown = (a, n) => { const b = new a.constructor(n); b.set(a); return b; };
const STILL = new Float64Array(11), SIZE = new Float64Array(3), QC = new Float64Array(3), QH = new Float64Array(3), QW = new Float64Array(3), P = new Float32Array(9);
const FR = [new Float64Array(30)];
let deep = 0, LINE = STILL, each = null, met = 0, most = 0;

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
  for (const [M, model] of p.roots) { root(FR[0], model); visits(M, base); base += M.all; }
  return met;
}



function framed(m) {
  const det = determinant(m);
  const x = QC[0] - m[9], y = QC[1] - m[10], z = QC[2] - m[11];
  for (let i = 0; i < 3; i++) {
    const j = i === 2 ? 0 : 3 * (i + 1), k = j === 6 ? 0 : j + 3;
    
    
    if (!det) {
      m[12 + i] = -Infinity; m[15 + i] = Infinity; m[18 + i] = 1;
      m[21 + i] = m[24 + i] = 0;
      continue;
    }
    const a = (m[j + 1] * m[k + 2] - m[j + 2] * m[k + 1]) / det;
    const b = (m[j + 2] * m[k] - m[j] * m[k + 2]) / det;
    const c = (m[j] * m[k + 1] - m[j + 1] * m[k]) / det;
    const p = a * x + b * y + c * z, h = Math.abs(a) * QH[0] + Math.abs(b) * QH[1] + Math.abs(c) * QH[2];
    m[12 + i] = p - h; m[15 + i] = p + h;
    m[18 + i] = 1 / ((a * QW[0] + b * QW[1] + c * QW[2]) || 1e-200);
    m[21 + i] = Math.abs(a); m[24 + i] = Math.abs(c);
  }
  m[27] = m[28] = m[29] = 0;
}
function visits(M, base) {
  const of = M.B.of, far = M.B.far, m = FR[deep];
  framed(m);
  down(of[0], of[0][1].length - 1, 0, M, null, base);
  base += M.n;
  for (let q = 0; q < M.subs.length; q++) {
    const s = M.subs[q], u = 5 * q;
    if (!deep) {
      m[27] = astray(KX, far[u], far[u + 2]); m[29] = astray(KZ, far[u + 1], far[u + 3]);
    } else {
      
      
      const x = far[u], y = far[u + 4], z = far[u + 1];
      const dx = Math.abs(KX - 1) * (Math.abs(m[0]) * x + Math.abs(m[3]) * y + Math.abs(m[6]) * z);
      const dz = Math.abs(KZ - 1) * (Math.abs(m[2]) * x + Math.abs(m[5]) * y + Math.abs(m[8]) * z);
      for (let a = 0; a < 3; a++) m[27 + a] = m[21 + a] * dx + m[24 + a] * dz;
    }
    down(of[1 + q], of[1 + q][1].length - 1, 0, M, s, base); base += (s.copies.length / COPY) * s.node.all;
  }
}

function meets(L, o, m) {
  const x0 = L[o] - m[27] - m[15], x1 = L[o + 3] + m[27] - m[12], x = m[18];
  const y0 = L[o + 1] - m[28] - m[16], y1 = L[o + 4] + m[28] - m[13], y = m[19];
  const z0 = L[o + 2] - m[29] - m[17], z1 = L[o + 5] + m[29] - m[14], z = m[20];
  return Math.max(0, Math.min(x0 * x, x1 * x), Math.min(y0 * y, y1 * y), Math.min(z0 * z, z1 * z)) <= Math.min(LINE[10], Math.max(x0 * x, x1 * x), Math.max(y0 * y, y1 * y), Math.max(z0 * z, z1 * z));
}

function down(is, l, i, M, s, base) {
  const T = is[1], L = T[l], to = l === T.length - 1 ? L.length : Math.min(L.length, 6 * RUN * (i + 1)), f = FR[deep];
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
  const m = FR[deep];
  deep++;
  child(FR[deep] ??= new Float64Array(30), s, COPY * k, m);
  visits(s.node, base + k * s.node.all);
  deep--;
}

function lies(M, order, r, base) {
  const v = M.v, I = ids(M), m = FR[deep];
  for (const to = Math.min(M.n, r + RUN); r < to; r++) {
    const t = order[r];
    for (let k = 0; k < 3; k++) placed(P, 3 * k, v, 3 * I[3 * t + k], m, SIZE);
    each(P, base + t);
  }
}

;$run.rule=2;$module("physics/walk.js",$m,{});
