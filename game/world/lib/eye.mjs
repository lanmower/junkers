import{changedAt as $changedAt,goneAt as $goneAt,havingAt as $havingAt,later as $later,module as $module,on,worldPosition}from"../../../spawn/core/world.mjs";import{gpu,mainCamera}from"../../../spawn/draw/gpu.mjs";import{me}from"../../../spawn/net/players.mjs";import{canvas}from"../../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./eye.mjs";$run.rule=3;const $s0=$site("lib/eye.mjs",27,0),$s1=$site("lib/eye.mjs",29,1),$s2=$site("lib/eye.mjs",30,2);





import { LAND } from "../land/words.js";
import { bent, own } from "./viewer.mjs";
import { lensOf, lookOf } from "./lens.mjs";
export const eye = { space: 0, x: -0, y: -0, z: -0, turn: -0, tilt: -0, roll: -0, fx: -0, fz: -0, ahead: -0, own: Infinity, ear: null, seen: null, crowd: null, geo: null }, focusPlace = new Float64Array([0, 0, 0, 0]);

export const seconds = [];

const where = new Float64Array(7), was = new Float64Array(8), near = new Float64Array(8);
let who = null, god = false, cam = null;
$run.rule=2;on("draw", (now) => {const $r=$run.rule,$t=$run.thing;try{
  eye.space = 0;
  
  const v = mainCamera, look = lookOf();
  $run.rule=2;if (look === null && (v === null || v.at === undefined || v.at.space === 0)) return stands();
  const by = v?.rotation; let turn = look !== null ? look.rotation[1] : by ? by.y : 0, tilt = look !== null ? look.rotation[0] : by ? by.x : 0, roll = look !== null ? look.rotation[2] : by ? by.z : 0;
  if (look !== null) { eye.space = look.space; eye.x = look.at[0]; eye.y = look.at[1]; eye.z = look.at[2]; }
  else if (v.at.parent === null) { eye.space = v.at.space; eye.x = v.at.x; eye.y = v.at.y; eye.z = v.at.z; }
  else if (worldPosition(v, where)) { eye.space = where[0]; eye.x = where[1] - bent.x; eye.y = where[2] - bent.y; eye.z = where[3] - bent.z; turn = where[4]; tilt = where[5]; roll = where[6]; if (bent.turn !== 0) { bends(-bent.turn); turn -= bent.turn; } }
  else return stands();
  const is = v === null || v.at === undefined ? null : v; let went = me !== who || is !== cam || god !== !!me?.god; cam = is;
  if (me !== who) { who = me; own.clear(); if (me) for (const t of $havingAt($s0, "at", "player")) if (t.player === me) own.add(t); }
  
  for (const t of $changedAt($s1, 0, "at", "player")) {$run.thing=t; if (t.player === me) { own.add(t); went = true; } else if (own.delete(t)) went = true; };$run.thing=$t;
  for (const t of $goneAt($s2, "at")) {$run.thing=t;if (own.delete(t)) went = true;;};$run.thing=$t;
  const c = Math.cos(tilt), fy = Math.sin(tilt), far = look?.ahead ?? 0;
  let moved = went || far !== was[6] || eye.space !== was[0] || eye.x !== was[1] || eye.y !== was[2] || eye.z !== was[3] || turn !== was[4] || tilt !== was[5] || roll !== was[7];
  was[0] = eye.space; was[1] = eye.x; was[2] = eye.y; was[3] = eye.z; was[4] = turn; was[5] = tilt; was[6] = far; was[7] = roll;
  if (bent.of !== null && bent.of(is, now, moved)) moved = true;
  
  if (bent.space !== 0) { if (bent.turn !== 0) { bends(bent.turn); turn += bent.turn; } eye.space = bent.space; eye.x += bent.x; eye.y += bent.y; eye.z += bent.z; }
  eye.turn = turn; eye.tilt = tilt; eye.roll = roll; eye.fx = -c * Math.sin(turn); eye.fz = -c * Math.cos(turn);
  if (!moved) return stands();
  
  const off = eye.space !== near[4] || eye.x !== near[5] || eye.y !== near[6] || eye.z !== near[7]; if (off) eye.moves = (eye.moves | 0) + 1;
  if (went || off) { god = !!me?.god; near[0] = Infinity; near[4] = eye.space; near[5] = eye.x; near[6] = eye.y; near[7] = eye.z; if (!god) own.forEach(weighs); }
  const fov = lensOf(), l = near[0], had = eye.ahead, on = near[1] * eye.fx + near[2] * fy + near[3] * eye.fz;
  eye.own = l; eye.ahead = l === Infinity ? 0 : Math.max(0, Math.min(on, 2 * on - Math.sqrt(Math.max(0, l * l - on * on)) / (fov > 0 ? Math.tan(fov / 2) * Math.hypot(1, canvas.width / canvas.height) : Infinity)));
  
  if (me && !god && fov > 0 && own.size === 0 && LAND.depth !== null) { const over = -LAND.depth(eye.space, eye.x, eye.y, eye.z); if (over > 0 && over < 1e9) eye.ahead = over; }
  
  
  
  const rig = !look && !god ? v?.eye?.subject : null;
  const target = rig || (!look && !god ? v?.eye?.own : null);
  const fixed = target?.at?.space === eye.space && target.at.parent === null;
  eye.trackingRig = !!fixed;
  if (fixed) eye.ahead = rig ? 7 : 0;
  if (far) eye.ahead = far;
  const ahead = eye.ahead; focusPlace[0] = eye.space; focusPlace[1] = eye.x + eye.fx * ahead; focusPlace[2] = eye.y + fy * ahead; focusPlace[3] = eye.z + eye.fz * ahead; 
  if (fixed) {
    focusPlace[1] = target.at.x;
    focusPlace[2] = target.at.y + (rig ? 1.32 : 0);
    focusPlace[3] = target.at.z;
  }
  eye.looks = eye.led = (eye.looks | 0) + 1; eye.ear?.(!(look || !fov || went || off || ahead || had)); eye.seen?.(); eye.stood?.wake?.(); eye.lit?.(); eye.crowd?.wake(); eye.geo?.wake();
  stands();;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});
function bends(a, c = Math.cos(a), s = Math.sin(a), x = eye.x) { eye.x = x * c + eye.z * s; eye.z = eye.z * c - x * s; }
function weighs(t) {
  if (t.at === undefined) { own.delete(t); return; }
  let x = t.at.x, y = t.at.y, z = t.at.z, space = t.at.space;
  if (t.at.parent !== null) { if (!worldPosition(t, where)) return; space = where[0]; x = where[1]; y = where[2]; z = where[3]; }
  x -= eye.x; y -= eye.y; z -= eye.z; const far = Math.hypot(x, y, z);
  
  if (space !== eye.space || far >= near[0] || far === 0) return;
  near[0] = far; near[1] = x; near[2] = y; near[3] = z;
}
let second = null, asked = false;
function stands() {
  if (second !== null) second.stands();
  else for (let c = gpu.cameras, k = 0; k < c.length && !asked; k++) if (!(c[k].fov < 0)) { asked = true; $later("lib/seconds.mjs", () => import("./seconds.mjs")).then((m) => { second = m; }); }
  if (seconds.length) eye.lit?.();
};$run.rule=3;

;$run.rule=2;$module("lib/eye.mjs",$m,{"game":true});
