import{gpu}from"../../../spawn/draw/gpu.mjs";import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module,within as $within}from"../../../spawn/core/world.mjs";import*as $m from"./mesh.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};
import { hex8, oklab } from "../light/oklab.mjs";
import { sentence } from "../lib/sentence.mjs";
import { angles, multiply, determinant, stretch, cofactors, local as UNIT } from "./axes.js";
import { cross, norm as unit, sub } from "../lib/vectors.mjs";
import "../frame/painted.js";

export const listed = ["afloat"];
export const attributes = { normal: "snorm8x4", color: "unorm8x4", material: "unorm8x4", emissive: "unorm8x4", uv: "float16x2" };

const CREASE = Math.PI / 6, AUTO = Math.cos(CREASE);

const SIDES = 24;

const EASE = 1.4;

export const lods = [1024, 512, 256, 128, 64, 32];


export const detailRange = [lods[3] / lods[0], 1];

const WELD = 65536;






function grainOf(s) {
  if (Array.isArray(s)) s = s[0];
  const a = s?.grain, path = typeof s === "string" ? s : s?.set;
  if (a == null) return path === "cdn/texture-oak.png.pbr.json" || path === "cdn/texture-wood.png.pbr.json" ? "length" : false;
  if (a === false || a === "length" || a === "x" || a === "y" || a === "z") return a;
  throw new Error("mesh: surface grain takes 'length', local 'x', 'y', 'z' or false");
}
const TINT = 0, COLOR = 1, ROUGH = 5, SURFACE = 7, GLOW = 9, PAINT = 13;

export const TEXTURES = 128;

const LEAST = 1 / 256, MOST = 2 ** (255 / 12 - 8);
const octaves = (v, what) => { if (!(v >= LEAST && v <= MOST)) throw sentence("mesh-number", new Error(`mesh: ${what} is from 1/256 to ${Math.floor(MOST)}: ${v}`)); return strengths(v); };

export const strengths = (v) => Math.round((Math.log2(v) + 8) * 12) / 255, OCTAVES = (byte) => `exp2(${byte} * 21.25 - 8.0)`, OCTAVED = (v) => `clamp((log2(${v}) + 8.0) / 21.25, 1.0 / 255.0, 1.0)`;
export const repeats = (byte) => 2 ** (byte * 21.25 - 8);
const srgb = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055), RGB = [0, 0, 0];

const told = (v) => (Object(v) === v ? "an object" : typeof v === "string" ? JSON.stringify(v) : String(v));

const stored = (to, at, l, c, h, by = 1) => {
  if (typeof l === "string" && l[0] === "#" && hex8(l, RGB)) {
    for (let i = 0; i < 3; i++) {
      const v = RGB[i] / 255;
      to[at+i] = by === 1 ? v : srgb(by * (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4));
    }
    return;
  }
  if (typeof l !== "number" || !(l + c + h === l + c + h)) throw sentence("mesh-number", new Error(`mesh: expected #rgb, #rrggbb or lightness, chroma and hue. Got [${[l, c, h].map(told).join(", ")}]`)); const r = (h * Math.PI) / 180; oklab(l, c * Math.cos(r), c * Math.sin(r), RGB); for (let i = 0; i < 3; i++) to[at + i] = srgb(by * RGB[i]);
};

const room = () => ({ P: new Float64Array(9 << 8), U: new Float64Array(6 << 8), T: new Int32Array(1 << 8), C: new Float64Array(1 << 8), B: new Int32Array(1 << 8), O: [], o: 0, N: new Float64Array(1 << 10), A: new Float64Array(1 << 10), first: new Int32Array(1 << 11), next: new Int32Array(1 << 10), slot: new Int32Array(1 << 10), V: new Float64Array(1 << 11), dyed: new Float64Array(260), K: new Float64Array(PAINT << 4), H: new Float64Array(1 << 7), F: new Int32Array(1 << 8), G: new Float64Array(1 << 8), E: new Int32Array(1 << 8), X: new Int32Array(1 << 9), ways: new Int32Array(MANY), wides: new Float64Array(MANY), nears: new Uint8Array(MANY), at: 0, n: 0 });
const ROOM = 1 << 16; let works = null, used = false, own, most = 0;

const gives = (W) => { for (const k in W) if (W[k].length) W[k].buffer?.transfer?.(0); };

function idles() { gives(works); works = own = null; }

const EACH = { T: 1, C: 1, U: 6, P: 9 }, cut = (a, n) => (a.length > n && a.buffer.transfer ? new a.constructor(a.buffer.transfer(n * a.BYTES_PER_ELEMENT)) : a);

const wide = (W, k, n) => { const a = W[k]; let l = a.length; if (l < n) { if (l) a.buffer.transfer?.(0); else l = 1; while (l < n) l *= 2; W[k] = new a.constructor(l); } return W[k]; };
const more = (a, need) => { if (a.length >= need) return a; let l = a.length || 1; while (l < need) l *= 2; const b = new a.constructor(l); if (a.length) { b.set(a); a.buffer.transfer?.(0); } return b; };



function chart(g, points, depth) {
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  for (const p of points) for (let i = 0; i < (depth == null ? 3 : 2); ++i) {
    lo[i] = Math.min(lo[i], p[i]); hi[i] = Math.max(hi[i], p[i]);
  }
  if (depth != null) { lo[2] = Math.min(0, depth); hi[2] = Math.max(0, depth); }
  const span = hi.map((h, i) => h - lo[i] || 1);
  return { put(ax, ay, az, bx, by, bz, cx, cy, cz) {
    const x = (by-ay)*(cz-az) - (bz-az)*(cy-ay);
    const y = (bz-az)*(cx-ax) - (bx-ax)*(cz-az);
    const z = (bx-ax)*(cy-ay) - (by-ay)*(cx-ax);
    const side = Math.abs(x) > Math.abs(z) && Math.abs(x) >= Math.abs(y);
    const top = !side && Math.abs(y) > Math.abs(z);
    const u = side ? 2 : 0, v = top ? 2 : 1;
    const right = side ? x < 0 : top || z >= 0, down = top && y > 0;
    const l = right ? lo[u] : hi[u], w = (right ? 1 : -1) / span[u];
    const t = down ? lo[v] : hi[v], h = (down ? 1 : -1) / span[v];
    g.put(ax,ay,az,bx,by,bz,cx,cy,cz,
      ((side ? az : ax)-l)*w, ((top ? az : ay)-t)*h,
      ((side ? bz : bx)-l)*w, ((top ? bz : by)-t)*h,
      ((side ? cz : cx)-l)*w, ((top ? cz : cy)-t)*h);
  } };
}
const ux = (p, u, hu = u) => (p.length > 3 ? p[3] ?? hu : u), uy = (p, v, hv = v) => (p.length > 3 ? p[4] ?? hv : v);

const unplaced = (what, p) => sentence("mesh-number", new Error(`mesh: ${what} is [x, y, z], three numbers: this one is [${[p[0], p[1], p[2]].map(String).join(", ")}]`));

const squared = (w) => { const u = unit(cross(Math.abs(w[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], w)); return [u, cross(w, u)]; };
const area2 = (p) => { let s = 0; for (let i = 0, n = p.length; i < n; i++) { const a = p[i], b = p[(i + 1) % n]; s += a[0] * b[1] - b[0] * a[1]; } return s; };
const turned = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
const within = (p, a, b, c) => turned(a, b, p) >= 0 && turned(b, c, p) >= 0 && turned(c, a, p) >= 0;


function triangles(rings) {
  const pts = rings.flat(), ring = (r, from) => { const ids = r.map((_, i) => from + i); return area2(r) < 0 === (from === 0) ? ids.reverse() : ids; };
  let from = 0, poly = null; const holes = [];
  for (const r of rings) { const ids = ring(r, from); if (from === 0) poly = ids; else holes.push(ids); from += r.length; }
  const X = (i) => pts[i][0];
  holes.sort((a, b) => Math.max(...b.map(X)) - Math.max(...a.map(X)));
  for (const h of holes) {
    let m = 0; for (let i = 1; i < h.length; i++) if (X(h[i]) > X(h[m])) m = i;
    const M = pts[h[m]], n = poly.length; let best = -1, bx = Infinity;
    
    for (let i = 0; i < n; i++) {
      const a = pts[poly[i]], b = pts[poly[(i + 1) % n]]; if (!(a[1] <= M[1] && b[1] >= M[1]) || a[1] === b[1]) continue;
      const x = a[0] + ((M[1] - a[1]) / (b[1] - a[1])) * (b[0] - a[0]); if (x >= M[0] && x < bx) { bx = x; best = a[1] === M[1] ? i : b[1] === M[1] ? (i + 1) % n : a[0] > b[0] ? i : (i + 1) % n; }
    }
    if (best < 0) continue;
    
    const P = pts[poly[best]], I = [bx, M[1]]; let tan = Infinity, far = Infinity;
    if (P[1] !== M[1]) for (let i = 0; i < n; i++) {
      const q = pts[poly[i]]; if (q === P || q[0] < M[0]) continue;
      if (within(q, ...(P[1] < M[1] ? [M, P, I] : [M, I, P]))) { const t = Math.abs(q[1] - M[1]) / (q[0] - M[0] || 1e-12), d = q[0] - M[0]; if (t < tan || (t === tan && d < far)) { tan = t; far = d; best = i; } }
    }
    
    for (let i = 0, V = pts[poly[best]]; i < n; i++) if (pts[poly[i]] === V) { const A = pts[poly[(i + n - 1) % n]], C = pts[poly[(i + 1) % n]], l = turned(A, V, M), r = turned(V, C, M); if (turned(A, V, C) > 0 ? l > 0 && r > 0 : l > 0 || r > 0) { best = i; break; } }
    poly.splice(best + 1, 0, ...h.slice(m), ...h.slice(0, m + 1), poly[best]);
  }
  
  const M = poly.length, out = []; if (M < 3) return out;
  const vid = new Int32Array(M), px = new Float64Array(M), py = new Float64Array(M), prev = new Int32Array(M), next = new Int32Array(M), refl = new Uint8Array(M);
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < M; i++) {
    const id = poly[i], p = pts[id], x = p[0], y = p[1];
    vid[i] = id; px[i] = x; py[i] = y; prev[i] = i === 0 ? M - 1 : i - 1; next[i] = i + 1 === M ? 0 : i + 1;
    if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y;
  }
  let rCount = 0;
  for (let i = 0; i < M; i++) {
    const a = prev[i], c = next[i];
    if ((px[i] - px[a]) * (py[c] - py[a]) - (py[i] - py[a]) * (px[c] - px[a]) <= 0) { refl[i] = 1; rCount++; }
  }
  
  const G = Math.min(32, Math.max(1, Math.ceil(Math.sqrt(rCount / 2)))), cellHead = new Int32Array(G * G).fill(-1), cNext = new Int32Array(M), inCell = new Uint8Array(M);
  const sx = maxX > minX ? (G - 1) / (maxX - minX) : 0, sy = maxY > minY ? (G - 1) / (maxY - minY) : 0;
  const addCell = (u) => {
    const gx = Math.max(0, Math.min(G - 1, ((px[u] - minX) * sx) | 0)), gy = Math.max(0, Math.min(G - 1, ((py[u] - minY) * sy) | 0)), cell = gy * G + gx;
    cNext[u] = cellHead[cell]; cellHead[cell] = u; inCell[u] = 1;
  };
  for (let i = 0; i < M; i++) if (refl[i]) addCell(i);
  const update = (u) => {
    const a = prev[u], c = next[u], was = refl[u];
    const now = (px[u] - px[a]) * (py[c] - py[a]) - (py[u] - py[a]) * (px[c] - px[a]) <= 0 ? 1 : 0;
    if (was !== now) { refl[u] = now; rCount += now ? 1 : -1; if (now && !inCell[u]) addCell(u); }
  };
  let rem = M, cur = 0, seen = 0;
  const unlink = (a, b, c) => { next[a] = c; prev[c] = a; if (refl[b]) { refl[b] = 0; rCount--; } rem--; if (rem > 2) { update(a); update(c); } };
  while (rem > 2 && seen < rem) {
    const a = prev[cur], b = cur, c = next[cur], ax = px[a], ay = py[a], bx = px[b], by = py[b], cx = px[c], cy = py[c];
    if (refl[b]) {
      if ((ax === bx && ay === by) || (bx === cx && by === cy) || (ax === cx && ay === cy)) { unlink(a, b, c); cur = c; seen = 0; }
      else { cur = c; seen++; }
      continue;
    }
    let ear = true;
    if (rCount > 0) {
      const x0 = ax < bx ? (ax < cx ? ax : cx) : (bx < cx ? bx : cx), x1 = ax > bx ? (ax > cx ? ax : cx) : (bx > cx ? bx : cx);
      const y0 = ay < by ? (ay < cy ? ay : cy) : (by < cy ? by : cy), y1 = ay > by ? (ay > cy ? ay : cy) : (by > cy ? by : cy);
      const gx0 = Math.max(0, Math.min(G - 1, ((x0 - minX) * sx) | 0)), gx1 = Math.max(0, Math.min(G - 1, ((x1 - minX) * sx) | 0));
      const gy0 = Math.max(0, Math.min(G - 1, ((y0 - minY) * sy) | 0)), gy1 = Math.max(0, Math.min(G - 1, ((y1 - minY) * sy) | 0));
      outer: for (let gy = gy0; gy <= gy1; gy++) for (let gx = gx0, row = gy * G; gx <= gx1; gx++) {
        for (let q = cellHead[row + gx]; q >= 0; q = cNext[q]) {
          if (!refl[q] || q === a || q === b || q === c) continue;
          const qx = px[q], qy = py[q];
          if (qx < x0 || qx > x1 || qy < y0 || qy > y1) continue;
          if ((qx === ax && qy === ay) || (qx === bx && qy === by)) continue;
          if ((bx - ax) * (qy - ay) - (by - ay) * (qx - ax) >= 0 && (cx - bx) * (qy - by) - (cy - by) * (qx - bx) >= 0 && (ax - cx) * (qy - cy) - (ay - cy) * (qx - cx) >= 0) { ear = false; break outer; }
        }
      }
    }
    if (ear) { out.push(vid[a], vid[b], vid[c]); unlink(a, b, c); cur = c; seen = 0; }
    else { cur = c; seen++; }
  }
  return out;
}


function inset(p, d) {
  const n = p.length, out = [];
  for (let i = 0; i < n; i++) {
    const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n], la = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, lb = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1;
    const ax = (b[1] - a[1]) / la, ay = -(b[0] - a[0]) / la, bx = (c[1] - b[1]) / lb, by = -(c[0] - b[0]) / lb, k = d / Math.max(1 + ax * bx + ay * by, 0.125);
    out.push([b[0] - (ax + bx) * k, b[1] - (ay + by) * k]);
  }
  return out;
}



let KEPT = 0, ORPHANS = 0, FIRST_ACT = 0;
function sights(W, H, i, faces, eps) {
  const F = W.F, G = W.G, fHead = W.first, pNext = W.next, orphans = W.A, x = H[3 * i], y = H[3 * i + 1], z = H[3 * i + 2], stamp = $z(W.at += $adds(1)); let E = W.E, X = W.X; if (9 * faces > E.length) { E = wide(W, "E", 9 * faces); X = wide(W, "X", 32 * faces); } const mask = (X.length >> 1) - 1; let kept = 0, edges = 0, orph = 0, firstAct = -1;
  for (let f = 0; f < faces; f++) {
    const o = 3 * f, g = 4 * f;
    if (!(G[g] * x + G[g + 1] * y + G[g + 2] * z + G[g + 3] > eps)) {
      if (kept !== f) { const q = 3 * kept, h = 4 * kept; F[q] = F[o]; F[q + 1] = F[o + 1]; F[q + 2] = F[o + 2]; G[h] = G[g]; G[h + 1] = G[g + 1]; G[h + 2] = G[g + 2]; G[h + 3] = G[g + 3]; fHead[kept] = fHead[f]; }
      if (firstAct < 0 && fHead[kept] >= 0) firstAct = kept;
      kept++; continue;
    }
    for (let p = fHead[f]; p >= 0; p = pNext[p]) orphans[orph++] = p;
    for (let k = 0; k < 3; k++) {
      const p = F[o + k], q = F[k === 2 ? o : o + k + 1];
      
      let h = (Math.imul(q, 73856093) ^ Math.imul(p, 19349663)) & mask, r = -1; for (; X[2 * h] === stamp; h = (h + 1) & mask) { const e = 3 * X[2 * h + 1]; if (E[e] === q && E[e + 1] === p) { r = e; break; } }
      if (r >= 0 && E[r + 2] >= 0) { E[r + 2] = -1; continue; }
      for (h = (Math.imul(p, 73856093) ^ Math.imul(q, 19349663)) & mask, r = -1; X[2 * h] === stamp; h = (h + 1) & mask) { const e = 3 * X[2 * h + 1]; if (E[e] === p && E[e + 1] === q) { r = e; break; } }
      if (r >= 0 && E[r + 2] >= 0) continue;
      X[2 * h] = stamp; X[2 * h + 1] = edges; E[3 * edges] = p; E[3 * edges + 1] = q; E[3 * edges + 2] = i; edges++;
    }
  }
  KEPT = kept; ORPHANS = orph; FIRST_ACT = firstAct < 0 ? kept : firstAct; return edges;
}
function rimmed(W, H, edges, faces, mx, my, mz) {
  const E = W.E; let F = W.F, G = W.G, fHead = W.first;
  for (let e = 0; e < 3 * edges; e += 3) {
    const a = E[e], b = E[e + 1], c = E[e + 2]; if (c < 0) continue;
    const x = H[3 * a], y = H[3 * a + 1], z = H[3 * a + 2], px = H[3 * b] - x, py = H[3 * b + 1] - y, pz = H[3 * b + 2] - z, qx = H[3 * c] - x, qy = H[3 * c + 1] - y, qz = H[3 * c + 2] - z;
    const X1 = py * qz - pz * qy, Y1 = pz * qx - px * qz, Z1 = px * qy - py * qx, turn = X1 * (x - mx) + Y1 * (y - my) + Z1 * (z - mz) < 0, o = 3 * faces, g = 4 * faces;
    if (o + 3 > F.length || g + 4 > G.length || faces >= fHead.length) { F = W.F = more(F, o + 3); G = W.G = more(G, g + 4); fHead = W.first = more(fHead, faces + 1); }
    F[o] = a; F[o + 1] = turn ? c : b; F[o + 2] = turn ? b : c; fHead[faces] = -1;
    const len = Math.sqrt(X1 * X1 + Y1 * Y1 + Z1 * Z1);
    if (len > 0) { const inv = (turn ? -1 : 1) / len, nx = X1 * inv, ny = Y1 * inv, nz = Z1 * inv; G[g] = nx; G[g + 1] = ny; G[g + 2] = nz; G[g + 3] = -(nx * x + ny * y + nz * z); }
    else { G[g] = G[g + 1] = G[g + 2] = G[g + 3] = 0; }
    faces++;
  }
  return faces;
}
function hulled(W, n) {
  const H = W.H, many = 3 * n; if (n < 4) return 0;
  
  wide(W, "F", 6 * n); wide(W, "G", 8 * n); wide(W, "E", 18 * n); wide(W, "X", 64 * n); wide(W, "first", 2 * n); wide(W, "next", n); wide(W, "A", n);
  let size = -Infinity, i1 = -1, i2 = -1, i3 = -1, most = 0;
  for (let a = 0; a < 3; a++) { let lo = Infinity, hi = -Infinity; for (let i = a; i < many; i += 3) { lo = Math.min(lo, H[i]); hi = Math.max(hi, H[i]); } size = Math.max(size, hi - lo); }
  const eps = size * 1e-9, x0 = H[0], y0 = H[1], z0 = H[2];
  for (let i = 0; i < many; i += 3) { const x = H[i] - x0, y = H[i + 1] - y0, z = H[i + 2] - z0, s = x * x + y * y + z * z; if (s > most) { most = s; i1 = i; } }
  if (i1 < 0) return 0;
  let ux = H[i1] - x0, uy = H[i1 + 1] - y0, uz = H[i1 + 2] - z0, l = Math.hypot(ux, uy, uz) || 1; const dx = ux / l, dy = uy / l, dz = uz / l;
  most = 0; for (let i = 0; i < many; i += 3) { const x = H[i] - x0, y = H[i + 1] - y0, z = H[i + 2] - z0, a = y * dz - z * dy, b = z * dx - x * dz, c = x * dy - y * dx, s = a * a + b * b + c * c; if (s > most) { most = s; i2 = i; } }
  if (i2 < 0) return 0;
  const vx = H[i2] - x0, vy = H[i2 + 1] - y0, vz = H[i2 + 2] - z0; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
  most = 0; for (let i = 0; i < many; i += 3) { const s = Math.abs((H[i] - x0) * nx + (H[i + 1] - y0) * ny + (H[i + 2] - z0) * nz); if (s > most) { most = s; i3 = i; } }
  if (i3 < 0 || most <= eps) return 0;
  const mx = (x0 + H[i1] + H[i2] + H[i3]) / 4, my = (y0 + H[i1 + 1] + H[i2 + 1] + H[i3 + 1]) / 4, mz = (z0 + H[i1 + 2] + H[i2 + 2] + H[i3 + 2]) / 4;
  const E = W.E; i1 /= 3; i2 /= 3; i3 /= 3;
  E[0] = E[3] = E[6] = 0; E[1] = E[4] = E[9] = i1; E[2] = E[7] = E[10] = i2; E[5] = E[8] = E[11] = i3;
  let faces = rimmed(W, H, 4, 0, mx, my, mz);
  let G = W.G, fHead = W.first, pNext = W.next, orphans = W.A;
  for (let i = 1; i < n; i++) {
    if (i === i1 || i === i2 || i === i3) continue;
    const px = H[3 * i], py = H[3 * i + 1], pz = H[3 * i + 2]; let bestF = -1, bestD = eps;
    for (let f = 0; f < 4; f++) { const g = 4 * f, d = G[g] * px + G[g + 1] * py + G[g + 2] * pz + G[g + 3]; if (d > bestD) { bestD = d; bestF = f; } }
    if (bestF >= 0) { pNext[i] = fHead[bestF]; fHead[bestF] = i; }
  }
  for (let f = 0; f < faces; ) {
    const head = fHead[f]; if (head < 0) { f++; continue; }
    const g = 4 * f, gx = G[g], gy = G[g + 1], gz = G[g + 2], gd = G[g + 3]; let best = head, bestD = -Infinity;
    for (let p = head; p >= 0; p = pNext[p]) { const d = gx * H[3 * p] + gy * H[3 * p + 1] + gz * H[3 * p + 2] + gd; if (d > bestD) { bestD = d; best = p; } }
    const edges = sights(W, H, best, faces, eps), prev = KEPT;
    if (edges === 0) { fHead[f] = -1; f++; continue; }
    faces = rimmed(W, H, edges, prev, mx, my, mz); G = W.G; fHead = W.first;
    for (let k = 0; k < ORPHANS; k++) {
      const q = orphans[k]; if (q === best) continue;
      const px = H[3 * q], py = H[3 * q + 1], pz = H[3 * q + 2]; let bestF = -1, bestD = eps;
      for (let nf = prev; nf < faces; nf++) { const ng = 4 * nf, d = G[ng] * px + G[ng + 1] * py + G[ng + 2] * pz + G[ng + 3]; if (d > bestD) { bestD = d; bestF = nf; } }
      if (bestF >= 0) { pNext[q] = fHead[bestF]; fHead[bestF] = q; }
    }
    f = FIRST_ACT;
  }
  return faces;
}
const way = (M, i, j) => M[i] * M[j] + M[i + 1] * M[j + 1] + M[i + 2] * M[j + 2], boxes = (M) => { const x = way(M, 0, 0), y = way(M, 3, 3), z = way(M, 6, 6), a = way(M, 0, 3), b = way(M, 0, 6), c = way(M, 3, 6); return !(a * a * z + b * b * y + c * c * x < 1e-18 * x * y * z) ? 0 : Math.abs(x - y) + Math.abs(y - z) < 1e-9 * x ? 2 : 1; };
const FACED = [], corners = (H, on, e, ax, ay, az, bx, by, bz) => { for (let c = 0, o = 0; c < 8; c++) for (let k = 0; k < on; k++, o += 3) { const x = k === 0 ? 0 : e, y = k === 1 ? 0 : e, z = k === 2 ? 0 : e; H[o] = c & 1 ? bx - x : ax + x; H[o + 1] = c & 2 ? by - y : ay + y; H[o + 2] = c & 4 ? bz - z : az + z; } };

function angled(P, A, t) {
  const o = 9 * t, ax = P[o + 3] - P[o], ay = P[o + 4] - P[o + 1], az = P[o + 5] - P[o + 2], bx = P[o + 6] - P[o + 3], by = P[o + 7] - P[o + 4], bz = P[o + 8] - P[o + 5], cx = P[o] - P[o + 6], cy = P[o + 1] - P[o + 7], cz = P[o + 2] - P[o + 8];
  const x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, l = Math.sqrt(x * x + y * y + z * z);
  const a = (A[3 * t] = Math.atan2(l, -(ax * cx + ay * cy + az * cz))), b = (A[3 * t + 1] = Math.atan2(l, -(bx * ax + by * ay + bz * az))); A[3 * t + 2] = Math.PI - a - b;
}




const STRIDE = 48, strides = (f, n, v, ...a) => { for (let t = 0; t < n; t += STRIDE) v = f(t, Math.min(n, t + STRIDE), v, ...a); return v; };
const MANY = 8, ALIKE = 1e-9, NIL = ALIKE * ALIKE;
const normal = (V, o, N, u) => { V[o] = N[u]; V[o + 1] = N[u + 1]; V[o + 2] = N[u + 2]; };
function meets(R, f, q) {
  const { N, C, next, slot, ways: WAYS } = R; let x = 0, y = 0, z = 0, sharp = -1, soft = 1, ways = 0, count = 0;
  for (let d = f; d >= 0; d = next[d], count++) {
    const u = d - d % 3, v = u / 3, ux = N[u], uy = N[u + 1], uz = N[u + 2], c = C[v]; x += ux; y += uy; z += uz; if (c > sharp) sharp = c; if (c < soft) soft = c;
    if (ways > MANY) continue; let k = 0; for (; k < ways; k++) { const w = WAYS[k]; if (Math.abs(N[w] - ux) < ALIKE && Math.abs(N[w + 1] - uy) < ALIKE && Math.abs(N[w + 2] - uz) < ALIKE) break; }
    if (k === ways && ways++ < MANY) WAYS[k] = u; slot[d] = q + k;
  }
  const split = ways > MANY || sharp !== soft, V = R.V = more(R.V, 3 * (q + (split && ways !== 1 ? count : ways)));
  if (ways === 1) { normal(V, 3 * q, N, WAYS[0]); return q + 1; }
  const long = x * x + y * y + z * z, least = Math.sqrt(((1 + sharp) / 2) * long); let near = long > 0; for (let d = f; near && d >= 0; d = next[d]) { const u = d - d % 3; near = N[u] * x + N[u + 1] * y + N[u + 2] * z >= least; }
  if (near) return nears(R, f, q);
  if (!split) return shares(R, f, q, ways, sharp);
  for (let e = f; e >= 0; e = next[e]) { each(R, f, e, q); slot[e] = q++; }
  return q;
}
function nears(R, f, q) {
  const { P, N, A, next, slot, V } = R; let x = 0, y = 0, z = 0; for (let d = f; d >= 0; d = next[d]) { const u = d - d % 3; if (A[d] === 0) angled(P, A, u / 3); x += N[u] * A[d]; y += N[u + 1] * A[d]; z += N[u + 2] * A[d]; slot[d] = q; }
  aim(V, 3 * q, x, y, z); return q + 1;
}
function aim(V, o, x, y, z) {
  const l = Math.sqrt(x * x + y * y + z * z); if (!(l > 0)) return false;
  V[o] = x / l; V[o + 1] = y / l; V[o + 2] = z / l; return true;
}
function each(R, f, e, q) {
  const { P, N, C, A, next, V } = R, t = e - e % 3, nx = N[t], ny = N[t + 1], nz = N[t + 2], sharp = C[t / 3]; let x = 0, y = 0, z = 0;
  for (let d = f; d >= 0; d = next[d]) { const u = d - d % 3, v = u / 3, w = N[u] * nx + N[u + 1] * ny + N[u + 2] * nz; if (w >= Math.max(sharp, C[v]) - 1e-6) { if (A[d] === 0) angled(P, A, v); x += N[u] * A[d]; y += N[u + 1] * A[d]; z += N[u + 2] * A[d]; } }
  if (!aim(V, 3 * q, x, y, z)) normal(V, 3 * q, N, t);
}
function shares(R, f, q, ways, sharp) {
  const { P, N, A, next, slot, V, ways: WAYS, wides: WIDE, nears: NEAR } = R; let shared = false; for (let i = 0; i < ways; i++) { const u = WAYS[i]; WIDE[i] = 0; NEAR[i] = 1 << i; for (let j = 0; j < i; j++) { const v = WAYS[j]; if (N[u] * N[v] + N[u + 1] * N[v + 1] + N[u + 2] * N[v + 2] >= sharp - 1e-6) { NEAR[i] |= 1 << j; NEAR[j] |= 1 << i; shared = true; } } }
  if (shared) for (let d = f; d >= 0; d = next[d]) { if (A[d] === 0) angled(P, A, (d - d % 3) / 3); WIDE[slot[d] - q] += A[d]; }
  for (let i = 0, ok = 0; i < ways; i++) {
    const o = 3 * (q + i), u = WAYS[i], m = NEAR[i]; let r = 0; normal(V, o, N, u); if (!shared) continue;
    while (NEAR[r] !== m) r++;
    
    
    if (r < i) {
      if ((ok >> r) & 1) for (let d = f; d >= 0; d = next[d]) if (slot[d] === q + i) slot[d] = q + r;
      continue;
    }
    let x = 0, y = 0, z = 0; for (let j = 0; j < ways; j++) { const v = WAYS[j], w = ((m >> j) & 1) * WIDE[j]; x += N[v] * w; y += N[v + 1] * w; z += N[v + 2] * w; }
    if (aim(V, o, x, y, z)) ok |= 1 << i;
  }
  return q + ways;
}


const point = (x) => Math.floor(x * WELD + 0.5);
function tabled(t, n, _, theirs, P, T, C, O, first, next, slot) {
  for (; t < n; t++) if (Math.abs(C[t]) <= 1 && O[T[t]] === theirs) for (let c = 3 * t; c < 3 * t + 3; c++) {
    const x = point(P[3 * c]), y = point(P[3 * c + 1]), z = point(P[3 * c + 2]);
    let h = x ^ (y << 19 | y >>> 13) ^ (z << 9 | z >>> 23); h = Math.imul(h ^ (h >>> 15), 739982445); h = (h ^ (h >>> 12)) - 1;
    let f; while ((f = first[(h = (h + 1) & (first.length - 1))]) >= 0 && ((point(P[3 * f]) | 0) !== x || (point(P[3 * f + 1]) | 0) !== y || (point(P[3 * f + 2]) | 0) !== z));
    if (f < 0) { if (theirs) continue; first[h] = c; next[c] = -1; slot[c] = ~c; }
    else { const a = ~slot[f]; if (a < c) { next[c] = a; slot[f] = ~c; } else { let d = a; while (next[d] > c) d = next[d]; next[c] = next[d]; next[d] = c; } }
  }
}
function faces(t, n, from, P, T, C, K, N, W, bare, all, O, m, area) {
  let theirs = from;
  for (; t < n; t++) {
    const o = 9 * t, ax = P[o + 3] - P[o], ay = P[o + 4] - P[o + 1], az = P[o + 5] - P[o + 2], bx = P[o + 6] - P[o + 3], by = P[o + 7] - P[o + 4], bz = P[o + 8] - P[o + 5];
    const x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, l = Math.sqrt(x * x + y * y + z * z);
    
    if (bare || !(l > 0 && l < Infinity)) { const is = l > 0 && l < Infinity ? !O[T[t]] : l !== 0; if (!bare) { N[3 * t] = N[3 * t + 1] = N[3 * t + 2] = 0; C[t] = 2; } if (!all) { if (is) for (let v = o; v < o + 9; v += 3) m.vertex(P[v], P[v + 1], P[v + 2]); } else if (!is) { all(P, from, o); from = o + 9; } continue; }
    const k = T[t] * PAINT, s = K[k + SURFACE]; theirs += O[T[t]]; W[256] += l * K[k + COLOR]; W[257] += l * K[k + COLOR + 1]; W[258] += l * K[k + COLOR + 2]; W[259] += l; if (s) W[Math.round(s * 255)] += l;
    if (area && K[k + COLOR + 3] === 1) area[t] = l / 2;
    
    N[3 * t] = x / l + 0; N[3 * t + 1] = y / l + 0; N[3 * t + 2] = z / l + 0;
  }
  return bare ? from : theirs;
}

function emits(t, n, j, R, P, U, T, C, K, N, B, next, slot, Y, O, M, Z, light) {
  for (let was = -1; t < n; t++) {
    const nx = N[3 * t], ny = N[3 * t + 1], nz = N[3 * t + 2], p = T[t], o = p * PAINT, sharp = C[t]; if (!(nx || ny || nz) || O[p]) continue;
    if (Y && o !== was) for (let q = (was = o, 0); q < PAINT; q++) Y[6 + q] = K[o + q];
    for (let c = 3 * t; c < 3 * t + 3; c++) {
      let x = nx, y = ny, z = nz, g, prior; const u = U[2 * c], v = U[2 * c + 1];
      const px = P[3 * c], py = P[3 * c + 1], pz = P[3 * c + 2];
      if (sharp <= 1) {
        let s = slot[c];
        if (~s >= c) {
          let b = B[t]; for (let d = ~s; b && d >= 0; d = next[d]) { if (B[(d - d % 3) / 3] !== b) b = 0; slot[d] = ~c; }
          if (!b) j = meets(R, ~s, j);
          s = slot[c];
        }
        if (s >= 0) { const V = R.V, o = 3 * s; x = V[o]; y = V[o + 1]; z = V[o + 2]; } else { s = (~s + (x * 9 ^ y * 81 ^ z * 729)) & (Z.length - 1); if (x * x < NIL) x = 0; if (y * y < NIL) y = 0; if (z * z < NIL) z = 0; }
        if (Y) { const d = Z[s], e = d - (d % 3); Z[s] = c;
        if (d >= 0 && p === T[e / 3] && px === P[3 * d] && py === P[3 * d + 1] && pz === P[3 * d + 2] && Object.is(u, U[2 * d]) && Object.is(v, U[2 * d + 1]) && u + v === u + v && (slot[c] >= 0 || (nx === N[e] && ny === N[e + 1] && nz === N[e + 2]))) g = slot[prior = d]; }
      }
      const gain = !light ? 1 : prior === undefined ? light.gain(px, py, pz, x, y, z) : R.A[prior];
      if (Y && light) { light.face[c % 3] = gain; Y[7] = gain * K[o + 1]; Y[8] = gain * K[o + 2]; Y[9] = gain * K[o + 3]; }
      if (Y) { Y[0] = px; Y[1] = py; Y[2] = pz; Y[3] = x; Y[4] = y; Y[5] = z; Y[19] = u; Y[20] = v; slot[c] = Y.p(21, g); }
      else M.vertex(px, py, pz, x, y, z, K[o], gain * K[o + 1], gain * K[o + 2], gain * K[o + 3], K[o + 4], K[o + 5], K[o + 6], K[o + 7], K[o + 8], K[o + 9], K[o + 10], K[o + 11], K[o + 12], u, v);
    }
    
    if (Y && light) R.A.set(light.face, 3 * t);
  }
  return j;
}

const swatch = new Float64Array(PAINT), bits = new Uint32Array(swatch.buffer);



function fibers(g, x, y, z, box) {
  const id = Math.round(g.now[SURFACE] * 255), M = g.M;
  const grain = g.grains[id < TEXTURES ? id - 1 : g.names.indexOf(g.shown[id - TEXTURES]?.surface)];
  if (!grain) return;
  if (grain !== "length") { x = +(grain === "x"); y = +(grain === "y"); z = +(grain === "z"); }
  else if (box) {
    if (M[12]) {
      x *= Math.hypot(M[0], M[1], M[2]);
      y *= Math.hypot(M[3], M[4], M[5]);
      z *= Math.hypot(M[6], M[7], M[8]);
    }
    const longest = Math.max(x, y, z);
    x = +(x === longest); y = +(y === longest); z = +(z === longest);
    if (x+y+z !== 1) return;
  }
  const a = M[0]*x + M[3]*y + M[6]*z, b = M[1]*x + M[4]*y + M[7]*z, c = M[2]*x + M[5]*y + M[8]*z;
  const largest = Math.max(Math.abs(a), Math.abs(b), Math.abs(c));
  if (!largest) return;
  const k = 2 / (Math.abs(a) === largest ? a : Math.abs(b) === largest ? b : c);
  const axis = Math.abs(Math.round(a*k) + 5*Math.round(b*k) + 25*Math.round(c*k));
  if (axis === 10) return; 
  const row = g.row;
  g.row = -1; fits(g, axis / 127);
  return row;
}
const fits = (g, grain) => {
  const W = g.W, n = W.n; if (n === W.T.length) { const l = Math.min(4 * n, (most = Math.max(most, 2 * n))); W.P = more(W.P, 9 * l); W.U = more(W.U, 6 * l); W.T = more(W.T, l); W.C = more(W.C, l); }
  if (g.row >= 0) return;
  
  
  swatch.set(g.now);
  if (grain) swatch[TINT] = swatch[TINT] ? 1-grain : grain;
  let h = 0;
  for (let i = 0; i < bits.length; i++) h = Math.imul(h ^ bits[i], 16777619);
  const saved = g.paints.get(h);
  if (saved !== undefined) {
    let i = 0;
    while (i < PAINT && Object.is(g.K[saved + i], swatch[i])) i++;
    if (i === PAINT) { g.row = saved / PAINT; return; }
  }
  const k = g.k;
  (g.K = more(g.K, (g.k = k + PAINT))).set(swatch, k);
  g.paints.set(h, k); g.row = k / PAINT;
};



function tubeEnd(Q, M, step, i, last, px) {
  if (px === Infinity) return i+1;
  const limit = 16 / (px*px); 
  let bend = 0;
  for (let j=i+1; j<last; j++) {
    const span = j+1-i, max = limit/(span*span*span*span);
    if (bend > max) return j;
    for (let q=j*step, end=q+step; q<end; q+=5) {
      const x = Q[q-step] - 2*Q[q] + Q[q+step];
      const y = Q[q-step+1] - 2*Q[q+1] + Q[q+step+1];
      const z = Q[q-step+2] - 2*Q[q+2] + Q[q+step+2];
      const a = M[0]*x+M[3]*y+M[6]*z, b = M[1]*x+M[4]*y+M[7]*z, c = M[2]*x+M[5]*y+M[8]*z;
      bend = Math.max(bend, a*a+b*b+c*c);
      if (!(bend <= max)) return j;
    }
  }
  return last;
}
class Builder {
  constructor(W, surfaces, textures, across) {
    this.names = surfaces ? Object.keys(surfaces) : null; this.pictures = textures ? Object.keys(textures) : null; const sets = this.worn = Object.values(surfaces ?? {});
    for (let i = 0; i < sets.length; i++) { const axis = grainOf(sets[i]); if (axis) (this.grains ??= [])[i] = axis; }
    this.shown = Object.values(textures ?? {}); this.across = across;
    
    this.M = UNIT.slice(); this.kept = []; this.plainR = 1; this.plainM = 0;
    
    this.W = W; this.was = {}; this.K = W.K; this.paints = new Map(); this.n = this.k = 0;
    this.now = [1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]; this.row = -1; this.cos = undefined; W.curved = 0;
  }
  get n() { return this.W.n; }
  set n(v) { this.W.n = v; }
  
  color(l, c = 0, h = 0) { const p = this.now; if (Array.isArray(l)) [l, c = 0, h = 0] = l; if (l == null) { p[TINT] = p[COLOR] = p[COLOR + 1] = p[COLOR + 2] = 1; } else { p[TINT] = 0; stored(p, COLOR, l, c, h); } this.row = -1; return this; }
  opacity(v) { this.now[COLOR + 3] = Math.min(Math.max(v, 0), 1); this.row = -1; return this; }
  mapped() {
    const n = Math.round(this.now[SURFACE] * 255);
    return n > 0 && (n < TEXTURES || this.shown[n - TEXTURES]?.surface != null);
  }
  
  finish(k, v) {
    v = Math.min(Math.max(v, 0), 1);
    this.now[k] = this.mapped() ? (254 * v + 1) / 255 : v;
    this.row = -1; return this;
  }
  roughness(v) { return this.finish(ROUGH, v); }
  metalness(v) { return this.finish(ROUGH + 1, v); }
  emissive(l, c, h = 0, strength = 1) { const p = this.now; if (typeof l === "string") strength = c ?? 1; else if (Array.isArray(l)) { strength = c ?? 1; [l, c, h = 0] = l; } c ??= 0; if (l == null || strength === 0) p[GLOW + 3] = 0; else { const low = strength > 0 && strength < LEAST; stored(p, GLOW, l, c, h, low ? strength / LEAST : 1); p[GLOW + 3] = Math.max(octaves(low ? LEAST : strength, "a glow's strength"), 1 / 255); } this.row = -1; return this; }
  surface(name, meters = 1) { if (this.wears(this.names, name, 1, "surfaces")) this.now[SURFACE + 1] = octaves(meters, "a surface's repeat in meters"); return this; }
  texture(name, layer = 0) {
    const id = this.wears(this.pictures, name, TEXTURES, "textures");
    
    
    if (layer !== 0) {
      const t = this.shown[id - TEXTURES], size = t?.size, cell = t?.cell;
      const count = cell ? (size ? Math.floor(size[0] / cell[0]) * Math.floor(size[1] / cell[1]) : $within("source" , t) ? 256 : 0) :
        Array.isArray(t?.source) ? t.source.length : t?.dimension === "2d-array" ? size?.[2] ?? ($within("source" , t) ? 256 : 0) : 1;
      if (!Number.isSafeInteger(count) || count < 1) throw sentence("mesh-number", new Error(`mesh: to select a layer of ${told(name)}, give its size as ${cell ? "[sheet width, sheet height]" : "[width, height, layers]"}`));
      const last = Math.min(255, count - 1);
      if (!Number.isInteger(layer) || layer < 0 || layer > last) throw sentence("mesh-number", new Error(`mesh: ${told(name)} takes an integer layer from 0 to ${last}, got ${told(layer)}`));
    }
    this.now[SURFACE + 1] = layer / 255;
    return this;
  }
  wears(names, name, from, what) {
    const p = this.now, i = names ? names.indexOf(name) : -1; this.row = -1;
    if (name != null && i < 0) { const e = new Error(`mesh: ${told(name)} is no name of the ${what} build was handed (${names ? names.join(", ") : "none"})`); throw names ? sentence("mesh-unnamed", e) : sentence("mesh-unhanded", e); }
    
    const mapped = this.mapped();
    if (name != null && (from === 1 || this.shown[i]?.surface != null)) {
      if (!mapped) { this.plainR = p[ROUGH]; this.plainM = p[ROUGH + 1]; }
      p[ROUGH] = p[ROUGH + 1] = 0;
    } else if (mapped) { p[ROUGH] = this.plainR; p[ROUGH + 1] = this.plainM; }
    const id = name == null ? 0 : from + i; p[SURFACE] = id / 255; return id;
  }
  smooth(angle = Math.PI) { this.cos = Math.cos(Math.min(Math.max(angle, 0), Math.PI)); return this; }
  flat() { this.cos = 2; return this; }
  
  save() { this.kept.push([this.M.slice(), this.now.slice(), this.row, this.cos, this.plainR, this.plainM]); return this; }
  restore() { const is = this.kept.pop(); if (is) [this.M, this.now, this.row, this.cos, this.plainR, this.plainM] = is; return this; }
  translate(x, y = 0, z = 0) { const M = this.M; if (typeof x === "object") [x, y, z] = x; for (let i = 0; i < 3; i++) M[9 + i] += M[i] * x + M[3 + i] * y + M[6 + i] * z; return this; }
  scale(x, y = x, z = x) { const M = this.M; if (typeof x === "object") [x, y, z] = x; if (x !== y || y !== z) M[12] = 1; for (let i = 0; i < 3; i++) { M[i] *= x; M[3 + i] *= y; M[6 + i] *= z; } return this; }
  
  rotate(x, y = 0, z = 0) {
    const M = this.M; if (typeof x === "object") [x, y, z] = x;
    multiply(M, M.slice(), angles(x, y, z));
    return this;
  }
  det() { return determinant(this.M); }
  
  
  
  
  
  
  density() {
    if (this.across === Infinity) return Infinity;
    const H = this.extent ??= [0.5, 0.5, 0.5, 0], P = this.P, end = 9*this.n;
    let x = H[0], y = H[1], z = H[2], o = H[3];
    if (o > end) { o = 0; x = y = z = 0.5; }
    for (; o < end; o+=3) {
      x = Math.max(x, Math.abs(P[o]));
      y = Math.max(y, Math.abs(P[o+1]));
      z = Math.max(z, Math.abs(P[o+2]));
    }
    H[0] = x; H[1] = y; H[2] = z; H[3] = end;
    return this.across / (2*Math.sqrt(x*x + y*y + z*z));
  }
  px(length, plane) {
    if (this.across === Infinity) return length * Infinity || 0;
    
    
    let M = this.M;
    if (plane && M[12]) multiply(M = [], this.M, [...plane[0], ...plane[1], 0, 0, 0]);
    return length * stretch(M) * this.density() || 0;
  }
  sides(radius, most = SIDES, plane) { return Math.max(3, Math.min(Math.round(most), Math.ceil(Math.PI / Math.acos(Math.max(-1, 1 - 0.5 / this.px(radius, plane)))))); }
  eased(n, most, run) { const was = this.cos, c = was ?? AUTO; if (n < most && c <= 1) this.cos = Math.min(c, Math.cos(Math.min((Math.acos(c) * most) / n, EASE))); run(); this.cos = was; }
  
  
  tri(a, b, c) { this.put(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], ux(a, 0), uy(a, 1), ux(b, 1), uy(b, 1), ux(c, 1), uy(c, 0)); return this; }
  quad(a, b, c, d) {
    const ax = a[0], ay = a[1], az = a[2], bx = b[0], by = b[1], bz = b[2], cx = c[0], cy = c[1], cz = c[2], dx = d[0], dy = d[1], dz = d[2];
    this.put(ax, ay, az, bx, by, bz, cx, cy, cz, ux(a, 0), uy(a, 1), ux(b, 1), uy(b, 1), ux(c, 1), uy(c, 0));
    this.put(ax, ay, az, cx, cy, cz, dx, dy, dz, ux(a, 0), uy(a, 1), ux(c, 1, 1), uy(c, 0, 1), ux(d, 0, 1), uy(d, 0, 0));
    return this;
  }
  
  put(ax, ay, az, bx, by, bz, cx, cy, cz, au, av, bu, bv, cu, cv) {
    const sum = ax + ay + az + bx + by + bz + cx + cy + cz; if (sum !== sum) throw unplaced("a face's point", [[ax, ay, az], [bx, by, bz], [cx, cy, cz]].find((p) => !p.every(Number.isFinite)));
    const W = this.W; if (W.n === W.T.length || this.row < 0) fits(this);
    const P = W.P, U = W.U, M = this.M, t = ($z(W.n += $adds(1)) - 1), o = 9 * t, u = 6 * t, a = M[0], b = M[1], c = M[2], d = M[3], e = M[4], f = M[5], g = M[6], h = M[7], i = M[8], x = M[9], y = M[10], z = M[11];
    W.T[t] = this.row; W.C[t] = this.cos ?? AUTO;
    const flip = a * (e * i - f * h) - d * (b * i - c * h) + g * (b * f - c * e) < 0, q = flip ? 6 : 3, r = flip ? 3 : 6, v = flip ? 4 : 2, w = flip ? 2 : 4;
    P[o] = a * ax + d * ay + g * az + x; P[o + 1] = b * ax + e * ay + h * az + y; P[o + 2] = c * ax + f * ay + i * az + z; U[u] = au; U[u + 1] = av;
    P[o + q] = a * bx + d * by + g * bz + x; P[o + q + 1] = b * bx + e * by + h * bz + y; P[o + q + 2] = c * bx + f * by + i * bz + z; U[u + v] = bu; U[u + v + 1] = bv;
    P[o + r] = a * cx + d * cy + g * cz + x; P[o + r + 1] = b * cx + e * cy + h * cz + y; P[o + r + 2] = c * cx + f * cy + i * cz + z; U[u + w] = cu; U[u + w + 1] = cv;
  }
  
  
  box(min, max, bevel = 0) {
    const ax = Math.min(min[0], max[0]), ay = Math.min(min[1], max[1]), az = Math.min(min[2], max[2]), bx = Math.max(min[0], max[0]), by = Math.max(min[1], max[1]), bz = Math.max(min[2], max[2]), dx = bx - ax, dy = by - ay, dz = bz - az;
    const e = bevel > 0 && this.px(bevel) >= 1 ? Math.max(0, Math.min(bevel, dx * 0.45, dy * 0.45, dz * 0.45)) : 0, W = this.W, H = W.H, on = e > 0 ? 3 : 1, p = this.now; let F;
    if ((this.cos ?? AUTO) > 0.82 && (this.bare ? !this.M[12] : boxes(this.M) > on >> 1) && p[COLOR + 3] === 1 && Math.min(dx, dy, dz) > 1e-6 * (dx + dy + dz)) F = FACED[on] ??= (corners(H, on, 0.25, 0, 0, 0, 1, 1, 1), F = 3 * hulled(W, 8 * on), W.F.slice(0, F));
    const row = this.grains && this.put === Builder.prototype.put ? fibers(this, dx, dy, dz, true) : undefined;
    corners(H, on, e, ax, ay, az, bx, by, bz); const n = F ? F.length : 3 * hulled(W, 8 * on), face = p[SURFACE] < 0.5 ? this : chart(this, [min,max]); F ??= W.F;
    for (let k = 0; k < n; k += 3) { const a = 3 * F[k], b = 3 * F[k + 1], c = 3 * F[k + 2]; face.put(H[a], H[a + 1], H[a + 2], H[b], H[b + 1], H[b + 2], H[c], H[c + 1], H[c + 2], 0, 0, 0, 0, 0, 0); }
    if (row !== undefined) this.row = row;
    if (F !== W.F) { for (let k = 0; k < 9; k++) if (W.O[k] !== (W.O[k] = this.M[k])) W.o = 0; (W.B = more(W.B, W.n)).fill((W.o ||= $z(W.at += $adds(1))), W.n - n / 3, W.n); }
    return this;
  }
  
  lay3(Q, a, b, c) { this.put(Q[a], Q[a + 1], Q[a + 2], Q[b], Q[b + 1], Q[b + 2], Q[c], Q[c + 1], Q[c + 2], Q[a + 3], Q[a + 4], Q[b + 3], Q[b + 4], Q[c + 3], Q[c + 4]); }
  lay4(Q, a, b, c, d) { this.lay3(Q, a, b, c); this.lay3(Q, a, c, d); }
  turn(o, w, profile, segments, loop, lids, round) {
    const S = squared(w), u = S[0], v = S[1], line = loop ? [...profile, profile[0]] : profile, m = line.length; let most = -Infinity; for (let i = 0; i < m; i++) most = Math.max(most, Math.abs(line[i][0])); const n = this.sides(most, segments, S);
    if (most !== most) throw sentence("mesh-number", new Error(`mesh: this radius is one number, and it comes to ${line.find((p) => isNaN(p[0]))[0]}: an oval is g.scale(x, y, z) ahead of it`));
    
    const Q = wide(this.W, "H", 5 * (n + 1) * m), ox = o[0], oy = o[1], oz = o[2], wx = w[0], wy = w[1], wz = w[2], stride = 5 * m;
    
    
    const R = this.W, first = R.curved, det = round && this.cos === undefined && !this.bare && this.put === Builder.prototype.put && determinant(this.M);
    const T = det && cofactors(this.M); 
    if (T) {
      if (det < 0) for (let i = 0; i < 9; i++) T[i] = -T[i];
      R.V = more(R.V, 3 * (R.curved += m * (n + 1)));
      R.slot = more(R.slot, 3 * (R.n + 2 * n * (m - 1)));
    }
    const lay = (a, b, c) => {
      this.lay3(Q, a, b, c);
      if (!T) return;
      const t = R.n - 1;
      R.C[t] = -2; 
      R.slot[3*t] = first + a/5;
      R.slot[3*t+1] = first + (det < 0 ? c : b)/5;
      R.slot[3*t+2] = first + (det < 0 ? b : c)/5;
    };
    for (let k = 0, q = 0; k <= n; k++) {
      const a = ((k % n) / n) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), x = u[0] * c + v[0] * s, y = u[1] * c + v[1] * s, z = u[2] * c + v[2] * s, uk = k / n;
      for (let i = 0; i < m; i++, q += 5) { const p = line[i], r = p[0], h = p[1]; Q[q] = ox + wx * h + x * r; Q[q + 1] = oy + wy * h + y * r; Q[q + 2] = oz + wz * h + z * r; Q[q + 3] = uk; Q[q + 4] = p[2] ?? 1 - i / (m - 1);
        if (T) {
          const a = r - round.radius, b = h - (2*i >= m ? round.length : 0);
          const dx = x*a + wx*b, dy = y*a + wy*b, dz = z*a + wz*b;
          aim(R.V, 3*(first+q/5), T[0]*dx+T[3]*dy+T[6]*dz, T[1]*dx+T[4]*dy+T[7]*dz, T[2]*dx+T[5]*dy+T[8]*dz);
        }
      }
      
      if (lids) {
        const a = q - stride;
        Q[a+3] = Q[a+4] = Q[a+28] = Q[a+29] = .5;
        Q[a+8] = Q[a+23] = .5 + .5*s; Q[a+9] = .5 - .5*c; Q[a+24] = .5 + .5*c;
      }
    }
    const row = this.grains && !loop && !round && this.put === Builder.prototype.put ? fibers(this, wx, wy, wz, false) : undefined;
    
    this.eased(n, Math.round(segments), () => { for (let i = 0; i < m - 1; i += lids ? 2 : 1) for (let k = 0; k < n; k++) { const a = k * stride + 5 * i, b = a + stride, c = b + 5, d = a + 5; if (Q[a] !== Q[b] || Q[a + 1] !== Q[b + 1] || Q[a + 2] !== Q[b + 2]) lay(a, b, c); if (Q[d] !== Q[c] || Q[d + 1] !== Q[c + 1] || Q[d + 2] !== Q[c + 2]) lay(a, c, d); } });
    if (row !== undefined) this.row = row;
  }
  sphere(center, radius, segments = SIDES) {
    const M = this.M.slice(); this.translate(center); this.scale(radius);
    const n = Math.max(2, Math.round(this.sides(1, segments) / 2)), arc = []; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI; arc.push([i % n ? Math.sin(a) : 0, -Math.cos(a)]); }
    this.turn([0, 0, 0], [0, 1, 0], arc, segments, false, false, {radius:0, length:0}); this.M = M;
    return this;
  }
  cylinder(from, to, radius, radiusTo, segments = SIDES) {
    const w = sub(to, from), long = Math.hypot(w[0], w[1], w[2]);
    if (long > 0) {
      const a = [radius, 0, 1], b = [radiusTo ?? radius, long, 0];
      this.turn(from, unit(w), [[0,0], a,a, b,b, [0,long]], segments, false, true);
    }
    return this;
  }
  capsule(from, to, radius, segments = SIDES) {
    const w = sub(to, from), long = Math.hypot(w[0], w[1], w[2]), n = Math.max(1, Math.round(this.sides(radius, segments) / 4)), arc = [];
    for (let i = 0; i <= n; i++) { const a = ((i / n - 1) * Math.PI) / 2; arc.push([i ? radius * Math.cos(a) : 0, radius * Math.sin(a)]); }
    for (let i = 0; i <= n; i++) { const a = ((i / n) * Math.PI) / 2; arc.push([i < n ? radius * Math.cos(a) : 0, long + radius * Math.sin(a)]); }
    this.turn(from, long > 0 ? unit(w) : [0, 1, 0], arc, segments, false, false, {radius:0, length:long});
    return this;
  }
  torus(center, axis, radius, tube, segments = SIDES, tubeSegments = SIDES / 2) {
    const n = this.sides(tube, tubeSegments), ring = []; for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI; ring.push([radius + tube * Math.cos(a), tube * Math.sin(a)]); }
    ring.push(ring[0]); this.turn(center, unit(axis), ring, segments, false, false, {radius, length:0});
    return this;
  }
  lathe(profile, segments = SIDES) { this.turn([0, 0, 0], [0, 1, 0], profile, segments); return this; }
  
  extrude(outline, depth, bevel = 0, holes = []) {
    const rings = [outline, ...holes].map((r, i) => (area2(r) < 0 === (i === 0) ? r.slice().reverse() : r)), e = this.px(bevel) < 1 ? 0 : Math.max(0, Math.min(bevel, depth * 0.45));
    const rims = e > 0 ? rings.map((r) => inset(r, e)) : rings, cap = triangles(rims), flat = rims.flat(), z0 = e, z1 = depth - e;
    const face = this.now[SURFACE] < 0.5 ? this : chart(this, outline, depth);
    const putQuad = (ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz) => { face.put(ax, ay, az, bx, by, bz, cx, cy, cz, 0, 1, 1, 1, 1, 0); face.put(ax, ay, az, cx, cy, cz, dx, dy, dz, 0, 1, 1, 0, 0, 0); };
    for (let i = 0; i < cap.length; i += 3) { const a = flat[cap[i]], b = flat[cap[i + 1]], c = flat[cap[i + 2]]; face.put(a[0], a[1], depth, b[0], b[1], depth, c[0], c[1], depth, 0, 1, 1, 1, 1, 0); face.put(a[0], a[1], 0, c[0], c[1], 0, b[0], b[1], 0, 0, 1, 1, 1, 1, 0); }
    for (let k = 0; k < rings.length; k++) for (let r = rings[k], rm = rims[k], i = 0, n = r.length; i < n; i++) {
      const a = r[i], b = r[(i + 1) % n], c = rm[i], d = rm[(i + 1) % n];
      putQuad(a[0], a[1], z0, b[0], b[1], z0, b[0], b[1], z1, a[0], a[1], z1);
      if (e > 0) { putQuad(c[0], c[1], 0, d[0], d[1], 0, b[0], b[1], z0, a[0], a[1], z0); putQuad(a[0], a[1], z1, b[0], b[1], z1, d[0], d[1], depth, c[0], c[1], depth); }
    }
    return this;
  }
  
  
  tube(path, radius, segments = SIDES, closed = false, up) {
    const n = path.length; if (n < 2) return this;
    
    const lost = path.find((p) => !isFinite(p[0] - p[1] - p[2])); if (lost) throw unplaced("a path's point", lost);
    const varying = typeof radius === "function", list = typeof radius === "number" ? [radius] : radius, R = varying ? 0 : list.length, round = R > 0 && list[0]?.length === undefined, none = round ? list.findIndex((r) => !Number.isFinite(r)) : -1;
    if (none >= 0 || (round && R > n)) throw sentence("mesh-number", new Error(`mesh: a tube's radius is a number, or a list of numbers, as many as its path has points or fewer: ${none < 0 ? `this list has ${R}, and the path ${n} points` : (list === radius ? `the list's [${none}] is ` : "") + list[none]}`));
    let shape = list; if (round) { shape = []; const k = this.sides(Math.max(...list), segments); for (let i = 0; i <= k; i++) { const a = ((i % k) / k) * 2 * Math.PI; shape.push([Math.cos(a), Math.sin(a)]); } }
    if (varying) {
      shape = Array.from({ length: Math.max(3, Math.round(segments)) }, () => [0, 0]);
      shape.push(shape[0]);
    }
    const m = shape.length, last = closed ? n : n - 1;
    const loops = varying || (m > 2 && shape[0][0] === shape[m - 1][0] && shape[0][1] === shape[m - 1][1]);
    
    const G = wide(this.W, "G", 3 * (n + last + 1)), N0 = 3 * n;
    const setWay = (i, j) => { const a = path[(i + n) % n], b = path[(j + n) % n], x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; };
    for (let i = 0; i < n; i++) {
      let tx, ty, tz;
      if (!closed && (i === 0 || i === n - 1)) { [tx, ty, tz] = i ? setWay(i - 1, i) : setWay(0, 1); }
      else { const [ax, ay, az] = setWay(i - 1, i), [bx, by, bz] = setWay(i, i + 1); tx = ax + bx; ty = ay + by; tz = az + bz; const l = Math.hypot(tx, ty, tz) || 1; tx /= l; ty /= l; tz /= l; }
      G[3 * i] = tx; G[3 * i + 1] = ty; G[3 * i + 2] = tz;
    }
    
    const axis = [G[0], G[1], G[2]], initial = Math.abs(axis[1]) < .999 ? [0, 1, 0] : [1, 0, 0];
    let right = cross(axis, up ?? initial);
    if (up && Math.hypot(...right) === 0) right = cross(axis, initial);
    const vertical = cross(right, axis), length = Math.hypot(...vertical) || 1;
    for (let k = 0; k < 3; k++) G[N0 + k] = vertical[k] / length;
    
    for (let i = 1; i <= last; i++) {
      const a = (i - 1) * 3, b = i === n ? 0 : i * 3, v = N0 + a, dst = v + 3;
      const vx = G[v], vy = G[v + 1], vz = G[v + 2], ax = G[a], ay = G[a + 1], az = G[a + 2], bx = G[b], by = G[b + 1], bz = G[b + 2];
      const xx = ay * bz - az * by, xy = az * bx - ax * bz, xz = ax * by - ay * bx, s = Math.hypot(xx, xy, xz), c = ax * bx + ay * by + az * bz;
      if (s < 1e-12) { G[dst] = vx; G[dst + 1] = vy; G[dst + 2] = vz; continue; }
      const kx = xx / s, ky = xy / s, kz = xz / s, kvx = ky * vz - kz * vy, kvy = kz * vx - kx * vz, kvz = kx * vy - ky * vx, d = (kx * vx + ky * vy + kz * vz) * (1 - c);
      G[dst] = vx * c + kvx * s + kx * d; G[dst + 1] = vy * c + kvy * s + ky * d; G[dst + 2] = vz * c + kvz * s + kz * d;
    }
    let twist = 0;
    if (closed) {
      const i = 6 * n, rx = G[i], ry = G[i + 1], rz = G[i + 2];
      const n0x = G[N0], n0y = G[N0 + 1], n0z = G[N0 + 2], cx = ry * n0z - rz * n0y, cy = rz * n0x - rx * n0z, cz = rx * n0y - ry * n0x;
      twist = Math.atan2(cx * G[0] + cy * G[1] + cz * G[2], rx * n0x + ry * n0y + rz * n0z);
    }
    let firstCap, lastCap, winding = 0;
    const stride = 5 * m, Q = wide(this.W, "H", (last + 1) * stride);
    for (let i = 0; i < n; i++) {
      const p = path[i], px = p[0], py = p[1], pz = p[2], o = 3 * i, tx = G[o], ty = G[o + 1], tz = G[o + 2], nx = G[N0 + o], ny = G[N0 + o + 1], nz = G[N0 + o + 2];
      const a = (twist * i) / n, c = Math.cos(a), s = Math.sin(a), b0x = ty * nz - tz * ny, b0y = tz * nx - tx * nz, b0z = tx * ny - ty * nx;
      const ux = nx * c + b0x * s, uy = ny * c + b0y * s, uz = nz * c + b0z * s, bx = ty * uz - tz * uy, by = tz * ux - tx * uz, bz = tx * uy - ty * ux;
      let w = 1; if (round) { const at = closed ? (i * R) / n : (i * (R - 1)) / (n - 1), k = Math.floor(at); w = list[k] + (list[(k + 1) % R] - list[k]) * (at - k); }
      const ui = i / last;
      if (varying) {
        for (let j = 0; j < m - 1; j++) {
          const xy = radius(ui, j * 2 * Math.PI / (m - 1));
          if (!Number.isFinite(xy?.[0]) || !Number.isFinite(xy[1])) throw sentence("mesh-number", new Error("mesh: tube(path, (t, angle) => [right, up], n) needs two finite offsets"));
          shape[j][0] = xy[0]; shape[j][1] = xy[1];
        }
        winding ||= area2(shape);
        if (!closed && (i === 0 || i === last)) {
          const cap = area2(shape) ? triangles([shape.slice(0, -1)]) : [];
          if (i === 0) firstCap = cap; else lastCap = cap;
        }
      }
      for (let j = 0, q = i * stride; j < m; j++, q += 5) { const sh = shape[j], x = sh[0] * w, y = sh[1] * w; Q[q] = px + bx * x + ux * y; Q[q + 1] = py + by * x + uy * y; Q[q + 2] = pz + bz * x + uz * y; Q[q + 3] = ui; Q[q + 4] = j / (m - 1); }
    }
    if (closed) for (let j = 0, q = n * stride; j < m; j++, q += 5) { Q[q] = Q[5 * j]; Q[q + 1] = Q[5 * j + 1]; Q[q + 2] = Q[5 * j + 2]; Q[q + 3] = 1; Q[q + 4] = j / (m - 1); }
    const density = this.density();
    this.eased(m - 1, round ? Math.round(segments) : 0, () => {
      for (let i = 0; i < last;) {
        const end = tubeEnd(Q, this.M, stride, i, closed ? Math.min(last, i + Math.max(1, Math.floor(last/3))) : last, density);
        const span = (end-i)*stride, along = winding < 0 ? 5 : span, around = winding < 0 ? span : 5;
        for (let j = 0, a = i * stride; j < m - 1; j++, a += 5) this.lay4(Q, a, a + along, a + span + 5, a + around);
        i = end;
      }
    });
    if (loops && !closed) {
      if (!varying) firstCap = lastCap = triangles([shape.slice(0, -1)]);
      for (let i = 0; i < Math.max(firstCap.length, lastCap.length); i += 3) for (let end = 0; end < 2; end++) {
        const cap = end ? lastCap : firstCap, q = end * last * stride;
        if (i >= cap.length) continue;
        const a = q + 5 * cap[i], b = q + 5 * cap[i + 1 + end], c = q + 5 * cap[i + 2 - end];
        this.put(Q[a], Q[a + 1], Q[a + 2], Q[b], Q[b + 1], Q[b + 2], Q[c], Q[c + 1], Q[c + 2], 0, 1, 1, 1, 1, 0);
      }
    }
    return this;
  }
  hull(points) {
    const P = points, n = P.length, H = wide(this.W, "H", 3 * n); for (let i = 0, o = 0; i < n; i++, o += 3) { const p = P[i]; H[o] = p[0]; H[o + 1] = p[1]; H[o + 2] = p[2]; }
    const f = 3 * hulled(this.W, n), F = this.W.F;
    const face = this.now[SURFACE] >= 0.5 && P.every(p => p.length === 3) ? chart(this, P) : null;
    for (let k = 0; k < f; k += 3) {
      const a = P[F[k]], b = P[F[k+1]], c = P[F[k+2]];
      if (face) face.put(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]);
      else this.tri(a,b,c);
    }
    return this;
  }
  
  parametric(f, slices = SIDES, stacks = SIDES) {
    const u = Math.max(1, Math.round(slices)), v = Math.max(1, Math.round(stacks)), stride = 5 * (v + 1), Q = wide(this.W, "H", (u + 1) * stride);
    for (let i = 0, q = 0; i <= u; i++) for (let j = 0, ui = i / u; j <= v; j++, q += 5) { const p = f(ui, j / v), x = p[0], y = p[1], z = p[2]; if (x + y + z !== x + y + z) throw unplaced("a face's point", p); Q[q] = x; Q[q + 1] = y; Q[q + 2] = z; Q[q + 3] = ux(p, ui); Q[q + 4] = uy(p, j / v); }
    for (let i = 0; i < u; i++) for (let j = 0, a = i * stride, b = a + stride; j < v; j++, a += 5, b += 5) this.lay4(Q, a, b, b + 5, a + 5);
    return this;
  }
  
  ends(m) {
    
    const seen = m.through, O = Uint8Array.from({ length: this.k / PAINT }, (_, r) => seen !== undefined && this.K[r * PAINT + COLOR + 3] < 1 !== seen); if (this.n > 0 && !O.includes(0)) return;
    const R = this.W, n = R.n; if (R.T.length > ROOM) for (const k in EACH) if (!this.was[k]) R[k] = cut(R[k], EACH[k] * n); const P = R.P, T = R.T, C = R.C, K = this.K, B = (R.B = more(R.B, n)), bare = m.bare, all = bare && m.vertex.places, N = bare || wide(R, "N", 3 * n), W = R.dyed.fill(0);
    
    const area = this.bakeShade && !bare && !m.shaded && !seen && wide(R, "A", 3 * n).fill(0, 0, n);
    const theirs = strides(faces, n, 0, P, T, C, K, N, W, bare, all, O, m, area);
    if (bare) return void (all && all(P, theirs, 9 * n));
    
    if (m.dye) { const area = W[259]; let s = 0; for (let k = 1; k < 256; k++) if (2 * W[k] > area) s = k; const entry = s && [s < TEXTURES ? this.worn[s - 1] : this.shown[s - TEXTURES]?.source].flat().at(-1), of = s < TEXTURES ? entry?.set ?? entry?.color ?? entry : entry; if (typeof of === "string") m.dye(of); else if (area > 0) m.dye((W[256] / area) ** 2.2, (W[257] / area) ** 2.2, (W[258] / area) ** 2.2); }
    let size = 16; while (size < 6 * (n - theirs)) size *= 2;
    const light = area && this.bakeShade(P, n, area);
    const first = wide(R, "first", size).subarray(0, size).fill(-1), next = wide(R, "next", 3 * n), slot = R.slot = more(R.slot, 3 * n); wide(R, "A", 3 * n).fill(0, 0, 3 * n);
    for (let k = 0; k <= (theirs && 1); k++) strides(tabled, n, 0, k, P, T, C, O, first, next, slot);
    const r = m.vertex?.r; if (r?.p) { first.fill(-1); r.reserveFaces?.(n); }
    strides(emits, n, R.curved, R, P, R.U, T, C, K, N, B, next, slot, r?.p ? r : null, O, m, first, light);
    if (light) light.done();
  }
}
for (const k of "PUTC") Object.defineProperty(Builder.prototype, k, { configurable: true, get() { return this.W[k]; }, set(v) { const W = this.W; this.was[k] ??= W[k]; W[k] = v; } });

export function build(m, fn, surfaces = m.surfaces, textures = m.textures, lod = m.lod) {
  if (m.rests) own = m;
  const mine = own && !used, g = new Builder(mine ? (works ??= room()) : room(), surfaces, textures, lod > 1 ? lods[Math.min(lod, lods.length + 1) - 2] : Infinity); g.bare = m.bare;
  
  
  const read = m.watchLevel?.();
  if (read) {
    let width = g.across;
    Object.defineProperty(g, "across", { get() { read(); return width; }, set(x) { width = x; } });
  }
  const W = g.W; if (mine) { used = true; own.rests(idles); }
  try { try { fn(g); } finally { for (const k in g.was) { const a = g.was[k]; if (a.length && a.buffer !== W[k].buffer) a.buffer.transfer?.(0); } } g.ends(m); } finally { W.B.fill(0, 0, g.n); W.K = g.K; if (!mine) gives(W); else { used = false; if (W.T.length > ROOM) idles(); } }
}



export function material(surfaces, textures, alphaCutoff = 0.5, edits = {}) {
  if (!edits || typeof edits !== "object" || Array.isArray(edits)) throw new Error("mesh: fourth argument must be {vertex, fragment, normalScale, recolor, wear}");
  for (const k in edits) if (k !== "normalScale" && k !== "recolor" && k !== "wear" && ((k !== "vertex" && k !== "fragment") || typeof edits[k] !== "string")) throw new Error(`mesh: invalid ${k}. Use vertex or fragment with WGSL text`);
  const { vertex = "", fragment = "", normalScale = 1, recolor = [], wear = 0 } = edits;
  const names = Object.keys(surfaces ?? {}), hasGrain = Object.values(surfaces ?? {}).some(grainOf);
  if (!Array.isArray(recolor) || [...recolor].some(n => !names.includes(n))) throw new Error("mesh: recolor is a list of surface names in this material");
  if (!Number.isFinite(normalScale) || !Number.isFinite(Math.fround(normalScale))) throw new Error("mesh: normalScale is a number multiplying surface relief");
  if (!Number.isFinite(alphaCutoff) || alphaCutoff < 0 || alphaCutoff > 1) throw new Error("mesh: alphaCutoff must be a number from 0 to 1");
  const first = names[0], pics = textures ? Object.keys(textures) : [], decoded = (s) => `select(${s} / 12.92, pow((${s} + 0.055) / 1.055, vec3f(2.4)), ${s} > vec3f(0.04045))`;
  if (edits.normalScale !== undefined && !first) throw new Error("mesh: normalScale needs a surface. Set bumpScale on a picture for relief in meters.");
  
  
  const array = pics.map(n => gpu.layered(textures[n]));
  
  const relief = pics.map((name,i) => {
    const {bumpScale, bumpMap} = textures[name];
    if (bumpScale === undefined && bumpMap === undefined) return "";
    if (!Number.isFinite(bumpScale) || !Number.isFinite(Math.fround(bumpScale))) throw new Error(`mesh: textures.${name}.bumpScale is a height in meters`);
    const j = pics.indexOf(bumpMap);
    if (bumpMap != null && j < 0) throw new Error(`mesh: set ${name}.bumpMap to a texture key or omit it`);
    if (!bumpScale) return "";
    const h = j < 0 ? `dot(ink_.rgb,vec3f(0.2126,0.7152,0.0722))${textures[name].surface == null ? "" : " * ink_.a"}` : `textureSample(${bumpMap},repeatSampler,c.uv${array[j] ? ",i32(round(c.material.w*255.0))" : ""}).r`;
    return `case ${TEXTURES+i}: { let h_ = ${h} * ${bumpScale}f; normal = avatarBump(normal,c.at,vec2f(dpdxFine(h_),dpdyFine(h_))); }`;
  }).join("");
  const layers = array.includes(true), sample = `meshTexel_(raw_, c.uv${layers ? ", i32(round(c.material.w * 255.0))" : ""})`;
  
  const bases = pics.flatMap((n,i) => {
    const {surface,meters} = textures[n];
    if (surface == null && meters === undefined) return [];
    const j = names.indexOf(surface);
    if (j < 0) throw new Error(`mesh: textures.${n}.surface names a surface in this material`);
    const scale = meters === undefined ? 1 : meters;
    if (!Number.isFinite(scale)) throw new Error(`mesh: textures.${n}.meters is the repeat of its surface`);
    const repeat = repeats(octaves(scale, `textures.${n}.meters`));
    return `case ${TEXTURES+i}: { return vec2f(${j+1}., ${repeat}f); }`;
  });
  const on = bases.length, index = on ? "coat_" : "raw_", repeat = OCTAVES("c.material.w");
  const raw = "let raw_ = i32(round(c.material.z * 255.0));", worn = first ? `${raw}${on ? " let grain_ = meshGrain_(raw_); let coat_ = select(raw_,i32(grain_.x),grain_.x > 0.);" : ""} let wears_ = ${index} > 0 && ${index} < ${TEXTURES}; var worn = ${index}; if (wears_) { let run_ = meshFirst_() + ${index} - 1; worn += surfaceFours_[run_ >> 2u][run_ & 3] - run_; }` : `${raw} let wears_ = raw_ > 32768; let worn = select(raw_, raw_ - 65536, wears_);`;
  
  
  
  const dye = pics.some(n => recolor.includes(textures[n].surface));
  if (!Number.isFinite(wear) || !Number.isFinite(Math.fround(wear)) || wear < 0 || (wear && !dye)) throw new Error("mesh: omit wear or use wear >= 0 on ink over a recolored surface");
  const chosen = names.filter(n => recolor.includes(n)).map(n => `${index} == ${names.indexOf(n)+1}`).join(" || ");
  const mean = "textureLoad(surfaces_color,vec2i(0),meshFirst_()+worn-1,i32(textureNumLevels(surfaces_color))-1).rgb";
  
  const value = rgb => `(dot(${rgb},vec3f(0.2126,0.7152,0.0722)) + 1.0/(12.92*255.0))`;
  return `${pics.length ? `
diagnostic(off, derivative_uniformity);${on ? `\nfn meshGrain_(raw_:i32) -> vec2f { switch(raw_) { ${bases.join(" ")} default: { return vec2f(0.); } } }` : ""}
// (a pixel reads the one picture its face wears: a triangle's faces all wear it, so a block's four pixels do. raw_, uv_: a picture of hers is read here by its own name, which may be raw or uv)
fn meshTexel_(raw_: i32, uv_: vec2f${layers ? ", layer_: i32" : ""}) -> vec4f { switch (raw_) { ${pics.map((n, i) => `case ${TEXTURES + i}: { return textureSample(${n}, repeatSampler, uv_${array[i] ? ", layer_" : ""}); }`).join(" ")} default: { return vec4f(1.0); } } }` : ""}${first ? `
// (one text for every part that wears surfaces: its thing's row says where its file's begin in the list of layers, surfaceFours_. A pixel of a face that wears one reads its layer there: ${chosen ? "vertices read the mean to recolor" : "no corner does, the words those a game's copy has"})
fn meshFirst_() -> i32 { return ${first}; }` : ""}
struct VertexOutput { at: vec3f, normal: vec3f, color: vec4f, material: vec4f, emissive: vec3f, ${hasGrain ? "@interpolate(flat) fiber_: vec3f, " : ""}${dye ? "@interpolate(flat) gain_: f32, " : ""}uv: vec2f }
fn vertex(v: VertexInput, k: Thing) -> VertexOutput {
  var c: VertexOutput; c.flat = false; c.at = afloat(toWorld(v.at, k), k); c.normal = worldNormal(v.normal.xyz, k); c.material = v.material; c.uv = v.uv;
  ${hasGrain ? "let g_ = 62u + u32(round(127.0 * min(v.normal.w, 1.0 - v.normal.w))); c.fiber_ = vec3f(vec3u(g_ % 5u, g_ / 5u % 5u, g_ / 25u)) - vec3f(2.0);" : ""}
  var hue = ${decoded("v.color.rgb")}; if (v.normal.w > 0.5) { hue *= tint(k); } c.color = vec4f(hue, v.color.a);
  c.emissive = vec3f(0.0); if (v.emissive.a > 0.0) { c.emissive = ${decoded("v.emissive.rgb")} * ${OCTAVES("v.emissive.a")}; }${vertex ? `\n  c.local = select(c.at, v.at * rowSize_(), has(k));\n  {\n${vertex}\n  }\n ` : ""}${chosen ? ` { ${worn} if (${chosen}) { ${dye ? `c.gain_ = 1. / ${value(mean)};` : `c.color = vec4f(c.color.rgb / ${value(mean)}, c.color.a);`} } }` : ""} return c;
}${pics.length > on && alphaCutoff > 0 ? `
fn keep(c: VertexOutput) -> bool { ${first ? raw : worn}${on ? " if (meshGrain_(raw_).x > 0.) { return true; }" : ""} return ${sample}.a >= ${alphaCutoff}; }` : ""}
fn fragment(c: VertexOutput) -> Painted_ {
  var normal = normalize(c.normal); if (!c.frontFacing) { normal = -normal; }
  var color = c.color.rgb; ${dye ? "var pigment_ = 1.; " : ""}var roughness = c.material.x; var metalness = c.material.y; ${worn}${first ? `
  if (wears_) { let s = ${hasGrain ? "surfaceAligned_" : normalScale === 1 ? "surfaceOf_" : "surfaceScaled_"}(meshFirst_() + worn - 1, c, ${on ? `select(${repeat},grain_.y,grain_.x > 0.)` : repeat}${hasGrain ? `, ${normalScale}f, c.fiber_` : normalScale === 1 ? "" : `, ${normalScale}f`}); ${dye ? `if (${chosen}) { pigment_ = ${value("s.color")} * c.gain_; } else { color *= s.color; }` : `color *= ${chosen ? `select(s.color,vec3f(${value("s.color")}),${chosen})` : "s.color"};`} roughness = s.roughness; metalness = s.metalness; normal = select(-s.normal, s.normal, c.frontFacing); }
  if (wears_) { let finish_ = select(vec2f(roughness,metalness), (c.material.xy * 255.0 - vec2f(1.0)) / 254.0, c.material.xy > vec2f(0.5 / 255.0)); roughness = finish_.x; metalness = finish_.y; }` : ""}${pics.length ? `
  ${relief || on ? `${wear ? "var" : "let"} ink_ = ${sample}; ${wear ? `ink_.a *= 1. - saturate((pigment_ - 1.) * ${wear}f); ` : ""}${on ? "if (grain_.x > 0.) { color = mix(color,ink_.rgb,ink_.a); } else { color *= ink_.rgb; }" : "color *= ink_.rgb;"}${relief ? `\n  switch (raw_) { ${relief} default: {} }` : ""}` : `color *= ${sample}.rgb;`}` : ""}
  ${dye ? "color *= pigment_; " : ""}${fragment ? "var s =" : "return"} Painted_(color, c.at, normal, roughness, metalness, c.emissive, c.color.a, false);${fragment ? `\n  {\n${fragment}\n  }\n  return s;` : ""}
}
`;
}

export const shader = `
fn afloat(at: vec3f, k: Thing) -> vec3f { return at; }
`;

;$run.rule=2;$module("mesh/mesh.js",$m,{});
