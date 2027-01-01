import{parts}from"../../../spawn/draw/gpu.mjs";import{changedAt as $changedAt,drop as $drop,groupOf,intersectingAt as $intersectingAt,module as $module,on,within as $within,worldPosition}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./box.js";$run.rule=3;const $s0=$site("ray/box.js",62,0),$s1=$site("ray/box.js",63,1),$s2=$site("ray/box.js",69,2),$s3=$site("ray/box.js",86,3);
import { own } from "../physics/share.js";
import { rayBox, ALONG } from "../lib/raybox.mjs";
import { feet } from "../mesh/feet.js";
import { bodies } from "../lib/bodies.mjs";
const hit = own.hit, AT = new Float64Array(5), BOX = new Float64Array(7);


export function shape(t) {
  const ps = parts(t);
  for (let k = 0; k < ps.length; k++) if (ps[k].vertexCount === undefined && ps[k].property !== "physics/piece") return ps[k];
  return null;
}


export const stops = (t) => (groupOf(t) !== 0 || t.passable === false) && shape(t) !== null;

export function gapOf(t, ax, ay, az, bx, by, bz) {
  const a = t.at, s = t.size; if (a.parent !== null) return 0;
  return Math.sqrt(distance2(a.x, a.y, a.z, ax, ay, az, bx, by, bz)) - 0.5 * Math.sqrt(s.x * s.x + s.y * s.y + s.z * s.z);
}
function distance2(cx, cy, cz, ax, ay, az, bx, by, bz) {
  let x = cx - ax, y = cy - ay, z = cz - az; const wx = bx - ax, wy = by - ay, wz = bz - az, ww = wx * wx + wy * wy + wz * wz;
  if (ww > 0) { const e = (x * wx + y * wy + z * wz) / ww; if (e > 0) { const f = e > 1 ? 1 : e; x -= f * wx; y -= f * wy; z -= f * wz; } }
  return x * x + y * y + z * z;
}

export function boxOf(t, b, k) {
  if (!worldPosition(t, AT)) return false;
  const s = t.size, y = s.y / 2;
  b[k] = AT[1]; b[k + 1] = AT[2] + y - feet(t); b[k + 2] = AT[3]; b[k + 3] = AT[4]; b[k + 4] = s.x / 2; b[k + 5] = y; b[k + 6] = s.z / 2;
  return true;
}

export function meets(b, k, ox, oy, oz, dx, dy, dz) {
  ALONG[0] = ox - b[k]; ALONG[1] = oy - b[k + 1]; ALONG[2] = oz - b[k + 2]; ALONG[3] = dx; ALONG[4] = dy; ALONG[5] = dz; ALONG[6] = b[k + 3]; ALONG[7] = b[k + 4]; ALONG[8] = b[k + 5]; ALONG[9] = b[k + 6];
  rayBox();
  return ALONG[10];
}
export const boxed = (t, ox, oy, oz, dx, dy, dz) => (boxOf(t, BOX, 0) ? meets(BOX, 0, ox, oy, oz, dx, dy, dz) : Infinity);

export function passed(t, ignore) { if (ignore !== null) for (let c = t, up; c !== null && (up = c.at?.parent) !== undefined; c = up) if (c === ignore || (typeof ignore === "function" && ignore(c))) return true; return false; }


export function squared(t) {
  const ps = parts(t); let is = false;
  for (let k = 0; k < ps.length; k++) if (ps[k].vertexCount === undefined && ps[k].property !== "physics/piece") { if (ps[k].property !== "shape/box") return false; is = true; }
  return is;
}
export const boxy = (t) => ($within("physics/body" , t) && t.physics.body.shape !== "mesh") || squared(t) || bodies.people?.(t) === true;
export const movable = (t) => ($within("physics/body" , t) ? !t.physics.body.fixed : bodies.moves?.(t) !== undefined);
function blocks(t, ignore, own, home) {
  return !t.passable && ($within("physics/body" , t) || (own ? shape(t) !== null : stops(t))) && !passed(t, ignore) && (!home || movable(t) || boxy(t));
}



let hears = false; const found = new Set(), unmet = (t) => groupOf(t) === 0 && t.passable !== false && !($within("physics/body" , t));
const marks = () => {const $r=$run.rule,$t=$run.thing;try{
  if (own.asks !== null) return found.clear();
  for (const t of found) { found.delete(t); if (t.at !== undefined && unmet(t)) t["physics/none"] = true; }
  for (const t of $changedAt($s0, "passable")) {let $g0=$run.rule=$runs($run.thing=t);if (!unmet(t)) $drop(t, "physics/none");;};$run.rule=$r;$run.thing=$t;
  for (const t of $changedAt($s1, "physics/body")) {let $g1=$run.rule=$runs($run.thing=t);if (!unmet(t)) $drop(t, "physics/none");;};$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}};


export function boxColumn(space, x, y, z, bottom, radius, ignore) {const $r=$run.rule,$t=$run.thing;try{
  const b = []; hears ||= (on("tick", marks), true);
  for (const t of $intersectingAt($s2, [space, x, y, z, x, bottom, z, radius], "size", { not: "physics/none" })) {let $g2=$run.rule=$runs($run.thing=t);
    if (unmet(t)) { found.add(t); continue; }
    const k = b.length;
    if (blocks(t, ignore, false, false) && boxOf(t, b, k)) { b[k + 7] = AT[2]; b[k + 8] = t; }
  };$run.rule=$r;$run.thing=$t;
  return b;
}finally{$run.rule=$r;$run.thing=$t}}

export function boxes(o, d, most, ignore, own = false, home = false, column) {const $r=$run.rule,$t=$run.thing;try{
  const ox = o[1], oy = o[2], oz = o[3], ux = d[0], uy = d[1], uz = d[2];
  let best = most, first = null;
  if (column) {
    for (let k = 0; k < column.length; k += 9) {
      if (distance2(column[k], column[k + 7], column[k + 2], ox, oy, oz, ox + ux * most, oy + uy * most, oz + uz * most) > column[k + 4] ** 2 + column[k + 5] ** 2 + column[k + 6] ** 2) continue;
      const n = meets(column, k, ox, oy, oz, ux, uy, uz);
      if (n >= 0 && n < best) { best = n; first = column[k + 8]; }
    }
  } else {for (const t of $intersectingAt($s3, [o[0], ox, oy, oz, ox + ux * best, oy + uy * best, oz + uz * best], "size")) {let $g3=$run.rule=$runs($run.thing=t);
    if (!blocks(t, ignore, own, home)) continue;
    const n = boxed(t, ox, oy, oz, ux, uy, uz);
    if (n >= 0 && n < best) { best = n; first = t; }
  };$run.rule=$r;$run.thing=$t;}
  if (first === null) return -1;
  hit.thing = first; hit.distance = best; hit.x = ox + ux * best; hit.y = oy + uy * best; hit.z = oz + uz * best; hit.nx = -ux; hit.ny = -uy; hit.nz = -uz;
  return best;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("ray/box.js",$m,{});
