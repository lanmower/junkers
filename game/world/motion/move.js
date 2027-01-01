import{changedAt as $changedAt,goneAt as $goneAt,havingAt as $havingAt,intersectingAt as $intersectingAt,module as $module,on,perPlayer,time,watch,worldPosition}from"../../../spawn/core/world.mjs";import{hasAuthority,runs as $runs}from"../../../spawn/net/authority.mjs";import{me}from"../../../spawn/net/players.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./move.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("motion/move.js",69,0),$s1=$site("motion/move.js",558,1),$s2=$site("motion/move.js",559,2),$s3=$site("motion/move.js",593,3),$s4=$site("motion/move.js",599,4),$s5=$site("motion/move.js",627,5),$s6=$site("motion/move.js",632,6),$s7=$site("motion/move.js",633,7),$s8=$site("motion/move.js",633,8),$s9=$site("motion/move.js",640,9),$s10=$site("motion/move.js",644,10),$s11=$site("motion/move.js",645,11),$s12=$site("motion/move.js",646,12);



import { bodies } from "../lib/bodies.mjs";
import { LAND } from "../land/words.js";
import * as early from "../ray/near.js";
import { ROUND } from "../ray/round.js";
import { own } from "../physics/share.js";
import { asked } from "../physics/asked.js";
import { HEARD } from "../lib/cube.mjs";
import { feet } from "../mesh/feet.js";
import { SPACE } from "../position/position.js";
import "../lib/beside.mjs"; import "./went.js";

bodies.moves = (t) => t.motion?.move; bodies.aloft = (t) => t.motion?.move?.airborne;

export const schema = { x: "f32", y: "f32", z: "f32", vy: "f32", step: "f32", wings: "f32", hands: "bool", airborne: "bool", swims: "bool", climbs: "bool", stands: "bool", bx: "f32", bz: "f32", fx: "f32", fz: "f32", gx: "f32", gy: "f32", gz: "f32", lip: "i32", wall: "f32", skew: "f32" };
export const local = ["x", "y", "z", "vy", "fx", "fz", "gx", "gy", "gz"];
export const moment = true;
export const shader = `fn motionCarries(k: Thing) -> vec3f { return vec3f(motion_move_bx(k), 1.0 - max(motion_move_airborne(k), motion_move_swims(k)), motion_move_bz(k)); }
fn motionStands(k: Thing) -> f32 { return motion_move_stands(k); }
fn motionClimbs(k: Thing) -> f32 { return motion_move_climbs(k); }
fn motionLip(k: Thing) -> f32 { return f32(motion_move_lip(k)) * 0.001; }
fn motionWalled(k: Thing) -> f32 { return motion_move_wall(k); }
fn motionSkewed(k: Thing) -> f32 { return motion_move_skew(k); }
fn motionSteps(k: Thing) -> f32 { let s = motion_move_step(k); return select(0.25 * size_y(k), s, s > 0.0); }`;






const ON = 0.02, LEAN = 0.04, SETS = 24, PUSH = 2500, REACH = 0.53;
const FLOAT = 2 ** -22;

const drive = { has: (t) => t.motion?.move !== undefined, goes: (t, x, y, z) => { const m = t.motion?.move; if (m === undefined) return; m.x = x; m.z = z; if (y > 1) m.y = y; else if (m.y !== 0) m.y = 0; }, reach: (t) => (t.motion?.move?.hands ? REACH : 0), turns: true, each: false };
(own.drives ??= []).push(drive); on("end", () => { const k = own.drives.indexOf(drive); if (k >= 0) own.drives.splice(k, 1); });
const hit = own.hit, AT = [0, 0, 0];

const MOVES = new Map(), awake = [], NONE = [], BODY = { x: 0, z: 0, feet: 0, knee: 0, head: 0, broad: 0, tall: 0, wide: 0, seen: 0, self: null, put: null, was: undefined, look: 0, room: 0, met: 0 },
  putOf = (t) => { let p = MOVES.get(t); if (!p) MOVES.set(t, p = { t, i: -1, h: -2, l: -2, d: -Infinity, by: null, a: null }); return p; };







const FAT = 1, SLACK = 0.01;
let strays = 1, trod = 0, strode = 0, ruled = false, sifted = true, alone = false;
function nearStray(space, x, z, r) {
  for (let i = 0; i < awake.length; i++) {
    const C = awake[i].a?.c;
    if (!C || (C[0] === 0 && C[8] === 0) || C[1] !== space) continue;
    const dx = C[2] - x, dz = C[3] - z, d = C[6] + r + FAT;
    if (dx * dx + dz * dz <= d * d) C[0] = C[8] = 0;
  }
}
function strayOf(c) {
  const a = c.at; if (a === undefined) { strays++; return; }
  const s = c.size, r = s !== undefined ? 0.5 * Math.hypot(s.x, s.y, s.z) : 0;
  if (a.parent !== null) { if (worldPosition(c, HERE)) nearStray(HERE[0], HERE[1], HERE[3], r); else strays++; }
  else nearStray(a.space, a.x, a.z, r);
}
function strayed() {
  const some = alone; sifted = true; alone = false;
  if (!some) return strays++;
  for (const c of $changedAt($s0, 0, "at", "size")) {
    const p = MOVES.get(c);
    if (!p?.a || c.at.parent !== null || !left(c, p.a)) {
      if (p?.a && p.a[0] === p.a[0] && c.at !== undefined) { const s = c.size; nearStray(c.at.space, p.a[0], p.a[2], s !== undefined ? 0.5 * Math.hypot(s.x, s.y, s.z) : 0); }
      strayOf(c);
    }
  }
}

const came = (own.came = { push: (c, reach, at) => { stands.get(c)?.forEach(lists); if (reach > 0 && still.size !== 0) wakes(at[0], at[1], at[2], at[3], reach); } }); on("end", () => { if (own.came === came) own.came = null; });

let self = null, bodied = false, layer = 0, mask = 0, inside = false, asks = early, near = null, ins = NONE;

function passes(c) {
  if (c === self || (ins !== NONE && ins.includes(c))) return true;
  if (!bodied || c.physics === undefined) return false;
  const b = c.physics.body;
  return b !== undefined && !((mask >>> b.layer) & 1 && (b.mask >>> layer) & 1);
}

function along(space, x, y, z, dx, dy, dz, far) {
  if (near.n !== 0 || near.scattered) {
    const T = (own.ground?.SAID || !LAND.cast) && asks.START;
    if (T) { T[0] = +x; T[1] = +y; T[2] = +z; }
    if (asks.raycast(space, T ? void 0 : +x, T ? void 0 : +y, T ? void 0 : +z, +dx, dy, +dz, +far, passes, false, near) && (hit.thing !== null || hit.scattered)) return +hit.distance;
  }
  return -1;
}

function deep(space, x, y, z) {
  if (LAND.depth === null) return -Infinity;
  const Y = LAND.y; if (Y?.[2] === undefined) return +LAND.depth(space, +x, +y, +z);
  Y[0] = +y; Y[1] = +x; Y[2] = +z; LAND.depth(space); return +Y[0];
}


function floor(space, x, y, z, far, up, top) {
  if (LAND.depth === null) return -Infinity;
  const d = deep(space, x, y, z); if (d > ON) return deep(space, x, y + ON, z) <= 0 ? +ON : d;
  
  if (up > ON) { const o = deep(space, x, y + up, z), h = up + o; if (o < 0 && h > ON && deep(space, x, y + h - ON, z) > 0) return +h; }
  if (deep(space, x, y - ON, z) > 0) return d < -ON ? 0 : d;
  if (d === -Infinity || !(far > 0)) return -Infinity;
  
  if (d >= -far && deep(space, x, y + d - ON, z) > 0) return d;
  const Y = LAND.y; if (Y !== undefined) { Y[0] = y; Y[3] = far; }
  const l = top > -ON ? -1 : +LAND.cast(space, +x, Y === undefined ? y : undefined, +z, 0, -1, 0, Y?.[3] === undefined ? far : undefined, 1);
  return l < 0 ? -Infinity : -l;
}

function wider(space, x, y, z, far, up, ex, ez, under, top) {
  const a = floor(space, x + ex, y, z + ez, far, up, top);
  if (!(a > under + ON && a <= up)) return +under;
  const b = floor(space, x - ex, y, z - ez, far, up, top);
  return b > under + ON && b <= up ? (a < b ? a : b) : +under;
}



function comes(space, x, y, z, dx, dy, dz, step, foot) {
  
  if (dy !== 0) { rounds(x, y + dy, z, foot); if (dy > 0) ROUND.lo = ROUND.hi - dy; else ROUND.hi = ROUND.lo + step - foot - dy; if (asks.fits?.(space, BODY.wide - ROUND.r, true) !== false) return 1; }
  for (let k = 0, s = 1; k < 6; k++, s /= 2) {
    if (fits(space, x + dx * s, y + dy * s, z + dz * s, foot)) return s;
    if (k === 0 && !fits(space, x, y - Math.sign(dy) * ON, z, step)) return 1;
  }
  return 0;
}

function rounds(x, y, z, foot) { const half = BODY.tall / 2; ROUND.r = Math.max(BODY.wide - (Math.abs(x) + Math.abs(z)) * FLOAT, BODY.wide / 2); ROUND.x = x; ROUND.z = z; ROUND.lo = y - half + foot; ROUND.hi = y + Math.max(foot - half, 0, half - BODY.broad / 4); }
function fits(space, x, y, z, foot, tris) { rounds(x, y, z, foot); return asks.fits?.(space, BODY.wide - ROUND.r, false, tris) !== false; }




function corners(space, x, sole, z, nx, nz, step, r) {
  const d = along(space, x + nx * r, sole + step, z + nz * r, 0, -1, 0, step); if (!(d > 0)) return 0;
  const u = step - d; if (!(u > ON)) return 0;
  const met = along(space, x, sole + u - ON, z, nx, 0, nz, r); if (!(met >= 0)) return 0;
  AT[0] = (u >= r ? r : Math.sqrt((2 * r - u) * u)) - met;
  return AT[0] > 0 ? u - (r - Math.sqrt(Math.max(0, r * r - met * met))) : 0;
}





function barred(space, x, y, z, half, wide, step, ux, uz) {
  if (LAND.depth === null) return false;
  const sunk = deep(space, x, y - half, z); if (sunk > 0 && sunk <= step) y += sunk;
  for (let d = step, g = y - half, by = Math.max(step, ON); ; ) {
    AT[0] = x + ux * d; AT[1] = g + step; AT[2] = z + uz * d;
    const over = deep(space, AT[0], AT[1], AT[2]);
    if (over > 0) return true;
    g += Math.max(0, step + over);
    if (!((d += by) <= wide)) break;
  }
  const px = x + ux * wide, pz = z + uz * wide;
  AT[0] = px; AT[1] = Math.max(y, y - half + wide); AT[2] = pz;
  if (deep(space, px, AT[1], pz) > 0) return true;
  AT[1] = Math.max(y + half - wide / 2, AT[1]);
  const over = deep(space, px, AT[1], pz); return over > 0 && over > deep(space, x, AT[1], z) + ON;
}

const RING = [1, 0, 0.707, 0.707, 0, 1, -0.707, 0.707, -1, 0, -0.707, -0.707, 0, -1, 0.707, -0.707];
function rocky(space, x, y, z, gap) {
  let sx = 0, sz = 0;
  for (let k = 0; k < 3; k++) for (let a = 0; a < 16; a += 2) if (deep(space, x + RING[a] * gap, y + k * gap, z + RING[a + 1] * gap) > 0) { sx += RING[a]; sz += RING[a + 1]; }
  const long = Math.hypot(sx, sz);
  if (long < 0.5) return false;
  AT[0] = sx / long; AT[2] = sz / long;
  return true;
}

function landAlong(space, x, y, z, dx, dy, dz, far) {
  if (LAND.cast === null || LAND.depth === null) return far;
  if (deep(space, x, y, z) > 0) return 0;
  const Y = LAND.y; if (Y !== undefined) { Y[0] = y; Y[3] = far; }
  const l = +LAND.cast(space, +x, Y === undefined ? y : undefined, +z, dx, dy, dz, Y?.[3] === undefined ? far : undefined, 0.5);
  return l >= 0 && l < far ? l : far;
}

const gives = () => bodied && hit.thing?.physics?.body?.fixed === false;

function rockAlong(space, x, y, z, dx, dy, dz, far) {
  const rock = landAlong(space, x, y, z, dx, dy, dz, far), d = along(space, x, y, z, dx, dy, dz, rock);
  return d >= 0 && d < rock && !gives() ? d : rock;
}

function nears(space, x, y, z, fx, fz, gap, far) {
  let rock = far;
  for (let k = 0; k < 4; k++, y += gap) { const l = rockAlong(space, x, y, z, fx, 0, fz, far); if (l > 0 || k < 2 || rockAlong(space, x - fx * far, y, z - fz * far, fx, 0, fz, far) > 0) rock = Math.min(rock, l); }
  return rock;
}

function rises(space, x, y, z, up, half) { const d = rockAlong(space, x, y, z, 0, 1, 0, half + up); return d > 0 ? Math.max(0, d - half) : up; }

const sinks = (space, x, y, z) => { const lq = own.liquid, A = lq?.asked; return !lq ? 0 : lq.sinks ? (A[0] = space, A[1] = x, A[2] = z, A[3] = y, lq.sinks(), A[7]) : lq.under(space, x, y, z); };
const inland = (space, x, y, z, knee, gap) => deep(space, x, y + knee, z) > 0 || deep(space, x, y + gap * 0.133, z) > 0 || deep(space, x, y + gap, z) > 0;

function rockUnder(space, x, y, z, far) { const d = rockAlong(space, x, y, z, 0, -1, 0, far); return d < far ? d : -1; }




const HELD = { n: 0, range: 0, walls: null, things: [], slots: [], scattered: false }, walks = (c) => c.motion?.move !== undefined, open = (c) => walks(c) || passes(c) || HELD.things.includes(c);

function shuts(space, x, y, z, dx, dy, dz, far) {
  if (far > HELD.range && asks !== early) { HELD.walls = asks.around(space, x, Math.min(y, ROUND.lo), z, Math.max(y, ROUND.hi), far, open); HELD.range = far; }
  if (HELD.walls?.n === 0 && !HELD.walls.scattered) return false;
  for (let h = dy === 0 ? 0 : 2; h < 3; h++) if (asks.raycast(space, x, h === 2 ? y : h === 0 ? ROUND.lo : ROUND.hi, z, dx, dy, dz, far, open, false, HELD.walls) && (hit.thing !== null || hit.scattered)) return true;
  return false;
}

function outs(space, x, y, z, half, wide, flat) {
  const H = HELD; let best = Infinity; H.n = H.range = 0; H.walls = null;
  const at = asks.enclosing?.(H, x, y, z);
  H.things.length = H.n; near = H;
  
  let room = !(deep(space, x, y, z) > 0);
  if (!room && !(deep(space, x, y + half, z) > 0)) { room = true; y += 2 * half - landAlong(space, x, y + half, z, 0, -1, 0, 2 * half); }
  for (let past = 0; past < 2 && best === Infinity && (past === 0 ? H.n !== 0 || !room : !H.things.every(walks)); past++) for (let k = flat ? 2 : 0; k < 5; k++) {
    const dx = k === 2 ? 1 : k === 3 ? -1 : 0, dy = k === 4 ? 1 : 0, dz = k === 0 ? 1 : k === 1 ? -1 : 0, e = dy === 0 ? wide : half, v = dy === 0 ? at : y;
    let r = e + ON;
    while (r < best && r < 1e7 && (along(space, x + dx * r, v + dy * r, z + dz * r, dx, dy, dz, e + ON) === 0 || (!room && deep(space, x + dx * r, y + dy * r, z + dz * r) > 0))) r *= 2;
    const d = along(space, x + dx * r, v + dy * r, z + dz * r, -dx, -dy, -dz, r), by = dy > 0 ? e : hit.vx !== 0 || hit.vz !== 0 ? 0 : Math.min(wide, r - d), out = d > 0 ? r - d + by + ON : r, far = out + e;
    if (out < best && out < 1e7 && !(room && (landAlong(space, x, y, z, dx, dy, dz, far) < far || (past === 0 && shuts(space, x, y, z, dx, dy, dz, far))))) { best = out; AT[0] = x + dx * out; AT[1] = y + dy * out; AT[2] = z + dz * out; }
  }
  if (best === Infinity) for (const t of H.things) early.keeps(BODY, t);
  H.things.length = 0;
  return best < Infinity;
}


const bars = (space, x, y, z, half, wide, step, ux, uz, swam) => barred(space, x, y, z, half, wide, step, ux, uz) && !(swam && !barred(space, x, y + half, z, half, wide, step, ux, uz));



const FACE = { x: 0, z: 0, may: 0, side: 0, bars: false };
function faced(space, vx, vz, dt, past) {
  const R = ROUND, speed = Math.hypot(vx, vz), ux = vx / speed, uz = vz / speed, n = near.n + (near.scattered && !past ? 1 : 0);
  let met = false;
  R.ux = ux; R.uz = uz; R.d = AT[0] = speed * dt + LEAN; R.most = AT[1] = 0;
  for (let j = -1, near1 = asks.foremost(); j < n; j++) {
    const k = j < 0 ? near1 : j;
    if (k < 0 || j === near1) continue;
    R.d = AT[0]; R.most = AT[1];
    if (!asks.round(k, space)) { inside ||= R.in; continue; }
    
    const nx = hit.nx, nz = hit.nz, side = nx * uz - nz * ux, may = Math.max(0, (-R.d * (ux * nx + uz * nz)) / dt - (R.loose ? hit.vx * nx + hit.vz * nz : 0));
    if (-(vx * nx + vz * nz) > may + 1e-5 && (R.d < AT[0] || R.most > AT[1] || may < FACE.may || (may === FACE.may && side > FACE.side))) { met = true; AT[0] = R.d; AT[1] = R.most; FACE.x = nx; FACE.z = nz; FACE.may = may; FACE.side = side; FACE.bars = !gives(); }
  }
  return met;
}


function laid(put, x, y, z, low, step, space, rr) {
  if (Math.fround(x) !== put[0] || Math.fround(y) !== put[1] || Math.fround(z) !== put[2]) {
    if (put[0] === put[0]) { nearStray(space, put[0], put[2], rr); put.s = 1; }
    nearStray(space, x, z, rr);
  }
  put[0] = x; put[1] = y; put[2] = z; put[5] = low; put[6] = step; put[7] = own.homes; put[8] = NaN; put.g = NaN; if (BODY.was !== undefined) for (const w of BODY.was.values()) { w.n = NaN; w.x = x; w.y = BODY.head; w.z = z; }
}

const left = (t, put) => Math.fround(t.at.x) === put[0] && Math.fround(t.at.y) === put[1] && Math.fround(t.at.z) === put[2];
const rides = (sat) => { const t = sat.t, a = t.at, put = MOVES.get(t)?.a; if (a === undefined || !put || !left(t, put) || !hasAuthority(t)) return; const y = put[1], s = t.size, rr = s !== undefined ? 0.5 * Math.hypot(s.x, s.y, s.z) : 0; sat.goes(sat); nearStray(a.space, put[0], put[2], rr); nearStray(a.space, a.x, a.z, rr); put[0] = a.x; put[1] = a.y; put[2] = a.z; put[5] += put[1] - y; };

const stands1 = (t, is) => { const m = t.motion.move, was = m.stands; if (was !== undefined && was !== is) m.stands = is; };
const carries = (t, x, z) => { const m = t.motion.move; if (x !== m.bx) m.bx = x; if (z !== m.bz) m.bz = z; };

function faces(t, x, z) { const v = t["physics/body"]?.surfaceVelocity; if (v?.x === undefined) return; if (v.x !== x) v.x = x; if (v.z !== z) v.z = z; }

const carried = (t) => { while (t.at?.parent) t = t.at.parent; return walks(t); };
const halts = (t) => { carries(t, 0, 0); faces(t, 0, 0); }, HERE = new Float64Array(7);

function goes(t, dt, p) {
  const m = t.motion.move, a = t.at, sz = t.size;
  
  if (a === undefined || sz === undefined || a.parent !== null || !worldPosition(t, HERE)) { halts(t); return true; }
  if (!(dt > 0)) return false;
  
  if (dt > 0.1) dt = 0.1;
  let put = p.a; if (!put) { put = p.a = new Float32Array(16).fill(NaN); put.o = null; put.g = NaN; put.on = false; put.up = NaN; put.s = m.stands === true ? 2 : 1; }
  
  if (put.up === own.homes && left(t, put) && m.x === 0 && m.y === 0 && m.vy === 0 && m.z === 0 && (asked() ?? early).owes?.(a.space, a.x, a.y, a.z)) return false;
  put.up = NaN;
  const swam = put[3] > 0, half = sz.y / 2, wide = sz.x / 2, step = m.step > 0 ? +m.step : sz.y * 0.25, space = a.space;
  
  self = t; bodied = t["physics/body"] !== undefined;
  if (bodied) { const B = t.physics.body; layer = B.layer; mask = B.mask; if (!B.kinematic) B.kinematic = true; if (B.force === 0) B.force = PUSH; const v = t.velocity; if (v !== undefined && (v.x !== 0 || v.y !== 0 || v.z !== 0)) { v.x = 0; v.y = 0; v.z = 0; } }
  
  const rise = half - feet(t), y0 = a.y + rise;
  let x = a.x, y = y0, z = a.z, vx = m.x, vz = sz.z === 0 ? 0 : m.z, vy = m.vy, walled = false, speed = Math.hypot(vx, vz);
  inside = false; asks = asked() ?? early;
  
  const sits = bodies.sits?.(t), rr = 0.5 * Math.hypot(sz.x, sz.y, sz.z); let px = x, pz = z, off = false;
  if (!sits && !put.on && Math.fround(a.y) === put[1] && !left(t, put)) { px = put[0]; pz = put[2]; put[0] = x; put[2] = z; nearStray(space, px, pz, rr); nearStray(space, x, z, rr); if ((off = Math.hypot(x - px, z - pz) > wide)) put.o = null; }
  
  const floor0 = put.o, S0 = asks.STAY; let ox = 0, oy = 0, oz = 0, far = false; put.o = null;
  if (floor0 !== null && S0 && left(t, put) && asks.stays(floor0, put.its, dt)) {
    const mx = S0[0] - px, my = S0[1] - y, mz = S0[2] - pz, went = Math.abs(mx) + Math.abs(my) + Math.abs(mz);
    if (went > 1e-6 && went < S0[6]) { ox = S0[3]; oy = S0[4]; oz = S0[5]; x += mx; y += my; z += mz; put[5] += my; put.g += my; far = went > 0.5; }
  }
  
  if (!sits && m.stands && left(t, put) && Math.abs(y - half - put[5]) > ON) y = put[5] + half;
  const wx = vx, wz = vz, wish = speed, ux = wx / wish, uz = wz / wish, foot = y - half;
  BODY.x = x; BODY.z = z; BODY.broad = sz.x; BODY.tall = sz.y; BODY.feet = foot + ON; BODY.knee = foot + step; BODY.head = y + half - wide / 2; BODY.wide = Math.max(wide - LEAN, wide / 2); BODY.seen = put[7]; BODY.self = t; BODY.put = put; BODY.was = early.IN.get(t);
  
  if (sits) {
    const sat = bodies.sat?.(t); if (sat !== undefined) { sat.rides = rides; if (put[0] === put[0] && !left(t, put)) { sat.ax = NaN; sat.stirs = true; } }
    laid(put, x, a.y, z, foot, step, space, rr); put.s ||= 1; if (vy !== 0) m.vy = 0; if (m.airborne) m.airborne = false; stands1(t, true); halts(t); self = null; return true;
  }
  if (off) { laid(put, x, a.y, z, foot, step, space, rr); put.s ||= 1; }
  
  if (!left(t, put)) {
    
    const back = Math.fround(x) === put[13] && Math.fround(a.y) === put[14] && Math.fround(z) === put[15], kept = back && still.has(t); let on = kept;
    if (!kept && put[0] === put[0]) { const up = Math.max(step, half), top = foot + up, low = foot - 3 * ON; stirs(t); asks = asked() ?? early; on = floor(space, x, foot, z, 3 * ON) > -3 * ON || (asks !== early && m.stands !== false && ((near = asks.around(space, x, low, z, top, wide, passes)), along(space, x, top, z, 0, -1, 0, up + 3 * ON) >= 0) && ((stood = hit.thing), true)) || (near = asks.around(space, x, low, z, top, wide, passes, BODY)).ins.length !== 0 || along(space, x, top, z, 0, -1, 0, up + 3 * ON) >= 0; stands1(t, on); if (back && on && (near === null || stood !== null)) rested(p, true, false); near = null; }
    laid(put, x, a.y, z, foot, step, space, rr); if (vy !== 0) m.vy = 0; sets(put); const wet = swam && sinks(space, x, y, z) > 0; if (swam && !wet) { put[3] = 0; if (m.swims) m.swims = false; } if (on || wet ? m.airborne : !back && !m.airborne) m.airborne = !m.airborne; halts(t); put.s ||= 1; self = null; return false; }
  
  
  const least = Math.max(0, foot - put[5]) + put[6];
  
  const lo = foot - Math.max(step - (vy < 0 ? vy * dt : 0), put[11] > 0 ? least : 0), hi = y + half + step + (vy > 0 ? 2 * vy * dt : 0), C = put.c ??= new Float64Array(9);
  const F = asks.LOOK, r = 2 * wide + speed * dt + LEAN;
  if (ruled && !sifted) strayed();
  BODY.look = ruled && put.lone && C[8] === strays ? FAT : 0; BODY.met = 1; BODY.room = ruled && C[0] === strays && C[1] === space ? C[6] - Math.hypot(x - C[2], z - C[3]) - Math.max(0, C[4] - lo, hi - C[5]) - (trod + strode - C[7]) : 0;
  if (F) { F[0] = x; F[1] = lo; F[2] = z; F[3] = r; F[4] = hi; }
  near = asks.around(space, F || x, F || lo, F || z, F || hi, F || r, passes, BODY);
  if (BODY.met >= 0) { C[1] = space; C[2] = x; C[3] = z; if ((put.lone = BODY.met === 0) && BODY.look !== 0) { C[0] = strays; C[4] = lo; C[5] = hi; C[6] = BODY.room - SLACK; C[7] = trod; } else { C[0] = 0; C[6] = r; } C[8] = strays; }
  BODY.look = BODY.room = 0; if (ruled && put.lone) alone = true;
  const late = near.late;
  put[7] = own.homes; put[8] = x; put[9] = BODY.head; put[10] = z; put[11] = near.ins.length;
  if (near.ins.length !== 0) ins = near.ins;
  
  
  
  let short = 0, top = NaN;
  if (wish > 0) {
    const go = m.climbs ? 0 : wish * dt, d = along(space, x, BODY.knee, z, ux, 0, uz, 2 * wide + go + (m.climbs ? 0 : LEAN));
    if (d >= 0) {
      const it = hit.thing, on = ux * hit.nx + uz * hit.nz, skew = Math.abs(on) > 0.5 ? Math.max(-1.2, Math.min(1.2, (ux * hit.nz - uz * hit.nx) / on)) : 0; short = Math.max(2 * wide - (d - Math.min(go, Math.max(d - BODY.wide, 0))), 1e-4);
      if (Math.abs(skew - m.skew) > 0.02) m.skew = skew;
      if (!m.climbs) { top = -2147483648; if (Math.abs(on) > 0.5 && (it === null || (!bodies.people?.(it) && it.motion?.move === undefined))) { const l = along(space, x + ux * (d + ON), y + half, z + uz * (d + ON), 0, -1, 0, 2 * half - step); top = Math.round((l > ON ? y + half - l : y + half) * 1000); } }
    }
  }
  if (Math.abs(short - m.wall) > 0.002) m.wall = short;
  
  if (speed > 0 && bars(space, x + vx * dt, y, z + vz * dt, half, wide, step, vx / speed, vz / speed, swam)) {
    const e = wide / 2, px = AT[0], py = AT[1], pz = AT[2];
    let gx = deep(space, px + e, py, pz) - deep(space, px - e, py, pz), gz = deep(space, px, py, pz + e) - deep(space, px, py, pz - e);
    const steep = Math.hypot(gx, gz);
    walled = true;
    if (steep > 1e-6) { gx /= steep; gz /= steep; const in_ = vx * gx + vz * gz; if (in_ > 0) { vx -= gx * in_; vz -= gz * in_; } }
    speed = Math.hypot(vx, vz);
    if (steep <= 1e-6 || (speed > 0 && bars(space, x + vx * dt, y, z + vz * dt, half, wide, step, vx / speed, vz / speed, swam))) { vx = 0; vz = 0; speed = 0; }
  }
  
  
  
  rounds(x, y, z, step); ROUND.flat = sz.z === 0;
  let past = false;
  if (speed > 1e-4 && faced(space, vx, vz, dt, past) && (!near.scattered || fits(space, x, y, z, step) || faced(space, vx, vz, dt, past = true))) {
    let gx = vx, gz = vz; const was = walled;
    
    for (let free = 0; ; free = 2) {
      for (let k = 0; k < 5; k++) {
        const into = -(gx * FACE.x + gz * FACE.z), off = into - FACE.may, of = FACE.may / into; walled ||= FACE.bars;
        if (k < 4) { gx += FACE.x * off; gz += FACE.z * off; } else { gx *= of; gz *= of; }
        if (!(gx * gx + gz * gz > 1e-8 && faced(space, gx, gz, dt, past))) break;
      }
      
      
      
      if (free === 2 || gx * gx + gz * gz > 1e-8 || fits(space, x, y, z, step, true)) break;
      ROUND.free = 2; gx = vx; gz = vz; walled = was;
      if (!faced(space, gx, gz, dt, past)) break;
    }
    ROUND.free = 0;
    
    const s = gx * gx + gz * gz > 1e-8 ? comes(space, x, y, z, gx * dt, 0, gz * dt, step, step) : 1; vx = gx * s; vz = gz * s;
    
    const r = t.rotation === undefined ? 0 : t.rotation.y, u = Math.cos(r), v = Math.sin(r); faces(t, Math.fround(wx * u - wz * v), Math.fround(wx * v + wz * u));
  } else faces(t, 0, 0);
  
  let climbs = false;
  if (m.hands && m.wings < 1 && wish > 0 && (walled || m.climbs)) {
    const gap = (sz.y * 5) / 12, far = sz.y * REACH, knee = step - half, told = rocky(space, x, y + knee, z, gap);
    let fx = m.fx, fz = m.fz;
    if (told) { const e = m.climbs ? 1 - Math.exp(-dt * 8) : 1; fx += (AT[0] - fx) * e; fz += (AT[2] - fz) * e; const l = Math.hypot(fx, fz); if (l > 0.01) { fx /= l; fz /= l; } else { fx = AT[0]; fz = AT[2]; } }
    else if (!m.climbs) { fx = ux; fz = uz; }
    if (ux * fx + uz * fz > -0.3) {
      let rock = nears(space, x, y + knee, z, fx, fz, gap, far);
      
      if (rock >= far && !m.climbs && told) { fx = ux; fz = uz; rock = nears(space, x, y + knee, z, fx, fz, gap, far); }
      const past = (rock < far ? rock : wide) + 0.1;
      if (rock < far) {
        climbs = true;
        
        const pace = 1.25 * wish * dt, off = Math.max(-pace, Math.min(pace, rock - wide)), up = rock > wide * 0.6 ? y + rises(space, x, y, z, wish * dt, half) : y, nx = x + fx * off, nz = z + fz * off;
        if (inland(space, x, y, z, knee, gap) || !inland(space, nx, up, nz, knee, gap)) { x = nx; z = nz; }
        y = up;
      } else if (m.climbs) {
        
        const lift = rockUnder(space, x + fx * past, y + knee, z + fz * past, step + ON);
        if (lift >= 0 && rockUnder(space, x, y - half + ON, z, 3 * ON) < 0) {
          climbs = true; const need = step - lift, up = need > ON ? rises(space, x, y, z, Math.min(wish * dt, need), half) : 0, under = Math.max(0, need - up); y += up;
          
          const met = rockAlong(space, x, y - half + ON, z, fx, 0, fz, far), go = Math.max(0, Math.min(wish * dt, met - (under >= wide ? wide : Math.sqrt((2 * wide - under) * under)))); x += fx * go; z += fz * go;
        }
      }
      
      if (climbs) { vx = vz = vy = 0; const over = half + 0.5, d = rockUnder(space, x + fx * past, y + over, z + fz * past, over + half + ON); top = d > ON ? Math.round((y + over - d) * 1000) : -2147483648; }
    }
    if (Math.fround(fx) !== m.fx) m.fx = fx;
    if (Math.fround(fz) !== m.fz) m.fz = fz;
  }
  if (Math.abs(top - m.lip) > 5) m.lip = top;
  x += vx * dt; z += vz * dt;
  
  
  let landed = false, swims = false, on = null, under = -Infinity, bx = 0, bz = 0, told = true, borne = false, high = false; const lain = put.g; put.g = NaN; const drop = own.gravity[1] * (m.wings > 0 ? 1 - m.wings : 1) * dt;
  if (m.wings >= 1) { vy = m.y; y += vy * dt; under = deep(space, x, y - half, z); if (under > 0) y += under; }
  else if (!climbs) {
    
    const set = !put.s ? 0 : put[12] > 0 ? 2 : 1, top = set === 0 ? step : set === 1 ? Math.max(step, half) : 2 * half, sole = y - half, down = step - vy * dt, far = top + Math.max(ins.length !== 0 ? least : 0, down), d = vy > 0 ? -1 : along(space, +x, sole + top, +z, 0, -1, 0, far), over = d > 0 ? top - d : -Infinity;
    under = floor(space, x, sole, z, m.airborne && vy < 0 ? ON - (vy + drop) * dt : down, m.airborne ? 0 : step, over);
    if (!m.airborne && under < -ON && wish > 0) under = wider(space, x, sole, z, down, step, ux * wide, uz * wide, under, over);
    if (vy <= 0) {
      high = set === 1 && d < 0 && under < -step;
      if (over > under) { under = over; on = hit.thing; bx = hit.vx; bz = hit.vz; }
      if (ins.length !== 0) {
        const low = Math.min(0, put[5] - sole), up = near.lift - sole;
        if (under < low - put[6]) { under = low; borne = true; }
        
        if (up > under) { under = Math.min(up, step); borne = true; }
        if (borne) { on = null; bx = bz = 0; }
      }
    }
    const sunk = sinks(space, x, y, z);
    if (vy <= 0) put.j = false; else if (sunk > 0 && vy > put[4]) put.j = true;
    
    if (d === 0 && set !== 2) { inside = true; vy = 0; }
    else if (sunk <= half / 2 && vy <= 0 && (under > -ON || (!m.airborne && !swam && under > -step))) {
      
      
      
      
      
      
      
      const to = on !== null && under > step ? under : under * (1 - Math.exp(-dt * SETS)), whit = (Math.abs(y) + half) * FLOAT, s = Math.abs(under) > whit ? comes(space, x, y, z, 0, to > 0 ? under : to, 0, step, step) : 1, sp = to > 0 ? Math.hypot(vx, vz) : 0, fore = sp > 1e-4 ? BODY.wide / sp : 0, lies = sole + under, crown = y + half - wide / 2;
      landed = true; vy = 0;
      if (to > 0 && !borne && !put.s && under > whit && (s < 1 || along(space, x, crown, z, 0, 1, 0, under) > 0 || (lies > lain && deep(space, x + vx * fore, crown + under, z + vz * fore) > 0 && !(deep(space, x - vx * dt, lain + ON, z - vz * dt) > 0)))) { put.g = lies; if (lies > lain) { x -= vx * dt; z -= vz * dt; put.g = lain; } }
      else { y += to > 0 ? to : to * s; put.g = borne ? NaN : lies; }
    }
    
    else if (sunk > 0 && !(put.j && vy > 0)) {
      vy = m.y * dt > sunk ? sunk / dt : m.y; y += vy * dt; swims = true; const d = Math.max(deep(space, x, y - half, z), on === null ? 0 : under - vy * dt), own_ = Math.max(0, -vy * dt);
      if (d > 0) y += d <= own_ ? d : own_ + (d - own_) * (1 - Math.exp(-dt * SETS));
    }
    
    else if (put.s && vy <= 0 && on === null && ins.length === 0 && under < -step && (!HEARD.at(t, x, y, z) || asks.hangs(x, y - half + step, z, put.s === 2 || under < -half, space))) { vy = 0; told = false; if ((put.s === 2 || under < -half) && HEARD.at(t, x, y, z)) put.up = own.homes; }
    else {
      vy += drop; const s = vy === 0 ? 1 : comes(space, x, y, z, 0, vy * dt, 0, step, vy > 0 || under > -Infinity ? step : 0), go = vy * dt * s, held = s < 1 && vy < 0; y += go;
      if (vy > 0) { const over = deep(space, x, y + half, z); if (over > 0) { y -= over; vy = 0; } else { const up = along(space, x, y, z, 0, 1, 0, half + vy * dt); inside ||= up === 0; if (up >= 0 || s < 1) vy = 0; } }
      let d = deep(space, x, y - half, z); const fell = ON - vy * dt; if (d > fell && vy <= 0 && deep(space, x, y - half + fell, z) <= 0) d = fell;
      d = Math.max(d, under - go);   
      
      if (held) { if (s === 0) { on = hit.thing; bx = hit.vx; bz = hit.vz; } d = Math.max(d, fits(space, x, y, z, 0) ? 0 : ON); }
      if (held || (d > 0 && vy <= 0)) { y += d; vy = 0; landed = true; under = 0; }
      else {
        
        const sp = Math.hypot(vx, vz), up = sp > 1e-4 ? corners(space, x, y - half, z, vx / sp, vz / sp, step, wide) : 0, head = y + half - wide / 2;
        if (up > 0) { if (vy > 0) { const back = Math.min(AT[0], sp * dt) / sp; x -= vx * back; z -= vz * back; } else if (!(along(space, x, head, z, 0, 1, 0, up) >= 0) && !(deep(space, x, head + up, z) > 0)) y += up; }
      }
    }
    if (landed && m.y > 0) { vy = m.y; landed = false; }
  }
  
  if (inside && outs(space, x, y, z, half, wide, sz.z === 0)) { x = AT[0]; y = AT[1]; z = AT[2]; }
  
  
  const out = put.s || borne;
  put[12] = high ? 1 : 0; put.on = false; if (told && ins.length === 0 && !inside && !high) put.s = false;
  self = near = null; ins = NONE;
  x -= ox; y -= oy; z -= oz; put.g -= oy;
  if (landed || swims || climbs || m.wings >= 1) { put[5] = y - half; put[6] = landed && !borne ? sz.y : step; }
  const mx = x - a.x, my = y - y0, mz = z - a.z, went = Math.abs(mx) + Math.abs(my) + Math.abs(mz), idle = went < 1e-5 && vy === 0 && bx === 0 && bz === 0 && m.x === 0 && m.y === 0 && m.z === 0, rest = idle && told && !late && (on === null || ticks > p.k + 1);
  
  
  const stride = Math.hypot(mx, my, mz); if (!ruled) trod += stride; else if (stride > strode) strode = stride;
  if (!rest) {
    if (2 * Math.abs(x) >= SPACE || 2 * Math.abs(y - rise) >= SPACE || 2 * Math.abs(z) >= SPACE) strays++;
    if (mx !== 0) { a.x = x - SPACE * Math.floor(x / SPACE + 0.5); put[0] = a.x; }
    if (my !== 0) { const v = y - rise; a.y = v - SPACE * Math.floor(v / SPACE + 0.5); put[1] = a.y; }
    if (mz !== 0) { a.z = z - SPACE * Math.floor(z / SPACE + 0.5); put[2] = a.z; }
  }
  if (vy !== m.vy) m.vy = vy;
  put[3] = swims ? 1 : 0; put[4] = vy;
  
  if ((landed || swims || !told) === m.airborne) m.airborne = !landed && !swims && told;
  
  const swam9 = m.swims; if (swam9 !== undefined && swam9 !== swims) m.swims = swims;
  stands1(t, landed || !told);
  if (climbs !== m.climbs) m.climbs = climbs;
  carries(t, landed ? Math.fround(bx) : 0, landed ? Math.fround(bz) : 0);
  stood = on; if (landed && on !== null && !carried(on) && asks.stood?.(on, a.x + ox, a.y + rise + oy, a.z + oz, put.its ??= new Float64Array(5), ox === 0 && oy === 0 && oz === 0 && on !== floor0)) put.o = on;
  if (far || (out && went > 0)) own.set?.(t);
  return rest || (idle && 0);
}





const stands = new Map(), still = new Set(), walked = new Set();
let stood = null, frames = 0, ticks = 0, lastTick = -1, polled, px = 0, py = 0, pz = 0, far = -Infinity;
const stirs = (t) => { if (still.delete(t) && still.size === 0) far = -Infinity; };
const lists = (t) => { stirs(t); const p = putOf(t); if (p.i < 0) { p.k = ticks; p.i = awake.length; awake.push(p); bodies.mover?.wake?.(); bodies.led?.wake?.(); } return p; };

const BALLS = []; let due = 0;
function wakes(space, x, y, z, r) {
  if (Math.hypot(x - px, y - py, z - pz) - r > far) return;
  if (!due) bodies.mover?.wake?.();
  BALLS[due] = space; BALLS[due + 1] = x; BALLS[due + 2] = y; BALLS[due + 3] = z; BALLS[due + 4] = r; due += 5;
}
const calm = (t) => { const m = t.motion.move, a = t.at, put = MOVES.get(t)?.a; return m !== undefined && a !== undefined && put && a.parent === null && left(t, put) && m.x === 0 && m.y === 0 && m.z === 0 && m.vy === 0 && !bodies.sits?.(t); };
function rouses(g, gone) { const on = stands.get(g); if (on !== undefined) { if (!gone && on.size === 1 && on.has(g) && calm(g)) return watch(g, rouses); stands.delete(g); if (gone) on.delete(g); on.forEach(lists); } }
function rests(p, g) { let on = stands.get(g); if (on === undefined) { stands.set(g, (on = new Set())); watch(g, rouses); } on.add(p.t); p.by.push(g); }
function leaves(p) {
  if (p.by) { for (const g of p.by) stands.get(g)?.delete(p.t); p.by.length = 0; }
}
function unlist(p) {
  const i = p.i, last = awake.pop(); p.i = -1;
  if (last !== p) { awake[i] = last; last.i = i; }
}
function rested(p, led, here = true) {const $r=$run.rule,$t=$run.thing;try{
  const t = p.t; if (p.a?.c) p.a.c[0] = p.a.c[8] = 0; if (here) unlist(p);
  leaves(p); p.by ??= [];
  if (!led) { if (!perPlayer(t)) { still.add(t); far = Infinity; } return; }
  if (here) rests(p, t);
  for (let g = stood; g; g = g.at?.parent) rests(p, g);
  const a = t.at, s = t.size;
  if (a === undefined || s === undefined) return;
  const r = Math.hypot(s.x, s.y, s.z) / 2;
  if (a.parent === null) { if (still.size === 0) { px = Math.round(a.x); py = Math.round(a.y); pz = Math.round(a.z); } still.add(t); far = Math.max(far, Math.ceil(Math.hypot(a.x - px, a.y - py, a.z - pz) + r)); }
  if (LAND.depth === null) return;
  const y = a.y + s.y / 2 - feet(t);
  for (const c of $intersectingAt($s1, [a.space, a.x, y, a.z, a.x, y, a.z, r], "size", "land/changes")) {let $g0=$run.rule=$runs($run.thing=c);rests(p, c);;};$run.rule=$r;$run.thing=$t;
  for (const c of $intersectingAt($s2, [a.space, a.x, y, a.z, a.x, y, a.z, r], "size", "land/built")) {let $g1=$run.rule=$runs($run.thing=c);rests(p, c);;};$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}
function dug(c) {
  if (!still.size) return;
  const a = c.at, s = c.size; if (a === undefined) return;
  const r = 2 * far + Math.abs(Math.trunc(s.x)) + Math.abs(Math.trunc(s.y)) + Math.abs(Math.trunc(s.z)) + 4;
  if (2 * Math.abs(Math.round(a.x) - px) <= r && 2 * Math.abs(Math.round(a.y) - py) <= r && 2 * Math.abs(Math.round(a.z) - pz) <= r) wakes(a.space, +a.x, +a.y, +a.z, Math.hypot(s.x, s.y, s.z) / 2);
}

on("mesh", (mesh, c) => { if (still.size && mesh !== null && mesh === LAND.mesh && c.size !== undefined) { const h = c.size / 2; wakes(c.space, +c.x + h, +c.y + h, +c.z + h, h * 1.7320508); } });


export function move(t, dt) {
  if (t["motion/move"] === undefined) return; const put = putOf(t); walked.delete(t); put.h = frames; put.l = ticks; put.d = Math.round(1000 * (time.now + 2 * dt));
  if (put.i < 0) { const m = t.motion.move, a = t.at; if (put.by && m.x === 0 && m.y === 0 && m.z === 0 && m.vy === 0 && (!put.a || a?.parent !== null || left(t, put.a))) return; lists(t); }
  stood = null; ruled = false; if (steps(t, +dt, put)) rested(put, hasAuthority(t));
}
export function rate(t, dt) { move(t, dt); }

const HAIR = 5e-5;
function sets(put) { put[13] = put[0]; put[14] = put[1]; put[15] = put[2]; put.on = true; put.hair = false; put.frame = frames; put.tick = ticks; }
function holds(t, put) {
  const a = t.at; if (!put.on || a === undefined || !left(t, put)) return false;
  if (frames > put.frame + 1 && ticks > put.tick + 1) return (put.on = false);
  if (!put.hair) { put.hair = true; $z(a.y -= $adds(Math.max(HAIR, Math.abs(a.y) * 2 ** -21))); put[1] = a.y; }
  return true;
}




const mine = [];
let held = 0, slept;
const owns = (t) => { for (let k = 0; k < held; k++) if (mine[k] === t) return true; return false; };
function ours() { const who = me; held = 0; if (awake.length && who) for (const p of $havingAt($s3, "player", "at")) if (p.player === who) for (let c = p; c && !owns(c); c = c.at?.parent) mine[held++] = c; if (held < mine.length) mine.length = held; }

const steps = (t, dt, p) => { const r = goes(t, dt, p); if (!ruled) own.led?.(t, dt); return r; };

const paced = [];
const paces = (t, x, z) => { if (t.motion.body !== undefined) { t["motion/went"] = { x, z }; paced.push(t); } };
const stopped = () => {const $r=$run.rule,$t=$run.thing;try{ for (const t of $havingAt($s4, "motion/went")) {let $g2=$run.rule=$runs($run.thing=t);if (!paced.includes(t)) { const w = t.motion.went; if (w.x !== 0 || w.z !== 0) t["motion/went"] = { x: 0, z: 0 }; };};$run.rule=$r;$run.thing=$t; paced.length = 0; }finally{$run.rule=$r;$run.thing=$t}};
const sends = (dt, hand, n) => {
  let none = true; ruled = !hand; if (ruled) sifted = false;
  
  const now = Math.round(1000 * time.now), herd = ruled && awake.length > 1 && own.herds !== undefined;
  if (herd) own.herds(true);
  try {
  for (let i = n - 1; i >= 0; i--) {
    const p = hand ? MOVES.get(mine[i]) : awake[i];
    if (!p || p.i < 0 || p.h >= frames - 1 || p.l >= ticks - 1 || p.d >= now) continue;
    const t = p.t;
    if (!hand && owns(t)) { if (slept) { slept = 0; bodies.led?.wake?.(); } continue; }
    stood = null;
    if (p.a && holds(t, p.a)) { none = false; continue; }
    
    const led = hasAuthority(t), m = t.motion.move, pace = hand && led && m !== undefined && dt > 0, x = pace ? t.at.x : 0, z = pace ? t.at.z : 0, r = m === undefined || (led ? steps(t, dt, p) : m.x === 0 && m.y === 0 && m.z === 0);
    if (herd && led && m !== undefined) own.paced(t);
    if (pace && !r && t.at.parent === null) paces(t, (t.at.x - x) / dt, (t.at.z - z) / dt);
    if (!r) { none &&= slept && r === 0; continue; }
    rested(p, led); if (hand && led && p.h < 0) walked.add(t);
  }
  } finally { if (herd) own.herds(false); }
  if (ruled) { ruled = false; trod += strode; strode = 0; }
  return none;
};


function seeks() {const $r=$run.rule,$t=$run.thing;try{
  for (let k = 0; k < due && still.size; k += 5) {$run.rule=$r; const x = BALLS[k + 1], y = BALLS[k + 2], z = BALLS[k + 3], r = BALLS[k + 4]; for (const t of $intersectingAt($s5, [BALLS[k] | 0, x, y, z, x, y, z, r], "size", "motion/move")) {let $g3=$run.rule=$runs($run.thing=t);lists(t);;};$run.rule=$r;$run.thing=$t; };$run.rule=$r;
  due = 0;
}finally{$run.rule=$r;$run.thing=$t}}

const mover = (bodies.mover = on("tick", (tick, dt) => {const $r=$run.rule,$t=$run.thing;try{
  for (const c of $changedAt($s6, "size")) {let $g4=$run.rule=$runs($run.thing=c); strayOf(c); if (c.motion.move !== undefined) lists(c); else dug(c); };$run.rule=$r;$run.thing=$t;
  for (const c of $changedAt($s7, "land/changes", "at", "size")) {let $g5=$run.rule=$runs($run.thing=c);if (LAND.depth) dug(c);;};$run.rule=$r;$run.thing=$t; for (const c of $changedAt($s8, "land/built", "at", "size")) {let $g6=$run.rule=$runs($run.thing=c);if (LAND.depth) dug(c);;};$run.rule=$r;$run.thing=$t;
  if (due !== 0) seeks();
  if (awake.length !== 0) { if (slept) ours(); sends(+dt, false, awake.length); }
  
  if (lastTick !== +tick) { lastTick = +tick; ticks++; }
  if (awake.length === 0 && mover.wake) return "loop";
}finally{$run.rule=$r;$run.thing=$t}}));
function lands(by) {const $r=$run.rule,$t=$run.thing;try{ polled ||= by; if (MOVES.cell !== LAND.cell) { MOVES.cell = LAND.cell; for (const t of $havingAt($s9, "motion/move")) {let $g7=$run.rule=$runs($run.thing=t);lists(t);;};$run.rule=$r;$run.thing=$t; } }finally{$run.rule=$r;$run.thing=$t}}
bodies.lands = lands;
const led = (bodies.led = on("frame", (now, dt) => {const $r=$run.rule,$t=$run.thing;try{
  slept = (polled || LAND.cell === null) && awake.length === 0 && led.wake;
  for (const t of $changedAt($s10, "motion/move")) {let $g8=$run.rule=$runs($run.thing=t); slept = 0; if (!lists(t).by) bodies.moved?.(t); };$run.rule=$r;$run.thing=$t;
  for (const t of $changedAt($s11, "motion/move.hands")) own.hands?.push(t);
  for (const t of $goneAt($s12, "motion/move")) {let $g9=$run.rule=$runs($run.thing=t); const p = MOVES.get(t); if (p) { if (p.i >= 0) unlist(p); leaves(p); MOVES.delete(t); } early.IN.delete(t); walked.delete(t); stirs(t); bodies.moved?.(t); };$run.rule=$r;$run.thing=$t;
  lands();
  ours();
  const none = held === 0 || sends(dt * time.scale, true, held);
  stopped();
  frames++;
  if (none) return slept && awake.length === 0 ? "loop" : walked.size === 0 ? "pace" : "tick";
  slept = 0;
}finally{$run.rule=$r;$run.thing=$t}}));

on("meshed", () => { if (slept && MOVES.cell !== LAND.cell) { slept = 0; bodies.led?.wake?.(); } });

;$run.rule=2;$module("motion/move.js",$m,{});
