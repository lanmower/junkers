import{canvas,document,pointers}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{later as $later,module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./box.mjs";$run.rule=3;



export function box(at, out) {
  const space = at[0], x = at[1], y = at[2];
  if (space !== 0) { out[0] = x; out[1] = y; out[2] = at[3]; return space; }
  const hw = out[2] / 2, hh = out[3] / 2;
  out[0] = x - hw; out[1] = y - hh; out[2] = x + hw; out[3] = y + hh; out[4] = at[3];
  return 0;
}






export const laid = { of: () => undefined, where: () => -1, middle: () => -1, comes: () => false, lies: () => {}, bare: () => true, hides: () => undefined, deaf: () => 0, deafs: () => {}, along: () => false, lands: () => false, slid: () => false, typing: () => false, ended: () => false, midway: () => false, anew: () => {}, at: () => 0, over: () => 0, placed: null, holds: null, took: null, keyed: null, read: undefined, told: null };



const blind = canvas.getContext === undefined;
let front = null, asked = blind;
export function sees() {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;if (!asked) { asked = true; $later("input/front.js", () => import("../input/front.js")).then((m) => { front = m; }); };$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}
export function ahead(ray) { if (front !== null) return front.drawn(ray); ray[7] = blind ? Infinity : -Infinity; return null; }
export const here = () => front !== null || blind;

export const nth = (t, seen) => front.nth(t, seen);


const doc = typeof canvas.requestPointerLock === "function" ? document : null;
let lock = null, loose = 0;
export const aimed = () => { if (doc === null) return false; const now = pointers[0].buttons, is = doc.pointerLockElement; if (is !== lock) loose = now & 255; lock = is; loose &= now; if (!is || loose !== 0) return false; const lands = now & 1792; return lands !== 0 ? lands === 256 : pointers[0].pointerType === "mouse"; };

export function covers(t, out, x, y) {
  const drawn = laid.of === null ? undefined : laid.of(t, x, y);
  if (drawn !== undefined) return drawn;
  if (!(x >= out[0] && x < out[2] && y >= out[1] && y < out[3])) return -Infinity;
  const s = t.scissor;
  return s === undefined || !(s.z > 0) || (x >= s.x && y >= s.y && x < s.x + s.z && y < s.y + s.w) ? out[4] : -Infinity;
}

;$run.rule=2;$module("lib/box.mjs",$m,{});
