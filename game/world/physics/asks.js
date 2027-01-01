import{intersectingAt as $intersectingAt,module as $module,time,within as $within}from"../../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./asks.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("physics/asks.js",344,0);
import * as core from "./core.js";
import { bySize, came2, crosses, floorless, handed, inMesh, lined, looksBy, offs, owes, clears, posed, QT, spare, unread, reach, tends, wideBy, solidsOf } from "./glue.js";
import { own } from "./share.js";
export { owes };
import { LAND as SAID } from "../land/words.js";
import { boxOf, boxed, passed } from "../ray/box.js";
import { NEAR, begins, by, comes, crossed, drops, keeps, rounds, within } from "../ray/near.js";
import { ROUND } from "../ray/round.js";
import { FORE, fore as lies } from "../ray/fore.js";
import { RING, CUT, BROAD, edge, ring } from "../ray/ring.js";
import { met } from "../ray/land.js";
import { answers } from "../lib/answers.mjs";

const hit = own.hit, found = answers("inside", []), LAND = new Float64Array(5), WIDES = [[]], ABOUT = [], INSIDE = { things: [], slots: [] };
let deep = 0, soft = false, line = false;

function solid(t, ignore) {const $r=$run.rule,$t=$run.thing;try{
  $run.rule=2;return (t.passable && !(soft && !($within("physics/body" , t)))) || passed(t, ignore) ? -1 : posed(t);
}finally{$run.rule=$r;$run.thing=$t}}

function slotOf(t, i, ignore) {const $r=$run.rule,$t=$run.thing;try{ if (passed(t, ignore)) return -1; if (i < 0) {$run.rule=2;return posed(t);} came2(i); return i; }finally{$run.rule=$r;$run.thing=$t}}

const hollow = (i) => line && core.S.shape[i] !== core.TRI && unread(i);

const late = [];
export const waits = (list) => { for (const t of late) if (!list.includes(t)) list.push(t); };
export const came = (list) =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  list.some((t) =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  t.at === undefined || (tends(), posed(t) !== -2);}finally{$run.rule=$r;$run.thing=$t}});}finally{$run.rule=$r;$run.thing=$t}};


function tried(t, i, ox, oy, oz, dx, dy, dz, best) {
  if (i === -2) { if (!bySize(t)) { late.push(t); return -2; } const d = boxed(t, ox ?? AT[0], oy ?? AT[1], oz ?? AT[2], dx, dy, dz); if (!(d >= 0 && d < best)) return -2; hit.distance = d; hit.thing = t; hit.nx = -dx; hit.ny = -dy; hit.nz = -dz; return -1; }
  const d = core.rays ? (core.rays(i, ox, oy, oz, dx, dy, dz, best), core.RAY[3]) : core.ray(i, ox, oy, oz, dx, dy, dz, best);
  if (d < 0 || (hit.thing !== null && d >= best) || (d === 0 && hollow(i))) return -2;
  hit.distance = d; hit.thing = t; hit.nx = core.RAY[0]; hit.ny = core.RAY[1]; hit.nz = core.RAY[2];
  return i;
}


const SIDES = [1, 0, Math.SQRT1_2, Math.SQRT1_2, 0, 1, Math.SQRT1_2, -Math.SQRT1_2], HOME = [], ONE = new Float64Array(7);

const FAR = 4e6;

const LINES = { n: 0, things: [], slots: [], scattered: false };

let told = false, laid = false;
function takes(N, t, i, x, y0, z, y1, r, b, wide, held, ignore) {const $r=$run.rule,$t=$run.thing;try{
  $run.rule=2;if (!held && !wide && (i = slotOf(t, i, ignore)) === -1) return;
  const S = core.S, i3 = i * 3;
  if (i >= 0 && !by(S.x[i3], S.x[i3 + 1], S.x[i3 + 2], S.rad[i] + r, x, y0, z, y1)) return;
  if (held) { if (passed(t, ignore)) return; if (i >= 0) came2(i); }
  
  if (i === -2 && b) { if (wide) { keeps(b, t).past = true; N.ins.push(t); N.late = true; } else comes(t, x, y0, z, y1, r, b); return; }
  if (told) {
    const n = S.home[i], since = (n < 0 ? -n : n) > b.seen;
    if (since || laid || (b.was !== undefined && b.was.has(t))) { HOME.push(t, i, since ? n : 0); return; }
  }
  N.things[N.n] = t; N.slots[($z(N.n += $adds(1)) - 1)] = i;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
export function around(space, ax, ay, az, bh, ar, ignore, b) {const $r=$run.rule,$t=$run.thing;try{
  tends();
  const B = LOOK, E = own.end;
  if (ax !== B) { B[0] = ax; B[1] = ay; B[2] = az; B[3] = ar; B[4] = bh; }
  if (b) looksBy(space, Math.floor(B[0]), Math.floor(b.head), Math.floor(B[2]), Math.floor(b.put[8]), Math.floor(b.put[9]), Math.floor(b.put[10]));
  const x = +(E[0] = B[0]), y0 = +B[1], z = +(E[2] = B[2]), r = +B[3], y1 = +(E[1] = B[4]), w = wideBy(space, void 0, 0, 0, void 0, 0, 0, 0, WIDES[0]);
  const N = b ? begins() : LINES; if (!b) N.n = 0;
  laid = b && b.put[8] !== b.put[8];
  told = b && (laid || b.was !== undefined || own.homes > b.seen);
  
  if (b && !told && r + reach() <= b.room) b.met = -1;
  else {
    const R = r + reach(), wide = b?.look > 0, H = wide || own.herded === undefined ? null : own.herded(space);
    
    const A = H ?? (ABOUT[deep] ??= { things: [], slots: [] });
    const n = H ? H.n : lined(A, space, void 0, 0, 0, void 0, 0, 0, void (B[3] = R + (b?.look || 0)), false, undefined, wide ? b.self : undefined, R);
    const off = offs(); let others = handed();
    for (let k = 0; k < n; k++) {$run.rule=$r;
      const t = A.things[k], i = A.slots[k];
      if (t === b?.self) { others--; continue; }
      if (i !== -3 || !clears(t, x, y0, z, x, y1, z, r, true, true)) {$run.rule=2;takes(N, t, i, x, y0, z, y1, r, b, false, H && i !== -3, ignore);;$run.rule=$r;}
    };$run.rule=$r;
    if (wide) { b.room = off < R + b.look ? off : R + b.look; b.met = off > R ? 0 : 1; }
    else if (b) { b.room = R; b.met = H || others > 0 ? 1 : 0; }
  }
  for (let k = 0, i; k < w; k++) {$run.rule=2;if (!clears(WIDES[0][k], x, y0, z, x, y1, z, r, true) && (i = solid(WIDES[0][k], ignore)) !== -1) takes(N, WIDES[0][k], i, x, y0, z, y1, r, b, true);;$run.rule=$r;};$run.rule=$r;
  for (let k = 0; k < HOME.length; k += 3) {
    const t = HOME[k], i = HOME[k + 1], P = b.put, w = keeps(b, t);
    
    if (HOME[k + 2] !== 0 || P[8] !== P[8]) w.n = NaN;
    if (HOME[k + 2] < 0) w.y = FAR;
    
    if (P[8] !== P[8]) w.laid = true;
    w.n = gone(i, w.n, P[8], P[9], P[10], b.x, b.head, b.z, w);
    const here = boxOf(t, ONE, 0) && within(ONE, 0, b);
    
    if (here) w.past = false; else if (!w.past) w.n = 0;
    if (w.n === 0 && !fills(i, b.x, b.feet, b.z, b)) {
      if (!(here || w.past) || w.y === FAR || w.laid || !bars(i, w, b)) { drops(b, t); N.things[N.n] = t; N.slots[($z(N.n += $adds(1)) - 1)] = i; continue; }
      
      if (!leans(i, b, w.x - b.x, w.z - b.z)) { N.ex[N.n] = w.x; N.ez[N.n] = w.z; N.things[N.n] = t; N.slots[($z(N.n += $adds(1)) - 1)] = -4 - i; continue; }
    }
    N.ins.push(t);
    const d = core.ray(i, b.x, b.head, b.z, 0, -1, 0, b.head - b.knee), floor = b.head - d;
    if (d > 0 && floor > N.lift && gone(i, w.n, b.x, b.head, b.z, b.x, floor + b.head - b.feet, b.z, w) === 0 && !fills(i, b.x, floor, b.z, b)) N.lift = floor;
  }
  HOME.length = 0;
  N.scattered = own.ground !== null && !own.ground.bare(space, Math.floor(x - r), Math.floor(y0 - r), Math.floor(z - r), Math.floor(x + r), Math.floor(y1 + r), Math.floor(z + r), Math.ceil(time.now));
  return N;
}finally{$run.rule=$r;$run.thing=$t}}

function fills(i, x, feet, z, b) {
  const up = feet - b.feet, knee = b.knee + up, head = b.head + up, half = b.wide / 2;
  if (core.ray(i, x, knee, z, 0, 1, 0, head - knee) >= 0) return true;
  for (let k = 0; k < 3; k++) for (let a = 0; a < 8; a += 2) {
    const y = knee + (head - knee) * k / 2, ux = SIDES[a], uz = SIDES[a + 1], p = core.ray(i, x, y, z, ux, 0, uz, b.wide), q = core.ray(i, x, y, z, -ux, 0, -uz, p >= 0 ? b.wide : half);
    if (q >= 0 || (p >= 0 && p < half)) return true;
  }
  return false;
}

function bars(i, w, b) { for (let k = 0; k < 3; k++) { const y = b.knee + (b.head - b.knee) * k / 2, wy = w.y + y - b.head; if (crosses(i, w.x, wy, w.z, b.x, y, b.z) || crosses(i, b.x, y, b.z, w.x, wy, w.z)) return true; } return false; }

function leans(i, b, dx, dz) { const far = Math.hypot(dx, dz); if (far > 0) for (let k = 0; k < 3; k++) if (core.ray(i, b.x, b.knee + (b.head - b.knee) * k / 2, b.z, dx / far, 0, dz / far, b.wide) >= 0) return true; return false; }


function gone(i, n, ax, ay, az, x, y, z, w) {
  const S = core.S;
  if (S.shape[i] !== core.TRI) return 0;
  if (n === n && S.kind[i] === core.STATIC && !crosses(i, ax, ay, az, x, y, z) && !crosses(i, x, y, z, ax, ay, az)) return n;
  if (!crosses(i, w.x, w.y, w.z, x, y, z)) return 0;
  return (w.y === FAR ? inMesh(i, x, y, z) : S.triBetween(i, w.x, w.y, w.z, x, y, z) !== 0 && (!w.laid || inMesh(i, x, y, z))) ? 1 : 0;
}

export function hangs(x, y, z, up, space) { for (let k = 0; k < NEAR.n; k++) { const j = NEAR.slots[k]; if (j >= 0 && core.S.shape[j] === 4 && unread(j) && floorless(j, x, y, z)) return true; } return (up || SAID.mesh === null) && owes(space, x, y, z); }

function tries(t, j, A) {const $r=$run.rule,$t=$run.thing;try{
  const R = A.ray, U = A.way, E = own.end, B = LOOK, x = R[0], y = R[1], z = R[2];
  $run.rule=2;if (t !== null && (j !== -3 || !clears(t, x, y, z, x + U[0] * R[6], y + U[1] * R[6], z + U[2] * R[6], 0, false, true))) {
    const i = slotOf(t, j, R[8]), s = i === -1 ? -2 : tried(t, i, x, y, z, R[3] ??= U[0], R[4] ??= U[1], R[5] ??= U[2], R[6]);
    if (s > -2) { R[7] = s; R[6] = hit.distance; }
  }
  E[0] = x + U[0] * R[6]; E[1] = y + U[1] * R[6]; E[2] = z + U[2] * R[6];
  B[0] = x; B[1] = y; B[2] = z; B[3] = reach();
  return R[6] < R[9];
}finally{$run.rule=$r;$run.thing=$t}}


export const WAY = new Float64Array(3), AT = core.LINE, FROM = AT, START = AT, ASK = core.S.hand && AT, plain = raycast, LOOK = own.from;
export function raycast(space, ox, oy, oz, dx, dy, dz, far, ignore, still, near = null, before = -Infinity) {const $r=$run.rule,$t=$run.thing;try{
  if (dx !== undefined) { WAY[0] = dx; WAY[1] = dy; WAY[2] = dz; }
  if (near === null) tends();
  line = near === null || near === LINES;
  let best = far, slot = -1, U = WAY, E; late.length = 0;
  hit.thing = null; hit.scattered = false; hit.nx = hit.ny = hit.nz = 0;
  if (near !== null) {for (let k = 0; k < near.n; k++) {$run.rule=$r;
    $run.rule=2;const i = near.slots[k], s = line || i >= 0 ? tried(near.things[k], i, ox, oy, oz, dx, dy, dz, best) : i > -4 ? (crossed(k, ox ?? AT[0], oy ?? AT[1], oz ?? AT[2], dx, dy, dz, best) >= 0 ? -1 : -2) : dy === 0 && dx * (near.ex[k] - (ox ?? AT[0])) + dz * (near.ez[k] - (oz ?? AT[2])) > 0 ? -2 : tried(near.things[k], -4 - i, ox, oy, oz, dx, dy, dz, best);
    if (s > -2) { slot = s; best = hit.distance; };$run.rule=$r;
  };$run.rule=$r;} else {
    
    const A = (ABOUT[++deep] ??= { things: [], slots: [] }), all = (WIDES[deep] ??= []), R = (A.ray ??= []);
    R[0] = ox; R[1] = oy; R[2] = oz; R[3] = dx; R[4] = dy; R[5] = dz; R[6] = far; R[7] = -1; R[8] = ignore; R[9] = Math.min(before, far); (U = A.way ??= new Float64Array(3)).set(WAY);
    try { $run.rule=2;tries(null, 0, A);;$run.rule=$r;
    lined(A, space, void 0, 0, 0, void 0, 0, 0, void 0, soft, tries);
    best = R[6]; if (best < R[9]) return true; slot = R[7]; E = own.end;
  $run.rule=2;for (let k = 0, n = wideBy(space, ox, oy, oz, void 0, 0, 0, 0, all); k < n; k++) {
    const t = all[k]; E = undefined; if (clears(t, ox, oy, oz, ox + U[0] * best, oy + U[1] * best, oz + U[2] * best, 0, false)) continue;
    const i = solid(t, ignore), s = i === -1 ? -2 : tried(t, i, ox, oy, oz, dx ??= U[0], dy ??= U[1], dz ??= U[2], best);
    if (s > -2) { slot = s; best = hit.distance; if (best < R[9]) return true; }
  };$run.rule=$r; } finally {$run.rule=$r; deep--; } }
  
  let any = hit.thing !== null;
  const G = own.ground, F = G?.FOUND ?? LAND, W = G?.AIM;
  F[3] = 0; F[4] = -1;
  if (W && dx === undefined) { W[0] = U[0]; W[1] = U[1]; W[2] = U[2]; } else { dx ??= U[0]; dy ??= U[1]; dz ??= U[2]; }
  if (ox !== undefined) { AT[0] = ox; AT[1] = oy; AT[2] = oz; } else if (G) { const P = G.SAID; P[0] = AT[0]; P[1] = AT[1]; P[2] = AT[2]; }
  $run.rule=2;if (near === null || any || near.scattered) { const d = G !== null ? G.ray(0, space, ox, oy, oz, dx, dy, dz, best, Math.ceil(time.now), F, still) : met(space, ox, oy, oz, dx, dy, dz, best, F); if (F === LAND) F[4] = d; }
  const l = F[4]; hit.distance = best;
  if (l >= 0 && (hit.thing === null || l < best)) { hit.distance = l; hit.thing = null; slot = -1; any = true; E = undefined; hit.nx = F[0]; hit.ny = F[1]; hit.nz = F[2]; hit.scattered = F[3] === 1; }
  if (E) { hit.x = E[0]; hit.y = E[1]; hit.z = E[2]; } else { best = hit.distance; hit.x = AT[0] + U[0] * best; hit.y = AT[1] + U[1] * best; hit.z = AT[2] + U[2] * best; }
  runs(slot);
  return any;
}finally{$run.rule=$r;$run.thing=$t}}

function runs(slot) {
  let vx = 0, vy = 0, vz = 0;
  if (slot >= 0) {
    const S = core.S, i3 = slot * 3, i9 = slot * 9, R = S.R, sf = S.surf;
    if (S.kind[slot] !== core.STATIC) { const v = S.v, w = S.w, rx = hit.x - S.x[i3], ry = hit.y - S.x[i3 + 1], rz = hit.z - S.x[i3 + 2]; vx = v[i3] + w[i3 + 1] * rz - w[i3 + 2] * ry; vy = v[i3 + 1] + w[i3 + 2] * rx - w[i3] * rz; vz = v[i3 + 2] + w[i3] * ry - w[i3 + 1] * rx; }
    if (S.belts) { vx += sf[i3] * R[i9] + sf[i3 + 1] * R[i9 + 3] + sf[i3 + 2] * R[i9 + 6]; vy += sf[i3] * R[i9 + 1] + sf[i3 + 1] * R[i9 + 4] + sf[i3 + 2] * R[i9 + 7]; vz += sf[i3] * R[i9 + 2] + sf[i3 + 1] * R[i9 + 5] + sf[i3 + 2] * R[i9 + 8]; }
  }
  hit.vx = vx; hit.vy = vy; hit.vz = vz;
}


export const STAY = new Float64Array(7);
export function stays(t, L, dt) {const $r=$run.rule,$t=$run.thing;try{
  tends(); $run.rule=2;const i = posed(t); if (i < 0) return false;
  const S = core.S, X = S.x, i3 = i * 3, b = S.belts ? +dt : 0;
  if (L[3] !== S.tick) { L[3] = S.tick; L[4] = QT[10]; } L[4] = Math.max(0, L[4] - dt);
  core.turnedBy(S.q, i * 4, L[0] + S.surf[i3] * b, L[1] + S.surf[i3 + 1] * b, L[2] + S.surf[i3 + 2] * b, false, STAY, 0);
  const rx = STAY[0], ry = STAY[1], rz = STAY[2];
  STAY[0] = X[i3] + rx; STAY[1] = X[i3 + 1] + ry; STAY[2] = X[i3 + 2] + rz; STAY[3] = STAY[4] = STAY[5] = 0; STAY[6] = 1000 * QT[10];
  if (S.kind[i] !== core.STATIC && L[4] > 0) { const v = S.v, o = S.w, r = L[4]; STAY[3] = (v[i3] + o[i3 + 1] * rz - o[i3 + 2] * ry) * r; STAY[4] = (v[i3 + 1] + o[i3 + 2] * rx - o[i3] * rz) * r; STAY[5] = (v[i3 + 2] + o[i3] * ry - o[i3 + 1] * rx) * r; }
  return true;
}finally{$run.rule=$r;$run.thing=$t}}

export function stood(t, x, y, z, L, fresh) {const $r=$run.rule,$t=$run.thing;try{
  $run.rule=2;const i = posed(t); if (i < 0) return false;
  const S = core.S, i3 = i * 3;
  core.turnedBy(S.q, i * 4, x - S.x[i3], y - S.x[i3 + 1], z - S.x[i3 + 2], true, L, 0);
  if (fresh) { L[3] = S.tick; L[4] = 0; }
  return true;
}finally{$run.rule=$r;$run.thing=$t}}

const fore = (i) => { const X = core.S.x; FORE[0] = X[i * 3] - ROUND.x; FORE[1] = X[i * 3 + 2] - ROUND.z; FORE[2] = core.S.rad[i]; return lies(ROUND); };
export function foremost() {
  const N = NEAR, R = ROUND, S = core.S; let best = Infinity, at = -1;
  for (let k = 0; k < N.n; k++) { const i = N.slots[k]; if (i < 0) continue; const c = Math.abs((S.x[i * 3 + 2] - R.z) * R.ux - (S.x[i * 3] - R.x) * R.uz); if (c < best && fore(i)) { best = c; at = k; } }
  return at;
}

function covers(i, x, z, y) {
  const S = core.S, p = i * 3, dx = S.x[p] - x, dz = S.x[p + 2] - z, r = S.rad[i];
  if (dx * dx + dz * dz > r * r * 1.000001) return false;
  const lo = ROUND.lo, tall = ROUND.hi - lo;
  for (let k = 0; k < (y === undefined ? 3 : 4); k++) if (core.ray(i, x, k === 3 ? y : lo + tall * k / 2, z, 0, 1, 0, 0) === 0) return true;
  return false;
}

export function enclosing(H, x, y, z) {
  let at = Infinity;
  for (let k = 0; k < NEAR.n; k++) {
    const i = NEAR.slots[k];
    if (i >= 0 && covers(i, x, z, y)) { at = Math.min(at, AT[1]); H.things[H.n] = NEAR.things[k]; H.slots[($z(H.n += $adds(1)) - 1)] = i; }
  }
  return at;
}

export function round(k, space) {
  const N = NEAR, R = ROUND, S = core.S, last = k === N.n, d = R.d, most = R.most;
  let i = last ? -1 : N.slots[k];
  R.met = R.in = false;
  if (i <= -4) { i = -4 - i; if ((N.ex[k] - R.x) * R.ux + (N.ez[k] - R.z) * R.uz > 0) return false; }
  
  const body = i >= 0 && S.shape[i] !== core.TRI, tris = i >= 0 && !body;
  
  if (R.free === 1 && !tris) return false;
  
  
  if (R.free === 2 && tris) { R.sinks = true; R.deep = R.slack; roundBy(i); R.sinks = false; if (R.deep > R.slack || R.in) { R.in = false; return false; } }
  if (body) R.most = 0;
  if (last) own.ground.roundOf(0, space); else if (i < 0) rounds(k); else roundBy(i);
  
  if (body && (R.in || (R.met && R.d === 0))) { R.in = covers(i, R.x, R.z); R.met &&= !R.in; }
  else if (R.in) { R.in = false; R.met = R.sinks; }
  if (!R.met || (R.d === d && R.most < most)) { R.d = d; R.most = most; return false; }
  hit.thing = last ? null : N.things[k]; hit.scattered = last; hit.distance = R.d; hit.nx = R.nx; hit.ny = 0; hit.nz = R.nz; hit.x = R.x + R.ux * R.d - R.nx * R.r; hit.y = (R.lo + R.hi) / 2; hit.z = R.z + R.uz * R.d - R.nz * R.r;
  runs(i); R.loose = i >= 0 && S.kind[i] === core.DYNAMIC;
  return true;
}


export function fits(space, slack, bare = false, tris = false) {
  const R = ROUND, x = R.x, z = R.z, n = NEAR.n + (NEAR.scattered ? 1 : 0); let is = true;
  R.free = tris ? 1 : 0; R.slack = slack;
  for (let t = 0; t < 4 && is; t++) {
    R.deep = slack; R.sinks = true;
    for (let k = 0; k < 2 * n && is; k++) { R.ux = k < n ? 0.6 : -0.6; R.uz = k < n ? 0.8 : -0.8; R.d = R.most = 0; is = !round(k % n, space); }
    R.sinks = false; if (R.deep === slack) break;
    let far = R.deep; R.ux = R.nx; R.uz = R.nz; is &&= !bare;
    for (R.most = 1; is && R.most > 0; ) {
      R.d = far; R.most = 0;
      for (let k = 0; k < n; k++) round(k, space);
      if (R.most > 0) { const l = Math.hypot(R.ux += hit.nx, R.uz += hit.nz); far *= 2 / l; R.ux /= l; R.uz /= l; is = far < 2 * R.r; }
    }
    $z(R.x += $adds(R.ux * far)); $z(R.z += $adds(R.uz * far));
  }
  R.x = x; R.z = z; R.in = false; R.free = 0;
  return is;
}

function roundBy(i) {
  const R = ROUND, S = core.S, E = S.ext, i3 = i * 3, i9 = i * 9, x = S.x[i3] - R.x, y = S.x[i3 + 1], z = S.x[i3 + 2] - R.z, T = S.R;
  if (!fore(i) || y - S.rad[i] >= R.hi || y + S.rad[i] <= R.lo) return;
  if (S.shape[i] === core.TRI) return S.triRound(i, 0);
  core.turned(i, true);
  if (S.shape[i] < core.BOX) {
    
    const l = S.shape[i] === core.CAPSULE ? E[i3 + 1] : 0, ax = T[i9 + 3] * l, ay = T[i9 + 4] * l, az = T[i9 + 5] * l;
    let s0 = -1, s1 = 1, r = E[i3];
    if (ay !== 0) { const p = (R.lo - y) / ay, q = (R.hi - y) / ay; s0 = Math.max(-1, Math.min(p, q)); s1 = Math.min(1, Math.max(p, q)); if (s0 > s1) s0 = s1 = s0 > 1 ? 1 : -1; }
    const at = y + ay * s0, off = at < R.lo ? R.lo - at : at > R.hi ? at - R.hi : 0;
    if (ay === 0 || s0 === s1) { if (!(off < r)) return; r = Math.sqrt(r * r - off * off); }
    CUT[0] = x + ax * s0; CUT[2] = z + az * s0; CUT[3] = x + ax * s1; CUT[5] = z + az * s1; BROAD[0] = R.r + r; edge(R, CUT, 0, 3);
  } else if (S.shape[i] === core.BOX) {
    BROAD[0] = R.r;
    for (let a = 0; a < 3; a++) {
      const b = (a + 1) % 3, c = (a + 2) % 3, u = T[i9 + a * 3] * R.ux + T[i9 + a * 3 + 2] * R.uz;
      if (!(Math.abs(u) > 1e-9)) continue;
      const side = u > 0 ? -E[i3 + a] : E[i3 + a];
      for (let e = 0; e < 3; e++) {
        const mid = (e === 0 ? x : e === 1 ? y : z) + side * T[i9 + a * 3 + e], p = E[i3 + b] * T[i9 + b * 3 + e], q = E[i3 + c] * T[i9 + c * 3 + e];
        RING[e] = mid - p - q; RING[e + 3] = mid + p - q; RING[e + 6] = mid + p + q; RING[e + 9] = mid - p + q;
      }
      ring(R, 4);
    }
  } else if (S.hullRound !== null) S.hullRound(i);
}


export function drawn(space, ox, oy, oz, dx, dy, dz, far, ignore) {const $r=$run.rule,$t=$run.thing;try{ soft = true; try { $run.rule=2;return raycast(space, ox, oy, oz, dx, dy, dz, far, ignore); } finally {$run.rule=$r; soft = false; } }finally{$run.rule=$r;$run.thing=$t}}

export const solids = (t) => {const $r=$run.rule,$t=$run.thing;try{ tends(); $run.rule=2;const j = posed(t); return j === -2 ? null : j < 0 ? [] : solidsOf(j); }finally{$run.rule=$r;$run.thing=$t}};
export function inside(place) {const $r=$run.rule,$t=$run.thing;try{
  tends();
  const S = core.S, gap = core.gap;
  found.length = 0;
  let i = -1, space = 0, self = null;
  if (place.at !== undefined && place.size !== undefined) { $run.rule=2;i = posed(place); self = place; space = place.at.space;;$run.rule=$r; }
  else {
    $run.rule=2;i = spare();
    if (i >= 0) { const X = S.x, Q = S.q, i3 = i * 3; S.shape[i] = 0; S.ext[i3] = S.ext[i3 + 1] = S.ext[i3 + 2] = 0; S.rad[i] = 0; X[i3] = place[1]; X[i3 + 1] = place[2]; X[i3 + 2] = place[3]; Q[i * 4] = Q[i * 4 + 1] = Q[i * 4 + 2] = 0; Q[i * 4 + 3] = 1; space = place[0]; };$run.rule=$r;
  }
  if (i < 0) return found;
  const x = S.x[i * 3], y = S.x[i * 3 + 1], z = S.x[i * 3 + 2];
  $run.rule=2;for (let k = 0, n = lined(INSIDE, space, x, y, z, x, y, z, S.rad[i] + reach(), false); k < n; k++) {
    const t = INSIDE.things[k];
    if (t === self) continue;
    const j = slotOf(t, INSIDE.slots[k], null);
    
    if (j >= 0 && gap(i, j, 0, -1e-4) < -1e-4) found.push(t);
  }
  for (let k = 0, n = wideBy(space, x, y, z, x, y, z, S.rad[i], WIDES[0]); k < n; k++) {
    const t = WIDES[0][k];
    if (t === self || t.passable) continue;
    const j = posed(t);
    if (j >= 0 && gap(i, j, 0, -1e-4) < -1e-4) found.push(t);
  }
  return found;
}finally{$run.rule=$r;$run.thing=$t}}


export const free = (t) => t !== null && t.physics?.body !== undefined && !t.physics.body.fixed;
export function under(space, x, top, y, z, but) { for (const t of $intersectingAt($s0, [space, x, top, z, x, y, z], "size", "physics/body")) if (t !== but && free(t)) return true; return false; }


let lay = -1;
export function stops(t, ox, oy, oz, dx, dy, dz, far, again) {const $r=$run.rule,$t=$run.thing;try{ if (!again) { tends(); $run.rule=2;lay = solid(t, null);;$run.rule=$r; } line = false; hit.thing = null; $run.rule=2;if (lay === -2) return boxed(t, ox ?? AT[0], oy ?? AT[1], oz ?? AT[2], dx ?? AT[3], dy ?? AT[4], dz ?? AT[5]) < (far ?? AT[6]) ? -1 : -2; return lay === -1 ? -2 : tried(t, lay, ox, oy, oz, dx, dy, dz, far); }finally{$run.rule=$r;$run.thing=$t}}
export { waiting } from "./solids.js";

;$run.rule=2;$module("physics/asks.js",$m,{});
