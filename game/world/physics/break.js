import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./break.js";$run.rule=3;



import { FM, VM, LM, UW, across, lists } from "./room.js";
import { about, bare, VOID } from "./cubes.js";
export { FM, EM, VM, LM, lists } from "./room.js";

export const fits = (corners, faces, rings) => corners >= 4 && faces >= 4 && corners <= VM && faces <= FM && rings <= LM;
export const BOX_FACES = [4, 0, 3, 2, 1, 4, 4, 5, 6, 7, 4, 0, 4, 7, 3, 4, 1, 2, 6, 5, 4, 0, 1, 5, 4, 4, 3, 7, 6, 2];
export function boxInto(out, ex, ey, ez) {
  for (let i = 0; i < 8; i++) { out[i * 3] = i % 4 === 0 || i % 4 === 3 ? -ex : ex; out[i * 3 + 1] = i % 4 < 2 ? -ey : ey; out[i * 3 + 2] = i < 4 ? -ez : ez; }
  return out;
}



let MARKS = null;
export function cut(polys, nx, ny, nz, d, marks = null, breaks = false) {
  const out = [], rim = [], now = marks === null ? null : [];
  MARKS = now;
  for (let q = 0; q < polys.length; q++) {
    const poly = polys[q], kept = [], n = poly.length / 3;
    let j = n - 1, dj = nx * poly[j * 3] + ny * poly[j * 3 + 1] + nz * poly[j * 3 + 2] - d;
    for (let i = 0; i < n; i++) {
      const di = nx * poly[i * 3] + ny * poly[i * 3 + 1] + nz * poly[i * 3 + 2] - d;
      if ((di <= 0) !== (dj <= 0)) { const t = dj / (dj - di), x = poly[j * 3] + (poly[i * 3] - poly[j * 3]) * t, y = poly[j * 3 + 1] + (poly[i * 3 + 1] - poly[j * 3 + 1]) * t, z = poly[j * 3 + 2] + (poly[i * 3 + 2] - poly[j * 3 + 2]) * t; kept.push(x, y, z); rim.push(x, y, z); }
      if (di <= 0) kept.push(poly[i * 3], poly[i * 3 + 1], poly[i * 3 + 2]);
      j = i; dj = di;
    }
    if (kept.length >= 9) { out.push(kept); if (now !== null) now.push(marks[q]); }
  }
  if (rim.length < 9) return out;
  
  const pts = [];
  for (let i = 0; i < rim.length; i += 3) { let seen = false; for (let k = 0; k < pts.length && !seen; k += 3) seen = Math.abs(pts[k] - rim[i]) + Math.abs(pts[k + 1] - rim[i + 1]) + Math.abs(pts[k + 2] - rim[i + 2]) < 1e-6; if (!seen) pts.push(rim[i], rim[i + 1], rim[i + 2]); }
  if (pts.length < 9) return out;
  let cx = 0, cy = 0, cz = 0;
  for (let i = 0; i < pts.length; i += 3) { cx += pts[i]; cy += pts[i + 1]; cz += pts[i + 2]; }
  cx /= pts.length / 3; cy /= pts.length / 3; cz /= pts.length / 3;
  across(nx, ny, nz); const ux = UW[0], uy = UW[1], uz = UW[2], wx = UW[3], wy = UW[4], wz = UW[5], order = [];
  for (let i = 0; i < pts.length; i += 3) order.push([Math.atan2((pts[i] - cx) * wx + (pts[i + 1] - cy) * wy + (pts[i + 2] - cz) * wz, (pts[i] - cx) * ux + (pts[i + 1] - cy) * uy + (pts[i + 2] - cz) * uz), i]);
  order.sort((p, q) => p[0] - q[0]);
  const cap = [];
  for (const [, i] of order) cap.push(pts[i], pts[i + 1], pts[i + 2]);
  if (now !== null) now.push(breaks);
  out.push(cap);
  return out;
}

const rings = (verts, faces) => { const polys = []; for (let i = 0; i < faces.length; i += faces[i] + 1) { const p = []; for (let k = 1; k <= faces[i]; k++) p.push(verts[faces[i + k] * 3], verts[faces[i + k] * 3 + 1], verts[faces[i + k] * 3 + 2]); polys.push(p); } return polys; };

export function solid(polys) {
  
  let vol = 0, mx = 0, my = 0, mz = 0;
  for (const p of polys) for (let k = 3; k + 3 < p.length; k += 3) {
    const det = p[0] * (p[k + 1] * p[k + 5] - p[k + 2] * p[k + 4]) + p[1] * (p[k + 2] * p[k + 3] - p[k] * p[k + 5]) + p[2] * (p[k] * p[k + 4] - p[k + 1] * p[k + 3]);
    vol += det; mx += det * (p[0] + p[k] + p[k + 3]); my += det * (p[1] + p[k + 1] + p[k + 4]); mz += det * (p[2] + p[k + 2] + p[k + 5]);
  }
  if (!(vol > 1e-9)) return null;
  mx /= vol * 4; my /= vol * 4; mz /= vol * 4;
  const verts = [], faces = [];
  let sx = 0, sy = 0, sz = 0, lx = 0, ly = 0, lz = 0, hx = 0, hy = 0, hz = 0;
  for (const p of polys) {
    const ring = [];
    for (let i = 0; i < p.length; i += 3) {
      const x = p[i] - mx, y = p[i + 1] - my, z = p[i + 2] - mz;
      let at = 0;
      while (at < verts.length && Math.abs(verts[at] - x) + Math.abs(verts[at + 1] - y) + Math.abs(verts[at + 2] - z) > 1e-5) at += 3;
      if (at === verts.length) { verts.push(x, y, z); if (Math.abs(x) > sx) sx = Math.abs(x); if (Math.abs(y) > sy) sy = Math.abs(y); if (Math.abs(z) > sz) sz = Math.abs(z); if (x < lx) lx = x; if (x > hx) hx = x; if (y < ly) ly = y; if (y > hy) hy = y; if (z < lz) lz = z; if (z > hz) hz = z; }
      if (ring[ring.length - 1] !== at / 3 && ring[0] !== at / 3) ring.push(at / 3);
    }
    if (ring.length >= 3) faces.push(ring.length, ...ring);
  }
  return { verts, faces, x: mx, y: my, z: mz, size: [sx * 2, sy * 2, sz * 2], volume: vol / 6, rings: polys.length, thin: Math.min(hx - lx, hy - ly, hz - lz) };
}



const WAYS = new Float64Array(96 * 3);
for (let k = 0; k < 96; k++) { const y = 1 - (2 * k + 1) / 96, r = Math.sqrt(1 - y * y), a = k * 2.399963229728653; WAYS[k * 3] = r * Math.cos(a); WAYS[k * 3 + 1] = y; WAYS[k * 3 + 2] = r * Math.sin(a); }

const SIDES = [-1, 0, 1], DIRS = SIDES.flatMap((x) => SIDES.flatMap((y) => SIDES.flatMap((z) => { const l = Math.sqrt(x * x + y * y + z * z); return l > 1.1 ? [x / l, y / l, z / l] : []; })));
const SKIN = 0.01;




let FILLS = 0, EDGE_ST = new Int32Array(0), EDGE_ID = 0, TODO_BUF = new Int32Array(1024), NEAR_BUF = new Float64Array(256);
function faced(P) {
  const n = (P.length / 3) | 0, out = [];
  FILLS = 0;
  if (n < 3) return out;
  
  
  const turn = (ax, ay, az, bx, by, bz, skip1, skip2) => {
    const ux = bx - ax, uy = by - ay, uz = bz - az;
    let p = -1, nx = 0, ny = 0, nz = 0, long2 = 0;
    for (let q = 0; q < n; q++) {
      if (q === skip1 || q === skip2) continue;
      const q3 = q * 3, wx = P[q3] - ax, wy = P[q3 + 1] - ay, wz = P[q3 + 2] - az;
      if (p >= 0) {
        const before = nx * wx + ny * wy + nz * wz, flat2 = 1e-18 * long2 * (wx * wx + wy * wy + wz * wz);
        if (before < 0 && before * before > flat2) continue;
        if (before * before <= flat2) {
          const p3 = p * 3, ex = P[p3] - bx, ey = P[p3 + 1] - by, ez = P[p3 + 2] - bz, fx = P[q3] - bx, fy = P[q3 + 1] - by, fz = P[q3 + 2] - bz;
          if ((ey * fz - ez * fy) * nx + (ez * fx - ex * fz) * ny + (ex * fy - ey * fx) * nz >= 0) continue;
        }
      }
      const cx = uy * wz - uz * wy, cy = uz * wx - ux * wz, cz = ux * wy - uy * wx, l = cx * cx + cy * cy + cz * cz;
      if (l < 1e-20) continue;
      p = q; nx = cx; ny = cy; nz = cz; long2 = l;
    }
    return p;
  };
  let a = 0;
  for (let i = 1; i < n; i++) if (P[i * 3 + 1] < P[a * 3 + 1] || (P[i * 3 + 1] === P[a * 3 + 1] && (P[i * 3] < P[a * 3] || (P[i * 3] === P[a * 3] && P[i * 3 + 2] < P[a * 3 + 2])))) a = i;
  
  const ax = P[a * 3], ay = P[a * 3 + 1], az = P[a * 3 + 2], b = turn(ax, ay, az, ax + 1, ay, az, a, -1);
  if (b < 0) return out;
  const nn = n * n;
  if (EDGE_ST.length < nn) { EDGE_ST = new Int32Array(nn); EDGE_ID = 0; }
  if (++EDGE_ID > 1e9) { EDGE_ST.fill(0); EDGE_ID = 1; }
  const est = EDGE_ST, eid = EDGE_ID, maxOut = n * 24;
  let todo = TODO_BUF, top = 0;
  todo[top++] = a; todo[top++] = b; todo[top++] = b; todo[top++] = a;
  while (top > 0 && out.length < maxOut) {
    const v = todo[--top], u = todo[--top];
    if (est[u * n + v] === eid) continue;
    const u3 = u * 3, v3 = v * 3, pux = P[u3], puy = P[u3 + 1], puz = P[u3 + 2], pvx = P[v3], pvy = P[v3 + 1], pvz = P[v3 + 2];
    const p = turn(pux, puy, puz, pvx, pvy, pvz, u, v);
    if (p < 0) continue;
    
    const p3 = p * 3, ux = pvx - pux, uy = pvy - puy, uz = pvz - puz, wx = P[p3] - pux, wy = P[p3 + 1] - puy, wz = P[p3 + 2] - puz;
    const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx, l = Math.sqrt(nx * nx + ny * ny + nz * nz), lim = 1e-9 * l + nx * pux + ny * puy + nz * puz;
    let before = false;
    for (let q = 0; q < n; q++) if (nx * P[q * 3] + ny * P[q * 3 + 1] + nz * P[q * 3 + 2] > lim) { before = true; break; }
    if (before) continue;
    est[u * n + v] = eid; est[v * n + p] = eid; est[p * n + u] = eid;
    out.push(nx / l, ny / l, nz / l, l / 2);
    FILLS += (nx * pux + ny * puy + nz * puz) / 6;
    if (top + 4 > todo.length) { const next = new Int32Array(todo.length * 2); next.set(todo); todo = TODO_BUF = next; }
    todo[top++] = p; todo[top++] = v; todo[top++] = u; todo[top++] = p;
  }
  return out;
}






let UNI = new Float64Array(0), HT_ST = new Int32Array(0), HT_IX = new Int32Array(0), HT_ID = 0;
export function hull(v) {
  const n = v.length, h = { v, is: null, fills: 0, box: null, backs: [], cuts: null, count: 0 };
  if (n < 9) return h;
  let [x0, y0, z0, x1, y1, z1] = bare(v, n / 9);
  if (x1 - x0 < SKIN) { const a = (SKIN - (x1 - x0)) / 2; x0 -= a; x1 += a; }
  if (y1 - y0 < SKIN) { const a = (SKIN - (y1 - y0)) / 2; y0 -= a; y1 += a; }
  if (z1 - z0 < SKIN) { const a = (SKIN - (z1 - z0)) / 2; z0 -= a; z1 += a; }
  h.box = [x0, y0, z0, x1, y1, z1];
  
  if (UNI.length < n) UNI = new Float64Array(n);
  const nv = (n / 3) | 0;
  let cap = 64; while (cap < nv * 2) cap <<= 1;
  if (HT_ST.length < cap) { HT_ST = new Int32Array(cap); HT_IX = new Int32Array(cap); HT_ID = 0; }
  if (++HT_ID > 1e9) { HT_ST.fill(0); HT_ID = 1; }
  const mask = cap - 1, stamp = HT_ID, u = UNI;
  let uLen = 0;
  for (let i = 0; i < n; i += 3) {
    const vx = v[i], vy = v[i + 1], vz = v[i + 2];
    let slot = (Math.imul((vx * 2e4) | 0, 73856093) ^ Math.imul((vy * 2e4) | 0, 19349663) ^ Math.imul((vz * 2e4) | 0, 83492791)) & mask;
    for (;;) {
      if (HT_ST[slot] !== stamp) { HT_ST[slot] = stamp; HT_IX[slot] = uLen; u[uLen++] = vx; u[uLen++] = vy; u[uLen++] = vz; break; }
      const idx = HT_IX[slot];
      if (u[idx] === vx && u[idx + 1] === vy && u[idx + 2] === vz) break;
      slot = (slot + 1) & mask;
    }
  }
  const uAll = uLen, step = uLen > 18000 ? Math.ceil(uLen / 18000) * 3 : 3;
  
  
  
  let pts = uLen > 300 ? [] : u.subarray(0, uLen);
  if (uLen > 300) {
    
    for (let k = 0; k < 96; k += 4) {
      const w0x = WAYS[k * 3], w0y = WAYS[k * 3 + 1], w0z = WAYS[k * 3 + 2];
      const w1x = WAYS[k * 3 + 3], w1y = WAYS[k * 3 + 4], w1z = WAYS[k * 3 + 5];
      const w2x = WAYS[k * 3 + 6], w2y = WAYS[k * 3 + 7], w2z = WAYS[k * 3 + 8];
      const w3x = WAYS[k * 3 + 9], w3y = WAYS[k * 3 + 10], w3z = WAYS[k * 3 + 11];
      let b0 = -Infinity, a0 = 0, b1 = -Infinity, a1 = 0, b2 = -Infinity, a2 = 0, b3 = -Infinity, a3 = 0;
      for (let i = 0; i < uLen; i += step) {
        const x = u[i], y = u[i + 1], z = u[i + 2];
        const d0 = x * w0x + y * w0y + z * w0z; if (d0 > b0) { b0 = d0; a0 = i; }
        const d1 = x * w1x + y * w1y + z * w1z; if (d1 > b1) { b1 = d1; a1 = i; }
        const d2 = x * w2x + y * w2y + z * w2z; if (d2 > b2) { b2 = d2; a2 = i; }
        const d3 = x * w3x + y * w3y + z * w3z; if (d3 > b3) { b3 = d3; a3 = i; }
      }
      for (let m = 0; m < 4; m++) {
        const at = m === 0 ? a0 : m === 1 ? a1 : m === 2 ? a2 : a3, px = u[at], py = u[at + 1], pz = u[at + 2];
        let had = false;
        for (let q = 0; q < pts.length && !had; q += 3) had = Math.abs(pts[q] - px) + Math.abs(pts[q + 1] - py) + Math.abs(pts[q + 2] - pz) < 1e-7;
        if (!had) pts.push(px, py, pz);
      }
    }
  }
  const f = faced(pts), planes = new Map(), ways = [];
  let all = 0;
  h.fills = FILLS;
  for (let i = 0; i < f.length; i += 4) {
    const name = Math.round(f[i] * 40) * 6561 + Math.round(f[i + 1] * 40) * 81 + Math.round(f[i + 2] * 40);
    let p = planes.get(name);
    if (p === undefined) planes.set(name, (p = [0, 0, 0, 0]));
    p[0] += f[i] * f[i + 3]; p[1] += f[i + 1] * f[i + 3]; p[2] += f[i + 2] * f[i + 3]; p[3] += f[i + 3]; all += f[i + 3];
  }
  for (const p of planes.values()) { const l = Math.sqrt(p[0] * p[0] + p[1] * p[1] + p[2] * p[2]); if (l > 0) ways.push([p[0] / l, p[1] / l, p[2] / l, p[3]]); }
  for (let k = 0; k < DIRS.length; k += 3) ways.push([DIRS[k], DIRS[k + 1], DIRS[k + 2], (all || 1) * 1e-3]);
  
  const cuts = (h.cuts = []), nw = ways.length;
  if (NEAR_BUF.length < nw) NEAR_BUF = new Float64Array(nw);
  const near = NEAR_BUF;
  for (let k = 0; k < nw; k++) { const w = ways[k], ax = Math.abs(w[0]), ay = Math.abs(w[1]), az = Math.abs(w[2]); near[k] = ax > ay ? (ax > az ? ax : az) : (ay > az ? ay : az); }
  while (cuts.length < FM) {
    let best = 0, at = -1;
    for (let k = 0; k < nw; k++) {
      const nr = near[k];
      if (nr > 0.9994) continue;
      const adds = ways[k][3] * (1 - nr);
      if (adds > best) { best = adds; at = k; }
    }
    if (at < 0) break;
    const w = ways[at], wx = w[0], wy = w[1], wz = w[2];
    cuts.push(w);
    for (let k = 0; k < nw; k++) { const wk = ways[k], d = wk[0] * wx + wk[1] * wy + wk[2] * wz; if (d > near[k]) near[k] = d; }
  }
  
  const nc = cuts.length;
  for (let c = 0; c < nc; c++) {
    const w = cuts[c], wx = w[0], wy = w[1], wz = w[2];
    let d = -Infinity, low = Infinity;
    for (let i = 0; i < uAll; i += 3) { const e = u[i] * wx + u[i + 1] * wy + u[i + 2] * wz; if (e > d) d = e; if (e < low) low = e; }
    if (d - low < SKIN) { const a = (SKIN - (d - low)) / 2; d += a; if (h.backs.length < 4) h.backs.push([-wx, -wy, -wz, 0, a - low]); }
    w[4] = d;
  }
  
  
  let polys = [[x0, y0, z1, x1, y0, z1, x1, y1, z1, x0, y1, z1], [x1, y0, z0, x0, y0, z0, x0, y1, z0, x1, y1, z0], [x0, y0, z0, x0, y0, z1, x0, y1, z1, x0, y1, z0], [x1, y0, z1, x1, y0, z0, x1, y1, z0, x1, y1, z1], [x0, y1, z0, x0, y1, z1, x1, y1, z1, x1, y1, z0], [x0, y0, z0, x1, y0, z0, x1, y0, z1, x0, y0, z1]];
  for (const w of h.backs) polys = cut(polys, w[0], w[1], w[2], w[4]);
  const snaps = [polys];
  for (let k = 0; k < nc && polys.length >= 4; k++) {
    const w = cuts[k];
    polys = cut(polys, w[0], w[1], w[2], w[4]);
    snaps.push(polys);
  }
  for (let k = snaps.length - 1; k >= 0; k--) {
    const s = solid(snaps[k]);
    if (s === null) continue;
    let rings = 0, faces = 0;
    for (let i = 0; i < s.faces.length; i += s.faces[i] + 1) { rings += s.faces[i]; faces++; }
    if (fits(s.verts.length / 3, faces, rings)) { h.is = s; h.count = k; break; }
  }
  return h;
}







const ROOTED = new Map();

export function rooted(kind, sx, sy, sz, h, is) {
  const parts = kind === 3 && h !== null && is?.parts?.length > 1 ? is.parts : null, m = (q, i) => (i % 3 === 0 ? (q + is.x) * sx : i % 3 === 1 ? (q + is.y) * sy : (q + is.z) * sz);
  let key = kind + "," + sx + "," + sy + "," + sz;
  if (parts) { let n = parts.length; for (const p of parts) for (const q of p.verts) n = (Math.imul(n, 16777619) ^ Math.round(q * 4096)) | 0; key += ",p" + n; }
  if (kind === 3 && h !== null) { let n = h.verts.length | 0; for (let i = 0; i < h.verts.length; i++) n = (Math.imul(n, 16777619) ^ Math.round((h.verts[i] + (i % 3 === 0 ? h.x : i % 3 === 1 ? h.y : h.z)) * 4096)) | 0; key += "," + n; }
  let root = ROOTED.get(key)?.deref();
  if (root !== undefined) return root;
  let polys = null;
  if (kind === 1 || kind === 2) {
    const r = sx / 2, hy = kind === 2 ? Math.max(sy / 2 - r, 0) : 0;
    polys = rings(boxInto([], r, hy + r, r), BOX_FACES);
    for (let k = 0; k < DIRS.length; k += 3) polys = cut(polys, DIRS[k], DIRS[k + 1], DIRS[k + 2], r + hy * Math.abs(DIRS[k + 1]));
  } else if (kind === 3 && h !== null) polys = rings(Array.from(h.verts, (q, i) => (i % 3 === 0 ? (q + h.x) * sx : i % 3 === 1 ? (q + h.y) * sy : (q + h.z) * sz)), h.faces);
  if (polys === null) polys = rings(boxInto([], sx / 2, sy / 2, sz / 2), BOX_FACES);
  root = { kind, polys, cuts: polys.map(() => false), solids: parts && parts.map((p) => { const r = rings(Array.from(p.verts, m), p.faces); return { polys: r, cuts: r.map(() => false) }; }), split: false, kids: new Map(), all: null, is: undefined };
  
  if (parts) { let room = 0; for (const s of root.solids) room += solid(s.polys)?.volume ?? 0; if (room * 2 > (solid(polys)?.volume ?? 0)) root.solids = null; }
  return lists(ROOTED, key, root);
}

function boxed(polys) {
  const b = VOID.slice();
  for (const p of polys) for (let i = 0; i < p.length; i += 3) about(b, 0, p, i);
  return b;
}

function planeOf(p) {
  const n = p.length / 3;
  let nx = 0, ny = 0, nz = 0, mx = 0, my = 0, mz = 0;
  for (let k = 0; k < n; k++) { const a = k * 3, c = ((k + 1) % n) * 3; nx += (p[a + 1] - p[c + 1]) * (p[a + 2] + p[c + 2]); ny += (p[a + 2] - p[c + 2]) * (p[a] + p[c]); nz += (p[a] - p[c]) * (p[a + 1] + p[c + 1]); mx += p[a]; my += p[a + 1]; mz += p[a + 2]; }
  const l = Math.sqrt(nx * nx + ny * ny + nz * nz);
  return l > 0 ? [nx / l, ny / l, nz / l, (nx * mx + ny * my + nz * mz) / (l * n), l] : null;
}

function within(c, m, solids) {
  const out = [], b = boxed(c), planes = [];
  for (let q = 0; q < c.length; q++) { const w = m[q] ? planeOf(c[q]) : null; if (w !== null) planes.push(w); }
  for (const s of solids) {
    const a = boxed(s.polys);
    if ([0, 1, 2].some((i) => a[i] > b[i + 3] || a[i + 3] < b[i])) continue;
    let p = s.polys, k = s.cuts;
    for (let q = 0; q < planes.length && p.length > 3; q++) { const w = planes[q]; p = cut(p, w[0], w[1], w[2], w[3], k, true); k = MARKS; }
    if (p.length > 3) out.push({ polys: p, cuts: k });
  }
  return out;
}

const apart = (p, q) => p.polys.some((r) => { const w = planeOf(r); return w !== null && q.polys.every((o) => { for (let i = 0; i < o.length; i += 3) if (w[0] * o[i] + w[1] * o[i + 1] + w[2] * o[i + 2] - w[3] <= 1e-3) return false; return true; }); });

function bits(all) {
  const out = [];
  while (all.length > 0) {
    const one = [all.pop()];
    for (let i = 0; i < one.length; i++) for (let k = all.length - 1; k >= 0; k--) if (!apart(one[i], all[k]) && !apart(all[k], one[i])) one.push(all.splice(k, 1)[0]);
    out.push(one);
  }
  return out;
}

function bodied(c) {
  if (c.polys.length < 4) return null;
  if (!c.solids) { const s = fitted(c.polys); if (s) s.parts = [s]; return s; }
  const all = [], verts = [];
  let vol = 0, x = 0, y = 0, z = 0, thin = 0, sx = 0, sy = 0, sz = 0;
  for (const p of c.solids) { const s = fitted(p.polys); if (!s) continue; all.push(s); vol += s.volume; x += s.volume * s.x; y += s.volume * s.y; z += s.volume * s.z; if (s.thin > thin) thin = s.thin; }
  if (all.length === 0) return null;
  
  if (all.length > 1) {
    const v = [];
    for (const p of c.solids) for (const r of p.polys) for (let i = 0; i < r.length; i += 3) for (let k = 0; k < 3; k++) v.push(r[i], r[i + 1], r[i + 2]);
    const h = hull(v).is;
    if (h && vol * 2 > h.volume) { h.parts = [h]; return h; }
  }
  x /= vol; y /= vol; z /= vol;
  const parts = all.map((s) => ({ faces: s.faces, verts: s.verts.map((q, i) => q + (i % 3 === 0 ? s.x - x : i % 3 === 1 ? s.y - y : s.z - z)) }));
  for (const p of parts) for (let i = 0; i < p.verts.length; i += 3) { sx = Math.max(sx, Math.abs(p.verts[i])); sy = Math.max(sy, Math.abs(p.verts[i + 1])); sz = Math.max(sz, Math.abs(p.verts[i + 2])); verts.push(p.verts[i], p.verts[i + 1], p.verts[i + 2]); }
  return { parts, verts, x, y, z, size: [sx * 2, sy * 2, sz * 2], volume: vol, thin };
}



export const reach = (sc) => sc[0] + (sc[1] - sc[0]) * Math.pow(0.5, sc[2]);


function shards(cell, seed, many, sc) {
  const polys = cell.polys, cells = [];
  cells.of = cell;
  if (polys.length < 4) return cells;
  const count = many & 31, keep = (many >> 5) - 1, b = boxed(polys), at = [];
  const hx = b[0] + (b[3] - b[0]) * ((seed & 255) + 0.5) / 256, hy = b[1] + (b[4] - b[1]) * (((seed >>> 8) & 255) + 0.5) / 256, hz = b[2] + (b[5] - b[2]) * (((seed >>> 16) & 255) + 0.5) / 256, far = Math.sqrt((b[3] - b[0]) * (b[3] - b[0]) + (b[4] - b[1]) * (b[4] - b[1]) + (b[5] - b[2]) * (b[5] - b[2]));
  let s = seed >>> 0;
  const dice = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296, held = (v, a) => (v < b[a] ? b[a] : v > b[a + 3] ? b[a + 3] : v);
  for (let k = 0; k < count; k++) {
    const u = dice() * 2 - 1, a = dice() * 6.2831853, w = Math.sqrt(1 - u * u), r = far * (sc[0] + (sc[1] - sc[0]) * Math.pow((k + dice() * 0.5) / count, sc[2]));
    if (keep === 0) at.push(0, held(hy + Math.cos(a) * r, 1), held(hz + Math.sin(a) * r, 2));
    else if (keep === 1) at.push(held(hx + Math.cos(a) * r, 0), 0, held(hz + Math.sin(a) * r, 2));
    else if (keep === 2) at.push(held(hx + Math.cos(a) * r, 0), held(hy + Math.sin(a) * r, 1), 0);
    else at.push(held(hx + w * Math.cos(a) * r, 0), held(hy + u * r, 1), held(hz + w * Math.sin(a) * r, 2));
  }
  for (let i = 0; i < count; i++) {
    let c = polys, m = cell.cuts;
    for (let j = 0; j < count && c.length > 0; j++) {
      if (j === i) continue;
      const nx = at[j * 3] - at[i * 3], ny = at[j * 3 + 1] - at[i * 3 + 1], nz = at[j * 3 + 2] - at[i * 3 + 2], l = Math.sqrt(nx * nx + ny * ny + nz * nz);
      
      if (l < 1e-6) { if (j < i) c = m = []; continue; }
      c = cut(c, nx / l, ny / l, nz / l, (nx * (at[i * 3] + at[j * 3]) + ny * (at[i * 3 + 1] + at[j * 3 + 1]) + nz * (at[i * 3 + 2] + at[j * 3 + 2])) / (2 * l), m, true);
      m = MARKS;
    }
    if (!cell.solids) { cells.push({ polys: c, cuts: m, solids: null, split: false, kids: new Map(), all: cells, is: undefined }); continue; }
    const held = c.length < 4 ? [] : bits(within(c, m, cell.solids));
    for (const solids of held) cells.push({ polys: c, cuts: m, solids, split: cell.split || held.length > 1, kids: new Map(), all: cells, is: undefined });
  }
  return cells;
}

const NONE = { polys: [], cuts: [], solids: null, split: false, kids: new Map(), all: null, is: null };
function cellOf(root, seeds, cells, counts, levels, sc) { let c = root; for (let i = 0; i < levels && c !== NONE; i++) c = cellsOf(c, seeds[i], counts[i], sc)[cells[i]] ?? NONE; return c; }
function cellsOf(cell, seed, many, sc) { const key = seed + "." + many + "~" + sc[0] + "," + sc[1] + "," + sc[2]; return cell.kids.get(key)?.deref() ?? lists(cell.kids, key, shards(cell, seed, many, sc)); }
export function newest(root, seeds, cells, counts, sc) { const last = levelsOf(counts) - 1; return cellsOf(cellOf(root, seeds, cells, counts, last, sc), seeds[last], counts[last], sc); }
const solidOf = (c) => (c.is === undefined ? (c.is = bodied(c)) : c.is);
const levelsOf = (counts) => (counts[0] === 0 ? 0 : counts[1] === 0 ? 1 : counts[2] === 0 ? 2 : 3);

export function struck(root, seeds, cells, counts, x, y, z, random, sc) {
  const b = boxed(cellOf(root, seeds, cells, counts, levelsOf(counts), sc).polys), part = (v, a) => { const w = b[a + 3] - b[a], e = w > 0 ? Math.floor(((v - b[a]) / w) * 256) : 0; return e < 0 ? 0 : e > 255 ? 255 : e; };
  return (part(x, 0) | (part(y, 1) << 8) | (part(z, 2) << 16) | (Math.floor(random() * 256) << 24)) >>> 0;
}


function fitted(polys) {
  const whole = solid(polys);
  if (whole === null || fits(whole.verts.length / 3, whole.rings, whole.faces.length - whole.rings)) return whole;
  const planes = [], b = boxed(polys);
  for (const p of polys) { const w = planeOf(p); if (w !== null) planes.push(w); }
  planes.sort((p, q) => q[4] - p[4]);
  let now = rings(boxInto([], (b[3] - b[0]) / 2, (b[4] - b[1]) / 2, (b[5] - b[2]) / 2).map((q, i) => q + (b[i % 3] + b[(i % 3) + 3]) / 2), BOX_FACES), best = solid(now);
  for (const w of planes) {
    now = cut(now, w[0], w[1], w[2], w[3]);
    const s = solid(now);
    if (s === null) break;
    if (fits(s.verts.length / 3, s.rings, s.faces.length - s.rings)) best = s;
  }
  return best;
}


export function breaking(all, least) {
  const whole = solidOf(all.of), thin = whole === null ? 0 : whole.thin * 0.999;
  return all.map(solidOf).map((s) => (s !== null && s.thin < least && s.thin < thin ? null : s));
}



export function pieceFaces(root, seeds, cells, counts, sc) {
  const c = cellOf(root, seeds, cells, counts, levelsOf(counts), sc), s = pieceSolid(root, seeds, cells, counts, sc), out = [];
  if (s === null) return out;
  out.push(s.x, s.y, s.z);
  for (let k = 0; k < c.polys.length; k++) { const p = c.polys[k]; out.push(c.cuts[k] ? p.length / 3 : -p.length / 3); for (let i = 0; i < p.length; i++) out.push(p[i]); }
  if (c.solids) for (const s of c.solids) for (let k = 0; k < s.polys.length; k++) if (s.cuts[k]) { out.push(1000 + s.polys[k].length / 3); for (const q of s.polys[k]) out.push(q); }
  if (c.split) for (const s of c.solids) { out.push(3000); for (const p of s.polys) { out.push(2000 + p.length / 3); for (const q of p) out.push(q); } }
  return out;
}
export function pieceSolid(root, seeds, cells, counts, sc) {
  const levels = levelsOf(counts);
  return levels === 0 ? null : solidOf(cellOf(root, seeds, cells, counts, levels, sc));
}

;$run.rule=2;$module("physics/break.js",$m,{});
