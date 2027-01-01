import{changedAt as $changedAt,destroy,drop as $drop,goneAt as $goneAt,groupOf,havingAt as $havingAt,intersectingAt as $intersectingAt,later as $later,module as $module,nearAt as $nearAt,on,regroup,spawnAt as $spawnAt,time,within as $within,worldPosition}from"../../../spawn/core/world.mjs";import{canvas}from"../../../spawn/device/device.mjs";import{WeakMap}from"../../../spawn/core/weak.mjs";import{gpu,parts}from"../../../spawn/draw/gpu.mjs";import{hasAuthority,runs as $runs,withAuthority}from"../../../spawn/net/authority.mjs";import{me}from"../../../spawn/net/players.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./glue.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("physics/glue.js",194,0),$s1=$site("physics/glue.js",210,1),$s2=$site("physics/glue.js",395,2),$s3=$site("physics/glue.js",414,3),$s4=$site("physics/glue.js",437,4),$s5=$site("physics/glue.js",441,5),$s6=$site("physics/glue.js",549,6),$s7=$site("physics/glue.js",1061,7),$s8=$site("physics/glue.js",1367,8),$s9=$site("physics/glue.js",1432,9),$s10=$site("physics/glue.js",1455,10),$s11=$site("physics/glue.js",1462,11),$s12=$site("physics/glue.js",1464,12),$s13=$site("physics/glue.js",1476,13),$s14=$site("physics/glue.js",1477,14),$s15=$site("physics/glue.js",1478,15),$s16=$site("physics/glue.js",1479,16),$s17=$site("physics/glue.js",1503,17),$s18=$site("physics/glue.js",1577,18),$s19=$site("physics/glue.js",1592,19),$s20=$site("physics/glue.js",1599,20),$s21=$site("physics/glue.js",1608,21),$s22=$site("physics/glue.js",1610,22),$s23=$site("physics/glue.js",1612,23),$s24=$site("physics/glue.js",1613,24),$s25=$site("physics/glue.js",1634,25),$s26=$site("physics/glue.js",1652,26),$s27=$site("physics/glue.js",1653,27),$s28=$site("physics/glue.js",1655,28),$s29=$site("physics/glue.js",1657,29),$s30=$site("physics/glue.js",1658,30),$s31=$site("physics/glue.js",1662,31),$s32=$site("physics/glue.js",1662,32),$s33=$site("physics/glue.js",1663,33),$s34=$site("physics/glue.js",1668,34),$s35=$site("physics/glue.js",1679,35),$s36=$site("physics/glue.js",1688,36),$s37=$site("physics/glue.js",1705,37),$s38=$site("physics/glue.js",1724,38),$s39=$site("physics/glue.js",1833,39),$s40=$site("physics/glue.js",1863,40),$s41=$site("physics/glue.js",1869,41),$s42=$site("physics/glue.js",1937,42),$s43=$site("physics/glue.js",2024,43),$s44=$site("physics/glue.js",2028,44),$s45=$site("physics/glue.js",2037,45),$s46=$site("physics/glue.js",2055,46),$s47=$site("physics/glue.js",2136,47),$s48=$site("physics/glue.js",2143,48),$s49=$site("physics/glue.js",2228,49),$s50=$site("physics/glue.js",2262,50),$s51=$site("physics/glue.js",2301,51),$s52=$site("physics/glue.js",2413,52);



import { feet } from "../mesh/feet.js";
import * as core from "./core.js";
import { turnedBy as turned } from "./core.js";
import { own } from "./share.js";
import { touch } from "./heard.js";
import { HEARD } from "../lib/cube.mjs";
import { floats as floaters, lengthens, liquidFloats, liquidLifts } from "./risen.js";
import { starts as CRACKS } from "./cracks.js";
import { starts } from "./body.js";
import { DENSE } from "../matter/matter.js";
import { gapOf, movable, squared, stops } from "../ray/box.js";
import { bodies } from "../lib/bodies.mjs";
import { raycast } from "../ray/ray.js";
import { LAND as SAID } from "../land/words.js";
import * as wrap from "./solids.js";
import { astray, spent } from "./cubes.js";
import { Told } from "./told.js";

import "./wide.js"; import "./wall.js"; import "./touch.js"; import "./moving.js"; import "./none.js";

const gravity = own.gravity, land = own.land;
const STATIC = core.STATIC, KINEMATIC = core.KINEMATIC, DYNAMIC = core.DYNAMIC;
let S = core.S, shut = false;
on("end", () => { shut = true; });

const pull = () => Math.sqrt(gravity[0] * gravity[0] + gravity[1] * gravity[1] + gravity[2] * gravity[2]), unmoved = (b) => b === undefined || b.fixed || b.kinematic;

const never = () => 0;
own.ray = raycast;
const TO = (own.end = Float64Array.of(0, 0, 0)), FROM = (own.from = new Float64Array(5));



const F64 = Float64Array;
const WIDES = core.layout(
  { last: 20, weight: 1, heft: 1, inert: 7, went: 1, beat: 1, fared: 1, come: 1, calm: 4, tough: 1, keep: 1, asked: 3, sought: 6, off: 3, LF: 1, LP: 1, bsum: 1, fsum: 1 },
  { wsum: 1, homed: 1, laid: 1, woken: 1, since: 1, waker: 1, held: 1, driven: 1, struck: 1, claimed: 1, mv: 1, soaked: 1, askedIn: 1, setStamp: 1, toldAt: 1, FK: 1, LA: 1 },
  { mine: 1, rests: 1, dirty: 1, wall: 1, fresh: 1, deep: 1, quiet: 1, afl: 1, rider: 1 }
);
const JWIDES = core.layout({ jsum: 1 }, { ja: 1, jb: 1, jat: 1 }, { jdirty: 1, jnew: 1, jplaced: 1 });
const OVER = { own, core: core.S, solids: wrap.W, floats: floaters, WIDES, JWIDES };
const K = {};

let X, Q, V, W, KIND, LOCK, RAD, QUIET, LV, REST, SP;
let last, weight, heft, inert, went, beat, fared, come, calm, tough, keep, asked, off, LF, LP, mine, rests, dirty, wall, bsum, fsum, wsum, fresh, deep, quiet, afl, rider, homed, laid, woken, since, waker, held, driven, struck, claimed, mv, soaked, askedIn, setStamp, toldAt, sought, FK, LA, jdirty, jnew, jplaced, ja, jb, jat, jsum, BX = new F64(32), top = 0, tick = 0, jtop = 0, over = 0, LH = 0, LT = 0, LD = 0, LS = 0, stepped = 0, wets = 0, spared = -1;
function named() { ({ last, weight, heft, inert, went, beat, fared, come, calm, tough, keep, asked, off, LF, LP, mine, rests, dirty, wall, bsum, fsum, wsum, fresh, deep, quiet, afl, rider, homed, laid, woken, since, waker, held, driven, struck, claimed, mv, soaked, askedIn, setStamp, toldAt, sought, FK, LA, jdirty, jnew, jplaced, ja, jb, jat, jsum } = K); ({ x: X, q: Q, v: V, w: W, kind: KIND, lock: LOCK, rad: RAD, quiet: QUIET, lv: LV, rest: REST, space: SP } = S); S.rider = rider; }
const keeper = (crypto.getRandomValues(new Uint32Array(1))[0] >>> 1) + 1, contacts = new Told(own.contacts, own.turns), broken = new Told(own.broken), nearby = [], owner = [], jowner = [], links = [], free = [], jfree = [], wrapped = [], sized = [], reshapes = [], wants = [], stoodAs = [], splits = [], riders = [], stirs = [], bands = [], waits = [];
const unheld = new Set(), unplaced = new Set(), unasked = new Set(), met = new Set(), borne = [], borneAt = [], moves = [], began1 = [], within = [], shapes = new Map(), wholes = new Map(), changes = new Map(), walls = new Map();

let joined = null, hulls = null, breaks = null, shards = null;
function asksHull() {
  hulls ??= ($later("physics/hull.js", () => import("./hull.js")).then((m) => { if (shut) return; hulls = m; OVER.hulls = m.H; }), 0);
  breaks ??= ($later("physics/break.js", () => import("./break.js")).then((m) => { if (shut) return; breaks = m; }), 0);
  return hulls && breaks;
}
function asksShards() { shards ??= ($later("physics/shatters.js", () => Promise.all([import("./shatters.js"), import("./piece.js")]).then((m) => m[0])).then((m) => { if (shut) return; shards = m; }), 0); return asksHull() && shards; }

const FLOW = [0, 0, 0], RUN = new Float64Array(9);












const REACH = 1, EDGE = 8e6;
let nmv = 0, nloose = 0, standing = 1, lying = 1, settled = 0, setGen = 0;
const SLEPT = 1 << 30;

function nears(space, x, y, z, r, hard) {
  if (!hard) settled++;
  for (let n = 0; n < nmv; n++) {
    const m = mv[n], m3 = m * 3, dx = X[m3] - x, dy = X[m3 + 1] - y, dz = X[m3 + 2] - z, d = RAD[m] + r + 2 * REACH + over;
    if (SP[m] === space && !(hard && KIND[m] === KINEMATIC) && dx * dx + dy * dy + dz * dz <= d * d) askedIn[m] = -1;
  }
}
function nearThing(t, j = -1, extraR = 0) {
  const hard = lives(t) && unmoved(t.physics?.body);
  if (!hard) settled++;
  if (nmv === 0) return;
  const e = wideN.size === 0 ? undefined : wideN.get(t);
  const L = j > 0 && j < top ? j * 20 : -1, had = L >= 0 && seen(L);
  const r = Math.max(extraR, e !== undefined ? e.r : 0);
  if (had) nears(last[L], last[L + 1], last[L + 2], last[L + 3], Math.max(r, RAD[j], 0.5 * across(L) + over), hard);
  if (lives(t)) { const a = t.at, rr = Math.max(r, reachOf(t) + over); if (a.parent === null) nears(a.space, a.x, a.y, a.z, rr, hard); else if (worldPosition(t, AT)) nears(AT[0], AT[1], AT[2], AT[3], rr, hard); else if (!had) { standing++; if (!hard) lying++; } }
  else if (!had) { standing++; lying++; }
}

function settlesAll(list, nr, line) {
  if (nr === 0 || nmv === 0) return;
  if (!line) settled++;
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity, maxR = 0;
  for (let k = 0; k < nr; k++) {
    const i = list[k], i3 = i * 3, x = X[i3], y = X[i3 + 1], z = X[i3 + 2], r = RAD[i];
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
    if (r > maxR) maxR = r;
  }
  const pad = maxR + 2 * REACH + over;
  for (let n = 0; n < nmv; n++) {
    const m = mv[n], m3 = m * 3;
    if (line ? KIND[m] === KINEMATIC || askedIn[m] !== standing : askedIn[m] !== (KIND[m] === KINEMATIC ? lying : standing)) continue;
    const ax = asked[m3], ay = asked[m3 + 1], az = asked[m3 + 2], mr = RAD[m] + pad;
    if (ax < minX - mr || ax > maxX + mr || ay < minY - mr || ay > maxY + mr || az < minZ - mr || az > maxZ + mr) continue;
    let stamped = false;
    const mLists = wall[m] === 0 && rider[m] === 0;
    for (let k = 0; k < nr; k++) {
      const i = list[k], i3 = i * 3;
      if (SP[m] !== SP[i]) continue;
      const dx = ax - X[i3], dy = ay - X[i3 + 1], dz = az - X[i3 + 2], d = RAD[m] + RAD[i] + 2 * REACH + over;
      if (dx * dx + dy * dy + dz * dz > d * d) continue;
      if (!mLists || rider[i] !== 0 || wideN.has(owner[i])) { askedIn[m] = -1; break; }
      if (!stamped) {
        stamped = true;
        if (++setGen === 0x7fffffff) { setGen = 1; setStamp.fill(0); }
        const nb = nearby[m];
        for (let p = 0; p < nb.length; p++) setStamp[nb[p]] = setGen;
      }
      if (setStamp[i] !== setGen) { setStamp[i] = setGen; nearby[m].push(i); }
    }
  }
}








const blows = [];





const rotten = [], touched = [], roused = [], HS = [0, null];








let began = null, anew = false;
const LATE = {}, WORKED = {}, NONE = {};



let ground = null, landSeen = false, landKnown = false, landCode = null, landG = null, landSaid = null, landOff = false;
function asksLand() { landCode ??= ($later("physics/ground.js", () => import("./ground.js")).then((m) => { if (shut) return; landCode = m; }, () => { if (!shut) landOff = true; }), 0); }



const WALL = { shape: "mesh", upright: false, kinematic: false, layer: 0, mask: starts.mask, mass: 0, friction: starts.friction, restitution: 0, linearDamping: 0, angularDamping: starts.angularDamping, toughness: 0, rolling: starts.rolling, surfaceVelocity: { x: 0, y: 0, z: 0 } };





const WIDE = [], wideN = new Map(), newly = new Set(), nothing = () => {};
let wasked = 0;
const boxIs = (a, b) => (a ?? null) === null ? (b ?? null) === null : (b ?? null) !== null && a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3] && a[4] === b[4] && a[5] === b[5];
function widens(t, r, box) { const e = wideN.get(t), prevR = e !== undefined ? e.r : 0; if (e === undefined) wideN.set(t, { r, w: null, ws: [], b: box ? Float64Array.from(box) : null, at: 0 }); else if (e.r === r && boxIs(e.b, box)) return; else { e.r = r; e.b = box ? Float64Array.from(box) : null; } newly.add(t); if (!ridden) ears[0].wake?.(); if (!still) anew1[anews++] = t; nearThing(t, slotOf(t), Math.max(prevR, r)); }
function narrows(t) { const e = wideN.get(t); if (e === undefined) return; wideN.delete(t); newly.delete(t); sheds(e); if (!ridden) ears[0].wake?.(); }
function sheds(e) { if (e.w) shed.push(e.w); if (e.ws) for (const w of e.ws) shed.push(w); }

const rideOf = new Map();
function rides1(t, e) {
  const ws = (e.ws ??= e.w ? [e.w] : []), b = e.r < 8388608 ? e.b : null; e.w = null;
  
  for (let i = ws.length - 1; i >= 0; i--) if (ws[i].at === undefined) ws.splice(i, 1);
  let n = 1, k = 0, h = 0, wide = 2 * e.r;
  if (b) {
    const hx = (b[3] - b[0]) / 2, hy = (b[4] - b[1]) / 2, hz = (b[5] - b[2]) / 2; k = hx >= hy && hx >= hz ? 0 : hy >= hz ? 1 : 2;
    const long = k === 0 ? hx : k === 1 ? hy : hz, next = k === 0 ? Math.max(hy, hz) : k === 1 ? Math.max(hx, hz) : Math.max(hx, hy);
    n = Math.max(1, Math.ceil(long / Math.max(next, CUBE / 2, long / CUBE))); h = long / n;
    const rx = k === 0 ? h : hx, ry = k === 1 ? h : hy, rz = k === 2 ? h : hz; wide = 2 * Math.sqrt(rx * rx + ry * ry + rz * rz);
  }
  while (ws.length > n) destroy(ws.pop());
  for (let i = 0; i < n; i++) {
    const at = b ? b[k] + (2 * i + 1) * h : 0, x = !b ? 0 : k === 0 ? at : (b[0] + b[3]) / 2, y = !b ? 0 : k === 1 ? at : (b[1] + b[4]) / 2, z = !b ? 0 : k === 2 ? at : (b[2] + b[5]) / 2;
    if (i < ws.length) { ws[i].at = [t, x, y, z]; ws[i].physics.wide = wide; } else { const w = $spawnAt($s0, { at: [t, x, y, z], "physics/wide": wide }); rideOf.set(w, t); ws.push(w); }
  }
}
function spanOf(t) { const e = wideN.get(t); return e !== undefined ? e.r : reachOf(t) + over; }

const CELL = 8, WTHINGS = [], lives = (t) => t != null && t.at !== undefined && t.size !== undefined;

export function wideBy(space, ax, ay, az, bx, by, bz, r, out) {const $r=$run.rule,$t=$run.thing;try{
  let n = 0;
  if (wideN.size === 0) return 0;
  if (bx !== undefined) { TO[0] = bx; TO[1] = by; TO[2] = bz; }
  bx = TO[0]; by = TO[1]; bz = TO[2];
  if (ax === undefined) { ax = FROM[0]; ay = FROM[1]; az = FROM[2]; r = FROM[3]; } else { ax *= 1; ay *= 1; az *= 1; r *= 1; }
  
  if (!(ax * (ax < 0 ? -1 : 1) + az * (az < 0 ? -1 : 1) + bx * (bx < 0 ? -1 : 1) + bz * (bz < 0 ? -1 : 1) + r < 5e7)) return 0;
  wasked++;
  for (const w of $intersectingAt($s1, [space, ax, ay, az, bx, by, bz, r + REACH], "physics/wide")) {let $g0=$run.rule=$runs($run.thing=w); const t = w.at?.parent, e = wideN.get(t); if (e !== undefined && e.at !== wasked && !newly.has(t) && lives(t)) { e.at = wasked; out[n++] = t; } };$run.rule=$r;$run.thing=$t;
  const wx = bx - ax, wy = by - ay, wz = bz - az, way = wx * wx + wy * wy + wz * wz;
  for (const t of newly) {
    if (!lives(t) || !placed(t) || PL[0] !== space) continue;
    let dx = PL[1] - ax, dy = PL[2] - ay, dz = PL[3] - az; const d = r + wideN.get(t).r + REACH;
    if (way > 0) { const u = Math.max(0, Math.min(1, (dx * wx + dy * wy + dz * wz) / way)); dx -= u * wx; dy -= u * wy; dz -= u * wz; }
    if (dx * dx + dy * dy + dz * dz <= d * d) out[n++] = t;
  }
  return n;
}finally{$run.rule=$r;$run.thing=$t}}



const DRAWS = canvas.getContext !== undefined, NOBOX = [1, 1, 1, -1, -1, -1].map((s) => s * Infinity);
const unlearnt = []; let kindOf = new WeakMap(), learning = null, listed = false, owns = false;

let spanning = 0;

const drawnLate = new Map(), reached = new Set();
export function owes(space, x, y, z) {
  if (unlearnt.length > 0) learns(true);
  if (spanning > 0) return true;
  let near = Infinity; const far = [];
  for (const t of drawnLate.keys()) {
    if (!lives(t)) { drawnLate.delete(t); continue; } if (t.at?.space !== space) continue;
    const s = t.size, d = Math.max(0, Math.hypot(t.at.x - x, t.at.y - y, t.at.z - z) - Math.hypot(s?.x ?? 1, s?.y ?? 1, s?.z ?? 1) / 2); far.push(t, d); near = Math.min(near, d);
  }
  for (let k = 0; k < far.length; k += 2) if (far[k + 1] <= 2 * near && !drawnLate.get(far[k])) late1(far[k]);
  return far.length > 0;
}
function late1(t) {
  const all = kindOf, ps = parts(t), is = (box) => {const $r=$run.rule,$t=$run.thing;try{ if (shut || all !== kindOf || !drawnLate.delete(t)) return; reached.add(t); if (lives(t) && parts(t) === ps) { if (!DRAWS && box) itsBox.set(t, box); reaches(t, { box }); $run.rule=2;if (!DRAWS) told1(t);;$run.rule=$r; } $run.rule=2;if (!DRAWS) nexts();;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};
  drawnLate.set(t, true); wrap.spans(t, reads(t), true).then(is, () => is(null));
}

const LOOKER = [0, 0, 0, 0];
function asksReach(t) {
  const box = itsBox.get(t); if (box) return reaches(t, { box });
  if (!reached.has(t) && !drawnLate.has(t)) { drawnLate.set(t, false); if (lookedIn.size > 0) nexts(); }
}
function nexts() {
  let next, least = Infinity;
  for (const [t, asked] of drawnLate) {
    if (asked) return; if (!lives(t)) { drawnLate.delete(t); continue; }
    const a = t.at, d = a?.space === LOOKER[0] ? Math.hypot(a.x - LOOKER[1], a.y - LOOKER[2], a.z - LOOKER[3]) : 1e300;
    if (d < least) { least = d; next = t; }
  }
  if (next !== undefined) late1(next);
}

function told1(c) { const j = slotOf(c); if (j > 0 && dirty[j] === 2) { dirty[j] = 1; comeTold(c); if (placed(c)) nears(PL[0], PL[1], PL[2], PL[3], spanOf(c), unmoved(c.physics?.body)); } if (wideN.has(c) || vast(c)) came1(c); }

const arrived = new Map(), bodied = new Map();

function dates(t) { if (tick !== 0) arrived.set(t, tick); }

function meshed(t) { if (t == null || t.size === undefined) return false; const P = $within("physics/body" , t) ? t.physics : undefined, b = P !== undefined ? P.body : undefined; return !t.passable && t.size.z !== 0 && (b === undefined ? walled(t) : b.shape === "mesh" && P.piece === undefined); }
function comes(t, anew = false) {const $r=$run.rule,$t=$run.thing;try{
  if (!lives(t)) return void unasked.delete(t);
  $drop(t, "physics/none");
  if (anew) dates(t);
  if (!meshed(t)) { unasked.delete(t); return narrows(t); }
  $run.rule=2;kinds(t);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function kinds(t) {const $r=$run.rule,$t=$run.thing;try{
  unasked.add(t);
  const ps = parts(t); let K = kindOf.get(ps);
  if (K === undefined) { kindOf.set(ps, (K = { ps, own: gpu.reach !== undefined && ps.some((p) => p.third === true), models: null, of: [] })); if (!K.own) { if (reads(t).includes(false)) unlearnt.push(K); else learn(K, t, false); } else owns = true; }
  if (K.own) {$run.rule=2;return DRAWS ? its(t, K) : asksReach(t);}
  $run.rule=2;if (K.box === undefined) K.of.push(t); else reaches(t, K);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}


const itsBox = new Map();
const itsAsks = new Map();
function its(t, K, mesh) {const $r=$run.rule,$t=$run.thing;try{
  const one = mesh && !wideN.has(t), asks = one ? [mesh, false] : reads(t), all = [];
  const ms = []; for (let k = 0; k < asks.length; k += 2) if (asks[k + 1]) ms.push(asks[k], true); else all.push(gpu.mesh(asks[k], t));
  K.models ??= ms.length === 0 ? NOBOX : wrap.spans(t, ms, false);
  if (!one) { if (itsAsks.get(t)?.every((p, k) => p === all[k])) return; itsAsks.set(t, all); if (!reached.has(t) && !drawnLate.has(t)) drawnLate.set(t, false); }
  $run.rule=2;Promise.all([one ? NOBOX : K.models, ...all.map((p) => p.then(gpu.reach))]).then(([models, ...fars]) => {const $r=$run.rule,$t=$run.thing;try{
    if (itsAsks.get(t) === all) { itsAsks.delete(t); drawnLate.delete(t); reached.add(t); }
    if (shut || !lives(t)) return;
    if (parts(t) !== K.ps) {$run.rule=2;return meshed(t) && kinds(t);}
    $run.rule=2;if (one && wideN.has(t)) return its(t, K);
    const box = models.slice(); for (const r of fars) if (r !== null) for (let a = 0; a < 3; a++) { box[a] = Math.min(box[a], -r[a] / 2); box[3 + a] = Math.max(box[3 + a], r[a] / 2); }
    reaches(t, { box }); if (!wideN.has(t)) itsBox.delete(t); else if (one) its(t, K); else itsBox.set(t, box);;$run.rule=$r;
  }finally{$run.rule=$r;$run.thing=$t}}, nothing);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function learns(all = false) {const $r=$run.rule,$t=$run.thing;try{
  while ((all || learning === null) && unlearnt.length > 0) {$run.rule=$r;
    const K = unlearnt.shift(), t = K.asked ? undefined : K.of.find((c) => lives(c) && parts(c) === K.ps);
    if (t !== undefined) { if (!all) learning = K; learn(K, t, all); } else if (!K.asked) { kindOf.delete(K.ps); for (const c of K.of.splice(0)) if (lives(c) && parts(c) !== K.ps && meshed(c)) {$run.rule=2;kinds(c);;$run.rule=$r;};$run.rule=$r; }
  };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function learn(K, t, waits) {
  K.asked = true; K.waits = waits; spanning++;
  const all = kindOf, is = (box) => {const $r=$run.rule,$t=$run.thing;try{ if (shut) return; if (all === kindOf) spanning--; K.box = box; for (const c of K.of.splice(0)) if (lives(c)) { if (parts(c) === K.ps) reaches(c, K); else if (meshed(c)) {$run.rule=2;kinds(c);;$run.rule=$r;} told1(c); };$run.rule=$r; if (learning === K) { learning = null; learns(); } }finally{$run.rule=$r;$run.thing=$t}};
  wrap.spans(t, reads(t), waits).then(is, () => is(null));
}

const AB = new Float64Array(6);
function boxed1(b, sx, sy, sz) {
  AB[0] = AB[1] = AB[2] = Infinity; AB[3] = AB[4] = AB[5] = -Infinity;
  for (let o = 0; o < 12; o += 6) if (b[o] <= b[o + 3]) for (let k = 0; k < 3; k++) { const s = o === 6 || k === 1 ? sy : k === 0 ? sx : sz; AB[k] = Math.min(AB[k], b[o + k] * s); AB[3 + k] = Math.max(AB[3 + k], b[o + 3 + k] * s); }
  const gx = b.length > 12 && sx > 0 ? astray(sy / sx, b[12], b[14]) * sx : 0, gz = b.length > 12 && sz > 0 ? astray(sy / sz, b[13], b[15]) * sz : 0;
  AB[0] -= gx; AB[3] += gx; AB[2] -= gz; AB[5] += gz;
  return AB[0] <= AB[3];
}
function reaches(t, K) {
  const s = t.size;
  if (K.box === null || !boxed1(K.box, s.x, s.y, s.z)) return;
  const x = Math.max(-AB[0], AB[3]), y = Math.max(-AB[1], AB[4]), z = Math.max(-AB[2], AB[5]);
  farther(t, Math.sqrt(x * x + y * y + z * z), false, AB);
}

function farther(t, far, formed, box) {
  const past = far - reachOf(t);
  
  if (!formed && wideN.has(t)) {
    const j = slotOf(t);
    if (j >= 0 && dirty[j] === 0 && wants[j]?.is !== wrap.SOON) return;
  }
  if (past > REACH) return void widens(t, far, box);
  if (formed || slotOf(t) < 0) narrows(t);
  if (past > over) { over = past; standing++; if (!unmoved(t.physics?.body)) lying++; }
}

const OF = new Float64Array(6);
const vast = (t, sure) => { if (!sure && (!unmoved(t.physics?.body) || !(spanOf(t) > CUBE))) return false; const j = slotOf(t); return (j < 0 || ((wants[j] ?? null) === null && stoodAs[j] === undefined)) && meshed(t) && !squared(t); };
const unknown = (t) => {const $r=$run.rule,$t=$run.thing;try{ const K = kindOf.get(parts(t)); if (K === undefined) return false; if (K.own) { const asked = DRAWS || drawnLate.get(t); $run.rule=2;if (asked === false) late1(t); return !DRAWS && asked !== undefined; } if (K.box !== undefined) return false; if (!K.waits) learn(K, t, true); return true; }finally{$run.rule=$r;$run.thing=$t}};
function clearOf(t, ax, ay, az, bx, by, bz, r) {
  const box = itsBox.get(t) ?? kindOf.get(parts(t))?.box, s = t.size;
  if (!box || !boxed1(box, s.x, s.y, s.z) || !placed(t)) return false;
  turned(PL, 4, ax - PL[1], ay - PL[2], az - PL[3], true, OF, 0); turned(PL, 4, bx - ax, by - ay, bz - az, true, OF, 3);
  let t0 = 0, t1 = 1;
  for (let k = 0; k < 3; k++) {
    const lo = AB[k] - r - OF[k], hi = AB[3 + k] + r - OF[k], d = OF[3 + k];
    if (d === 0) { if (lo > 0 || hi < 0) return true; continue; }
    t0 = Math.max(t0, Math.min(lo / d, hi / d)); t1 = Math.min(t1, Math.max(lo / d, hi / d));
  }
  return t0 > t1;
}

export const clears = (t, ax, ay, az, bx, by, bz, r, ahead, sure) => vast(t, sure) && clearOf(t, ax, ay, az, bx, by, bz, r + (ahead ? CUBE : REACH));

function cleared(t, ax, ay, az, bx, by, bz, r) {
  if (!clearOf(t, ax, ay, az, bx, by, bz, r + CUBE)) return false;
  const b = t.physics?.body;
  if (b !== undefined || walled(t)) seated(t, b);
  return true;
}

function widely(i, space, x, y, z, r, found) {const $r=$run.rule,$t=$run.thing;try{
  const self = owner[i];
  let late = false;
  for (let q = 0, n = wideBy(space, x, y, z, x, y, z, r, WTHINGS); q < n; q++) {$run.rule=$r;
    const c = WTHINGS[q];
    if (c === self || c.passable || (c.at.parent !== null && rides(c, self)) || (rider[i] === 1 && rides(self, c))) continue;
    let j = slotOf(c);
    $run.rule=2;if (j > 0 && laid[j] === tick) { if (KIND[j] !== STATIC) continue; } else if (vast(c) && cleared(c, x, y, z, x, y, z, r)) continue; else { j = stands(c); if (j === -2) late = true; if (j < 0) continue; }
    found.push(j);;$run.rule=$r;
  };$run.rule=$r;
  return late;
}finally{$run.rule=$r;$run.thing=$t}}

let tended = -1, rested = 0, stepping = false;
own.stirs = stirs; own.bands = bands;
const AT = new Float64Array(7), PL = new Float64Array(11);

let going = [], prior = [];

const saidBy = [], sayers = [], saidAt = [];
const movesNow = (t) => { const j = slotOf(t); return j >= 0 && saidAt[j] === tick && saidBy[j] === t; };

function hears(i) {
  if (driven[i] === stepped) return;
  if (driven[i] !== stepped - 1) askedIn[i] = -1;
  driven[i] = stepped;
  going.push(i, PL[0], PL[1], PL[2], PL[3], PL[4], PL[5], PL[6], PL[7]);
}


const wandered = new Set(), loose = (b) => !b.physics.body.fixed && !b.physics.body.kinematic;

function looseBy(space, x, y, z, r) { let rim = null; for (const b of $intersectingAt($s2, [space, x, y, z, x, y, z, r], "size", "physics/body")) if (loose(b) && !b.passable) { const a = b.at; if (a.space === space && (a.x - x) ** 2 + (a.y - y) ** 2 + (a.z - z) ** 2 <= r * r) return b; rim ??= b; } return rim; }

const byIt = [];
let looseAt = -1, loosed = false, letAt = -Infinity;
function calms(i, a) {
  if (a.parent !== null || !(time.now - come[i] > own.rest.wait)) return false;
  const C = i * 4, x = a.x - calm[C + 1], y = a.y - calm[C + 2], z = a.z - calm[C + 3], d = x * x + y * y + z * z;
  
  return calm[C] === a.space && d > 0 && d < THROW * THROW;
}
function alone(i, t) {const $q=$run.rule,$t=$run.thing;let $r=$q;try{
  if (!(time.now - come[i] > own.rest.wait)) return false;
  
  if (letAt !== time.now && !(time.now - letAt > own.rest.wait)) return false;
  
  const L = i * 20, C = i * 4;
  const A = calm[C] === calm[C] ? calm : last, o = A === calm ? C : L;
  if (A[o + 1] !== A[o + 1]) { for (let k = 0; k < 4; k++) calm[C + k] = PL[k]; return true; }
  const on = PL[0] !== A[o] || PL[1] !== A[o + 1] || PL[2] !== A[o + 2] || PL[3] !== A[o + 3];
  if (on && looseAt !== tick) { looseAt = tick; loosed = false; for (const b of $havingAt($s3, "physics/body", "size")) {let $g1=$run.rule=$runs($run.thing=b);if (loose(b)) { loosed = true; {$run.rule=$r=$g1;break;} };};$run.rule=$r;$run.thing=$t; }
  const stays = on && loosed;
  
  
  const by = S.rad[i] + REACH + over;
  let w = byIt[i];
  if (w !== undefined && w !== null && lives(w) && w.physics?.body !== undefined && loose(w) && !w.passable && w.at.space === PL[0] && (w.at.x - PL[1]) ** 2 + (w.at.y - PL[2]) ** 2 + (w.at.z - PL[3]) ** 2 <= (stays ? by + THROW : by) ** 2) { come[i] = time.now; return false; }
  w = looseBy(PL[0], PL[1], PL[2], PL[3], by) ?? (seen(L) ? looseBy(last[L], last[L + 1], last[L + 2], last[L + 3], S.rad[i] + over) : null) ?? (stays ? looseBy(PL[0], PL[1], PL[2], PL[3], by + THROW) : null);
  byIt[i] = w;
  if (w !== null) { come[i] = time.now; return false; }
  if (stays) { for (let k = 0; k < 4; k++) calm[C + k] = PL[k]; return true; }
  if (on) wandered.add(t);
  if (letAt !== time.now) letAt = time.now;
  nearThing(t, i);
  walls.delete(t); lets(i);
  return true;
}finally{$run.rule=$q;$run.thing=$t}}


const bare = [], shed = [], passed = new Set();
let ridden = false;
function wallsHeard() {const $r=$run.rule,$t=$run.thing;try{
  
  for (const o of $goneAt($s4, "physics/wide")) {let $g2=$run.rule=$runs($run.thing=o); const t = rideOf.get(o); if (t === undefined) continue; rideOf.delete(o); if (wideN.has(t)) newly.add(t); };$run.rule=$r;$run.thing=$t;
  if (bare.length + shed.length + newly.size + passed.size === 0) return;
  
  while (shed.length !== 0) { const w = shed.pop(); if (w.at !== undefined) destroy(w); }
  while (bare.length !== 0) { const i = bare.pop(), t = owner[i]; if (i < top && t !== null && t !== undefined && t.at !== undefined && wall[i] !== 0 && (riders[i] === undefined || riders[i] === null)) { riders[i] = $spawnAt($s5, { at: [t, 0, 0, 0], "physics/wall": i + 1 }); toldAt[i] = tick + 1; } }
  for (const t of newly) { newly.delete(t); if (lives(t)) rides1(t, wideN.get(t)); }
  for (const t of passed) { passed.delete(t); if (t.at !== undefined && (t.passable ? !groupOf(t) || $within("physics/body" , t) || !stops(t) : !($within("physics/body" , t)) && !stops(t))) t["physics/none"] = true; }
}finally{$run.rule=$r;$run.thing=$t}}

function rooms(n) {
  if (n <= S.cap) return;
  let to = S.cap || 256;
  while (to < n) to *= 2;
  core.grow(S, core.BODY, to);
  core.grow(K, WIDES, to);
  S.cap = to;
  named();
  lengthens(0, to + 1);
}



function takes(Q, i) {
  const x = PL[4], y = PL[5], z = PL[6], w = PL[7], l = 1 / (Math.sqrt(x * x + y * y + z * z + w * w) || 1), i4 = i * 4;
  Q[i4] = x * l; Q[i4 + 1] = y * l; Q[i4 + 2] = z * l; Q[i4 + 3] = w * l;
}
function turns() {
  const rx = PL[8], ry = PL[9], rz = PL[10], c1 = Math.cos(rx * 0.5), s1 = Math.sin(rx * 0.5), c2 = Math.cos(ry * 0.5), s2 = Math.sin(ry * 0.5), c3 = Math.cos(rz * 0.5), s3 = Math.sin(rz * 0.5);
  PL[4] = s1 * c2 * c3 + c1 * s2 * s3; PL[5] = c1 * s2 * c3 - s1 * c2 * s3; PL[6] = c1 * c2 * s3 - s1 * s2 * c3; PL[7] = c1 * c2 * c3 + s1 * s2 * s3;
}

function halts(i3) { const V = S.v, W = S.w; V[i3] = V[i3 + 1] = V[i3 + 2] = W[i3] = W[i3 + 1] = W[i3 + 2] = 0; }

function unweighs(i) { S.im[i] = 0; S.ii.fill(0, i * 6, i * 6 + 6); }
function weighs(i) { S.im[i] = inert[i * 7]; for (let k = 0; k < 6; k++) S.ii[i * 6 + k] = inert[i * 7 + k + 1]; }
function rouse(t) {
  const P = t.physics, b = P === undefined ? undefined : P.body;
  if (b === undefined || b.fixed || t.passable || P.awake !== undefined) return;
  t.physics.awake = {};
  if (b.asleep) b.asleep = false;
  if (t.velocity === undefined) t.velocity = [0, 0, 0];
  if (t.rotation === undefined) t.rotation = [0, 0, 0];
}



function owed(t) { const P = t != null ? t.physics : undefined, b = P !== undefined ? P.body : undefined; return b !== undefined && !b.fixed && !t.passable && P.awake === undefined && (!b.asleep || b.kinematic); }

function hasBody(t) { return t.physics?.body !== undefined; }


function spun(t) {
  const r = t.rotation;
  if (r === undefined) { PL[4] = PL[5] = PL[6] = PL[8] = PL[9] = PL[10] = 0; PL[7] = 1; }
  else if (!($within("physics/body" , t)) || t.physics.body.fixed || t.physics.body.kinematic) { PL[8] = r.x; PL[9] = r.y; PL[10] = r.z; turns(); }
  else { PL[4] = r.qx; PL[5] = r.qy; PL[6] = r.qz; PL[7] = r.qw; PL[8] = NaN; }
}

const seen = (L) => last[L + 1] === last[L + 1];
const unturned = (L) => PL[4] === last[L + 16] && PL[5] === last[L + 17] && PL[6] === last[L + 18] && PL[7] === last[L + 19];
const stood = (L) => PL[0] === last[L] && PL[1] === last[L + 1] && PL[2] === last[L + 2] && PL[3] === last[L + 3] && unturned(L);
function stirred(t) {
  const P = t != null ? t.physics : undefined, b = P !== undefined ? P.body : undefined;
  if (b === undefined || b.fixed) return false;
  const i = slotOf(t), L = i * 20, now = -3 - stepped;
  if (i >= 0 && askedIn[i] === now) return false;
  if (t.velocity !== undefined && (t.velocity.x !== 0 || t.velocity.y !== 0 || t.velocity.z !== 0)) return true;
  if (i < 0 || !seen(L)) return false;
  return (placed(t) && !stood(L)) || dirty[i] === 3 || ((askedIn[i] = now), false);
}





const lain = [], taking = new Map(); let LN = new F64(512);

function grown(b, x, y, z) { if (x < b[0]) b[0] = x; if (x > b[3]) b[3] = x; if (y < b[1]) b[1] = y; if (y > b[4]) b[4] = y; if (z < b[2]) b[2] = z; if (z > b[5]) b[5] = z; }
function takesIn() {
  for (let q = 0; q < lain.length; q++) {
    const t = lain[q], o = q * 8, is = LN[o + 7];
    if (is === 4) { standing++; lying++; continue; }
    const half = 0.5 * Math.sqrt(LN[o + 4] * LN[o + 4] + LN[o + 5] * LN[o + 5] + LN[o + 6] * LN[o + 6]), w = wideN.size === 0 ? undefined : wideN.get(t), r = w !== undefined ? w.r : half + over, reach = half + REACH + over, rides1 = (is & 2) !== 0;
    const seeks = (is & 1) !== 0 && (!rides1 || placed(t));
    const sp = LN[o], ax = LN[o + 1], ay = LN[o + 2], az = LN[o + 3];
    if (seeks && !rides1) { PL[0] = sp; PL[1] = ax; PL[2] = ay; PL[3] = az; }
    if (r > CELL) { nears(sp, ax, ay, az, r, (is & 8) !== 0); if (seeks) walls1(PL[0], PL[1], PL[2], PL[3], reach); continue; }
    let cells = taking.get(sp); if (cells === undefined) taking.set(sp, (cells = new Map()));
    const key = (Math.floor(ax / CELL) & 0x1fffff) * 2097152 + (Math.floor(az / CELL) & 0x1fffff);
    let c = cells.get(key);
    if (c === undefined) cells.set(key, (c = { sp, at: [], r: 0, reach: -1, b: [ax, ay, az, ax, ay, az], u: null, hard: true }));
    c.at.push(ax, ay, az, r); if (r > c.r) c.r = r; if ((is & 8) === 0) c.hard = false;
    grown(c.b, ax, ay, az);
    if (seeks && PL[0] !== sp) walls1(PL[0], PL[1], PL[2], PL[3], reach);
    else if (seeks) {
      if (reach > c.reach) c.reach = reach;
      if (c.u === null) c.u = [PL[1], PL[2], PL[3], PL[1], PL[2], PL[3]]; else grown(c.u, PL[1], PL[2], PL[3]);
    }
  }
  lain.length = 0;
  for (const cells of taking.values()) for (const c of cells.values()) {
    if (!c.hard) settled++;
    const b = c.b, u = c.u, cx = (b[0] + b[3]) / 2, cy = (b[1] + b[4]) / 2, cz = (b[2] + b[5]) / 2, hx = (b[3] - b[0]) / 2, hy = (b[4] - b[1]) / 2, hz = (b[5] - b[2]) / 2, half = Math.sqrt(hx * hx + hy * hy + hz * hz);
    for (let n = 0; n < nmv; n++) {
      const m = mv[n], m3 = m * 3, dx = X[m3] - cx, dy = X[m3 + 1] - cy, dz = X[m3 + 2] - cz, d = RAD[m] + half + c.r + 2 * REACH + over;
      if (SP[m] !== c.sp || askedIn[m] < 0 || (c.hard && KIND[m] === KINEMATIC) || dx * dx + dy * dy + dz * dz > d * d) continue;
      for (let a = 0; a < c.at.length; a += 4) { const ex = X[m3] - c.at[a], ey = X[m3 + 1] - c.at[a + 1], ez = X[m3 + 2] - c.at[a + 2], e = RAD[m] + c.at[a + 3] + 2 * REACH + over; if (ex * ex + ey * ey + ez * ez <= e * e) { askedIn[m] = -1; break; } }
    }
    if (u !== null) walls1(c.sp, (u[0] + u[3]) / 2, (u[1] + u[4]) / 2, (u[2] + u[5]) / 2, c.reach + Math.sqrt((u[3] - u[0]) ** 2 + (u[4] - u[1]) ** 2 + (u[5] - u[2]) ** 2) / 2);
  }
  taking.clear();
}
const walls1 = (space, x, y, z, r) => {const $r=$run.rule,$t=$run.thing;try{ for (const c of $intersectingAt($s6, [space, x, y, z, x, y, z, r], "size", { not: "physics/none" })) {let $g3=$run.rule=$runs($run.thing=c);if (!($within("physics/body" , c)) && !c.passable && walled(c)) seated(c, undefined);;};$run.rule=$r;$run.thing=$t; }finally{$run.rule=$r;$run.thing=$t}};
function awakes(t) { if (hasAuthority(t)) rouse(t); else waits.push(t); }

const tookIn = new Set();
function looked(L) { for (let k = 0; k < 4; k++) { last[L + k] = PL[k]; last[L + 16 + k] = PL[4 + k]; } for (let k = 0; k < 3; k++) last[L + 4 + k] = PL[8 + k]; }

function placed(t) {
  const a = t.at;
  if (a === undefined) return false;
  if (a.parent === null) { spun(t); PL[0] = a.space; PL[1] = a.x; PL[2] = a.y; PL[3] = a.z; return true; }
  if (!worldPosition(t, AT)) return false;
  PL[0] = AT[0]; PL[1] = AT[1]; PL[2] = AT[2]; PL[3] = AT[3]; PL[8] = AT[5]; PL[9] = AT[4]; PL[10] = AT[6]; turns(); PL[8] = NaN;
  return true;
}
function reachOf(t) { const x = t.size.x, y = t.size.y, z = t.size.z; return 0.5 * Math.sqrt(x * x + y * y + z * z); }
function lets(i) {
  sunk(i); LF[i] = 0; owner[i] = null; free.push(i + 1); wrapped[i] = null; sized[i] = null; stoodAs[i] = undefined; wants[i] = splits[i] = null; ins[i] = undefined; wall[i] = 0; off[i * 3] = off[i * 3 + 1] = off[i * 3 + 2] = 0; S.lv[i] = S.home[i] = 0;
  if (riders[i] !== undefined && riders[i] !== null) { shed.push(riders[i]); riders[i] = null; }
  if (hulls) hulls.free(i);
  if (S.shape[i] === 4) { if (landCode) landCode.unbears(i); S.shape[i] = 2; }
}


const across = (L) => Math.sqrt(last[L + 7] * last[L + 7] + last[L + 8] * last[L + 8] + last[L + 9] * last[L + 9]);
function lain2(t) { const j = slotOf(t); return j >= 0 && moves[j] >= since[j] && t.physics !== undefined && t.physics.body !== undefined && !t.physics.body.kinematic; }


function stir(i, kind = 0) {
  const L = i * 20, e = wideN.get(owner[i]);
  if (seen(L)) stirs.push(last[L], last[L + 1], last[L + 2], last[L + 3], (e !== undefined ? e.r : 0.5 * across(L) + over) + 0.05, kind);
}
function falls(i) { if (stepping) stir(i); lets(i); }

function resized(t, i) {
  const L = i * 20, s = t.size; if (!seen(L) || !(last[L + 7] > 0) || (s.x === last[L + 7] && s.y === last[L + 8] && s.z === last[L + 9]) || (t.physics?.body !== undefined && t.physics.awake !== undefined)) return;
  const r = reachOf(t) + over; stir(i); stirs.push(last[L], last[L + 1], last[L + 2], last[L + 3], r + 0.05, 0); nears(last[L], last[L + 1], last[L + 2], last[L + 3], Math.max(r, 0.5 * across(L) + over)); last[L + 7] = -last[L + 7];
}

function put(t, lone) {
  const b = t != null && t.physics !== undefined ? t.physics.body : undefined;
  if (b === undefined) return;
  if (!b.fixed) { if (stirred(t)) { if (slotIs(b.id - 1, t)) stir(b.id - 1); awakes(t); } return; }
  if (t.size !== undefined) lies(t, lone, b.id - 1, reachOf(t));
  else if (tookIn.size === 0 || !tookIn.has(t)) standing++;
}
function lies(t, lone, i, h) {
  if (tookIn.size !== 0 && tookIn.has(t)) return;
  const j = slotIs(i, t) ? i : -1, L = j * 20, e = wideN.size === 0 ? undefined : wideN.get(t), r = e !== undefined ? e.r : h + over, is = lone || placed(t);
  if (j > 0 && seen(L)) { if (lone && PL[1] === last[L + 1] && PL[2] === last[L + 2] && PL[3] === last[L + 3]) spun(t); if (is && stood(L)) return; if (is && !lone) { if (!alone(j, t)) { wall[j] = 1; hears(j); } return; } stir(j); nears(last[L], last[L + 1], last[L + 2], last[L + 3], r, true); }
  if (is) nears(PL[0], PL[1], PL[2], PL[3], r, true); else standing++;
}

function walled(t) {
  const id = walls.get(t);
  return (id !== undefined && owner[id - 1] === t) || stops(t);
}

function unwalls(t) {
  const id = walls.get(t);
  if (id === undefined || t.physics?.body !== undefined || stops(t)) return;
  walls.delete(t);
  if (owner[id - 1] === t) { nearThing(t, id - 1); falls(id - 1); }
}
function slot() {
  if (free.length) return free.pop();
  if (top === 0) top = 1;
  rooms(top + 1);
  return ++top;
}
function seated(t, b) {
  let id = b === undefined ? walls.get(t) ?? 0 : b.id;
  if (id !== 0 && id <= top && owner[id - 1] === t) return id;
  id = slot();
  const i = id - 1;
  if (b === undefined) { walls.set(t, id); wall[i] = 1; if (ridden) bare.push(i); } else b.id = id;
  if (!bodied.has(t)) bodied.set(t, tick);
  
  S.kind[i] = 0;
  owner[i] = t; since[i] = tick; come[i] = time.now; went[i] = beat[i] = fared[i] = 0; calm[i * 4] = NaN; fresh[i] = 1; mine[i] = 1; dirty[i] = 1; askedIn[i] = -1; toldAt[i] = 0; wsum[i] = -1; bsum[i] = last[i * 20 + 1] = last[i * 20 + 10] = last[i * 20 + 13] = NaN; woken[i] = -1; quiet[i] = 0; homed[i] = own.homes;
  return id;
}



function grounds() {
  landKnown = true;
  S.land = landCode.parts; S.triRay = landCode.ray; S.triBetween = landCode.between; S.triRound = landCode.roundOf;
  landCode.begins(landG); landG = landCode.G; for (let j = 1; j < top; j++) if (wrapped[j]?.tris) dirty[j] = 1;
  lands();
}

function lands() { landSaid = SAID.cell; standing++; ground = own.ground = null; if (landCode.sets()) ground = own.ground = landCode; else landSeen = false; }

function finds() {
  for (const r of riders) if (r) shed.push(r);
  for (const e of wideN.values()) sheds(e);
  S = core.S;
  anew = began !== null; began = OVER; OVER.core = S; OVER.solids = wrap.W; OVER.floats = floaters; OVER.own = own; OVER.WIDES = WIDES; OVER.JWIDES = JWIDES;
  if (hulls) (OVER.hulls = hulls.H).top = hulls.H.free.length = 0;
  if (joined) OVER.joints = joined.J;
  core.fresh();
  core.grow(K, WIDES, 0, null); core.grow(K, JWIDES, 64, null);
  named();
  top = tick = jtop = over = LH = stepped = wets = nmv = anews = spanning = floaters.n = 0; spared = -1; landKnown = false; learning = null; listed = false; kindOf = new WeakMap();
  for (let k = 0; k < sayers.length; k++) { const t = saidBy[sayers[k]]; if (t != null && lives(t)) $drop(t, "physics/moving"); }
  tookIn.clear(); for (const l of [nearby, owner, jowner, links, free, jfree, wrapped, sized, reshapes, wants, stoodAs, splits, riders, unlearnt, anew1, stirs, bands, waits, bare, lain, ins, goersIn, inGoers, inOne, going, prior, saidBy, sayers, saidAt, byIt]) l.length = 0;
  for (const all of [unheld, unplaced, unasked, met, wandered, shapes, wasHome, itsBox, itsAsks, drawnLate, reached, wholes, changes, walls, wideN, newly, arrived, bodied]) all.clear();
  if (!ridden) ears[0].wake?.();
}
const slotIs = (j, t) => j > 0 && j < top && owner[j] === t;
function slotOf(t) { const j = (t != null && $within("physics/body" , t) && t.physics !== undefined && t.physics.body !== undefined ? t.physics.body.id : walls.get(t) ?? 0) - 1; return slotIs(j, t) ? j : -1; }

let remades = 0, parted = false;
function remade(t, made) {
  if (t == null) return;
  const had = shapes.delete(t), j = slotOf(t); if (wrap.forgets(t) && lives(t) && meshed(t)) { unasked.add(t); unnears(t); } if (made && !had && j <= 0 && !parted) return;
  if (t.physics === undefined || t.physics.piece === undefined) remades++; if (j > 0) { if (stoodAs[j] !== undefined) { wasHome.add(t); if (stoodAs[j] === null) stoodAs[j] = undefined; } dirty[j] = 1; wants[j] = null; if (stepping) reshapes.push(j, stoodAs[j]); else nearThing(t, j); }
}
on("mesh", (mesh, of) => {const $r=$run.rule,$t=$run.thing;try{
  if (!of) return;
  if (began && S.cap >= top && of.at !== undefined) { remade(of, true); if (owns) { const K = kindOf.get(parts(of)); $run.rule=2;if (K?.own && DRAWS) its(of, K, mesh);;$run.rule=$r; } }
  else if (of.size !== undefined && of.x !== undefined && ground !== null) ground.again(mesh, of);
}finally{$run.rule=$r;$run.thing=$t}});


const NEWS = new Float64Array(7);
const boxes = (c, box) => { box[0] = c.at.space; box[1] = c.at.x; box[2] = c.at.y; box[3] = c.at.z; box[4] = c.size.x * 0.5; box[5] = c.size.y * 0.5; box[6] = c.size.z * 0.5; };
function listHeard(c) {
  let box = changes.get(c);
  if (box === undefined) { changes.set(c, (box = new Float64Array(8))); boxes(c, box); }
  box[7] = ground.news(c, box[7], NEWS);
  if (landSeen && NEWS[4] >= 0) dug(NEWS);
}
function landHeard(c) {
  let box = changes.get(c);
  if (box === undefined) changes.set(c, (box = new Float64Array(7))); else if (landSeen) dug(box);
  boxes(c, box);
  if (landSeen) dug(box);
}
function landEnded(c) { const box = changes.get(c); if (box === undefined) return false; changes.delete(c); dug(box); return true; }

function dug(box) {
  const space = box[0], x = box[1], y = box[2], z = box[3], hx = box[4], hy = box[5], hz = box[6];
  ground.changed(space, x - hx, y - hy, z - hz, x + hx, y + hy, z + hz);
  nears(space, x, y, z, Math.hypot(hx, hy, hz), true);
}









const fineOf = (sx, sy, sz) => { const long = sx > sy ? (sx > sz ? sx : sz) : sy > sz ? sy : sz; return long > 8 ? 64 : long > 4 ? 48 : 32; };
function reads(t) {
  const ps = parts(t), asks = []; if (bodies.people?.(t) === true) return asks;
  for (let k = 0; k < ps.length; k++) { const p = ps[k]; if (p.vertexCount === undefined && p.property !== "physics/piece") asks.push(p.mesh ?? p.model, p.model !== undefined); }
  return asks;
}
const wasHome = new Set();
function wraps(t, j, most) {
  const sx = t.size.x, sy = t.size.y, sz = t.size.z, fine = fineOf(sx, sy, sz), asks = reads(t);
  if (asks.length === 0) { wants[j] = null; stoodAs[j] = undefined; return null; }
  const had = wants[j] ?? null;
  let job = had ?? shapes.get(t) ?? null;
  if (job === null || !wrap.drawn(job, asks, most)) job = wrap.wraps(asks, t, fine, sx, sy, sz, most);
  else if (job.is !== wrap.SOON && !wrap.fits(job, fine, sx, sy, sz)) { wasHome.add(t); if (job.is !== wrap.BAD) stoodAs[j] = job.is?.tris === undefined ? job.is : undefined; job = wrap.wraps(asks, t, fine, sx, sy, sz, most); }
  wants[j] = job; shapes.set(t, job);
  if (job.is === wrap.BAD) stoodAs[j] ??= wrap.BOX; else if (job.is !== wrap.SOON) { stoodAs[j] = job.is; if (job.is !== null) wasHome.add(t); } else if (job !== had) job.slots.push(j);
  const is = stoodAs[j];
  
  return is === undefined ? (squared(t) ? null : WORKED) : is === wrap.BOX ? null : is === null ? NONE : is;
}

function floated(j, space, ax, ay, az, wide) {
  const x = Math.fround(ax), z = Math.fround(az); let k = FK[j] - 1;
  if (k < 0) {
    k = ($z(floaters.n += $adds(1)) - 1); FK[j] = k + 1;
    lengthens(4 * (k + 1), 0);
    if (2 * (k + 1) > BX.length) { const b = new Float64Array(4 * (k + 1)); b.set(BX); BX = b; }
    liquidFloats[4 * k + 3] = j + 1; liquidFloats[4 * k] = NaN;
  }
  BX[2 * k] = ay; BX[2 * k + 1] = wide;
  if (liquidFloats[4 * k] !== x || liquidFloats[4 * k + 1] !== z || liquidFloats[4 * k + 2] !== space) { liquidFloats[4 * k] = x; liquidFloats[4 * k + 1] = z; liquidFloats[4 * k + 2] = space; $z(floaters.rows += $adds(1)); gpu.writeBuffer(liquidFloats, 4 * k, 4); }
}
function sunk(j) {
  const k = FK[j] - 1, n = floaters.n - 1; if (k < 0) return;
  if (k !== n) { liquidFloats.copyWithin(4 * k, 4 * n, 4 * n + 4); BX[2 * k] = BX[2 * n]; BX[2 * k + 1] = BX[2 * n + 1]; FK[liquidFloats[4 * k + 3] - 1] = k + 1; gpu.writeBuffer(liquidFloats, 4 * k, 4); }
  floaters.n = n; FK[j] = 0; liquidLifts[j + 1] = 0; gpu.writeBuffer(liquidLifts, j + 1, 1);
}

const DAT = [0, 0, 0, 0], DSZ = [0, 0, 0];
floaters.lifted = (high) => {
  for (let k = 0, o = 0; k < floaters.n; k++, o += 4) {
    const wide = BX[2 * k + 1]; DAT[0] = liquidFloats[o + 2]; DAT[1] = liquidFloats[o]; DAT[2] = BX[2 * k] + LF[liquidFloats[o + 3] - 1]; DAT[3] = liquidFloats[o + 1];
    DSZ[0] = DSZ[2] = wide; DSZ[1] = wide + 4 * high; gpu.dirty(liquidLifts, DAT, DSZ);
  }
  gpu.writeBuffer(liquidLifts, 0, 1);
};




function lifts(j, dt) {
  const lq = own.liquid, j3 = j * 3, L = j * 20;
  if (seen(L)) floated(j, last[L], last[L + 1], last[L + 2], last[L + 3], across(L));
  let up = 0, fast = 0;
  if (lq !== null && lq.lift !== null && seen(L)) {
    up = lq.lift(last[L], last[L + 1], last[L + 2], last[L + 3]);
    if (dt > 0) { if (LA[j] === tick - 1 && LS > 0) fast = (up - LP[j]) / LS; LP[j] = up; LA[j] = tick; }
    const far = Math.abs(up);
    if (far > LH) { over += far - LH; LH = far; standing++; lying++; }
  }
  S.x[j3 + 1] += up - LF[j]; LF[j] = up;
  if (dt > 0) { S.v[j3 + 1] += fast; S.lv[j] = fast; }
}

const aside = (j) => off[j * 3] !== 0 || off[j * 3 + 1] !== 0 || off[j * 3 + 2] !== 0;

function shifts(j, x, y, z) { const X = S.x, j3 = j * 3; turned(S.q, j * 4, x, y, z, false, QT, 4); X[j3] += QT[4]; X[j3 + 1] += QT[5]; X[j3 + 2] += QT[6]; }


const MID = new Float64Array(3);
function middle(i, q, at, out, o) { const i3 = i * 3; if (aside(i)) turned(q, at, off[i3], off[i3 + 1], off[i3 + 2], false, out, o); else out[o] = out[o + 1] = out[o + 2] = -0; out[o + 1] += LF[i]; }
function sets(j) {
  const j3 = j * 3;
  X[j3] = PL[1]; X[j3 + 1] = PL[2]; X[j3 + 2] = PL[3]; LF[j] = 0;
  if (aside(j)) shifts(j, off[j3], off[j3 + 1], off[j3 + 2]);
}
function poses(j) { takes(S.q, j); sets(j); }

function backs(j) { const L = j * 20; for (let a = 0; a < 4; a++) { PL[a] = last[L + a]; PL[4 + a] = last[L + 16 + a]; } poses(j); }






on("kind", (t) => {
  if (!t) return;
  own.clock ??= () => performance.now();
  unwalls(t);
  const j = !began || S.cap < top || t.size === undefined ? -1 : slotOf(t), b = t.physics?.body, job = j < 0 ? null : wants[j];
  unnears(t);
  if (began) comes(t, true);
  if (j < 0) return;
  if (b !== undefined && b.shape !== "mesh") { if (off[j * 3 + 1] !== t.size.y / 2 - feet(t)) reforms(t, j); }
  else if (!job ? reads(t).length !== 0 : !wrap.drawn(job, reads(t), job.most)) remade(t);
  else if (job) wrap.stands(job, t).then((is) => { if (!shut && !is && owner[j] === t && wants[j] === job) remade(t); }, nothing);
});

const FB = new Float64Array(6);
function cornered(all, x, y, z) {
  FB[0] = FB[1] = FB[2] = Infinity; FB[3] = FB[4] = FB[5] = -Infinity;
  for (const c of all) for (let i = 0; i < c.length; i += 3) for (let k = 0; k < 3; k++) { const v = c[i + k]; if (v < FB[k]) FB[k] = v; if (v > FB[3 + k]) FB[3 + k] = v; }
  if (!(FB[0] <= FB[3])) return null;
  FB[0] += x; FB[1] += y; FB[2] += z; FB[3] += x; FB[4] += y; FB[5] += z;
  return FB;
}

function hulled(j, is, sx, sy, sz, aside) {
  const all = [], x = aside ? is.x : -0, y = aside ? is.y : -0, z = aside ? is.z : -0;
  for (let n = 0, last = -1; n < is.parts.length; n++) {
    const v = is.parts[n].verts, corners = new Float64Array(v.length);
    for (let i = 0; i < v.length; i += 3) { corners[i] = (v[i] + x) * sx; corners[i + 1] = (v[i + 1] + y) * sy; corners[i + 2] = (v[i + 2] + z) * sz; }
    if ((last = hulls.lay(j, corners, is.parts[n].faces, last)) < 0) return null;
    all.push(corners);
  }
  return all;
}


const cut = [];
function cuts() {
  for (const j of landCode.CUTS) {
    const t = owner[j], b = t?.physics?.body;
    if (b === undefined || !b.kinematic || b.fixed || S.shape[j] !== 4 || S.hull[j] !== 0 || !(b.force > 0)) continue;
    const sx = t.size.x, sy = t.size.y, sz = t.size.z, fine = fineOf(sx, sy, sz), asks = reads(t), had = cut[j];
    if (asks.length === 0) continue;
    let job = had?.t === t ? had.job : undefined;
    if (job === undefined || !wrap.drawn(job, asks, b.parts) || (job.is !== wrap.SOON && !wrap.fits(job, fine, sx, sy, sz))) cut[j] = { t, job: (job = wrap.wraps(asks, t, fine, sx, sy, sz, b.parts)) };
    const is = job.is;
    if (is === wrap.SOON || is === null || is.parts === undefined || !(hulls || asksHull())) continue;
    if (hulled(j, is, sx, sy, sz, true) === null) hulls.free(j);
  }
  landCode.CUTS.length = 0;
}
const heavy = (t, b) => (b.mass > 0 ? b.mass : -(DENSE[t.matter] || 0));
const reweighs = (t) => { const b = t.physics?.body, id = b?.id; if (owner[id - 1] === t && weight[id - 1] !== heavy(t, b)) reforms(t, id - 1); };
const reforms = (t, j) => { dirty[j] = 1; if (t.physics !== undefined && t.physics.awake === undefined) awakes(t); };
function formed(t, b, j, kind) {const $r=$run.rule,$t=$run.thing;try{ const L = j * 20; $run.rule=2;return dirty[j] !== 1 && t.size.x === last[L + 7] && t.size.y === last[L + 8] && t.size.z === last[L + 9] ? stays1(j) : forms(t, b, j, kind); }finally{$run.rule=$r;$run.thing=$t}}
const stays1 = (j) => (dirty[j] === 0 ? (wall[j] === 2 ? 0 : 1) : dirty[j] === 2 ? 4 : dirty[j] === 3 ? 5 : 3);
const runs = (j3, belt) => { S.surf[j3] = belt.x; S.surf[j3 + 1] = belt.y; S.surf[j3 + 2] = belt.z; if (belt.x !== 0 || belt.y !== 0 || belt.z !== 0) S.belts = true; };

const wholeOf = (b) => (b.shape === "mesh" ? 0 : b.shape.length) + (b.fixed ? 8 : 0) + (b.kinematic ? 16 : 0) + (b.upright ? 32 : 0) + (b.afloat ? 64 : 0) + (b.layer << 7) + (b.parts << 12);
const numbers = (b) => { const r = Math.fround; return wholeOf(b) + b.mask * 7.37e-7 + r(b.mass) * 8.41 + r(b.force) * 9.43 + r(b.friction) * 10.47 + r(b.restitution) * 11.53 + r(b.linearDamping) * 12.59 + r(b.angularDamping) * 13.61 + r(b.toughness) * 14.67 + r(b.rolling) * 15.71; };
function forms(t, b, j, kind) {const $r=$run.rule,$t=$run.thing;try{
  const L = j * 20, sx = t.size.x, sy = t.size.y, sz = t.size.z; resized(t, j);
  const piece = b === undefined ? undefined : t.physics.piece, stays = unmoved(b);
  if (b === undefined) b = WALL;
  const j3 = j * 3, belt = b.surfaceVelocity ?? WALL.surfaceVelocity;
  const solid = piece !== undefined;
  
  
  let cell = null, late = false;
  if (solid) {
    if (!asksHull()) return 3;
    parted = true;
    const root = rootOf(t, piece, 3, j);
    if (root === LATE) cell = faced(piece);
    else { worded(piece); scatters(t); cell = root === null ? null : breaks.pieceSolid(root, BS, BC, BN, SC); }
    late = root === LATE && cell === null;
    if (cell === null && !late) { if (rotten.indexOf(t) < 0) rotten.push(t); return 0; }
    
    $run.rule=2;const f = root === LATE ? piece.faces : breaks.pieceFaces(root, BS, BC, BN, SC), was = piece.faces;
    let same = was.length === f.length;
    for (let k = 0; same && k < f.length; k++) same = was[k] === Math.fround(f[k]);
    if (!same) piece.faces = f;
    
    const held = root === LATE ? undefined : wholes.get(t);
    if (held !== undefined) if (piece.root === 3) held.cells = null; else wholes.delete(t);;$run.rule=$r;
  }
  
  
  let about = null, tri = null, fb = null;
  const ox = off[j3], oy = off[j3 + 1], oz = off[j3 + 2];
  
  
  $run.rule=2;if (!solid && b.shape === "mesh" && sz !== 0) {
    const most = stays ? -1 : b.parts;
    if (most < 0 && vast(t) && unknown(t)) late = true;
    else about = wraps(t, j, most);
    if (about !== null && about !== NONE) { asksHull(); if (most < 0) asksLand(); }
    if (about === WORKED) {
      const p = wrap.plain(t, reads(t));
      if (p.s === undefined && p.slots.indexOf(j) < 0) p.slots.push(j);
      const r = !p.s || !hulls ? null : p.r !== undefined && p.r.is === wrap.SOON ? p.r : (p.r = wrap.rough(p.s, sx, sy, sz, most < 0));
      
      if (r !== null && r.is === wrap.SOON && r.slots.indexOf(j) < 0) r.slots.push(j);
      about = r === null ? null : wrap.meets(r); late = about === null; if (about === wrap.BOX) about = null;
    }
  }
  
  if (b === WALL) wall[j] = about === NONE ? 2 : 1;
  if (about === NONE) { about = null; if (b === WALL) { last[L + 7] = sx; last[L + 8] = sy; last[L + 9] = sz; dirty[j] = 0; return 0; } }
  
  if (about !== null && about.tris !== undefined) { if (!landKnown) return 3; tri = wrap.placed(about, sx, sy, sz); }
  else if (!hulls && about !== null) return asksHull(), 3;
  if (tri === null && S.shape[j] === 4 && landCode) landCode.unbears(j);
  if (tri !== null) {
    if (S.hull[j] !== 0) hulls.free(j);
    shaped(j, 4, sx, sy, sz, b);
    S.rad[j] = tri.far; landCode.bears(j, tri); fb = tri.box;
    sized[j] = null; off[j3] = off[j3 + 1] = off[j3 + 2] = 0;
  } else if (about !== null) {
    shaped(j, 3, sx, sy, sz, b);
    const all = hulled(j, about, sx, sy, sz, false);
    if (all === null) about = null; else { sized[j] = all; off[j3] = about.x * sx; off[j3 + 1] = about.y * sy; off[j3 + 2] = about.z * sz; fb = cornered(all, off[j3], off[j3 + 1], off[j3 + 2]); }
  }
  if (about === null) {
    
    sized[j] = null; off[j3] = off[j3 + 2] = 0; off[j3 + 1] = solid || (b.shape === "mesh" && !late) ? 0 : sy / 2 - feet(t);
    if (cell === null && S.hull[j] !== 0) hulls.free(j);
    let x = sx, y = sy, z = sz;
    
    const of = late && !solid && stays ? itsBox.get(t) ?? kindOf.get(parts(t))?.box ?? null : null;
    if (of !== null && boxed1(of, sx, sy, sz)) { x = AB[3] - AB[0]; y = AB[4] - AB[1]; z = AB[5] - AB[2]; for (let k = 0; k < 3; k++) off[j3 + k] = (AB[k] + AB[3 + k]) / 2; }
    shaped(j, solid && !late ? 3 : b.shape === "ball" ? 0 : b.shape === "capsule" ? 1 : 2, x, y, z, b);
    if (S.shape[j] !== 3) { const E = S.ext, hx = E[j3], hy = S.shape[j] === 1 ? E[j3 + 1] + hx : E[j3 + 1], hz = E[j3 + 2]; FB[0] = off[j3] - hx; FB[1] = off[j3 + 1] - hy; FB[2] = off[j3 + 2] - hz; FB[3] = off[j3] + hx; FB[4] = off[j3 + 1] + hy; FB[5] = off[j3 + 2] + hz; fb = FB; }
  }
  
  
  if (stoodAs[j] === undefined || wants[j]?.is !== wrap.SOON) farther(t, Math.sqrt(off[j3] * off[j3] + off[j3 + 1] * off[j3 + 1] + off[j3 + 2] * off[j3 + 2]) + S.rad[j], true, fb);
  
  if (wrapped[j] !== about && links[j] !== undefined && links[j] !== null) for (let n = 0; n < links[j].length; n++) jdirty[links[j][n]] = 1;
  wrapped[j] = about;
  if (cell !== null) for (let n = 0, last = -1; n < cell.parts.length; n++) last = hulls.lay(j, cell.parts[n].verts, cell.parts[n].faces, last);
  if (tri !== null && b.toughness > 0) rootOf(t, undefined, 3, j);
  runs(j3, belt);
  afl[j] = b.afloat ? 1 : 0; if (afl[j] === 0) sunk(j);
  if (afl[j] === 0 && LF[j] !== 0) { S.x[j3 + 1] -= LF[j]; LF[j] = 0; S.v[j3 + 1] -= S.lv[j]; S.lv[j] = 0; }
  weight[j] = heavy(t, b); tough[j] = b.kinematic ? 0 : b.toughness; if (tough[j] > 0) asksHull(); S.bear[j] = b.kinematic ? b.force : 0;
  deep[j] = depth(piece);
  S.kind[j] = 3; heft[j] = core.massOf(j, weight[j]); inert[j * 7] = S.im[j]; for (let k = 0; k < 6; k++) inert[j * 7 + k + 1] = S.ii[j * 6 + k];
  S.kind[j] = kind; if (kind !== 3) unweighs(j);
  
  if (fresh[j] === 1) { fresh[j] = 0; S.born[j] = 1; S.quiet[j] = 0; S.rest[j] = 0; S.mean.fill(0, j * 6, j * 6 + 6); S.gained.fill(0, j * 7, j * 7 + 7); }
  
  S.movedAt[j] = S.tick;
  const askew = !late && dirty[j] === 3;
  last[L + 7] = sx; last[L + 8] = sy; last[L + 9] = sz; dirty[j] = late ? 2 : askew ? 3 : 0; fsum[j] = numbers(b);
  if (seen(L) && (ox !== off[j3] || oy !== off[j3 + 1] || oz !== off[j3 + 2])) shifts(j, off[j3] - ox, off[j3 + 1] - oy, off[j3 + 2] - oz);
  return late ? 4 : askew ? 5 : 1;
}finally{$run.rule=$r;$run.thing=$t}}

export const QT = new Float64Array(11);

function tells1(i) { beat[i] = went[i] > 0 ? time.now - went[i] : 0; went[i] = time.now; }



function aims(i) {
  if (unturned(i * 20)) for (let k = 0; k < 4; k++) QT[k] = S.q[i * 4 + k]; else takes(QT, 0);
  middle(i, QT, 0, QT, 4); QT[4] += PL[1]; QT[5] += PL[2]; QT[6] += PL[3];
  QT[7] = went[i] > 0 ? time.now - went[i] : Infinity; const i3 = i * 3, far = Math.hypot(QT[4] - S.x[i3], QT[5] - S.x[i3 + 1], QT[6] - S.x[i3 + 2]);
  QT[8] = Math.max(QT[9], Math.min(QT[7], beat[i]));
  
  if (QT[7] > QT[8] && fared[i] > 0 && bodies.moves?.(owner[i]) === undefined) QT[8] = Math.min(QT[7], Math.max(QT[8], far / fared[i]));
  if (far > 0) fared[i] = far / QT[8];
  
  return QT[8] > QT[10] + 1e-6;
}

function sped(i) {
  const i3 = i * 3, i4 = i * 4, dt = QT[10];
  V[i3] = (QT[4] - X[i3]) / dt; V[i3 + 1] = (QT[5] - X[i3 + 1]) / dt; V[i3 + 2] = (QT[6] - X[i3 + 2]) / dt;
  if (!(V[i3] * V[i3] + V[i3 + 1] * V[i3 + 1] + V[i3 + 2] * V[i3 + 2] < core.FAST)) return true;
  
  const q0 = Q[i4], q1 = Q[i4 + 1], q2 = Q[i4 + 2], q3 = Q[i4 + 3], n0 = QT[0], n1 = QT[1], n2 = QT[2], n3 = QT[3], s = (n3 * q3 + n0 * q0 + n1 * q1 + n2 * q2 < 0 ? -2 : 2) / dt;
  W[i3] = s * (n0 * q3 - n3 * q0 - n1 * q2 + n2 * q1); W[i3 + 1] = s * (n1 * q3 - n3 * q1 - n2 * q0 + n0 * q2); W[i3 + 2] = s * (n2 * q3 - n3 * q2 - n0 * q1 + n1 * q0);
  return false;
}

const HOP = new Float64Array(7), ONIT = new Set();
function brings(i) {
  const A = S.mA, B = S.mB, dt = QT[10], i3 = i * 3, e0 = X[i3] + V[i3] * dt, e1 = X[i3 + 1] + V[i3 + 1] * dt, e2 = X[i3 + 2] + V[i3 + 2] * dt; ONIT.clear(); ONIT.add(i);
  const a0 = -HOP[3], a1 = -HOP[4], a2 = -HOP[5], a3 = HOP[6], b0 = QT[0], b1 = QT[1], b2 = QT[2], b3 = QT[3];
  const x = b3 * a0 + b0 * a3 + b1 * a2 - b2 * a1, y = b3 * a1 - b0 * a2 + b1 * a3 + b2 * a0, z = b3 * a2 + b0 * a1 - b1 * a0 + b2 * a3, w = b3 * a3 - b0 * a0 - b1 * a1 - b2 * a2;
  for (const b of ONIT) {
    for (let e = S.mOf[b]; e !== 0; e = S.mNext[e - 1]) {
      const m = (e - 1) >> 1, on = A[m] === b, j = on ? B[m] : A[m]; if (ONIT.has(j) || (on ? 1 : -1) * S.mF[m * core.MS + 1] < 0.5 || S.kind[j] !== DYNAMIC || mine[j] !== 1) continue;
      ONIT.add(j);
      const j3 = j * 3, j4 = j * 4, px = X[j3] - HOP[0], py = X[j3 + 1] - HOP[1], pz = X[j3 + 2] - HOP[2], tx = 2 * (y * pz - z * py), ty = 2 * (z * px - x * pz), tz = 2 * (x * py - y * px), c0 = Q[j4], c1 = Q[j4 + 1], c2 = Q[j4 + 2], c3 = Q[j4 + 3];
      X[j3] = e0 + px + w * tx + y * tz - z * ty - V[j3] * dt; X[j3 + 1] = e1 + py + w * ty + z * tx - x * tz - V[j3 + 1] * dt; X[j3 + 2] = e2 + pz + w * tz + x * ty - y * tx - V[j3 + 2] * dt;
      Q[j4] = w * c0 + x * c3 + y * c2 - z * c1; Q[j4 + 1] = w * c1 - x * c2 + y * c3 + z * c0; Q[j4 + 2] = w * c2 + x * c1 - y * c0 + z * c3; Q[j4 + 3] = w * c3 - x * c0 - y * c1 - z * c2;
    }
  }
}
function goes(i) {
  const i3 = i * 3, i4 = i * 4;
  
  
  const late = aims(i);
  if (late) {
    
    if (QT[7] > own.rest.wait) stir(i);
    for (let c = 0; c < 4; c++) { if (c < 3) HOP[c] = X[i3 + c]; HOP[3 + c] = Q[i4 + c]; }
    const f = 1 - QT[10] / QT[8], way = QT[3] * Q[i4 + 3] + QT[0] * Q[i4] + QT[1] * Q[i4 + 1] + QT[2] * Q[i4 + 2] < 0 ? -1 : 1;
    X[i3] += (QT[4] - X[i3]) * f; X[i3 + 1] += (QT[5] - X[i3 + 1]) * f; X[i3 + 2] += (QT[6] - X[i3 + 2]) * f;
    const a0 = Q[i4] + (way * QT[0] - Q[i4]) * f, a1 = Q[i4 + 1] + (way * QT[1] - Q[i4 + 1]) * f, a2 = Q[i4 + 2] + (way * QT[2] - Q[i4 + 2]) * f, a3 = Q[i4 + 3] + (way * QT[3] - Q[i4 + 3]) * f, l = 1 / Math.sqrt(a0 * a0 + a1 * a1 + a2 * a2 + a3 * a3);
    Q[i4] = a0 * l; Q[i4 + 1] = a1 * l; Q[i4 + 2] = a2 * l; Q[i4 + 3] = a3 * l;
  }
  
  if (sped(i)) { if (QT[7] > own.rest.wait) stir(i); poses(i); halts(i3); return false; }
  return late;
}


function stands(t) {const $r=$run.rule,$t=$run.thing;try{
  if (!lives(t)) return -1;
  const P = t.physics, b = P === undefined ? undefined : P.body;
  if (b === undefined && !walled(t)) return -1;
  const j = seated(t, b) - 1;
  if (laid[j] === tick) return j;
  
  if (b === undefined) calm[j * 4] = NaN;
  if (!placed(t)) return -1;
  
  $run.rule=2;const L = j * 20, read = formed(t, b, j, 1);
  if (read === 0 || read === 3) return read === 3 ? -2 : -1;
  
  if (read === 5 || woken[j] === tick - 1 || !stood(L)) { if (read === 5) dirty[j] = 0; poses(j); looked(L); S.space[j] = last[L]; }
  rests[j] = unmoved(b) || t.at.parent !== null || P.awake !== undefined ? 0 : 1;
  relays(j);
  return j;
}finally{$run.rule=$r;$run.thing=$t}}



export function posed(t) {const $r=$run.rule,$t=$run.thing;try{
  if (!lives(t)) return -1;
  if (began !== OVER || (top > 0 && S.cap < top)) tends();
  const P = t.physics, b = P === undefined ? undefined : P.body;
  if (b === undefined && !walled(t)) return -1;
  $run.rule=2;const j = seated(t, b) - 1, read = formed(t, b, j, S.kind[j] === 0 ? 1 : S.kind[j]);
  if (j >= 0) come[j] = time.now;
  if (read === 0 || read === 3 || read === 4) return read === 0 ? -1 : -2;
  
  const L = j * 20;
  if (S.kind[j] === 2 && seen(L) && (b === undefined ? driven[j] === stepped : P.awake !== undefined)) { if (afl[j] === 1) lifts(j, 0); return j; }
  if (!placed(t)) return -1;
  if (read === 5 || !stood(L)) {
    poses(j);
    
    if (!seen(L)) looked(L);
    dirty[j] = stood(L) ? 0 : 3;
  } else if (last[L + 4] !== last[L + 4]) { last[L + 4] = PL[8]; last[L + 5] = PL[9]; last[L + 6] = PL[10]; }
  if (afl[j] === 1) lifts(j, 0);
  return j;
}finally{$run.rule=$r;$run.thing=$t}}

let leastGap = Infinity, handedN = 0;
export const offs = () => leastGap, handed = () => handedN;
export function lined(N, space, ax, ay, az, bx, by, bz, r, soft, tries, but, plain) {const $r=$run.rule,$t=$run.thing;try{
  const wides = wideN.size !== 0, wideCut = CUBE - over, wideCut2 = wideCut > 0 ? 4 * wideCut * wideCut : -1;
  let n = 0;
  if (bx !== undefined) { TO[0] = bx; TO[1] = by; TO[2] = bz; }
  if (ax !== undefined) { FROM[0] = ax; FROM[1] = ay; FROM[2] = az; }
  if (r !== undefined) FROM[3] = r;
  leastGap = Infinity; handedN = 0;
  for (const t of $intersectingAt($s7, [space, FROM[0], FROM[1], FROM[2], TO[0], TO[1], TO[2], FROM[3]], "size", { not: "physics/none" })) {let $g4=$run.rule=$runs($run.thing=t);
    handedN++;
    if (but !== undefined) { const d = gapOf(t, FROM[0], FROM[1], FROM[2], TO[0], TO[1], TO[2]); if (t !== but && d < leastGap) leastGap = d; if (d > plain) continue; }
    const pass = t.passable;
    if (pass && !soft) { if (stepped && (!groupOf(t) || $within("physics/body" , t) || !stops(t))) passed.add(t); continue; }
    if (wides && wideN.has(t)) continue;
    const b = $within("physics/body" , t) ? t.physics.body : undefined;
    if (pass && b !== undefined) { if (stepped) passed.add(t); continue; }
    const i = (b !== undefined ? b.id : walls.get(t) ?? 0) - 1;
    if (i < 0 && b === undefined && !stops(t)) { if (stepped) passed.add(t); continue; }
    const sx = t.size.x, sy = t.size.y, sz = t.size.z;
    let j = -1;
    if (i >= 1 && i < top && owner[i] === t && dirty[i] === 0 && wall[i] !== 2 && afl[i] === 0) {
      const L = i * 20;
      if (sx === last[L + 7] && sy === last[L + 8] && sz === last[L + 9]) {
        
        if (KIND[i] === 2 && seen(L) && (b === undefined ? driven[i] === stepped : t.physics.awake !== undefined)) j = i;
        else {
          const a = t.at;
          if (a !== undefined && a.parent === null && a.space === last[L] && a.x === last[L + 1] && a.y === last[L + 2] && a.z === last[L + 3]) {
            const q = t.rotation;
            if (q === undefined ? last[L + 4] === 0 && last[L + 5] === 0 && last[L + 6] === 0 : b === undefined || b.kinematic || b.fixed ? q.x === last[L + 4] && q.y === last[L + 5] && q.z === last[L + 6] : q.qx === last[L + 16] && q.qy === last[L + 17] && q.qz === last[L + 18] && q.qw === last[L + 19]) j = i;
          }
        }
      }
    }
    if (j < 0) j = (b === undefined || b.kinematic || b.fixed) && (wideCut2 < 0 || sx * sx + sy * sy + sz * sz > wideCut2) ? -3 : -2;
    if (tries) { if (tries(t, j, N)) break; } else { N.things[n] = t; N.slots[n++] = j; }
  };$run.rule=$r;$run.thing=$t;
  return n;
}finally{$run.rule=$r;$run.thing=$t}}







const STRIDE = REACH, HERD = { on: false, cells: new Map(), slot: new Map(), rides: new Map(), made: 0, of: [], A: { things: [], slots: [] } };
own.herds = (on) => { for (const m of HERD.cells.values()) m.clear(); if (HERD.made !== 0) { HERD.slot.clear(); HERD.rides.clear(); HERD.made = 0; } HERD.on = on; };
const rode = (t) => { let r = t.at.parent; for (let a; (a = r.at) !== undefined && a.parent !== null; r = a.parent); const l = HERD.rides.get(r); if (l === undefined) HERD.rides.set(r, [t]); else l.push(t); };
own.herded = (space) => {const $r=$run.rule,$t=$run.thing;try{
  if (!HERD.on) return null;
  const x = FROM[0], y0 = FROM[1], z = FROM[2], R = FROM[3] + over, y1 = FROM[4];
  let cells = HERD.cells.get(space); if (cells === undefined) HERD.cells.set(space, (cells = new Map()));
  const kx = Math.floor(x / CELL), kz = Math.floor(z / CELL), ky = Math.floor((y0 + y1) / (2 * CELL)), key = ((kx & 0x1fffff) * 2097152 + (kz & 0x1fffff)) * 1024 + (ky & 1023);
  let c = cells.get(key);
  if (c === undefined) { cells.set(key, 0); return null; }
  if (c === 0) {
    const girth = R + 2 * REACH, tall = (y1 - y0) / 2 + REACH, cx = (kx + 0.5) * CELL, cz = (kz + 0.5) * CELL, A = HERD.A;
    c = HERD.of[HERD.made] ??= { things: [], slots: [], n: 0, kx: 0, kz: 0, girth: 0, lo: 0, hi: 0 }; HERD.made++; cells.set(key, c);
    c.kx = kx; c.kz = kz; c.girth = girth; c.lo = ky * CELL - tall; c.hi = (ky + 1) * CELL + tall;
    const n = lined(A, space, cx, c.lo, cz, cx, c.hi, cz, CELL * Math.SQRT1_2 + girth, false);
    let m = 0;
    for (let k = 0; k < n; k++) {$run.rule=$r;
      const t = A.things[k]; let j = A.slots[k];
      $run.rule=2;if (j === -2) { j = HERD.slot.get(t); if (j === undefined) { j = posed(t); HERD.slot.set(t, j); if (j >= 0 && t.at.parent !== null) rode(t); } if (j === -1) continue; }
      else if (j >= 0) HERD.slot.set(t, j);
      c.things[m] = t; c.slots[m++] = j;;$run.rule=$r;
    };$run.rule=$r;
    $run.rule=2;c.n = m;;$run.rule=$r;
  }
  return c.kx !== kx || c.kz !== kz || R + STRIDE > c.girth || y0 < c.lo || y1 > c.hi ? null : c;
}finally{$run.rule=$r;$run.thing=$t}};
own.paced = (t) => {const $r=$run.rule,$t=$run.thing;try{
  if (!HERD.on || HERD.made === 0 || !began || S.cap < top) return;
  $run.rule=2;const was = HERD.slot.get(t), i = was === undefined ? slotOf(t) : was, i3 = i * 3, x = i < 0 ? 0 : S.x[i3], y = i < 0 ? 0 : S.x[i3 + 1], z = i < 0 ? 0 : S.x[i3 + 2], j = posed(t), j3 = j * 3;
  if (j !== i) return void (HERD.on = false);
  if (j < 0) return;
  let d = Math.hypot(S.x[j3] - x, S.x[j3 + 1] - y, S.x[j3 + 2] - z);
  if (d === 0) { const a = t.at; d = Math.hypot(a.x - x, a.y - y, a.z - z); }
  if (!(d <= STRIDE)) return void (HERD.on = false);
  HERD.slot.set(t, j);
  const rs = HERD.rides.get(t);
  if (rs !== undefined) for (let k = 0; k < rs.length; k++) if (posed(rs[k]) !== HERD.slot.get(rs[k])) return void (HERD.on = false);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}};

export function came2(i) { come[i] = time.now; }
const SPARE = {};

export const bySize = (t) => { if (wasHome.has(t) || movable(t)) return true; const j = slotOf(t); return j >= 0 && stepped > 0 && driven[j] === stepped; };
export const reach = () => over;
export const solidsOf = (j) => (sized[j] ?? []).map((c) => Array.from(c, (v, k) => v + off[j * 3 + (k % 3)]));
export function spare() {
  if (spared < 0) { spared = slot() - 1; owner[spared] = SPARE; S.kind[spared] = 1; }
  return spared;
}

function shaped(i, shape, sx, sy, sz, b) {
  const E = S.ext, i3 = i * 3;
  S.shape[i] = shape;
  if (shape === 0) { E[i3] = E[i3 + 1] = E[i3 + 2] = sx * 0.5; S.rad[i] = sx * 0.5; }
  else if (shape === 1) { E[i3] = E[i3 + 2] = sx * 0.5; E[i3 + 1] = Math.max(0, (sy - sx) * 0.5); S.rad[i] = sy > sx ? sy * 0.5 : sx * 0.5; }
  else { E[i3] = sx * 0.5; E[i3 + 1] = sy * 0.5; E[i3 + 2] = sz === 0 ? 0.5 : sz * 0.5; S.rad[i] = Math.sqrt(E[i3] * E[i3] + E[i3 + 1] * E[i3 + 1] + E[i3 + 2] * E[i3 + 2]); }
  S.lock[i] = (sz === 0 ? 1 : 0) | (b.upright ? 2 : 0); S.layer[i] = 1 << b.layer; S.mask[i] = b.mask | 0;
  S.fr[i] = b.friction; S.roll[i] = b.rolling; S.re[i] = b.restitution; S.damp[i * 2] = b.linearDamping; S.damp[i * 2 + 1] = b.angularDamping;
}


function relinks(of, k, s) { if (s === of[k]) return; unlinks(of[k], k); of[k] = s; if (s > 0) (links[s] ??= []).push(k); }
function unlinks(i, k) { const l = i > 0 ? links[i] : undefined; if (l !== undefined && l !== null) { const at = l.indexOf(k); if (at >= 0) { l[at] = l[l.length - 1]; l.pop(); } } }
function linked(j) {
  const jt = j.physics.joint;
  
  
  let a = null, b = null, ha = true, hb = true;
  try { a = jt.a; } catch (e) { ha = false; }
  try { b = jt.b; } catch (e) { hb = false; }
  let id = jt.id;
  if (id === 0 || id > jtop || jowner[id - 1] !== j) {
    id = jfree.length > 0 ? jfree.pop() : (++jtop);
    if (jtop > jdirty.length) {
      core.grow(K, JWIDES, 2 * jnew.length);
      named();
    }
    jowner[id - 1] = j; jt.id = id; jnew[id - 1] = 1; ja[id - 1] = jb[id - 1] = -1; jat[id - 1] = -1; jsum[id - 1] = NaN;
  }
  const k = id - 1;
  jdirty[k] = 1; jplaced[k] = jt.placed ? 1 : 0;
  if (jt.placed) unplaced.delete(k);
  const sa = !ha ? -1 : a === null || a.physics === undefined || a.physics.body === undefined ? -2 : seated(a, a.physics.body) - 1;
  const sb = !hb ? -1 : b === null ? (jt.placed && !jt.grounded ? -2 : 0) : b.physics === undefined || b.physics.body === undefined ? -2 : seated(b, b.physics.body) - 1;
  relinks(ja, k, sa); relinks(jb, k, sb);
  if (sa < 0 || sb < 0) unheld.add(k);
}



function parts_(t, i) {
  const held = links[i];
  if (held === undefined || held === null) return;
  for (let n = 0; n < held.length; n++) {
    const k = held[n], j = jowner[k], jt = j === null || j === undefined ? undefined : j.physics.joint;
    if (ja[k] === i) ja[k] = -1;
    if (jb[k] === i) jb[k] = -1;
    if (jt !== undefined && (jt.a === t || jt.b === t)) unheld.add(k); else if (j !== null && j !== undefined && hasAuthority(j)) destroy(j);
  }
  links[i] = null;
}

function frees(k) {
  for (const s of [ja[k], jb[k]]) { if (s > 0 && owner[s] !== null && hasAuthority(owner[s])) rouse(owner[s]); unlinks(s, k); }
  jowner[k] = null; jfree.push(k + 1); unheld.delete(k); unplaced.delete(k);
}


function said(jt) {
  const A = jt.anchorA, B = jt.anchorB, x = jt.axis, l = jt.axle, f = jt.frame, r = Math.fround;
  return r(A.x) * 1.13 + r(A.y) * 2.17 + r(A.z) * 3.19 + r(B.x) * 4.23 + r(B.y) * 5.29 + r(B.z) * 6.31 + r(x.x) * 7.37 + r(x.y) * 8.41 + r(x.z) * 9.43 + r(l.x) * 10.47 + r(l.y) * 11.53 + r(l.z) * 12.59
    + r(f.x) * 13.61 + r(f.y) * 14.67 + r(f.z) * 15.71 + r(f.w) * 16.73 + r(jt.min) * 17.79 + r(jt.max) * 18.83 + r(jt.speed) * 19.89 + r(jt.force) * 20.97 + r(jt.stiffness) * 21.01 + r(jt.damping) * 22.03 + r(jt.steer) * 23.07
    + r(jt.breaks) * 24.09 + (jt.placed ? 25.1 : 0) + (jt.grounded ? 26.3 : 0) + jt.kind.length * 27.7;
}


function lists(j) {
  linked(j);
  const jt = j.physics.joint, k = jt.id - 1, sum = said(jt);
  
  if (((!jt.placed && (jt.speed * jt.force !== 0 || jt.min > 0 || jt.max < 0 || jt.steer !== 0)) || (jsum[k] === jsum[k] && jsum[k] !== sum)) && hasAuthority(j)) { if (jt.a !== null) rouse(jt.a); if (jt.b !== null) rouse(jt.b); }
  jsum[k] = sum;
}
function swims(t, b) {
  if (!b.afloat || !lives(t) || !placed(t)) return b.afloat;
  const j = seated(t, b) - 1;
  floated(j, PL[0], PL[1], PL[2], PL[3], 2 * reachOf(t));
  return true;
}




function wakes(i) {const $r=$run.rule,$t=$run.thing;try{
  for (let n = nmv; ; i = mv[n++]) {$run.rule=$r;
    const held = links[i];
    $run.rule=2;for (let q = 0, m = held ? held.length : 0; q < m; q++) {
      const k = held[q], p = ja[k] === i ? jb[k] : ja[k];
      
      if (jplaced[k] === 0) unplaced.add(k);
      if (p < 1 || owner[p] === null || laid[p] === tick) continue;
      const t = owner[p], b = t.physics.body;
      
      if (unmoved(b) || t.physics.awake !== undefined || stands(t) < 0) continue;
      rouse(t);
      S.kind[p] = 3; weighs(p); S.quiet[p] = 0; S.lock[p] &= 3; rests[p] = 0; woken[p] = tick; askedIn[p] = -1; last.fill(0, p * 20 + 10, p * 20 + 16);
      core.active(p, true);
      mv[nmv++] = p;
    }
    if (n === nmv) return;;$run.rule=$r;
  };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}


function relays(j) {
  halts(j * 3);
  if (afl[j] === 1) lifts(j, +QT[10]);
  if (S.kind[j] !== 1) { S.kind[j] = 1; unweighs(j); }
  
  if (rests[j] === 1) S.lock[j] |= 8; else S.lock[j] &= 7;
  laid[j] = tick;
  core.active(j, false);
}



function binds(i) {const $r=$run.rule,$t=$run.thing;try{ const held = links[i]; if (held !== undefined && held !== null) {for (let q = 0; q < held.length; q++) {$run.rule=2;gathers(held[q]);;$run.rule=$r;};$run.rule=$r;} }finally{$run.rule=$r;$run.thing=$t}}
function gathers(k) {const $r=$run.rule,$t=$run.thing;try{
  if (jat[k] === tick) return;
  jat[k] = tick;
  const j = jowner[k], sa = ja[k], sb = jb[k];
  if (j === null || sa < 1 || sb < 0 || owner[sa] === null || (sb > 0 && owner[sb] === null)) return;
  if (laid[sa] !== tick) { $run.rule=2;if (stands(owner[sa]) < 0) return; core.turned(sa);;$run.rule=$r; }
  $run.rule=2;if (sb === 0) core.active(0, false); else if (laid[sb] !== tick) { if (stands(owner[sb]) < 0) return; core.turned(sb); }
  
  
  const ha = KIND[sa] === 3 && mine[sa] === 1, hb = sb > 0 && KIND[sb] === 3 && mine[sb] === 1;
  if (!ha && !hb) return;
  if (!ha && KIND[sa] === 3) core.active(sa, true);
  if (!hb && sb > 0 && KIND[sb] === 3) core.active(sb, true);
  
  if (jplaced[k] === 0 && hasAuthority(j)) { joined.places(j, sa, sb); unplaced.delete(k); jplaced[k] = jdirty[k] = 1; }
  joined.lays(k, j, sa, sb, jtop);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}


function faced(piece) {
  const f = piece.faces, v = [], x = piece.from.x, y = piece.from.y, z = piece.from.z || 1;
  for (let i = 3; i < f.length && f[i] < 1000; i += 1 + 3 * Math.abs(f[i])) for (let k = 1; k + 1 < Math.abs(f[i]); k++) for (const c of [i + 1, i + 1 + k * 3, i + 4 + k * 3]) v.push(f[c] / x, f[c + 1] / y, f[c + 2] / z);
  const is = v.length < 36 ? null : breaks.hull(v).is;
  return is === null ? null : { parts: [{ verts: is.verts.map((q, k) => q * (k % 3 === 0 ? x : k % 3 === 1 ? y : z)), faces: is.faces }] };
}





const BS = [0, 0, 0], BC = [0, 0, 0], BN = [0, 0, 0], SC = [0, 0, 0];
const depth = (p) => (p === undefined ? 0 : p.count1 === 0 ? 1 : p.count2 === 0 ? 2 : 3);
function worded(p) { BS[0] = p.seed0; BS[1] = p.seed1; BS[2] = p.seed2; BN[0] = p.count0; BN[1] = p.count1; BN[2] = p.count2; BC[0] = p.cell0; BC[1] = p.cell1; BC[2] = p.cell2; }

function scatters(t) { const s = t.physics.cracks ?? CRACKS; SC[0] = s.near; SC[1] = s.far; SC[2] = s.bend; SC[3] = s.pieces; SC[4] = s.most; }

const cutOf = (t, root, x, y, z, cells = null) => { parted = true; wholes.set(t, { root, x, y, z, at: remades, cells }); };
function rootOf(t, p, form, j) {
  const from = p === undefined ? t.size : p.from, sx = from.x, sy = from.y, sz = from.z || 1;
  let kind = p !== undefined ? p.root : form === 0 ? 1 : form === 1 ? 2 : form >= 3 ? 3 : 0, h = null, had;
  let is = p === undefined ? wrapped[j] ?? null : null;
  if (kind === 3 && p === undefined) { h = is?.hull ?? null; if (h === null && is?.tris === undefined) kind = 0; }
  if (kind === 3 && (p !== undefined || is.parts === undefined)) {
    had = p === undefined ? undefined : wholes.get(t);
    if (had !== undefined && (had.x !== sx || had.y !== sy || had.z !== sz)) had = undefined;
    if (had !== undefined && had.at === remades) return had.root;
    const fine = fineOf(sx, sy, sz), asks = reads(t);
    if (asks.length === 0) return null;
    let job = splits[j];
    const most = t.physics.body.parts;
    if (!job || !wrap.drawn(job, asks, most) || !wrap.fits(job, fine, sx, sy, sz)) job = splits[j] = wrap.wraps(asks, p === undefined ? t : undefined, fine, sx, sy, sz, most);
    
    if (job.is === wrap.SOON) { if (job.slots.indexOf(j) < 0) job.slots.push(j); return had === undefined ? LATE : had.root; }
    is = job.is?.hull ? job.is : null; h = is?.hull ?? (p ? null : h);
    if (p === undefined && h === null) kind = 0;
  }
  if (!breaks) return LATE;
  const root = breaks.rooted(kind, sx, sy, sz, h, is);
  if (kind === 3 && p !== undefined) cutOf(t, root, sx, sy, sz);
  return root;
}
export const unread = (j) => dirty[j] === 2 || (stoodAs[j] === undefined && wants[j]?.is === wrap.SOON);
function bornes(i) { if (borneAt[i] !== tick) { borneAt[i] = tick; borne.push(i); } }



const ins = [], goersIn = [], inGoers = [], inOne = [];

function comesIn(i, j) { const l = (ins[i] ??= []), X = S.x, i3 = i * 3; if (!l.includes(owner[j])) l.push(owner[j], X[i3], X[i3 + 1], X[i3 + 2], NaN, NaN, NaN, 0, tick - since[i] < 2 ? bodied.get(owner[i]) : null); bornes(i); }
function began2(i, j) { const l = ins[i], k = l === undefined ? -1 : l.indexOf(owner[j]); return k >= 0 && l[k + 8] !== null && S.home[j] >= 0 && !((arrived.get(owner[j]) ?? 0) > l[k + 8]); }
function inShape(i, j) {
  const E = S.ext, i3 = i * 3, x = S.x[i3], y = S.x[i3 + 1], z = S.x[i3 + 2];
  const half = S.shape[i] < 2 ? E[i3] : Math.min(E[i3], E[i3 + 1], E[i3 + 2]);
  if (core.gap(i, j, 0, -half) < -half) return true;
  return S.shape[j] === 4 && inMesh(j, x, y, z);
}

export function inMesh(j, x, y, z) { const far = 2 * S.rad[j]; return S.triBetween(j, x, y, z, x, y + far, z) < 0 && S.triBetween(j, x, y, z, x, y - far, z) < 0; }
const SB = new Float64Array(3);
function staysIn(i, j) {
  const l = ins[i], k = l.indexOf(owner[j]), i3 = i * 3;
  if (k < 0 || began2(i, j)) return false;
  
  const j3 = j * 3; turned(S.q, j * 4, X[i3] - X[j3], X[i3 + 1] - X[j3 + 1], X[i3 + 2] - X[j3 + 2], true, SB, 0);
  const dx = SB[0] - l[k + 4], dy = SB[1] - l[k + 5], dz = SB[2] - l[k + 6];
  if ((S.kind[j] === STATIC || S.kind[j] === KINEMATIC) && l[k + 7] === S.home[j] && dx * dx + dy * dy + dz * dz < 0.0025) { bornes(i); return true; }
  if (inShape(i, j) || (S.shape[j] === 4 && crosses(j, l[k + 1], l[k + 2], l[k + 3], X[i3], X[i3 + 1], X[i3 + 2]) && walledIn(j, X[i3], X[i3 + 1], X[i3 + 2]))) { l[k + 4] = SB[0]; l[k + 5] = SB[1]; l[k + 6] = SB[2]; l[k + 7] = S.home[j]; bornes(i); return true; }
  l.splice(k, 9);
  if (l.length === 0) ins[i] = undefined;
  return false;
}

export function crosses(j, ax, ay, az, x, y, z) { const dx = x - ax, dy = y - ay, dz = z - az, far = Math.sqrt(dx * dx + dy * dy + dz * dz); return far > 0 && core.ray(j, ax, ay, az, dx / far, dy / far, dz / far, far + 1e-3) >= 0; }
function walledIn(j, x, y, z) { const far = 2 * S.rad[j]; return core.ray(j, x, y, z, 0, 1, 0, far) >= 0 && core.ray(j, x, y, z, 1, 0, 0, far) >= 0 && core.ray(j, x, y, z, -1, 0, 0, far) >= 0 && core.ray(j, x, y, z, 0, 0, 1, far) >= 0 && core.ray(j, x, y, z, 0, 0, -1, far) >= 0; }
function inGoing() {const $r=$run.rule,$t=$run.thing;try{
  let m = 0, n = 0;
  inOne.length = 0;
  for (const j of goersIn) {$run.rule=$r;
    
    if (owner[j] === null) continue;
    if (dirty[j] === 1) { goersIn[m++] = j; continue; }
    for (const c of $intersectingAt($s8, [S.space[j], X[j * 3], X[j * 3 + 1], X[j * 3 + 2], X[j * 3], X[j * 3 + 1], X[j * 3 + 2], S.rad[j] + over], "size", "physics/body")) {let $g5=$run.rule=$runs($run.thing=c);
      const i = slotOf(c), b = c.physics.body;
      if (i < 1 || i === j || b.fixed || b.kinematic || c.passable || !seen(i * 20) || (owner[j]?.at && rides(owner[j], c)) || !core.heeds(i, j) || began2(i, j) || !inShape(i, j)) continue;
      comesIn(i, j);
      if (!inGoers.includes(i)) inGoers.push(i);
    };$run.rule=$r;$run.thing=$t;
  };$run.rule=$r;
  goersIn.length = m;
  for (const i of inGoers) {
    const l = ins[i];
    if (l === undefined) continue;
    inGoers[n++] = i;
    if (KIND[i] === DYNAMIC && laid[i] === tick) for (let q = l.length - 9; q >= 0; q -= 9) { const j = slotOf(l[q]); if (j > 0 && KIND[j] === KINEMATIC && laid[j] === tick && core.heeds(i, j) && staysIn(i, j)) inOne.push(i, j); }
  }
  inGoers.length = n;
}finally{$run.rule=$r;$run.thing=$t}}

function roomy(i, j) {
  const E = S.ext, i3 = i * 3, j3 = j * 3, o = j * 4;
  if (S.rad[i] + MT[0] >= Math.min(E[j3], E[j3 + 1], E[j3 + 2])) return false;
  const x = Q[o], y = Q[o + 1], z = Q[o + 2], w = Q[o + 3];
  return S.x[i3 + 1] < S.x[j3 + 1] + 2 * Math.abs(x * y + z * w) * E[j3] + Math.abs(1 - 2 * (x * x + z * z)) * E[j3 + 1] + 2 * Math.abs(y * z - x * w) * E[j3 + 2];
}

function apart(i, j) {
  for (let q = 0; q < inOne.length; q += 2) if (inOne[q] === i ? inOne[q + 1] === j : inOne[q] === j && inOne[q + 1] === i) return true;
  const a = unread(i), b = unread(j);
  if ((!a && !b) || (began1[i] !== tick && began1[j] !== tick && within[i] !== j && within[j] !== i)) return false;
  const is = core.gap(i, j, 0, -0.05) < -0.05;
  if (b) within[i] = is ? j : 0;
  if (a) within[j] = is ? i : 0;
  if (!is) return false;
  if (b) bornes(i);
  if (a) bornes(j);
  return true;
}

const FL = new Float64Array(3);
export function floorless(j, x, y, z) {
  const j3 = j * 3, L = j * 20, g = pull();
  if (!(g > 0)) return false;
  turned(S.q, j * 4, x - S.x[j3], y - S.x[j3 + 1], z - S.x[j3 + 2], true, FL, 0);
  for (let k = 0; k < 3; k++) if (Math.abs(FL[k] + off[j3 + k]) > 0.5 * last[L + 7 + k]) return false;
  return core.ray(j, x, y, z, gravity[0] / g, gravity[1] / g, gravity[2] / g, 2 * S.rad[j]) < 0;
}

function shattersAsked() { if (asksShards()) shards.asked(own.shatters, broken); }

const carry = (i, j) => { const a = owner[i], b = owner[j]; return a !== null && a !== undefined && b !== null && b !== undefined && a.at !== undefined && b.at !== undefined && (rides(a, b) || rides(b, a)); };
function rides(c, t) {
  for (let p = c.at.parent; p !== null; p = p.at.parent) if (p === t) return true;
  return false;
}

const comeTold = (t) => { if (own.came) own.came.push(t, placed(t) ? spanOf(t) : 0, PL); };
function home(j, t, anew) { S.home[j] = anew ? -++own.homes : ++own.homes; comeTold(t); if (S.kind[j] === KINEMATIC || t.physics?.body?.kinematic === true) goersIn.push(j); }

export function tends() {const $r=$run.rule,$t=$run.thing;try{
  const now = time.now;
  
  const laid = began !== OVER || OVER.core !== core.S || OVER.solids !== wrap.W || OVER.floats !== floaters || OVER.own !== own || OVER.WIDES !== WIDES || OVER.JWIDES !== JWIDES || (top > 0 && S.cap < top) || (hulls && OVER.hulls !== hulls.H) || (joined && OVER.joints !== joined.J); if (laid) finds();
  if (landCode && (own.clock || SAID.mesh === null)) { if (!landKnown || landG !== landCode.G) grounds(); else if (landSaid !== SAID.cell) lands(); } else if (SAID.mesh !== null) asksLand();
  if (!laid && now === tended) return;
  tended = now;
  
  for (const t of $goneAt($s9, "passable")) {let $g6=$run.rule=$runs($run.thing=t);unwalls(t);;};$run.rule=$r;$run.thing=$t;
  spent.took = 0; spent.ms = own.clock ?? never;
  
  
  if ((landKnown || landCode === null) && hulls !== 0) {
    const { came } = wrap.W;
    for (const job of came) {
      for (const j of job.slots) if ((wants[j] === job || splits[j] === job || (job.plain && dirty[j] === 2)) && owner[j] !== null && owner[j] !== undefined) {
        
        if (stoodAs[j] !== undefined && (job.is === wrap.BAD || job.is === stoodAs[j])) continue;
        
        const t = owner[j]; dirty[j] = 1; stir(j, stoodAs[j] === undefined ? 3 : 0); home(j, t, stoodAs[j] !== undefined);
        if (lives(t) && placed(t)) nears(PL[0], PL[1], PL[2], PL[3], spanOf(t), unmoved(t.physics?.body)); else { standing++; lying++; }
      }
      job.slots.length = 0;
    }
    came.length = 0;
  }
  
  if (wrap.W.plain.length > 0) {
    for (const p of wrap.W.plain.splice(0)) { if (lives(p.t)) { const z = p.t.size, b = p.t.physics?.body; p.r = wrap.rough(p.s, z.x, z.y, z.z, unmoved(b)); } for (const j of p.slots.splice(0)) if (dirty[j] === 2) { dirty[j] = 1; stir(j, 3); const t = owner[j]; if (lives(t) && placed(t)) { home(j, t, false); nears(PL[0], PL[1], PL[2], PL[3], spanOf(t), unmoved(t.physics?.body)); } } }
  }
  
  for (const t of $changedAt($s10, "size")) {let $g7=$run.rule=$runs($run.thing=t);if (listed) {
    const b = t.physics.body, j = (b !== undefined ? b.id : walls.get(t) ?? 0) - 1;
    if (slotIs(j, t)) { if (wall[j] !== 0 && dirty[j] === 0) dirty[j] = 1; resized(t, j); }
    dates(t);
    if (t.at === undefined) { unasked.delete(t); continue; }
    if (meshed(t)) { $run.rule=2;kinds(t);;$run.rule=$g7; if (still) came1(t); } else { unasked.delete(t); if (wideN.size) narrows(t); }
  };};$run.rule=$r;$run.thing=$t;
  if (!listed) { listed = true; for (const t of $havingAt($s11, "size", "at")) {let $g8=$run.rule=$runs($run.thing=t);if (meshed(t)) {$run.rule=2;kinds(t);;$run.rule=$g8;};};$run.rule=$r;$run.thing=$t; }
  learns();
  for (const t of $goneAt($s12, "size")) {let $g9=$run.rule=$runs($run.thing=t);
    const id = walls.get(t);
    wandered.delete(t); arrived.delete(t); bodied.delete(t); shapes.delete(t); wasHome.delete(t); itsBox.delete(t); itsAsks.delete(t); drawnLate.delete(t); reached.delete(t); unasked.delete(t); met.delete(t); wholes.delete(t); wrap.forgets(t); narrows(t);
    if (id === undefined) continue;
    walls.delete(t);
    if (owner[id - 1] === t) falls(id - 1);
  };$run.rule=$r;$run.thing=$t;
  
  
  
  if (ground !== null) {
    let any = false;
    for (const c of $changedAt($s13, "land/changes", "at", "size")) {let $g10=$run.rule=$runs($run.thing=c); listHeard(c); nearThing(c); any = true; };$run.rule=$r;$run.thing=$t;
    for (const c of $changedAt($s14, "land/built", "at", "size")) {let $g11=$run.rule=$runs($run.thing=c); landHeard(c); nearThing(c); any = true; };$run.rule=$r;$run.thing=$t;
    for (const c of $goneAt($s15, "land/changes")) {let $g12=$run.rule=$runs($run.thing=c);if (landEnded(c)) any = true;;};$run.rule=$r;$run.thing=$t;
    for (const c of $goneAt($s16, "land/built")) {let $g13=$run.rule=$runs($run.thing=c);if (landEnded(c)) any = true;;};$run.rule=$r;$run.thing=$t;
    if (!landSeen && any) standing++;
    landSeen = true;
    const n = stirs.length;
    
    if (ground.landed(stirs, 0)) for (let k = n; k < stirs.length; k += 6) { stirs[k + 4] += over; nears(stirs[k], stirs[k + 1], stirs[k + 2], stirs[k + 3], stirs[k + 4], true); }
  }
  if (landCode && !(now - rested < 2)) { rested = now; landCode.rests(now); }
}finally{$run.rule=$r;$run.thing=$t}}
export function step(span=$run.dt) {
  leaves1(); if (!ridden) { ridden = true; for (let i = 1; i < top; i++) if (wall[i] !== 0) bare.push(i); } wallsHeard();
  const first = contacts.left ? 0 : contacts.n; contacts.begins(); broken.begins(); QT[9] = span; steps(); contacts.ends(own.contacts, own.turns); broken.ends(own.broken); if (contacts.n > first) toldHits(first);
  lulls();
}
const rowOf = (k) => contacts.rows[k] ?? (contacts.rows[k] = { a: null, b: null, x: 0, y: 0, z: 0, nx: 0, ny: 0, nz: 0, impulse: 0, speed: 0 });



const saying = withAuthority([0], () => true);
function says(first, began) {const $r=$run.rule,$t=$run.thing;try{
  for (const o of saying) {let $g14=$run.rule=$runs($run.thing=o);for (let k = first; k < began; k++) {
    const q = (k - first) * 4, c = contacts.rows[k];
    if (touched[q + 2] === 0 || (!own.contacts.read && !touch.rings(c.a) && !touch.rings(c.b))) continue;
    const by = owner[touched[q + 2]], g = by === null || by === undefined ? 0 : groupOf(by);
    if (g !== 0) regroup($spawnAt($s17, { "physics/touch": { a: c.a, b: c.b, land: touched[q] === 0, at: [c.x, c.y, c.z], n: [c.nx, c.ny, c.nz], impulse: c.impulse, speed: c.speed, other: touched[q + 3], mine: true }, ends: time.now + 1 }), g);
  };};$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}
function steps() {const $r=$run.rule,$t=$run.thing;try{
  
  
  
  
  
  
  
  const span = +QT[9], dt = span > 0.1 ? 0.1 : span;
  stepping = true; QT[10] = dt;
  tends();
  if (!heard1()) { still = true; core.trim(true); contacts.trim(); broken.trim(); if (touched.length > 4096) touched.length = 0; if (roused.length > 4096) roused.length = 0; if (own.shatters.length > 0) shattersAsked(); return; }
  
  if (jtop > 0 && !joined) return;
  
  if (!(dt > 0)) return;

  tick = (tick + 1) | 0; LS = Math.max(-LT + (LT = time.now), LD); LD = dt;
  rooms(1);
  
  for (let k = 0; k < 3; k++) S.g[k] = gravity[k]; S.fr[0] = land.friction;
  core.begin();
  
  KIND[0] = STATIC; Q[3] = 1; laid[0] = tick;
  S.layer[0] = 1; S.mask[0] = -1;
  S.carries = carry;

  $run.rule=2;const hollows = lays1(dt); holdsBack(meets1(dt));
  
  let ticks = Math.max(1, Math.round(dt * 30));
  const h = dt / ticks, inStep = S.tick * 2 + 1, clock = own.clock ?? never, since1 = ticks > 1 ? clock() : 0;;$run.rule=$r;
  if (joined) joined.begin();
  if (HS[0] !== h) HS[0] = h;
  blows.length = 0;
  $run.rule=2;S.apart = hollows + inOne.length > 0 ? apart : null;
  const first = contacts.n; let began = first;;$run.rule=$r;
  for (let part = 0; part < ticks; part++) {
    const nm = plays1(dt, h, part);
    if (part < ticks - 1 && clock() - since1 > 1000 * h * (part + 1)) ticks = part + 1;
    
    if (part < ticks - 1) for (let n = 0; n < nmv; n++) { const i = mv[n], i3 = i * 3; if (wall[i] !== 0 && S.mark[i] !== inStep) { X[i3] += V[i3] * h; X[i3 + 1] += V[i3 + 1] * h; X[i3 + 2] += V[i3 + 2] * h; } }
    breaks1(nm); began = touches1(nm, first, began);
  }
  for (let k = 0; k < going.length; k += 9) {
    const i = going[k];
    if (laid[i] === tick && S.mark[i] !== inStep) backs(i);
  }

  if (own.shatters.length > 0) shattersAsked();

  writes1();
  if (joined) joined.ends(jowner);

  for (let k = 0; k < rotten.length; k++) { try { if (hasAuthority(rotten[k])) destroy(rotten[k]); } catch (e) { continue; } }
  rotten.length = 0;
  
  for (let k = first; k < began; k++) { const c = contacts.rows[k], q = (k - first) * 4, a = touched[q]; c.a = a === 0 ? null : owner[a]; c.b = owner[touched[q + 1]]; }
  contacts.n = began;
  if (own.contacts.read || touch.rings !== null) says(first, began);
  if (touched.length > 4096 && (began - first) * 4 <= 1024) touched.length = 0;
}finally{$run.rule=$r;$run.thing=$t}}

function heard1() {const $r=$run.rule,$t=$run.thing;try{
  ++stepped;
  
  
  
  for (let k = 0; k < waits.length; k++) { const t = waits[k]; if (t.at !== undefined && hasAuthority(t) && (owed(t) || stirred(t))) rouse(t); }
  waits.length = 0;
  let bodied = false;
  
  for (const t of $changedAt($s18, "physics/cracks")) { const P = t.physics, j = P === undefined || P.body === undefined || P.piece === undefined ? 0 : P.body.id - 1; if (slotIs(j, t)) { dirty[j] = 1; reshapes.push(j, undefined); } }
  
  for (let k = 0; k < reshapes.length; k += 2) {$run.rule=$r;
    const j = reshapes[k], t = owner[j], L = j * 20, was = reshapes[k + 1];
    if (t === null || t === undefined || !seen(L) || t.size === undefined) continue;
    if (t.physics === undefined || t.physics.piece === undefined) { $run.rule=2;formed(t, t.physics === undefined ? undefined : t.physics.body, j, S.kind[j] === 0 ? 1 : S.kind[j]); if (stoodAs[j] === was) continue; home(j, t, true);;$run.rule=$r; }
    nearThing(t, j);
    if (hasAuthority(t)) rouse(t);
    stir(j);
  };$run.rule=$r;
  reshapes.length = 0;
  
  const was = prior; prior = going; going = was; going.length = 0;
  
  for (let k = 0; k < prior.length; k += 9) { const i = prior[k]; halts(i * 3); if (owner[i]?.physics?.body) wall[i] = 0; }
  for (const r of $changedAt($s19, 0, "at", "physics/wall")) {let $g15=$run.rule=$runs($run.thing=r);
    const t = r.at.parent, i = r.physics.wall - 1;
    
    if (t === null || owner[i] !== t || riders[i] !== r || t.passable || !lives(t) || calms(i, t.at) || !placed(t) || alone(i, t) || (toldAt[i] > tick && (!seen(i * 20) || stood(i * 20)))) continue;
    hears(i);
  };$run.rule=$r;$run.thing=$t;
  
  for (const t of $changedAt($s20, "passable")) {let $g16=$run.rule=$runs($run.thing=t);
    const j = slotOf(t);
    unnears(t);
    if (!t.passable) { own.homes++; nearThing(t, j); comes(t, true); if (hasBody(t) && hasAuthority(t)) rouse(t); continue; }
    unasked.delete(t);
    if (j < 0) continue;
    nearThing(t, j);
    stir(j);
  };$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s21, "passable")) {let $g17=$run.rule=$runs($run.thing=t); unnears(t); if (!lives(t)) continue; own.homes++; nearThing(t, slotOf(t)); comes(t, true); if (hasAuthority(t)) rouse(t); };$run.rule=$r;$run.thing=$t;
  
  for (const p of $changedAt($s22, "physics/piece")) {let $g18=$run.rule=$runs($run.thing=p);try { const w = p.physics.piece.of; if (w !== null && w.physics.body !== undefined && hasAuthority(w)) destroy(w); } catch (e) {};};$run.rule=$r;$run.thing=$t;
  
  for (const t of $changedAt($s23, "physics/body.mask", "physics/body.mass", "physics/body.force", "physics/body.friction", "physics/body.restitution", "physics/body.linearDamping", "physics/body.angularDamping", "physics/body.toughness", "physics/body.rolling", "physics/body.surfaceVelocity")) { const i = hasBody(t) ? t.physics.body.id - 1 : 0; if (slotIs(i, t)) wsum[i] = -1; }
  for (const t of $changedAt($s24, "physics/body")) {const $h19=t;let $g19=$run.rule=$runs($run.thing=t);
    if (!hasBody(t)) continue;
    $drop(t, "physics/none");
    const b = t.physics.body, fixed = b.fixed, kin = b.kinematic, lie = fixed || t.passable === true || (b.asleep && !kin);
    if (wandered.size > 0 && !fixed && !kin) { for (const w of wandered) if (lives(w) && !($within("physics/body" , w)) && walled(w)) seated(w, undefined); wandered.clear(); }
    const i = b.id - 1, known = slotIs(i, t), whole = wholeOf(b);
    let same = known && wsum[i] === whole;
    bodied = true;
    if (b.toughness > 0) asksShards();
    if (walls.size > 0) { const w = walls.get(t); if (w !== undefined) { walls.delete(t); if (owner[w - 1] === t) { nearThing(t, w - 1); lets(w - 1); } else nearThing(t); } }
    if (known && !same) {
      
      const r = Math.fround, belt = b.surfaceVelocity ?? WALL.surfaceVelocity, by = numbers(b), sum = by + r(belt.x) * 17.79 + r(belt.y) * 18.83 + r(belt.z) * 19.89, had = bsum[i];
      wsum[i] = sum === sum ? whole : -1;
      if (had === sum) same = true;
      else {
        
        if (fsum[i] !== by) dirty[i] = 1; else runs(i * 3, belt);
        bsum[i] = sum; unnears(t); comes(t);
        
        const L = i * 20;
        if (had === had && t.physics.awake === undefined && seen(L)) if (!fixed && !kin) { stir(i); awakes(t); } else {for (const c of $intersectingAt($s25, [last[L], last[L + 1], last[L + 2], last[L + 3], last[L + 1], last[L + 2], last[L + 3], 0.5 * across(L) + 0.05 + over], "size", "physics/body")) {$run.thing=c;if (hasAuthority(c)) rouse(c);;};$run.thing=$h19;}
      }
    }
    
    if ((!b.afloat || !swims(t, b)) && known) sunk(i);
    
    if (lie) {
      if (same && askedIn[i] === -2) { askedIn[i] = -1; continue; }
      const o = lain.length * 8; if (o === LN.length) { const l = new F64(2 * o); l.set(LN); LN = l; }
      lain.push(t);
      if (t.at === undefined || t.size === undefined) LN[o + 7] = 4;
      else { LN[o] = t.at.space; LN[o + 1] = t.at.x; LN[o + 2] = t.at.y; LN[o + 3] = t.at.z; LN[o + 4] = t.size.x; LN[o + 5] = t.size.y; LN[o + 6] = t.size.z; LN[o + 7] = (!fixed && t.passable !== true && !(known && laid[i] === tick) ? 1 : 0) | (t.at.parent !== null ? 2 : 0) | (fixed || kin || t.passable === true ? 8 : 0); if (fixed && !known && t.at.parent === null) tookIn.add(t); }
      continue;
    }
    
    if (t.physics.awake === undefined) awakes(t);
  };$run.rule=$r;$run.thing=$t;
  if (lain.length > 0) takesIn();
  for (const t of $changedAt($s26, "matter", "physics/body")) {let $g21=$run.rule=$runs($run.thing=t);reweighs(t);;};$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s27, "matter")) {let $g22=$run.rule=$runs($run.thing=t);reweighs(t);;};$run.rule=$r;$run.thing=$t;
  
  for (const t of $changedAt($s28, "physics/body", "velocity")) {let $g23=$run.rule=$runs($run.thing=t);if (hasBody(t) && t.physics.awake === undefined && stirred(t)) awakes(t);;};$run.rule=$r;$run.thing=$t;
  
  for (const t of $changedAt($s29, 0, "physics/body", "at")) {let $g24=$run.rule=$runs($run.thing=t);if (hasBody(t) && t.physics.awake === undefined && (t.physics.body.id !== 0 || (t.physics.body.fixed ? nmv !== 0 || t.at.parent !== null || t.size === undefined : t.velocity !== undefined))) { const s = t.size; PL[0] = t.at.space; PL[1] = t.at.x; PL[2] = t.at.y; PL[3] = t.at.z; if (s !== undefined && t.physics.body.fixed) lies(t, t.at.parent === null, t.physics.body.id - 1, 0.5 * Math.sqrt(s.x * s.x + s.y * s.y + s.z * s.z)); else put(t, t.at.parent === null); };};$run.rule=$r;$run.thing=$t;
  for (const t of $changedAt($s30, 0, "physics/body", "rotation")) {let $g25=$run.rule=$runs($run.thing=t);if (hasBody(t) && t.physics.awake === undefined && (t.physics.body.id !== 0 || t.physics.body.fixed || t.velocity !== undefined)) put(t);;};$run.rule=$r;$run.thing=$t;
  if (tookIn.size !== 0) tookIn.clear();
  
  
  if (anew) { anew = false; for (const j of $havingAt($s31, "physics/joint")) {let $g26=$run.rule=$runs($run.thing=j);lists(j);;};$run.rule=$r;$run.thing=$t; for (const t of $havingAt($s32, "physics/body", "at", "size")) {let $g27=$run.rule=$runs($run.thing=t);swims(t, t.physics.body);;};$run.rule=$r;$run.thing=$t; }
  for (const j of $changedAt($s33, "physics/joint")) {let $g28=$run.rule=$runs($run.thing=j);lists(j);;};$run.rule=$r;$run.thing=$t;
  if (jtop > 0) joined ??= ($later("physics/joined.js", () => import("./joined.js")).then((m) => { if (shut) return; joined = m; OVER.joints = m.J; }), 0);

  let awake = 0;
  
  for (const t of $havingAt($s34, "physics/body", "physics/awake")) {let $g29=$run.rule=$runs($run.thing=t);
    if (!hasBody(t)) continue;
    const b = t.physics.body;
    if (!b.fixed && !t.passable && (!b.asleep || b.kinematic)) { awake++; continue; }
    if (!hasAuthority(t)) continue;
    if (!b.asleep || !stirred(t)) { $drop(t.physics, "awake"); continue; }
    b.asleep = false;
    if (!b.fixed && !t.passable) awake++;
  };$run.rule=$r;$run.thing=$t;
  
  if (awake) rooms(awake + 1);
  for (const t of $goneAt($s35, "physics/body")) {let $g30=$run.rule=$runs($run.thing=t);
    if (t.at !== undefined) $drop(t, "physics/none");
    const i = t.physics.body.id - 1;
    if (!slotIs(i, t)) continue;
    
    if (walled(t)) nearThing(t, i);
    falls(i); comes(t);
    parts_(t, i);
  };$run.rule=$r;$run.thing=$t;
  for (const j of $goneAt($s36, "physics/joint")) {let $g31=$run.rule=$runs($run.thing=j);
    const k = j.physics.joint.id - 1;
    if (k < 0 || k >= jtop || jowner[k] !== j) continue;
    frees(k);
  };$run.rule=$r;$run.thing=$t;
  
  
  if (bodied && unheld.size > 0) for (const k of unheld) {
    const j = jowner[k];
    if (j === null || j === undefined) { unheld.delete(k); continue; }
    
    if (!($within("physics/joint" , j))) { frees(k); continue; }
    linked(j);
    if (ja[k] >= 0 && jb[k] >= 0) unheld.delete(k);
  }
  for (let k = 0, n = 0; k < stirs.length; k += 6) {$run.rule=$r;
    const band = stirs[k + 5] === 2, low = band ? bands[n++] : 0, high = band ? bands[n++] : 0;
    for (const c of $intersectingAt($s37, [stirs[k], stirs[k + 1], stirs[k + 2], stirs[k + 3], stirs[k + 1], stirs[k + 2], stirs[k + 3], stirs[k + 4]], "size", "physics/body")) {let $g32=$run.rule=$runs($run.thing=c);
      if (band) { if (!placed(c)) continue; const h = reachOf(c); if (high === undefined ? !(own.liquid?.under(PL[0], PL[1], PL[2], PL[3]) > -h) : PL[2] + h < low || PL[2] - h > high) continue; }
      if (stirs[k + 5] === 3 && !lain2(c)) continue;
      if (stirs[k + 5] & 1) { const j = c.physics.body.id - 1; if (slotIs(j, c)) S.movedAt[j] = S.tick; }
      if (hasAuthority(c)) rouse(c);
    };$run.rule=$r;$run.thing=$t;
  };$run.rule=$r;
  stirs.length = bands.length = 0;
  return awake || going.length;
}finally{$run.rule=$r;$run.thing=$t}}

const PUT = [], MT = new Float64Array(3);

function lays1(dt) {const $r=$run.rule,$t=$run.thing;try{
  const KEPT = keeper, SOON = wrap.SOON;
  nmv = nloose = 0;
  let hollows = 0;
  
  
  for (const t of $havingAt($s38, "physics/body", "physics/awake", "at", "size", "rotation", "velocity")) {let $g33=$run.rule=$runs($run.thing=t);
    const b = t.physics.body, aw = t.physics.awake, w = aw.angularVelocity, q = t.rotation, rides = t.at.parent !== null, kin = b.kinematic || rides;
    
    if (b.fixed || t.passable || (b.asleep && !kin)) continue;
    let i = b.id - 1;
    if (i < 0 || i >= top || owner[i] !== t) i = seated(t, b) - 1;
    const L = i * 20, i3 = i * 3; let vx = t.velocity.x, vy = t.velocity.y, vz = t.velocity.z, wx = w.x, wy = w.y, wz = w.z;
    PL[0] = t.at.space; PL[1] = t.at.x; PL[2] = t.at.y; PL[3] = t.at.z;
    
    if (rides) { if (!placed(t)) continue; vx = vy = vz = wx = wy = wz = 0; } else if (kin) { PL[8] = q.x; PL[9] = q.y; PL[10] = q.z; turns(); } else { PL[4] = q.qx; PL[5] = q.qy; PL[6] = q.qz; PL[7] = q.qw; }
    const moved = !stood(L), before = seen(L);
    mine[i] = hasAuthority(t) ? 1 : 0;
    
    $run.rule=2;if (mine[i] === 1 && !kin && !before && vx === 0 && vy === 0 && vz === 0 && !HEARD.told(groupOf(t))) continue;
    if (!kin) { if (mine[i] === 0) keep[i] = aw.keeper; else if (aw.keeper !== KEPT) aw.keeper = KEPT; }
    if (LV[i] !== 0) { V[i3 + 1] -= LV[i]; LV[i] = 0; }
    const read = dirty[i] !== 1 && t.size.x === last[L + 7] && t.size.y === last[L + 8] && t.size.z === last[L + 9] ? stays1(i) : forms(t, t.physics.body, i, kin ? KINEMATIC : DYNAMIC);
    
    if (read === 0 || read === 3 || (read === 4 && (kin || t.physics.piece !== undefined))) { if (read === 4 && kin && moved) { poses(i); PL[8] = NaN; looked(L); S.space[i] = PL[0]; } continue; }
    
    const is = kin ? KINEMATIC : DYNAMIC;
    if (KIND[i] !== is) { if (KIND[i] === KINEMATIC) askedIn[i] = -1; KIND[i] = is; if (kin) unweighs(i); else weighs(i); QUIET[i] = 0; }
    rests[i] = 0; if (read === 5) dirty[i] = 0;
    
    let carried = false;
    if (moved || read === 5 || mine[i] === 0) {
      
      if (last[L] !== PL[0] && before) { stir(i); askedIn[i] = -1; went[i] = 0; }
      
      
      else if (kin && moved && before) {
        const late = goes(i);
        for (let k = 0; k < 3; k++) {
          const v = k === 0 ? vx : k === 1 ? vy : vz;
          if (v === 0) continue;
          if (PL[1 + k] === last[L + 1 + k]) V[i3 + k] += v; else { X[i3 + k] += (V[i3 + k] - v) * dt; V[i3 + k] = v; }
        }
        if (wx !== 0 || wy !== 0 || wz !== 0) { takes(Q, i); W[i3] = wx; W[i3 + 1] = wy; W[i3 + 2] = wz; }
        if (late) brings(i);
        carried = true;
      }
      if (moved && !kin && mine[i] === 1 && links[i] !== undefined && links[i] !== null && before) { middle(i, last, L + 16, MID, 0); PUT.push(i, last[L], last[L + 1] + MID[0], last[L + 2] + MID[1], last[L + 3] + MID[2], last[L + 16], last[L + 17], last[L + 18], last[L + 19], V[i3], V[i3 + 1], V[i3 + 2], W[i3], W[i3 + 1], W[i3 + 2]); }
      if (!carried) { poses(i); if (kin && moved) { X[i3] -= vx * dt; X[i3 + 1] -= vy * dt; X[i3 + 2] -= vz * dt; } }
      if (moved) tells1(i);
      PL[8] = NaN; looked(L);
    }
    
    
    
    if (kin || mine[i] === 0) {
      if (!carried) { V[i3] = last[L + 10] = vx; V[i3 + 1] = last[L + 11] = vy; V[i3 + 2] = last[L + 12] = vz; W[i3] = last[L + 13] = wx; W[i3 + 1] = last[L + 14] = wy; W[i3 + 2] = last[L + 15] = wz; }
      if (!kin) { const i6 = i * 6, TV = S.tv; TV[i6] = V[i3]; TV[i6 + 1] = V[i3 + 1]; TV[i6 + 2] = V[i3 + 2]; TV[i6 + 3] = W[i3]; TV[i6 + 4] = W[i3 + 1]; TV[i6 + 5] = W[i3 + 2]; }
    } else if (woken[i] !== tick - 1) {
      if (!(vx === last[L + 10] && vy === last[L + 11] && vz === last[L + 12])) { V[i3] = last[L + 10] = vx; V[i3 + 1] = last[L + 11] = vy; V[i3 + 2] = last[L + 12] = vz; driven[i] = tick; }
      if (!(wx === last[L + 13] && wy === last[L + 14] && wz === last[L + 15])) { W[i3] = last[L + 13] = wx; W[i3 + 1] = last[L + 14] = wy; W[i3 + 2] = last[L + 15] = wz; driven[i] = tick; }
    }
    if (afl[i] === 1) lifts(i, dt);
    laid[i] = tick; mv[nmv++] = i; S.space[i] = last[L]; rider[i] = rides ? 1 : 0;
    if (moves[i] !== tick - 1) { began1[i] = tick; within[i] = 0; if (!kin) askedIn[i] = -1; }
    moves[i] = tick;
    if (!kin) { nloose++; if (dirty[i] === 2 || (stoodAs[i] === undefined && wants[i]?.is === SOON)) hollows++; }
    
    if (mine[i] === 1 || kin) {
      LOCK[i] &= 3; core.active(i, true);
      
      if (links[i] !== undefined && links[i] !== null && (!kin || V[i3] !== 0 || V[i3 + 1] !== 0 || V[i3 + 2] !== 0 || W[i3] !== 0 || W[i3 + 1] !== 0 || W[i3 + 2] !== 0)) wakes(i);
    } else { LOCK[i] = (LOCK[i] & 3) | 4; };$run.rule=$g33;
  };$run.rule=$r;$run.thing=$t;
  for (let k = 0; k < going.length; k += 9) {$run.rule=$r;
    const i = going[k], t = owner[i], L = i * 20, i3 = i * 3;
    if (!t || !lives(t) || wall[i] === 0) continue;
    $run.rule=2;const read = formed(t, t.physics?.body, i, KINEMATIC);
    
    if (read === 0 || read === 3 || (read === 4 && !seen(L))) continue;
    
    if (read === 5) { backs(i); dirty[i] = 0; }
    for (let a = 0; a < 8; a++) PL[a] = going[k + 1 + a];
    if (!seen(L) || last[L] !== PL[0]) { stir(i); poses(i); halts(i3); askedIn[i] = -1; }
    else if (stood(L)) continue;
    else if (goes(i)) brings(i);
    tells1(i);
    PL[8] = NaN; looked(L);
    if (KIND[i] !== KINEMATIC) { KIND[i] = KINEMATIC; unweighs(i); QUIET[i] = 0; }
    rests[i] = 0; mine[i] = 1; LOCK[i] &= 3; laid[i] = tick; mv[nmv++] = i; S.space[i] = PL[0]; rider[i] = t.at.parent === null ? 0 : 1;;$run.rule=$r;
  };$run.rule=$r;
  $run.rule=2;for (let n = 0; n < nmv; n++) { const i = mv[n], t = owner[i], was = saidBy[i]; saidAt[i] = tick; if (was === t) continue; if (was == null) sayers.push(i); else if (lives(was) && !movesNow(was)) $drop(was, "physics/moving"); saidBy[i] = t; t["physics/moving"] = true; }
  for (let k = sayers.length; k-- > 0; ) { const i = sayers[k], t = saidBy[i]; if (owner[i] === t && saidAt[i] === tick) continue; if (lives(t) && !movesNow(t)) $drop(t, "physics/moving"); saidBy[i] = null; sayers[k] = sayers[sayers.length - 1]; sayers.pop(); }
  if (PUT.length !== 0) joined.carries(PUT, links, owner);
  
  for (let k = 0; k < prior.length; k += 9) { const i = prior[k]; if (laid[i] !== tick && owner[i] !== null) nears(S.space[i], X[i * 3], X[i * 3 + 1], X[i * 3 + 2], RAD[i], true); }

  return hollows;
}finally{$run.rule=$r;$run.thing=$t}}

function readies(j) { if (ground !== null && rests[j] === 1 && wall[j] === 0) ground.ready(j, QT, 0, 0, Math.ceil(tended), 0, 2 * j); }


function strays(i) {
  const i3 = i * 3, ex = X[i3] - asked[i3], ey = X[i3 + 1] - asked[i3 + 1], ez = X[i3 + 2] - asked[i3 + 2];
  MT[0] = Math.sqrt(V[i3] * V[i3] + V[i3 + 1] * V[i3 + 1] + V[i3 + 2] * V[i3 + 2]) * QT[10];
  return !(Math.sqrt(ex * ex + ey * ey + ez * ez) + MT[0] + 0.05 <= REACH);
}

function beyond(i, j) {
  const i3 = i * 3, j3 = j * 3, px = X[j3] - X[i3], py = X[j3 + 1] - X[i3 + 1], pz = X[j3 + 2] - X[i3 + 2], r = RAD[i] + RAD[j] + MT[0] + 2 * MT[1] + MT[2] + core.MET;
  return px * px + py * py + pz * pz > r * r;
}

function ownRests() {
  if (me !== null) for (const c of $havingAt($s39, "physics/body", "player")) if (c.player === me && c.physics.awake === undefined && !c.physics.body.fixed && !c.physics.body.kinematic && !c.passable) return 1;
  return 0;
}

function meets1(dt) {const $r=$run.rule,$t=$run.thing;try{
  let owned;
  
  
  borne.length = 0;
  if (goersIn.length + inGoers.length !== 0) inGoing();
  nearing();
  let waiters = 0;
  for (let n = 0; n < nmv; n++) {$run.rule=$r;
    const i = mv[n];
    
    
    const theirs = mine[i] === 0 && KIND[i] !== KINEMATIC;
    if (theirs && (owned ??= ownRests()) === 0) continue;
    const i3 = i * 3;
    let found = nearby[i], late = false;
    
    
    const solved = KIND[i] === DYNAMIC, now = solved ? standing : lying;
    if (!solved && askedIn[i] === SLEPT + lying + settled) askedIn[i] = lying;
    $run.rule=2;if (strays(i) || found === undefined || askedIn[i] !== now) {
      if (found === undefined) found = nearby[i] = [];
      let fn = 0;
      const self = owner[i], sp = last[i * 20], x = X[i3], y = X[i3 + 1], z = X[i3 + 2], tx = x + V[i3] * dt, ty = y + V[i3 + 1] * dt, tz = z + V[i3 + 2] * dt;
      asked[i3] = x; asked[i3 + 1] = y; asked[i3 + 2] = z; askedIn[i] = now;
      
      if (wall[i] !== 0 || theirs) {for (const c of $intersectingAt($s40, [sp, x, y, z, tx, ty, tz, RAD[i] + REACH + over], "size", "physics/body", { not: ["physics/moving", "physics/none"] })) {$run.thing=c;
        if (c.passable) { passed.add(c); continue; }
        if ((theirs && c.player !== me) || (c.at.parent !== null && rides(c, self)) || (rider[i] === 1 && rides(self, c))) continue;
        let j = c.physics.body.id - 1;
        if (slotIs(j, c) && laid[j] === tick) { if (KIND[j] !== STATIC) continue; } else if ((j = stands(c)) < 0) continue;
        if (solved || rests[j] === 1) { found[fn++] = j; readies(j); }
      };$run.thing=$t;} else {for (const c of $intersectingAt($s41, [sp, x, y, z, tx, ty, tz, RAD[i] + REACH + over], "size", { not: ["physics/moving", "physics/none"] })) {$run.thing=c;
        if (c === self) continue;
        if (c.passable) { if (!groupOf(c) || $within("physics/body" , c) || !stops(c)) passed.add(c); continue; }
        if ((c.at.parent !== null && rides(c, self)) || (rider[i] === 1 && rides(self, c)) || wideN.has(c)) continue;
        
        let j = ($within("physics/body" , c) ? c.physics.body.id : walls.get(c) ?? 0) - 1;
        
        if (slotIs(j, c) && laid[j] === tick) { if (KIND[j] !== STATIC) continue; } else {
          if (vast(c) && cleared(c, x, y, z, tx, ty, tz, RAD[i])) continue;
          j = stands(c);
          
          if (j === -2) { askedIn[i] = -1; late = true; }
          if (j < 0) { if (j === -1 && !($within("physics/body" , c)) && !stops(c)) passed.add(c); continue; }
        }
        if (solved || rests[j] === 1) { found[fn++] = j; readies(j); }
      };$run.thing=$t;}
      found.length = fn;
      
      if (!theirs && wideN.size > 0 && widely(i, sp, x, y, z, RAD[i] + REACH + MT[0], found)) { askedIn[i] = -1; late = true; }
    }
    
    
    if (wall[i] !== 0) {
      let meets = false;
      for (let q = 0; q < found.length && !meets; q++) { const j = found[q], j3 = j * 3, dx = X[j3] - X[i3], dy = X[j3 + 1] - X[i3 + 1], dz = X[j3 + 2] - X[i3 + 2], r = RAD[i] + RAD[j] + MT[0] + core.MET; meets = rests[j] === 1 && owner[j] !== null && dx * dx + dy * dy + dz * dz <= r * r; }
      if (!meets) continue;
      core.active(i, true);
    }
    
    
    
    if (!theirs && KIND[i] === DYNAMIC && (late || ground !== null || (!landKnown && (landOff || SAID.mesh !== null)))) {
      const here = !late && landKnown && ground.ready(i, QT, 0, 1, Math.ceil(tended), 1, 2 * i);
      
      const up = here === 2 ? ground.under(i, S.space[i], X[i3], X[i3 + 1], X[i3 + 2]) : here ? 0 : -1;
      if (up >= 0) {
        if (up > 0) { X[i3 + 1] += up + RAD[i]; halts(i3); S.born[i] = 1; askedIn[i] = -1; }
        core.active(0, false); core.pair(0, i);
        if (MT[0] > 0.07) ground.ready(i, QT, 1, 29, Math.ceil(tended), 0, 2 * i + 1);
      } else { if (held[i] !== tick) waiters++; held[i] = tick; }
    }
    for (let q = 0; q < found.length; q++) {
      const j = found[q];
      if (owner[j] === null) continue;
      if (dirty[j] === 0 && beyond(i, j)) continue;
      
      if (laid[j] !== tick) { if (wall[j] === 0 || (wall[j] === 1 && dirty[j] === 0 && toldAt[j] !== 0 && toldAt[j] < tick && calm[j * 4] !== calm[j * 4])) relays(j); else if (stands(owner[j]) < 0) continue; } else if (KIND[j] !== STATIC) continue;
      if (!core.heeds(i, j)) continue;
      if (theirs || !solved) { if (rests[j] === 1) core.pair(i, j); continue; }
      
      if (KIND[i] === DYNAMIC && ins[i] !== undefined && dirty[j] !== 2 && staysIn(i, j)) continue;
      if (KIND[i] === DYNAMIC && unread(j)) {
        if (S.shape[j] !== 4) { if (core.gap(i, j, 0, -0.05) < -0.05) { comesIn(i, j); continue; } if (dirty[j] === 2 && rests[j] === 0 && roomy(i, j)) continue; }
        else if (V[i3] * V[i3] + V[i3 + 1] * V[i3 + 1] + V[i3 + 2] * V[i3 + 2] < 1e-6 && floorless(j, X[i3], X[i3 + 1], X[i3 + 2])) bornes(i);
      }
      else if (KIND[i] === DYNAMIC && rests[j] === 0 && Math.abs(S.home[j]) > homed[i] && !began2(i, j) && inShape(i, j)) { comesIn(i, j); continue; }
      if (rests[j] === 1 && KIND[i] === DYNAMIC && unread(i) && core.gap(i, j, 0, -0.05) < -0.05) continue;
      if (KIND[i] === DYNAMIC && S.shape[j] === 4 && ground !== null && !ground.readyOf(i, j, QT, Math.ceil(tended))) { if (held[i] !== tick) waiters++; held[i] = tick; continue; }
      core.pair(i, j);
    }
    homed[i] = own.homes;;$run.rule=$r;
  };$run.rule=$r;
  return waiters;
}finally{$run.rule=$r;$run.thing=$t}}

function holdsBack(waiters) {const $r=$run.rule,$t=$run.thing;try{
  
  
  if (unplaced.size > 0) {for (const t of $havingAt($s42, "physics/body", "physics/awake", "at", "size")) {let $g36=$run.rule=$runs($run.thing=t);
    const i = t.physics.body.id - 1, l = i < 1 || i >= top || owner[i] !== t || mine[i] === 0 || laid[i] !== tick ? undefined : links[i];
    if (l === undefined || l === null) continue;
    for (let q = 0; q < l.length; q++) {$run.rule=$g36;
      const k = l[q], j = jowner[k], sa = ja[k], sb = jb[k];
      if (!unplaced.has(k) || j === null || sa < 1 || sb < 0 || owner[sa] === null || (sb > 0 && owner[sb] === null)) continue;
      $run.rule=2;if ((laid[sa] !== tick && stands(owner[sa]) < 0) || (sb > 0 && laid[sb] !== tick && stands(owner[sb]) < 0)) continue;
      if (!j.physics.joint.placed) joined.places(j, sa, sb);
      if (j.physics.joint.placed) { unplaced.delete(k); jplaced[k] = 1; jdirty[k] = 1; };$run.rule=$g36;
    };$run.rule=$g36;
  };$run.rule=$r;$run.thing=$t;}
  
  if (unplaced.size > 0) for (const k of unplaced) {
    const sa = ja[k], sb = jb[k];
    if (sa === -2 || sb === -2) continue;
    if (sa > 0 && held[sa] !== tick && laid[sa] === tick && KIND[sa] === DYNAMIC) { held[sa] = tick; waiters++; }
    if (sb > 0 && held[sb] !== tick && laid[sb] === tick && KIND[sb] === DYNAMIC) { held[sb] = tick; waiters++; }
  }
  
  
  if (waiters > 0) {
    
    core.groups(mv, nmv, QT[10], held, tick, mine);
    for (let n = 0; n < nmv; n++) {
      const i = mv[n], l = links[i];
      if (l !== undefined && l !== null && KIND[i] === DYNAMIC) for (let q = 0; q < l.length; q++) { const k = l[q], o = ja[k] === i ? jb[k] : ja[k]; if (o > 0 && laid[o] === tick && KIND[o] === DYNAMIC) core.joins(i, o); }
    }
    for (let n = 0; n < nmv; n++) if (held[mv[n]] === tick) held[core.find(S.isl, mv[n])] = tick;
    for (let n = 0; n < nmv; n++) if (held[core.find(S.isl, mv[n])] === tick) held[mv[n]] = tick;
    
    
    let m = 0;
    for (let n = 0; n < S.na; n++) {
      const i = S.act[n], i3 = i * 3;
      if (held[i] !== tick) { S.act[m++] = i; continue; }
      KIND[i] = STATIC; unweighs(i); S.mark[i] &= -2; halts(i3); LV[i] = 0; last[i * 20 + 10] = last[i * 20 + 13] = NaN;
      if (landOff && !landKnown) { const t = owner[i], w = t != null && t.physics !== undefined ? t.physics.awake?.angularVelocity : undefined; if (w !== undefined) { const v = t.velocity; if (v.x !== 0 || v.y !== 0 || v.z !== 0) v.x = v.y = v.z = 0; if (w.x !== 0 || w.y !== 0 || w.z !== 0) w.x = w.y = w.z = 0; } }
    }
    S.na = m;
  }
}finally{$run.rule=$r;$run.thing=$t}}

function plays1(dt, h, part) {const $r=$run.rule,$t=$run.thing;try{
  const hs = HS[0];
  
  for (let i = wets, k; i > 0; i = k) { k = soaked[i] - 1; soaked[i] = 0; S.push.fill(0, i * 6, i * 6 + 6); }
  wets = 0;
  floats(h);
  if (own.pushes.n !== 0) impels(dt, part === 0);
  if (nloose) core.sweep(mv, nmv, hs);
  for (let k = 0; k < borne.length; k++) bears(borne[k], h);
  S.pushed = wets > 0;

  
  if (joined) for (let n = 0; n < S.na; n++) binds(S.act[n]);

  core.collide(hs);
  if (landCode?.CUTS?.length > 0) cuts();

  
  
  const mA = S.mA, mB = S.mB, nm = S.nm;
  let woke = 0, rn = 0;
  for (let m = 0; m < nm; m++) {
    const a = mA[m], b = mB[m], mover = KIND[a] === STATIC ? b : a, rester = KIND[a] === STATIC ? a : b;
    
    if (KIND[a] === DYNAMIC && KIND[b] === DYNAMIC && (LOCK[a] & 4) !== (LOCK[b] & 4)) {
      const told = LOCK[a] & 4 ? a : b;
      if (keep[told] > keeper) { claimed[told] = tick; waker[told === a ? b : a] = tick; woke++; }
      continue;
    }
    if (KIND[mover] === STATIC || KIND[rester] !== STATIC || rests[rester] === 0) continue;
    const m3 = mover * 3;
    
    
    const fast = V[m3] * V[m3] + V[m3 + 1] * V[m3 + 1] + V[m3 + 2] * V[m3 + 2], spin = W[m3] * W[m3] + W[m3 + 1] * W[m3 + 1] + W[m3 + 2] * W[m3 + 2];
    if (KIND[mover] === KINEMATIC ? fast === 0 && spin === 0 : mine[mover] !== 0 && QUIET[mover] >= 0 && fast < 0.0025 && spin < Math.max(0.01, 0.0025 / (RAD[mover] * RAD[mover]))) continue;
    KIND[rester] = DYNAMIC; weighs(rester); core.turned(rester); core.active(rester, true); QUIET[rester] = 0;
    
    const its = owner[rester], ours = its !== null && its.at !== undefined && hasAuthority(its);
    woken[rester] = tick; rests[rester] = 0; mine[rester] = wall[mover] !== 0 ? 0 : ours ? 1 : mine[mover]; roused[rn++] = rester; roused[rn++] = mover;
    if (ours) rouse(its); else { waker[mover] = tick; woke++; }
    
    if (joined) binds(rester);
    
    last.fill(0, rester * 20 + 10, rester * 20 + 16);
  }
  if (woke > 0) {for (const t of $havingAt($s43, "physics/body", "physics/awake", "at", "size", "rotation", "velocity")) {const $h37=t;let $g37=$run.rule=$runs($run.thing=t);
    const i = t.physics.body.id - 1;
    if (i < 1 || i >= top || waker[i] !== tick || owner[i] !== t) continue;
    const i3 = i * 3;
    for (const c of $intersectingAt($s44, [t.at.space, X[i3], X[i3 + 1], X[i3 + 2], X[i3] + V[i3] * dt, X[i3 + 1] + V[i3 + 1] * dt, X[i3 + 2] + V[i3 + 2] * dt, RAD[i] + 0.05 + over], "size", "physics/body")) {$run.thing=c;
      const j = c.physics.body.id - 1;
      if (!slotIs(j, c)) continue;
      if (woken[j] === tick) rouse(c); else if (claimed[j] === tick && c.physics.awake !== undefined) c.physics.awake.keeper = keeper;
    };$run.thing=$h37;
  };$run.rule=$r;$run.thing=$t;}
  if (woke > 0) {for (let k = 0; k < going.length; k += 9) {$run.rule=$r;
    const i = going[k], i3 = i * 3;
    if (waker[i] !== tick) continue;
    for (const c of $intersectingAt($s45, [S.space[i], X[i3], X[i3 + 1], X[i3 + 2], X[i3] + V[i3] * dt, X[i3 + 1] + V[i3 + 1] * dt, X[i3 + 2] + V[i3 + 2] * dt, RAD[i] + 0.05 + over], "size", "physics/body")) {let $g39=$run.rule=$runs($run.thing=c);
      const j = c.physics.body.id - 1;
      if (j < 1 || j >= top || woken[j] !== tick || owner[j] !== c) continue;
      if (hasAuthority(c)) rouse(c);
    };$run.rule=$r;$run.thing=$t;
  };$run.rule=$r;}

  
  
  
  const from = S.np;
  for (let n = 0; n < rn; n += 2) {$run.rule=$r;
    const r = roused[n], r3 = r * 3, m3 = roused[n + 1] * 3, its = owner[r];
    LOCK[r] &= 7;
    V[r3] = V[m3]; V[r3 + 1] = V[m3 + 1]; V[r3 + 2] = V[m3 + 2];
    if (its === null || its === undefined || !lives(its)) continue;
    const x = X[r3], y = X[r3 + 1], z = X[r3 + 2], dx = V[r3] * dt, dy = V[r3 + 1] * dt, dz = V[r3 + 2] * dt;
    if (ground !== null) { ground.ready(r, QT, 0, 1, Math.ceil(tended), 1, -1); core.active(0, false); core.pair(0, r); }
    for (const c of $intersectingAt($s46, [its.at.space, x, y, z, x + dx, y + dy, z + dz, RAD[r] + REACH + over], "size", { not: "physics/none" })) {let $g40=$run.rule=$runs($run.thing=c);
      if (c === its || c.passable || (c.at.parent !== null && rides(c, its)) || (its.at.parent !== null && rides(its, c)) || wideN.has(c)) continue;
      let j = ($within("physics/body" , c) ? c.physics.body.id : walls.get(c) ?? 0) - 1;
      $run.rule=2;if (!(slotIs(j, c) && laid[j] === tick)) { if (vast(c) && cleared(c, x, y, z, x + dx, y + dy, z + dz, RAD[r])) continue; j = stands(c); if (j < 0) continue; }
      if (KIND[j] === KINEMATIC) core.active(j, true);
      core.pair(r, j);;$run.rule=$g40;
    };$run.rule=$r;$run.thing=$t;
    if (wideN.size > 0) { WIDE.length = 0; $run.rule=2;widely(r, its.at.space, x, y, z, RAD[r] + REACH, WIDE); for (let q = 0; q < WIDE.length; q++) core.pair(r, WIDE[q]);;$run.rule=$r; }
  };$run.rule=$r;
  if (rn > 0) {
    if (S.np > from) core.collides(from, hs);
    for (let n = 0; n < rn; n += 2) V.fill(0, roused[n] * 3, roused[n] * 3 + 3);
  }
  if (roused.length > 4096 && rn <= 1024) roused.length = 0;

  core.solve(hs, Math.max(1, Math.round(h * 120)));
  if (LH > 0) for (let n = 0; n < nmv; n++) { const i = mv[n]; if (KIND[i] !== STATIC) LF[i] += LV[i] * h; }
  return nm;
}finally{$run.rule=$r;$run.thing=$t}}
function breaks1(nm) {
  const mA = S.mA, mB = S.mB;
  
  
  
  const mN = S.mN, pF = S.pF, PS = core.PS, mF = S.mF, MS = core.MS;
  for (let m = 0; m < nm; m++) {
    if (!(tough[mA[m]] > 0) && !(tough[mB[m]] > 0)) continue;
    
    
    for (let side = 0; side < 2; side++) {
      const i = side === 0 ? mA[m] : mB[m], by = side === 0 ? mB[m] : mA[m], fast = S.mH[m * 2 + side];
      if (!(tough[i] > 0) || !(fast > tough[i])) continue;
      
      
      
      const blow = KIND[by] === DYNAMIC || rests[by] !== 0 ? fast * heft[by] / (heft[i] + heft[by]) : fast;
      if (!(blow > tough[i]) || struck[i] === tick || deep[i] === 3 || i === 0 || (deep[i] > 0 && tick - since[i] < 15) || held[i] === tick || held[by] === tick || !(Math.abs(X[i * 3]) < EDGE && Math.abs(X[i * 3 + 1]) < EDGE && Math.abs(X[i * 3 + 2]) < EDGE)) continue;
      const moves = KIND[i] === DYNAMIC && mine[i] === 1 && rests[i] === 0 && woken[i] !== tick, lies = KIND[by] !== STATIC && mine[by] === 1 && woken[by] !== tick && (KIND[i] === STATIC || woken[i] === tick);
      if (!moves && !lies) continue;
      
      let hard = 0, x = 0, y = 0, z = 0;
      for (let k = 0; k < mN[m]; k++) { const q = (m * 4 + k) * PS; hard += pF[q + 16]; x += pF[q + 18]; y += pF[q + 19]; z += pF[q + 20]; }
      if (hard <= 0) break;
      struck[i] = tick; struck[moves ? i : by] = tick;
      
      const way = side === 0 ? -1 : 1;
      blows.push(i, moves ? i : by, x / mN[m], y / mN[m], z / mN[m], blow / tough[i], by, fast, way * mF[m * MS], way * mF[m * MS + 1], way * mF[m * MS + 2]);
    }
  }
}
function touches1(nm, first, began) {
  const mA = S.mA, mB = S.mB;
  
  
  
  
  const mNew = S.mNew, mN = S.mN, mF = S.mF, pF = S.pF, MS = core.MS, PS = core.PS;
  for (let m = 0; m < nm; m++) {
    if (mNew[m] === 0) continue;
    const a = mA[m], b = mB[m], oa = a !== 0 && KIND[a] !== STATIC && wall[a] === 0 && mine[a] === 1, ob = KIND[b] !== STATIC && wall[b] === 0 && mine[b] === 1;
    let as = null, tell = 0, other = 0;
    if (!oa && !ob) { if (!(KIND[a] === KINEMATIC && wall[a] !== 0) && !(KIND[b] === KINEMATIC && wall[b] !== 0)) continue; }
    else {
      const o = oa ? b : a;
      tell = oa ? a : b;
      if (KIND[o] === DYNAMIC && mine[o] === 0 && woken[o] !== tick && (LOCK[o] & 4) !== 0) { other = keep[o]; if (!(keeper < other)) tell = 0; } else as = true;
    }
    const c = rowOf(began);
    let x = 0, y = 0, z = 0, j = 0;
    for (let k = 0; k < mN[m]; k++) { const q = (m * 4 + k) * PS; x += pF[q + 18]; y += pF[q + 19]; z += pF[q + 20]; j += pF[q + 16]; }
    const q = (began - first) * 4;
    touched[q] = a; touched[q + 1] = b; touched[q + 2] = tell; touched[q + 3] = other; contacts.as[began] = as;
    c.x = x / mN[m]; c.y = y / mN[m]; c.z = z / mN[m]; c.nx = mF[m * MS]; c.ny = mF[m * MS + 1]; c.nz = mF[m * MS + 2]; c.impulse = j; c.speed = j * (S.im[a] + S.im[b]);
    began++;
  }
  return began;
}

const RESTED = [], TURNED = [], STOOD = [];
function writes1() {const $r=$run.rule,$t=$run.thing;try{
  
  if (blows.length > 0 && asksShards()) {for (const t of $havingAt($s47, "physics/body", "physics/awake", "at", "size", "rotation", "velocity")) {let $g41=$run.rule=$runs($run.thing=t);
    const i = t.physics.body.id - 1;
    if (i < 1 || i >= top || struck[i] !== tick || laid[i] !== tick || owner[i] !== t || mine[i] === 0 || held[i] === tick) continue;
    if (shards.blown(blows, i, owner, broken)) laid[i] = tick - 1;
  };$run.rule=$r;$run.thing=$t;}
  
  let nr = 0, nt = 0, ns = 0;
  for (const t of $havingAt($s48, "physics/body", "physics/awake", "at", "size", "rotation", "velocity")) {let $g42=$run.rule=$runs($run.thing=t);
    const b = t.physics.body, v = t.velocity, w = t.physics.awake.angularVelocity, q = t.rotation, i = b.id - 1;
    if (i < 1 || i >= top || laid[i] !== tick || mine[i] === 0 || held[i] === tick || owner[i] !== t) continue;
    const i3 = i * 3, i4 = i * 4, L = i * 20, kin = KIND[i] === KINEMATIC;
    if (kin) {
      
      if (V[i3] === 0 && V[i3 + 1] === LV[i] && V[i3 + 2] === 0 && W[i3] === 0 && W[i3 + 1] === 0 && W[i3 + 2] === 0) { if (++quiet[i] > 15) { quiet[i] = 0; STOOD[ns++] = i; askedIn[i] = askedIn[i] === lying ? SLEPT + lying + settled : -1; $drop(t.physics, "awake"); } continue; }
      quiet[i] = 0;
      if (rider[i] === 1 || (v.x === 0 && v.y === 0 && v.z === 0 && w.x === 0 && w.y === 0 && w.z === 0)) continue;
    }
    
    
    if (!(Math.abs(X[i3]) < EDGE && Math.abs(X[i3 + 1]) < EDGE && Math.abs(X[i3 + 2]) < EDGE && Q[i4 + 3] === Q[i4 + 3])) {
      if (seen(L)) nears(last[L], last[L + 1], last[L + 2], last[L + 3], RAD[i]);
      last[L + 1] = NaN; last[L + 10] = last[L + 11] = last[L + 12] = last[L + 13] = last[L + 14] = last[L + 15] = 0;
      V[i3] = V[i3 + 1] = V[i3 + 2] = W[i3] = W[i3 + 1] = W[i3 + 2] = LV[i] = LF[i] = 0;
      v.x = 0; v.y = 0; v.z = 0;
      if (!kin) b.asleep = true;
      $drop(t.physics, "awake");
      continue;
    }
    
    
    
    const still = !kin && REST[i] === 1;
    
    let px = X[i3], py = X[i3 + 1] - LF[i], pz = X[i3 + 2];
    const ox = off[i3], oy = off[i3 + 1], oz = off[i3 + 2];
    if (ox !== 0 || oy !== 0 || oz !== 0) { const qx = Q[i4], qy = Q[i4 + 1], qz = Q[i4 + 2], qw = Q[i4 + 3], tx = 2 * (qy * oz - qz * oy), ty = 2 * (qz * ox - qx * oz), tz = 2 * (qx * oy - qy * ox); px -= ox + qw * tx + qy * tz - qz * ty; py -= oy + qw * ty + qz * tx - qx * tz; pz -= oz + qw * tz + qx * ty - qy * tx; }
    if (still || Math.abs(px - last[L + 1]) + Math.abs(py - last[L + 2]) + Math.abs(pz - last[L + 3]) > 5e-4) {
      t.at.x = px; t.at.y = py; t.at.z = pz;
      const bx = t.at.x, by = t.at.y, bz = t.at.z;
      
      if (Math.abs(bx - px) + Math.abs(by - py) + Math.abs(bz - pz) > 1e-4) { last[L + 1] = NaN; continue; }
      last[L + 1] = bx; last[L + 2] = by; last[L + 3] = bz;
    }
    const same = Q[i4] * last[L + 16] + Q[i4 + 1] * last[L + 17] + Q[i4 + 2] * last[L + 18] + Q[i4 + 3] * last[L + 19];
    if (still || !(same * same > 0.9999998)) {
      const s = same < 0 ? -1 : 1;
      q.qx = s * Q[i4]; q.qy = s * Q[i4 + 1]; q.qz = s * Q[i4 + 2]; q.qw = s * Q[i4 + 3]; last[L + 4] = NaN;
      if (kin) TURNED[nt++] = i; else { last[L + 16] = q.qx; last[L + 17] = q.qy; last[L + 18] = q.qz; last[L + 19] = q.qw; }
    }
    if (kin) continue;
    if (still) {
      v.x = 0; v.y = 0; v.z = 0; b.asleep = true;
      V[i3] = V[i3 + 1] = V[i3 + 2] = W[i3] = W[i3 + 1] = W[i3 + 2] = LV[i] = 0;
      last[L + 10] = last[L + 11] = last[L + 12] = last[L + 13] = last[L + 14] = last[L + 15] = 0; RESTED[nr++] = i; rests[i] = 1; askedIn[i] = -2;
      $drop(t.physics, "awake");
      continue;
    }
    const whole = driven[i] === tick;
    const vy = V[i3 + 1] - LV[i], v2 = V[i3] * V[i3] + vy * vy + V[i3 + 2] * V[i3 + 2], w2 = W[i3] * W[i3] + W[i3 + 1] * W[i3 + 1] + W[i3 + 2] * W[i3 + 2], sv = 0.05 + 0.05 * Math.sqrt(v2), sw = 0.05 + 0.05 * Math.sqrt(w2);
    
    if (whole || (v2 < 0.0025) !== (last[L + 10] * last[L + 10] + last[L + 11] * last[L + 11] + last[L + 12] * last[L + 12] < 0.0025) || !(Math.abs(V[i3] - last[L + 10]) + Math.abs(vy - last[L + 11]) + Math.abs(V[i3 + 2] - last[L + 12]) <= sv)) { v.x = V[i3]; v.y = vy; v.z = V[i3 + 2]; last[L + 10] = v.x; last[L + 11] = v.y; last[L + 12] = v.z; }
    if (whole || (w2 < 0.01) !== (last[L + 13] * last[L + 13] + last[L + 14] * last[L + 14] + last[L + 15] * last[L + 15] < 0.01) || !(Math.abs(W[i3] - last[L + 13]) + Math.abs(W[i3 + 1] - last[L + 14]) + Math.abs(W[i3 + 2] - last[L + 15]) <= sw)) { w.x = W[i3]; w.y = W[i3 + 1]; w.z = W[i3 + 2]; last[L + 13] = w.x; last[L + 14] = w.y; last[L + 15] = w.z; }
  };$run.rule=$r;$run.thing=$t;
  settlesAll(RESTED, nr, false); settlesAll(STOOD, ns, true);
  
  for (let k = 0; k < nt; k++) { const i = TURNED[k], L = i * 20, t = owner[i]; spun(t); last[L + 16] = PL[4]; last[L + 17] = PL[5]; last[L + 18] = PL[6]; last[L + 19] = PL[7]; }
}finally{$run.rule=$r;$run.thing=$t}}
function pushed(i, fx, fy, fz, tx, ty, tz) {
  const P = S.push, IW = S.iw, i6 = i * 6, im = S.im[i];
  if (soaked[i] === 0) { soaked[i] = wets + 1; wets = i; }
  P[i6] += fx * im; P[i6 + 1] += fy * im; P[i6 + 2] += fz * im;
  P[i6 + 3] += IW[i6] * tx + IW[i6 + 1] * ty + IW[i6 + 2] * tz; P[i6 + 4] += IW[i6 + 1] * tx + IW[i6 + 3] * ty + IW[i6 + 4] * tz; P[i6 + 5] += IW[i6 + 2] * tx + IW[i6 + 4] * ty + IW[i6 + 5] * tz;
}

function bears(i, h) {
  const i3 = i * 3, i6 = i * 6, g = pull(), P = S.push;
  if (!(g > 0)) return;
  const x = gravity[0] / g, y = gravity[1] / g, z = gravity[2] / g, f = -heft[i] * Math.max(0, g + (V[i3] / h + P[i6]) * x + (V[i3 + 1] / h + P[i6 + 1]) * y + (V[i3 + 2] / h + P[i6 + 2]) * z);
  pushed(i, f * x, f * y, f * z, 0, 0, 0);
}





const WAY = 0.5, THROW = 16, CUBE = 2 * WAY * THROW, lookedIn = new Map(), anew1 = [];
let looks = 0, still = true, cubes = 0, anews = 0;
const cell = (x) => Math.floor(x / CUBE), flat = (x, z) => x * 2097152 + z;
function unnears(t) { if (!still) anew1[anews++] = t; }

function seeksBy(space, ax, ay, az, bx, by, bz, r) {const $r=$run.rule,$t=$run.thing;try{
  if (!unasked.size) return;
  for (const c of $intersectingAt($s49, [space, ax, ay, az, bx, by, bz, r], "size", { not: ["physics/moving", "physics/none"] })) {let $g43=$run.rule=$runs($run.thing=c);if (unasked.has(c) && !clears(c, ax, ay, az, bx, by, bz, r)) {$run.rule=2;seeks(c, true, 0);;$run.rule=$g43;};};$run.rule=$r;$run.thing=$t;
  for (let k = wideBy(space, ax, ay, az, bx, by, bz, r, WTHINGS) - 1; k >= 0; k--) if (unasked.has(WTHINGS[k]) && !clears(WTHINGS[k], ax, ay, az, bx, by, bz, r)) {$run.rule=2;seeks(WTHINGS[k], true, 0);;$run.rule=$r;};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function nearing() {const $r=$run.rule,$t=$run.thing;try{
  const anew = still, r = WAY * THROW;
  still = false;
  
  if (anew || cubes > 65536) looks++;
  if (cubes > 65536) { lookedIn.clear(); cubes = 0; }
  let most = 0, far = -1;
  for (let n = 0; n < nmv; n++) {
    const i = mv[n], i3 = i * 3;
    const wx = V[i3] * WAY, wy = V[i3 + 1] * WAY, wz = V[i3 + 2] * WAY, way = wx * wx + wy * wy + wz * wz;
    if (way > most) most = way;
    if (mine[i] === 0) continue;
    if (way > far) far = way;
    const sp = S.space[i], x = X[i3] - r, y = X[i3 + 1] - r, z = X[i3 + 2] - r;
    if (!(way < EDGE * EDGE)) continue;
    const ax = cell(x), up = cell(y), az = cell(z), bx = cell(x + wx), top1 = cell(y + wy), bz = cell(z + wz), from = flat(ax, az), to = flat(bx, bz);
    const fast = way > CUBE * CUBE, at = fast ? -looks : looks;
    
    const i6 = 6 * (fast ? (Math.imul(from + 31 * up + sp, 0x9e3779b1) + Math.imul(to + 31 * top1, 0x85ebca6b) >>> 16) & (S.cap - 1) : i);
    if (sought[i6 + 5] === at && sought[i6] === from && sought[i6 + 1] === up && sought[i6 + 2] === to && sought[i6 + 3] === top1 && sought[i6 + 4] === sp) continue;
    sought[i6] = from; sought[i6 + 1] = up; sought[i6 + 2] = to; sought[i6 + 3] = top1; sought[i6 + 4] = sp; sought[i6 + 5] = at;
    
    if (fast) {
      seeksBy(sp, (ax + 1) * CUBE, (up + 1) * CUBE, (az + 1) * CUBE, (bx + 1) * CUBE, (top1 + 1) * CUBE, (bz + 1) * CUBE, r * (1 + Math.sqrt(3)));
      continue;
    }
    looksIn(sp, ax, up, az);
    if (from !== to || up !== top1) looksIn(sp, bx, top1, bz);
  }
  MT[1] = Math.sqrt(most) / WAY * QT[10]; MT[2] = pull() * QT[10] * QT[10];
  const reach = far < 0 ? 0 : Math.sqrt(far) + r;
  for (const c of $changedAt($s50, "size", "at")) {let $g44=$run.rule=$runs($run.thing=c);if (!anew && unasked.has(c)) {$run.rule=2;seeks(c, met.has(c), reach);;$run.rule=$g44;};};$run.rule=$r;$run.thing=$t;
  
  while (anews > 0) {$run.rule=$r; const c = anew1[--anews]; anew1[anews] = null; if (!anew && lives(c) && unasked.has(c)) {$run.rule=2;seeks(c, false, reach);;$run.rule=$r;} };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

export function looksBy(space, x, y, z, px, py, pz) {
  const r = WAY * THROW, cx = cell(x - r), cy = cell(y - r), cz = cell(z - r);
  if (cx !== cell(px - r) || cy !== cell(py - r) || cz !== cell(pz - r)) looksIn(space, cx, cy, cz);
}

function came1(t) {const $r=$run.rule,$t=$run.thing;try{
  const a = t.at;
  if (!a || !unasked.has(t) || !lookedIn.size) return;
  if (a.parent === null) { PL[0] = a.space; PL[1] = a.x; PL[2] = a.y; PL[3] = a.z; } else if (!placed(t)) return;
  const here = lookedIn.get(PL[0] | 0)?.get(flat(cell(PL[1]), cell(PL[3])))?.get(cell(PL[2])) === looks;
  if (here || wideN.has(t)) {$run.rule=2;seeks(t, here, WAY * THROW);;$run.rule=$r;}
}finally{$run.rule=$r;$run.thing=$t}}

function looksIn(space, cx, cy, cz) {const $r=$run.rule,$t=$run.thing;try{
  let by = lookedIn.get(space); if (by === undefined) lookedIn.set(space, (by = new Map()));
  $run.rule=2;if (!DRAWS && drawnLate.size > 0) { LOOKER[0] = space; LOOKER[1] = (cx + 1) * CUBE; LOOKER[2] = (cy + 1) * CUBE; LOOKER[3] = (cz + 1) * CUBE; nexts(); };$run.rule=$r;
  for (let q = 0; q < 4; q++) {
    const x = cx + (q & 1), z = cz + (q >> 1), key = flat(x, z); let ys = by.get(key); if (ys === undefined) by.set(key, (ys = new Map()));
    for (let k = 0; k < 2; k++) {
      const y = cy + k;
      if (ys.get(y) === looks) continue;
      ys.set(y, looks); cubes++;
      const a = (x + 0.5) * CUBE, b = (y + 0.5) * CUBE, c = (z + 0.5) * CUBE;
      seeksBy(space, a, b, c, a, b, c, CUBE * 0.8660254);
    }
  }
}finally{$run.rule=$r;$run.thing=$t}}

function seeks(c, here, reach) {const $q=$run.rule,$t=$run.thing;let $r=$q;try{
  const asks = meshed(c) && reads(c);
  if (!asks || !asks.length) return void unasked.delete(c);
  if (!here) {
    met.add(c);
    if (!placed(c)) return;
    for (const m of $nearAt($s51, PL, spanOf(c) + 2 * reach, "physics/body")) {let $g45=$run.rule=$runs($run.thing=m); const b = m.physics.body, i = b.id - 1; if (!b.fixed && slotIs(i, m) && mine[i] === 1 && !clears(c, m.at.x, m.at.y, m.at.z, m.at.x, m.at.y, m.at.z, 2 * reach)) { here = true; {$run.rule=$r=$g45;break;} } };$run.rule=$r;$run.thing=$t;
    if (!here) return;
  }
  
  $run.rule=2;if (unknown(c) && vast(c)) return;
  unasked.delete(c);
  wrap.plain(c, asks);
  if (!squared(c)) asksHull();;$run.rule=$r;
}finally{$run.rule=$q;$run.thing=$t}}


function impels(h, first) {
  const P = own.pushes, f = P.f;
  for (let k = 0, o = 0; k < P.n; k++, o += 6) {
    const t = P.of[k], i = slotOf(t);
    if (i < 0 || mine[i] === 0 || laid[i] !== tick || S.kind[i] !== DYNAMIC || !(h > 0) || !(Math.abs(f[o]) + Math.abs(f[o + 1]) + Math.abs(f[o + 2]) < 1e12)) continue;
    P.done[k] = true;
    const x = f[o] / h, y = f[o + 1] / h, z = f[o + 2] / h;
    if (f[o + 3] !== f[o + 3]) { pushed(i, x, y, z, 0, 0, 0); continue; }
    if (first) { middle(i, S.q, i * 4, MID, 0); f[o + 3] -= MID[0]; f[o + 4] -= MID[1]; f[o + 5] -= MID[2]; }
    core.turned(i);
    const px = f[o + 3], py = f[o + 4], pz = f[o + 5];
    pushed(i, x, y, z, py * z - pz * y, pz * x - px * z, px * y - py * x);
  }
}

own.speed = (t, x, y, z, out) => {
  if (!began || S.cap < top) return false;
  const i = (t?.physics?.body?.id ?? 0) - 1, i3 = i * 3;
  if (!slotIs(i, t) || t.physics.awake === undefined || laid[i] !== tick || held[i] === tick) return false;
  if (aside(i)) spun(t); middle(i, PL, 4, MID, 0); const a = t.at, px = x - a.x - MID[0], py = y - a.y - MID[1], pz = z - a.z - MID[2], V = S.v, W = S.w, P = own.pushes;
  let vx = V[i3], vy = V[i3 + 1] - S.lv[i], vz = V[i3 + 2], wx = W[i3], wy = W[i3 + 1], wz = W[i3 + 2];
  
  if (P.n !== 0 && P.last !== undefined && mine[i] !== 0 && S.kind[i] === DYNAMIC) for (let k = P.last.get(t) ?? -1, f = P.f, im = S.im[i], IW = S.iw, i6 = i * 6, now = time.now, turns = false; k >= 0; k = P.prev[k]) {
    if (P.done[k] || !(k < P.old || P.when[k] < now)) continue;
    const o = k * 6, jx = f[o], jy = f[o + 1], jz = f[o + 2]; if (!(Math.abs(jx) + Math.abs(jy) + Math.abs(jz) < 1e12)) continue;
    vx += jx * im; vy += jy * im; vz += jz * im; if (f[o + 3] !== f[o + 3]) continue;
    if (!turns) { core.turned(i); turns = true; }
    const rx = f[o + 3] - MID[0], ry = f[o + 4] - MID[1], rz = f[o + 5] - MID[2], tx = ry * jz - rz * jy, ty = rz * jx - rx * jz, tz = rx * jy - ry * jx;
    wx += IW[i6] * tx + IW[i6 + 1] * ty + IW[i6 + 2] * tz; wy += IW[i6 + 1] * tx + IW[i6 + 3] * ty + IW[i6 + 4] * tz; wz += IW[i6 + 2] * tx + IW[i6 + 4] * ty + IW[i6 + 5] * tz;
  }
  out[0] = vx + wy * pz - wz * py; out[1] = vy + wz * px - wx * pz; out[2] = vz + wx * py - wy * px;
  return true;
};

own.holds = (t) => { if (!began || S.cap < top) return false; const i = slotOf(t); return i >= 0 && held[i] === tick; };

own.set = (t) => { if (!began || S.cap < top || t == null) return; const b = t.physics?.body, i = slotOf(t), L = i * 20; if (i < 0 || !seen(L) || (b !== undefined && (!b.kinematic || t.physics.awake === undefined))) return; stir(i); last[L + 1] = NaN; askedIn[i] = -1; went[i] = 0; };

own.rouse = (t) => { if (t == null || t.physics === undefined) return; const aw = t.physics.awake; if (aw === undefined) rouse(t); else if (aw.keeper !== keeper) aw.keeper = keeper; };




function about(all) {
  if (all.about === undefined) {
    const v = [], lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (const c of all) for (let i = 0; i < c.length; i++) { v.push(c[i]); if (c[i] < lo[i % 3]) lo[i % 3] = c[i]; if (c[i] > hi[i % 3]) hi[i % 3] = c[i]; }
    const h = breaks.hull(v).is; all.about = [h === null ? 0 : h.volume, ...lo.map((l, i) => (l + hi[i]) / 2), ...lo.map((l, i) => (hi[i] - l) / 4)];
  }
  return all.about;
}
function floats(dt) {
  const lq = own.liquid;
  if (lq === null) return;
  const under = lq.under, lift = lq.lift, high = lq.high !== null && lq.high !== undefined ? lq.high[0] : Infinity;
  const up = -gravity[1] * lq.density, lose = Math.min(1, lq.drag * dt) / dt, R = S.R, E = S.ext, sum = RUN;
  for (let m = 0; m < nmv; m++) {
    const i = mv[m], i3 = i * 3, sp = S.space[i];
    if (mine[i] === 0 || KIND[i] !== DYNAMIC) continue;
    
    const x0 = X[i3], lf = LF[i], y0 = X[i3 + 1] - lf, z0 = X[i3 + 2];
    if (high > -Infinity && X[i3 + 1] - RAD[i] > high) continue;
    const lw = S.lv[i], calm = afl[i] === 1 && lift !== null, of = owner[i];
    if (!(under(sp, x0, y0, z0, of) - lf > -RAD[i])) continue;
    let cx = 0, cy = 0, cz = 0;
    if (lq.flow !== null) { lq.flow(sp, x0, y0, z0, FLOW); cx = FLOW[0]; cy = FLOW[1]; cz = FLOW[2]; }
    core.turned(i);
    const i9 = i * 9, shape = S.shape[i], k = shape === 0 ? 0.375 : 0.5;
    let ex = E[i3] * k, ey = (shape === 1 ? E[i3 + 1] + E[i3] : E[i3 + 1]) * k, ez = E[i3 + 2] * k, vol = S.vol[i], mx = 0, my = 0, mz = 0;
    if (lq.hollow !== null && sized[i] !== null && lq.hollow(of) && (breaks || asksHull())) { const b = about(sized[i]); vol = b[0]; mx = b[1]; my = b[2]; mz = b[3]; ex = b[4]; ey = b[5]; ez = b[6]; }
    
    const tall = 2 * (Math.abs(R[i9 + 1]) * ex + Math.abs(R[i9 + 4]) * ey + Math.abs(R[i9 + 7]) * ez) + 1e-6, part = vol / 8, m8 = heft[i] / 8;
    let wet = 0, dry = 0; sum.fill(0);
    for (let n = 0; n < 8; n++) {
      const lx = mx + (n & 1 ? ex : -ex), ly = my + (n & 2 ? ey : -ey), lz = mz + (n & 4 ? ez : -ez);
      const rx = lx * R[i9] + ly * R[i9 + 3] + lz * R[i9 + 6], ry = lx * R[i9 + 1] + ly * R[i9 + 4] + lz * R[i9 + 7], rz = lx * R[i9 + 2] + ly * R[i9 + 5] + lz * R[i9 + 8];
      const px = x0 + rx, py = y0 + ry, pz = z0 + rz;
      const ux = V[i3] + W[i3 + 1] * rz - W[i3 + 2] * ry - cx, uy = V[i3 + 1] + W[i3 + 2] * rx - W[i3] * rz - cy - lw, uz = V[i3 + 2] + W[i3] * ry - W[i3 + 1] * rx - cz;
      
      let sunk = (under(sp, px, py, pz, of) - (calm ? lift(sp, px, py, pz) : 0) - (uy + cy) * dt) / tall + 0.5;
      if (!(sunk > 0)) { dry++; continue; }
      if (sunk > 1) sunk = 1; else dry++;
      wet++;
      const jx = -m8 * sunk * lose * ux, jy = -m8 * sunk * lose * uy, jz = -m8 * sunk * lose * uz, by = part * sunk;
      sum[6] += by; sum[7] -= rz * by; sum[8] += rx * by;
      sum[0] += jx; sum[1] += jy; sum[2] += jz; sum[3] += ry * jz - rz * jy; sum[4] += rz * jx - rx * jz; sum[5] += rx * jy - ry * jx;
    }
    const aside = sum[6];
    if (aside > 0) { const along = (lq.density * aside) / 2, b = (up * heft[i]) / (heft[i] + along); pushed(i, +sum[0], sum[1] + 1.5 * b * aside, +sum[2], sum[3] + b * sum[7], +sum[4], sum[5] + b * sum[8]); }
    if (lq.stirs !== null && wet > 0) lq.stirs(of, sp, x0, z0, E[i3] + E[i3 + 2], dry > 0 ? (tall * wet) / 8 : 0);
  }
}

let framed = null;

function leaves1() { const f = own.frames ?? null, saw = f === null || f !== framed; framed = f; if (saw) { contacts.frames?.(); broken.frames?.(); } const now = saw ? 0 : time.now; contacts.leaves(own.contacts, own.turns, now); broken.leaves(own.broken, undefined, now); }

const lulls = () => { if (!((own.contacts.read || own.broken.read) && own.contacts.length + own.broken.length + contacts.came !== 0)) return ears[0].wake && "loop"; ears[0].wake?.(); ears[1].wake?.(); };


const heeds = () => {const $r=$run.rule,$t=$run.thing;try{
  for (const t of $changedAt($s52, "physics/touch")) {let $g46=$run.rule=$runs($run.thing=t);
    const p = t.physics.touch, a = p.a, b = p.b;
    
    if (p.mine || p.other === keeper || b === null || (a === null && !p.land)) continue;
    const k = contacts.n + contacts.came++, c = rowOf(k);
    contacts.as[k] = p.other === 0 ? false : null;
    c.a = p.land ? null : a; c.b = b; c.x = p.at.x; c.y = p.at.y; c.z = p.at.z; c.nx = p.n.x; c.ny = p.n.y; c.nz = p.n.z; c.impulse = p.impulse; c.speed = p.speed;
  };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}, ears = [on("tick", () => {
  heeds(); contacts.ticks(own.contacts, own.turns); broken.ticks(own.broken); wallsHeard(); return lulls();
}), on("flush", () => { leaves1(); heeds(); own.clock ??= () => performance.now(); return lulls(); })];

function toldHits(first) {
  const hear = touch.struck;
  for (let k = first; k < contacts.n; k++) { const c = contacts.rows[k]; if (hear != null) hear(c); else if (c.a?.sound?.hit || c.b?.sound?.hit) (touch.late ??= []).push({ ...c, when: time.now }); }
  const late = touch.late; if (hear != null || late == null) return;
  late.keeps = contacts.keeps; while (late.length > 0 && late[0].when < time.now - late.keeps) late.shift();
}
export { K, BS, BC, BN, SC, aside, cutOf, depth, relays, rootOf, rouse, scatters, seen, stands, stir, unmoved, worded };

;$run.rule=2;$module("physics/glue.js",$m,{"step":"each"});
