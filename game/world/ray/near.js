import{intersectingAt as $intersectingAt,module as $module,within as $within}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./near.js";$run.rule=3;const $s0=$site("ray/near.js",67,0);
import { own } from "../physics/share.js";
import { boxOf, gapOf, meets, passed, stops } from "./box.js";
import { met } from "./land.js";
import { LAND as SAID } from "../land/words.js";
import { ROUND } from "./round.js";
import { CUT, BROAD, edge } from "./ring.js";
const hit = own.hit, OUT = [0, 0, 0];








export const NEAR = { n: 0, things: [], slots: [], boxes: new Float64Array(7 * 16), scattered: false, ex: [], ez: [], ins: [], late: false, lift: -Infinity };


export const IN = new Map(), within = (B, k, b) => meets(B, k, b.x, b.head, b.z, 0, -1, 0) <= b.head - b.feet;
export function keeps(b, t) {
  let k = b.was === undefined ? undefined : b.was.get(t);
  if (k === undefined) {
    
    const P = b.put, on = P[8] === P[8], dx = P[8] - b.x, dz = P[10] - b.z, l = Math.hypot(dx, dz), far = l > 0 ? 1 + b.wide / l : 1;
    if (b.was === undefined) IN.set(b.self, (b.was = new Map()));
    b.was.set(t, (k = { n: NaN, x: on ? b.x + dx * far : b.x, y: on ? P[9] : b.head, z: on ? b.z + dz * far : b.z, past: false }));
  }
  return k;
}
export function drops(b, t) { if (b.was !== undefined && b.was.delete(t) && b.was.size === 0) { IN.delete(b.self); b.was = undefined; } }

export function begins() { NEAR.n = NEAR.ins.length = 0; NEAR.late = NEAR.scattered = false; NEAR.lift = -Infinity; return NEAR; }
export const by = (px, py, pz, h, x, y0, z, y1) => { const dx = px - x, dz = pz - z; return dx * dx + dz * dz <= h * h && py >= y0 - h && py <= y1 + h; };

export function comes(t, x, y0, z, y1, r, b) {
  const k = 7 * NEAR.n;
  if (k + 7 > NEAR.boxes.length) { const more = new Float64Array(2 * k + 14); more.set(NEAR.boxes); NEAR.boxes = more; }
  const B = NEAR.boxes; if (!boxOf(t, B, k)) return;
  const hx = B[k + 4], hy = B[k + 5], hz = B[k + 6];
  if (!by(B[k], B[k + 1], B[k + 2], Math.sqrt(hx * hx + hy * hy + hz * hz) + r, x, y0, z, y1)) return;
  if (within(B, k, b)) { keeps(b, t).past = true; NEAR.ins.push(t); NEAR.late = true; }
  else { NEAR.things[NEAR.n] = t; NEAR.slots[NEAR.n++] = 2 * hx > b.broad && 2 * hz > b.broad && 2 * hy > b.tall ? -3 : -2; }
}

export function crossed(k, ox, oy, oz, dx, dy, dz, best) {
  if (NEAR.slots[k] === -3 && !(dy < 0)) return -1;
  const d = meets(NEAR.boxes, 7 * k, ox, oy, oz, dx, dy, dz);
  if (!(d >= 0 && d < best)) return -1;
  hit.distance = d; hit.thing = NEAR.things[k]; hit.nx = -dx; hit.ny = -dy; hit.nz = -dz;
  return d;
}

export function rounds(k) {
  const R = ROUND, B = NEAR.boxes, o = 7 * k, hx = B[o + 4], hz = B[o + 6], x = B[o] - R.x, z = B[o + 2] - R.z;
  if (NEAR.slots[k] !== -2 || B[o + 1] - B[o + 5] >= R.hi || B[o + 1] + B[o + 5] <= R.lo) return;
  const c = Math.cos(B[o + 3]), s = Math.sin(B[o + 3]), ax = hx * c, az = -hx * s, bx = hz * s, bz = hz * c;
  CUT[0] = x + ax + bx; CUT[2] = z + az + bz; CUT[3] = x + ax - bx; CUT[5] = z + az - bz; CUT[6] = x - ax - bx; CUT[8] = z - az - bz; CUT[9] = x - ax + bx; CUT[11] = z - az + bz; BROAD[0] = R.r;
  for (let j = 0; j < 12; j += 3) edge(R, CUT, j, (j + 3) % 12);
}

export function around(space, x, y0, z, y1, r, ignore, b) {const $r=$run.rule,$t=$run.thing;try{
  begins();
  
  if (r <= b.room) { b.met = -1; return NEAR; }
  let off = Infinity; const wide = b.look > 0;
  for (const t of $intersectingAt($s0, [space, x, y0, z, x, y1, z, r + b.look], "size")) {let $g0=$run.rule=$runs($run.thing=t); const d = wide ? gapOf(t, x, y0, z, x, y1, z) : 0; if (t !== b.self && d < off) off = d; if (d <= r && !t.passable && ($within("physics/body" , t) || stops(t)) && !passed(t, ignore)) comes(t, x, y0, z, y1, r, b); };$run.rule=$r;$run.thing=$t;
  b.room = off < r + b.look ? off : r + b.look; b.met = off > r ? 0 : 1;
  return NEAR;
}finally{$run.rule=$r;$run.thing=$t}}
export function raycast(space, ox, oy, oz, dx, dy, dz, far) {
  let best = far;
  hit.thing = null; hit.scattered = false; hit.vx = hit.vy = hit.vz = 0;
  for (let k = 0; k < NEAR.n; k++) { const d = crossed(k, ox, oy, oz, dx, dy, dz, best); if (d >= 0) best = d; }
  if (hit.thing !== null) { const l = met(space, ox, oy, oz, dx, dy, dz, best, OUT); if (l >= 0 && l < best) hit.thing = null; }
  return hit.thing !== null;
}
export const foremost = () => -1;
export function round(k) {
  const R = ROUND;
  R.met = R.in = false; hit.thing = NEAR.things[k]; hit.scattered = false; hit.vx = hit.vy = hit.vz = 0;
  rounds(k);
  hit.nx = R.nx; hit.ny = 0; hit.nz = R.nz;
  return R.met;
}
export const hangs = (x, y, z, up) => up || SAID.mesh === null;

;$run.rule=2;$module("ray/near.js",$m,{});
