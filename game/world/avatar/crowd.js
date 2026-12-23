import{changedAt as $changedAt,destroy,module as $module,on,spawnAt as $spawnAt,time,worldPosition}from"../../../spawn/core/world.mjs";import{gpu}from"../../../spawn/draw/gpu.mjs";import{canvas}from"../../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./crowd.js";$run.rule=3;const $s0=$site("avatar/crowd.js",39,0),$s1=$site("avatar/crowd.js",61,1),$s2=$site("avatar/crowd.js",62,2),$s3=$site("avatar/crowd.js",63,3),$s4=$site("avatar/crowd.js",66,4),$s5=$site("avatar/crowd.js",67,5);
import { PLACE, AWAY, WAYS, RISES, headOf } from "./figure.js";
import * as figure from "./figure.js";
import { PACE, STIRS } from "./held.js";
import { drawing, figured, of, owed, owes, again, seats, unfigured, waits } from "./sprites.js";
import { eye } from "../lib/eye.mjs";
import { bodies as people } from "../lib/bodies.mjs";
import { boxOf, lensOf } from "../lib/lens.mjs";

const moved = new Uint32Array(STIRS + 1);
export const buffers = { figureMoved: moved };
export const passes = [{ label: "people stirred", shader: "crowdMoves", count: () => STIRS + 1, awake: "figureWake", ahead: true }];
export const shader = `
var<storage, read_write> figureStirs: array<atomic<u32>>;
var<storage, read_write> figureMoved: array<u32>;
var<storage, read_write> figureWake: array<u32>;
fn crowdMoves(i: u32) { figureMoved[i] = atomicLoad(&figureStirs[i]); if (i == 0u) { figureWake[0] = 0u; } }
`;

const bodies = new Map(), came = [];
let hears = false, told = 0, readAt = 0, live = 0;
const stirs = (f) => { if (f && !f.still) owes(f); };
const heard = () => {const $r=$run.rule,$t=$run.thing;try{
  hears = false; readAt = time.now + 1 / PACE;
  const n = (moved[0] - told) >>> 0; told = moved[0];
  if (n > STIRS) for (const f of of.values()) stirs(f);
  else for (let i = 1; i <= n; i++) { const v = moved[1 + (((told - i) >>> 0) % STIRS)]; stirs(v >= 2 ** 31 ? seats[v - 2 ** 31] : bodies.get(v)); }
  if (owed.size > 0) {$run.rule=2;eye.crowd.wake();;$run.rule=$r;}
}finally{$run.rule=$r;$run.thing=$t}};
const embodies = (f) => { const n = f.key.motion?.body?.first ?? 0; if (n === f.first) return; if (bodies.get(f.first) === f) bodies.delete(f.first); f.first = n; if (n !== 0) bodies.set(n, f); };

const markOf = figure.markOf ?? (() => -1);
const said = (thing) => thing["avatar/figure"], asked = (f, a) => f.drawn === a.drawn && f.home === a.home && f.head === a.head, makes = (f) => { const a = f.key.avatar; if (a === undefined || asked(f, a)) return; const g = said(f.thing); g.drawn = f.drawn = a.drawn; g.home = f.home = a.home; g.head = f.head = a.head; f.mark = markOf(f); again(f); };

const unseated = new Set(), stands = (f) => { const t = f.key; if (t["avatar/art"] === undefined || t.avatar === undefined || f.drawn === "") return false; if (f.drew < 0 || t["avatar/seat"] !== f.seat + 1) { t["avatar/seat"] = 0; unseated.add(f); } return true; };
const code = (f) => f.mark + 1;

export function takes(t, P) {const $r=$run.rule,$t=$run.thing;try{
  let f = of.get(t); if (f === undefined) { f = figured(t, $spawnAt($s0, { "avatar/figure": { of: t, slot: AWAY }, at: [PLACE, 0, -100, 0], size: [1, 1, 1], rotation: [0, 0, 0] }), said, { stands, code }); f.drawn = ""; f.home = false; f.head = 0; f.first = 0; f.way = -1; f.at = new Float64Array(7); }
  const g = said(f.thing), is = headOf(P); for (const n in is) if (g[n] !== is[n]) g[n] = is[n]; makes(f); embodies(f); if (!f.seen) came.push(f); till = 0; readAt = 0; $run.rule=2;eye.crowd.wake();;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
export function lets(t) { const f = unfigured(t); if (f !== null) { if (!f.still && f.seen) live--; if (bodies.get(f.first) === f) bodies.delete(f.first); destroy(f.thing); } }

export const shows = (t) => { const f = of.get(t), a = t.avatar; return f !== undefined && a !== undefined && asked(f, a) && f.own && !waits(f); };

const was = new Float64Array(11); let other = false, eyes = [], frame = 0, till = 0, ct = 1, st = 0, cp = 1, sp = 0, cr = 1, sr = 0, half = 0; const is = (i, v) => { if (was[i] !== v) { was[i] = v; other = true; } }, turns = () => { other = false; eyes = gpu.cameras; is(0, eye.space); is(1, eye.x); is(2, eye.y); is(3, eye.z); is(4, eye.turn); is(5, eye.tilt); is(6, lensOf()); is(7, canvas.width / Math.max(1, canvas.height)); const box = was[6] === 0 ? boxOf() : undefined; half = was[6] > 0 ? Math.tan(was[6] / 2) : box ? Math.max(box.x / was[7], box.y) / 2 : Infinity; is(9, half); is(10, eye.roll); let n = 0; for (let i = 0; i < eyes.length; i++) { const e = eyes[i]; n = 31 * n + (e.fov >= 0 ? e.space + 1 : 0); } is(8, n); if (other) { ct = Math.cos(eye.turn); st = Math.sin(eye.turn); cp = Math.cos(eye.tilt); sp = Math.sin(eye.tilt); cr = Math.cos(eye.roll); sr = Math.sin(eye.roll); } };

const STEP = (2 * Math.PI) / WAYS, RISE = (2 * Math.PI) / RISES, looks = (f) => {const $r=$run.rule,$t=$run.thing;try{
  const at = f.at, fov = was[6], s = at[5], near = at[0] === eye.space, saw = f.seen; let x = at[1] - eye.x, y = at[2] - eye.y, z = at[3] - eye.z, seen = false;
  if (near) { const right = x * ct - z * st, flat = -x * st - z * ct, ahead = flat * cp + y * sp, up = y * cp - flat * sp, far = 1.2 * (fov > 0 ? Math.max(ahead, 0) : 1) * half; seen = (ahead > -s || !(fov > 0)) && Math.abs(cr * right + sr * up) < far * was[7] + s && Math.abs(cr * up - sr * right) < far + s; }
  for (let i = 0; !seen && i < eyes.length; i++) seen = eyes[i].space === at[0] && eyes[i].fov >= 0;
  if (seen !== saw) live += seen ? 1 : -1;
  $run.rule=2;if (!(f.seen = seen)) { owed.delete(f); return; } if (!(fov > 0)) { x = -cp * st; y = sp; z = -cp * ct; }
  const round = Math.round((Math.atan2(x, z) - at[4]) / STEP) % WAYS, way = round + WAYS * (round < 0 ? 1 : 0) + 100 * (Math.round(Math.asin(Math.max(-1, Math.min(1, y / (Math.hypot(x, y, z) || 1)))) / RISE) + 20) + at[6]; if (!saw || way !== f.way) { f.way = way; owed.add(f); };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}};

const walks = (f) => {const $r=$run.rule,$t=$run.thing;try{ if (f === undefined || f.still || f.looked === frame) return; f.looked = frame; const t = f.key, at = f.at, r = t.rotation; if (t.size === undefined || t.at === undefined || !worldPosition(t, at)) at[0] = NaN; else { at[5] = 2 * Math.max(t.size.x, t.size.y, t.size.z); at[6] = r === undefined ? 0 : 1e4 * Math.round(8 * r.x) + 1e7 * Math.round(8 * r.z); } if (!other) {$run.rule=2;looks(f);;$run.rule=$r;} }finally{$run.rule=$r;$run.thing=$t}};
const woke = eye.crowd !== undefined;
$run.rule=2;eye.crowd = on("draw", (now) => {const $r=$run.rule,$t=$run.thing;try{
  frame++;
  for (const t of $changedAt($s1, "avatar.drawn", "avatar.home", "avatar.head")) {let $g0=$run.rule=$runs($run.thing=t); const f = of.get(t); if (f !== undefined && !f.still) makes(f); };$run.rule=$r;$run.thing=$t;
  for (const t of $changedAt($s2, "motion/body.first", "avatar/art")) {let $g1=$run.rule=$runs($run.thing=t); const f = of.get(t); if (f !== undefined) embodies(f); };$run.rule=$r;$run.thing=$t;
  for (const t of $changedAt($s3, "avatar.face")) stirs(of.get(t));
  if (!(now <= till)) {
    turns(); for (const f of came) if (of.get(f.key) === f) walks(f); came.length = 0;
    for (const t of $changedAt($s4, 0, "at", "size", "avatar/art")) {let $g2=$run.rule=$runs($run.thing=t);walks(of.get(t));;};$run.rule=$r;$run.thing=$t;
    for (const t of $changedAt($s5, 0, "at", "rotation", "avatar/art")) {let $g3=$run.rule=$runs($run.thing=t);walks(of.get(t));;};$run.rule=$r;$run.thing=$t;
    if (other) { till = 1 / 0; for (const f of of.values()) if (!f.still) { $run.rule=2;looks(f); const at = f.seen ? f.next : 0; if (!(at >= till)) till = at;;$run.rule=$r; };$run.rule=$r; }
  }
  $run.rule=2;const draws = drawing(now);;$run.rule=$r; for (const f of unseated) if (of.get(f.key) !== f || f.key["avatar/art"] === undefined) unseated.delete(f); else if (shows(f.key)) { unseated.delete(f); people.showsCard(f.key, f.seat + 1); }
  
  $run.rule=2;if (!hears && live > 0 && (now >= readAt || (draws && unseated.size > 0))) { hears = true; readAt = now + 1 / PACE; gpu.readBuffer(moved, 0, STIRS + 1, true, heard); }
  return !draws && !owed.size && !(live > 0 && !hears && now < readAt) && !(of.size && now <= till) && woke && !gpu.eye && "rest";
}finally{$run.rule=$r;$run.thing=$t}}, "avatar/crowd.js");;$run.rule=3;
on("end", () => { for (const f of [...of.values()]) if (!f.still) { unfigured(f.key); destroy(f.thing); } bodies.clear(); live = 0; readAt = 0; });

;$run.rule=2;$module("avatar/crowd.js",$m,{});
