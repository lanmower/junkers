import{drop as $drop,module as $module}from"../../../spawn/core/world.mjs";import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./cubes.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};


import { astray, grown, ids, ROWS, rows, RUN, sized, within } from "./walk.js";
export { astray, ROWS, rows, RUN, sized };


const CA = new Float64Array(36), CB = new Float64Array(36);
export let CUT = CA;
export function clip(v, i, b) {
  let from = CA, to = CB, n = 3;
  for (let k = 0; k < 9; k++) from[k] = v[i + k];
  for (let f = 0; f < 6 && n >= 3; f++) {
    const a = f % 3, s = f < 3 ? -1 : 1, d = s * b[f];
    if (s * v[i + a] <= d && s * v[i + 3 + a] <= d && s * v[i + 6 + a] <= d) continue;
    let m = 0;
    for (let k = 0, j = n - 1, dj = s * from[j * 3 + a] - d; k < n; k++) {
      const dk = s * from[k * 3 + a] - d;
      if ((dk <= 0) !== (dj <= 0)) { const t = dj / (dj - dk), o = m * 3, x = j * 3, y = k * 3; to[o] = from[x] + (from[y] - from[x]) * t; to[o + 1] = from[x + 1] + (from[y + 1] - from[x + 1]) * t; to[o + 2] = from[x + 2] + (from[y + 2] - from[x + 2]) * t; to[o + a] = b[f]; m++; }
      if (dk <= 0) { const o = m * 3, y = k * 3; to[o] = from[y]; to[o + 1] = from[y + 1]; to[o + 2] = from[y + 2]; m++; }
      j = k; dj = dk;
    }
    const w = from; from = to; to = w; n = m;
  }
  CUT = from;
  return n < 3 ? 0 : n;
}


export function node(v, kids, models, B = null) {
  const M = { v, n: B ? B.of[0][0].length : (v.length / 9) | 0, subs: [], all: 0, B };
  M.all = M.n;
  for (let k = 0; k < kids.length; k += 2) { M.subs.push({ node: kids[k], copies: kids[k + 1], model: models?.[k >> 1] === true }); M.all += (kids[k + 1].length / 7) * kids[k].all; }
  return M;
}

export function nodes(roots) {
  const all = new Set(), puts = (M) => { if (all.has(M)) return; for (const s of M.subs) puts(s.node); all.add(M); };
  for (const [M] of roots) puts(M);
  return [...all];
}

export function lays(M, out, at, ox, oy, oz, a, b, c, d, e) {
  const v = M.v, I = ids(M);
  for (let q = 0; q < 3 * M.n; q++) { const i = 3 * (I ? I[q] : q); out[at++] = ox + a * v[i] + b * v[i + 2]; out[at++] = oy + e * v[i + 1]; out[at++] = oz + c * v[i] + d * v[i + 2]; }
  for (const s of M.subs) for (let C = s.copies, i = 0; i < C.length; i += 7) {
    const x = C[i], y = C[i + 1], z = C[i + 2];
    rows(s, i, a, b, c, d);
    at = lays(s.node, out, at, ox + a * x + b * z, oy + e * y, oz + c * x + d * z, ROWS[0], ROWS[1], ROWS[2], ROWS[3], e * C[i + 5]);
  }
  return at;
}

export function middle(M) {
  const v = M.v, I = ids(M);
  let x = 0, y = 0, z = 0, all = 3 * M.n;
  for (let q = 0; q < all; q++) { const i = 3 * (I ? I[q] : q); x += v[i]; y += v[i + 1]; z += v[i + 2]; }
  for (const s of M.subs) {
    const [px, py, pz, n] = middle(s.node);
    for (let C = s.copies, i = 0; i < C.length; i += 7) { rows(s, i, 1, 0, 0, 1); x += n * (C[i] + ROWS[0] * px + ROWS[1] * pz); y += n * (C[i + 1] + py * C[i + 5]); z += n * (C[i + 2] + ROWS[2] * px + ROWS[3] * pz); all += n; }
  }
  return all === 0 ? [0, 0, 0, 0] : [x / all, y / all, z / all, all];
}



const KEY = Uint32Array.from({ length: 1024 }, (_, x) => { let k = 0; for (let b = 0; b < 10; b++) k |= ((x >> b) & 1) << (3 * b); return k; });
function sorted(keys) {
  const n = keys.length, count = new Uint32Array(1024);
  let is = new Uint32Array(n), to = new Uint32Array(n);
  for (let i = 0; i < n; i++) is[i] = i;
  if (n <= RUN) return is;
  for (let s = 0; s < 30; s += 10) {
    count.fill(0);
    for (let i = 0; i < n; i++) count[(keys[i] >> s) & 1023]++;
    for (let c = 0, sum = 0; c < 1024; c++) { const k = count[c]; count[c] = sum; sum += k; }
    for (let i = 0; i < n; i++) { const k = is[i], c = (keys[k] >> s) & 1023; to[count[c]] = k; count[c]++; }
    const was = is; is = to; to = was;
  }
  return is;
}

function steps(box) { const wide = Math.max(box[3] - box[0], box[4] - box[1], box[5] - box[2]); return wide > 0 && wide < Infinity ? 1023 / wide : 0; }

export const VOID = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
export function about(L, o, v, k, w = k) { for (let a = 0; a < 3; a++) { const x = v[k + a], y = v[w + a]; if (x < L[o + a]) L[o + a] = x; if (y > L[o + 3 + a]) L[o + 3 + a] = y; } }

function runs(order, n, E) {
  const L = new Float32Array(6 * Math.ceil(n / RUN));
  for (let o = 0, i = 0; o < L.length; o += 6) {
    L.set(VOID, o);
    for (const e = Math.min(n, i + RUN); i < e; i++) { const k = 6 * (order === null ? i : order[i]); about(L, o, E, k, k + 3); }
  }
  return L;
}
function raised(order, L) {
  const tops = [L];
  while (L.length > 6 * RUN) tops.push((L = runs(null, (L.length / 6) | 0, L)));
  return [order, tops];
}

export function bare(v, n) {
  const box = VOID.slice();
  for (let k = 0; k < 9 * n; k += 3) about(box, 0, v, k);
  return box;
}


function stoodAs(s, B, box) {
  const C = s.copies, E = new Float32Array(((C.length / 7) | 0) * 6), px = (B[0] + B[3]) / 2, py = (B[1] + B[4]) / 2, pz = (B[2] + B[5]) / 2, wx = (B[3] - B[0]) / 2, wy = (B[4] - B[1]) / 2, wz = (B[5] - B[2]) / 2;
  
  if (!(wx >= 0)) return E.fill(NaN);
  for (let i = 0, o = 0; i < C.length; i += 7, o += 6) {
    const cos = Math.cos(C[i + 3]), sin = Math.sin(C[i + 3]), a = cos * C[i + 4], b = sin * C[i + 6], c = -sin * C[i + 4], d = cos * C[i + 6], e = C[i + 5];
    const x = C[i] + a * px + b * pz, y = C[i + 1] + e * py, z = C[i + 2] + c * px + d * pz, hx = Math.abs(a) * wx + Math.abs(b) * wz, hy = Math.abs(e) * wy, hz = Math.abs(c) * wx + Math.abs(d) * wz;
    const ex = hx + 1e-6 * (Math.abs(x) + hx), ey = hy + 1e-6 * (Math.abs(y) + hy), ez = hz + 1e-6 * (Math.abs(z) + hz);
    E[o] = x - ex; E[o + 1] = y - ey; E[o + 2] = z - ez; E[o + 3] = x + ex; E[o + 4] = y + ey; E[o + 5] = z + ez;
    about(box, 0, E, o, o + 3);
    const wide = Math.max(Math.abs(C[i + 4]), Math.abs(C[i + 6])), mx = Math.abs(x - C[i]), mz = Math.abs(z - C[i + 2]), out = wide * (B[6] + B[7]), inn = wide * (B[8] + B[9]);
    box[6] = Math.max(box[6], s.model ? mx + ex : out); box[7] = Math.max(box[7], s.model ? mz + ez : out); box[8] = Math.max(box[8], s.model ? Math.max(0, mx - hx) : inn); box[9] = Math.max(box[9], s.model ? Math.max(0, mz - hz) : inn);
  }
  return E;
}

export function bounds(M) {
  if (M.B !== null) return M.B.box;
  const box = bare(M.v, M.n);
  box.push(0, 0, 0, 0);
  for (const s of M.subs) stoodAs(s, bounds(s.node), box);
  return box;
}
export function boxes(M) {
  const v = M.v, n = M.n, box = bare(v, n), far = [], E = new Float32Array(6 * n);
  for (let k = 0; k < 9 * n; k += 3) { const o = 6 * ((k / 9) | 0); if (k % 9 === 0) E.set(VOID, o); about(E, o, v, k); }
  const of = [wound(E, box)];
  for (const s of M.subs) {
    const its = [...VOID, 0, 0, 0, 0];
    of.push(wound(stoodAs(s, s.node.B.box, its), its));
    about(box, 0, its, 0, 3);
    far.push(its[6], its[7], its[8], its[9]);
  }
  for (let a = 0; a < 4; a++) box.push(Math.max(0, ...far.filter((f, k) => k % 4 === a)));
  M.B = { box, of, far, i: welds(M) };
}

const short = (is, n) => (n > 65536 ? is : Uint16Array.from(is));
function welds(M) {
  const n = 3 * M.n, u = new Uint32Array(M.v.buffer, M.v.byteOffset, 3 * n), is = new Uint32Array(n), at = new Uint32Array(2 * n + 1);
  let m = 0;
  for (let c = 0; c < n; c++) {
    const x = u[3 * c], y = u[3 * c + 1], z = u[3 * c + 2];
    let h = (Math.imul(Math.imul(x, 0x9e3779b1) ^ y, 0x85ebca6b) ^ z ^ (x >>> 15)) >>> 0, k; h %= at.length;
    while ((k = 3 * at[h]) > 0 && (u[k - 3] !== x || u[k - 2] !== y || u[k - 1] !== z)) h = (h + 1) % at.length;
    if (k === 0) { u[3 * m] = x; u[3 * m + 1] = y; u[3 * m + 2] = z; at[h] = ++m; }
    is[c] = at[h] - 1;
  }
  M.v = M.v.slice(0, 3 * m);
  return short(is, m);
}

function wound(E, box) {
  const n = E.length / 6, keys = new Uint32Array(n), f = steps(box) / 2;
  for (let i = 0, o = 0; i < n; i++, o += 6) for (let a = 0; a < 3; a++) keys[i] |= KEY[((E[o + a] + E[o + 3 + a] - 2 * box[a]) * f) | 0] << a;
  const order = sorted(keys);
  return raised(short(order, n), runs(order, n, E));
}




const MOST = 4096, CUBE = new Float64Array(6);
let met = 0, list = new Uint32Array(256), K = null, CX = 0, CY = 0, CZ = 0, side = 1;
export const holds = () => ({ v: new Float32Array(144), n: 0, of: new Map(), stamps: new Uint32Array(16), at: null, names: null, by: null, free: null });
export function placing(roots, sx, sy, sz) {
  const size = [sx, sy, sz], box = VOID.slice();
  let far = 0, gx = 0, gz = 0;
  sized(sx, sy, sz);
  for (const [M, model] of roots) {
    const k = model ? [sy / sx, 1, sy / sz] : [1, 1, 1], B = M.B.box;
    
    about(box, 0, B.slice(0, 6).map((q, a) => Math.fround(Math.fround(k[a % 3] * q) * size[a % 3])), 0, 3);
    for (let a = 0; a < 3; a++) k[a] *= size[a];
    for (const [, tops] of M.B.of) far = reach(tops, tops.length - 1, 0, k, far);
    
    if (!model) { gx = Math.max(gx, astray(sx > 0 ? sy / sx : 1, B[6], B[8]) * sx); gz = Math.max(gz, astray(sz > 0 ? sy / sz : 1, B[7], B[9]) * sz); }
  }
  const lo = box.slice(0, 3), hi = box.slice(3);
  lo[0] -= gx; hi[0] += gx; lo[2] -= gz; hi[2] += gz; far = (Math.sqrt(far) + Math.hypot(gx, gz)) ** 2;
  if (!(lo[0] <= hi[0] && lo[1] <= hi[1] && lo[2] <= hi[2])) { lo.fill(0); hi.fill(0); }
  const long = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]), p = { roots, size, side: long > 4 ? 4 : long > 0 ? long : 1, grid: [0, 0, 0, 1, 1, 1], box: [...lo, ...hi], far: Math.sqrt(far), K: holds(), laid: undefined };
  while ((hi[0] - lo[0] + p.side) * (hi[1] - lo[1] + p.side) * (hi[2] - lo[2] + p.side) > 1048576 * p.side * p.side * p.side) p.side *= 2;
  for (const g = p.grid; long > 0; p.side /= 2) {
    for (let a = 0; a < 3; a++) { g[a] = Math.floor(lo[a] / p.side); g[3 + a] = Math.floor(hi[a] / p.side) - g[a] + 1; }
    if (g[3] * g[4] * g[5] >= 131072 || !crowded(p, g[0], g[1], g[2], g[3], g[4], g[5])) break;
  }
  return p;
}

function reach(T, l, i, k, far) {
  const L = T[l], to = l === T.length - 1 ? L.length : Math.min(L.length, 6 * RUN * (i + 1));
  for (let o = 6 * RUN * i; o < to; o += 6) {
    if (!(L[o] <= L[o + 3])) continue;
    const x = Math.max(-L[o], L[o + 3]) * k[0], y = Math.max(-L[o + 1], L[o + 4]) * k[1], z = Math.max(-L[o + 2], L[o + 5]) * k[2], d = x * x + y * y + z * z;
    if (d > far) far = l === 0 ? d : reach(T, l - 1, (o / 6) | 0, k, far);
  }
  return far;
}

function crowded(p, i, j, k, nx, ny, nz) {
  if (within(p, i, j, k, nx, ny, nz, null, MOST) <= MOST) return false;
  if (nx * ny * nz === 1) return true;
  const h = (n) => (n + 1) >> 1;
  if (nx >= ny && nx >= nz) return crowded(p, i, j, k, h(nx), ny, nz) || crowded(p, i + h(nx), j, k, nx - h(nx), ny, nz);
  if (ny >= nz) return crowded(p, i, j, k, nx, h(ny), nz) || crowded(p, i, j + h(ny), k, nx, ny - h(ny), nz);
  return crowded(p, i, j, k, nx, ny, h(nz)) || crowded(p, i, j, k + h(nz), nx, ny, nz - h(nz));
}


export const AHEAD = 2;
export const spent = { took: 0, ms: () => 0 };

export function held(p, ix, iy, iz, now, only = false) {
  const g = p.grid, at = ((iz - g[2]) * g[4] + iy - g[1]) * g[3] + ix - g[0], H = p.K;
  let e = H.at?.get(at);
  if (e === undefined) {
    if (only === true || only === 1 || (only === 2 && spent.took >= AHEAD)) return null;
    if (H.at === null) { H.at = new Map(); H.names = new Float64Array(H.stamps.length); H.by = new Uint32Array(H.stamps.length); H.free = []; }
    const c0 = spent.ms();
    K = H; CX = ix; CY = iy; CZ = iz; side = p.side; met = 0;
    for (let a = 0; a < 3; a++) CUBE[3 + a] = (CUBE[a] = (a === 0 ? ix : a === 1 ? iy : iz) * side) + side;
    within(p, ix, iy, iz, 1, 1, 1, takes);
    e = list.slice(0, met); e.lines = e.laid = null; H.at.set(at, e); remember(H.at, at, now | 0);
    spent.took += spent.ms() - c0;
  }
  e.used = now | 0;
  return e;
}

export const remember = (m, k, t) => ((m.due ??= Object.create(null))[t] ??= []).push(k);
export function lapses(cubes, rested, K = null) {
  const due = cubes.due, had = cubes.size;
  for (const t in due) if (t < rested) {
    for (const k of due[t]) {
      const e = cubes.get(k);
      if (e.used >= rested) { remember(cubes, k, e.used); continue; }
      cubes.delete(k);
      if (K !== null) for (const id of e) if (--K.by[id] === 0) { K.of.delete(K.names[id]); K.free.push(id); }
    }
    $drop(due, t);
  }
  return cubes.size < had;
}

export function rests(p, rested) { const K = p.K; if (K.at !== null && lapses(K.at, rested, K) && K.at.size === 0) p.K = holds(); return p.K.at === null; }


function takes(P, name) {
  const lo = (a) => Math.floor(Math.min(P[a], P[a + 3], P[a + 6]) / side), hi = (a) => Math.floor(Math.max(P[a], P[a + 3], P[a + 6]) / side), a0 = lo(0), a1 = hi(0), b0 = lo(1), b1 = hi(1), c0 = lo(2), c1 = hi(2);
  if (!(a0 <= CX && a1 >= CX && b0 <= CY && b1 >= CY && c0 <= CZ && c1 >= CZ)) return;
  const ux = P[3] - P[0], uy = P[4] - P[1], uz = P[5] - P[2], wx = P[6] - P[0], wy = P[7] - P[1], wz = P[8] - P[2], px = uy * wz - uz * wy, py = uz * wx - ux * wz, pz = ux * wy - uy * wx;
  
  if (!(px * px + py * py + pz * pz > 1e-18) || (!(a0 === a1 && b0 === b1 && c0 === c1) && clip(P, 0, CUBE) < 3)) return;
  let id = K.of.get(name);
  if (id === undefined) {
    K.of.set(name, (id = K.free.length > 0 ? K.free.pop() : ($z(K.n += $adds(1)) - 1)));
    if (9 * K.n > K.v.length) for (const a of ["v", "stamps", "names", "by"]) K[a] = grown(K[a], 2 * K[a].length);
    K.names[id] = name; K.v.set(P, 9 * id);
  }
  K.by[id]++;
  if (met === list.length) list = grown(list, 2 * met);
  list[met++] = id;
}

;$run.rule=2;$module("physics/cubes.js",$m,{});
