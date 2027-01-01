import{changedAt as $changedAt,destroy,drop as $drop,module as $module,nearAt as $nearAt,on,spawnAt as $spawnAt,time,watch,within as $within,worldPosition}from"../../../spawn/core/world.mjs";import{canvas}from"../../../spawn/device/device.mjs";import{gpu,mainCamera}from"../../../spawn/draw/gpu.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./goes.js";$run.rule=3;const $s0=$site("motion/goes.js",60,0),$s1=$site("motion/goes.js",392,1),$s2=$site("motion/goes.js",393,2),$s3=$site("motion/goes.js",400,3),$s4=$site("motion/goes.js",401,4),$s5=$site("motion/goes.js",410,5),$s6=$site("motion/goes.js",411,6),$s7=$site("motion/goes.js",430,7),$s8=$site("motion/goes.js",430,8),$s9=$site("motion/goes.js",430,9);



import { larger } from "../lib/larger.mjs";
import * as turns from "../lib/turn.mjs";
import { eye } from "../lib/eye.mjs";

import { own } from "../physics/share.js";
import { LAND } from "../land/words.js";
import { boxes, boxColumn, stops } from "../ray/box.js";
import { met as landAt } from "../ray/land.js";
import { bodies } from "../lib/bodies.mjs";
import "./climb.js";
import "./swim.js";
import "./travel.js";
import "./words.js";

const yet = (() => { let shut = false; on("end", () => { shut = true; }); return (f) => (...a) => { if (!shut) f(...a); }; })();


export const KEPT = 8, FOOT = 3, ALIVE = 32, HUNG = 0.3075;
const K = (i) => `motionSaid[kept + ${i}u]`;



let asks = new Float32Array(1024);
export const buffers = { motionAsks: asks };
export const trods = new Map(), found = [];

export const tallOf = (t) => (t.size === undefined ? 1 : t.size.y);
const nears = new Map(); let hark = 0, till = -1e9; export const hears = () => {const $r=$run.rule,$t=$run.thing;try{ if (hark === 0) { moved = NaN; $run.rule=2;if (!canvas.getContext) void gpu.readBuffer(asks, 0, 4, true);;$run.rule=$r; } hark = 30; }finally{$run.rule=$r;$run.thing=$t}};
const spare = new Map(), steps = [], ents = [], hit = own.hit;


let top = 1, activeRows = 0, reading = false, lo = Infinity, hi = 0, awake = null, footsteps = null, seatSays = null, astir = null, heardOf = 0, beat = 0, homed = 0, asking = false, stirred = null, wrote = false;
let moved = NaN, glass = 0, lens = 0, cam = 0, woke = -1, nobody = true, wetOf = null, wetAt = 0, bare = null, said; const FEW = 256;

export function handsOver(of) {
  if (awake !== null && awake !== of.awake) { for (const e of nears.values()) { gives(e); ends(e.rides); ends(e.under); } nears.clear(); treaders.forEach(gives); treaders.clear(); trods.forEach(gives); trods.clear(); ents.length = 0; found.length = 0; steps.length = 0; activeRows = 0; top = 1; spare.clear(); }
  awake = of.awake; footsteps = of.footsteps; seatSays = of.seatSays; astir = of.astir; stirred = of.stirred ?? null; owed.clear();
}
function takes(n) {
  activeRows += n;
  const kept = spare.get(n); if (kept !== undefined && kept.length !== 0) return kept.pop();
  const at = top; top += n;
  if (top * 4 > asks.length) asks = buffers.motionAsks = larger(asks, top * 4);
  return at;
}
const dirty = (o, n) => { if (o < lo) lo = o; if (o + n > hi) hi = o + n; };
const nigh = (s, e) => { if (s.near !== e.at) { s.near = e.at; seatSays(s); } e.near = beat; if (FROM[10] < FROM[8]) FROM[8] = FROM[10]; }, sends = () => { if (hi > lo) { gpu.writeBuffer(asks, lo, hi - lo); lo = Infinity; hi = 0; } };
const blank = (at, n) => { asks.fill(0, at * 4, (at + n) * 4); dirty(at * 4, n * 4); };

function trodden(t, s) {
  if (s.rig.live === undefined || s.rig.stood.length === 0 || (s.rig.pass === 1 && t.at.parent !== null)) return false;
  let f = trods.get(s); if (f === undefined) { const n = s.rig.stood.length, at = takes(n); blank(at, n); trods.set(s, (f = { s, t, at, n, landed: new Float64Array(n).fill(-1), o: null, done: 0, hid: 0 })); }
  if (s.feet !== f.at) { s.feet = f.at; seatSays(s); } return true;
}

const rider = (of, rows) => $spawnAt($s0, { "motion/near": { rows }, at: [of, 0, 0, 0] }), ends = (r) => { if (r !== null && r.motion?.near !== undefined) destroy(r); };


function trimTop() {
  
  let maxEnd = 1; activeRows = 0;
  for (const all of [nears, treaders, trods]) for (const e of all.values()) { activeRows += e.n; if (e.at + e.n > maxEnd) maxEnd = e.at + e.n; }
  if (maxEnd < top) {
    top = maxEnd;
    for (const [n, list] of spare) {
      let w = 0;
      for (let i = 0; i < list.length; i++) if (list[i] + n <= top) list[w++] = list[i];
      list.length = w;
    }
  }
}

function gives(e) { activeRows -= e.n; if (e.at + e.n <= top) { const kept = spare.get(e.n); if (kept === undefined) spare.set(e.n, [e.at]); else kept.push(e.at); } if (activeRows <= 0 || (top > 64 && activeRows * 4 < top)) trimTop(); }
function rowsEnd(e) { gives(e); if (e.s.slot >= 0 && e.s.near === e.at) { e.s.near = 0; seatSays(e.s); } }
function leaves(e) {
  nears.delete(e.s); rowsEnd(e);
  ends(e.rides); ends(e.under); ents[e.at] = undefined;
}








export const standing = new Set();

const treaders = new Map(), owed = new Map(), DOWN = [0, -1, 0], FROM = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], AT = [0, 0, 0, 0], ROUND = 1.2, LANDS = new Float64Array(4), Q = new Float64Array(7), X = new Float64Array(3), U = new Float64Array(64), W = new Float64Array(64); let walker = null, under = null, round = null, moment = null, reach = null, stir = true;
const passes = (o) => o === walker || o.player !== undefined || o.motion?.body !== undefined;

const lasts = (e, more) => { e.until = Math.max(e.until, time.now + more); };
const FIRST = 1.5; let firstOf = 0; const firsts = (e) => { if (e.s.rig.pass === firstOf) { lasts(e, FIRST); stir = true; } }, footed = (pass) => { firstOf = pass; treaders.forEach(firsts); };
bodies.footed = footed; on("end", () => { if (bodies.footed === footed) bodies.footed = null; });

function floorAt(space, i, column) {
  const x = X[0], y = X[1], z = X[2], far = reach, A = own.asks, G = own.ground, u = undefined; under = null;
  if (A === null) { FROM[0] = space; FROM[1] = x; FROM[2] = y; FROM[3] = z; const land = LAND.cast === null ? -1 : LAND.cast(space, x, y, z, 0, -1, 0, far), met = column?.length === 0 ? -1 : boxes(FROM, DOWN, land > 0 ? land : far, passes, false, false, column); if (met >= 0) under = own.hit.thing; H[i] = met === 0 || land === 0 ? 0 : met > 0 ? met : land; }
  else {
    const L = round && G?.SAID, T = (L || (round && LAND.cast === null)) && A.START; if (T) { T[0] = x; T[1] = y; T[2] = z; }
    if (round?.n !== 0 && A.raycast(space, T ? u : x, T ? u : y, T ? u : z, 0, -1, 0, far, passes, false, round)) { under = own.hit.thing; H[i] = own.hit.distance; }
    else if (round !== null && G === null) H[i] = landAt(space, x, y, z, 0, -1, 0, far, LANDS);
    else if (round !== null) { const F = G.FOUND ?? LANDS; if (L) { L[0] = x; L[1] = y; L[2] = z; } H[i] = G.ray(0, space, L ? u : x, L ? 0 : y, L ? 0 : z, 0, -1, 0, far, moment, F, false); if (F !== LANDS) H[i] = F[4]; }
    else H[i] = -1;
  }
  const d = H[i]; H[i] = d < 0 ? -1 / 0 : d > 0 ? y - d : 1 / 0;
}

const HEEL = 0.034, TOE = 0.098, HALF = 0.026, MOVES = 0.09, EACH = 0.0115, SOLE = HEEL + TOE + 2.5 * MOVES, H = new Float64Array(64), UNDER = new Array(64);
function at1(e, met, space, i, column) {
  X[0] = Q[0] + Q[2] * U[i] - Q[3] * W[i]; X[2] = Q[1] + Q[3] * U[i] + Q[2] * W[i];
  floorAt(space, i, column); UNDER[i] = under;
  if (!met.includes(under)) met[++met[0]] = under;
  if (under !== null && !e.on.has(under)) stands(e, under);
}
function at(e, met, space, i, n, column) { for (; i < n; i++) at1(e, met, space, i, column); }

function refine(e, met, space, a, b, column, tall) {
  if (!(b - a > 1)) return;
  const ha = H[a], hb = H[b], fin = ha > -1e30 && ha < 1e30 && hb > -1e30 && hb < 1e30;
  if (fin && UNDER[a] === UNDER[b] && Math.abs(hb - ha) <= 0.012 * tall) {
    const step = (hb - ha) / (b - a);
    for (let k = a + 1; k < b; k++) H[k] = ha + step * (k - a);
    return;
  }
  const m = (a + b) >> 1;
  if (m <= a || m >= b) return;
  at1(e, met, space, m, column);
  const hm = H[m];
  if (ha === -Infinity && hb === -Infinity && hm === -Infinity) {
    for (let k = a + 1; k < b; k++) H[k] = -Infinity;
    return;
  }
  if (fin && hm > -1e30 && hm < 1e30 && UNDER[a] === UNDER[b] && UNDER[m] === UNDER[a]) {
    const exp = ha + ((hb - ha) * (m - a)) / (b - a);
    if (Math.abs(hm - exp) <= 0.006 * tall) {
      const s1 = (hm - ha) / (m - a), s2 = (hb - hm) / (b - m);
      for (let k = a + 1; k < m; k++) H[k] = ha + s1 * (k - a);
      for (let k = m + 1; k < b; k++) H[k] = hm + s2 * (k - m);
      return;
    }
  }
  refine(e, met, space, a, m, column, tall);
  refine(e, met, space, m, b, column, tall);
}
function scan(e, met, space, n, column, tall) {
  if (!(n > 0 && n <= H.length)) return;
  if (n <= 6) { at(e, met, space, 0, n, column); return; }
  let prev = 0; at1(e, met, space, 0, column);
  for (let i = 4; ; i += 4) {
    const cur = i < n - 1 ? i : n - 1;
    at1(e, met, space, cur, column);
    refine(e, met, space, prev, cur, column, tall);
    prev = cur;
    if (cur === n - 1) break;
  }
}

const OUT = [0, 0, 0, 0, 0], SIDE = 0.6 * MOVES;
function fits(n, P, B, A, M) {
  const ref = Q[4], tall = Q[5], was = Q[6], e = EACH * tall, back = B * tall, ahead = A * tall, most = M * tall, u0 = -back - e, u1 = ahead + e, m = Math.round((1.25 * most) / e);
  
  let c = 0, sx = 0, sy = 0, sxx = 0, sxy = 0, flat = true; for (let i = 0; i < n; i++) { const u = P[i]; if (u < u0 || u > u1) continue; const h = H[i]; if (!(Math.abs(h - ref) < 0.3 * tall)) { flat = false; break; } c++; sx += u; sy += h; sxx += u * u; sxy += u * h; }
  if (flat && c > 2) {
    const k = (c * sxy - sx * sy) / (c * sxx - sx * sx), b = (sy - k * sx) / c; let off = 0; for (let i = 0; i < n; i++) { const u = P[i]; if (u >= u0 && u <= u1) off = Math.max(off, Math.abs(H[i] - b - k * u)); }
    if (off < 0.008 * tall && Math.abs(k) < 1) { OUT[0] = b; OUT[1] = 0; OUT[2] = k; OUT[3] = 1; OUT[4] = (ahead - back) / 2; return; }
  }
  let best = Infinity; OUT[3] = 0;
  for (let d = -m; d <= m; d++) {
    let top = -Infinity, all = 0; for (let i = 0; i < n; i++) { const u = P[i] - d * e; if (u < u0 || u > u1) continue; all++; if (H[i] > top) top = H[i]; }
    if (!(Math.abs(top - ref) < 0.22 * tall) || (Math.abs(d * e) > most && !(Math.abs(top - was) < 0.008 * tall))) continue;
    let on = 0, mid = false, first = NaN, last = 0; for (let i = 0; i < n; i++) { const u = P[i] - d * e; if (u < u0 || u > u1 || H[i] < top - 0.008 * tall) continue; on++; last = u; if (first !== first) first = u; if (u > -0.4 * back && u < 0.65 * ahead) mid = true; }
    if (!mid || on < 0.45 * all) continue;
    const costs = Math.abs(d * e) / tall * 7.2 + Math.abs(top - ref) / tall * 2.7 + (1 - on / all) * 1.2 + (Math.abs(top - was) > 0.008 * tall ? 0.5 : 0); if (costs < best) { best = costs; OUT[0] = top; OUT[1] = d * e; OUT[2] = 0; OUT[3] = 1; OUT[4] = (first + last) / 2; }
  }
}

const GOES = 1.2, bid = (e) => { if (e.bid !== (e.bid = e.s.until)) { lasts(e, GOES); stir = true; } }; let bids = 0;

function soles(t, s, n, x, y, z, turn, tall) {
  let e = treaders.get(s);
  if (e === undefined) { const at = takes(7 * n + 1); treaders.set(s, (e = { s, t, at, n: 7 * n + 1, feet: n, near: 0, x: NaN, y: 0, z: 0, turn: 0, until: time.now + FIRST, bid: 0, due: false, dues: new Uint8Array(2 * n), lates: new Uint8Array(2 * n), by: [], lain: new Float64Array(24 * n), on: new Set(), waits: null, told: new Float64Array(2 * n), stood: new Float64Array(3 * n), vx: 0, vy: 0, vz: 0, ay: 0, falls: false })); blank(at, 7 * n + 1); for (let j = 0; j < 2 * n; j++) e.by.push([0, null, null, null, null]); }
  if (e.near < beat - 1) { e.x = NaN; e.dues.fill(1); }
  
  const dt = time.now - FROM[5];
  if (dt > 1e-4 && e.w !== (e.w = time.now)) {
    if (dt > 0.1 || !(tall > 0 && tall < 1e7) || e.x !== e.x) e.vx = e.vy = e.vz = e.ay = 0;
    else {
      const vy = (y - e.y) / dt, ay = (vy - e.vy) / dt, off = e.told[0] !== 0 && (bodies.aloft !== null ? bodies.aloft(t) : e.t.motion?.move?.airborne); e.vx = (x - e.x) / dt; e.vz = (z - e.z) / dt; e.ay = ay; e.vy = vy;
      const air = off !== undefined ? off : vy < -1.2 && ay < -3 && ay > -40, o = (e.at + 4 * e.feet) * 4; let when = 0, high = 0;
      if (air && vy < 1 && vy > -60) {
        const base = e.s.rig.high ? y : y - tall / 2, pull = Math.max(-40, Math.min(0, ay)), space = e.t.at.space; walker = e.t; moment = Math.ceil(time.now); reach = 4 * tall; let t0 = 0, over = 0;
        for (let k = 1; k <= 4; k++) { const t = 0.0625 * k, at = base + vy * t + 0.5 * pull * t * t, px = x + e.vx * t, pz = z + e.vz * t; if (k === 1 || Math.hypot(px - X[0], pz - X[2]) > 0.05 * tall) { X[0] = px; X[1] = Math.max(base, at) + 0.12 * tall; X[2] = pz; floorAt(space, 0); } const h = H[0], is = at - h; if (h < Infinity && is <= 0) { when = time.now + t0 + (over > 0 ? over / (over - is) : 1) * (t - t0); high = h; break; } t0 = t; over = is < Infinity ? is : 0; }
        walker = null;
      }
      if (when !== 0 || e.falls) { e.falls = when !== 0; asks[o] = when; asks[o + 1] = high; asks[o + 2] = 0; asks[o + 3] = when !== 0 ? 1 : 0; dirty(o, 4); }
    }
  }
  nigh(s, e);
  
  const same = Math.abs(x - e.x) < 1e-3 && Math.abs(z - e.z) < 1e-3 && Math.abs(turn - e.turn) < 1e-3; if (!(same && Math.abs(y - e.y) < 1e-3)) { if (same && e.on.size === 0 && !bodies.aloft?.(t)) { e.due = true; e.dues.fill(1); } e.until = time.now + GOES; e.x = x; e.y = y; e.z = z; e.turn = turn; }
  return e.due || time.now < e.until;
}

const rowOf = (e, j) => e.at + (j < e.feet ? 4 * j : 4 * e.feet + 1 + 3 * (j - e.feet));

const LIES = new Float64Array(7), R = new Float64Array(9), V = new Float64Array(3);
const lies = (g) => turns.turned(g, LIES, R);
const into = (L, l, x, y, z) => { for (let k = 0; k < 3; k++) L[l + k] = R[3 * k] * x + R[3 * k + 1] * y + R[3 * k + 2] * z; };
const out = (L, l) => { for (let k = 0; k < 3; k++) V[k] = R[k] * L[l] + R[3 + k] * L[l + 1] + R[6 + k] * L[l + 2]; };
const stands = (e, g) => { e.on.add(g); watch(g, () => { e.on.delete(g); moves(e, g); }); };
function moves(e, g) {
  if (treaders.get(e.s) !== e || e.s.whole) return;
  const is = lies(g) && LIES[0] === e.t.at?.space; let again = false;
  for (let j = 0; j < 2 * e.feet; j++) {
    const by = e.by[j]; if (e.told[j] === 0 || !by.includes(g)) continue;
    const l = 12 * j, L = e.lain, o = rowOf(e, j) * 4; if (!is || by[0] !== 1) { e.dues[j] = 1; e.due = stir = true; continue; }
    
    again = true; out(L, l + 3); asks[o + 4] = V[0]; asks[o + 6] = V[2]; out(L, l + 6); asks[o + 8] = V[0]; asks[o + 9] = V[2]; out(L, l); const x = (asks[o + 10] = LIES[1] + V[0]), high = (asks[o + 5] = LIES[2] + V[1]), z = (asks[o + 11] = LIES[3] + V[2]);
    asks[o + 7] = 1; dirty(o + 4, 8); if (j < e.feet) e.stood.set([x, z, high], j * 3);
    if (asks[o + 3] === e.told[j]) { out(L, l + 9); asks[o] = x; asks[o + 1] = z; asks[o + 2] = Math.atan2(-V[0], -V[2]); dirty(o, 3); }
  }
  if (again) stands(e, g);
}

const COLUMN = { of: null, at: NaN, x: NaN, z: NaN, base: NaN, list: null };
function columnOf(e, x, z, base, tall) {
  const C = COLUMN, now = time.now; if (C.of === e && C.at === now && C.x === x && C.z === z && C.base === base) return C.list;
  let far = 0; for (let j = 0; j < 2 * e.feet; j++) { const o = rowOf(e, j) * 4, a = asks[o] - x, b = asks[o + 1] - z, d = Math.sqrt(a * a + b * b); if (d < 4 * tall && d > far) far = d; }
  C.of = e; C.at = now; C.x = x; C.z = z; C.base = base;
  return (C.list = boxColumn(e.t.at.space, x, base + ROUND * tall, z, base - ROUND * tall, far + SOLE * tall, passes));
}
function sole(e, j) {
  const t = e.t, p = t.at, o = rowOf(e, j) * 4; if (p === undefined) return;
  
  if (!(Math.abs(asks[o]) + Math.abs(asks[o + 1]) < 2.6e7)) { e.told[j] = asks[o + 3]; e.dues[j] = e.lates[j] = 0; return; }
  const tall = tallOf(t);
  if (!(tall > 0 && tall < 1e7)) { e.told[j] = asks[o + 3]; e.dues[j] = e.lates[j] = 0; return; }
  const x = asks[o], z = asks[o + 1], yaw = asks[o + 2], fx = -Math.sin(yaw), fz = -Math.cos(yaw), step = EACH * tall, space = p.space;
  
  let fromX = p.x, fromZ = p.z; { const a = x - fromX, b = z - fromZ; if (!(Math.sqrt(a * a + b * b) < 4 * tall)) { fromX = x; fromZ = z; } }
  
  let base = (e.s.rig.high ? p.y : p.y - tall / 2) + (bodies.soles?.(t) ?? 0); const go = e.t.motion?.move, ahead9 = x - fromX, aside9 = z - fromZ, way = Math.sqrt(ahead9 * ahead9 + aside9 * aside9), up = go !== undefined && go.step > 0 ? go.step : 0.25 * tall; walker = t; moment = Math.ceil(time.now);
  
  let late = own.asks === null, from0 = NaN, column = null; reach = up + 0.3 * tall;
  
  for (let each = Math.max(0.1, (HEEL + TOE) * tall), d = each; ; d += each) {
    if (!(Math.abs(base - from0) + up + 0.5 * tall <= ROUND * tall)) {
      from0 = base; if (own.asks === null) column = columnOf(e, fromX, fromZ, base, tall); else { round = own.asks.around(space, (fromX + x) / 2, base - ROUND * tall, (fromZ + z) / 2, base + ROUND * tall, way / 2 + SOLE * tall, passes);
      late ||= round.late;
      for (let k = 0; k < round.n; k++) { const sl = round.slots[k]; if (sl === -2 || sl === -3) { late = true; (e.waits ??= new Set()).add(round.things[k]); } } }
    }
    if (!(d < way)) break;
    X[0] = fromX + (ahead9 * d) / way; X[1] = base + up; X[2] = fromZ + (aside9 * d) / way; floorAt(space, 0, column); const h = H[0]; if (!(h >= base - 0.3 * tall && h <= base + up)) break; base = h;
  }
  
  const met = e.by[j], y = base + 0.23 * tall, far = 0.46 * tall, sx = x - e.stood[j * 3], sz = z - e.stood[j * 3 + 1]; met.fill(0); e.dues[j] = 0; Q[0] = x; Q[1] = z; Q[2] = fx; Q[3] = fz; X[1] = y; reach = far;
  const r = 0.26 * tall;
  
  U[0] = -HEEL * tall; U[1] = TOE * tall; U[2] = 0.032 * tall; U[3] = U[4] = W[0] = W[1] = W[2] = 0; W[4] = -(W[3] = -HALF * tall); at(e, met, space, 0, 2, column);
  let rises = (H[1] - H[0]) / ((HEEL + TOE) * tall), high = H[0] + rises * HEEL * tall, ahead = 0, aside = 0, leans = 0, ok = false; const flat = 0.008 * tall;
  if (Math.abs(high - base) < 0.22 * tall && Math.abs(rises) < 1) { at(e, met, space, 2, 3, column); if (Math.abs(H[2] - high - rises * 0.032 * tall) < flat) { at(e, met, space, 3, 5, column); leans = (H[4] - H[3]) / (2 * HALF * tall); ok = Math.abs((H[3] + H[4]) / 2 - high) < flat && Math.abs(leans) < 1; } }
  if (!ok) {
    const from = -(HEEL + 1.25 * MOVES) * tall, n = Math.ceil((SOLE * tall) / step) + 1; for (let i = 0; i < n; i++) { U[i] = from + i * step; W[i] = 0; }
    
    if (round?.n > 0) round = own.asks.around(space, x, y - far, z, y, r, passes);
    if (column !== null ? column.length === 0 && LAND.cast === null : round?.n === 0 && !round.scattered && own.ground?.hollow?.(space, Math.floor(x - r), Math.floor(y - far), Math.floor(z - r), Math.ceil(x + r), Math.ceil(y), Math.ceil(z + r), moment)) H.fill(-Infinity, 0, n); else scan(e, met, space, n, column, tall);
    Q[4] = base; Q[5] = tall; Q[6] = e.told[j] !== 0 && Math.sqrt(sx * sx + sz * sz) < 0.12 * tall ? e.stood[j * 3 + 2] : NaN; fits(n, U, HEEL, TOE, MOVES); ok = OUT[3] === 1; high = OUT[0]; ahead = OUT[1]; rises = OUT[2]; leans = 0;
    
    if (ok) {
      const wide = HALF + 0.75 * MOVES, f2 = -wide * tall, n2 = Math.ceil((2 * wide * tall) / step) + 1, mid = OUT[4]; for (let i = 0; i < n2; i++) { U[i] = ahead + mid; W[i] = f2 + i * step; } scan(e, met, space, n2, column, tall); for (let i = 0; i < n2; i++) H[i] -= rises * mid;
      Q[4] = high; Q[6] = NaN; fits(n2, W, HALF, HALF, SIDE); if (OUT[3]) { high = OUT[0]; aside = OUT[1]; leans = OUT[2]; }
    }
  }
  round = walker = null;
  
  if ((e.lates[j] === 1 || asks[o + 7] === -1) && stirred !== null && (asks[o + 7] !== (ok ? 1 : -1) || (ok && Math.abs(asks[o + 5] - high) > 1e-3))) stirred[e.s.rig.pass] = time.now; e.lates[j] = late ? 1 : 0;
  const l = Math.sqrt(rises * rises + 1 + leans * leans), mx = fx * ahead - fz * aside, mz = fz * ahead + fx * aside; asks[o + 4] = -(rises * fx - leans * fz) / l; asks[o + 5] = high; asks[o + 6] = -(rises * fz + leans * fx) / l; asks[o + 7] = ok ? 1 : -1; asks[o + 8] = mx; asks[o + 9] = mz; asks[o + 10] = x; asks[o + 11] = z;
  dirty(o + 4, 8); e.told[j] = asks[o + 3]; if (ok && met[0] === 1 && lies(met[1])) { const k = 12 * j, L = e.lain; into(L, k, x - LIES[1], high - LIES[2], z - LIES[3]); into(L, k + 3, asks[o + 4], 1 / l, asks[o + 6]); into(L, k + 6, mx, 0, mz); into(L, k + 9, fx, 0, fz); } else met[++met[0]] = null; if (ok && j < e.feet) e.stood.set([x, z, high], j * 3);
}

const TURN = new Float64Array(9), TOLD = new Float64Array(64 * 12), news = []; let toldN = 0;

const met1 = (k, b, o) => { let j = 0; while (j < 3 && TOLD[k + 8 + j] >= b[o + j] && TOLD[k + 5 + j] <= b[o + 3 + j]) j++; return j === 3; };
const sat = (e) => {
  if (e.lay?.size) for (const g of e.lay.keys()) if (news.includes(g)) { e.due = true; return; }
  const { t, b, f } = e, a = t.at; if (!a) return; const tall = tallOf(t), w = 0.45 * tall, h = 2.2 * tall, { x, y, z } = a, round = [x - w, y - h, z - w, x + w, y + h, z + w], moved = b === undefined || x !== f[0] || y !== f[1] || z !== f[2] || (t.rotation?.y ?? 0) !== f[3];
  for (let k = 0; k < toldN && !e.due; k += 12) if (a.space === TOLD[k + 11] && met1(k, round, 0)) {
    const only = news[k / 12]?.passable ? (e.softs ?? -1) : -1; e.due = moved;
    for (let i = 0; i < e.n && !e.due; i++) e.due = (only >> i) % 2 !== 0 && met1(k, b, 6 * i);
  }
};
on("mesh", (mesh, c) => { if (treaders.size + standing.size !== 0 && mesh !== null && mesh === LAND.mesh && c.size !== undefined) { const { space, x, y, z, size } = c, h = size / 2; TOLD.set([space, x + h, y + h, z + h, Math.sqrt(3) * h + 2, x, y, z, x + size, y + size, z + size, space]); toldN = 12; swept(); } });

let ray = null;
function near1(e) {
  if (e.s.slot < 0 || e.t.at === undefined) return;
  const a = e.at * 4, when = Math.abs(asks[a + 3]), tall = tallOf(e.t);
  if (!(tall > 0 && tall < 1e7)) return;
  
  if (asks[a + 11] !== e.deep) { asks[a + 11] = e.deep; lo = Math.min(lo, a + 8); hi = Math.max(hi, a + 12); }
  
  let asked = asks[a + 3] > 0;
  if (when !== 0 && when !== e.asked && ray !== null && !asked) asked = ray.under(e.t.at.space, asks[a], asks[a + 1] + 0.1 * tall, asks[a + 1] - 0.35 * tall, asks[a + 2], e.t);
  
  if (asked && when !== e.asked && ray !== null) {
    const met = ray.raycast(e.t.at.space, asks[a], asks[a + 1] + tall / 2, asks[a + 2], 0, -1, 0, tall * 1.5, e.t);
    asks[a + 4] = hit.x; asks[a + 5] = hit.y; asks[a + 6] = hit.z; asks[a + 7] = met ? when : -when;
    asks[a + 8] = hit.nx; asks[a + 9] = met ? hit.ny : 1; asks[a + 10] = hit.nz; asks[a + 12] = hit.vx; asks[a + 13] = hit.vy; asks[a + 14] = hit.vz; asks[a + 15] = met && ray.free(hit.thing) ? 1 : 0;
    e.asked = when; lo = Math.min(lo, a + 4); hi = Math.max(hi, a + 16);
    
    e.on = met && hit.thing !== null && hit.thing.at !== undefined ? hit.thing : null;
  }
  
  else if (when !== 0 && when !== e.asked && asks[a + 7] > 0) { asks[a + 7] = -when; e.on = null; lo = Math.min(lo, a + 4); hi = Math.max(hi, a + 8); }
}
function trod1(f) {
  const s = f.s; if (s.slot < 0 || f.t.at === undefined) { trods.delete(s); gives(f); return; }
  for (let j = 0; j < f.n; j++) {
    const a = (f.at + j) * 4, count = asks[a + 3];
    
    if (Number.isFinite(count) && count !== f.landed[j]) {
      const x = asks[a], y = asks[a + 1], z = asks[a + 2];
      if (f.landed[j] >= 0 && count !== 0 && !((f.hid >> j) & 1) && Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z)) found.push(f.t, s.rig.stood[j], x, y, z);
      f.landed[j] = count;
    }
  }
}

let owes = false, spent = false;
const tread1 = (e) => {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;if (!spent && e.s.slot >= 0) { if (e.due) { e.due = false; lasts(e, 0.1); } for (let j = 0; j < 2 * e.feet; j++) { const w = asks[rowOf(e, j) * 4 + 3]; if (w !== 0 && (w !== e.told[j] || e.dues[j] === 1)) { if ((spent = ear.due?.() === true)) return; if (w !== e.told[j]) lasts(e, GOES); sole(e, j); } } };$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};
function answers() {
  kinds(); reading = false; stir = true; if (!wrote) { wrote = true; moved = NaN; } ray = own.asked === null ? null : own.asked();
  nears.forEach(near1); trods.forEach(trod1); owes = true;
  sends();
}
const came = yet(answers), reads = () => { reading = true; gpu.readBuffer(asks, 0, top * 4, !wrote, came) || gpu.readBuffer(asks, 0, top * 4).then(came); };

const told = () => { if (footsteps === null || footsteps.length === 0) return; for (const s of footsteps) steps.push(s); footsteps.length = 0; };
let flushed = 0;
const far1 = (e) => { if (e.near !== beat || e.s.slot < 0) leaves(e); }, swept = (rests) => { if (toldN) standing.forEach(sat); if (!rests) treaders.forEach(far2); toldN = news.length = 0; };

const late1 = (e, j) => e.lates[j] === 1 || (j < e.feet && asks[rowOf(e, j) * 4 + 7] === -1), home1 = (e) => { e.waits?.clear(); for (let j = 0; j < e.lates.length; j++) if (late1(e, j)) { e.dues[j] = 1; e.due = stir = true; } };

const homes1 = () => {
  treaders.forEach(home1); const wakes = bodies.stirs;
  for (const [t, info] of owed) {
    const p = t.at; if (!wakes || p === undefined || !t.motion?.body?.first || t.motion.limp !== undefined) { owed.delete(t); continue; }
    if (own.asks === null) continue;
    if (info.asks === own.asks && info.waits !== null && !own.asks.came(info.waits)) continue;
    const tall = tallOf(t), base = info.high ? p.y : p.y - tall / 2; walker = t; const r = own.asks.around(p.space, p.x, base - ROUND * tall, p.z, base + ROUND * tall, SOLE * tall, passes); walker = null;
    let late = r.late, waits = null;
    for (let k = 0; k < r.n; k++) { const sl = r.slots[k]; if (sl === -2 || sl === -3) { late = true; (waits ??= []).push(r.things[k]); } }
    if (!late) { owed.delete(t); wakes(t, true); } else { info.waits = waits; info.asks = own.asks; }
  }
};
function far2(e) {
  if (e.near !== beat || e.s.slot < 0) { if (e.lates.some((_, j) => late1(e, j))) owed.set(e.t, { high: e.s.rig.high === true, waits: e.waits && e.waits.size > 0 ? Array.from(e.waits) : null, asks: own.asks }); treaders.delete(e.s); rowsEnd(e); }
  else for (let k = 0; k < toldN; k += 12) if (Math.abs(e.x - TOLD[k + 1]) < TOLD[k + 4] && Math.sqrt((e.x - TOLD[k + 1]) ** 2 + (e.y - TOLD[k + 2]) ** 2 + (e.z - TOLD[k + 3]) ** 2) < TOLD[k + 4] && e.t.at?.space === TOLD[k]) { e.due = stir = true; e.dues.fill(1); break; }
}


const KIND = "feet's rows", kinds = () => { if (kind !== KIND) { kind = KIND; const all = Array.from(treaders.values()); treaders.clear(); for (let i = 0; i < all.length; i++) rowsEnd(all[i]); } }; let kind = "";

let heard = false;
function walks(t, s, lone) {const $r=$run.rule,$t=$run.thing;try{
  if (!wrote) { if (!reading) reads(); return false; }
  const a = t.at, rot = t.rotation; if (s.whole || s.slot < 0 || a === undefined) return false;
  const x = a.x, y = a.y, z = a.z, d = (FROM[10] = FROM[4] - Math.hypot(x - eye.x, y - eye.y, z - eye.z)); if (lone && !(a.space === eye.space && d >= 0)) return false;
  const hid = t["camera/inside"] === true, r = s.rig, rides = a.parent !== null, high = tallOf(t), turn = rot === undefined ? 0 : rot.y;
  $run.rule=2;if (r.live === undefined) return !hid && !rides && r.treads !== null && soles(t, s, r.treads.length / 3, +x, +y, +z, +turn, +high); if (heard) trodden(t, s); if (rides) return false; if (r.pass !== 1) return !hid && soles(t, s, r.stood.length, +x, +y, +z, +turn, +high);
  let e = nears.get(s);
  if (e === undefined) {
    const at = takes(4); blank(at, 4);
    e = { s, t, at, n: 4, near: 0, asked: 0, rides: rider(t, at), on: null, over: null, under: null, until: -1e9, deep: 0 };
    nears.set(s, e); ents[at] = e;
  }
  
  nigh(s, e);
  if (e.on !== e.over) { ends(e.under); e.over = e.on; e.under = e.on === null || e.on.at === undefined ? null : rider(e.on, e.at); }
  const tall = high === undefined ? 1 : high, wet = own.liquid;
  const floor = r.high ? y : y - tall / 2, A = wet?.asked, deep = !wet || floor > wet.high?.[0] ? 0 : wet.sinks ? (A[0] = a.space, A[1] = x, A[2] = z, A[3] = floor, wet.sinks(), A[7]) : wet.under(a.space, x, floor, z);
  if (deep !== e.deep) { e.deep = deep; asks[e.at * 4 + 11] = deep; lo = Math.min(lo, e.at * 4 + 8); hi = Math.max(hi, e.at * 4 + 12); }
  return time.now - e.until < 2.5 * Math.sqrt(tall / FROM[6]);
}finally{$run.rule=$r;$run.thing=$t}}
const lone1 = (e) => {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;if (eye.moves === moved && (e.w === FROM[7] || (!heard && e.near === beat - 1 && e.vy === 0 && !e.falls && !e.s.whole)) ? ((e.near = beat), e.due || e.until > FROM[7]) : walks(e.t, e.s, true)) stir = true;;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}, lones = () => { treaders.forEach(lone1); nears.forEach(lone1); }, all = () => nears.size + treaders.size + (!heard && awake.get(bare?.motion?.body?.first)?.stir && bare["camera/inside"]) === astir.n;
function going() {const $r=$run.rule,$t=$run.thing;try{
  const now = time.now, tall = canvas.height, some = nears.size !== 0; let fov = lens; for (const t of $changedAt($s1, "camera")) cam = 0; if (mainCamera !== cam) fov = (cam = mainCamera).camera || 1;
  for (const m of $changedAt($s2, 0, "at", "motion/near")) {let $g0=$run.rule=$runs($run.thing=m); const e = ents[m.motion.near.rows]; if (e !== undefined) e.until = now; stir = true; };$run.rule=$r;$run.thing=$t;
  
  heard = hark > 0; if (heard) { hark--; flushed ||= (on("flush", () => { flushed = 2; told(); }), 1); } else if (trods.size !== 0) { const all = Array.from(trods.values()); trods.clear(); for (let i = 0; i < all.length; i++) { const f = all[i]; gives(f); if (f.s.slot >= 0 && f.s.feet === f.at) { f.s.feet = 0; seatSays(f.s); } } till = -1e9; }
  if (tall !== glass || fov !== lens) { glass = tall; lens = fov; FROM[4] = (0.02 * tall) / 2 / Math.tan(fov / 2); moved = NaN; }
  let held = eye.moves === moved;
  if (!held) { const d = Math.hypot(1e9 * (AT[0] - (AT[0] = eye.space)), AT[1] - (AT[1] = eye.x), AT[2] - (AT[2] = eye.y), AT[3] - (AT[3] = eye.z)); FROM[8] -= d; held = astir.n < FEW && moved === moved && ((FROM[9] -= d) > 0 || (all() && (FROM[9] = FROM[4] / 8))); if (held && FROM[8] > 0) moved = eye.moves; }
  $run.rule=2;if (held) {
    if (astir.n >= FEW) { for (const t of $changedAt($s3, 0, "at", "camera/inside", "motion/body")) moved = NaN; }
    else { for (const t of $changedAt($s4, 0, "at", "camera/inside", "motion/body", { not: "motion/bare" })) {$run.thing=t; const s = awake.get(t.motion.body.first), e = treaders.get(s), m = s && (e || s.rig.live !== undefined || s.rig.treads !== null) && t.at.space === eye.space && (FROM[10] = FROM[4] - Math.hypot(t.at.x - eye.x, t.at.y - eye.y, t.at.z - eye.z)) >= 0; if (e === undefined ? m && t !== bare && !nears.has(s) && walks(t, s, false) : m && s.slot >= 0 && !s.whole && t.at.parent === null && !t["camera/inside"] ? soles(t, s, e.feet, +t.at.x, +t.at.y, +t.at.z, +e.turn, +tallOf(t)) : !(e.near = 0)) stir = true; };$run.thing=$t; }
    if (heardOf !== (heardOf = astir.said)) moved = NaN;
    held = moved === moved;
  }
  if (some && (own.liquid !== wetOf || own.went !== wetAt)) { wetOf = own.liquid; wetAt = own.went; stir = true; };$run.rule=$r;
  if (stirred !== null) { let last = 0; for (const at of stirred) if (at > last) last = at; if (bids !== (bids = last)) treaders.forEach(bid); }
  $run.rule=2;if ((stir ||= heard || eye.moves !== moved)) {
    beat++; FROM[7] = now;
    const g = own.gravity; FROM[6] = Math.max(Math.sqrt(g[0] * g[0] + g[1] * g[1] + g[2] * g[2]), 0.01);
    if (heard) { for (const t of $changedAt($s5, 0, "at", "motion/body")) {$run.thing=t; const s = awake.get(t.motion.body.first); if (s !== undefined && !s.whole && s.slot >= 0 && trodden(t, s)) till = Math.max(till, now + 2.5 * Math.sqrt(tallOf(t) / FROM[6])); };$run.thing=$t; }
    if (eye.moves !== moved) FROM[8] = 1 / 0; stir = false; if (held || all()) lones(); else { const was = bare; bare = null; FROM[9] = FROM[4] / 8; for (const t of $nearAt($s6, AT, FROM[4], "motion/body")) {$run.thing=t; const s = awake.get(t.motion.body.first); if (s !== undefined && walks(t, s, false)) stir = true; else if (t["camera/inside"] && !nears.has(s)) bare = t; };$run.thing=$t; if (was !== bare && was?.at !== undefined) $drop(was, "motion/bare"); if (bare) bare["motion/bare"] = true; }
    moved = eye.moves ?? -1; woke = -1;
  }
  const goes = stir; FROM[5] = now;;$run.rule=$r; if (own.homes !== homed || (own.asks !== null) !== asking) { homed = own.homes; asking = own.asks !== null; homes1(); } if (some) nears.forEach(far1);
  return goes;
}finally{$run.rule=$r;$run.thing=$t}}
function note(c) {
  const s = c.size; if (s === undefined || !worldPosition(c, LIES)) return;
  if (toldN === TOLD.length) swept();
  const i = toldN; toldN += 12;
  for (let k = 0; k < 4; k++) TOLD[i + k] = LIES[k];
  TOLD[i + 4] = Math.sqrt(s.x ** 2 + s.y ** 2 + s.z ** 2) / 2 + 2;
  if (!standing.size) return;
  news[i / 12] = c;
  if ($within("physics/body" , c) ? c.passable : !stops(c)) { TOLD[i + 5] = NaN; return; }
  const a = c.at, r = c.rotation, E = turns.E; E[0] = r?.x ?? 0; E[1] = r?.y ?? 0; E[2] = r?.z ?? 0; turns.turnOf(TURN, 0); V[0] = a.x; V[1] = a.y; V[2] = a.z; TOLD[i + 11] = a.space;
  for (let k = 0; k < 3; k++) { const far = (Math.abs(TURN[k]) * s.x + Math.abs(TURN[6 + k]) * s.z) / 2 + Math.abs(TURN[3 + k]) * s.y; TOLD[i + 5 + k] = V[k] - far; TOLD[i + 8 + k] = V[k] + far; }
}
function newly(heard) {const $r=$run.rule,$t=$run.thing;try{
  for (const c of $changedAt($s7, "size")) {let $g4=$run.rule=$runs($run.thing=c);if (heard) note(c);;};$run.rule=$r;$run.thing=$t; if (LAND.depth !== null) { for (const c of $changedAt($s8, "land/changes", "at", "size")) {let $g5=$run.rule=$runs($run.thing=c);if (heard) note(c);;};$run.rule=$r;$run.thing=$t; for (const c of $changedAt($s9, "land/built", "at", "size")) {let $g6=$run.rule=$runs($run.thing=c);if (heard) note(c);;};$run.rule=$r;$run.thing=$t; }
}finally{$run.rule=$r;$run.thing=$t}}
$run.rule=2;const ear = on("tick", () => {const $r=$run.rule,$t=$run.thing;try{
  if (LAND.cell !== said) { said = LAND.cell; bodies.lands?.(1); }
  if (awake === null) return;
  if (kind !== KIND) kinds();
  if (owes) { $run.rule=2;ear.due?.(true); spent = false;;$run.rule=$r; treaders.forEach(tread1); owes = spent; }
  if (footsteps?.length) told();
  if (flushed > 1) { for (let i = 0; i < found.length; i += 5) { const s = steps.pop() ?? { thing: null, bone: 0, x: 0, y: 0, z: 0 }; s.thing = found[i]; s.bone = found[i + 1]; s.x = found[i + 2]; s.y = found[i + 3]; s.z = found[i + 4]; footsteps.push(s); } found.length = 0; }
  const rests = eye.space === 0 || mainCamera === null || astir.n === 0 || (reading && !wrote); let goes;
  $run.rule=2;if (rests) { beat++; moved = NaN; nears.forEach(far1); if (hi > lo) sends(); if (standing.size === 0) return; } else goes = going();
  const tells = !nobody; if (!(nobody = treaders.size + standing.size === 0)) newly(tells);
  if (rests) return swept(true);
  if (toldN !== 0 || awake.size !== woke) { woke = awake.size; swept(); }
  if (hi > lo) sends();
  if (!reading && !owes && (goes || FROM[5] < till)) reads();
  if (reading) stir = false;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});

export const listed = ["motionGoes", "motionSole", "motionTold", "motionMoved", "motionNext", "motionSoon", "motionNexts", "motionGrounds"];
export const shader = `
var<storage, read> motionData: array<u32>;
var<storage, read_write> motionSaid: array<vec4f>;
var<storage, read_write> motionAsks: array<vec4f>;
// motionSole: WHAT A FOOT NEAR THE EYE STANDS ON, by her thread (soles). row: its rows; at: where it stands or will land, not moved; yaw: its way. It asks where that is another place than its last (motionAsk), and is
// handed the last answer of a place within a twentieth of its body (tall) of it (motionMet): which way that faces and how high (w, under -1e30: none). Its fourth row: how far it is moved (on: seconds that comes on by: none as a foot leaves what moved it). ROWS FIRST: a run waits once.
// (how often the ground about the body whose going is said was told to have changed, of 32: going.js says it, its feet read it)
var<private> motionNews: f32;
fn motionGrounds(news: u32) { motionNews = f32(news); }
fn motionAsk(row: u32, was: vec4f, at: vec2f, yaw: f32, far: f32) -> bool { let round = yaw - was.z; let asks = (was.w <= 0.0) | (distance(was.xy, at) > far) | (abs(round - goTau * floor(round / goTau + 0.5)) > 0.06); if (asks) { motionAsks[row] = vec4f(at, yaw, max(camera.time, 0.001)); } return asks; }
fn motionMet(A: vec4f, here: bool) -> vec4f { return select(vec4f(0.0, 1.0, 0.0, -2.0e30), vec4f(A.x, sqrt(max(1.0 - A.x * A.x - A.z * A.z, 0.1)), A.z, A.y), here); }
fn motionSole(row: u32, at: vec2f, yaw: f32, tall: f32, on: f32) -> vec4f {
  let was = motionAsks[row]; let A = motionAsks[row + 1u]; let B = motionAsks[row + 2u]; let M = motionMoved(row); let asks = motionAsk(row, was, at, yaw, 0.008 * tall);
  let here = ((A.w != 0.0) & all(B.zw == select(was.xy, at, asks))) | (distance(B.zw, at) < 0.05 * tall);
  if (here & any(vec4f(B.xy, M) != vec4f())) { motionShifts(row, A, B, M, at, on); }
  return motionMet(A, (A.w > 0.5) & here);
}
// motionShifts: how far a foot is moved (M) comes on over a twentieth of a second, to where the place asked fits (not where asked, of what moved it: it fits in the world's place); one unmoved that fits where asked writes none
fn motionShifts(row: u32, A: vec4f, B: vec4f, M: vec2f, at: vec2f, on: f32) { motionAsks[row + 3u] = vec4f(M + (select(vec2f(), B.zw + B.xy - at, (A.w > 0.5) & (dot(B.xy, B.xy) > 1.0e-8)) - M) * (1.0 - exp(-on / 0.05)), 0.0, 0.0); }
// (what was told is of what is asked. Behind motionSole it is read off its rows again: an Adreno loses what one function leaves in a word of the program's for the next)
fn motionTold(row: u32) -> bool { return (motionAsks[row + 1u].w != 0.0) & all(motionAsks[row + 2u].zw == motionAsks[row].xy); }
fn motionMoved(row: u32) -> vec2f { return motionAsks[row + 3u].xy; }
// motionNext: WHERE A FOOT THAT STANDS LANDS NEXT, asked ahead (row: its own three; motionNexts: its ask in hand; a body's own copy of the files beside this one calls these by their words: none is given another). motionSoon: that answer as a swinging foot takes it, of a place as near this one as motionSole's
fn motionNexts(row: u32, was: vec4f, at: vec2f, yaw: f32, tall: f32) { _ = motionAsk(row, was, at, yaw, 0.04 * tall); }
fn motionNext(row: u32, at: vec2f, yaw: f32, tall: f32) { motionNexts(row, motionAsks[row], at, yaw, tall); }
fn motionSoon(row: u32, foot: u32, at: vec2f, tall: f32, on: f32) -> vec4f { let A = motionAsks[row + 1u]; let B = motionAsks[row + 2u]; let M = motionMoved(foot); let here = (A.w > 0.5) & (distance(B.zw, at) < 0.05 * tall); if (here & any(vec4f(B.xy, M) != vec4f())) { motionShifts(foot, A, B, M, at, on); } return motionMet(A, here); }
const goTau = 6.2831853;
// (a clock that goes round so many times an hour, dice of a turn ahead)
fn goTime(now: f32, turns: f32, dice: f32) -> f32 { return goTau * (fract(now * round(turns) / 3600.0) + dice); }
// (where a bone rests on a body so large)
fn goRest(R: u32, S: vec3f, bone: u32) -> vec3f { return S * motionV3(R + 8u + bone * 16u); }
fn goY(a: f32) -> vec4f { return vec4f(0.0, sin(a * 0.5), 0.0, cos(a * 0.5)); }
fn goX(a: f32) -> vec4f { return vec4f(sin(a * 0.5), 0.0, 0.0, cos(a * 0.5)); }
fn goZ(a: f32) -> vec4f { return vec4f(0.0, 0.0, sin(a * 0.5), cos(a * 0.5)); }
// (0 to 1 with no speed and no bending at either end)
fn goEase(x: f32) -> f32 { let t = saturate(x); return t * t * t * (t * (6.0 * t - 15.0) + 10.0); }
// (how high a ground that lies through a place at a slant is under another place)
fn goUnder(at: vec3f, slant: vec3f, p: vec3f) -> f32 { return at.y - (slant.x * (p.x - at.x) + slant.z * (p.z - at.z)) / max(slant.y, 0.3); }
// (a bone's turn from its parent that turns it by d, said in the body's own ways, from how it rests)
fn goSays(R: u32, said: u32, b: u32, d: vec4f) {
  let o = R + 8u + b * 16u; let parent = motionData[o + 3u]; var Qp = vec4f(0.0, 0.0, 0.0, 1.0); if (parent != 0xffffffffu) { Qp = motionV4(R + 8u + parent * 16u + 4u); }
  motionSaid[said + 3u + b * 2u] = motionMul(vec4f(-Qp.xyz, Qp.w), motionMul(d, motionV4(o + 4u)));
}
// (where a leg is in its stride, 0 as its foot lands: the two of a pair half a cycle apart; of pairs along a body, each a quarter
// cycle or less behind the pair before it at a walk, so one foot lifts at a time, and half a cycle at a trot, so diagonals go
// together; at a gallop the two of a pair come together and the pairs apart. word: the leg's own, of its rig)
fn goFalls(clock: f32, word: u32, trot: f32, gallop: f32, lively: f32) -> f32 {
  let pairs = f32(max((word >> 9u) & 127u, 1u));
  let between = select(mix(0.5 / pairs, 0.5, trot), 0.5, pairs < 1.5); let across = select(0.5 - 0.4 * gallop, 0.5 * (1.0 - smoothstep(0.8, 1.0, lively)), pairs < 1.5);
  return fract(clock + f32((word >> 1u) & 1u) * across + f32((word >> 2u) & 127u) * between);
}
// (the lesser of two, with no corner where they cross: within so much of each other)
fn goUnderOf(a: f32, b: f32, within: f32) -> f32 { return 0.5 * (a + b - sqrt((a - b) * (a - b) + within * within)); }
// (how far a foot in the air has gone from where it left to where it will land, 0 to 1, at w of its swing: it gathers speed over the
// ground till by.x, goes on to by.w times that speed by by.y, and gives it up evenly by by.z; soft: how gently each begins)
fn goSwings(w: f32, by: vec4f, soft: f32) -> f32 {
  let a = by.x; let b = by.y; let c = by.z; let r = by.w;
  let t = min(w / a, 1.0); let s = saturate((w - a) / max(b - a, 1.0e-4)); let u = saturate((w - b) / max(c - b, 1.0e-4));
  return (a * mix(0.5 * t * t, t * t * t * (1.0 - 0.5 * t), soft) + (b - a) * (s + 0.5 * (r - 1.0) * s * s) + r * (c - b) * (u - mix(0.5 * u * u, u * u * u * (1.0 - 0.5 * u), soft))) / (0.5 * a + 0.5 * (1.0 + r) * (b - a) + 0.5 * r * (c - b));
}
// (a turn by an angle about a way of length 1)
fn goAbout(n: vec3f, a: f32) -> vec4f { return vec4f(n * sin(a * 0.5), cos(a * 0.5)); }
// (0 at a to 1 at b, with no speed and no bending at either end)
fn goFrom(a: f32, b: f32, x: f32) -> f32 { return goEase((x - a) / (b - a)); }
// THE BODY IS SAID FROM HOW ITS THING MOVED. Kept for it, behind its bones' and limbs' rows: where it was and when; its
// velocity and its rig's block; its pace of late, how fast its fall changes, its ground's going east, which
// way it faced; its cycle's clock, how fast it turns, how far its hips give under a landing and how fast; how far what it
// carries above its hips has come to a run's carriage, how many feet were off the ground, its ground's going north, the table's count its bones lie by; its
// change of speed across its way (east, north: its first and third), how high its legs let its hips ride; how far it has gone its own way, its wave's clock, how much it is in the
// air, and in liquid; how much it climbs, how far its chains bend into its turn, the first half of that carriage's coming, its climb's clock. In its first row beside its seat: how far the feet it stands on let it turn, how long it has stood, and
// how far it bows. Then three rows a leg: where its foot stands in the world (or left the ground) and how far through its
// swing it is (0: it stands); which way the foot points, how long it has stood, how many times it has landed, whether it
// has stood through its turn on the ground since (1; under nought: it left out of its turn); how the ground lies where it
// stands, whether the shape said so. And a row a limb: its hold (climb.js). EACH READ WHERE USED, STORED WHERE FINAL.
fn motionGoes(k: Thing, stood: vec3f, lies: f32, nearAt: u32, feet: u32) {
  let first = u32(motion_body_first(k)); let said = u32(motion_body_said(k)); let R = motionRig(k); if (first == 0u || said == 0u || R == 0u) { return; }
  let seat = motion_body_seat(k); let now = camera.time;
  let n = motionData[R]; let scale = motionF(R + 1u); let limbs = motionData[R + 2u]; let limbsAt = motionData[R + 6u];
  let limbRows = said + 2u + n * 2u; let kept = limbRows + limbs * 2u;
  let role = motionData[R + 4u]; var S = motionSize(k); if ((role & 0x10000u) != 0u) { S = vec3f(S.y); }
  let base = select(-0.5 * S.y, 0.0, (role & 0x40000u) != 0u);
  // (one said the frame before went on that frame's length: late in its hour the clock tells no better)
  let valid = motionSaid[said].x == seat; let gap = motionSince(${K(0)}.w); let dt = clamp(motionSpan(gap), 1.0e-6, 0.07);
  let by = rotate(vec3f(0.0, 1.0, 0.0), k); let came = motionCame(k, stood, rotate(vec3f(1.0, 0.0, 0.0), k), rotate(vec3f(0.0, 0.0, 1.0), k)); let O = came.O; let bx = came.bx; let bz = came.bz;
  let g = max(length(motionPulls()), 0.01); let h = atan2(-bz.x, -bz.z);
  // HOW IT MOVED. Nothing is known of one new here, put where it is, or last said half a second ago. A thing's
  // place is laid evenly between two ticks, thirty a second, so a speed read over under two of them steps: its velocity comes
  // on over a twelfth of a second, its fall's change over a sixth, its turning over a ninth, the pace its gait reads over a
  // fifth: a gait does not twitch.
  let fresh = !valid || gap < 0.0 || gap > 0.5 || motionLeapt(distance(O, ${K(0)}.xyz), dt);
  var went = vec3f(); var dh = 0.0; var vel = vec3f(); var drop = 0.0; var turn = 0.0;
  if (!fresh) {
    went = O - ${K(0)}.xyz; dh = motionRound(h - ${K(2)}.w);
    vel = mix(${K(1)}.xyz, went / dt, 1.0 - exp(-dt * 12.0)); drop = mix(${K(2)}.y, (vel.y - ${K(1)}.y) / dt, 1.0 - exp(-dt * 6.0)); turn = mix(${K(3)}.y, dh / dt, 1.0 - exp(-dt * 9.0));
  }
  // ITS LEGS: how many, how long (its highest hip over its floor), how far out its feet stand, and how far before its hip and
  // behind it a foot can stand: as far as the leg reaches with the hip as low as a stride carries it (0.13 of the way down);
  // behind, a foot that has a bone of its own is risen onto its toes
  var legs = 0.0; var L = 0.0; var out = 0.0; var before = 1.0e9; var behind = 1.0e9; var wings = 0.0;
  for (var j = 0u; j < limbs; j++) {
    let lo = limbsAt + j * 8u; let kind = motionData[lo + 3u]; if (kind == 2u) { wings += 1.0; } if (kind != 1u) { continue; }
    let top = goRest(R, S, motionData[lo]); let knee = goRest(R, S, motionData[lo + 1u]); let ankle = goRest(R, S, motionData[lo + 2u]);
    let toe = motionData[lo + 7u] >> 16u; var ball = ankle; if (toe != 0u) { ball = goRest(R, S, toe - 1u); }
    let long = 0.99 * (length(knee - top) + length(ankle - knee)); let down = 0.87 * (top.y - ankle.y); let sole = length(ball - ankle);
    L = max(L, top.y - base); out += length(ball.xz); legs += 1.0;
    before = min(before, sqrt(max(long * long - down * down, 0.0))); behind = min(behind, sqrt(max((long + 0.8 * sole) * (long + 0.8 * sole) - down * down, 0.0)));
  }
  // (one with no leg is as long as its box, times how much of the box its block says it fills: motion.js legOf)
  if (legs == 0.0) { L = S.y * select(1.0, motionF(motionHeldAt(R) - 1u), n > 1u); } else { out /= legs; }
  // ITS MANNER, its rig's three numbers (a fit's own: a person's), each -1 to 1, 0 where none is said. heft: a heavy body's times are longer (a
  // quarter at the most), its hips lie further over the foot that bears it; one with no weight does not touch
  // the ground. lively: how high it lifts its feet and rides, how far its arms go; at its most a pair's two feet land
  // together (a hop). mood: on two legs, bright, it leans back from its hips, its chest and its head high; glum, it bows.
  // (its back and its neck go with the hips as one piece: no bone turns for the mood, for a turn a bone sums with the bones a rig has)
  let chainsAt = motionData[R + 7u] + (motionData[R + 4u] & 0xffffu) * 8u; let heft = motionF(chainsAt + 3u); let lively = motionF(chainsAt + 4u); let mood = motionF(chainsAt + 5u);
  let floats = smoothstep(0.5, 1.0, -heft); let spring = 1.0 + 0.6 * lively;
  // THE GROUND UNDER IT is the world's shape (motion.js motionGround), looked for half a leg over its floor, as its legs step up,
  // and a third under it, as they step down. Where the shape has none there, or one a fiftieth of its leg
  // from its floor, a body near the eye says so (motionAsks) and the one ray answers there (the thread takes its answer back when the body asks no more). With no shape it stands on what
  // that met: a thing the shape does not hold, how it lies and how fast it goes. WHAT LIES OVER THE SHAPE'S GROUND AND IS NOT IN IT (paving, boards: a sheet a hand over the land, under what a cell tells apart)
  // bears its feet as it bears its floor: they stand so much over the shape (laid), each where the shape is under it; while its floor lies as that was told it asks nothing (nought: the answer stands). NO GROUND IS OVER THE FLOOR OF WHO STANDS ON IT: a shape that is (land still coarse, a hand or two over what the body stands on) has its feet so much under it. The body goes over its ground: rel, and went from
  // here. With neither, the plane of its own floor, slanted along its way as its climb says. found: it has ground within its
  // legs' reach; shape: its feet ask the shape; over: how far its floor is over its ground.
  let floorY = O.y + base; let up = 0.5 * L; let down = 0.35 * L;
  var groundAt = vec3f(O.x, floorY, O.z); var slant = vec3f(0.0, 1.0, 0.0); var carried = vec3f(); var found = false; var shape = false;
  // ONE WITH NO LEG AND SOME WEIGHT LIES ON ITS GROUND: in the line between its ground under its first axle or joint and its last (the shape's within lift of its floor, else the body's own ground's), asked with the body's.
  var B = vec4f(); var axle = vec2f(); var axleY = vec2f(floorY); var beam = 0.0; var lift = up; var deep = up + down;
  for (var a = 0u; a < 3u; a++) {
    if (a == 1u && shape && legs == 0.0 && floats < 0.99) {
      var nAt = chainsAt + 6u;
      for (var c = 0u; c < motionData[chainsAt]; c++) { let m = motionData[nAt]; if (c == 0u) { axle = S.z * vec2f(motionF(R + 10u + motionData[nAt + 1u] * 16u), motionF(R + 10u + motionData[nAt + m] * 16u)); } nAt += m + 1u; }
      for (var e = 0u; e < (motionData[chainsAt + 1u] & 0xffffu); e++) { let z = S.z * motionF(R + 10u + motionData[nAt + e] * 16u); axle = select(vec2f(min(axle.x, z), max(axle.y, z)), vec2f(z), e == 0u); }
      beam = axle.y - axle.x; lift = max(up, 0.5 * beam); deep = 2.0 * lift;
    }
    if (a != 0u && !(beam > 0.05 * L)) { continue; }
    let p = select(O + bz * select(axle.x, axle.y, a == 2u), O, a == 0u); let G = motionGround(vec3f(p.x, floorY + lift, p.z), deep);
    if (a == 0u) { B = G; if (G.w > -1.0e29) { groundAt.y = G.w; slant = G.xyz; found = true; shape = true; } }
    else { axleY = select(axleY, vec2f(select(goUnder(groundAt, slant, p), G.w, G.w > -1.0e29)), vec2u(1u, 2u) == vec2u(a)); }
  }
  let agrees = shape && abs(floorY - B.w) < 0.02 * L; var laid = select(0.0, min(floorY - B.w, 0.0), shape && !agrees && legs > 0.0);
  if (nearAt != 0u) {
    let A = motionAsks[nearAt + 1u]; var when = max(now, 0.001) * select(1.0, -1.0, agrees);
    if (A.w > 0.0) {
      let lay = motionAsks[nearAt + 2u].xyz; let y = goUnder(A.xyz, lay, O); let goes = motionAsks[nearAt + 3u];
      // (what the ray met lies in the legs' reach: its ground where the shape has none there or it is a body physics can move, else what lies on the shape's)
      if (y < floorY + up && y > floorY - down) { if (!shape || goes.w > 0.5) { groundAt.y = y; slant = lay; carried = goes.xyz; found = true; shape = false; } else { laid = max(y - B.w, laid); if (!agrees && abs(floorY - y) < 0.02 * L) { when = 0.0; } } }
    }
    motionAsks[nearAt] = vec4f(O.x, floorY, O.z, when);
  }
  if (shape) { groundAt.y += laid; }
  let over = max(floorY - groundAt.y, 0.0);
  // (the ground's going comes on as the body's velocity does, so the two are late alike; how fast a body goes over ground
  // that itself goes is known no finer than a tenth of that ground's speed and twice what its speed changed by while it
  // came on: under that, the body stands on it)
  var car = vec2f(${K(2)}.z, ${K(4)}.z); if (fresh) { car = carried.xz; }
  let slack = 0.1 * length(carried.xz) + 2.0 * length(carried.xz - car); car = mix(car, carried.xz, 1.0 - exp(-dt * 12.0));
  var rel = vel; if (!fresh) { went -= carried * dt; rel -= vec3f(car.x, carried.y, car.y); }
  let keeps = max(length(rel.xz) - slack, 0.0) / max(length(rel.xz), 1.0e-6); rel = vec3f(rel.x * keeps, rel.y, rel.z * keeps); went = vec3f(went.x * keeps, went.y, went.z * keeps);
  // (its ground bore it the rest of its way: a foot on a thing that moves goes that far with it: nothing
  // parts a body from its feet but its own going over its ground)
  var bore = vec3f(0.0, carried.y * dt, 0.0); if (!fresh) { bore = vec3f(O.x - ${K(0)}.x - went.x, carried.y * dt, O.z - ${K(0)}.z - went.z); }
  if (!found && length(rel.xz) > 0.3) { let climb = clamp(rel.y / length(rel.xz), -1.0, 1.0); slant = normalize(vec3f(-climb * rel.x / length(rel.xz), 1.0, -climb * rel.z / length(rel.xz))); }
  var clock = ${K(3)}.x; var bobY = ${K(3)}.z; var bobV = ${K(3)}.w; var sway = ${K(4)}.x; let aloftWas = floor(${K(4)}.y); var flung = fract(${K(4)}.y) / 0.98;
  var gone = ${K(6)}.x; var wave = ${K(6)}.y; var air = ${K(6)}.z; var wet = ${K(6)}.w; var rested = motionSaid[said].z; var bows = motionSaid[said].w; var paced = ${K(2)}.x;
  if (fresh) { rested = 0.0; bows = 0.0; paced = 0.0; clock = 0.0; bobY = 0.0; bobV = 0.0; sway = 0.0; gone = 0.0; wave = 0.0; air = 0.0; wet = 0.0; flung = 0.0; }
  let own = sqrt(L / g) * (1.0 + 0.25 * max(heft, 0.0));
  // ITS BONES lie as they rest, for a part to turn: all where its rows, its rig's block or the table's count (motion.js; nought: an older text's) is new, else its trunk's, which rides (a rest is asked in this one place: a PowerVR refuses the program that asks it in three)
  let trunk = motionData[chainsAt + 2u]; let made = f32(motionData[5]); let anew = fresh || made == 0.0 || ${K(4)}.w != made || ${K(1)}.w != f32(R);
  for (var b = select(trunk, 0u, anew); b < select(min(trunk + 1u, n), n, anew); b++) { motionSaid[said + 2u + b * 2u] = vec4f(motionRests(R, b), 1.0); motionSaid[said + 3u + b * 2u] = motionV4(R + 16u + b * 16u); }
  // WHAT IT IS IN. In the air: a thing that falls as gravity says is held up by nothing, till its floor is within a quarter of
  // its leg of its ground; one with wings and no ground within its legs' reach flies. In liquid: a body near the eye
  // whose middle is under the liquid's face (motionAsks: the liquid's own answer) that stands on no ground: one that wades
  // walks. Each comes on and goes over a twelfth of a second.
  var sunk = 0.0; if (nearAt != 0u) { sunk = motionAsks[nearAt + 2u].w / S.y; }
  let offGround = select(1.0, smoothstep(0.15, 0.3, over / L), found);
  wet += (smoothstep(0.4, 0.6, sunk) * offGround - wet) * (1.0 - exp(-dt * 12.0));
  if (wet < 1.0e-6) { wet = 0.0; }
  let falls = max(smoothstep(0.5, 0.8, -drop / g) * offGround, select(0.0, 1.0, wings > 0.0 && !found));
  air += (falls * (1.0 - wet) - air) * (1.0 - exp(-dt * 12.0));
  let held = (1.0 - air) * (1.0 - wet) * (1.0 - floats);
  flung += (air - flung) * (1.0 - exp(-dt / (own * select(0.4, 1.5, air > flung))));
  // THE GAIT IS A LAW. pace: how fast its feet must go over the ground, by its going and its turning (spins: its feet's way
  // round its middle, no more of it than a walk's pace: a body spun about at once is not running). Animals of every size
  // walk, trot and gallop alike at the same speed squared over gravity times leg (the Froude number: Alexander). A stride is
  // 2.5 legs times that number to the quarter, and a foot stands 0.257 of its stride over that number to the 0.41 (a measured
  // walk's, a stride of 1.74 legs and a stand of 0.47 of it at 0.23, and run's, 2.85 legs and 0.21 at 1.7); no foot stands
  // longer than its leg reaches before and behind its hip. A leg swings by itself as a weight on half its length does, in 2.2 of
  // its body's own times (the root of leg over gravity). The cycle's clock goes on by the pace, which comes on a tenth of a
  // second behind the velocity: a step in the thing's place (a place another device sends comes so) shakes no part.
  let flat = length(rel.xz); let spins = min(abs(turn) * out, 0.5 * sqrt(g * L)); paced += (flat + spins - paced) * (1.0 - exp(-dt * 10.0)); ${K(2)} = vec4f(paced, drop, car.x, h); let pace = paced; let froude = pace * pace / (g * L);
  // (a body sent off faster than its pace has come to hurries its legs till its pace catches up)
  let hurry = clamp((flat + spins) / max(pace, 1.0e-3) - 0.3, 1.0, 2.5);
  // (one stopped at once steps no further than its velocity carries it)
  let speed = max(min(pace * hurry, 1.3 * (flat + spins)) - spins, 0.0); let level = vec3f(rel.x, 0.0, rel.z) * (speed / max(flat, 1.0e-4));
  let way9 = vec2f(-dot(level, bx), -dot(level, bz)) / max(speed, 0.001);
  let across9 = select(0.0, motionAcross(way9), legs == 2.0);
  let stride = max(2.5 * L * pow(max(froude, 1.0e-9), 0.25), 1.0e-4) / (1.0 + 0.45 * across9); let period = stride / max(pace, 1.0e-4); let swings = 2.2 * own;
  let along9 = min(clamp(0.257 * pow(max(froude, 1.0e-9), -0.41), 0.15, 0.65), max((before + behind) / stride, 0.2));
  let stands = motionStance(along9, across9, L, stride);
  // (A MOTION OVER IT THAT POSES ITS LEGS WALKS IT BY ITS OWN CLOCK: what its body does as its legs go, and as its weight goes from foot to foot, goes out over a tenth of a second, and it rides as it rests. took: how far out)
  var took = select(${K(5)}.y, motionTook(), fresh); took += clamp(motionTook() - took, -10.0 * dt, 10.0 * dt);
  let goesBy = (1.0 - took) * smoothstep(0.02, 0.45, pace / sqrt(g * L)); let moves = smoothstep(0.02, 0.08, pace / sqrt(g * L)); let stirs = goesBy * held;
  let fwd = -dot(went, bz); gone += fwd; if (abs(gone) > 16384.0) { gone = 0.0; }
  // AT REST IT IS ALIVE, but for what a loop takes of it: it breathes, a breath each twelve of its own times; on two legs its weight goes from foot to foot
  // and back in no even time (two turns of it, one each 28 of its own times and one each 17); each body in its own time. After
  // ALIVE seconds it is still, and lies so (motion.js lets it).
  // (it is alive from a second after it came to rest, and no more a quarter of a second after it sets off: no part steps)
  rested = select(max(min(rested, 1.0) - 4.0 * dt, 0.0), rested + dt, moves == 0.0 && aloftWas < 0.5 && air < 0.1 && wet < 0.1);
  let lives = (1.0 - took) * (1.0 - smoothstep(${ALIVE - 4}.0, ${ALIVE}.0, rested)) * smoothstep(0.0, 1.0, rested); let dice = fract(f32(first) * 0.61803);
  var breath = 0.0; var shift = 0.0; if (lives > 0.0) { breath = lives * sin(goTime(now, 300.0 / own, dice)); shift = lives * (0.6 * sin(goTime(now, 130.0 / own, dice)) + 0.4 * sin(goTime(now, 210.0 / own, 2.0 * dice))); }
  // (at rest the clock waits where its first foot lifts; in liquid it goes by time, a stroke each two swings)
  if (moves == 0.0 && aloftWas < 0.5 && wet < 0.1) { clock = stands - 0.501; }
  let drive9 = motionDrive(way9); let float9 = motionFlight(way9, speed / sqrt(g * L)); let left9 = motionBorne(float9, motionTipped(by, -bz));
  var swim = vec4f(); var pitch9 = 0.0;
  if (wet > 0.0) {
    let velocity = vec3f(-dot(rel, bx), -dot(rel, bz), rel.y) / sqrt(g * L);
    swim = motionSwim(velocity);
    if (legs == 2.0 && f32(limbs) > legs + wings) { pitch9 = motionPitch(velocity, swim); }
  }
  let stepped = held * pace * hurry * dt / stride; clock += stepped + wet * dt / (2.0 * swings);
  let trot = smoothstep(0.3, 0.6, froude); let gallop = smoothstep(2.0, 3.0, froude);
  // (what the hips carry comes to a run's carriage and back to a walk's in a third of a second, gently at both ends: runs, by ran)
  var ran = select(${K(7)}.z, 0.0, fresh); ran += (trot - ran) * (1.0 - exp(-dt * 7.0)); var runs = sway; runs += (ran - runs) * (1.0 - exp(-dt * 7.0)); ${K(7)}.z = ran;
  // THE BODY'S WAVES. All of it above its feet moves as its legs' turns say: a wave of one to its stride, which goes one way
  // with a left foot and the other with a right (one: where the left feet are in their strides, a turn of it); the same wave
  // with every foot counted alike (all: nought unless feet go together); and a wave of two (two), the same for both sides. Each
  // part's share of each and how late it comes are a measured walk's and run's, in the body's own leg, each going from
  // one to the other between them. And THE PLANE ITS FEET STAND IN, by where each foot was (planes: how
  // it rises to the body's right and to its back), which a body of three legs or more lies in: on a stair it is its feet's own.
  // (across, only as its feet stand apart against its leg: a narrow back stays level on a stair)
  var one = vec2f(); var all = vec2f(); var two = vec2f(); var lg = 0u; var s1 = vec3f(); var sx = vec3f(); var sz = vec2f();
  for (var j = 0u; j < limbs; j++) {
    let lo = limbsAt + j * 8u; if (motionData[lo + 3u] != 1u) { continue; } let word = motionData[lo + 7u]; let c = goTau * goFalls(clock, word, trot, gallop, lively);
    let w1 = vec2f(cos(c), sin(c)) / legs; one -= motionSide(lo) * w1; all += w1; two += vec2f(cos(2.0 * c), sin(2.0 * c)) / legs;
    if (legs >= 3.0) {
      let toe = word >> 16u; let d = motionSaid[kept + ${KEPT}u + lg * ${FOOT}u].xyz - O;
      let q = vec3f(dot(d, bx), d.y - S.y * motionF(R + 8u + select(motionData[lo + 2u], toe - 1u, toe != 0u) * 16u + 1u), dot(d, bz));
      s1 += q; sx += q.x * q; sz += q.z * q.yz;
    }
    lg++;
  }
  var planes = vec2f();
  if (legs >= 3.0 && !fresh) {
    let cxx = sx.x - s1.x * s1.x / legs + legs * L * L; let cxy = sx.y - s1.x * s1.y / legs; let cxz = sx.z - s1.x * s1.z / legs; let czy = sz.x - s1.z * s1.y / legs; let czz = sz.y - s1.z * s1.z / legs;
    let det = cxx * czz - cxz * cxz; if (det > 1.0e-6 * L * L * L * L) { planes = vec2f(cxy * czz - czy * cxz, czy * cxx - cxy * cxz) / det; }
  }
  var ridge = 0.0;
  if (beam > 0.05 * L && shape && held > 0.01) { planes = vec2f(-dot(slant.xz, bx.xz) / max(slant.y, 0.3), (axleY.y - axleY.x) / beam); ridge = (axleY.x * axle.y - axleY.y * axle.x) / beam - floorY; }
  // (on two legs the hips are the legs' own: they turn to carry the leading foot's hip ahead at a walk and behind at a run; they
  // list, down on the side of the foot in the air; they lie over the foot that bears; the body leans over it; and the shoulders
  // turn against the hips. At rest the weight lies over one foot and then the other: the hips 0.07 of the leg aside, listed, the
  // body leant back over its feet)
  let pair = one * stirs * select(0.0, 1.0, legs == 2.0);
  let turns = drive9 * dot(pair, mix(vec2f(0.1064, -0.0087), vec2f(-0.0437, 0.0219), trot)); let rests = select(0.0, shift, legs == 2.0); let lists = dot(pair, mix(vec2f(-0.0111, 0.0241), vec2f(0.0422, -0.007), trot)) + 0.04 * rests;
  let aside = L * (1.0 + 0.5 * max(heft, 0.0)) * dot(pair, mix(vec2f(-0.006, 0.0325), vec2f(0.0167, 0.0066), trot)) + 0.07 * L * rests;
  let leans = dot(pair, mix(vec2f(0.0277, -0.0066), vec2f(0.0358, -0.0048), trot)) - 0.04 * rests; let twists = drive9 * dot(pair, mix(vec2f(-0.2008, 0.0583), vec2f(-0.3496, 0.3203), trot));
  // (how fast a swing goes, in swings a second: as the cycle asks, no slower than the leg swings by itself)
  let rate = max(pace * hurry / (stride * (1.0 - stands)), 1.0 / swings);
  // WHERE ITS FEET GO TOGETHER IT FLIES (a hop: flies, 1 where every foot lands at once): between their stands it is off the
  // ground for a swing's time, and rises and falls as a thrown thing does in that time (flown: how high, gravity times that time
  // squared over 8); through their stand its hips sink and come up again at the speed it lands and leaves with. hop: its
  // height by that, now. A run's own rise between two feet is that same flight, measured with the stand's give: the wave of two.
  let flies = dot(all, all); let flown = flies * stirs * g / (8.0 * rate * rate); var hop = 0.0;
  if (flies > 1.0e-4) {
    let c0 = fract(atan2(all.y, all.x) / goTau); let x = (c0 - stands) / (1.0 - stands); let u = 2.0 * c0 / stands - 1.0;
    hop = flown * select(4.0 * x * (1.0 - x), -0.5 * stands / (1.0 - stands) * (1.0 - u * u * u * u), c0 < stands);
  }
  let sinks = L * stirs * mix(0.059, 0.063, trot); let bob = L * spring * stirs * (1.0 - flies) * mix(0.0331, -0.0429, trot) * (two.x * cos(goTau * stands) + two.y * sin(goTau * stands));
  // (one with no weight rides a third of its leg over where it would stand, and rises and sinks by a tenth, once in six of
  // its own times; it lies into its way as it goes)
  let pulse = sin(goTime(now, 600.0 / own, dice)); let floatY = L * floats * (0.3 + 0.12 * pulse);
  // (the hips ride lower as the body goes, by what its legs' reach asks at each end of a stand, rising and falling twice a stride:
  // highest over a foot at mid-stand at a walk (a vault), lowest there at a run (a flight between feet). A body
  // come down out of the air is met by its legs: its hips sink by how fast it fell, and come back in its own time.
  // And they ride no higher than each leg reaches to its foot: hips, of the frame before)
  var rides = 0.0; var squat = 0.0;
  if (legs > 0.0) {
    let back = 1.0 / own; if (air < 0.5 && ${K(6)}.z >= 0.5) { bobV += min(${K(1)}.y, 0.0) * 0.6; }
    bobV += (-1.4 * back * bobV - back * back * bobY) * dt; bobY += bobV * dt;
    rides = (1.0 - took) * max(goUnderOf(bob - sinks + hop, select(${K(5)}.w, 0.0, fresh), 0.015 * L) + bobY, -0.3 * L);
    let dry = select(0.0, 0.2 * runs * moves * held - 0.07 * mood + floats * motionProne(left9), legs == 2.0);
    bows += (mix(dry, pitch9, wet) - bows) * (1.0 - exp(-dt * 5.0));
    // (on two legs the trunk bows over hips that sink under it: a landing's, a hop's)
    squat = select(0.0, 0.5 * (1.0 - took) * max(-bobY - min(hop, 0.0), 0.0) / L, legs == 2.0);
  }
  // WEIGHT: the body leans into a turn, as one in balance does: by its change of speed across its way, no
  // faster than a body turns its run (0.3 rad/s). A start and a stop tilt nothing: a game's mover makes them at once.
  let pace2 = dot(level, level); var push = (vel - ${K(1)}.xyz) / dt; push.y = 0.0; push -= level * (dot(push, level) / max(pace2, 1.0e-6));
  push *= min(1.0, 0.3 * sqrt(pace2) / max(length(push), 1.0e-6));
  let pushed = select(mix(vec3f(${K(5)}.x, 0.0, ${K(5)}.z), push, 1.0 - exp(-dt * 6.0)), vec3f(), fresh);
  let tilt = vec3f(dot(pushed, bx), 0.0, dot(pushed, bz)) * motionF(R + 3u); let tilts = length(tilt);
  var lean = vec4f(0.0, 0.0, 0.0, 1.0);
  if (tilts > 0.01) { lean = vec4f(normalize(cross(vec3f(0.0, 1.0, 0.0), tilt)) * sin(0.5 * min(atan(tilts / g), 0.3)), cos(0.5 * min(atan(tilts / g), 0.3))); }
  motionSaid[said + 1u] = lean; ${K(5)}.x = pushed.x; ${K(5)}.z = pushed.z; let climbs = vec2f(dot(vel, bx), vel.y); ${K(1)} = vec4f(vel, f32(R));
  ${K(3)} = vec4f(clock - 64.0 * floor(clock / 64.0), turn, bobY, bobV); ${K(4)}.z = car.y; ${K(4)}.w = made;
  // THE TRUNK'S BONE: the one every leg hangs from, else the first; where it rides
  let root = goRest(R, S, trunk);
  // (a body of three legs or more lies in the plane its feet stand in, about its middle: as much of it as its thing is not turned by already. One its game laid along a slope lay along it twice, and reared)
  var lays = vec4f(0.0, 0.0, 0.0, 1.0); var about = 0.0; let due = planes - clamp(vec2f(bx.y, bz.y), min(planes, vec2f()), max(planes, vec2f()));
  if (due.x != 0.0 || due.y != 0.0) { let pitch = -atan(due.y) * held; let roll = atan(due.x) * held; lays = motionMul(goX(pitch), goZ(roll)); about = root.x * sin(roll) - root.z * sin(pitch); }
  let rode = vec3f(-aside, rides + ridge * held + 0.004 * L * breath + about + floatY, 0.0);
  // (the trunk's place is said from its parent, which rests)
  let above = motionData[R + 8u + trunk * 16u + 3u]; var Qa = vec4f(0.0, 0.0, 0.0, 1.0); var sa2 = 1.0; if (above != 0xffffffffu) { Qa = motionV4(R + 8u + above * 16u + 4u); sa2 = motionF(R + 8u + above * 16u + 12u); }
  motionSaid[said + 2u + trunk * 2u] += vec4f(motionTurns(vec4f(-Qa.xyz, Qa.w), rode / S) / (sa2 * scale), 0.0);
  goSays(R, said, trunk, motionMul(lays, motionMul(motionMul(goY(-turns), goZ(-lists)), goX(-bows - squat)))); motionSaid[said] = vec4f(seat, 0.0, rested, bows);
  // ITS CHAINS. A chain lies along the way its body goes: each of its bones bends into the turn, a chain behind the body the
  // other way about (it lies on the way gone), one that stands upright half as far (it looks into the turn). One that stands up
  // from the trunk of a body on two legs is its back: it turns against the hips, so the shoulders go against the feet, and its
  // first bone leans the body over the foot that bears, the hips' list undone; one that stands on a back (a neck) turns back, so
  // the head faces the way it goes, and at a walk undoes the lean. A body with no leg and no wheel is its chain: a wave runs
  // down it from its first bone, more toward its far end, and stands still on the ground it crosses (as a snake's); in liquid
  // it runs back along the body as fast as the body goes, over 0.7 (a fish's slip).
  // (one whose rig says how.restless, as the library's own legless people do: alive at rest each bone turns a little behind the one before, and as far as it is lively under nought it goes by a ripple down its underside and not by the wave)
  let chains = motionData[chainsAt]; let wheeled = motionData[chainsAt + 1u]; let wheels = wheeled & 0xffffu; let sways = wheeled > 0xffffu; var creeps = 0.0; var tide = 0.0; if (sways) { creeps = max(-lively, 0.0); tide = goTime(now, 150.0 / own, dice); } var ca = chainsAt + 6u;
  // (bend: how far a chain bends into the turn, as far as its body turns in 0.3 s, never past half a radian; it
  // comes on over a sixth of a second: a turn begun at once snaps no chain. On two legs only as it goes: on the spot its back leads, looks)
  var bend = select(${K(7)}.y, 0.0, fresh); bend += (0.3 * turn / sqrt(1.0 + 0.36 * turn * turn) * select(1.0, smoothstep(0.1, 0.35, flat / sqrt(g * L)), legs == 2.0) - bend) * (1.0 - exp(-dt * 6.0));
  // (looks: a body on two legs turns its back ahead of its feet, up to a radian, so the look is where its thing looks while the hips wait for a step. Less past 2.6 radians, and none where the other way about is the shorter)
  let looks = select(0.0, clamp(came.yet, -1.0, 1.0) * (1.0 - smoothstep(2.6, 4.1888, abs(came.yet))), legs == 2.0);
  for (var c = 0u; c < chains; c++) {
    let m = motionData[ca]; let b0 = motionData[ca + 1u]; let b1 = motionData[ca + m]; let p0 = goRest(R, S, b0); let p1 = goRest(R, S, b1); let way = p1 - p0; let far = max(length(way), 1.0e-5);
    let whole = b0 == trunk && legs == 0.0 && wheels == 0u && wings == 0.0; let upright = way.y > 0.7 * far; let rear = way.z > 0.5 * far;
    let back = motionData[R + 8u + b0 * 16u + 3u] == trunk;
    if (whole) { wave += abs(fwd) / (far * mix(1.0, 0.7, wet)); wave -= floor(wave); }
    // (near the eye a back with no leg bends to its ground at each joint. sloped: how the bone before rises)
    var sloped = planes.y; var yWas = axleY.x; let dz = (axle.y - axle.x) / f32(max(m - 1u, 1u));
    for (var e = 0u; e < m; e++) {
      var dip = 0.0;
      if (whole && shape && nearAt != 0u && held > 0.01 && m > 1u) {
        var yNext = axleY.y; if (e + 2u != m) { let p = O + bz * (axle.x + f32(e + 1u) * dz); let r = max(up, 0.5 * far); let G = motionGround(vec3f(p.x, floorY + r, p.z), 2.0 * r); yNext = select(goUnder(groundAt, slant, p), G.w, G.w > -1.0e29); }
        let sl = (yNext - yWas) / dz; dip = (atan(sloped) - atan(sl)) * held; sloped = sl; yWas = yNext;
      }
      let b = motionData[ca + 1u + e]; let t = f32(e) / f32(max(m - 1u, 1u)); var yaw = select(bend, -bend, rear) / f32(m);
      // (on wheels alone it is one stiff frame)
      if (wheels > 0u && legs == 0.0) { yaw = 0.0; }
      if (upright) { yaw = (0.5 * bend + select(turns + twists, looks - twists, back)) / f32(m); }
      let sets = smoothstep(0.0, 0.05, speed / sqrt(g * far)); if (whole) { yaw = 4.0 / f32(m) * (0.25 + 0.75 * t) * sin(goTau * (wave - t)) * sets * (1.0 - creeps) + bend / f32(m); if (sways) { yaw += lives * 0.05 * (0.25 + 0.75 * t) * sin(tide - goTau * 0.4 * t); } }
      var q: vec4f; if (upright) { q = motionMul(motionMul(goY(yaw), goZ(select(select(0.0, -leans * (1.0 - trot), e == 0u), leans + lists, back) * select(0.0, 1.0, e == 0u))), goX(-0.012 * breath)); } else { q = motionMul(goX(dip), goY(yaw)); if (b == trunk) { q = motionMul(lays, q); } } goSays(R, said, b, q);
      // (the ripple: each bone a little thicker and thinner in turn, the crest toward the head as it goes)
      if (whole && creeps > 0.0 && e > 0u) { let o = said + 3u + b * 2u; motionSaid[o] *= sqrt(1.0 + 0.13 * creeps * smoothstep(0.0, 0.4, t) * sin(goTau * (1.5 * t + 3.0 * wave)) * (0.15 * lives + sets)); }
    }
    ca += m + 1u;
  }
  // A WHEEL turns as far as its body has gone over its height's half; one before the body's middle turns into the way
  for (var e = 0u; e < wheels; e++) {
    let b = motionData[ca + e]; let p = goRest(R, S, b); let steer = select(0.0, clamp(atan2(turn * 2.0 * abs(p.z), max(speed, 0.2)), -0.6, 0.6), p.z < 0.0);
    goSays(R, said, b, motionMul(goY(steer), goX(-gone / max(p.y - base, 1.0e-4))));
  }
  ${K(6)} = vec4f(gone, wave, air, wet); ${K(7)}.y = bend; ${K(5)}.y = took;
  let reach = max(1.1 * stands * stride, 0.25 * L); let rising = clamp(rel.y / sqrt(g * L), -1.0, 1.0);
  // (yet: what its body has yet to turn to face as its thing does, no more of it than a radian, which a hip opens to: a foot comes down for where the body will face, and one that stands there already stays. hastes: a step on the spot is as many times quicker than a leg's own time as there are radians yet to turn. waits: between which turns from its face the feet it stands on let it come, 0.7 of a radian from each: a foot left further than 0.6 steps)
  let yet = clamp(came.yet, -1.0, 1.0); let slow = flat < 0.35 * sqrt(g * L); let hastes = select(0.0, abs(came.yet), slow); var waits = vec2f(-0.7, 0.7); var bears = 0.0;
  var aloft = 0.0; var cap = 1.0e9; var leg = 0u; var reachW = 0.0; var hands = 0.0;
  for (var j = 0u; j < limbs; j++) {
    let lo = limbsAt + j * 8u; let row = limbRows + j * 2u; let kind = motionData[lo + 3u]; let word = motionData[lo + 7u];
    let side = motionSide(lo); let ub = motionData[lo]; let mb = motionData[lo + 1u]; let eb = motionData[lo + 2u];
    let top = goRest(R, S, ub); let elbow = goRest(R, S, mb); let ankle = goRest(R, S, eb); let long = length(elbow - top) + length(ankle - elbow);
    if (kind == 2u) {
      // A WING beats where its body is in the air: as a pendulum of its length swings (0.75 of the root of gravity over its length
      // a second), its outer half a quarter beat behind; hard where it climbs or goes slowly, and it holds still, spread, where it
      // goes fast and sinks. On the ground, within half its leg of it (soars) and in liquid it is folded.
      let span = side; let beats = 0.75 * sqrt(g / max(long, 0.01)); let effort = saturate(0.35 + rising + 1.0 - speed / (3.0 * sqrt(g * L)));
      let beat = sin(goTime(now, beats * 3600.0, 0.0)); let late = sin(goTime(now, beats * 3600.0, 0.0) - 1.5708);
      let soars = air * select(1.0, smoothstep(0.5, 1.0, over / L), found); let folds = 1.0 - soars;
      let y0 = -span * 1.45 * folds; let z0 = span * soars * (0.12 + 0.7 * effort * beat); let y1 = span * 2.9 * folds; let z1 = span * soars * 0.5 * effort * late;
      for (var e = 0u; e < 2u; e++) { goSays(R, said, select(ub, mb, e == 1u), motionMul(goY(select(y0, y1, e == 1u)), goZ(select(z0, z1, e == 1u)))); }
      motionSaid[row] = vec4f(); motionSaid[row + 1u] = vec4f();
      continue;
    }
    if (kind == 0u) {
      // AN ARM swings against its own side's leg (mine: that leg's wave; so the two swing as the
      // thighs across from them do, and together where the feet go together). Measured: the upper arm swings 0.38 of a radian
      // each way about 0.14 behind the upright at a walk, the elbow bent 0.62 and 0.25 more as the arm comes ahead; 0.59 each way
      // about 0.73 behind at a run, the elbow bent 1.63; the arm 0.31 out from the side, and more as it comes ahead; a run's
      // forearm lies out as the arm goes back and across the chest as it comes ahead (comes: how far ahead it is, 0 to 1). An
      // elbow is never straighter than 0.3 of a radian. In the air it goes out as it stays there (flung); in liquid it strokes; weightless it
      // sweeps as the body rises and sinks.
      reachW = max(reachW, long); hands += 1.0; let mine = all - side * one; let swung = (1.0 - flung) * (1.0 - wet) * (1.0 - floats); let spreads = max(flung, floats); let stirs2 = goesBy * swung; let own2 = spring * stirs2 * mine * drive9;
      let drives = mix(vec2f(-0.3753, 0.038), vec2f(-0.3158, 0.4976), runs); let swing = (mix(-0.135, -0.73, runs) * stirs2 + dot(own2, drives)) * swung;
      let bent = -goUnderOf(-(mix(mix(0.35, 0.623, stirs2), 1.634, runs) + dot(own2, mix(vec2f(-0.2285, 0.0886), vec2f(-0.234, 0.1526), runs))) * swung - 0.6 * (1.0 - swung), -0.3, 0.1);
      let wide = side * (mix(${HUNG}, 0.424, runs) + stirs2 * dot(mine, mix(vec2f(-0.1512, 0.0299), vec2f(-0.1906, 0.0926), runs)) + 0.7 * spreads);
      let comes = 0.5 + 0.5 * dot(mine, normalize(drives));
      let upper = normalize(vec3f(wide * cos(swing), -cos(swing) + 0.5 * spreads, -sin(swing))); let lower = normalize(vec3f(mix(0.3 * wide, side * (0.4 - 0.85 * comes) * stirs2, runs), -cos(swing + bent) + 0.3 * spreads, -sin(swing + bent)));
      // (its shoulder is where the bones over it carry it, each turned as it was said, up to the trunk's: one never turned rests: passed)
      var joint = top; var v = vec3f(); var b = ub;
      for (var i = 0u; i < 8u; i++) {
        let p = motionData[R + 8u + b * 16u + 3u]; if (p == 0xffffffffu) { break; }
        let po = R + 8u + p * 16u; b = p; if ((motionData[po + 14u] & 1u) != 0u) { continue; }
        let pp = motionData[po + 3u]; var Qpp = vec4f(0.0, 0.0, 0.0, 1.0); if (pp != 0xffffffffu) { Qpp = motionV4(R + 8u + pp * 16u + 4u); }
        let Qp = motionV4(po + 4u); let pAt = S * motionV3(po);
        v = motionTurns(motionMul(Qpp, motionMul(motionSaid[said + 3u + p * 2u], vec4f(-Qp.xyz, Qp.w))), v + joint - pAt); joint = pAt;
        if (p == trunk) { joint += rode; break; }
      }
      var wrist = upper * length(elbow - top) + lower * length(ankle - elbow);
      if (legs == 2.0) {
        let braced = motionSideHand(way9, -side, one.x, runs);
        wrist += vec3f(side * braced.x, braced.y, -braced.z) * (long * stirs2);
      }
      if (floats > 0.0) {
        let hang9 = motionFloat(-side, select(-1.0, 1.0, dice > 0.5), float9, pulse, ${HUNG});
        wrist = mix(wrist, motionTurns(goX(-bows), vec3f(side * hang9.x, hang9.y, -hang9.z)) * long, floats);
      }
      if (wet > 0.0) {
        let stroke = motionStroke(goTau * (clock + 0.25 + 0.25 * side), -side, swim);
        wrist = mix(wrist, motionTurns(goX(-bows), vec3f(side * stroke.x, stroke.y, -stroke.z)) * long, wet);
      }
      motionSaid[row] = vec4f(joint + v + wrist, select(0.0, 1.0, legs > 0.0)); motionSaid[row + 1u] = vec4f();
      continue;
    }
    // (a foot with a bone of its own stands on that bone's far end, and its ankle rides over it)
    let toe = word >> 16u; var home = ankle; if (toe != 0u) { home = goRest(R, S, toe - 1u); }
    let sole = home - ankle; let c = goFalls(clock, word, trot, gallop, lively);
    // (on two legs each foot lands under its hip as the body goes, and stands as it rests: a model is rigged with its legs apart)
    if (legs == 2.0) { home.x -= goesBy * side * max(side * (ankle.x - top.x), 0.0); }
    let at = kept + ${KEPT}u + leg * ${FOOT}u; leg++; let f0 = motionSaid[at]; let f1 = motionSaid[at + 1u]; let f2 = motionSaid[at + 2u];
    // Put the reaching sole ahead and gather the trailing one beside its
    // hip. The planted point stays in world space when travel reverses.
    let sweep9 = 0.5 * stands * stride;
    let lane9 = across9 * stirs;
    home.x += side * sweep9 * lane9;
    let homeW = O + bx * home.x + by * home.y + bz * home.z;
    var P = f0.xyz; var w = f0.w; var yaw = f1.x; var since = f1.y; var landed = f1.z; var armed = f1.w;
    // (how the ground lies where it stands, and whether the shape said so: 1, the count of its ground's changes as it did, what lay on it there and how far its body's floor was from it. A FOOT SET DOWN BEFORE ITS GROUND LAST CHANGED
    // ASKS IT AGAIN once its body stands, and one under which what lies on the ground came or went (laid), or the floor and the shape parted or met: land that came coarse and grew finer lay 0.18 m lower under a body that stood, whose feet stayed up there with its knees bent under it)
    var lies2 = f2.xyz; var shod = f2.w; let rise = home.y - base; let heard = 1.0 + motionNews + 32.0 * floor(laid / (0.004 * L) + 0.5) + 8192.0 * floor(clamp(floorY - B.w, -L, L) / (0.02 * L) + 50.5);
    if (fresh) { w = 0.0; yaw = h; armed = 1.0; landed = 0.0; since = 9.0; }
    // A FOOT THE SHAPE HAS NOT STOOD (one come down out of the air, one on a thing that moves) is carried as its ground goes, and
    // comes to the ground under it: the shape's where the body stands on the shape, else the body's own
    let comes = w == 0.0 && !fresh && (shod < 0.5 || (moves == 0.0 && shod != heard)); let P0 = P; if (comes) { P += vec3f(bore.x, 0.0, bore.z); } if (w == 0.0 && !fresh) { since += dt; }
    // WHERE IT WILL LAND: where its hip will stand over it a little before the middle of its next stand (0.41 of the stand's way
    // at a walk, 0.31 at a run: measured), as the body goes and turns till then (and no turn of more than 0.6 of a radian is
    // looked for: a game turns its thing as it likes), and no further before its hip than the leg reaches
    let quick = max(select(1.0 / swings, 1.0 / own, armed < -0.5), hastes / own);
    let w0 = w; var past = 0.0; if (w > 0.0) { let goes = max(stepped / (1.0 - stands), dt * quick); past = max(w + goes - 1.0, 0.0) * dt / goes; w = min(w + goes, 1.0); }
    let left = select((1.0 - w) / max(rate, quick), -past, w >= 1.0); let ahead = left + min(mix(mix(0.41, 0.31, trot), 0.5, across9) * stands * period, before / max(speed, 1.0e-4)) * moves;
    let a0 = turn * ahead; let a1 = a0 / sqrt(1.0 + a0 * a0 / 0.36); let a = select(yet, a1, abs(a1) > abs(yet)); let ca = cos(a); let sa = sin(a); let off = bx * home.x + bz * home.z;
    var to = O + vec3f(off.x * ca + off.z * sa, 0.0, off.z * ca - off.x * sa) + level * ahead;
    if (w == 0.0 && !fresh) {
      // A FOOT THAT STANDS IS HELD WHERE IT STANDS. It leaves when its turn in the cycle comes; or when the body has gone further
      // from over it than its leg's stand reaches, or has turned, or has yet to turn, more than a hip turns from the way it points (a stop, a turn on the spot,
      // a body set off anew; past 0.8 of a radian it swivels on its ball): then one foot at a time, but a foot further off than its leg
      // reaches behind it leaves at once. A step out of its turn takes the body's
      // own time.
      // (one that left out of its turn and comes down late, nearer the stand it missed than its next, has had that stand: it goes on with its cycle)
      if (c < stands || (armed < -0.5 && c < 0.5 * (1.0 + stands))) { armed = 1.0; }
      let far = length((P - homeW).xz); yaw = h + clamp(motionRound(yaw - h), -max(-yet, 0.8), max(yet, 0.8)); let twist = abs(motionRound(yaw - h - yet));
      // (one that leaves while its cycle has it in the air goes on from there, at the middle of its swing at the furthest)
      // A sideways stance ends when the moving hip catches its sole.
      // At a sudden start or reversal the cycle can still be mid-stance.
      let passed = lane9 > 0.0 && -side * way9.x > 0.0 && side * dot(P - homeW, bx) < -mix(reach, sweep9, lane9);
      let due = passed || ((far > reach || twist > 0.6) && (far > 1.05 * behind || (aloftWas < 0.5 && aloft < 0.5))); let airs = c >= stands && moves > 0.0 && ((flat > spins) | (far > 0.25 * reach) | (twist > 0.15));
      if (airs && (armed > 0.5 || due)) { w = clamp((c - stands) / (1.0 - stands), 1.0e-4, 0.5); armed = 0.0; } else if (due) { w = 1.0e-4; armed = -1.0; }
    }
    // (the ground where it will land: the shape's there, for a body that stands on the shape; else the body's own)
    var toLies = slant; var toShod = 0.0; to.y = goUnder(groundAt, slant, to);
    // (where it comes down to and where it will land are asked in one place: a compiler lays the walk down the shape again at each place that asks it)
    for (var e = 0u; e < 2u; e++) {
      if (!select(comes, w > 0.0 || fresh, e == 1u)) { continue; }
      let asked = select(P0, to, e == 1u); var G = vec4f(0.0, 0.0, 0.0, -2.0e30); if (shape) { G = motionGround(vec3f(asked.x, floorY + up, asked.z), up + down); } let met = G.w > -1.0e29;
      if (e == 1u) { if (met) { to.y = G.w + laid; toLies = G.xyz; toShod = heard; } continue; }
      var y = goUnder(groundAt, slant, P0); lies2 = slant; if (met) { y = G.w + laid; lies2 = G.xyz; }
      P.y += bore.y; P.y += (y + rise - P.y) * (1.0 - exp(-dt * 20.0)); shod = select(0.0, heard, met && abs(y + rise - P.y) < 0.002 * L);
    }
    to.y += rise;
    if (fresh) { P = to; lies2 = toLies; shod = toShod; }
    // THE STRIDE OF A LEG, as measured of a walk and of a run. A foot stands on its ball, held where it stands. Through the second
    // half of its stand its heel rises about the ball (0.68 of a radian by the time it leaves at a walk, 0.35 at a run). IN THE
    // AIR it goes from where it left to where it will land as a thing set down goes: a run's ball is the last of it to leave (it
    // stays a tenth of the swing), then it gathers speed over the ground (till 0.31 of a walk's swing, 0.26 of a run's), goes on
    // faster (0.15 by the middle of a walk's swing, 0.68 by 0.61 of a run's) and gives it up evenly as it comes down. It is
    // drawn up behind as the knee folds (0.095 of the leg at a walk, 0.465 at a run) and reaches ahead clear of the ground
    // (0.08); its toes trail further as it leaves (to 1 radian down, 1.37 at a run), then come up all the way to 0.8 up a
    // twelfth of a stride before it lands; it lands on its heel, and is flat a ninth of a stride after, the ankle down a little
    // later; all of it by as much as the body has come to a walk's pace, and none of it in a step taken out of its turn. Under
    // a body that flies (a hop) it goes up and comes down with it. near: where it is from its landing, in strides (before:
    // under nought). tips: how far its toes are up (down: under nought); high: how far the foot's place is over the ground.
    var tips = 0.0; var high = 0.0; var rolls = 0.0; let off2 = mix(0.68, 0.35, trot);
    if (w > 0.0) {
      let last = P;
      // (P: where it is over the ground. It covers its swing's share of the way that is left to where it will land, and no faster
      // than a long stride's swing goes: so it comes down with no speed wherever that place has gone since)
      let lag = 0.1 * trot; let by = vec4f(mix(0.31, 0.26, trot), mix(0.525, 0.61, trot), mix(0.95, 1.0, trot), mix(1.15, 1.675, trot));
      let is = goSwings(max(w - lag, 0.0) / (1.0 - lag), by, 0.525); let was = goSwings(max(w0 - lag, 0.0) / (1.0 - lag), by, 0.525);
      var step = (to - P) * saturate((is - was) / max(1.0 - was, 1.0e-4)); let most = 1.5 * max(stride, 0.5 * L) * (is - was);
      step *= min(1.0, most / max(length(step.xz), 1.0e-6)); P += step;
      // The forward swing eases toward a future world point. Sideways,
      // ease between hip-relative positions instead. Otherwise the body
      // overtakes the ankle while the other foot is still planted.
      if (lane9 > 0.0) {
        let carry = dot(last - ${K(0)}.xyz, bx);
        let land9 = home.x - way9.x * sweep9;
        let part = (goEase(w) - goEase(w0)) / max(1.0 - goEase(w0), 1.0e-6);
        let at9 = mix(carry, land9, part);
        P += bx * ((at9 - dot(P - O, bx)) * lane9);
      }
      let away = (P - homeW).xz; let room = min(1.0, 1.1 * behind / max(length(away), 1.0e-6)); P = vec3f(homeW.x + away.x * room, P.y, homeW.z + away.y * room);
    }
    if (w >= 1.0) { w = 0.0; yaw = h + yet; landed += 1.0; since = past; lies2 = toLies; shod = toShod; }
    var foot = P; var turned = yaw;
    let near = select(since / period, (w - 1.0) * (1.0 - stands), w > 0.0); let lands = 1.0 - goFrom(-0.08, 0.11, near);
    let reaches = spring * L * 0.08 * goFrom(-0.345, -0.1375, near) * (1.0 - goFrom(-0.1375, mix(0.064, 0.08, trot), near));
    let plain = select(stirs, 0.0, armed < -0.5);
    if (w > 0.0) {
      turned = yaw + motionRound(h + yet - yaw) * goEase(w); aloft += 1.0;
      let w1 = mix(0.2275, 0.31, trot); let wp = mix(0.18, 0.38, trot); let wu = 1.0 - 0.08 / (1.0 - stands); let most = mix(1.0, 1.37, trot); let draws = mix(0.095, 0.465, trot);
      high = spring * L * draws * smoothstep(0.0, w1, w) * (1.0 - goFrom(w1, mix(0.7, 0.81, trot), w)) + reaches;
      // (its toes go on down from how they left, at the speed they left with, and come back up in one move)
      let t = min(w / wp, 1.0); let m = 2.5 * off2 / (0.53 * stands) * (1.0 - stands) * wp / (most - off2);
      let down2 = -off2 - (most - off2) * (m * t * (1.0 - t) * (1.0 - t) + t * t * (3.0 - 2.0 * t));
      tips = select(down2, -most + (most + 0.8) * smoothstep(wp, wu, w), w > wp); tips *= select(1.0, lands, tips > 0.0);
      // (and the ankle's ride over the ball is let go by the fourth fifth of the swing: a walk's from the speed it left with, a
      // run's once its toes have gone all the way down, for a run's ball is the last of it to leave)
      let r = min(w / 0.675, 1.0); rolls = mix(-off2 * (1.0 + r * r * (2.0 * r - 3.0)) - m * (most - off2) / wp * 0.675 * r * (1.0 - r) * (1.0 - r), down2 * (1.0 - smoothstep(wp, 0.82, w)), trot);
    } else {
      rolls = -off2 * pow(max((select(0.0, saturate(c / stands), armed > 0.5) - 0.47) / 0.53, 0.0), 2.5); tips = 0.8 * lands + rolls; high = reaches * stirs;
    }
    if (across9 > 0.0) {
      let fold = motionGather(w, -side * way9.x, runs);
      high = mix(high, spring * L * fold, across9 * stirs);
    }
    // The foot travels up with a hopping body even on a sideways step.
    high += flown * 4.0 * w * (1.0 - w);
    let roll9 = plain * (1.0 - 0.66 * across9);
    tips *= roll9; rolls *= roll9; foot.y += high;
    // OFF THE GROUND a leg is drawn up as its body rises and let down as it falls, the two of a pair apart; in liquid it strokes
    // round where it hangs; under a body with no weight it trails, further as it goes. It stands again where the ground meets it.
    if (held < 0.7) {
      let kick = goTau * c; let split = side * 0.15 * L * air;
      var hangs = home + vec3f(0.0, L * (0.08 + 0.25 * max(rising, 0.0)) * air + floatY, split);
      if (floats > 0.0) { let foot9 = motionTrail(-side, select(-1.0, 1.0, dice > 0.5), left9, pulse); hangs += vec3f(side * foot9.x, foot9.y, -foot9.z) * (floats * L); }
      if (wet > 0.0) { let foot9 = motionKick(kick, -side, swim, bows); hangs += vec3f(side * foot9.x, foot9.y, -foot9.z) * (wet * L); }
      let hungAt = O + bx * hangs.x + by * hangs.y + bz * hangs.z;
      if (held < 0.3) { P = hungAt; w = 0.0; yaw = h; armed = 1.0; foot = hungAt; turned = h; since = 9.0; shod = 0.0; lies2 = slant; } else { foot = mix(hungAt, foot, smoothstep(0.3, 0.7, held)); }
    }
    if (w == 0.0) { let points = motionRound(yaw - h); waits = vec2f(max(waits.x, points - 0.7), min(waits.y, points + 0.7)); bears = 1.0; }
    motionSaid[at] = vec4f(P, w); motionSaid[at + 1u] = vec4f(yaw, since, landed, armed); motionSaid[at + 2u] = vec4f(lies2, shod);
    if (feet != 0u) { motionAsks[feet + leg - 1u] = vec4f(P, landed); }
    let d = foot - O; let tl = vec3f(dot(d, bx), dot(d, by), dot(d, bz));
    let lain = normalize(mix(lies2, toLies, select(0.0, goEase(w), w > 0.0)));
    let turnQ = motionMul(motionFromTo(vec3f(0.0, 1.0, 0.0), normalize(vec3f(dot(lain, bx), dot(lain, by), dot(lain, bz)))), goY(motionRound(turned - h)));
    // (the foot turns about the way across it. While its ball bears, and as it leaves, toes that go down turn it about the
    // ball and the ankle rides over it (rolls); through the swing that is let go, and the foot turns about its ankle. Off the
    // ground its toes hang)
    var endQ = turnQ; var ankleAt = tl;
    if (toe != 0u) { let hangs2 = 0.5 * (1.0 - held); let across = vec3f(1.0, 0.0, 0.0); endQ = motionMul(turnQ, goAbout(across, tips - hangs2)); ankleAt = tl - motionTurns(motionMul(turnQ, goAbout(across, rolls - hangs2)), sole); }
    // (the hips ride no higher than each leg reaches to where its foot is, from where the trunk, laid on its feet's plane, has brought its hip)
    if (held >= 0.3) { let hip = root + motionTurns(lays, top - root) + vec3f(0.0, about, 0.0); let from = ankleAt - vec3f(rode.x, 0.0, rode.z); let wide = length((from - hip).xz); cap = min(cap, sqrt(max(0.984 * long * long - wide * wide, 0.0)) + from.y - hip.y); }
    motionSaid[row] = vec4f(ankleAt, 1.0); motionSaid[row + 1u] = endQ;
  }
  // ITS BODY WAITS FOR THE FEET IT STANDS ON, as it stands or all but stands, on its ground: the middle of what they let it turn, a thousandth of a radian and 8 and half a turn more, and half of how far that is. motion.js motionFollowed reads it as the body comes about: turned with its thing at once, it took the foot it stood on round on its ball
  if (bears > 0.0 && held > 0.7 && slow) { motionSaid[said].y = 8.0 + floor((3.1415927 + motionRound(h + 0.5 * (waits.x + waits.y))) * 1000.0) + clamp(0.5 * (waits.y - waits.x), 0.0, 0.7); }
  // (no lower for a leg's reach than an eighth of the leg, nor higher than a tenth over their rest; they come to it over a
  // fourteenth of a second: no foot's landing drops them. One who stands on two legs, a foot on a stone or across a steep hill, sinks till the lower foot stands: three tenths)
  var hips = select(${K(5)}.w, 0.0, fresh); if (legs > 0.0) { cap = clamp(cap, -select(0.12, mix(0.3, 0.12, moves), legs == 2.0) * L, 0.1 * L + max(hop, 0.0)); hips += (cap - hips) * (1.0 - exp(-dt * 14.0)); }
  // A wall in reach is not intent to climb. Only ask for contacts when
  // the game's mover has started climbing. Keep the last hold through release.
  var climb = select(${K(7)}.x, 0.0, fresh);
  let climbing = motionClimbs(k);
  var face = vec4f(0.0, 0.0, 0.0, -1.0); if (hands > 0.0 && (climbing > 0.0 || climb > 0.001)) { face = motionWall(O + by * 0.2 * S.y, -bz, 1.2 * reachW); }
  climb += (select(0.0, climbing * (1.0 - wet), face.w >= 0.0) - climb) * (1.0 - exp(-dt * 8.0));
  var grip = select(${K(7)}.w, 0.0, fresh);
  if (climb > 0.001 && face.w >= 0.0) {
    let reach2 = min(0.6 * L, 0.9 * reachW); let pace2 = motionClimb(climbs, reach2, sqrt(L / g)); grip = fract(grip + pace2.w * dt);
    let d = O - ${K(0)}.xyz; let on = vec3f(dot(d, bx), d.y, dot(d, bz)); let n2 = vec3f(dot(face.xyz, bx), face.y, dot(face.xyz, bz)); let cd = cos(dh); let sd = sin(dh);
    for (var j = 0u; j < limbs; j++) {
      let lo = limbsAt + j * 8u; let kind = motionData[lo + 3u]; if (kind > 1u) { continue; }
      let top = goRest(R, S, motionData[lo]); let mid = goRest(R, S, motionData[lo + 1u]); let end = goRest(R, S, motionData[lo + 2u]); let long = length(mid - top) + length(end - mid);
      let home = vec2f(mix(root.x, top.x, select(1.0, 1.3, kind == 0u)), top.y + select(-0.66, 0.35, kind == 0u) * long); let to = motionReach(home, pace2, grip, select(0u, 1u, motionSide(lo) > 0.0) + 2u * kind);
      // (where the face is before that place: its plane, through where it was met)
      let z = 0.04 * S.y - face.w - (n2.x * to.x + n2.y * (to.y - 0.2 * S.y)) / max(n2.z, 0.3);
      let at = kept + ${KEPT}u + u32(legs) * ${FOOT}u + j; let was = motionSaid[at]; let q = was.xyz - on; var h2 = vec4f(to.xy, z, 1.0e-4);
      if (${K(7)}.x >= 0.01 && !fresh) { h2 = motionHold(vec4f(q.x * cd - q.z * sd, q.y, q.x * sd + q.z * cd, was.w), home, vec4f(to.xy, z, to.z), pace2.z, 0.8 * reach2, reach2, dt * motionReaching(pace2, sqrt(L / g))); }
      motionSaid[at] = h2;
      let row = limbRows + j * 2u; motionSaid[row] = mix(motionSaid[row], vec4f(h2.xy, h2.z + 0.05 * S.y * sin(3.14159 * max(h2.w, 0.0)), 1.0), climb); motionSaid[row + 1u] = motionSaid[row + 1u] * (1.0 - climb);
    }
  }
  ${K(7)}.x = climb; ${K(7)}.w = grip; ${K(0)} = vec4f(O, now); ${K(4)}.x = runs; ${K(4)}.y = aloft + 0.98 * flung; ${K(5)}.w = hips;
}
`;;$run.rule=3;

;$run.rule=2;$module("motion/goes.js",$m,{});
