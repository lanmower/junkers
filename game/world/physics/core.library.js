import{Worker}from"../../../spawn/device/device.mjs";import{later as $later,module as $module}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./core.library.js";$run.rule=3;



import { own } from "./share.js";
import { DENSITY } from "../matter/matter.js";
import { SINK } from "./stood.js";
export const STATIC = 1, KINEMATIC = 2, DYNAMIC = 3;

export const BALL = 0, CAPSULE = 1, BOX = 2, HULL = 3, TRI = 4;


export const FLAT = 1, UPRIGHT = 2, TOLD = 4, RESTS = 8;

export const MS = 58, PS = 24;
export { DENSITY };

export const MET = 0.02;
export { SINK };


export const S = {
  laid: [MS, PS, 11], cap: 0,
  kind: null, shape: null, lock: null, layer: null, mask: null, isl: null, hull: null, mark: null, tick: 1,
  
  many: null,
  
  born: null,
  
  
  rider: null, carries: null, apart: null,
  x: null, q: null, v: null, w: null, ext: null, R: null,
  im: null, ii: null, iw: null, fr: null, roll: null, re: null, tv: null, dp: null, da: null, quiet: null, rad: null, rest: null, damp: null, vol: null,
  
  bear: null, bk: null, bkAt: null,
  
  surf: null, belts: false,
  
  
  lean: null, leant: null,
  
  push: null, pushed: false,
  
  lv: null,
  
  mean: null, gained: null,
  
  home: null,
  g: new Float64Array([0, -9.8, 0]),
  
  act: new Int32Array(256), na: 0, all: new Int32Array(256), nall: 0,
  
  
  pa: new Int32Array(2048), pb: new Int32Array(2048), np: 0, seen: new Int32Array(8192),
  
  
  
  mcap: 0, nm: 0, mA: null, mB: null, mN: null, mNew: null, mF: null, mH: null, mK: null, pF: null, pId: null, order: null, first: null, last: null, key: null, digits: null, mP: null, mNext: null, mOf: null,
  on: 0, oA: null, oB: null, oN: null, oAt: null, mAt: null, oId: null, oJ: null, oT: null, oP: null, oG: null, oPt: null, table: new Int32Array(1024), tmask: 1023,
  
  sx: null, sq: null, movedAt: null, xa: new Int32Array(1024), xb: new Int32Array(1024), xt: new Int32Array(1024), ya: new Int32Array(1024), yb: new Int32Array(1024), yt: new Int32Array(1024), ny: 0, atable: new Int32Array(4096),
  
  narrow: null, parts: null, kept: null, hullMass: null, hullRay: null, hullLine: null, hullRound: null, landed: 0, joints: null,
  
  
  
  land: null, triRay: null, triRound: null, triBetween: null, faces: false, under: -Infinity, deep: 0,
  
  
  dt: 0, tests: 0, clear: null, cleared: null, th: null, tn: new Int32Array(2048),
  
  sorted: new Int32Array(256), ns: 0, axis: 0, lo: null, hi: null, swept: null, space: null,
  
  moved: 1,
};


export function layout(doubles, ints, bytes) {
  const fields = []; let size = 0;
  for (const [Type, widths] of [[Float64Array, doubles], [Int32Array, ints], [Uint8Array, bytes]]) for (const k in widths) {
    fields.push({ k, Type, w: widths[k], at: size });
    size += widths[k] * Type.BYTES_PER_ELEMENT;
  }
  return { fields, size };
}
function bind(store, plan, data, n, from, used) {
  for (const f of plan.fields) {
    const a = new f.Type(data, f.at * n, f.w * n);
    const old = from && from[f.k];
    if (old && used) a.set(old.length <= used * f.w ? old : old.subarray(0, used * f.w));
    store[f.k] = a;
  }
}


const parallel = typeof Worker === "function" && typeof SharedArrayBuffer === "function";
export function grow(store, plan, n, from = store, used = Infinity) {
  bind(store, plan, new ArrayBuffer(plan.size * n), n, from, used);
}
export const BODY = layout(
  { x: 3, q: 4, v: 3, w: 3, ext: 3, R: 9, im: 1, ii: 6, iw: 6, fr: 1, roll: 1, re: 1, tv: 6, dp: 3, da: 3, mean: 6, gained: 7, quiet: 1, rad: 1, damp: 2, vol: 1, bear: 1, lv: 1, home: 1, bk: 3, lo: 1, hi: 1, surf: 3, lean: 4, push: 6, sx: 3, sq: 4, clear: 1 },
  { layer: 1, mask: 1, isl: 1, hull: 1, many: 1, mark: 1, mOf: 1, bkAt: 1, swept: 1, space: 1, leant: 1, movedAt: 1, th: 1, cleared: 1 },
  { kind: 1, shape: 1, lock: 1, rest: 1, born: 1 }
);

const i32 = (old, n) => { const a = new Int32Array(n); if (old) a.set(old); return a; };


const CONTACT = layout(
  { mF: MS, pF: 4 * PS }, { mA: 1, mB: 1, mP: 1, mNext: 2, pId: 4, mAt: 1 }, { mN: 1, mNew: 1 }
);
const PRIOR = layout({ oJ: 4, oT: 4, oP: 12, oG: 19 }, { oA: 1, oB: 1, oId: 4, oAt: 1, oPt: 1 }, { oN: 1 });
const SOLVE = layout({ mH: 2, mK: 20, key: 1 }, { order: 1, first: 1, last: 1 }, {});
export function fresh() {
  endTeam();
  S.helped = 0;
  S.cap = S.mcap = S.na = S.nall = S.np = S.ns = S.nm = S.on = S.ny = pCap = sCap = workBytes = calmM = calmP = calmA = peakM = peakP = peakA = shrinkSeen = 0;
  S.digits = null;
  for (const plan of [BODY, CONTACT, PRIOR, SOLVE]) for (const f of plan.fields) S[f.k] = null;
}




const CALM_STEPS = 60, nextM = (n) => (n < 256 ? 256 : n < 8192 ? n * 2 : (n + (n >> 1) + 255) & ~255), fitM = (n) => Math.max(256, (n + (n >> 3) + 255) & ~255);
const pow2 = (n, min) => { let s = min; while (s < n) s *= 2; return s; };
let pCap = 0, sCap = 0, workBytes = 0, calmM = 0, calmP = 0, calmA = 0, peakM = 0, peakP = 0, peakA = 0, shrinkSeen = 0;
function reserveC(cap, used) {
  const now = {};
  try { grow(now, CONTACT, cap, S, used); } catch { return false; }
  for (const k in now) S[k] = now[k];
  S.mcap = cap;
  return true;
}
function reserveWork(bytes, buf) {
  try { buf ??= new ArrayBuffer(bytes); } catch { return false; }
  const pc = (bytes / PRIOR.size) | 0, sc = (bytes / SOLVE.size) | 0;
  bind(S, PRIOR, buf, pc); bind(S, SOLVE, buf, sc);
  S.digits = new Uint8Array(buf, S.key.byteOffset, 8 * sc);
  pCap = pc; sCap = sc; workBytes = bytes;
  return true;
}


function cutContacts(end) {
  while (S.nm > end) {
    const m = --S.nm;
    S.mOf[S.mB[m]] = S.mNext[2*m + 1];
    S.mOf[S.mA[m]] = S.mNext[2*m];
  }
}

export function trim(idle = false) {
  if (idle) {
    endTeam();
    calmM = calmP = calmA = peakM = peakP = peakA = shrinkSeen = 0;
    if (S.mcap > 256) { cutContacts(0); S.on = S.ny = 0; reserveC(256, 0); }
    if (workBytes > 256 * PRIOR.size) { S.on = 0; reserveWork(256 * PRIOR.size); }
    if (S.table.length > 1024) S.table = new Int32Array(1024);
    if (S.atable.length > 4096) S.atable = new Int32Array(4096);
    if (S.seen.length > 8192) { S.seen = new Int32Array(8192); S.pa = new Int32Array(2048); S.pb = new Int32Array(2048); S.tn = new Int32Array(2048); }
    if (S.xa.length > 1024 || S.ya.length > 1024) { S.xa = new Int32Array(1024); S.xb = new Int32Array(1024); S.xt = new Int32Array(1024); S.ya = new Int32Array(1024); S.yb = new Int32Array(1024); S.yt = new Int32Array(1024); S.ny = 0; }
    if (ORD.length > 2048) { ORD = new Int32Array(2048); IS = new Int32Array(2048); }
    if (S.act.length > 256) S.act = new Int32Array(256);
    if (S.all.length > 256) S.all = new Int32Array(256);
    if (S.sorted.length > 256) { S.sorted = new Int32Array(256); S.ns = 0; }
    if (ahead.length > 514) ahead = new Int32Array(0);
    if (line.length > 3072) line = new Float64Array(0);
    return;
  }
  if (S.nm > peakM) peakM = S.nm;
  if ((S.mcap > 256 && peakM * 4 < S.mcap) || (workBytes > 256 * PRIOR.size && peakM * 4 < pCap) || (S.table.length > 1024 && peakM * 8 < S.table.length)) {
    if (++calmM >= CALM_STEPS) {
      const cap = fitM(peakM * 2), tCap = pow2(peakM * 4, 1024);
      if (S.mcap > cap) reserveC(cap, S.nm);
      if (workBytes > cap * PRIOR.size) reserveWork(cap * PRIOR.size);
      if (S.table.length > tCap) S.table = new Int32Array(tCap);
      calmM = peakM = 0;
    }
  } else calmM = peakM = 0;
  if (S.np > peakP) peakP = S.np;
  if ((S.seen.length > 8192 && peakP * 32 < S.seen.length) || (ORD.length > 2048 && peakP * 4 < ORD.length)) {
    if (++calmP >= CALM_STEPS) {
      const seenCap = pow2(peakP * 16, 8192), oCap = pow2(peakP * 2, 2048);
      if (S.seen.length > seenCap) shrinkSeen = seenCap;
      if (ORD.length > oCap) { ORD = new Int32Array(oCap); IS = new Int32Array(oCap); }
      calmP = peakP = 0;
    }
  } else calmP = peakP = 0;
  if (S.ny > peakA) peakA = S.ny;
  const xLen = S.xa.length > S.ya.length ? S.xa.length : S.ya.length;
  if ((xLen > 1024 && peakA * 4 < xLen) || (S.atable.length > 4096 && peakA * 8 < S.atable.length)) {
    if (++calmA >= CALM_STEPS) {
      const aCap = pow2(peakA * 4, 4096), xCap = pow2(peakA * 2 + 16, 1024);
      if (S.atable.length > aCap) S.atable = new Int32Array(aCap);
      if (xLen > xCap) {
        const y = new Int32Array(xCap), z = new Int32Array(xCap), w = new Int32Array(xCap);
        y.set(S.ya.subarray(0, S.ny)); z.set(S.yb.subarray(0, S.ny)); w.set(S.yt.subarray(0, S.ny));
        S.xa = new Int32Array(xCap); S.xb = new Int32Array(xCap); S.xt = new Int32Array(xCap); S.ya = y; S.yb = z; S.yt = w;
      }
      calmA = peakA = 0;
    }
  } else calmA = peakA = 0;
}

export function pair(a, b) {
  if (a === b) return;
  if (a > b) { const c = a; a = b; b = c; }
  const n = S.np, tick = S.tick;
  if (n * 8 >= S.seen.length) widens();
  const seen = S.seen, mask = seen.length - 4;
  let h = ((Math.imul(a, 73856093) ^ Math.imul(b, 19349663)) << 2) & mask;
  while (seen[h] === tick) { if (seen[h + 1] === a && seen[h + 2] === b) return; h = (h + 4) & mask; }
  seen[h] = tick; seen[h + 1] = a; seen[h + 2] = b;
  S.pa[n] = a; S.pb[n] = b; S.np = n + 1;
}

function widens() {
  const size = S.seen.length * 2, mask = size - 4, n = S.np, seen = (S.seen = new Int32Array(size));
  for (let k = 0; k < n; k++) { let h = ((Math.imul(S.pa[k], 73856093) ^ Math.imul(S.pb[k], 19349663)) << 2) & mask; while (seen[h] === S.tick) h = (h + 4) & mask; seen[h] = S.tick; seen[h + 1] = S.pa[k]; seen[h + 2] = S.pb[k]; }
  S.pa = i32(S.pa, size >> 2); S.pb = i32(S.pb, size >> 2);
}

export function begin() { if (shrinkSeen) { const n = shrinkSeen >> 2; S.seen = new Int32Array(shrinkSeen); S.pa = new Int32Array(n); S.pb = new Int32Array(n); S.tn = new Int32Array(n); shrinkSeen = 0; } S.na = S.nall = S.np = 0; S.tick = (S.tick + 1) | 0; S.moved = (S.moved + 1) | 0; }
export function active(i, moves) {
  const mark = S.mark, was = mark[i], now = S.tick * 2;
  if ((was | 1) !== (now | 1)) { if (S.nall === S.all.length) S.all = i32(S.all, S.nall * 2); S.all[S.nall++] = i; mark[i] = now; }
  if (moves && mark[i] === now) { if (S.na === S.act.length) S.act = i32(S.act, S.na * 2); S.act[S.na++] = i; mark[i] = now | 1; }
}





let ahead = new Int32Array(0), line = new Float64Array(0);

let box = new Float64Array(0);
function boxed(i) {
  const s = S.shape[i], i3 = i * 3, i4 = i * 4, ext = S.ext, q = S.q;
  if (s !== BOX && s !== CAPSULE) { box[i3] = box[i3 + 1] = box[i3 + 2] = S.rad[i]; return; }
  const x = q[i4], y = q[i4 + 1], z = q[i4 + 2], w = q[i4 + 3], r = s === BOX ? 0 : ext[i3], ex = s === BOX ? ext[i3] : 0, ey = ext[i3 + 1], ez = s === BOX ? ext[i3 + 2] : 0;
  box[i3] = r + ex * Math.abs(1 - 2 * (y * y + z * z)) + 2 * (ey * Math.abs(x * y - w * z) + ez * Math.abs(x * z + w * y));
  box[i3 + 1] = r + ey * Math.abs(1 - 2 * (x * x + z * z)) + 2 * (ex * Math.abs(x * y + w * z) + ez * Math.abs(y * z - w * x));
  box[i3 + 2] = r + ez * Math.abs(1 - 2 * (x * x + y * y)) + 2 * (ex * Math.abs(x * z - w * y) + ey * Math.abs(y * z + w * x));
}

function along(list, n, dt) {
  const x = S.x, v = S.v, lo = S.lo, hi = S.hi, swept = S.swept, tick = S.tick;
  if (S.sorted.length < n) S.sorted = i32(S.sorted, 2 * n);
  if (box.length < S.cap * 3) { const was = box; box = new Float64Array(S.cap * 3); box.set(was); }
  const s = S.sorted;
  if (n > 32) widest(list, n);
  const A = S.axis, B = A === 2 ? 0 : A + 1, C = A === 0 ? 2 : A - 1;
  for (let k = 0; k < n; k++) {
    const i = list[k], i3 = i * 3;
    boxed(i);
    const reach = box[i3 + A] + 0.03 + Math.sqrt(v[i3] * v[i3] + v[i3 + 1] * v[i3 + 1] + v[i3 + 2] * v[i3 + 2]) * dt;
    lo[i] = x[i3 + A] - reach; hi[i] = x[i3 + A] + reach; swept[i] = tick;
  }
  
  let m = 0;
  for (let k = 0; k < S.ns; k++) { const i = s[k]; if (swept[i] === tick) { s[m++] = i; swept[i] = -tick; } }
  const was = m;
  for (let k = 0; k < n; k++) { const i = list[k]; if (swept[i] === tick) s[m++] = i; }
  S.ns = m;
  if (ahead.length <= m) ahead = new Int32Array(m * 2 + 2);
  if (m - was > 16) { ordered(was, m); merge(0, was, m); }
  ordered(0, m);
  if (line.length < m * 6) line = new Float64Array(m * 12);
  for (let a = 0, o = 0; a < m; a++, o += 6) {
    const i = s[a], i3 = i * 3, more = hi[i] - x[i3 + A] - box[i3 + A], hb = box[i3 + B] + more, hc = box[i3 + C] + more;
    line[o] = lo[i]; line[o + 1] = hi[i]; line[o + 2] = x[i3 + B] - hb; line[o + 3] = x[i3 + B] + hb; line[o + 4] = x[i3 + C] - hc; line[o + 5] = x[i3 + C] + hc;
  }
  return m;
}


const FEW1 = new Float64Array(32), WIDE1 = new Float64Array(3);
function widest(list, n) {
  const x = S.x;
  for (let a = 0; a < 3; a++) {
    for (let k = 0; k < 32; k++) { const v = x[list[Math.floor((k * n) / 32)] * 3 + a]; let j = k - 1; while (j >= 0 && FEW1[j] > v) { FEW1[j + 1] = FEW1[j]; j--; } FEW1[j + 1] = v; }
    WIDE1[a] = FEW1[23] - FEW1[8];
  }
  for (let a = 0; a < 3; a++) if (WIDE1[a] > 2 * WIDE1[S.axis]) { S.axis = a; S.ns = 0; }
}

function ordered(a, end) {
  const lo = S.lo, s = S.sorted;
  let work = 0;
  for (let k = a + 1; k < end; k++) {
    const i = s[k], l = lo[i]; let j = k;
    while (j > a && lo[s[j - 1]] > l) { s[j] = s[j - 1]; j--; }
    if (j === k) continue;
    s[j] = i;
    if ((work += k - j) >= end - a && k + 1 < end) { const b = (a + end) >>> 1; ordered(a, b); ordered(b, end); merge(a, b, end); return; }
  }
}
function merge(a, b, end) {
  const lo = S.lo, s = S.sorted;
  while (a < b && lo[s[a]] <= lo[s[b]]) a++;
  for (let j = a; j < b; j++) ahead[j] = s[j];
  for (let i = a, j = b; i < b; a++) s[a] = j < end && lo[s[j]] < lo[ahead[i]] ? s[j++] : ahead[i++];
}

export function groups(list, n, dt, held, tick, mine) {
  const m = along(list, n, dt), s = S.sorted, isl = S.isl, kind = S.kind, space = S.space, L = line;
  for (let a = 0; a < m; a++) isl[s[a]] = s[a];
  for (let a = 0; a < m; a++) {
    const i = s[a], o = a * 6, end = L[o + 1], y0 = L[o + 2], y1 = L[o + 3], z0 = L[o + 4], z1 = L[o + 5];
    if (kind[i] !== DYNAMIC || (mine[i] !== 1 && held[i] !== tick)) continue;
    for (let b = a + 1, e = o + 6; b < m && L[e] <= end; b++, e += 6) {
      if (L[e + 2] > y1 || L[e + 3] < y0 || L[e + 4] > z1 || L[e + 5] < z0) continue;
      const j = s[b];
      if (kind[j] === DYNAMIC && (mine[j] === 1 || held[j] === tick) && space[i] === space[j]) joins(i, j);
    }
  }
}
export function joins(a, b, isl = S.isl) { const ra = find(isl, a), rb = find(isl, b); if (ra !== rb) isl[ra] = rb; }
export function sweep(list, n, dt) {
  const m = along(list, n, dt), s = S.sorted, kind = S.kind, lock = S.lock, space = S.space, rider = S.rider, L = line;
  
  ahead[m] = m;
  for (let a = m - 1; a >= 0; a--) ahead[a] = kind[s[a]] === DYNAMIC ? a : ahead[a + 1];
  for (let a = 0; a < m; a++) {
    const i = s[a], o = a * 6, end = L[o + 1], y0 = L[o + 2], y1 = L[o + 3], z0 = L[o + 4], z1 = L[o + 5], ki = kind[i], ti = lock[i] & TOLD, all = ki === DYNAMIC;
    for (let b = all ? a + 1 : ahead[a + 1]; b < m && L[b * 6] <= end; b = all ? b + 1 : ahead[b + 1]) {
      const e = b * 6;
      if (L[e + 2] > y1 || L[e + 3] < y0 || L[e + 4] > z1 || L[e + 5] < z0) continue;
      const j = s[b], kj = kind[j], tj = lock[j] & TOLD;
      
      if ((ti !== 0 && (tj !== 0 || kj !== DYNAMIC)) || (tj !== 0 && ki !== DYNAMIC) || space[i] !== space[j] || !heeds(i, j)) continue;
      
      if (rider !== null && (rider[i] | rider[j]) !== 0 && S.carries(i, j)) continue;
      if (S.apart !== null && S.apart(i, j)) continue;
      
      if (ti !== 0 || ki === KINEMATIC) active(i, true); else if (tj !== 0 || kj === KINEMATIC) active(j, true);
      pair(i, j);
    }
  }
}



export function massOf(i, mass) {
  if (S.shape[i] === HULL) return S.hullMass === null ? 0 : S.hullMass(i, mass);
  const ext = S.ext, ii = S.ii, i3 = i * 3, i6 = i * 6, shape = S.shape[i], lock = S.lock[i];
  const ex = ext[i3], ey = ext[i3 + 1], ez = ext[i3 + 2];
  let vol = 0, ixx = 0, iyy = 0, izz = 0;
  if (shape === BALL) { vol = 4.1887902047863905 * ex * ex * ex; ixx = iyy = izz = 0.4 * ex * ex; }
  else if (shape === CAPSULE) {
    
    const r = ex, h = ey, vc = 6.283185307179586 * r * r * h, vs = 4.1887902047863905 * r * r * r;
    vol = vc + vs;
    const c = vc / vol, s = vs / vol;
    iyy = c * r * r * 0.5 + s * 0.4 * r * r;
    ixx = izz = c * (r * r * 0.25 + h * h / 3) + s * (0.4 * r * r + h * h + 0.75 * h * r);
  } else { vol = 8 * ex * ey * ez; ixx = (ey * ey + ez * ez) / 3; iyy = (ex * ex + ez * ez) / 3; izz = (ex * ex + ey * ey) / 3; }
  if (lock & FLAT) { vol = shape === BALL ? 3.141592653589793 * ex * ex : 4 * ex * ey; if (shape === BALL) izz = 0.5 * ex * ex; }
  const m = mass > 0 ? mass : vol * (mass < 0 ? -mass : DENSITY);
  S.vol[i] = vol;
  ii[i6 + 1] = ii[i6 + 2] = ii[i6 + 4] = 0;
  if (S.kind[i] !== DYNAMIC || !(m > 0)) { S.im[i] = 0; ii[i6] = ii[i6 + 3] = ii[i6 + 5] = 0; return m; }
  S.im[i] = 1 / m;
  ii[i6] = ixx > 0 ? 1 / (m * ixx) : 0; ii[i6 + 3] = iyy > 0 ? 1 / (m * iyy) : 0; ii[i6 + 5] = izz > 0 ? 1 / (m * izz) : 0;
  if (lock & UPRIGHT) ii[i6] = ii[i6 + 3] = ii[i6 + 5] = 0;
  if (lock & FLAT) ii[i6] = ii[i6 + 3] = 0;
  return m;
}


export function turnedBy(q, at, x, y, z, back, out, o) {
  const s = back ? -1 : 1, qx = q[at] * s, qy = q[at + 1] * s, qz = q[at + 2] * s, qw = q[at + 3];
  const tx = 2 * (qy * z - qz * y), ty = 2 * (qz * x - qx * z), tz = 2 * (qx * y - qy * x);
  out[o] = x + qw * tx + qy * tz - qz * ty; out[o + 1] = y + qw * ty + qz * tx - qx * tz; out[o + 2] = z + qw * tz + qx * ty - qy * tx;
}


export function turned(i, bare) {
  const q = S.q, R = S.R, ii = S.ii, iw = S.iw, i4 = i * 4, i9 = i * 9, i6 = i * 6;
  const x = q[i4], y = q[i4 + 1], z = q[i4 + 2], w = q[i4 + 3];
  const xx = x * x, yy = y * y, zz = z * z, xy = x * y, xz = x * z, yz = y * z, wx = w * x, wy = w * y, wz = w * z;
  const a0 = 1 - 2 * (yy + zz), a1 = 2 * (xy + wz), a2 = 2 * (xz - wy);
  const b0 = 2 * (xy - wz), b1 = 1 - 2 * (xx + zz), b2 = 2 * (yz + wx);
  const c0 = 2 * (xz + wy), c1 = 2 * (yz - wx), c2 = 1 - 2 * (xx + yy);
  R[i9] = a0; R[i9 + 1] = a1; R[i9 + 2] = a2; R[i9 + 3] = b0; R[i9 + 4] = b1; R[i9 + 5] = b2; R[i9 + 6] = c0; R[i9 + 7] = c1; R[i9 + 8] = c2;
  if (bare !== true) {
    const ix = ii[i6], iy = ii[i6 + 3], iz = ii[i6 + 5], oxy = ii[i6 + 1], oxz = ii[i6 + 2], oyz = ii[i6 + 4];
    if (oxy === 0 && oxz === 0 && oyz === 0) {
      iw[i6] = a0 * a0 * ix + b0 * b0 * iy + c0 * c0 * iz; iw[i6 + 1] = a0 * a1 * ix + b0 * b1 * iy + c0 * c1 * iz; iw[i6 + 2] = a0 * a2 * ix + b0 * b2 * iy + c0 * c2 * iz;
      iw[i6 + 3] = a1 * a1 * ix + b1 * b1 * iy + c1 * c1 * iz; iw[i6 + 4] = a1 * a2 * ix + b1 * b2 * iy + c1 * c2 * iz; iw[i6 + 5] = a2 * a2 * ix + b2 * b2 * iy + c2 * c2 * iz;
    } else {
      
      const m00 = a0 * ix + b0 * oxy + c0 * oxz, m01 = a0 * oxy + b0 * iy + c0 * oyz, m02 = a0 * oxz + b0 * oyz + c0 * iz;
      const m10 = a1 * ix + b1 * oxy + c1 * oxz, m11 = a1 * oxy + b1 * iy + c1 * oyz, m12 = a1 * oxz + b1 * oyz + c1 * iz;
      const m20 = a2 * ix + b2 * oxy + c2 * oxz, m21 = a2 * oxy + b2 * iy + c2 * oyz, m22 = a2 * oxz + b2 * oyz + c2 * iz;
      iw[i6] = m00 * a0 + m01 * b0 + m02 * c0; iw[i6 + 1] = m00 * a1 + m01 * b1 + m02 * c1; iw[i6 + 2] = m00 * a2 + m01 * b2 + m02 * c2;
      iw[i6 + 3] = m10 * a1 + m11 * b1 + m12 * c1; iw[i6 + 4] = m10 * a2 + m11 * b2 + m12 * c2; iw[i6 + 5] = m20 * a2 + m21 * b2 + m22 * c2;
    }
  }
}



const CN = new Float64Array(3), CP = new Float64Array(384), CID = new Int32Array(96);

export const ARG = new Float64Array(4);


export function cut(from, fid, to, tid, n, sx, sy, sz, off, mark, two) {
  let k = 0, j = n - 1, dj = sx * from[j * 3] + sy * from[j * 3 + 1] + sz * from[j * 3 + 2] - off;
  for (let i = 0; i < n && k < 30; i++) {
    const di = sx * from[i * 3] + sy * from[i * 3 + 1] + sz * from[i * 3 + 2] - off;
    if ((di <= 0) !== (dj <= 0)) { const t = dj / (dj - di); to[k * 3] = from[j * 3] + (from[i * 3] - from[j * 3]) * t; to[k * 3 + 1] = from[j * 3 + 1] + (from[i * 3 + 1] - from[j * 3 + 1]) * t; to[k * 3 + 2] = from[j * 3 + 2] + (from[i * 3 + 2] - from[j * 3 + 2]) * t; tid[k] = mark + (two ? (fid[j] & 7) * 8 + (fid[i] & 7) : j & 31); k++; }
    if (di <= 0) { to[k * 3] = from[i * 3]; to[k * 3 + 1] = from[i * 3 + 1]; to[k * 3 + 2] = from[i * 3 + 2]; tid[k] = fid[i]; k++; }
    j = i; dj = di;
  }
  return k;
}

export function touch(cp, cid, p, o, nx, ny, nz, off, id, k) {
  const d = nx * p[o] + ny * p[o + 1] + nz * p[o + 2] - off, c = k * 4;
  if (d > ARG[0]) return k;
  cp[c] = p[o] - nx * d * 0.5; cp[c + 1] = p[o + 1] - ny * d * 0.5; cp[c + 2] = p[o + 2] - nz * d * 0.5; cp[c + 3] = d; cid[k] = id;
  return k + 1;
}

const POLYA = new Float64Array(48), POLYB = new Float64Array(48), IDA = new Int32Array(16), IDB = new Int32Array(16);

function capsuleCapsule(a, b) {
  const margin = ARG[0];
  const cn = CN, cp = CP, cid = CID;
  const x = S.x, R = S.R, ext = S.ext, a3 = a * 3, b3 = b * 3, a9 = a * 9 + 3, b9 = b * 9 + 3;
  const ra = ext[a3], ha = ext[a3 + 1], rb = ext[b3], hb = ext[b3 + 1];
  const ux = R[a9], uy = R[a9 + 1], uz = R[a9 + 2], vx = R[b9], vy = R[b9 + 1], vz = R[b9 + 2];
  const rx = x[a3] - x[b3], ry = x[a3 + 1] - x[b3 + 1], rz = x[a3 + 2] - x[b3 + 2];
  const bb = ux * vx + uy * vy + uz * vz, c = ux * rx + uy * ry + uz * rz, f = vx * rx + vy * ry + vz * rz, den = 1 - bb * bb;
  
  let s = den > 1e-6 ? (bb * f - c) / den : 0;
  s = s < -ha ? -ha : s > ha ? ha : s;
  let t = bb * s + f;
  if (t < -hb) { t = -hb; s = bb * t - c; s = s < -ha ? -ha : s > ha ? ha : s; } else if (t > hb) { t = hb; s = bb * t - c; s = s < -ha ? -ha : s > ha ? ha : s; }
  const px = x[a3] + ux * s, py = x[a3 + 1] + uy * s, pz = x[a3 + 2] + uz * s;
  let dx = x[b3] + vx * t - px, dy = x[b3 + 1] + vy * t - py, dz = x[b3 + 2] + vz * t - pz;
  const d2 = dx * dx + dy * dy + dz * dz, r = ra + rb + margin;
  if (d2 > r * r) return 0;
  const d = Math.sqrt(d2);
  if (d > 1e-9) { dx /= d; dy /= d; dz /= d; } else { dx = 0; dy = 1; dz = 0; }
  const sep = d - ra - rb, k = ra + sep * 0.5;
  cn[0] = dx; cn[1] = dy; cn[2] = dz;
  cp[0] = px + dx * k; cp[1] = py + dy * k; cp[2] = pz + dz * k; cp[3] = sep; cid[0] = 0;
  if (den > 1e-3) return 1;
  
  const e1 = -bb * hb - c, e2 = bb * hb - c, lo = Math.max(-ha, Math.min(e1, e2)), hi = Math.min(ha, Math.max(e1, e2));
  if (!(hi - lo > 1e-4)) return 1;
  cp[0] = x[a3] + ux * lo + dx * k; cp[1] = x[a3 + 1] + uy * lo + dy * k; cp[2] = x[a3 + 2] + uz * lo + dz * k;
  cp[4] = x[a3] + ux * hi + dx * k; cp[5] = x[a3 + 1] + uy * hi + dy * k; cp[6] = x[a3 + 2] + uz * hi + dz * k; cp[7] = sep; cid[1] = 1;
  return 2;
}


export const NEAR = new Float64Array(7);
function pointBox(b) {
  const px = ARG[1], py = ARG[2], pz = ARG[3];
  const near = NEAR;
  const x = S.x, R = S.R, ext = S.ext, b3 = b * 3, b9 = b * 9;
  const dx = px - x[b3], dy = py - x[b3 + 1], dz = pz - x[b3 + 2];
  const lx = dx * R[b9] + dy * R[b9 + 1] + dz * R[b9 + 2], ly = dx * R[b9 + 3] + dy * R[b9 + 4] + dz * R[b9 + 5], lz = dx * R[b9 + 6] + dy * R[b9 + 7] + dz * R[b9 + 8];
  const ex = ext[b3], ey = ext[b3 + 1], ez = ext[b3 + 2];
  const ax = -ex, ay = -ey, az = -ez;
  let qx = lx < ax ? ax : lx, qy = ly < ay ? ay : ly, qz = lz < az ? az : lz;
  if (qx > ex) qx = ex; if (qy > ey) qy = ey; if (qz > ez) qz = ez;
  let nx = lx - qx, ny = ly - qy, nz = lz - qz, d = nx * nx + ny * ny + nz * nz;
  if (d > 1e-18) { d = Math.sqrt(d); nx /= d; ny /= d; nz /= d; }
  else {
    
    const fx = ex - Math.abs(lx), fy = ey - Math.abs(ly), fz = ez - Math.abs(lz);
    nx = ny = nz = 0;
    if (fx <= fy && fx <= fz) { nx = lx < 0 ? -1 : 1; qx = nx * ex; d = -fx; } else if (fy <= fz) { ny = ly < 0 ? -1 : 1; qy = ny * ey; d = -fy; } else { nz = lz < 0 ? -1 : 1; qz = nz * ez; d = -fz; }
  }
  near[0] = x[b3] + qx * R[b9] + qy * R[b9 + 3] + qz * R[b9 + 6]; near[1] = x[b3 + 1] + qx * R[b9 + 1] + qy * R[b9 + 4] + qz * R[b9 + 7]; near[2] = x[b3 + 2] + qx * R[b9 + 2] + qy * R[b9 + 5] + qz * R[b9 + 8];
  near[3] = nx * R[b9] + ny * R[b9 + 3] + nz * R[b9 + 6]; near[4] = nx * R[b9 + 1] + ny * R[b9 + 4] + nz * R[b9 + 7]; near[5] = nx * R[b9 + 2] + ny * R[b9 + 5] + nz * R[b9 + 8];
  near[6] = d;
}
function ballBox(a, b) {
  const margin = ARG[0];
  const cn = CN, cp = CP, cid = CID, near = NEAR;
  const x = S.x, a3 = a * 3, r = S.ext[a3];
  const sep = (ARG[1] = x[a3], ARG[2] = x[a3 + 1], ARG[3] = x[a3 + 2], pointBox(b), near[6]) - r;
  if (sep > margin) return 0;
  
  cn[0] = -near[3]; cn[1] = -near[4]; cn[2] = -near[5];
  cp[0] = near[0] + near[3] * sep * 0.5; cp[1] = near[1] + near[4] * sep * 0.5; cp[2] = near[2] + near[5] * sep * 0.5; cp[3] = sep; cid[0] = 0;
  return 1;
}


let asked = null;
function lays(b) { NEAR[6] = asked(b); }
export function capsuleOn(a, b, pointBox, at = lays) { asked = pointBox; return capsule(a, b, at); }
function capsule(a, b, at) {
  const margin = ARG[0];
  const cn = CN, cp = CP, cid = CID, near = NEAR;
  const x = S.x, R = S.R, ext = S.ext, a3 = a * 3, a9 = a * 9 + 3, r = ext[a3];
  const ux = R[a9], uy = R[a9 + 1], uz = R[a9 + 2], cx = x[a3], cy = x[a3 + 1], cz = x[a3 + 2];
  
  const h = ext[a3 + 1];
  let lo = -h, hi = h, t = 0;
  for (let k = 0; ; k++) {
    ARG[1] = cx + ux * t; ARG[2] = cy + uy * t; ARG[3] = cz + uz * t; at(b);
    const slope = ux * near[3] + uy * near[4] + uz * near[5];
    if (!slope) break;
    if (slope > 0) hi = t; else lo = t;
    
    if (near[6] - r > margin) { if (near[6] - r - margin > hi - lo) return 0; }
    else if (k >= 18) break;
    const next = k ? (lo + hi) * 0.5 : slope > 0 ? lo : hi;
    if (t === next) break;
    t = next;
  }
  const d = near[6], sep = d - r;
  if (sep > margin) return 0;
  const nx = near[3], ny = near[4], nz = near[5];
  cn[0] = -nx; cn[1] = -ny; cn[2] = -nz;
  cp[0] = near[0] + nx * sep * 0.5; cp[1] = near[1] + ny * sep * 0.5; cp[2] = near[2] + nz * sep * 0.5; cp[3] = sep; cid[0] = 2;
  const floor = d + 0.002;
  let from = t, to = t;
  for (let way = -1; way <= 1; way += 2) {
    let end = t, far = h * way;
    for (let k = 0; k <= 10 && end !== far; k++) {
      const m = k ? (end + far) * 0.5 : far;
      ARG[1] = cx + ux * m; ARG[2] = cy + uy * m; ARG[3] = cz + uz * m; at(b);
      if (near[6] <= floor) end = m; else far = m;
    }
    if (way < 0) from = end; else to = end;
  }
  if (to - from < 0.02) return 1;
  let de = (ARG[1] = cx + ux * from, ARG[2] = cy + uy * from, ARG[3] = cz + uz * from, at(b), near[6]) - r;
  cp[0] = near[0] + nx * de * 0.5; cp[1] = near[1] + ny * de * 0.5; cp[2] = near[2] + nz * de * 0.5; cp[3] = de; cid[0] = 0;
  de = (ARG[1] = cx + ux * to, ARG[2] = cy + uy * to, ARG[3] = cz + uz * to, at(b), near[6]) - r;
  cp[4] = near[0] + nx * de * 0.5; cp[5] = near[1] + ny * de * 0.5; cp[6] = near[2] + nz * de * 0.5; cp[7] = de; cid[1] = 1;
  return 2;
}

function keeps(n) {
  const cn = CN, cp = CP, cid = CID;
  if (n <= 4) return n;
  let i0 = 0;
  for (let i = 1; i < n; i++) if (cp[i * 4 + 3] < cp[i0 * 4 + 3]) i0 = i;
  const ax = cp[i0 * 4], ay = cp[i0 * 4 + 1], az = cp[i0 * 4 + 2];
  let i1 = -1, best = -1;
  for (let i = 0; i < n; i++) { if (i === i0) continue; const dx = cp[i * 4] - ax, dy = cp[i * 4 + 1] - ay, dz = cp[i * 4 + 2] - az, d = dx * dx + dy * dy + dz * dz; if (d > best) { best = d; i1 = i; } }
  const bx = cp[i1 * 4] - ax, by = cp[i1 * 4 + 1] - ay, bz = cp[i1 * 4 + 2] - az;
  
  let i2 = -1, i3 = -1, most = 1e-12, least = -1e-12;
  for (let i = 0; i < n; i++) {
    if (i === i0 || i === i1) continue;
    const dx = cp[i * 4] - ax, dy = cp[i * 4 + 1] - ay, dz = cp[i * 4 + 2] - az;
    const s = (by * dz - bz * dy) * cn[0] + (bz * dx - bx * dz) * cn[1] + (bx * dy - by * dx) * cn[2];
    if (s > most) { most = s; i2 = i; } else if (s < least) { least = s; i3 = i; }
  }
  let k = 0;
  for (let i = 0; i < n; i++) if (i === i0 || i === i1 || i === i2 || i === i3) { if (k !== i) { cp[k * 4] = cp[i * 4]; cp[k * 4 + 1] = cp[i * 4 + 1]; cp[k * 4 + 2] = cp[i * 4 + 2]; cp[k * 4 + 3] = cp[i * 4 + 3]; cid[k] = cid[i]; } k++; }
  return k;
}




const CAS = new Float64Array(9), ABS = new Float64Array(10), NEXT = new Int32Array([1, 2, 0, 1]);
function boxBox(a, b) { const n = faced(a, b); return n < 0 ? edges(a, b, -1 - n) : n; }
function edges(a, b, kl) {
  const cn = CN, cp = CP, cid = CID, x = S.x, R = S.R, ext = S.ext, a3 = a * 3, b3 = b * 3, a9 = a * 9, b9 = b * 9, k = (kl / 3) | 0, l = kl % 3, ak = a9 + k * 3, bl = b9 + l * 3;
  const dx = x[b3] - x[a3], dy = x[b3 + 1] - x[a3 + 1], dz = x[b3 + 2] - x[a3 + 2];
  let nx = R[ak + 1] * R[bl + 2] - R[ak + 2] * R[bl + 1], ny = R[ak + 2] * R[bl] - R[ak] * R[bl + 2], nz = R[ak] * R[bl + 1] - R[ak + 1] * R[bl];
  const len = Math.sqrt(nx * nx + ny * ny + nz * nz); nx /= len; ny /= len; nz /= len;
  if (nx * dx + ny * dy + nz * dz < 0) { nx = -nx; ny = -ny; nz = -nz; }
  let px = x[a3], py = x[a3 + 1], pz = x[a3 + 2], qx = x[b3], qy = x[b3 + 1], qz = x[b3 + 2];
  for (let m = 0; m < 3; m++) {
    const am = a9 + m * 3, bm = b9 + m * 3, sa = m === k ? 0 : (nx * R[am] + ny * R[am + 1] + nz * R[am + 2] > 0 ? 1 : -1) * ext[a3 + m], sb = m === l ? 0 : (nx * R[bm] + ny * R[bm + 1] + nz * R[bm + 2] > 0 ? -1 : 1) * ext[b3 + m];
    px += sa * R[am]; py += sa * R[am + 1]; pz += sa * R[am + 2]; qx += sb * R[bm]; qy += sb * R[bm + 1]; qz += sb * R[bm + 2];
  }
  const ux = R[ak], uy = R[ak + 1], uz = R[ak + 2], vx = R[bl], vy = R[bl + 1], vz = R[bl + 2];
  const rx = px - qx, ry = py - qy, rz = pz - qz, bb = ux * vx + uy * vy + uz * vz, c = ux * rx + uy * ry + uz * rz, f = vx * rx + vy * ry + vz * rz, den = 1 - bb * bb;
  const ha = ext[a3 + k], hb = ext[b3 + l];
  let sa = (bb * f - c) / den, sb = (f - bb * c) / den;
  sa = sa < -ha ? -ha : sa > ha ? ha : sa; sb = sb < -hb ? -hb : sb > hb ? hb : sb;
  const wx = qx + vx * sb - px - ux * sa, wy = qy + vy * sb - py - uy * sa, wz = qz + vz * sb - pz - uz * sa, sep = wx * nx + wy * ny + wz * nz;
  cn[0] = nx; cn[1] = ny; cn[2] = nz;
  cp[0] = px + ux * sa + nx * sep * 0.5; cp[1] = py + uy * sa + ny * sep * 0.5; cp[2] = pz + uz * sa + nz * sep * 0.5; cp[3] = sep; cid[0] = 0x8000 | kl;
  return 1;
}
function faced(a, b) {
  const margin = ARG[0];
  const cn = CN, cp = CP, cid = CID, polyA = POLYA, polyB = POLYB, idA = IDA, idB = IDB, CA = CAS, AB = ABS;
  const x = S.x, R = S.R, ext = S.ext, a3 = a * 3, b3 = b * 3, a9 = a * 9, b9 = b * 9;
  const dx = x[b3] - x[a3], dy = x[b3 + 1] - x[a3 + 1], dz = x[b3 + 2] - x[a3 + 2];
  
  for (let k = 0; k < 3; k++) for (let l = 0; l < 3; l++) { const c = R[a9 + k * 3] * R[b9 + l * 3] + R[a9 + k * 3 + 1] * R[b9 + l * 3 + 1] + R[a9 + k * 3 + 2] * R[b9 + l * 3 + 2]; CA[k * 3 + l] = c; AB[k * 3 + l] = Math.abs(c) + 1e-6; }
  const da0 = dx * R[a9] + dy * R[a9 + 1] + dz * R[a9 + 2], da1 = dx * R[a9 + 3] + dy * R[a9 + 4] + dz * R[a9 + 5], da2 = dx * R[a9 + 6] + dy * R[a9 + 7] + dz * R[a9 + 8];
  const ea0 = ext[a3], ea1 = ext[a3 + 1], ea2 = ext[a3 + 2], eb0 = ext[b3], eb1 = ext[b3 + 1], eb2 = ext[b3 + 2];
  let fa = -1e30, ka = 0, fb = -1e30, kb = 0, s;
  s = Math.abs(da0) - (ea0 + eb0 * AB[0] + eb1 * AB[1] + eb2 * AB[2]); if (s > margin) return 0; if (s > fa) { fa = s; ka = 0; }
  s = Math.abs(da1) - (ea1 + eb0 * AB[3] + eb1 * AB[4] + eb2 * AB[5]); if (s > margin) return 0; if (s > fa) { fa = s; ka = 1; }
  s = Math.abs(da2) - (ea2 + eb0 * AB[6] + eb1 * AB[7] + eb2 * AB[8]); if (s > margin) return 0; if (s > fa) { fa = s; ka = 2; }
  const db0 = da0 * CA[0] + da1 * CA[3] + da2 * CA[6], db1 = da0 * CA[1] + da1 * CA[4] + da2 * CA[7], db2 = da0 * CA[2] + da1 * CA[5] + da2 * CA[8];
  s = Math.abs(db0) - (eb0 + ea0 * AB[0] + ea1 * AB[3] + ea2 * AB[6]); if (s > margin) return 0; if (s > fb) { fb = s; kb = 0; }
  s = Math.abs(db1) - (eb1 + ea0 * AB[1] + ea1 * AB[4] + ea2 * AB[7]); if (s > margin) return 0; if (s > fb) { fb = s; kb = 1; }
  s = Math.abs(db2) - (eb2 + ea0 * AB[2] + ea1 * AB[5] + ea2 * AB[8]); if (s > margin) return 0; if (s > fb) { fb = s; kb = 2; }
  let ke = -1, le = 0;
  AB[9] = -1e30;
  for (let k = 0; k < 3; k++) {
    const k1 = k === 2 ? 0 : k + 1, k2 = k === 0 ? 2 : k - 1, eak1 = ext[a3 + k1], eak2 = ext[a3 + k2], dk1 = k1 === 0 ? da0 : k1 === 1 ? da1 : da2, dk2 = k2 === 0 ? da0 : k2 === 1 ? da1 : da2;
    for (let l = 0; l < 3; l++) {
      const c1 = CA[k1 * 3 + l], c2 = CA[k2 * 3 + l], len2 = c1 * c1 + c2 * c2;
      if (len2 < 1e-6) continue;
      const l1 = l === 2 ? 0 : l + 1, l2 = l === 0 ? 2 : l - 1;
      const ra = eak1 * AB[k2 * 3 + l] + eak2 * AB[k1 * 3 + l], rb = ext[b3 + l1] * AB[k * 3 + l2] + ext[b3 + l2] * AB[k * 3 + l1];
      s = (Math.abs(dk2 * c1 - dk1 * c2) - ra - rb) / Math.sqrt(len2);
      if (s > margin) return 0;
      if (s > AB[9]) { AB[9] = s; ke = k; le = l; }
    }
  }
  const face = fa > fb ? fa : fb, edge = -1 - ke * 3 - le;
  if (ke >= 0 && 0.95 * AB[9] > face + 0.01) return edge;
  
  const flip = 0.95 * fb > fa + 0.01, r = flip ? b : a, c = flip ? a : b, kr = flip ? kb : ka;
  const r3 = r * 3, c3 = c * 3, r9 = r * 9, c9 = c * 9, rk = r9 + kr * 3;
  const ddx = x[c3] - x[r3], ddy = x[c3 + 1] - x[r3 + 1], ddz = x[c3 + 2] - x[r3 + 2];
  const sign = ddx * R[rk] + ddy * R[rk + 1] + ddz * R[rk + 2] > 0 ? 1 : -1, nx = sign * R[rk], ny = sign * R[rk + 1], nz = sign * R[rk + 2];
  
  let kc = 0, mc = 0;
  for (let m = 0; m < 3; m++) { const cm = c9 + m * 3, d = nx * R[cm] + ny * R[cm + 1] + nz * R[cm + 2]; if (Math.abs(d) > Math.abs(mc)) { mc = d; kc = m; } }
  const sc = mc > 0 ? -1 : 1, c1 = NEXT[kc], c2 = NEXT[kc + 1], ck = c9 + kc * 3, cu = c9 + c1 * 3, cv = c9 + c2 * 3;
  const eu = ext[c3 + c1], ev = ext[c3 + c2], ec = sc * ext[c3 + kc];
  const fx = x[c3] + ec * R[ck], fy = x[c3 + 1] + ec * R[ck + 1], fz = x[c3 + 2] + ec * R[ck + 2];
  let n = 4, from = polyA, to = polyB, fid = idA, tid = idB;
  for (let i = 0; i < 4; i++) { const su = i === 0 || i === 3 ? -eu : eu, sv = i < 2 ? -ev : ev; from[i * 3] = fx + su * R[cu] + sv * R[cv]; from[i * 3 + 1] = fy + su * R[cu + 1] + sv * R[cv + 1]; from[i * 3 + 2] = fz + su * R[cu + 2] + sv * R[cv + 2]; fid[i] = i + 1; }
  
  for (let side = 0; side < 4 && n > 0; side++) {
    const m = NEXT[kr + (side >> 1)], sg = side & 1 ? -1 : 1, rm = r9 + m * 3, e = ext[r3 + m];
    const sx = sg * R[rm], sy = sg * R[rm + 1], sz = sg * R[rm + 2], off = sx * x[r3] + sy * x[r3 + 1] + sz * x[r3 + 2] + e;
    n = cut(from, fid, to, tid, n, sx, sy, sz, off, 16 + side * 64, true);
    const p = from; from = to; to = p; const q = fid; fid = tid; tid = q;
  }
  const off = nx * x[r3] + ny * x[r3 + 1] + nz * x[r3 + 2] + ext[r3 + kr], key = ((flip ? 1 : 0) | (kr << 1) | (sign > 0 ? 8 : 0) | (kc << 4) | (sc > 0 ? 64 : 0)) << 9;
  let k = 0;
  for (let i = 0; i < n; i++) k = touch(cp, cid, from, i * 3, nx, ny, nz, off, key | fid[i], k);
  if (k === 0) return 0;
  const out = flip ? -1 : 1;
  cn[0] = nx * out; cn[1] = ny * out; cn[2] = nz * out;
  return keeps(k);
}


function narrow(a, b) {
  const cn = CN, sa = S.shape[a], sb = S.shape[b];
  if (sa > BOX || sb > BOX) { if (S.narrow === null) return 0; const got = S.narrow(a, b, cn, CP, CID); return got < 0 ? keeps(-got) : got; }
  const flip = sa > sb, i = flip ? b : a, j = flip ? a : b, si = flip ? sb : sa, sj = flip ? sa : sb;
  let n = 0;
  if (sj === BOX) n = si === BALL ? ballBox(i, j) : si === CAPSULE ? capsule(i, j, pointBox) : boxBox(i, j);
  else if (si === CAPSULE) n = capsuleCapsule(i, j);
  else {
    const cp = CP, x = S.x, R = S.R, ext = S.ext, i3 = i * 3, j3 = j * 3, j9 = j * 9 + 3, ri = ext[i3], rj = ext[j3], ix = x[i3], iy = x[i3 + 1], iz = x[i3 + 2], jx = x[j3], jy = x[j3 + 1], jz = x[j3 + 2];
    
    const u = (ix - jx) * R[j9] + (iy - jy) * R[j9 + 1] + (iz - jz) * R[j9 + 2], h = ext[j3 + 1], t = u < -h ? -h : u > h ? h : u, ax = jx + R[j9] * t, ay = jy + R[j9 + 1] * t, az = jz + R[j9 + 2] * t;
    let dx = (sj === BALL ? jx : ax) - ix, dy = (sj === BALL ? jy : ay) - iy, dz = (sj === BALL ? jz : az) - iz;
    const d2 = dx * dx + dy * dy + dz * dz, r = ri + rj + ARG[0], d = Math.sqrt(d2), sep = d - ri - rj, k = ri + sep * 0.5;
    if (d > 1e-9) { dx /= d; dy /= d; dz /= d; } else { dx = 0; dy = 1; dz = 0; }
    if (!(d2 > r * r)) { cn[0] = dx; cn[1] = dy; cn[2] = dz; cp[0] = ix + dx * k; cp[1] = iy + dy * k; cp[2] = iz + dz * k; cp[3] = sep; CID[0] = 0; n = 1; }
  }
  if (flip) { cn[0] = -cn[0]; cn[1] = -cn[1]; cn[2] = -cn[2]; }
  return n;
}


export const heeds = (a, b) => (S.layer[a] & S.mask[b]) !== 0 && (S.layer[b] & S.mask[a]) !== 0;

function tried(a, b) {
  const kind = S.kind, lock = S.lock;
  if (kind[a] !== DYNAMIC && kind[b] !== DYNAMIC && !(kind[a] === KINEMATIC && (lock[b] & RESTS)) && !(kind[b] === KINEMATIC && (lock[a] & RESTS))) return false;
  return heeds(a, b) && !(a !== 0 && S.joints !== null && S.joints.m > 0 && S.joints.joined(a, b));
}

function ofTris(a, b) { return S.land === null ? -1 : a === 0 || S.shape[a] === TRI ? a : S.shape[b] === TRI ? b : -1; }
function stays(i) { return S.shape[i] >= BOX && (S.kind[i] === KINEMATIC || (S.kind[i] === STATIC && (S.lock[i] & RESTS) === 0)); }
function byFaces(a, b) { const on = ofTris(a, b); if (on >= 0 || S.land === null || !S.faces) return on; return stays(a) ? (stays(b) ? -1 : a) : stays(b) ? b : -1; }





let YA = null, YB = null, YT = null, XA = null, XB = null, XT = null, nx = 0, amask = 0;
function apartAdd(a, b, t) {
  if (nx === XA.length) {
    const size = nx ? nx * 2 : 1024;
    try { const xa = i32(XA, size), xb = i32(XB, size), xt = i32(XT, size); XA = xa; XB = xb; XT = xt; } catch { return; }
  }
  XA[nx] = a; XB[nx] = b; XT[nx] = t; nx++;
}
export function collide(dt) {
  const x = S.x, q = S.q, v = S.v, w = S.w, all = S.all, tick = S.tick;
  const np = S.np;
  const sx = S.sx, sq = S.sq, movedAt = S.movedAt, born = S.born, swept = S.swept;
  for (let i = 0; i < S.nall; i++) {
    const k = all[i], k3 = k * 3, k4 = k * 4, ex = x[k3] - sx[k3], ey = x[k3 + 1] - sx[k3 + 1], ez = x[k3 + 2] - sx[k3 + 2], dot = q[k4] * sq[k4] + q[k4 + 1] * sq[k4 + 1] + q[k4 + 2] * sq[k4 + 2] + q[k4 + 3] * sq[k4 + 3];
    const go = (v[k3] * v[k3] + v[k3 + 1] * v[k3 + 1] + v[k3 + 2] * v[k3 + 2]) * dt * dt, turn = (w[k3] * w[k3] + w[k3 + 1] * w[k3 + 1] + w[k3 + 2] * w[k3 + 2]) * dt * dt;
    if (born[k] !== 0 || !(ex * ex + ey * ey + ez * ez < 2.5e-7 && dot * dot > 0.99999994 && go < 2.5e-7 && turn < 2.5e-7)) { sx[k3] = x[k3]; sx[k3 + 1] = x[k3 + 1]; sx[k3 + 2] = x[k3 + 2]; sq[k4] = q[k4]; sq[k4 + 1] = q[k4 + 1]; sq[k4 + 2] = q[k4 + 2]; sq[k4 + 3] = q[k4 + 3]; movedAt[k] = tick; }
    turned(k);
    if (swept[k] !== tick && swept[k] !== -tick) boxed(k);
  }
  trim();
  
  
  { let t = 64; while (t < S.nm * 2) t *= 2; if (S.table.length < t) S.table = new Int32Array(t); else S.table.fill(0, 0, t); S.tmask = t - 1; }
  
  let on = S.nm;
  if (on > pCap && !reserveWork(fitM(on) * PRIOR.size)) {
    cutContacts(pCap);
    on = S.nm;
  }
  const mA = S.mA, mB = S.mB, mN = S.mN, mAt = S.mAt, mF = S.mF, pF = S.pF, pId = S.pId, mP = S.mP, oA = S.oA, oB = S.oB, oN = S.oN, oAt = S.oAt, oId = S.oId, oJ = S.oJ, oT = S.oT, oP = S.oP, oG = S.oG, oPt = S.oPt;
  const table = S.table, tmask = S.tmask, mOf = S.mOf;
  for (let m = 0; m < on; m++) {
    const a = mA[m], b = mB[m], n = mN[m], f = m * MS, g = m * 19;
    mOf[a] = mOf[b] = 0;
    oA[m] = a; oB[m] = b; oN[m] = n; oAt[m] = mAt[m]; oPt[m] = mP[m];
    oG[g] = mF[f]; oG[g + 1] = mF[f + 1]; oG[g + 2] = mF[f + 2];
    for (let k = 0; k < n; k++) { const u = (m * 4 + k) * PS, o = (m * 4 + k) * 3; oId[m * 4 + k] = pId[m * 4 + k]; oJ[m * 4 + k] = pF[u + 14]; oP[o] = pF[u + 21]; oP[o + 1] = pF[u + 22]; oP[o + 2] = pF[u + 23]; oG[g + 3 + k * 4] = pF[u + 18]; oG[g + 4 + k * 4] = pF[u + 19]; oG[g + 5 + k * 4] = pF[u + 20]; oG[g + 6 + k * 4] = pF[u + 12]; }
    
    oT[m * 4] = mF[f + 11] * mF[f + 3] + mF[f + 12] * mF[f + 6]; oT[m * 4 + 1] = mF[f + 11] * mF[f + 4] + mF[f + 12] * mF[f + 7]; oT[m * 4 + 2] = mF[f + 11] * mF[f + 5] + mF[f + 12] * mF[f + 8]; oT[m * 4 + 3] = mF[f + 13];
    
    if (born[a] !== 0 || born[b] !== 0 || (m && mA[m - 1] === a && mB[m - 1] === b)) continue;
    let h = (Math.imul(a, 73856093) ^ Math.imul(b, 19349663)) & tmask;
    while (table[h] !== 0) h = (h + 1) & tmask;
    table[h] = m + 1;
  }
  for (let i = 0; i < S.nall; i++) born[all[i]] = 0;
  S.on = on;
  
  { let t = 64; while (t < S.ny * 2) t *= 2; if (S.atable.length < t) S.atable = new Int32Array(t); else S.atable.fill(0, 0, t); amask = t - 1; }
  YA = S.ya; YB = S.yb; YT = S.yt; XA = S.xa; XB = S.xb; XT = S.xt; nx = 0;
  const atable = S.atable, ny = S.ny;
  for (let m = 0; m < ny; m++) { let h = (Math.imul(YA[m], 73856093) ^ Math.imul(YB[m], 19349663)) & amask; while (atable[h] !== 0) h = (h + 1) & amask; atable[h] = m + 1; }
  S.nm = 0;
  for (let i = 0; i < S.nall; i++) S.th[all[i]] = 0;
  testsOf(0, np, dt);
  S.ya = XA; S.yb = XB; S.yt = XT; S.xa = YA; S.xb = YB; S.xt = YT; S.ny = nx;
}

export function collides(from, dt) {
  const np = S.np;
  for (let p = from; p < np; p++) for (let i = S.pa[p]; ; i = S.pb[p]) { turned(i); if (S.swept[i] !== S.tick && S.swept[i] !== -S.tick) boxed(i); if (i === S.pb[p]) break; }
  testsOf(from, np, dt);
  S.ya = XA; S.yb = XB; S.yt = XT; S.ny = nx;
}

let ORD = new Int32Array(2048), IS = new Int32Array(2048);
function testsOf(from, np, dt) {
  const cn = CN, cp = CP, cid = CID, x = S.x, v = S.v, R = S.R, rad = S.rad, pa = S.pa, pb = S.pb, tick = S.tick, movedAt = S.movedAt, many = S.many, table = S.table, tmask = S.tmask, atable = S.atable;
  const { oA, oB, oN, oAt, oId, oJ, oT, oP, oG, oPt } = S; let nm = S.nm;
  
  if (S.tn.length < np) S.tn = i32(S.tn, S.pa.length);
  const th = S.th, tn = S.tn;
  
  if (IS.length < np - from) IS = new Int32Array(2 * (np - from));
  for (let p = np - 1; p >= from; p--) { const a = pa[p], b = pb[p], on = tried(a, b) ? byFaces(a, b) : -2; IS[p - from] = on; if (on >= 0) { tn[p] = th[a + b - on]; th[a + b - on] = p + 1; } }
  S.dt = dt; S.tests = (S.tests + 1) | 0;
  
  if (ORD.length < np - from) ORD = new Int32Array(2 * (np - from));
  let end = 0;
  for (let p = from; p < np; p++) {
    const a = pa[p], b = pb[p], on = IS[p - from];
    if (on === -2) continue;
    if (on < 0) ORD[end++] = p; else if (th[a + b - on] === p + 1) for (let q = p + 1; q > from; q = tn[q - 1]) ORD[end++] = q - 1;
  }
  pairs: for (let at = 0; at < end; at++) {
    const p = ORD[at], a = pa[p], b = pb[p];
    const a3 = a * 3, b3 = b * 3, dx = x[b3] - x[a3], dy = x[b3 + 1] - x[a3 + 1], dz = x[b3 + 2] - x[a3 + 2];
    const rvx = v[b3] - v[a3], rvy = v[b3 + 1] - v[a3 + 1], rvz = v[b3 + 2] - v[a3 + 2];
    
    const margin = MET + Math.sqrt(rvx * rvx + rvy * rvy + rvz * rvz) * dt, reach = rad[a] + rad[b] + margin;
    
    if (a !== 0 && (dx * dx + dy * dy + dz * dz > reach * reach || Math.abs(dx) > box[a3] + box[b3] + margin || Math.abs(dy) > box[a3 + 1] + box[b3 + 1] + margin || Math.abs(dz) > box[a3 + 2] + box[b3 + 2] + margin)) {
      
      const of = a + b - IS[p - from];
      if (IS[p - from] >= 0 && (S.cleared[of] !== S.tests || S.clear[of] > margin)) { S.cleared[of] = S.tests; S.clear[of] = margin; }
      continue;
    }
    const since = movedAt[a] > movedAt[b] ? movedAt[a] : movedAt[b], hash = Math.imul(a, 73856093) ^ Math.imul(b, 19349663);
    const on = IS[p - from], of = a + b - on, landed = on >= 0, wide = many[a] > 1 || many[b] > 1 || landed;
    
    let o = -1;
    for (let h = hash & tmask; table[h] !== 0; h = (h + 1) & tmask) { const m = table[h] - 1; if (oA[m] === a && oB[m] === b) { o = m; break; } }
    
    let past = o + 1, next = o;
    if (wide && o >= 0) while (past < S.on && oA[past] === a && oB[past] === b) past++;
    if (o >= 0 && oAt[o] > since) {
      
      for (let m = o; m < past; m++) {
        if (nm === S.mcap && !reserveC(nextM(nm), nm)) break pairs;
        const { mA, mB, mN, mAt, mF, pF, pId, mP, mNew } = S;
        const n = oN[m], g = m * 19, f = nm * MS;
        mA[nm] = a; mB[nm] = b; mN[nm] = n; mAt[nm] = oAt[m]; mNew[nm] = 0; mP[nm] = oPt[m];
        mF[f] = oG[g]; mF[f + 1] = oG[g + 1]; mF[f + 2] = oG[g + 2];
        for (let k = 0; k < n; k++) { const u = (nm * 4 + k) * PS, w = (m * 4 + k) * 3; pF[u + 18] = oG[g + 3 + k * 4]; pF[u + 19] = oG[g + 4 + k * 4]; pF[u + 20] = oG[g + 5 + k * 4]; pF[u + 12] = oG[g + 6 + k * 4]; pF[u + 14] = oJ[m * 4 + k]; pF[u + 21] = oP[w]; pF[u + 22] = oP[w + 1]; pF[u + 23] = oP[w + 2]; pId[nm * 4 + k] = oId[m * 4 + k]; }
        mF[f + 11] = oT[m * 4]; mF[f + 12] = oT[m * 4 + 1]; mF[f + 13] = oT[m * 4 + 2]; mF[f + 14] = oT[m * 4 + 3];
        nm++;
      }
      continue;
    }
    if (o < 0) {
      
      let apart = 0;
      for (let h = hash & amask; atable[h] !== 0; h = (h + 1) & amask) { const m = atable[h] - 1; if (YA[m] === a && YB[m] === b) { apart = YT[m]; break; } }
      if (apart > since) { apartAdd(a, b, apart); continue; }
    }
    ARG[0] = margin;
    if (landed) S.cleared[of] = S.tests;
    const a9 = a * 9, base = nm;
    let touched = false;
    
    
    
    
    const SAME_NORMAL = 0.99;
    for (let part = landed ? S.land(on, of, 0, CN, CP, CID) : wide ? S.parts(a, b, 0) : 0; part >= 0; part = landed ? S.land(on, of, part + 1, CN, CP, CID) : wide ? S.parts(a, b, part + 1) : -1) {
      
      if (on === b) { cn[0] = -cn[0]; cn[1] = -cn[1]; cn[2] = -cn[2]; }
      let n = landed ? keeps(S.landed) : narrow(a, b);
      
      if (n !== 0 && wide && !landed && S.kept !== null) n = S.kept(a, b, n, p, CN, CP);
      if (n === 0) continue;
      if (wide && !landed) { const tag = Math.imul(part + 1, 2654435761); for (let k = 0; k < n; k++) cid[k] ^= tag; }
      let dst = -1;
      if (wide && !landed) {
        const mF = S.mF;
        for (let m = base; m < nm; m++) { const f = m * MS; if (mF[f] * cn[0] + mF[f + 1] * cn[1] + mF[f + 2] * cn[2] > SAME_NORMAL) { dst = m; break; } }
      }
      if (dst >= 0) {
        const { mN, mF, pF, pId } = S, f = dst * MS, oldN = mN[dst];
        let deepOld = 1e30, deepNew = 1e30;
        for (let k = 0; k < n; k++) if (cp[k * 4 + 3] < deepNew) deepNew = cp[k * 4 + 3];
        for (let k = 0; k < oldN; k++) {
          const u = (dst * 4 + k) * PS, c = (n + k) * 4;
          cp[c] = pF[u + 18]; cp[c + 1] = pF[u + 19]; cp[c + 2] = pF[u + 20]; cp[c + 3] = pF[u + 12]; cid[n + k] = pId[dst * 4 + k];
          if (pF[u + 12] < deepOld) deepOld = pF[u + 12];
        }
        if (deepNew < deepOld) { mF[f] = cn[0]; mF[f + 1] = cn[1]; mF[f + 2] = cn[2]; }
        else { cn[0] = mF[f]; cn[1] = mF[f + 1]; cn[2] = mF[f + 2]; }
        const kept = keeps(n + oldN);
        mN[dst] = kept;
        for (let k = 0; k < kept; k++) {
          const u = (dst * 4 + k) * PS, px = cp[k * 4], py = cp[k * 4 + 1], pz = cp[k * 4 + 2], rx = px - x[a3], ry = py - x[a3 + 1], rz = pz - x[a3 + 2];
          pF[u + 18] = px; pF[u + 19] = py; pF[u + 20] = pz; pF[u + 12] = cp[k * 4 + 3]; pF[u + 14] = 0; pId[dst * 4 + k] = cid[k];
          pF[u + 21] = rx * R[a9] + ry * R[a9 + 1] + rz * R[a9 + 2]; pF[u + 22] = rx * R[a9 + 3] + ry * R[a9 + 4] + rz * R[a9 + 5]; pF[u + 23] = rx * R[a9 + 6] + ry * R[a9 + 7] + rz * R[a9 + 8];
        }
      } else {
        if (nm === S.mcap && !reserveC(nextM(nm), nm)) break pairs;
        const { mA, mB, mN, mAt, mF, pF, pId, mP, mNew } = S;
        const f = nm * MS;
        
        mA[nm] = a; mB[nm] = b; mN[nm] = n; mAt[nm] = tick; mNew[nm] = o < 0 && !touched ? 1 : 0; mP[nm] = part;
        mF[f] = cn[0]; mF[f + 1] = cn[1]; mF[f + 2] = cn[2];
        mF[f + 11] = mF[f + 12] = mF[f + 13] = mF[f + 14] = 0;
        for (let k = 0; k < n; k++) {
          const u = (nm * 4 + k) * PS, px = cp[k * 4], py = cp[k * 4 + 1], pz = cp[k * 4 + 2], rx = px - x[a3], ry = py - x[a3 + 1], rz = pz - x[a3 + 2];
          pF[u + 18] = px; pF[u + 19] = py; pF[u + 20] = pz; pF[u + 12] = cp[k * 4 + 3]; pF[u + 14] = 0; pId[nm * 4 + k] = cid[k];
          
          pF[u + 21] = rx * R[a9] + ry * R[a9 + 1] + rz * R[a9 + 2]; pF[u + 22] = rx * R[a9 + 3] + ry * R[a9 + 4] + rz * R[a9 + 5]; pF[u + 23] = rx * R[a9 + 6] + ry * R[a9 + 7] + rz * R[a9 + 8];
        }
        nm++;
      }
      touched = true;
    }
    if (o >= 0 && nm > base) {
      const { mN, mF, pF, pId, mP } = S;
      for (let m = base; m < nm; m++) {
        let om = o;
        if (landed) { const pt = mP[m]; while (next < past && oPt[next] < pt) next++; om = next < past && oPt[next] === pt ? next : -1; }
        else if (wide) {
          const f = m * MS, nx = mF[f], ny = mF[f + 1], nz = mF[f + 2];
          let bestDot = SAME_NORMAL; om = -1;
          for (let q = o; q < past; q++) { const g = q * 19, dot = oG[g] * nx + oG[g + 1] * ny + oG[g + 2] * nz; if (dot > bestDot) { bestDot = dot; om = q; } }
        }
        if (om < 0) continue;
        const n = mN[m], f = m * MS;
        let used = 0, lost = 0;
        for (let k = 0; k < n; k++) { let j = 0; const id = pId[m * 4 + k]; while (j < oN[om] && oId[om * 4 + j] !== id) j++; if (j < oN[om]) { pF[(m * 4 + k) * PS + 14] = oJ[om * 4 + j]; used |= 1 << j; } else lost |= 1 << k; }
        for (let k = 0; lost !== 0 && k < n; k++) {
          if ((lost >> k & 1) === 0) continue;
          const u = (m * 4 + k) * PS; let best = 9e-4, at = -1;
          for (let j = 0; j < oN[om]; j++) { if (used >> j & 1) continue; const w = (om * 4 + j) * 3, ex = pF[u + 21] - oP[w], ey = pF[u + 22] - oP[w + 1], ez = pF[u + 23] - oP[w + 2], d = ex * ex + ey * ey + ez * ez; if (d < best) { best = d; at = j; } }
          if (at >= 0) { pF[u + 14] = oJ[om * 4 + at]; used |= 1 << at; }
        }
        
        mF[f + 11] = oT[om * 4]; mF[f + 12] = oT[om * 4 + 1]; mF[f + 13] = oT[om * 4 + 2]; mF[f + 14] = oT[om * 4 + 3];
      }
    }
    if (!touched) apartAdd(a, b, tick);
  }
  
  const { mOf, mNext, mA, mB } = S;
  for (let m = S.nm; m < nm; m++) { const a = mA[m], b = mB[m], k = m * 2; mNext[k] = mOf[a]; mOf[a] = k + 1; mNext[k + 1] = mOf[b]; mOf[b] = k + 2; }
  S.nm = nm; S.dt = 0;
}





const BINS = new Int32Array(256), LOW = new Uint8Array(new Float64Array([1]).buffer)[0] ? 7 : 0;
function goes(i) { const v = S.v, w = S.w, i3 = i * 3; return S.kind[i] === KINEMATIC && (v[i3] !== 0 || v[i3 + 1] !== 0 || v[i3 + 2] !== 0 || w[i3] !== 0 || w[i3 + 1] !== 0 || w[i3 + 2] !== 0); }
let sunk = 0, stops = 1, lists = false;


const step = new Float64Array(12), tally = new Int32Array(6);
function prepare(parts, hertz, dt, want) {
  const J = S.joints;
  let nm = S.nm;
  
  
  if (nm > sCap && !reserveWork(fitM(nm) * (want>1 ? PRIOR.size : SOLVE.size))) {
    cutContacts(sCap);
    nm = S.nm;
  }
  
  
  if (want>1 && !team) startTeam(Worker.nativeCores);
  let order = S.order, linked = 0;
  
  const gl = Math.sqrt(S.g[0] * S.g[0] + S.g[1] * S.g[1] + S.g[2] * S.g[2]), l = gl + (gl > 0 ? 0 : 1), upx = -S.g[0] / l, upy = -S.g[1] / l, upz = -S.g[2] / l;
  const mA=S.mA, mB=S.mB, mF=S.mF, im=S.im, tick=S.tick;
  
  
  const bk = S.bk, bkAt = S.bkAt;
  for (let m = 0; m < nm; m++) {
    const a = mA[m], b = mB[m], ima = im[a], imb = im[b];
    const f = m * MS; order[m] = m;
    
    const ta = J !== null && J.within(a), tb = J !== null && J.within(b);
    mF[f + 57] = !ta && !tb ? 0 : (ta || ima === 0) && (tb || imb === 0) && ta !== tb ? 1 : 2;
    if (mF[f + 57] !== 0) S.last[linked++] = m;
    if ((ima === 0) === (imb === 0)) continue;
    const nx = mF[f], ny = mF[f + 1], nz = mF[f + 2], lift = nx * upx + ny * upy + nz * upz, o = ima === 0 ? a : b, of = a + b - o, way = ima === 0 ? 1 : -1;
    
    const i = goes(o) || lift < -0.7 || lift > 0.7 ? 0 : of, i3 = i * 3;
    bk[i3] = nx * way; bk[i3 + 1] = ny * way; bk[i3 + 2] = nz * way; bkAt[i] = tick;
  }
  step[0]=dt; step[1]=parts; step[2]=hertz;
  step[3]=S.g[0]; step[4]=S.g[1]; step[5]=S.g[2];
  step[6]=upx; step[7]=upy; step[8]=upz; step[9]=tick; step[10]=+S.belts; step[11]=1;
  if (!(want >= 2 && nm >= 2 && team?.divide?.(S, step, want, tally)))
    coefficients(0, nm, step, tally, 0);
  const still=tally[0], moving=tally[1], sorted=!tally[2];
  lists=!!tally[3]; sunk=tally[4]; stops=tally[5];
  for (let i=0; i<linked; i++) J.weighs(S.last[i]);
  if (!sorted) S.order = order = rise(nm, order);
  if (J !== null) J.sorts(order, nm);
  if (lists) {
    const first = S.first, last = S.last;
    let a = 0, b = moving, c = moving + still, x = moving, y = nm;
    for (let i = 0; i < nm; i++) {
      const m = order[i], l = mF[m * MS + 51];
      first[l === 4 ? a++ : l === 3 ? b++ : c++] = m;
      last[l === 4 ? --x : --y] = m;
    }
  }
}



export function coefficients(from, end, args, count, slot) {
  const dt=args[0], parts=args[1], h=dt/parts, hertz=args[2], gx=args[3], gy=args[4], gz=args[5];
  const upx=args[6], upy=args[7], upz=args[8], bk=S.bk, bkAt=S.bkAt;
  let still=0, moving=0, sorted=true, lists=false, sunk=0, stops=1;
  const x = S.x, v = S.v, w = S.w, im = S.im, iw = S.iw, fr = S.fr, re = S.re, mA = S.mA, mB = S.mB, mN = S.mN, mF = S.mF, pF = S.pF, mK = S.mK, key = S.key, belts = args[10], lean = S.lean, leant = S.leant, tick = args[9], bear = S.bear;
  for (let m = from; m < end; m++) {
    const a = mA[m], b = mB[m], n = mN[m], f = m * MS, a3 = a * 3, b3 = b * 3, a6 = a * 6, b6 = b * 6;
    let nx = mF[f], ny = mF[f + 1], nz = mF[f + 2]; const ima = im[a], imb = im[b], both = ima * imb > 0, on = ima === 0 ? a : b, up = nx * upx + ny * upy + nz * upz;
    
    
    if (!both && S.kind[on] === KINEMATIC && (S.lock[on] & 2) !== 0 && (up > 0.7 || up < -0.7)) { const way = up > 0 ? 1 : -1; mF[f] = nx = upx * way; mF[f + 1] = ny = upy * way; mF[f + 2] = nz = upz * way; }
    
    const lift = both ? up : 0;
    let lies = lift > 0.7 ? 1 : lift < -0.7 ? 2 : both ? -1 : 3, deep = 0, fa = 0, fb = 0;
    if (lies < 0) {
      
      lies = (bkAt[a] === tick) & (bk[a3] * nx + bk[a3 + 1] * ny + bk[a3 + 2] * nz > 0.7) ? 1 : (bkAt[b] === tick) & (bk[b3] * nx + bk[b3 + 1] * ny + bk[b3 + 2] * nz < -0.7) ? 2 : 0;
      if (lies) lists = true;
    } else if (lies === 3) {
      if (goes(on)) { lies = 4; lists = true; moving++; } else still++;
    }
    const a00 = iw[a6], a01 = iw[a6 + 1], a02 = iw[a6 + 2], a11 = iw[a6 + 3], a12 = iw[a6 + 4], a22 = iw[a6 + 5];
    const b00 = iw[b6], b01 = iw[b6 + 1], b02 = iw[b6 + 2], b11 = iw[b6 + 3], b12 = iw[b6 + 4], b22 = iw[b6 + 5];
    let cx = 0, cy = 0, cz = 0, at = m * 20;
    for (let k = 0; k < n; k++) {
      const q = (m * 4 + k) * PS, px = pF[q + 18], py = pF[q + 19], pz = pF[q + 20];
      cx += px; cy += py; cz += pz;
      const rax = px - x[a3], ray = py - x[a3 + 1], raz = pz - x[a3 + 2], rbx = px - x[b3], rby = py - x[b3 + 1], rbz = pz - x[b3 + 2];
      const anx = ray * nz - raz * ny, any = raz * nx - rax * nz, anz = rax * ny - ray * nx, bnx = rby * nz - rbz * ny, bny = rbz * nx - rbx * nz, bnz = rbx * ny - rby * nx;
      const iax = a00 * anx + a01 * any + a02 * anz, iay = a01 * anx + a11 * any + a12 * anz, iaz = a02 * anx + a12 * any + a22 * anz;
      const ibx = b00 * bnx + b01 * bny + b02 * bnz, iby = b01 * bnx + b11 * bny + b12 * bnz, ibz = b02 * bnx + b12 * bny + b22 * bnz;
      pF[q] = anx; pF[q + 1] = any; pF[q + 2] = anz; pF[q + 3] = bnx; pF[q + 4] = bny; pF[q + 5] = bnz;
      pF[q + 6] = iax; pF[q + 7] = iay; pF[q + 8] = iaz; pF[q + 9] = ibx; pF[q + 10] = iby; pF[q + 11] = ibz;
      for (let j = 0; j <= k; j++) {
        const u = (m * 4 + j) * PS, ka = ima + pF[u] * iax + pF[u + 1] * iay + pF[u + 2] * iaz, kb = imb + pF[u + 3] * ibx + pF[u + 4] * iby + pF[u + 5] * ibz;
        mK[at] = ka + kb;
        if (lies === 1 || lies === 2) mK[at + 10] = lies === 1 ? kb : ka;
        at++;
      }
      const k0 = mK[at - 1];
      pF[q + 13] = k0 > 0 ? 1 / k0 : 0;
      
      const closes = nx * (v[b3] - v[a3]) + ny * (v[b3 + 1] - v[a3 + 1]) + nz * (v[b3 + 2] - v[a3 + 2]) + w[b3] * bnx + w[b3 + 1] * bny + w[b3 + 2] * bnz - w[a3] * anx - w[a3 + 1] * any - w[a3 + 2] * anz;
      pF[q + 15] = closes; pF[q + 16] = 0;
      const ca = -closes - (w[a3] * anx + w[a3 + 1] * any + w[a3 + 2] * anz), cb = -closes + w[b3] * bnx + w[b3 + 1] * bny + w[b3 + 2] * bnz;
      if (ca > fa) fa = ca; if (cb > fb) fb = cb;
      
      
      if ((closes < -1 || pF[q + 12] > MET) && lies < 3) lies = 0;
      
      if (pF[q + 12] < -dt) deep = pF[q + 12] < -4 * dt ? 4 : Math.max(deep, 1);
    }
    mF[f + 51] = lies; mF[f + 54] = deep; sunk += deep; if (deep > 1 && !both && S.kind[on] === KINEMATIC) stops = deep; S.mH[m * 2] = fa; S.mH[m * 2 + 1] = fb;
    const most = (both ? 0 : bear[on]) * h / n;
    mF[f + 55] = most;
    if (most > 0) for (let k = 0; k < n; k++) { const q = (m * 4 + k) * PS; if (pF[q + 14] > most) pF[q + 14] = most; }
    cx /= n; cy /= n; cz /= n;
    for (let k = 0; k < n; k++) { const q = (m * 4 + k) * PS, ex = pF[q + 18] - cx, ey = pF[q + 19] - cy, ez = pF[q + 20] - cz; pF[q + 17] = Math.sqrt(ex * ex + ey * ey + ez * ez); }
    
    const side = nx * nx > 0.33, p = side ? nx : nz, l = 1 / Math.sqrt(ny * ny + p * p), yl = ny * l, pl = p * l, ly = -yl, lp = -pl, tx = side ? yl : 0, ty = side ? lp : pl, tz = side ? 0 : ly;
    const sx = ny * tz - nz * ty, sy = nz * tx - nx * tz, sz = nx * ty - ny * tx;
    const ox = mF[f + 11], oy = mF[f + 12], oz = mF[f + 13];
    mF[f + 3] = tx; mF[f + 4] = ty; mF[f + 5] = tz; mF[f + 6] = sx; mF[f + 7] = sy; mF[f + 8] = sz;
    mF[f + 11] = ox * tx + oy * ty + oz * tz; mF[f + 12] = ox * sx + oy * sy + oz * sz; mF[f + 13] = mF[f + 14];
    mF[f + 9] = Math.sqrt(fr[a] * fr[b]); mF[f + 10] = re[a] > re[b] ? re[a] : re[b];
    
    if (belts) {
      const R = S.R, sf = S.surf, a9 = a * 9, b9 = b * 9, ux = sf[b3] * R[b9] + sf[b3 + 1] * R[b9 + 3] + sf[b3 + 2] * R[b9 + 6] - sf[a3] * R[a9] - sf[a3 + 1] * R[a9 + 3] - sf[a3 + 2] * R[a9 + 6], uy = sf[b3] * R[b9 + 1] + sf[b3 + 1] * R[b9 + 4] + sf[b3 + 2] * R[b9 + 7] - sf[a3] * R[a9 + 1] - sf[a3 + 1] * R[a9 + 4] - sf[a3 + 2] * R[a9 + 7], uz = sf[b3] * R[b9 + 2] + sf[b3 + 1] * R[b9 + 5] + sf[b3 + 2] * R[b9 + 8] - sf[a3] * R[a9 + 2] - sf[a3 + 1] * R[a9 + 5] - sf[a3 + 2] * R[a9 + 8];
      mF[f + 49] = ux * tx + uy * ty + uz * tz; mF[f + 50] = ux * sx + uy * sy + uz * sz; mF[f + 56] = ux * nx + uy * ny + uz * nz;
    } else mF[f + 49] = mF[f + 50] = mF[f + 56] = 0;
    const rax = cx - x[a3], ray = cy - x[a3 + 1], raz = cz - x[a3 + 2], rbx = cx - x[b3], rby = cy - x[b3 + 1], rbz = cz - x[b3 + 2];
    for (let t = 0; t < 2; t++) {
      const o = f + 15 + t * 13, ux = t === 0 ? tx : sx, uy = t === 0 ? ty : sy, uz = t === 0 ? tz : sz;
      let anx = ray * uz - raz * uy, any = raz * ux - rax * uz, anz = rax * uy - ray * ux, bnx = rby * uz - rbz * uy, bny = rbz * ux - rbx * uz, bnz = rbx * uy - rby * ux;
      
      
      if (leant[a] === tick) { const l = a * 4, d = (1 - lean[l + 3]) * (anx * lean[l] + any * lean[l + 1] + anz * lean[l + 2]); anx -= d * lean[l]; any -= d * lean[l + 1]; anz -= d * lean[l + 2]; }
      if (leant[b] === tick) { const l = b * 4, d = (1 - lean[l + 3]) * (bnx * lean[l] + bny * lean[l + 1] + bnz * lean[l + 2]); bnx -= d * lean[l]; bny -= d * lean[l + 1]; bnz -= d * lean[l + 2]; }
      const iax = a00 * anx + a01 * any + a02 * anz, iay = a01 * anx + a11 * any + a12 * anz, iaz = a02 * anx + a12 * any + a22 * anz;
      const ibx = b00 * bnx + b01 * bny + b02 * bnz, iby = b01 * bnx + b11 * bny + b12 * bnz, ibz = b02 * bnx + b12 * bny + b22 * bnz;
      mF[o] = anx; mF[o + 1] = any; mF[o + 2] = anz; mF[o + 3] = bnx; mF[o + 4] = bny; mF[o + 5] = bnz;
      mF[o + 6] = iax; mF[o + 7] = iay; mF[o + 8] = iaz; mF[o + 9] = ibx; mF[o + 10] = iby; mF[o + 11] = ibz;
      const k0 = ima + imb + anx * iax + any * iay + anz * iaz + bnx * ibx + bny * iby + bnz * ibz;
      mF[o + 12] = k0 > 0 ? 1 / k0 : 0;
    }
    
    const o = f + 41;
    const iax = a00 * nx + a01 * ny + a02 * nz, iay = a01 * nx + a11 * ny + a12 * nz, iaz = a02 * nx + a12 * ny + a22 * nz;
    const ibx = b00 * nx + b01 * ny + b02 * nz, iby = b01 * nx + b11 * ny + b12 * nz, ibz = b02 * nx + b12 * ny + b22 * nz;
    mF[o] = iax; mF[o + 1] = iay; mF[o + 2] = iaz; mF[o + 3] = ibx; mF[o + 4] = iby; mF[o + 5] = ibz;
    const kt = nx * (iax + ibx) + ny * (iay + iby) + nz * (iaz + ibz);
    mF[o + 6] = kt > 0 ? 1 / kt : 0;
    
    
    const om = 6.283185307179586 * (ima === 0 || imb === 0 ? 2 * hertz : hertz);
    mF[o + 7] = om / (2 * 10 + h * om);
    
    
    let slows = 0;
    if (S.shape[a] < 2 || S.shape[b] < 2) {
      const la = rax * rax + ray * ray + raz * raz, lb = rbx * rbx + rby * rby + rbz * rbz, near = la < lb ? la : lb, k3 = a00 + a11 + a22 + b00 + b11 + b22;
      slows = (S.shape[a] < 2 && (S.shape[b] > 1 || S.roll[a] > S.roll[b]) ? S.roll[a] : S.roll[b]) * mF[f + 9] * Math.sqrt(both ? near : ima === 0 ? lb : la); mF[f + 53] = k3 > 0 ? 1 / k3 : 0;
    }
    mF[f + 52] = slows;
    
    key[m] = 0 - (cx * gx + cy * gy + cz * gz);
    if (m > from && key[m] < key[m - 1]) sorted = false;
  }
  count[slot]=still; count[slot+1]=moving; count[slot+2]=+!sorted;
  count[slot+3]=+lists; count[slot+4]=sunk; count[slot+5]=stops;
}


function rise(nm, order) {
  const bins = BINS, d = S.digits;
  for (let m = 0; m < nm; m++) {
    const h = 8 * m;
    if (S.key[m] < 0) for (let i = h; i < h + 8; i++) d[i] ^= 255;
    else d[h + (7 ^ LOW)] ^= 128;
  }
  for (let b = 0; b < 8; b++) {
    const j = b ^ LOW;
    bins.fill(0);
    for (let i = j; i < nm * 8; i += 8) bins[d[i]]++;
    if (bins[d[j]] === nm) continue;
    let at = 0;
    for (let i = 0; i < 256; i++) { const n = bins[i]; bins[i] = at; at += n; }
    const spare = S.first;
    for (let i = 0; i < nm; i++) { const m = order[i]; spare[bins[d[8 * m + j]]++] = m; }
    S.first = order; order = spare;
  }
  return order;
}







const BB = new Float64Array(4), DD = new Float64Array(4), LL = new Float64Array(4);
function contacts(dt, parts, mode, deep, rows, lo, end, J) {
  const bb = BB, dd = DD, ll = LL;
  const v = S.v, w = S.w, im = S.im, dp = S.dp, da = S.da, mA = S.mA, mB = S.mB, mN = S.mN, mF = S.mF, pF = S.pF, mK = S.mK, ih = 1 / (dt / parts), order = rows.order, first = rows.first, last = rows.last, two = mode === 2;
  const list = mode === 1 || !lists ? order : two ? first : last, back = mode === 0 && !lists;
  for (let at = lo; at < end; at++) {
    const m = list[back ? end - 1 - (at - lo) : at], f = m * MS, lies = mF[f + 51];
    if ((two && lies === 0) || (mF[f + 54] === 0 && deep)) continue;
    const up = two && lies < 3 ? lies : 0, most = mF[f + 55], tree = mF[f + 57] !== 0;
    
    if (tree && up !== 0) continue;
    const a = mA[m], b = mB[m], n = mN[m], a3 = a * 3, b3 = b * 3, ima = im[a], imb = im[b];
    if (ima === 0 && imb === 0) continue;
    if (tree) { J.enters(a); J.enters(b); }
    const nx = mF[f], ny = mF[f + 1], nz = mF[f + 2];
    let vax = v[a3], vay = v[a3 + 1], vaz = v[a3 + 2], wax = w[a3], way = w[a3 + 1], waz = w[a3 + 2];
    let vbx = v[b3], vby = v[b3 + 1], vbz = v[b3 + 2], wbx = w[b3], wby = w[b3 + 1], wbz = w[b3 + 2];
    const dn = (dp[b3] - dp[a3]) * nx + (dp[b3 + 1] - dp[a3 + 1]) * ny + (dp[b3 + 2] - dp[a3 + 2]) * nz, vn0 = nx * (vbx - vax) + ny * (vby - vay) + nz * (vbz - vaz) + mF[f + 56];
    const tax = da[a3], tay = da[a3 + 1], taz = da[a3 + 2], tbx = da[b3], tby = da[b3 + 1], tbz = da[b3 + 2], rate = mF[f + 48];
    const q0 = m * 96;
    for (let k = 0, q = q0; k < n; k++, q += 24) {
      const anx = pF[q], any = pF[q + 1], anz = pF[q + 2], bnx = pF[q + 3], bny = pF[q + 4], bnz = pF[q + 5];
      
      const s = pF[q + 12] + dn + tbx * bnx + tby * bny + tbz * bnz - tax * anx - tay * any - taz * anz;
      let bv = 0;
      if (s > 0) bv = s * ih; else if (mode !== 0 && up === 0) { bv = rate * (s + SINK); if (bv < -4) bv = -4; else if (bv > 0) bv = 0; }
      bb[k] = vn0 + wbx * bnx + wby * bny + wbz * bnz - wax * anx - way * any - waz * anz + bv; ll[k] = up === 0 ? pF[q + 14] : 0;
    }
    const K = m * 20 + (up ? 10 : 0), cap = most > 0 ? most : Infinity, b0 = bb[0], l0 = ll[0], n0 = -l0, c0 = cap - l0, i0 = up === 0 ? pF[q0 + 13] : 1 / mK[K];
    if (n === 1) { let d = -b0 * i0; if (l0 + d < 0) d = n0; else if (l0 + d > cap) d = c0; dd[0] = d; }
    else {
      
      const k00 = mK[K], b1 = bb[1], l1 = ll[1], k01 = mK[K + 1], k11 = mK[K + 2], i1 = 1 / k11, three = n > 2, b2 = three ? bb[2] : 0, l2 = three ? ll[2] : 0, k02 = three ? mK[K + 3] : 0, k12 = three ? mK[K + 4] : 0, k22 = three ? mK[K + 5] : 1, i2 = 1 / k22, four = n > 3, b3 = four ? bb[3] : 0, l3 = four ? ll[3] : 0, k03 = four ? mK[K + 6] : 0, k13 = four ? mK[K + 7] : 0, k23 = four ? mK[K + 8] : 0, k33 = four ? mK[K + 9] : 1, i3 = 1 / k33, n1 = -l1, c1 = cap - l1, n2 = -l2, c2 = cap - l2, n3 = -l3, c3 = cap - l3;
      let d0 = 0, d1 = 0, d2 = 0, d3 = 0;
      for (let it = 0, far = 1; it < 4 && far > 1e-5; it++) {
        let d = -(b0 + k01 * d1 + k02 * d2 + k03 * d3) * i0;
        if (l0 + d < 0) d = n0; else if (l0 + d > cap) d = c0;
        far = Math.abs(d - d0) * k00; d0 = d;
        d = -(b1 + k01 * d0 + k12 * d2 + k13 * d3) * i1;
        if (l1 + d < 0) d = n1; else if (l1 + d > cap) d = c1;
        let by = Math.abs(d - d1) * k11; if (by > far) far = by; d1 = d;
        if (!three) continue;
        d = -(b2 + k02 * d0 + k12 * d1 + k23 * d3) * i2;
        if (l2 + d < 0) d = n2; else if (l2 + d > cap) d = c2;
        by = Math.abs(d - d2) * k22; if (by > far) far = by; d2 = d;
        if (!four) continue;
        d = -(b3 + k03 * d0 + k13 * d1 + k23 * d2) * i3;
        if (l3 + d < 0) d = n3; else if (l3 + d > cap) d = c3;
        by = Math.abs(d - d3) * k33; if (by > far) far = by; d3 = d;
      }
      dd[0] = d0; dd[1] = d1; dd[2] = d2; dd[3] = d3;
    }
    let total = 0, lever = 0, all = 0;
    if (tree) J.LAID.fill(0);
    
    for (let k = 0, q = q0; k < n; k++, q += 24) {
      const j = dd[k], now = ll[k] + j;
      if (up === 0) { pF[q + 14] = now; if (now > pF[q + 16]) pF[q + 16] = now; }
      total += now; lever += now * pF[q + 17]; all += j;
      wax -= j * pF[q + 6]; way -= j * pF[q + 7]; waz -= j * pF[q + 8]; wbx += j * pF[q + 9]; wby += j * pF[q + 10]; wbz += j * pF[q + 11];
      if (tree && j !== 0) { const L = J.LAID; L[0] += j * nx; L[1] += j * ny; L[2] += j * nz; for (let i = 0; i < 6; i++) L[3 + i] += j * pF[q + i]; }
    }
    
    if (all !== 0) { const pa = ima * all, pb = imb * all; vax -= pa * nx; vay -= pa * ny; vaz -= pa * nz; vbx += pb * nx; vby += pb * ny; vbz += pb * nz; }
    if (tree) { J.lays(a, b); if (two) continue; vax = v[a3]; vay = v[a3 + 1]; vaz = v[a3 + 2]; wax = w[a3]; way = w[a3 + 1]; waz = w[a3 + 2]; vbx = v[b3]; vby = v[b3 + 1]; vbz = v[b3 + 2]; wbx = w[b3]; wby = w[b3 + 1]; wbz = w[b3 + 2]; }
    if (up === 0 && !two) {
      
      const mu = mF[f + 9], most = total > 0 ? mu * total : 0, o1 = f + 15, o2 = f + 28;
      const v1 = mF[f + 49] + mF[f + 3] * (vbx - vax) + mF[f + 4] * (vby - vay) + mF[f + 5] * (vbz - vaz) + wbx * mF[o1 + 3] + wby * mF[o1 + 4] + wbz * mF[o1 + 5] - wax * mF[o1] - way * mF[o1 + 1] - waz * mF[o1 + 2];
      const v2 = mF[f + 50] + mF[f + 6] * (vbx - vax) + mF[f + 7] * (vby - vay) + mF[f + 8] * (vbz - vaz) + wbx * mF[o2 + 3] + wby * mF[o2 + 4] + wbz * mF[o2 + 5] - wax * mF[o2] - way * mF[o2 + 1] - waz * mF[o2 + 2];
      const old1 = mF[f + 11], old2 = mF[f + 12];
      let j1 = old1 - mF[o1 + 12] * v1, j2 = old2 - mF[o2 + 12] * v2;
      const len = j1 * j1 + j2 * j2;
      if (len > most * most) { const sc = most / Math.sqrt(len); j1 *= sc; j2 *= sc; }
      mF[f + 11] = j1; mF[f + 12] = j2;
      const d1 = j1 - old1, d2 = j2 - old2;
      if (tree) { const L = J.LAID; for (let i = 0; i < 3; i++) { L[i] = d1 * mF[f + 3 + i] + d2 * mF[f + 6 + i]; L[3 + i] = d1 * mF[o1 + i] + d2 * mF[o2 + i]; L[6 + i] = d1 * mF[o1 + 3 + i] + d2 * mF[o2 + 3 + i]; } }
      const px = d1 * mF[f + 3] + d2 * mF[f + 6], py = d1 * mF[f + 4] + d2 * mF[f + 7], pz = d1 * mF[f + 5] + d2 * mF[f + 8];
      vax -= ima * px; vay -= ima * py; vaz -= ima * pz; vbx += imb * px; vby += imb * py; vbz += imb * pz;
      wax -= d1 * mF[o1 + 6] + d2 * mF[o2 + 6]; way -= d1 * mF[o1 + 7] + d2 * mF[o2 + 7]; waz -= d1 * mF[o1 + 8] + d2 * mF[o2 + 8];
      wbx += d1 * mF[o1 + 9] + d2 * mF[o2 + 9]; wby += d1 * mF[o1 + 10] + d2 * mF[o2 + 10]; wbz += d1 * mF[o1 + 11] + d2 * mF[o2 + 11];
      if (n > 1) {
        const o = f + 41, vt = nx * (wbx - wax) + ny * (wby - way) + nz * (wbz - waz), old = mF[f + 13], cap = lever > 0 ? mu * lever : 0, low = -cap;
        let j = old - mF[o + 6] * vt;
        if (j > cap) j = cap; else if (j < low) j = low;
        mF[f + 13] = j; j -= old;
        if (tree) { const L = J.LAID; L[3] += j * nx; L[4] += j * ny; L[5] += j * nz; L[6] += j * nx; L[7] += j * ny; L[8] += j * nz; }
        wax -= j * mF[o]; way -= j * mF[o + 1]; waz -= j * mF[o + 2]; wbx += j * mF[o + 3]; wby += j * mF[o + 4]; wbz += j * mF[o + 5];
      }
      const roll = mode === 1 ? mF[f + 52] * total : 0;
      if (roll > 0) {
        const iw = S.iw, a6 = a * 6, b6 = b * 6, km = mF[f + 53];
        let lx = -km * (wbx - wax), ly = -km * (wby - way), lz = -km * (wbz - waz);
        const l2 = lx * lx + ly * ly + lz * lz;
        if (l2 > roll * roll) { const sc = roll / Math.sqrt(l2); lx *= sc; ly *= sc; lz *= sc; }
        if (tree) { const L = J.LAID; L[3] += lx; L[4] += ly; L[5] += lz; L[6] += lx; L[7] += ly; L[8] += lz; }
        wax -= iw[a6] * lx + iw[a6 + 1] * ly + iw[a6 + 2] * lz; way -= iw[a6 + 1] * lx + iw[a6 + 3] * ly + iw[a6 + 4] * lz; waz -= iw[a6 + 2] * lx + iw[a6 + 4] * ly + iw[a6 + 5] * lz;
        wbx += iw[b6] * lx + iw[b6 + 1] * ly + iw[b6 + 2] * lz; wby += iw[b6 + 1] * lx + iw[b6 + 3] * ly + iw[b6 + 4] * lz; wbz += iw[b6 + 2] * lx + iw[b6 + 4] * ly + iw[b6 + 5] * lz;
      }
    }
    if (tree) { if (up === 0 && !two) J.lays(a, b); continue; }
    if (ima !== 0 && up !== 1) { v[a3] = vax; v[a3 + 1] = vay; v[a3 + 2] = vaz; w[a3] = wax; w[a3 + 1] = way; w[a3 + 2] = waz; }
    if (imb !== 0 && up !== 2) { v[b3] = vbx; v[b3 + 1] = vby; v[b3 + 2] = vbz; w[b3] = wbx; w[b3 + 1] = wby; w[b3 + 2] = wbz; }
  }
  if (J !== null) J.leaves();
}


function warms(index, lo, end) {
  const v = S.v, w = S.w, im = S.im, mA = S.mA, mB = S.mB, mN = S.mN, mF = S.mF, pF = S.pF;
  for (let at = lo; at < end; at++) {
    const m = index ? index[at] : at;
    const a = mA[m], b = mB[m], n = mN[m], f = m * MS, a3 = a * 3, b3 = b * 3, ima = im[a], imb = im[b];
    const nx = mF[f], ny = mF[f + 1], nz = mF[f + 2], held = mF[f + 54] === 0, j1 = (mF[f + 11] = held ? mF[f + 11] : 0), j2 = (mF[f + 12] = held ? mF[f + 12] : 0), jt = n > 1 ? (mF[f + 13] = held ? mF[f + 13] : 0) : 0, o1 = f + 15, o2 = f + 28, o = f + 41;
    let total = 0, wax = j1 * mF[o1 + 6] + j2 * mF[o2 + 6] + jt * mF[o], way = j1 * mF[o1 + 7] + j2 * mF[o2 + 7] + jt * mF[o + 1], waz = j1 * mF[o1 + 8] + j2 * mF[o2 + 8] + jt * mF[o + 2];
    let wbx = j1 * mF[o1 + 9] + j2 * mF[o2 + 9] + jt * mF[o + 3], wby = j1 * mF[o1 + 10] + j2 * mF[o2 + 10] + jt * mF[o + 4], wbz = j1 * mF[o1 + 11] + j2 * mF[o2 + 11] + jt * mF[o + 5];
    for (let k = 0; k < n; k++) { const q = (m * 4 + k) * PS, j = (pF[q + 14] = held ? pF[q + 14] : 0); total += j; wax += j * pF[q + 6]; way += j * pF[q + 7]; waz += j * pF[q + 8]; wbx += j * pF[q + 9]; wby += j * pF[q + 10]; wbz += j * pF[q + 11]; }
    const px = total * nx + j1 * mF[f + 3] + j2 * mF[f + 6], py = total * ny + j1 * mF[f + 4] + j2 * mF[f + 7], pz = total * nz + j1 * mF[f + 5] + j2 * mF[f + 8];
    if (ima !== 0) { v[a3] -= ima * px; v[a3 + 1] -= ima * py; v[a3 + 2] -= ima * pz; w[a3] -= wax; w[a3 + 1] -= way; w[a3 + 2] -= waz; }
    if (imb !== 0) { v[b3] += imb * px; v[b3 + 1] += imb * py; v[b3 + 2] += imb * pz; w[b3] += wbx; w[b3 + 1] += wby; w[b3 + 2] += wbz; }
  }
}


function bounces() {
  const slow = -own.rest.bounce, v = S.v, w = S.w, im = S.im, mA = S.mA, mB = S.mB, mN = S.mN, mF = S.mF, pF = S.pF, nm = S.nm;
  for (let m = 0; m < nm; m++) {
    const f = m * MS, e = mF[f + 10];
    if (e === 0) continue;
    if (mF[f + 57] !== 0) { S.joints.enters(mA[m]); S.joints.enters(mB[m]); }
    const a = mA[m], b = mB[m], n = mN[m], a3 = a * 3, b3 = b * 3, ima = im[a], imb = im[b], nx = mF[f], ny = mF[f + 1], nz = mF[f + 2];
    for (let k = 0; k < n; k++) {
      const q = (m * 4 + k) * PS;
      if (pF[q + 15] > slow || pF[q + 16] === 0) continue;
      const vn = nx * (v[b3] - v[a3]) + ny * (v[b3 + 1] - v[a3 + 1]) + nz * (v[b3 + 2] - v[a3 + 2]) + w[b3] * pF[q + 3] + w[b3 + 1] * pF[q + 4] + w[b3 + 2] * pF[q + 5] - w[a3] * pF[q] - w[a3 + 1] * pF[q + 1] - w[a3 + 2] * pF[q + 2];
      const old = pF[q + 14];
      let now = old - pF[q + 13] * (vn + e * pF[q + 15]);
      if (now < 0) now = 0; else if (mF[f + 55] > 0 && now > mF[f + 55]) now = mF[f + 55];
      const j = now - old; pF[q + 14] = now;
      if (now > pF[q + 16]) pF[q + 16] = now;
      if (mF[f + 57] !== 0) { const L = S.joints.LAID; L[0] = j * nx; L[1] = j * ny; L[2] = j * nz; for (let i = 0; i < 6; i++) L[3 + i] = j * pF[q + i]; S.joints.lays(a, b); continue; }
      v[a3] -= ima * j * nx; v[a3 + 1] -= ima * j * ny; v[a3 + 2] -= ima * j * nz; w[a3] -= j * pF[q + 6]; w[a3 + 1] -= j * pF[q + 7]; w[a3 + 2] -= j * pF[q + 8];
      v[b3] += imb * j * nx; v[b3 + 1] += imb * j * ny; v[b3 + 2] += imb * j * nz; w[b3] += j * pF[q + 9]; w[b3 + 1] += j * pF[q + 10]; w[b3 + 2] += j * pF[q + 11];
    }
  }
  if (S.joints !== null) S.joints.leaves();
}




const TRICE = 9;
export const FAST = 1e6;


let swift = -1, grouped = false;
function lost(i, v, i3) {
  const s = v[i3] * v[i3] + v[i3 + 1] * v[i3 + 1] + v[i3 + 2] * v[i3 + 2];
  if (s < FAST) return false;
  if (swift < 0) return true;
  const hi = S.hi, isl = S.isl;
  if (s <= hi[i]) return false;
  if (!grouped) {
    islands(); grouped = true;
    for (let k = 0; k < S.na; k++) {
      const j = S.act[k]; if (!hi[j]) continue;
      const r = find(isl, j); if (hi[j] > hi[r]) hi[r] = hi[j];
    }
  }
  return !(s <= swift || s <= hi[find(isl, i)]);
}



export function solve(dt, parts) {
  const h = dt / parts, act = S.act, na = S.na, all = S.all, nall = S.nall, kind = S.kind;
  const v = S.v, w = S.w, dp = S.dp, da = S.da, J = S.joints;
  const push = S.push, pushed = S.pushed, hi = S.hi;
  for (let k = 0; k < nall; k++) { const i = all[k], i3 = i * 3; hi[i] = dp[i3] = dp[i3 + 1] = dp[i3 + 2] = da[i3] = da[i3 + 1] = da[i3 + 2] = 0; }
  swift = -1; grouped = false;
  for (let k = 0; k < na; k++) {
    const i = act[k], i3 = i * 3, i6 = i * 6, p = pushed ? dt : 0, vx = v[i3] + push[i6] * p, vy = v[i3 + 1] + push[i6 + 1] * p, vz = v[i3 + 2] + push[i6 + 2] * p, s = vx * vx + vy * vy + vz * vz;
    if (s * TRICE > FAST) { hi[i] = s * TRICE; swift = Math.max(swift, kind[i] === KINEMATIC ? hi[i] : 0); }
  }
  
  const hertz = Math.min(30, 0.25 / h);
  
  if (J !== null) J.prepare(h);
  
  
  const cores = parallel && Worker.nativeCores;
  const budget = h * 1000 / 2, rows = parts * (na + 5*S.nm);
  const want = cores > 1 && own.clock ? Math.min(cores, Math.ceil(rows*cost/budget), na) : 0;
  prepare(parts, hertz, dt, want);

  
  if (!(cores > 1) || !own.clock || na <= 1) advance(dt, parts, hertz, S, -1);
  else {
    step[6]=+S.pushed; step[7]=+lists; step[8]=sunk; step[9]=stops; step[10]=swift; step[11]=0;
    if (!(want >= 2 && team?.divide?.(S, step, want, null))) {
      const start = own.clock();
      advance(dt, parts, hertz, S, -1);
      const took = own.clock() - start;
      if (took > 0) cost = took / rows;
      if (took > budget && !team) startTeam(cores);
    }
  }
  bounces();
  keepsOut();
  
  
  
  for (let k = 0; k < na; k++) {
    const i = act[k], i3 = i * 3;
    if (lost(i, v, i3)) v[i3] = v[i3 + 1] = v[i3 + 2] = w[i3] = w[i3 + 1] = w[i3 + 2] = 0;
    const w2 = (w[i3] * w[i3] + w[i3 + 1] * w[i3 + 1] + w[i3 + 2] * w[i3 + 2]) * h * h;
    if (!(w2 <= 2.4674)) { const sc = w2 < Infinity ? 1.5708 / Math.sqrt(w2) : 0; w[i3] = w[i3] * sc || 0; w[i3 + 1] = w[i3 + 1] * sc || 0; w[i3 + 2] = w[i3 + 2] * sc || 0; }
  }
  S.moved = (S.moved + 1) | 0;
  rests(dt);
}

let team = null, cost = 0;
function endTeam(failed = false) {
  const old = team;
  team = failed ? {} : null;
  old?.release?.();
}



function startTeam(n) {
  
  
  if (S.nm > pCap) return;
  const a=S.x.length/3, m=S.mA?.length ?? 0, jobs=Math.min(a,n*n);
  const size=step.byteLength+(n+10*jobs+3+2*a+4*m)*4;
  const spawn=shared=>new Worker("physics/substep.js",{unseen:true,shared});
  const columns=()=>[S.x.buffer,S.mA?.buffer,S.mH?.buffer], from=columns();
  
  
  const needs=from.map(b=>b && !(globalThis.crossOriginIsolated && b instanceof SharedArrayBuffer));
  let t;
  try { t=spawn([...from.filter((_,i)=>needs[i]).map(b=>b.byteLength),size]); }
  catch { endTeam(true); return; }
  const pending=team={release:()=>t.terminate()};
  const failed=()=>{ if(team===pending)endTeam(true); };
  t.onerror=failed;
  Promise.all([$later("physics/islands.js", () => import("./islands.js")),t.shared]).then(([pool,blocks])=>{
    if(team!==pending)return;
    if(!blocks)return failed();
    if(columns().some((b,i)=>b!==from[i]))return endTeam();
    
    let j=0;
    const shared=from.map((b,i)=>needs[i]?blocks[j++]:b);
    shared.push(blocks[j]);
    team=pool;
    try { pool.begin(t,spawn,endTeam,from,shared,a,m,n,jobs,step.length); }
    catch { endTeam(true); }
  },failed);
}
export function attach(body, contacts, work) {
  bind(S, BODY, body, body.byteLength / BODY.size);
  if (contacts) bind(S, CONTACT, contacts, contacts.byteLength / CONTACT.size);
  if (work) reserveWork(work.byteLength, work);
}
export function advance(dt, parts, hertz, rows, at) {
  const h = dt / parts, act = rows.act, all = rows.all, kind = S.kind, lock = S.lock;
  let a0 = 0, b0 = 0, m0 = 0, na = S.na, nall = S.nall, nm = S.nm;
  if (at >= 0) {
    const cut = rows.cuts, j = at*3, f = rows.words;
    a0 = cut[j]; b0 = cut[j+1]; m0 = cut[j+2]; na = cut[j+3]; nall = cut[j+4]; nm = cut[j+5];
    S.g[0] = f[3]; S.g[1] = f[4]; S.g[2] = f[5];
    S.pushed = !!f[6]; lists = !!f[7]; sunk = f[8]; stops = f[9];
    swift = f[10]; grouped = swift >= 0;
  }
  const x = S.x, q = S.q, v = S.v, w = S.w, dp = S.dp, da = S.da, damp = S.damp, g = S.g, J = at > 0 ? null : S.joints;
  const gx = g[0] * h, gy = g[1] * h, gz = g[2] * h, push = S.push, pushed = S.pushed;
  for (let part = 0; part < parts; part++) {
    for (let k = a0; k < na; k++) {
      const i = act[k], i3 = i * 3, dl = 1 / (1 + h * damp[i * 2]), dw = 1 / (1 + h * damp[i * 2 + 1]);
      
      
      if (lock[i] & TOLD) { const i6 = i * 6, k = 1 / (1 + h * 12.566370614359172 * hertz), tv = S.tv; v[i3] = tv[i6] + (v[i3] - tv[i6]) * k; v[i3 + 1] = tv[i6 + 1] + (v[i3 + 1] - tv[i6 + 1]) * k; v[i3 + 2] = tv[i6 + 2] + (v[i3 + 2] - tv[i6 + 2]) * k; w[i3] = tv[i6 + 3] + (w[i3] - tv[i6 + 3]) * k; w[i3 + 1] = tv[i6 + 4] + (w[i3 + 1] - tv[i6 + 4]) * k; w[i3 + 2] = tv[i6 + 5] + (w[i3 + 2] - tv[i6 + 5]) * k; continue; }
      if (kind[i] !== DYNAMIC) continue;
      v[i3] = (v[i3] + gx) * dl; v[i3 + 1] = (v[i3 + 1] + gy) * dl; v[i3 + 2] = (v[i3 + 2] + gz) * dl;
      w[i3] *= dw; w[i3 + 1] *= dw; w[i3 + 2] *= dw;
      if (pushed) { const i6 = i * 6; v[i3] += push[i6] * h; v[i3 + 1] += push[i6 + 1] * h; v[i3 + 2] += push[i6 + 2] * h; w[i3] += push[i6 + 3] * h; w[i3 + 1] += push[i6 + 4] * h; w[i3 + 2] += push[i6 + 5] * h; }
      if (lock[i] & FLAT) { v[i3 + 2] = 0; w[i3] = w[i3 + 1] = 0; }
    }
    warms(rows.map, m0, nm);
    if (J !== null) { J.warms(); J.solve(h, true); J.solve(h, true); }
    contacts(dt, parts, 1, false, rows, m0, nm, J);
    contacts(dt, parts, 2, false, rows, m0, nm, J);
    for (let k = b0; k < nall; k++) {
      const i = all[k];
      if (kind[i] === STATIC) continue;
      const i3 = i * 3, i4 = i * 4;
      if (lock[i] & FLAT) { v[i3 + 2] = 0; w[i3] = w[i3 + 1] = 0; }
      
      if (lost(i, v, i3)) { v[i3] = v[i3 + 1] = v[i3 + 2] = w[i3] = w[i3 + 1] = w[i3 + 2] = 0; }
      let wx = w[i3], wy = w[i3 + 1], wz = w[i3 + 2];
      
      const w2 = (wx * wx + wy * wy + wz * wz) * h * h;
      if (w2 > 2.4674) { const sc = 1.5708 / Math.sqrt(w2); wx *= sc; wy *= sc; wz *= sc; w[i3] = wx; w[i3 + 1] = wy; w[i3 + 2] = wz; }
      const vx = v[i3] * h, vy = v[i3 + 1] * h, vz = v[i3 + 2] * h;
      x[i3] += vx; x[i3 + 1] += vy; x[i3 + 2] += vz; dp[i3] += vx; dp[i3 + 1] += vy; dp[i3 + 2] += vz;
      da[i3] += wx * h; da[i3 + 1] += wy * h; da[i3 + 2] += wz * h;
      const qx = q[i4], qy = q[i4 + 1], qz = q[i4 + 2], qw = q[i4 + 3], hh = 0.5 * h;
      let nx = qx + hh * (wx * qw + wy * qz - wz * qy), ny = qy + hh * (wy * qw + wz * qx - wx * qz), nz = qz + hh * (wz * qw + wx * qy - wy * qx), nw = qw - hh * (wx * qx + wy * qy + wz * qz);
      const l = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz + nw * nw);
      q[i4] = nx * l; q[i4 + 1] = ny * l; q[i4 + 2] = nz * l; q[i4 + 3] = nw * l;
    }
    
    
    
    
    const ends = part === parts - 1;
    if (ends && J !== null) J.solve(h, false);
    if (ends || sunk > 0) for (let again = stops; again > 0; again--) contacts(dt, parts, 0, stops === 1 && !ends, rows, m0, nm, J);
  }
}



function keepsOut() {
  if (S.land === null) return;
  const x = S.x, v = S.v, dp = S.dp, da = S.da;
  for (let k = 0; k < S.na; k++) for (let i = S.act[k], p = S.kind[i] === DYNAMIC && (S.lock[i] & TOLD) === 0 ? S.th[i] : 0; p !== 0; p = S.tn[p - 1]) {
    const L = S.pa[p - 1] + S.pb[p - 1] - i, i3 = i * 3, l3 = L * 3;
    let rx = x[i3] - dp[i3] - x[l3], ry = x[i3 + 1] - dp[i3 + 1] - x[l3 + 1], rz = x[i3 + 2] - dp[i3 + 2] - x[l3 + 2];
    if (S.kind[L] === KINEMATIC) {
      rx += dp[l3]; ry += dp[l3 + 1]; rz += dp[l3 + 2];
      const ax = da[l3], ay = da[l3 + 1], az = da[l3 + 2], t = Math.sqrt(ax * ax + ay * ay + az * az);
      if (t > 1e-9) { const ux = ax / t, uy = ay / t, uz = az / t, c = Math.cos(t), s = Math.sin(t), d = (ux * rx + uy * ry + uz * rz) * (1 - c), qx = uy * rz - uz * ry, qy = uz * rx - ux * rz, qz = ux * ry - uy * rx; rx = rx * c + qx * s + ux * d; ry = ry * c + qy * s + uy * d; rz = rz * c + qz * s + uz * d; }
    }
    const ox = x[l3] + rx, oy = x[l3 + 1] + ry, oz = x[l3 + 2] + rz, dx = x[i3] - ox, dy = x[i3 + 1] - oy, dz = x[i3 + 2] - oz, far = Math.sqrt(dx * dx + dy * dy + dz * dz);
    
    if (!(far > 0) || (S.kind[L] !== KINEMATIC && far + 1e-3 <= S.clear[i])) continue;
    if (L === 0) RAY[3] = S.triRay(0, S.space[i], ox, oy, oz, dx / far, dy / far, dz / far, far, undefined, RAY); else rays(L, ox, oy, oz, dx / far, dy / far, dz / far, far);
    const met = RAY[3];
    
    if (met < 0 || (met === 0 && S.shape[L] !== TRI)) continue;
    const k = Math.max(0, met - 1e-3) / far, sx = ox + dx * k - x[i3], sy = oy + dy * k - x[i3 + 1], sz = oz + dz * k - x[i3 + 2], vn = (v[i3] - v[l3]) * RAY[0] + (v[i3 + 1] - v[l3 + 1]) * RAY[1] + (v[i3 + 2] - v[l3 + 2]) * RAY[2];
    x[i3] += sx; x[i3 + 1] += sy; x[i3 + 2] += sz; dp[i3] += sx; dp[i3 + 1] += sy; dp[i3 + 2] += sz;
    if (vn < 0) { v[i3] -= vn * RAY[0]; v[i3 + 1] -= vn * RAY[1]; v[i3 + 2] -= vn * RAY[2]; }
  }
}

export function find(isl, i) { while (isl[i] !== i) { isl[i] = isl[isl[i]]; i = isl[i]; } return i; }

export function islands(tasks, moving) {
  
  
  const act = tasks ? S.all : S.act, na = tasks ? S.nall : S.na, min = tasks ? moving ?? KINEMATIC : DYNAMIC;
  const kind = S.kind, isl = tasks || S.isl, lv = S.lv, quiet = S.quiet, mA = S.mA, mB = S.mB, nm = S.nm;
  for (let k = 0; k < na; k++) isl[act[k]] = act[k];
  for (let m = 0; m < nm; m++) {
    const a = mA[m], b = mB[m];
    if (kind[a] >= min && kind[b] >= min) joins(a, b, isl);
    else if (!tasks) { const k = kind[a] === DYNAMIC ? b : a; if (lv[k] !== 0 || goes(k)) quiet[k === a ? b : a] = -1; }
  }
  if (S.joints !== null) S.joints.joins(isl, min);
}
const WENT = new Float64Array(6);




function rests(dt) {
  const calm = own.rest, slow = calm.speed * calm.speed, turn = calm.turn * calm.turn, wait = calm.wait, share = wait > dt ? dt / wait : 1;
  const act = S.act, na = S.na, isl = S.isl, lv = S.lv, rad = S.rad, quiet = S.quiet, rest = S.rest, dp = S.dp, da = S.da, mean = S.mean, came = S.gained;
  for (let k = 0; k < na; k++) {
    const i = act[k], i3 = i * 3;
    
    
    const i6 = i * 6, i7 = i * 7, most = Math.max(turn, slow / (rad[i] * rad[i]));
    WENT[0] = dp[i3] / dt; WENT[1] = dp[i3 + 1] / dt - lv[i]; WENT[2] = dp[i3 + 2] / dt; WENT[3] = da[i3] / dt; WENT[4] = da[i3 + 1] / dt; WENT[5] = da[i3 + 2] / dt;
    let goes = 0, turns = 0, gains = 0, now = 0, was = 0;
    for (let c = 0; c < 6; c++) { const s = c < 3 ? most : slow; now += WENT[c] * WENT[c] * s; was += mean[i6 + c] * mean[i6 + c] * s; }
    for (let c = 0; c < 6; c++) { const g = mean[i6 + c] += (WENT[c] - mean[i6 + c]) * (now < was ? 1 : share), d = g - came[i7 + c], lo = c < 3 ? 1 : 0; goes += g * g * lo; turns += g * g * (1 - lo); gains += d * d * (lo ? most : slow); }
    const under = goes < slow && turns < most ? (came[i7 + 6] += dt) : (came[i7 + 6] = 0), steady = under > 0 && ((goes < 0.01 * slow && turns < 0.01 * most) || gains < 0.01 * slow * most);
    if (!steady) for (let c = 0; c < 6; c++) came[i7 + c] = mean[i6 + c];
    quiet[i] = Math.max(steady ? Math.max(quiet[i], 0) + dt : 0, 0.1 * under);
  }
  islands();
  
  for (let k = 0; k < na; k++) { const i = act[k], r = find(isl, i), qi = quiet[i], qr = quiet[r]; quiet[r] = qi < qr ? qi : qr; }
  for (let k = 0; k < na; k++) { const i = act[k], qi = quiet[i], qr = quiet[find(isl, i)], q = (quiet[i] = qr < qi ? qr : qi); rest[i] = q >= wait ? 1 : 0; }
  
  for (let k = 0; k < na; k++) { const i = act[k]; if (rest[i] === 1) { quiet[i] = 0; mean.fill(0, i * 6, i * 6 + 6); came.fill(0, i * 7, i * 7 + 7); } }
}


export function gap(a, b, within, under) {
  turned(a, true); turned(b, true);
  ARG[0] = within; S.under = under; S.deep = Infinity;
  const cp = CP, wide = S.many[a] > 1 || S.many[b] > 1, on = ofTris(a, b), of = a + b - on;
  let g = Infinity;
  for (let part = on >= 0 ? S.land(on, of, 0, CN, CP, CID) : wide ? S.parts(a, b, 0) : 0; part >= 0; part = on >= 0 ? S.land(on, of, part + 1, CN, CP, CID) : wide ? S.parts(a, b, part + 1) : -1) {
    const n = on >= 0 ? S.landed : narrow(a, b);
    for (let k = 0; k < n; k++) if (cp[k * 4 + 3] < g) g = cp[k * 4 + 3];
  }
  S.under = -Infinity;
  return S.deep < under ? S.deep : g;
}


export const RAY = new Float64Array(10);
export const LINE = (S.line = S.hand = new Float64Array(7));
export function rays(i, ox, oy, oz, dx, dy, dz, far) { if (ox !== undefined) { LINE[0] = ox; LINE[1] = oy; LINE[2] = oz; } if (dx !== undefined) { LINE[3] = dx; LINE[4] = dy; LINE[5] = dz; LINE[6] = far; } const m = meets(i), F = S.hand; if (m < 0) RAY[3] = -1; else if (m === TRI) RAY[3] = S.triRay(i, 0, ox ?? F[0], oy ?? F[1], oz ?? F[2], dx ?? F[3], dy ?? F[4], dz ?? F[5], far ?? F[6], undefined, RAY); }
export function ray(i, ox, oy, oz, dx, dy, dz, far) { rays(i, ox, oy, oz, dx, dy, dz, far); return RAY[3]; }
function inside() { RAY[0] = -LINE[3]; RAY[1] = -LINE[4]; RAY[2] = -LINE[5]; RAY[3] = 0; return 0; }
function meets(i) {
  const ox = LINE[0], oy = LINE[1], oz = LINE[2], dx = LINE[3], dy = LINE[4], dz = LINE[5], far = LINE[6];
  const x = S.x, ext = S.ext, R = S.R, i3 = i * 3, i9 = i * 9, shape = S.shape[i], out = RAY, rad = S.rad[i];
  const px = ox - x[i3], py = oy - x[i3 + 1], pz = oz - x[i3 + 2], at = px * dx + py * dy + pz * dz, pp = px * px + py * py + pz * pz, off = pp - rad * rad * 1.000001;
  
  if (off > 0 && (at > 0 || at * at < off || pp > (far + rad) * (far + rad) * 1.000001)) return -1;
  if (shape === TRI) return TRI;
  if (shape === BALL) {
    const r = ext[i3], c = pp - r * r;
    if (c <= 0) return inside();
    const disc = at * at - c;
    if (at > 0 || disc < 0) return -1;
    const t = -at - Math.sqrt(disc);
    if (t > far) return -1;
    out[0] = (px + dx * t) / r; out[1] = (py + dy * t) / r; out[2] = (pz + dz * t) / r; out[3] = t;
    return 0;
  }
  turned(i, true);
  
  const r0 = R[i9], r1 = R[i9 + 1], r2 = R[i9 + 2], r3 = R[i9 + 3], r4 = R[i9 + 4], r5 = R[i9 + 5], r6 = R[i9 + 6], r7 = R[i9 + 7], r8 = R[i9 + 8];
  const lx = px * r0 + py * r1 + pz * r2, ly = px * r3 + py * r4 + pz * r5, lz = px * r6 + py * r7 + pz * r8;
  const ex = dx * r0 + dy * r1 + dz * r2, ey = dx * r3 + dy * r4 + dz * r5, ez = dx * r6 + dy * r7 + dz * r8;
  let t = -1, nx = 0, ny = 0, nz = 0;
  if (shape === CAPSULE) {
    const r = ext[i3], h = ext[i3 + 1], cy = ly < -h ? -h : ly > h ? h : ly;
    if (lx * lx + (ly - cy) * (ly - cy) + lz * lz <= r * r) return inside();
    
    const a = ex * ex + ez * ez, b = lx * ex + lz * ez, c = lx * lx + lz * lz - r * r, disc = b * b - a * c;
    if (a > 1e-12 && disc >= 0) { const u = (-b - Math.sqrt(disc)) / a, y = ly + ey * u; if (u >= 0 && y >= -h && y <= h) { t = u; nx = (lx + ex * u) / r; ny = 0; nz = (lz + ez * u) / r; } }
    for (let e = -1; e <= 1; e += 2) {
      const qy = ly - e * h, b2 = lx * ex + qy * ey + lz * ez, c2 = lx * lx + qy * qy + lz * lz - r * r, d2 = b2 * b2 - c2;
      if (b2 > 0 || d2 < 0) continue;
      const u = -b2 - Math.sqrt(d2), y = qy + ey * u;
      if (y * e >= 0 && (t < 0 || u < t)) { t = u; nx = (lx + ex * u) / r; ny = y / r; nz = (lz + ez * u) / r; }
    }
  } else if (shape === BOX) {
    let near = -1e30, away = 1e30, axis = 0, sign = 0;
    for (let k = 0; k < 3; k++) {
      
      const l = k === 0 ? lx : k === 1 ? ly : lz, e = k === 0 ? ex : k === 1 ? ey : ez, half = ext[i3 + k], past = l < -half || l > half;
      if (e > -1e-12 && e < 1e-12) { if (past) return -1; continue; }
      let t1 = (-half - l) / e, t2 = (half - l) / e, s = -1;
      if (t1 > t2) { const c = t1; t1 = t2; t2 = c; s = 1; }
      if (t1 > near) { near = t1; axis = k; sign = s; }
      if (t2 < away) away = t2;
    }
    if (near > away || away < 0) return -1;
    if (near <= 0) return inside();
    t = near; nx = axis === 0 ? sign : 0; ny = axis === 1 ? sign : 0; nz = axis === 2 ? sign : 0;
  } else {
    if (S.hullLine !== null) { out[4] = lx; out[5] = ly; out[6] = lz; out[7] = ex; out[8] = ey; out[9] = ez; S.hullLine(i, out); }
    else if (S.hullRay === null) return -1;
    else out[3] = S.hullRay(i, lx, ly, lz, ex, ey, ez, out);
    t = out[3];
    if (t === 0) return inside();
    nx = out[0]; ny = out[1]; nz = out[2];
  }
  if (t < 0 || t > far) return -1;
  out[0] = nx * r0 + ny * r3 + nz * r6; out[1] = nx * r1 + ny * r4 + nz * r7; out[2] = nx * r2 + ny * r5 + nz * r8; out[3] = t;
  return 0;
}

;$run.rule=2;$module("physics/core.library.js",$m,{});
