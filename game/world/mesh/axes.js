import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./axes.js";$run.rule=3;

export const local = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0];
export function angles(x, y, z, m = new Array(9)) {
  const a = x === 0 ? 1 : Math.cos(x), b = x === 0 ? 0 : Math.sin(x), c = Math.cos(y), d = Math.sin(y), e = z === 0 ? 1 : Math.cos(z), f = z === 0 ? 0 : Math.sin(z);
  m[0] = c * e + d * f * b; m[1] = a * f; m[2] = c * f * b - d * e;
  m[3] = d * e * b - c * f; m[4] = a * e; m[5] = d * f + c * e * b;
  m[6] = a * d; m[7] = -b; m[8] = a * c;
  return m;
}
export function multiply(out, a, b, base = 0) {
  for (let k = 0; k < 9; k += 3) for (let i = 0; i < 3; i++) out[k + i] = a[i] * b[base + k] + a[3 + i] * b[base + k + 1] + a[6 + i] * b[base + k + 2];
}
export function determinant(m) {
  return m[0] * (m[4] * m[8] - m[5] * m[7]) - m[3] * (m[1] * m[8] - m[2] * m[7]) + m[6] * (m[1] * m[5] - m[2] * m[4]);
}



export function stretch([a, b, c, d, e, f, g, h, i]) {
  const u = a * a + b * b + c * c, v = d * d + e * e + f * f, w = g * g + h * h + i * i;
  const r = a * d + b * e + c * f, s = a * g + b * h + c * i, t = d * g + e * h + f * i;
  const off = r * r + s * s + t * t;
  if (off === 0) return Math.sqrt(Math.max(u, v, w));
  const mid = (u + v + w) / 3, x = u - mid, y = v - mid, z = w - mid;
  const scale = Math.sqrt((x * x + y * y + z * z + 2 * off) / 6);
  const det = x * y * z + 2 * r * s * t - x * t * t - y * s * s - z * r * r;
  const angle = Math.acos(Math.max(-1, Math.min(1, det / (2 * scale ** 3)))) / 3;
  return Math.sqrt(mid + 2 * scale * Math.cos(angle));
}

export function invertible(m) {
  const [a, b, c, d, e, f, g, h, i] = m, det = determinant(m);
  const span = Math.abs(a * e * i) + Math.abs(a * f * h) + Math.abs(d * b * i) +
    Math.abs(d * c * h) + Math.abs(g * b * f) + Math.abs(g * c * e);
  return Number.isFinite(det) && Math.abs(det) > span * 2 ** -21;
}
export function cofactors(m, out = new Array(9)) {
  for (let k = 0; k < 9; k += 3) {
    const a = (k+3)%9, b = (k+6)%9;
    out[k] = m[a+1]*m[b+2] - m[a+2]*m[b+1];
    out[k+1] = m[a+2]*m[b] - m[a]*m[b+2];
    out[k+2] = m[a]*m[b+1] - m[a+1]*m[b];
  }
  return out;
}
export function frame(x, y, z, turn, sx, sy, sz, m = new Array(12)) {
  if (typeof turn === "number") angles(0, turn, 0, m);
  else angles(turn[0], turn[1], turn[2], m);
  for (let i = 0; i < 3; i++) { m[i] *= sx; m[i + 3] *= sy; m[i + 6] *= sz; }
  m[9] = x; m[10] = y; m[11] = z;
  return m;
}


export const COPY = 12;
export function axis(m, i, x, y, z) {
  return m[9 + i] + m[i] * x + m[3 + i] * y + m[6 + i] * z;
}
export function point(m, x, y, z, put) {
  return put(axis(m, 0, x, y, z), axis(m, 1, x, y, z), axis(m, 2, x, y, z));
}
export function compose(a, b, out = new Array(12), base = 0) {
  multiply(out, a, b, base);
  for (let i = 0; i < 3; i++) out[9 + i] = a[9 + i] + a[i] * b[base + 9] + a[3 + i] * b[base + 10] + a[6 + i] * b[base + 11];
  return out;
}



function countOf(T) {
  let n = T[0].length;
  for (let k = 1; k < T.length; k += 2) n += countOf(T[k]) * (T[k + 1].length / COPY);
  return n;
}
export function flatten(parts) {
  let n = 0;
  for (const [T] of parts) n += countOf(T);
  const out = new Float32Array(n), at = [];
  let p = 0;
  const put = (x, y, z) => { out[p++] = x; out[p++] = y; out[p++] = z; };
  function write(T, m, d) {
    const V = T[0];
    for (let i = 0; i < V.length; i += 3) point(m, V[i], V[i + 1], V[i + 2], put);
    for (let k = 1; k < T.length; k += 2) {
      const C = T[k + 1], child = at[d] ??= new Array(12);
      for (let c = 0; c < C.length; c += COPY) write(T[k], compose(m, C, child, c), d + 1);
    }
  }
  for (const [T, sx, sy, sz] of parts) write(T, frame(0, 0, 0, 0, sx, sy, sz), 0);
  return out;
}

;$run.rule=2;$module("mesh/axes.js",$m,{});
