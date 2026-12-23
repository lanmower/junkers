import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module,within as $within}from"../../../spawn/core/world.mjs";import*as $m from"./ways.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};





import { asked as asking } from "../physics/asked.js";
import { own } from "../physics/share.js";
import { LAND } from "../land/words.js";
const hit = own.hit;
import { RAYS, FAR, dir as EARS, here, leaves, body, sdf, sdfAt, raymarch, matter, march, LINE, SPOT, held } from "./place.js";





const SOFT = 0.3, SKIN = 0.45, THIN = 0.13, FELT = 0.05, REACH = 64, BENDS = 4, APART = 0.5, away = (x, y, z) => Math.sqrt(x * x + y * y + z * z);


const way = () => ({ n: 0, w: new Float32Array(3 * BENDS), len: -0, made: 0, sure: false });
export function path() {
  const p = { vis: 1, stamp: 0, unknown: true, dirty: true, space: 0, lx: NaN, ly: -0, lz: -0, sx: NaN, sy: -0, sz: -0, at: -0, want: -0, thick: -0, of: 0, far: false, ways: [way(), way()], dead: false, exact: -0, owes: false, tree: -1, bar: -0, tx: NaN, ty: -0, tz: -0, qx: -0, qy: -0, qz: -0, skin: SKIN, thing: null, hit: NaN, loud: -0, d: -0, no: -0 };
  fresh(p); return p;
}
export function fresh(p) { p.vis = 1; p.unknown = true; p.thick = 0; p.of = 0; p.far = p.dead = p.owes = false; p.dirty = true; p.exact = 0; p.thing = null; p.hit = -9; p.lx = p.sx = p.tx = 1e9; p.tree = -1; for (let k = 0; k < 2; k++) { const w = p.ways[k]; w.n = 0; w.sure = false; $z(w.made += $adds(1)); } $z(p.stamp += $adds(1)); }

export function lends(from, to) { to.unknown = false; for (let k = 0; k < 2; k++) { const a = from.ways[k], b = to.ways[k]; b.n = a.n; b.w.set(a.w); b.len = a.len; b.sure = a.sure; $z(b.made += $adds(1)); } to.far = from.far; to.dirty = true; }



export const asked = { n: 0, now: 0, clock: null };
let took = 0;
function says() { if (took) { asked.n += took / POSTS; took = 0; } }
const S = new Float64Array(5), O = [0, 0, 0, 0], D = [0, 0, 0];

let skip = null, sourceRide = null, earRide = null;
const up = (t) => t?.at?.parent ?? null;
function carries(t, c) { for (; c !== null; c = up(c)) if (c === t) return true; return false; }
const passes = (t) => t === skip || t.player != null || (sourceRide !== null && carries(t, sourceRide)) || (earRide !== null && carries(t, earRide)) || ($within("physics/piece" , t) && $within("physics/awake" , t));

function meets(far, before) {
  const who = skip?.player != null;
  sourceRide = who ? up(skip) : null; earRide = who ? up(body) : null;
  return asking().raycast(O[0], O[1], O[2], O[3], D[0], D[1], D[2], far, passes, true, null, before);
}
const fineAt = (space, x, y, z) => sdfAt(space, x, y, z, S) && S[4] === 0, heldAt = (space, x, y, z) => (held ? (SPOT[0] = x, SPOT[1] = y, SPOT[2] = z, held(space)) : sdfAt(space, x, y, z, S));

function line(space, x, y, z, ux, uy, uz, far, fine, before) {
  took += POSTS;
  if (fine) { if (!march) return +raymarch(space, x, y, z, ux, uy, uz, far); LINE[0] = x; LINE[1] = y; LINE[2] = z; LINE[3] = ux; LINE[4] = uy; LINE[5] = uz; if (LINE.length > 7) { LINE[7] = far; march(space); } else march(space, far); return +LINE[6]; }
  O[0] = space; O[1] = x; O[2] = y; O[3] = z; D[0] = ux; D[1] = uy; D[2] = uz;
  return meets(far, before) ? +hit.distance : +far;
}

let earFine = null, exact = false;
export function ear(space, x, y, z) { earFine = null; flows(space, x, y, z); }

export function ready() { return asking() !== null; }

function free(space, ax, ay, az, bx, by, bz, cut, real, from) {
  const dx = bx - ax, dy = by - ay, dz = bz - az, d = Math.sqrt(dx * dx + dy * dy + dz * dz); if (d - cut < 0.05) return true;
  const ux = dx / d, uy = dy / d, uz = dz / d, a = from && !real ? leaves(ax, ay, az, ux, uy, uz) : 0, far = d - cut - a;
  if (far < 0.05) return true;
  return line(space, ax + ux * a, ay + uy * a, az + uz * a, ux, uy, uz, far, !real && !exact && heldAt(space, ax, ay, az), far) >= far;
}

const queue = [];

export function look(p, space, lx, ly, lz, sx, sy, sz, skin, thing) {
  if (!ready()) return;
  if (p.space !== space) fresh(p);
  if (p.unknown) { p.unknown = false; $z(p.stamp += $adds(1)); }
  looks(p, space, lx, ly, lz, sx, sy, sz, skin, thing);
  p.at = asked.now; exact = false; says();
}
function sees(p) { if (p.vis !== 1) { p.vis = 1; $z(p.stamp += $adds(1)); } clears(p); }
function clears(p) { for (let k = 0; k < 2; k++) { const w = p.ways[k]; if (w.n > 0) { w.n = 0; w.sure = false; $z(w.made += $adds(1)); } } p.owes = false; }
function looks(p, space, lx, ly, lz, sx, sy, sz, skin, thing) {
  const px = p.lx, py = p.ly, pz = p.lz, went = Math.abs(lx - px) + Math.abs(ly - py) + Math.abs(lz - pz) + Math.abs(sx - p.sx) + Math.abs(sy - p.sy) + Math.abs(sz - p.sz);
  p.lx = lx; p.ly = ly; p.lz = lz; p.sx = sx; p.sy = sy; p.sz = sz; p.space = space; p.skin = skin; p.thing = thing; skip = thing;
  const dx = sx - lx, dy = sy - ly, dz = sz - lz, d = Math.sqrt(dx * dx + dy * dy + dz * dz), was = p.vis, fresh = p.dirty;
  p.dirty = false; p.d = d; p.no = 0; exact = asked.now < p.exact;
  if (d < 2 * SKIN || (thing !== null && thing === body)) { sees(p); return; }
  const ux = dx / d, uy = dy / d, uz = dz / d, fine = !exact && (earFine ??= fineAt(area, ex, ey, ez)) && fineAt(space, sx, sy, sz), a = fine ? leaves(lx, ly, lz, ux, uy, uz) : 0, far = d - a - skin;
  if (far < 0.1) { sees(p); return; }
  const ox = +lx + ux * a, oy = +ly + uy * a, oz = +lz + uz * a, m = line(space, ox, oy, oz, ux, uy, uz, far, fine);
  
  
  
  if (fine && m < far && line(space, ox, oy, oz, ux, uy, uz, far, false, far) >= far) { sees(p); return; }
  
  const face = fine || m >= far ? 0 : Math.abs(hit.nx * ux + hit.ny * uy + hit.nz * uz), slant = face > 0 ? Math.max(0.25, face) : 1;
  if (m >= far && was === 1) { if (p.owes) clears(p); return; }
  let seen = m >= far ? 5 : 0;
  if (fine) {
    
    const flat = Math.abs(uy) < 0.9, kx = flat ? -uz : 0, ky = flat ? 0 : uz, kz = flat ? ux : -uy, kl = SOFT / Math.sqrt(kx * kx + ky * ky + kz * kz);
    const ax = kx * kl, ay = ky * kl, az = kz * kl, bx = uy * az - uz * ay, by = uz * ax - ux * az, bz = ux * ay - uy * ax;
    seen = m >= far ? 1 : 0;
    if (line(space, ox + ax, oy + ay, oz + az, ux, uy, uz, far, true) >= far) seen++;
    if (line(space, ox - ax, oy - ay, oz - az, ux, uy, uz, far, true) >= far) seen++;
    if (line(space, ox + bx, oy + by, oz + bz, ux, uy, uz, far, true) >= far) seen++;
    if (seen > 0 && line(space, ox - bx, oy - by, oz - bz, ux, uy, uz, far, true) >= far) seen++;
    if (m < far && seen < 2) seen = 0;
  }
  p.vis = seen / 5; $z(p.stamp += $adds(1));
  if (seen === 5) { clears(p); return; }
  if (m >= far) { p.thick = 0.25; return; }
  
  if (Math.abs(m - p.hit) > 0.25 || fresh) {
    const back = line(space, ox + ux * far, oy + uy * far, oz + uz * far, -ux, -uy, -uz, far, fine);
    let thick = Math.max(0.05, (far - m - back) * slant);
    if (fine && thick < 0.5) { let n = 0; for (let t = m - 0.6; t < m + 0.6; t += FELT) if (sdfAt(space, ox + ux * t, oy + uy * t, oz + uz * t, S) && S[4] === 0 && S[3] < THIN) n++; took += 4 * POSTS; thick = Math.max(thick, n * FELT - 2 * THIN); }
    p.thick = thick; p.hit = m; p.of = matter === null ? 0 : matter(space, ox + ux * (m + 0.1), oy + uy * (m + 0.1), oz + uz * (m + 0.1));
  }
  const ways = p.ways;
  
  if (d > REACH) {
    let most = 0, wx = 0, wy = 0, wz = 0;
    if (m < 16) for (let k = 0; k < RAYS; k++) { const vx = EARS[3 * k], vy = EARS[3 * k + 1], vz = EARS[3 * k + 2], c = vx * ux + vy * uy + vz * uz; if (c > most && free(space, +lx, +ly, +lz, +lx + vx * FAR, +ly + vy * FAR, +lz + vz * FAR, 0, false, true)) { most = c; wx = vx; wy = vy; wz = vz; } }
    const w = ways[0]; p.far = true; p.owes = false; if (ways[1].n > 0) { ways[1].n = 0; $z(ways[1].made += $adds(1)); }
    const half = (d * most) / 2; if (most === 0 || !free(space, +lx + wx * half, +ly + wy * half, +lz + wz * half, +sx, +sy, +sz, +skin, true)) { if (w.n > 0) { w.n = 0; $z(w.made += $adds(1)); } return; }
    const r = Math.min(here.radius, 8), x = lx + wx * r, y = ly + wy * r, z = lz + wz * r;
    if (w.n !== 1 || away(w.w[0] - x, w.w[1] - y, w.w[2] - z) > 2) $z(w.made += $adds(1));
    w.n = 1; w.w[0] = x; w.w[1] = y; w.w[2] = z; w.sure = true; measures(p, w, lx, ly, lz, sx, sy, sz); return;
  }
  if (p.far) { p.far = false; clears(p); }
  
  if (ways[0].n === 0 && was > 0 && seen === 0 && went < 3) { const w = ways[0]; w.w[0] = px; w.w[1] = py; w.w[2] = pz; w.n = 1; $z(w.made += $adds(1)); w.sure = false; measures(p, w, lx, ly, lz, sx, sy, sz); }
  
  for (let k = 0; k < 2; k++) {
    const w = ways[k], e = 3 * (w.n - 1); if (e < 0) continue;
    if (!free(space, +lx, +ly, +lz, +w.w[0], +w.w[1], +w.w[2], 0, false, true) || !free(space, +w.w[e], +w.w[e + 1], +w.w[e + 2], +sx, +sy, +sz, +skin, false)) ends_(p, w); else measures(p, w, lx, ly, lz, sx, sy, sz);
  }
  
  
  if (LAND.depth?.(space, sx, sy, sz) > skin) p.owes = false;
  else if (!p.owes && (!ways[0].sure || p.tree !== graphs || Math.abs(lx - p.tx) + Math.abs(ly - p.ty) + Math.abs(lz - p.tz) + Math.abs(sx - p.qx) + Math.abs(sy - p.qy) + Math.abs(sz - p.qz) > Math.max(0.5, d / 16))) { p.owes = true; queue.push(p); }
}
function measures(p, w, lx, ly, lz, sx, sy, sz) {
  let x = lx, y = ly, z = lz, len = 0;
  for (let k = 0; k < w.n; k++) { const q = 3 * k; len += away(w.w[q] - x, w.w[q + 1] - y, w.w[q + 2] - z); x = w.w[q]; y = w.w[q + 1]; z = w.w[q + 2]; }
  w.len = len + away(sx - x, sy - y, sz - z);
}

export function measure(p, lx, ly, lz, sx, sy, sz) { for (const w of p.ways) if (w.n > 0) measures(p, w, lx, ly, lz, sx, sy, sz); }



export function bent(more, f) { return 1 / Math.sqrt(1 + (40 * more * f) / (3 * 343)); }

export function through(thick, dense, f) { return Math.min(0.5, Math.min(0.2, 6 / (thick * dense)) * (500 / f)); }








const MOST = 1024, SEES = 48, RING = 48, FAN = 64, OUT = 12, WIDE = 4, JOINS = 10, NEAR = 5, LOST = 96, BETTER = 0.92;
const FANS = new Float32Array(3 * FAN);
for (let k = 0; k < FAN; k++) { const ring = k < RING, y = ring ? ((k % 3) - 1) * 0.15 : 1 - (2 * (k - RING) + 1) / (FAN - RING), r = Math.sqrt(1 - y * y), a = ring ? (k * 2 * Math.PI) / RING : k * 2.399963229728653; FANS[3 * k] = r * Math.cos(a); FANS[3 * k + 1] = y; FANS[3 * k + 2] = r * Math.sin(a); }
const GATE = MOST * JOINS, X = new Float32Array(MOST), Y = new Float32Array(MOST), Z = new Float32Array(MOST), here_ = new Uint8Array(MOST), owed = new Uint32Array(2 * MOST), joined = new Uint8Array(MOST), to = new Int16Array(GATE), far_ = new Float32Array(GATE + NEAR), shut = new Uint8Array(GATE), may = new Int16Array(MOST), due = new Uint8Array(MOST);

let posts = 0, area = 0, ex = 0, ey = 0, ez = 0, ax = 1e9, ay = 0, az = 0, graph = 1, graphs = 0, ahead = -1, stale = true, alt = null; const spare = [], gates = new Int16Array(NEAR); let gateN = 0, lot = -0, mays = 0;
const dues = (i) => due[i] || (due[i] = 1, may[mays++] = i);
const pick = new Int16Array(SEES), pickFar = new Float32Array(SEES), by = new Int16Array(SEES), byFar = new Float64Array(SEES);





const POSTS = 8, LEAST = 8, tree = () => ({ D: new Float64Array(MOST).fill(1e9), F: new Int16Array(MOST), H: new Int16Array(MOST), A: new Int16Array(MOST).fill(-1), G: new Uint8Array(MOST), g: 0, n: 0, x: -0, y: -0, z: -0, but: false }), to_ = tree(), other = tree();
function nearer(T, i, f, o) {
  const d = (f < 0 ? 0 : T.D[f]) + far_[o];
  if (d >= T.D[i]) return;
  if (T.but) { const x = X[i] - T.x, y = Y[i] - T.y, z = Z[i] - T.z; if (x * x + y * y + z * z < 9) return; }
  T.D[i] = d; T.F[i] = f; let k = T.A[i] < 0 ? ($z(T.n += $adds(1)) - 1) : T.A[i];
  while (k > 0) { const u = (k - 1) >> 1, q = T.H[u]; if (T.D[q] <= d) break; T.H[k] = q; T.A[q] = k; k = u; }
  T.H[k] = i; T.A[i] = k;
}

function settles(T, least) {
  const room = (Math.max(least, lot - asked.n - took / POSTS) * POSTS) | 0; let did = 0;
  while (T.n > 0 && did < room) {
    const i = T.H[0], last = T.H[$z(T.n -= $adds(1))]; T.A[i] = -1; did++;
    if (T.n > 0) { const d = T.D[last]; let k = 0; for (;;) { let c = 2 * k + 1; if (c >= T.n) break; if (c + 1 < T.n && T.D[T.H[c + 1]] < T.D[T.H[c]]) c++; if (T.D[T.H[c]] >= d) break; T.H[k] = T.H[c]; T.A[T.H[k]] = k; k = c; } T.H[k] = last; T.A[last] = k; }
    if (T.G[i] === 1) { T.G[i] = 0; if (--T.g === 0) { T.n = 0; break; } }
    for (let k = 0; k < joined[i]; k++) { const o = i * JOINS + k; if (shut[o] === 0) nearer(T, to[o], i, o); }
  }
  took += did;
  return T.n === 0;
}
function begins(T) { T.D.fill(1e9, 0, posts); T.A.fill(-1, 0, posts); T.G.fill(0, 0, posts); T.n = T.g = 0; for (let k = 0; k < gateN; k++) if (here_[gates[k]] === 1) nearer(T, gates[k], -1, GATE + k); }

const heads = new Int16Array(512).fill(-1), behind = new Int16Array(MOST), cell = new Int32Array(MOST), cellOf = (i, j, k) => ((i & 1023) << 20) | ((j & 1023) << 10) | (k & 1023), listOf = (c) => Math.imul(c, 0x9e3779b1) >>> 23;

function nears(x, y, z, reach, n, but) {
  let got = 0; const most = reach * reach, i1 = Math.floor((x + reach) / OUT), j0 = Math.floor((y - reach) / OUT), j1 = Math.floor((y + reach) / OUT), k0 = Math.floor((z - reach) / OUT), k1 = Math.floor((z + reach) / OUT);
  for (let i = Math.floor((x - reach) / OUT); i <= i1; i++) for (let j = j0; j <= j1; j++) for (let l = k0; l <= k1; l++) {
    const c = cellOf(i, j, l);
    for (let p = heads[listOf(c)]; p >= 0; p = behind[p]) {
      if (cell[p] !== c || p === but) continue;
      const dx = X[p] - x, dy = Y[p] - y, dz = Z[p] - z, d = dx * dx + dy * dy + dz * dz; if (d > most || (got === n && d >= pickFar[n - 1])) continue;
      let k = got < n ? got++ : n - 1; while (k > 0 && pickFar[k - 1] > d) { pickFar[k] = pickFar[k - 1]; pick[k] = pick[k - 1]; k--; }
      pickFar[k] = d; pick[k] = p;
    }
  }
  return got;
}

function keeps(i, j, d) { if (joined[i] === JOINS) return -1; const o = i * JOINS + joined[i]++; to[o] = j; far_[o] = d; shut[o] = 0; return o; }

function post(x, y, z) {
  const n = spare.length > 0 ? spare.pop() : posts < MOST ? posts++ : -1; if (n < 0) return -1;
  X[n] = x; Y[n] = y; Z[n] = z; here_[n] = 1; owed[2 * n] = owed[2 * n + 1] = -1; joined[n] = 0; graph++; to_.D[n] = 1e9; to_.A[n] = -1;
  const c = (cell[n] = cellOf(Math.floor(x / OUT), Math.floor(y / OUT), Math.floor(z / OUT))), list = listOf(c); behind[n] = heads[list]; heads[list] = n;
  const got = nears(x, y, z, OUT, 8, n);
  for (let k = 0; k < got; k++) { const q = pick[k], d = Math.sqrt(pickFar[k]); if (!free(area, x, y, z, +X[q], +Y[q], +Z[q], 0, false)) continue; keeps(n, q, d); const o = keeps(q, n, d); if (o >= 0) nearer(to_, n, q, o); }
  return n;
}
function goes(n) {
  for (let k = 0; k < joined[n]; k++) { const q = to[n * JOINS + k]; for (let j = 0; j < joined[q]; j++) if (to[q * JOINS + j] === n) { const last = q * JOINS + --joined[q], o = q * JOINS + j; to[o] = to[last]; far_[o] = far_[last]; shut[o] = shut[last]; break; } }
  here_[n] = 0; joined[n] = 0; spare.push(n); graph++; if (ahead === n) ahead = -1;
  const list = listOf(cell[n]); if (heads[list] === n) heads[list] = behind[n]; else { let p = heads[list]; while (behind[p] !== n) p = behind[p]; behind[p] = behind[n]; }
}

function flows(space, x, y, z) {
  if (space !== area) { area = space; posts = 0; spare.length = 0; here_.fill(0); heads.fill(-1); ahead = -1; ax = 1e9; graph++; alt = null; stale = true; to_.n = 0; }
  ex = x; ey = y; ez = z;
}
function gated() {
  ax = ex; ay = ey; az = ez;
  for (let i = 0; i < posts; i++) if (here_[i] === 1 && Math.abs(X[i] - ex) + Math.abs(Y[i] - ey) + Math.abs(Z[i] - ez) > LOST) goes(i);
  let got = nears(ex, ey, ez, OUT, 12, -1); gateN = 0; let close = false;
  for (let k = 0; k < got && gateN < NEAR; k++) { const q = pick[k], d = Math.sqrt(pickFar[k]); if (free(area, +ex, +ey, +ez, +X[q], +Y[q], +Z[q], 0, false, true)) { gates[gateN] = q; far_[GATE + gateN++] = d; if (d < WIDE) close = true; } }
  if (!close) { const n = post(+ex, +ey, +ez); if (n >= 0) { if (gateN === NEAR) gateN--; gates[gateN] = n; far_[GATE + gateN++] = 0.01; } }
  graph++; stale = true; alt = null;
}

function casts() {
  const n = ahead, h = owed[2 * n] === 0 ? 1 : 0, w = owed[2 * n + h], k = ((32 * h + 31 - Math.clz32(w & -w)) * 29) % FAN, ux = +FANS[3 * k], uy = +FANS[3 * k + 1], uz = +FANS[3 * k + 2]; owed[2 * n + h] = w & (w - 1); dues(n);
  if ((owed[2 * n] | owed[2 * n + 1]) === 0) ahead = -1;
  const t = line(area, +X[n], +Y[n], +Z[n], ux, uy, uz, 8.5, true) - 0.5; if (t < 1.5) return;
  const x = X[n] + ux * t, y = Y[n] + uy * t, z = Z[n] + uz * t, got = nears(x, y, z, WIDE, 4, -1);
  for (let q = 0; q < got; q++) if (pickFar[q] < 1 || free(area, x, y, z, +X[pick[q]], +Y[pick[q]], +Z[pick[q]], 0, false)) return;
  if (sdf(area, x, y, z) < 0.15) return;
  post(x, y, z);
}

export const posted = () => posts > 0;
export function opens(x0, y0, z0, x1, y1, z1) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, mz = (z0 + z1) / 2, ball = away(x1 - x0, y1 - y0, z1 - z0) / 2 + 0.5, r = ball + OUT;
  for (let k = queue.length; k--; ) { const p = queue[k]; if (away(mx - p.sx, my - p.sy, mz - p.sz) < p.no + ball) p.no = 0; }
  for (let n = mays; n--; ) {
    const i = may[n], dx = mx - X[i], dy = my - Y[i], dz = mz - Z[i], d = dx * dx + dy * dy + dz * dz; if (here_[i] === 0 || d > r * r) continue;
    if (~(owed[2 * i] & owed[2 * i + 1]) !== 0) for (let j = 0; j < FAN; j++) { const k = 3 * ((j * 29) % FAN), t = dx * FANS[k] + dy * FANS[k + 1] + dz * FANS[k + 2], at = Math.max(0, Math.min(8.5, t)); if (!(d - at * (2 * t - at) > ball * ball)) owed[2 * i + (j >> 5)] |= 1 << j; }
    else { due[i] = 0; may[n] = may[--mays]; }
    for (let k = 0; k < joined[i]; k++) { const o = i * JOINS + k; if (shut[o] === 1) { shut[o] = 0; graph++; nearer(to_, to[o], i, o); } }
  }
}


const CH = new Int16Array(64), P = new Float32Array(3 * BENDS);
function pulls(p, last, T) {
  let n = 0; for (let i = last; i >= 0 && n < 64; i = T.F[i]) CH[n++] = i;
  if (n === 64) return 0;
  let x = +p.lx, y = +p.ly, z = +p.lz, at = n, bends = 0;
  for (;;) {
    if (bends > 0 && free(p.space, x, y, z, +p.sx, +p.sy, +p.sz, +p.skin, false)) return bends;
    if (bends === BENDS || at === 0) return 0;
    let k = 0; for (; k < at; k++) { const c = CH[k]; if (free(p.space, x, y, z, +X[c], +Y[c], +Z[c], 0, false, bends === 0)) break; }
    
    if (k === at && free(p.space, x, y, z, +X[CH[at - 1]], +Y[CH[at - 1]], +Z[CH[at - 1]], 0, true)) k = at - 1;
    if (k === at) { if (at < n) { const a = CH[at], b = CH[at - 1]; for (const [i, j] of [[a, b], [b, a]]) for (let q = 0; q < joined[i]; q++) if (to[i * JOINS + q] === j) { shut[i * JOINS + q] = 1; dues(i); graph++; if (to_.F[j] === i) stale = true; } } else ax = 1e9; return 0; }
    at = k; x = +(P[3 * bends] = X[CH[k]]); y = +(P[3 * bends + 1] = Y[CH[k]]); z = +(P[3 * bends + 2] = Z[CH[k]]); bends++;
  }
}
function tight(p, bends) {
  for (let turn = 2; turn > 0; turn--) for (let b = 0; b < bends; b++) {
    const q = 3 * b, first = b === 0, last = b === bends - 1, bx = first ? p.lx : P[q - 3], by = first ? p.ly : P[q - 2], bz = first ? p.lz : P[q - 1], tx = last ? p.sx : P[q + 3], ty = last ? p.sy : P[q + 4], tz = last ? p.sz : P[q + 5];
    
    slides(q, +bx, +by, +bz, +tx, +ty, +tz, last ? +p.skin : 0, p.space, false);
    slides(q, +tx, +ty, +tz, +bx, +by, +bz, 0, p.space, first);
  }
}
function slides(q, ax, ay, az, bx, by, bz, cut, space, ear) {
  const x = P[q], y = P[q + 1], z = P[q + 2]; let lo = 0, hi = 1;
  for (let k = 0; k < 4; k++) { const f = (lo + hi) / 2, mx = x + (ax - x) * f, my = y + (ay - y) * f, mz = z + (az - z) * f; if (ear ? free(space, bx, by, bz, mx, my, mz, 0, false, true) : free(space, mx, my, mz, bx, by, bz, cut, false)) lo = f; else hi = f; }
  P[q] = x + (ax - x) * lo; P[q + 1] = y + (ay - y) * lo; P[q + 2] = z + (az - z) * lo;
}

function ends(p, T) {
  const got = nears(p.sx, p.sy, p.sz, OUT, SEES, -1); let n = 0;
  for (let k = 0; k < got; k++) { const q = pick[k]; if (T.D[q] < 1e7) { by[n] = q; byFar[n++] = T.D[q] + Math.sqrt(pickFar[k]); } }
  while (n > 0) { let k = 0; for (let j = 1; j < n; j++) if (byFar[j] < byFar[k]) k = j; const q = by[k]; if (free(p.space, +X[q], +Y[q], +Z[q], +p.sx, +p.sy, +p.sz, +p.skin, false)) return q; by[k] = by[--n]; byFar[k] = byFar[n]; }
  return -1;
}

function lays(p, w, bends) {
  if (!(w.n === bends && w.sure && away(P[0] - w.w[0], P[1] - w.w[1], P[2] - w.w[2]) < 1.5)) {
    let x = +p.lx, y = +p.ly, z = +p.lz;
    for (let b = 0; b <= bends; b++) { const e = b === bends, tx = +(e ? p.sx : P[3 * b]), ty = +(e ? p.sy : P[3 * b + 1]), tz = +(e ? p.sz : P[3 * b + 2]); if (!free(p.space, x, y, z, tx, ty, tz, e ? +p.skin : 0, true)) return false; x = tx; y = ty; z = tz; }
    $z(w.made += $adds(1));
  }
  w.n = bends; for (let k = 0; k < 3 * bends; k++) w.w[k] = P[k]; w.sure = true; measures(p, w, p.lx, p.ly, p.lz, p.sx, p.sy, p.sz); $z(p.stamp += $adds(1)); return true;
}
function ends_(p, w) { w.n = 0; w.sure = false; $z(w.made += $adds(1)); $z(p.stamp += $adds(1)); }


function first(p) {
  skip = p.thing; const last = ends(p, to_), far = last < 0 ? 0 : to_.D[last] + away(X[last] - p.sx, Y[last] - p.sy, Z[last] - p.sz), bends = far === p.no ? 0 : pulls(p, last, to_); let got = false;
  if (bends > 0) {
    other.x = P[0]; other.y = P[1]; other.z = P[2]; other.but = true; tight(p, bends); got = lays(p, p.ways[0], bends);
    if (got) { alt = p; begins(other); const near = nears(p.sx, p.sy, p.sz, OUT, 8, -1); for (let k = 0; k < near; k++) other.G[pick[k]] = 1; other.g = near; }
  }
  if (!got) for (let k = 0; k < 2; k++) if (p.ways[k].n > 0 && p.ways[k].sure) ends_(p, p.ways[k]);
  p.no = got ? 0 : far && Math.max(far, p.d); p.bar = p.no ? far : REACH;
  p.tree = graphs; p.tx = p.lx; p.ty = p.ly; p.tz = p.lz; p.qx = p.sx; p.qy = p.sy; p.qz = p.sz;
}
function second(p) {
  skip = p.thing; const last = ends(p, other), bends = last < 0 ? 0 : pulls(p, last, other), a = p.ways[0], w = p.ways[1]; let got = false;
  if (bends > 0) {
    tight(p, bends); const bx = P[0] - p.lx, by = P[1] - p.ly, bz = P[2] - p.lz, cx = a.w[0] - p.lx, cy = a.w[1] - p.ly, cz = a.w[2] - p.lz;
    got = !(away(bx - cx, by - cy, bz - cz) < 1.5 || bx * cx + by * cy + bz * cz > APART * Math.sqrt((bx * bx + by * by + bz * bz) * (cx * cx + cy * cy + cz * cz))) && lays(p, w, bends);
  }
  if (!got && w.n > 0) ends_(p, w);
}


export function search(n, till) {
  if (sdf === null || !ready()) return;
  lot = n;
  for (let i = queue.length - 1; i >= 0; i--) if (queue[i].dead || !queue[i].owes || queue[i].space !== area) { queue[i].owes = false; if (queue[i] === alt) alt = null; queue[i] = queue[queue.length - 1]; queue.pop(); }
  if (queue.length === 0) return;
  
  if (to_.n === 0 && !stale && Math.abs(ex - ax) + Math.abs(ey - ay) + Math.abs(ez - az) > 1) gated();
  else if (ax === 1e9) gated();
  if (!grows(LEAST)) return says();
  for (let i = 0; i < queue.length; i++) { const p = queue[i]; let j = i; p.loud = p.want / (1 + away(p.sx - p.lx, p.sy - p.ly, p.sz - p.lz)); for (; j > 0 && queue[j - 1].loud < p.loud; j--) queue[j] = queue[j - 1]; queue[j] = p; }
  
  if (alt === null) { turn = (turn + 1) % queue.length; const p = queue[turn]; if (!p.ways[0].sure && p.tree !== graphs) first(p); }
  
  while (queue.length > 0 && asked.n + took / POSTS < n && asked.clock() < till && grows(0)) {
    if (alt !== null) { if (!settles(other, 0)) break; const p = alt; alt = null; second(p); continue; }
    if (ahead < 0) {
      const p = queue[0]; if (p.tree !== graphs) { first(p); continue; }
      let least = p.ways[0].n > 0 && p.ways[0].sure ? BETTER * p.ways[0].len : p.bar;
      for (let i = 0; i < posts; i++) if (here_[i] === 1 && (owed[2 * i] | owed[2 * i + 1]) !== 0 && to_.D[i] < 1e7) { const d = to_.D[i] + away(X[i] - p.sx, Y[i] - p.sy, Z[i] - p.sz); if (d < least) { least = d; ahead = i; } }
      if (ahead < 0) { p.owes = false; queue.shift(); continue; }
    }
    casts();
  }
  says();
}
let turn = 0;

function grows(least) { if (stale) { stale = false; begins(to_); } if (!settles(to_, least)) return false; graphs = graph; return true; }

export function stirs(p) { p.dirty = true; }

export function breaks(p) { p.dirty = true; p.exact = asked.now + 1; }

;$run.rule=2;$module("sound/ways.js",$m,{});
