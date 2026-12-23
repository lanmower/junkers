import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./hull.js";$run.rule=3;



import { S, NEAR, ARG, capsuleOn, cut, touch, DENSITY, layout, grow } from "./core.js";
import { VM, FM, EM, LM, fits, BOX_FACES, boxInto } from "./break.js";
import { ROUND } from "../ray/round.js";
import { RING, BROAD, ring } from "../ray/ring.js";






export const H = { laid: [VM, FM, EM, LM], cap: 0, top: 0, nv: null, nf: null, ne: null, v: null, p: null, fs: null, loop: null, e: null, wv: null, wp: null, at: null, of: null, next: null, c: null, r: null, wc: null, placed: null, skip: null, index: null, reach: null, g: null, free: [] };
const SOLID = layout(
  { c: 3, wc: 3, r: 1, reach: 1, g: 7, v: VM * 3, wv: VM * 3, p: FM * 4, wp: FM * 4 },
  { of: 1, next: 1, index: 1, skip: 1, at: 1, placed: 1 },
  { nv: 1, nf: 1, ne: 1, fs: FM * 2, loop: LM, e: EM * 4 }
);
function reserve(n) {
  if (n <= H.cap) return;
  let cap = H.cap || 16;
  while (cap < n) cap *= 2;
  grow(H, SOLID, cap); H.cap = cap;
}




function take(slot) { const h = H.free.length > 0 ? H.free.pop() : H.top++; reserve(H.top); H.of[h] = slot; H.next[h] = 0; return h; }

function lets(k) { while (k !== 0) { const g = k - 1; k = H.next[g]; H.of[g] = -1; H.next[g] = 0; H.free.push(g); } }
const EDGES = new Uint8Array(VM * VM);
export function lay(slot, verts, faces, last = -1) {
  const nv = (verts.length / 3) | 0;
  let nf = 0, nl = 0;
  for (let i = 0; i < faces.length; i += faces[i] + 1) { nf++; nl += faces[i]; }
  if (!fits(nv, nf, nl)) return -1;
  let h;
  if (last < 0) {
    h = S.hull[slot] - 1;
    if (h < 0 || H.of[h] !== slot) { h = take(slot); S.hull[slot] = h + 1; }
    lets(H.next[h]);
    H.next[h] = S.many[slot] = 0; H.g.fill(0, h * 7, h * 7 + 7);
  } else {
    h = take(slot); H.next[last] = h + 1; S.many[slot] = (S.many[slot] || 1) + 1;
  }
  const G = S.hull[slot] * 7 - 7, v = H.v, p = H.p, fs = H.fs, loop = H.loop, e = H.e, g = H.g, V = h * VM * 3, P = h * FM * 4, F = h * FM * 2, L = h * LM, E = h * EM * 4;
  let far = 0, mx = 0, my = 0, mz = 0;
  for (let i = 0; i < nv * 3; i += 3) { v[V + i] = verts[i]; v[V + i + 1] = verts[i + 1]; v[V + i + 2] = verts[i + 2]; mx += verts[i]; my += verts[i + 1]; mz += verts[i + 2]; const d = verts[i] * verts[i] + verts[i + 1] * verts[i + 1] + verts[i + 2] * verts[i + 2]; if (d > far) far = d; }
  mx /= nv; my /= nv; mz /= nv;
  let reach = 0;
  for (let i = 0; i < nv * 3; i += 3) { const d = (verts[i] - mx) * (verts[i] - mx) + (verts[i + 1] - my) * (verts[i + 1] - my) + (verts[i + 2] - mz) * (verts[i + 2] - mz); if (d > reach) reach = d; }
  H.c[h * 3] = mx; H.c[h * 3 + 1] = my; H.c[h * 3 + 2] = mz; H.r[h] = Math.sqrt(reach);
  EDGES.fill(0, 0, nv * VM);
  let ne = 0, at = 0, f = 0;
  for (let i = 0; i < faces.length; i += faces[i] + 1, f++) {
    const n = faces[i], o = faces[i + 1] * 3, ox = verts[o], oy = verts[o + 1], oz = verts[o + 2];
    fs[F + f * 2] = at; fs[F + f * 2 + 1] = n;
    
    let nx = 0, ny = 0, nz = 0, cx = 0, cy = 0, cz = 0;
    for (let k = 0; k < n; k++) {
      const a = faces[i + 1 + k], b = faces[i + 1 + (k + 1) % n], ax = verts[a * 3], ay = verts[a * 3 + 1], az = verts[a * 3 + 2], bx = verts[b * 3], by = verts[b * 3 + 1], bz = verts[b * 3 + 2];
      nx += (ay - by) * (az + bz); ny += (az - bz) * (ax + bx); nz += (ax - bx) * (ay + by); cx += ax; cy += ay; cz += az;
      loop[L + at + k] = a;
      
      if (k > 0 && k + 1 < n) {
        const det = ox * (ay * bz - az * by) + oy * (az * bx - ax * bz) + oz * (ax * by - ay * bx), sx = ox + ax + bx, sy = oy + ay + by, sz = oz + az + bz;
        g[G] += det;
        g[G + 1] += det * (ox * ox + ax * ax + bx * bx + sx * sx); g[G + 2] += det * (oy * oy + ay * ay + by * by + sy * sy); g[G + 3] += det * (oz * oz + az * az + bz * bz + sz * sz);
        g[G + 4] += det * (ox * oy + ax * ay + bx * by + sx * sy); g[G + 5] += det * (ox * oz + ax * az + bx * bz + sx * sz); g[G + 6] += det * (oy * oz + ay * az + by * bz + sy * sz);
      }
      
      const m = EDGES[b * VM + a];
      if (m) e[E + m * 4 - 1] = f; else if (ne < EM) { e[E + ne * 4] = a; e[E + ne * 4 + 1] = b; e[E + ne * 4 + 2] = f; e[E + ne * 4 + 3] = f; ne++; EDGES[a * VM + b] ||= ne; }
    }
    const l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    nx /= l; ny /= l; nz /= l;
    p[P + f * 4] = nx; p[P + f * 4 + 1] = ny; p[P + f * 4 + 2] = nz; p[P + f * 4 + 3] = (nx * cx + ny * cy + nz * cz) / n;
    at += n;
  }
  H.nv[h] = nv; H.nf[h] = nf; H.ne[h] = ne; H.at[h] = H.placed[S.hull[slot] - 1] = S.moved - 1;
  far = Math.sqrt(far);
  if (last < 0 || far > S.rad[slot]) S.rad[slot] = far;
  return h;
}

const BV = new Float64Array(24);
function boxed(slot) {
  const h = S.hull[slot] - 1, s3 = slot * 3;
  if (h >= 0 && H.of[h] === slot) return h;
  const rad = S.rad[slot], got = lay(slot, boxInto(BV, S.ext[s3], S.ext[s3 + 1], S.ext[s3 + 2]), BOX_FACES);
  S.rad[slot] = rad;
  return got;
}

export function free(slot) {
  const h = S.hull[slot] - 1;
  if (h >= 0 && H.of[h] === slot) lets(h + 1);
  S.hull[slot] = 0; S.many[slot] = 0;
}


function massOf(slot, mass) {
  const g = H.g, ii = S.ii, s6 = slot * 6, G = S.hull[slot] * 7 - 7, vol = G < 0 ? 0 : g[G] / 6;
  S.vol[slot] = vol;
  const m = mass > 0 ? mass : vol * (mass < 0 ? -mass : DENSITY);
  ii[s6 + 1] = ii[s6 + 2] = ii[s6 + 4] = 0;
  if (S.kind[slot] !== 3 || !(m > 0) || !(vol > 0)) { S.im[slot] = 0; ii[s6] = ii[s6 + 3] = ii[s6 + 5] = 0; return m; }
  
  const k = m / (vol * 120), xx = g[G + 1], yy = g[G + 2], zz = g[G + 3], a = k * (yy + zz), b = k * (xx + zz), c = k * (xx + yy), d = -k * g[G + 4], e = -k * g[G + 5], f = -k * g[G + 6];
  const c00 = b * c - f * f, c01 = e * f - d * c, c02 = d * f - e * b, det = a * c00 + d * c01 + e * c02;
  S.im[slot] = 1 / m;
  if (!(det > 0) || (S.lock[slot] & 2)) { ii[s6] = ii[s6 + 3] = ii[s6 + 5] = 0; return m; }
  
  if (S.lock[slot] & 1) { ii[s6] = ii[s6 + 3] = 0; ii[s6 + 5] = c > 0 ? 1 / c : 0; return m; }
  ii[s6] = c00 / det; ii[s6 + 1] = c01 / det; ii[s6 + 2] = c02 / det; ii[s6 + 3] = (a * c - e * e) / det; ii[s6 + 4] = (d * e - a * f) / det; ii[s6 + 5] = (a * b - d * d) / det;
  return m;
}


function place(slot, v, i, out) {
  const x = S.x, R = S.R, p = 3 * slot, q = 9 * slot, a = v[i], b = v[i + 1], c = v[i + 2];
  out[i] = x[p] + a * R[q] + b * R[q + 3] + c * R[q + 6];
  out[i + 1] = x[p + 1] + a * R[q + 1] + b * R[q + 4] + c * R[q + 7];
  out[i + 2] = x[p + 2] + a * R[q + 2] + b * R[q + 5] + c * R[q + 8];
}


function span(h, at, n) {
  let p = H.next[h] - 1, r = H.r[h]; const c = H.wc, i = 3 * h; H.index[h] = at;
  place(H.of[h], H.c, i, c);
  for (let w = 1; w < n; w *= 2) {
    const k = p, j = 3 * k; p = span(k, at + w, Math.min(w, n - w));
    const x = c[i] - c[j], y = c[i + 1] - c[j + 1], z = c[i + 2] - c[j + 2];
    r = Math.max(r, H.reach[k] + Math.sqrt(x * x + y * y + z * z));
  }
  H.reach[h] = r;
  H.skip[h] = p; return p;
}

function centers(slot) {
  const first = S.hull[slot] - 1;
  if (H.placed[first] === S.moved) return;
  H.placed[first] = S.moved;
  span(first, 0, S.many[slot]);
}
function world(h) {
  if (H.at[h] === S.moved) return;
  H.at[h] = S.moved;
  const slot = H.of[h], x = S.x, R = S.R, s3 = slot * 3, s9 = slot * 9, px = x[s3], py = x[s3 + 1], pz = x[s3 + 2];
  const v = H.v, wv = H.wv, p = H.p, wp = H.wp, V = h * VM * 3, P = h * FM * 4;
  centers(slot);
  for (let i = V, end = V + H.nv[h] * 3; i < end; i += 3) place(slot, v, i, wv);
  for (let i = 0, n = H.nf[h] * 4; i < n; i += 4) {
    const a = p[P + i], b = p[P + i + 1], c = p[P + i + 2], nx = a * R[s9] + b * R[s9 + 3] + c * R[s9 + 6], ny = a * R[s9 + 1] + b * R[s9 + 4] + c * R[s9 + 7], nz = a * R[s9 + 2] + b * R[s9 + 5] + c * R[s9 + 8];
    wp[P + i] = nx; wp[P + i + 1] = ny; wp[P + i + 2] = nz; wp[P + i + 3] = p[P + i + 3] + nx * px + ny * py + nz * pz;
  }
}



let NOW = -1;
function far(b) { farOf(); return SEP[1]; }
function farOf() {
  const px = ARG[1], py = ARG[2], pz = ARG[3], h = NOW;
  const wv = H.wv, wp = H.wp, V = h * VM * 3, P = h * FM * 4, near = NEAR;
  let best = -1e30, face = 0, outside = 0;
  for (let f = 0, n = H.nf[h]; f < n; f++) { const s = wp[P + f * 4] * px + wp[P + f * 4 + 1] * py + wp[P + f * 4 + 2] * pz - wp[P + f * 4 + 3]; if (s > best) { best = s; face = f; } if (s > 0) outside |= 1 << f; }
  const nx = wp[P + face * 4], ny = wp[P + face * 4 + 1], nz = wp[P + face * 4 + 2], qx = px - nx * best, qy = py - ny * best, qz = pz - nz * best;
  near[0] = qx; near[1] = qy; near[2] = qz; near[3] = nx; near[4] = ny; near[5] = nz; near[6] = SEP[1] = best;
  if (best <= 0) return;
  
  
  let f = 0;
  for (; f < H.nf[h]; f++) {
    const i = P + f * 4;
    if (f !== face && wp[i] * qx + wp[i + 1] * qy + wp[i + 2] * qz > wp[i + 3]) break;
  }
  if (f === H.nf[h]) return;
  const e = H.e;
  let min = Infinity;
  for (let i = h * EM * 4, end = i + H.ne[h] * 4; i < end; i += 4) {
    if (!(outside & ((1 << e[i + 2]) | (1 << e[i + 3])))) continue;
    const a = V + e[i] * 3, b = V + e[i + 1] * 3, ax = wv[a], ay = wv[a + 1], az = wv[a + 2], ex = wv[b] - ax, ey = wv[b + 1] - ay, ez = wv[b + 2] - az;
    const x = px - ax, y = py - ay, z = pz - az;
    const along = x * ex + y * ey + z * ez;
    const t = along <= 0 ? 0 : Math.min(1, along / (ex * ex + ey * ey + ez * ez));
    const dx = x - ex * t, dy = y - ey * t, dz = z - ez * t, d = dx * dx + dy * dy + dz * dz;
    if (d < min) { min = d; near[0] = ax + ex * t; near[1] = ay + ey * t; near[2] = az + ez * t; }
  }
  const d = near[6] = SEP[1] = Math.sqrt(min);
  if (d > 1e-9) { near[3] = (px - near[0]) / d; near[4] = (py - near[1]) / d; near[5] = (pz - near[2]) / d; }
}

const PA = new Float64Array(96), PB = new Float64Array(96), IA = new Int32Array(32), IB = new Int32Array(32), UNDER = new Uint8Array(VM), SEP = new Float64Array(6), LA = new Int32Array(EM), LB = new Int32Array(EM);





function faces(on, off) {
  const margin = ARG[0];
  const wp = H.wp, wv = H.wv, P = on * FM * 4, V = off * VM * 3, nv = H.nv[off] * 3;
  let best = -1e30, face = 0, corner = V;
  for (let f = 0, n = H.nf[on]; f < n; f++) {
    const nx = wp[P + f * 4], ny = wp[P + f * 4 + 1], nz = wp[P + f * 4 + 2], out = wp[P + f * 4 + 3];
    if (nx * wv[corner] + ny * wv[corner + 1] + nz * wv[corner + 2] - out <= best) continue;
    let low = 1e30, at = 0;
    for (let i = 0; i < nv; i += 3) { const s = nx * wv[V + i] + ny * wv[V + i + 1] + nz * wv[V + i + 2]; if (s < low) { low = s; at = i; } }
    low -= out;
    if (low > margin) return -1;
    if (low > best) { best = low; face = f; corner = V + at; }
  }
  ARG[1] = wv[corner]; ARG[2] = wv[corner + 1]; ARG[3] = wv[corner + 2]; NOW = on; farOf();
  SEP[0] = best;
  return face;
}






function lives(h, x, y, z, most, out) {
  const wp = H.wp, e = H.e, P = h * FM * 4;
  let n = 0;
  for (let i = 0, E = h * EM * 4 + 2, m = H.ne[h]; i < m; i++, E += 4) {
    const F = P + e[E] * 4, G = P + e[E + 1] * 4, c = wp[F] * wp[G] + wp[F + 1] * wp[G + 1] + wp[F + 2] * wp[G + 2];
    const du = wp[F] * x + wp[F + 1] * y + wp[F + 2] * z - wp[F + 3], dv = wp[G] * x + wp[G + 1] * y + wp[G + 2] * z - wp[G + 3];
    const r = du > dv ? du : dv;
    if ((du > c * dv && dv > c * du) || !(r <= ARG[0] && 0.95 * r <= most + 0.01)) out[n++] = i;
  }
  return n;
}



function solids(a, b, ha, hb, cn, cp, cid) {
  const margin = ARG[0];
  world(ha); world(hb);
  const fa = faces(ha, hb);
  if (fa < 0) return 0;
  const sa = SEP[0], ga = SEP[1], cx = ARG[1], cy = ARG[2], cz = ARG[3], fb = faces(hb, ha);
  if (fb < 0) return 0;
  const sb = SEP[0], most = sa > sb ? sa : sb, gap = ga < SEP[1] ? ga : SEP[1];
  const wv = H.wv, wp = H.wp, e = H.e, VA = ha * VM * 3, VB = hb * VM * 3, PAo = ha * FM * 4, PBo = hb * FM * 4, EA = ha * EM * 4, EB = hb * EM * 4;
  const mx = H.wc[ha * 3], my = H.wc[ha * 3 + 1], mz = H.wc[ha * 3 + 2];
  
  
  
  
  let ea = -1, eb = 0; SEP[2] = -1e30;
  for (let ia = 0, na = gap <= margin && 0.95 * gap <= most + 0.01 ? 0 : lives(ha, cx, cy, cz, most, LA), nb = na && lives(hb, ARG[1], ARG[2], ARG[3], most, LB); ia < na; ia++) {
    const i = LA[ia], a0 = VA + e[EA + i * 4] * 3, a1 = VA + e[EA + i * 4 + 1] * 3, ax = wv[a1] - wv[a0], ay = wv[a1 + 1] - wv[a0 + 1], az = wv[a1 + 2] - wv[a0 + 2];
    const f0 = PAo + e[EA + i * 4 + 2] * 4, f1 = PAo + e[EA + i * 4 + 3] * 4, ux = wp[f0], uy = wp[f0 + 1], uz = wp[f0 + 2], vx = wp[f1], vy = wp[f1 + 1], vz = wp[f1 + 2];
    for (let ib = 0; ib < nb; ib++) {
      const j = LB[ib], b0 = VB + e[EB + j * 4] * 3, b1 = VB + e[EB + j * 4 + 1] * 3, bx = wv[b1] - wv[b0], by = wv[b1 + 1] - wv[b0 + 1], bz = wv[b1 + 2] - wv[b0 + 2];
      const g0 = PBo + e[EB + j * 4 + 2] * 4, g1 = PBo + e[EB + j * 4 + 3] * 4, px = -wp[g0], py = -wp[g0 + 1], pz = -wp[g0 + 2], qx = -wp[g1], qy = -wp[g1 + 1], qz = -wp[g1 + 2];
      
      const rx = vy * uz - vz * uy, ry = vz * ux - vx * uz, rz = vx * uy - vy * ux, tx = qy * pz - qz * py, ty = qz * px - qx * pz, tz = qx * py - qy * px;
      const cba = px * rx + py * ry + pz * rz, dba = qx * rx + qy * ry + qz * rz, adc = ux * tx + uy * ty + uz * tz, bdc = vx * tx + vy * ty + vz * tz;
      if (!(cba * dba < 0 && adc * bdc < 0 && cba * bdc > 0)) continue;
      let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
      const l = Math.sqrt(nx * nx + ny * ny + nz * nz);
      if (l < 1e-6 * Math.sqrt((ax * ax + ay * ay + az * az) * (bx * bx + by * by + bz * bz))) continue;
      nx /= l; ny /= l; nz /= l;
      
      if (nx * (wv[a0] - mx) + ny * (wv[a0 + 1] - my) + nz * (wv[a0 + 2] - mz) < 0) { nx = -nx; ny = -ny; nz = -nz; }
      const s = nx * (wv[b0] - wv[a0]) + ny * (wv[b0 + 1] - wv[a0 + 1]) + nz * (wv[b0 + 2] - wv[a0 + 2]);
      if (s > margin) return 0;
      if (s > SEP[2]) { SEP[2] = s; ea = i; eb = j; SEP[3] = nx; SEP[4] = ny; SEP[5] = nz; }
    }
  }
  const se = SEP[2], enx = SEP[3], eny = SEP[4], enz = SEP[5];
  if (ea >= 0 && 0.95 * se > most + 0.01) {
    const a0 = VA + e[EA + ea * 4] * 3, a1 = VA + e[EA + ea * 4 + 1] * 3, b0 = VB + e[EB + eb * 4] * 3, b1 = VB + e[EB + eb * 4 + 1] * 3;
    const ux = wv[a1] - wv[a0], uy = wv[a1 + 1] - wv[a0 + 1], uz = wv[a1 + 2] - wv[a0 + 2], vx = wv[b1] - wv[b0], vy = wv[b1 + 1] - wv[b0 + 1], vz = wv[b1 + 2] - wv[b0 + 2];
    const rx = wv[a0] - wv[b0], ry = wv[a0 + 1] - wv[b0 + 1], rz = wv[a0 + 2] - wv[b0 + 2];
    const aa = ux * ux + uy * uy + uz * uz, ee = vx * vx + vy * vy + vz * vz, bb = ux * vx + uy * vy + uz * vz, c = ux * rx + uy * ry + uz * rz, f = vx * rx + vy * ry + vz * rz, den = aa * ee - bb * bb;
    let s = den > 1e-12 ? (bb * f - c * ee) / den : 0;
    s = s < 0 ? 0 : s > 1 ? 1 : s;
    cn[0] = enx; cn[1] = eny; cn[2] = enz;
    cp[0] = wv[a0] + ux * s + enx * se * 0.5; cp[1] = wv[a0 + 1] + uy * s + eny * se * 0.5; cp[2] = wv[a0 + 2] + uz * s + enz * se * 0.5; cp[3] = se; cid[0] = 0x8000 | (ea * 64 + eb);
    return 1;
  }
  
  const flip = 0.95 * sb > sa + 0.01, r = flip ? hb : ha, c = flip ? ha : hb, rf = flip ? fb : fa;
  const RP = r * FM * 4 + rf * 4, nx = wp[RP], ny = wp[RP + 1], nz = wp[RP + 2], fs = H.fs, loop = H.loop;
  
  
  let deep = 0, low = 1e30;
  for (let i = 0, nv = H.nv[c], CV = c * VM * 3; i < nv; i++) { const s = nx * wv[CV + i * 3] + ny * wv[CV + i * 3 + 1] + nz * wv[CV + i * 3 + 2]; UNDER[i] = 0; if (s < low) { low = s; deep = i; } }
  let cf = 0, least = 1e30;
  for (let f = 0, m = H.nf[c], CP = c * FM * 4, CF = c * FM * 2, CL = c * LM; f < m; f++) {
    const d = nx * wp[CP + f * 4] + ny * wp[CP + f * 4 + 1] + nz * wp[CP + f * 4 + 2], under = d < -Math.SQRT1_2;
    if (d < least || under) for (let k = CL + fs[CF + f * 2], e = k + fs[CF + f * 2 + 1]; k < e; k++) { if (under) UNDER[loop[k]] = 1; if (d < least && loop[k] === deep) { least = d; cf = f; } }
  }
  let n = fs[c * FM * 2 + cf * 2 + 1], from = PA, to = PB, fid = IA, tid = IB;
  for (let k = 0, at = c * LM + fs[c * FM * 2 + cf * 2], CV = c * VM * 3; k < n; k++) { const i = loop[at + k], w = CV + i * 3; UNDER[i] = 1; from[k * 3] = wv[w]; from[k * 3 + 1] = wv[w + 1]; from[k * 3 + 2] = wv[w + 2]; fid[k] = 0; }
  
  const rn = fs[r * FM * 2 + rf * 2 + 1], rat = r * LM + fs[r * FM * 2 + rf * 2], RV = r * VM * 3, CV = c * VM * 3, nv = H.nv[c];
  for (let side = 0; side < rn; side++) {
    const a0 = RV + loop[rat + side] * 3, a1 = RV + loop[rat + (side + 1) % rn] * 3, ex = wv[a1] - wv[a0], ey = wv[a1 + 1] - wv[a0 + 1], ez = wv[a1 + 2] - wv[a0 + 2];
    const sx = ey * nz - ez * ny, sy = ez * nx - ex * nz, sz = ex * ny - ey * nx, off = sx * wv[a0] + sy * wv[a0 + 1] + sz * wv[a0 + 2];
    for (let i = 0, w = CV; i < nv; i++, w += 3) if (UNDER[i] !== 0 && sx * wv[w] + sy * wv[w + 1] + sz * wv[w + 2] - off > 0) UNDER[i] = 0;
    if (n === 0) continue;
    n = cut(from, fid, to, tid, n, sx, sy, sz, off, 32 + ((side & 15) << 5), false);
    const pp = from; from = to; to = pp; const qq = fid; fid = tid; tid = qq;
  }
  
  
  const off = wp[RP + 3], key = ((flip ? 1 : 0) | (rf << 1)) << 10;
  let k = 0;
  for (let i = 0, w = CV; i < nv; i++, w += 3) if (UNDER[i] !== 0) k = touch(cp, cid, wv, w, nx, ny, nz, off, key | i, k);
  for (let i = 0; i < n; i++) if (fid[i] !== 0) k = touch(cp, cid, from, i * 3, nx, ny, nz, off, key | (cf << 16) | fid[i], k);
  if (k === 0) return 0;
  if (flip) { cn[0] = -nx; cn[1] = -ny; cn[2] = -nz; } else { cn[0] = nx; cn[1] = ny; cn[2] = nz; }
  return -k;
}




let SA = -1, SB = -1;
function meets(h, p, j, r, m) {
  const c = H.wc, x = p[j], y = p[j + 1], z = p[j + 2];
  while (h >= 0) {
    const i = 3 * h, a = x - c[i], b = y - c[i + 1], d = z - c[i + 2], q = a * a + b * b + d * d, near = r + H.r[h] + m;
    if (q <= near * near) return h;
    const far = r + H.reach[h] + m;
    h = q > far * far ? H.skip[h] : H.next[h] - 1;
  }
  return -1;
}
function parts(a, b, from) {
  const ca = S.many[a], cb = S.many[b], m = ARG[0], next = H.next;
  if (!from) {
    SA = ca ? S.hull[a] - 1 : -1; SB = cb ? S.hull[b] - 1 : -1;
    if (ca) centers(a);
    if (cb) centers(b);
  }
  if (!cb) {
    SA = meets(from ? next[SA] - 1 : SA, S.x, 3 * b, S.rad[b], m);
    return SA < 0 ? -1 : H.index[SA];
  }
  if (from) SB = next[SB] - 1;
  for (;;) {
    SB = ca ? meets(SB, H.wc, 3 * SA, H.r[SA], m) : meets(SB, S.x, 3 * a, S.rad[a], m);
    if (SB >= 0) return (ca ? H.index[SA] * cb : 0) + H.index[SB];
    if (!ca || (SA = next[SA] - 1) < 0) return -1;
    SB = S.hull[b] - 1;
  }
}





const GP = new Float64Array(3), GN = new Float64Array(3);
function ghost(q, own) {
  const P = H.wp, o = q * FM * 4, n = H.nf[q], bo = own * FM * 4, bn = H.nf[own];
  const px = GP[0], py = GP[1], pz = GP[2], nx = GN[0], ny = GN[1], nz = GN[2], mx = px + 1e-3 * nx, my = py + 1e-3 * ny, mz = pz + 1e-3 * nz;
  
  let most = -1e30, side = -1, least = -1e30;
  for (let f = 0; f < n; f++) {
    const at = o + f * 4, d = P[at] * mx + P[at + 1] * my + P[at + 2] * mz - P[at + 3];
    if (d > most) most = d;
    if (d > least && P[at] * nx + P[at + 1] * ny + P[at + 2] * nz > -0.7) { least = d; side = at; }
  }
  if (most >= 0.999999e-3) return false;
  
  if (side < 0 || least < -12e-3) return true;
  
  const go = 2e-3 - least, qx = px + go * P[side], qy = py + go * P[side + 1], qz = pz + go * P[side + 2];
  let on = -1e30;
  for (let f = 0; f < bn; f++) { const at = bo + f * 4, d = P[at] * qx + P[at + 1] * qy + P[at + 2] * qz - P[at + 3]; if (d > on) on = d; }
  return on > 5e-4 || on < -5e-4;
}

function seam(body, own, cn, cp, k, w) {
  const half = cp[k + 3] * 0.5;
  GN[0] = cn[0] * w; GN[1] = cn[1] * w; GN[2] = cn[2] * w; GP[0] = cp[k] - GN[0] * half; GP[1] = cp[k + 1] - GN[1] * half; GP[2] = cp[k + 2] - GN[2] * half;
  world(own);
  for (let q = S.hull[body] - 1; (q = meets(q, GP, 0, 0, 2e-3)) >= 0; q = H.next[q] - 1) {
    if (q === own) continue;
    world(q);
    if (ghost(q, own)) return true;
  }
  return false;
}


function kept(a, b, n, p, cn, cp) {
  const wa = S.many[a] > 1, wb = S.many[b] > 1;
  for (let k = 0; k < n * 4; k += 4) if (!(wa && seam(a, SA, cn, cp, k, 1)) && !(wb && seam(b, SB, cn, cp, k, -1))) return n;
  return 0;
}



function narrow(a, b, cn, cp, cid) {
  const sa = S.shape[a], sb = S.shape[b], wa = S.many[a] > 1, wb = S.many[b] > 1;
  let n = 0;
  if (sa >= 2 && sb >= 2) {
    const ha = sa === 2 ? boxed(a) : wa ? SA : S.hull[a] - 1, hb = sb === 2 ? boxed(b) : wb ? SB : S.hull[b] - 1;
    n = ha < 0 || hb < 0 ? 0 : solids(a, b, ha, hb, cn, cp, cid);
  } else {
    
    const round = sa < 2 ? a : b, solid = sa < 2 ? b : a, h = S.many[solid] > 1 ? (solid === a ? SA : SB) : S.hull[solid] - 1;
    if (h < 0) return 0;
    world(h); NOW = h;
    if (S.shape[round] === 0) {
      const x = S.x, r3 = round * 3, rr = S.ext[r3], sep = (ARG[1] = x[r3], ARG[2] = x[r3 + 1], ARG[3] = x[r3 + 2], farOf(), SEP[1]) - rr;
      if (sep > ARG[0]) return 0;
      cn[0] = -NEAR[3]; cn[1] = -NEAR[4]; cn[2] = -NEAR[5];
      cp[0] = NEAR[0] + NEAR[3] * sep * 0.5; cp[1] = NEAR[1] + NEAR[4] * sep * 0.5; cp[2] = NEAR[2] + NEAR[5] * sep * 0.5; cp[3] = sep; cid[0] = 0;
      n = 1;
    } else n = capsuleOn(round, solid, far, farOf);
    if (n > 0 && round === b) { cn[0] = -cn[0]; cn[1] = -cn[1]; cn[2] = -cn[2]; }
  }
  return n;
}





function lineOn(slot, at) {
  const p = H.p, lx = at[4], ly = at[5], lz = at[6], ex = at[7], ey = at[8], ez = at[9];
  let h = S.hull[slot] - 1, best = Infinity, way = 0;
  if (h < 0) { at[3] = -1; return; }
  while (h >= 0) {
    const next = H.next[h] - 1;
    let enter = 0, leave = 1e30, face = 0;
    for (let k = h * FM * 4, e = k + H.nf[h] * 4; k < e; k += 4) {
      const nx = p[k], ny = p[k + 1], nz = p[k + 2], along = nx * ex + ny * ey + nz * ez, off = p[k + 3] - nx * lx - ny * ly - nz * lz;
      const out = off < 0, t = off / along, later = t > enter, sooner = t < leave;
      if (along <= -1e-12) { if (later) { enter = t; face = k; } }
      else if (along < 1e-12) { if (out) { leave = -1e30; break; } }
      else if (sooner) leave = t;
    }
    const nearer = enter < best;
    if (enter <= leave && nearer) { best = enter; way = face; }
    h = best >= 5e-324 ? next : -1;
  }
  at[0] = p[way]; at[1] = p[way + 1]; at[2] = p[way + 2]; at[3] = best < Infinity ? best : -1;
}
function rayOn(slot, lx, ly, lz, ex, ey, ez, out) { PA[4] = lx; PA[5] = ly; PA[6] = lz; PA[7] = ex; PA[8] = ey; PA[9] = ez; lineOn(slot, PA); out[0] = PA[0]; out[1] = PA[1]; out[2] = PA[2]; return PA[3]; }


function roundOn(slot) {
  const Q = ROUND, R = S.R, i9 = slot * 9, x = S.x[slot * 3] - Q.x, y = S.x[slot * 3 + 1], z = S.x[slot * 3 + 2] - Q.z, v = H.v, p = H.p, lo = Q.lo, hi = Q.hi, ux = Q.ux, uz = Q.uz;
  BROAD[0] = Q.r;
  for (let h = S.hull[slot] - 1; h >= 0; h = H.next[h] - 1) for (let f = 0; f < H.nf[h]; f++) {
    const P = h * FM * 4 + f * 4, nx = p[P] * R[i9] + p[P + 1] * R[i9 + 3] + p[P + 2] * R[i9 + 6], nz = p[P] * R[i9 + 2] + p[P + 1] * R[i9 + 5] + p[P + 2] * R[i9 + 8];
    if (!(nx * ux + nz * uz < -1e-9)) continue;
    const from = h * LM + H.fs[h * FM * 2 + f * 2], n = H.fs[h * FM * 2 + f * 2 + 1];
    let below = false, above = false;
    for (let k = 0; k < n; k++) { const o = h * VM * 3 + H.loop[from + k] * 3, a = v[o], b = v[o + 1], c = v[o + 2], w = y + a * R[i9 + 1] + b * R[i9 + 4] + c * R[i9 + 7]; RING[k * 3] = x + a * R[i9] + b * R[i9 + 3] + c * R[i9 + 6]; RING[k * 3 + 1] = w; RING[k * 3 + 2] = z + a * R[i9 + 2] + b * R[i9 + 5] + c * R[i9 + 8]; if (w < hi) below = true; if (w > lo) above = true; }
    if (below && above) ring(Q, n);
  }
}

S.narrow = narrow; S.parts = parts; S.kept = kept; S.hullMass = massOf; S.hullRay = rayOn; S.hullLine = lineOn; S.hullRound = roundOn;

;$run.rule=2;$module("physics/hull.js",$m,{});
