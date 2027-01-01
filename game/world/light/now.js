import{canvas}from"../../../spawn/device/device.mjs";import{detail,gpu,mainCamera}from"../../../spawn/draw/gpu.mjs";import{havingAt as $havingAt,module as $module,on,worldPosition}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./now.js";$run.rule=3;const $s0=$site("light/now.js",68,0);

import { eye, focusPlace, seconds } from "../lib/eye.mjs";
import { lensOf } from "../lib/lens.mjs";
import { sentence } from "../lib/sentence.mjs";
import { oklab } from "./oklab.mjs";
import { initial, dear } from "./budget.mjs";
export { dear };
export const listed = [];




export const floored = { pixels: Infinity };
export const shortLine = (material) => {
  const ratio = typeof devicePixelRatio === "number" ? devicePixelRatio : 1;
  const pixels = canvas.width * canvas.height * ratio * ratio;
  
  
  
  if (gpu.benchmark === 0 && dear.benchmark >= 0 && dear.benchmark < Infinity) {
    const scale = gpu.renderScale;
    if (floored.pixels === Infinity && pixels > 0 && scale > 0 && scale <= 0.5) floored.pixels = pixels * scale * scale;
    if (pixels > floored.pixels) return -1;
  }
  const auto = dear.benchmark === initial;
  if (auto && gpu.benchmark > 0 && gpu.overBudget) return 0;
  
  const cut = dear.benchmark / (pixels > 1e6 ? pixels / 1e6 : 1);
  
  
  return material === true && !auto ? (gpu.benchmark > cut ? -1 : Infinity) : cut;
};
export const affords = () => {
  const ms = gpu.benchmark;
  return plane.atlas ?? (ms !== ms ? undefined : ms <= shortLine());
};

export const gathers = [
  { label: "light gathered", shader: "gathers", target: ["gatheredRound", "gatheredLamps", "gatheredSent", "gatheredBy"], surfaces: true, quicker: shortLine },
  { label: "light gathered", shader: "gathersOpen", target: ["gatheredOpen", "gatheredNear"], surfaces: true, quicker: shortLine },
];

export const SHADES = 21, SKIES = 3, FOLLOWED = 4, FARS = FOLLOWED + 4, BOXES = FARS + 4 + 4 * SKIES, SUNS = BOXES + 32, OWN = SUNS + 116, OVERS = 3, TOPS = OWN + 40 + 4 * SHADES, WORDS = TOPS + 4 * OVERS;
export const ringNow = new Float32Array(WORDS), buffers = { ringNow };

export const plane = { flat: false, z: 0 };

export const shone = { to: null };

export const through = { of: null };
const where = new Float64Array(4);

let twice = false, det, sp, cx, cy, cz;

export function linear(to, at, color, power) {
  const l = color === undefined ? 1 : color.l, c = color === undefined ? 0 : color.c, h = color === undefined ? 0 : color.h;
  oklab(l, c * Math.cos(h * Math.PI / 180), c * Math.sin(h * Math.PI / 180), to, at);
  for (let k = at; k < at + 3; k++) to[k] = Math.max(0, to[k]) * power;
}
$run.rule=2;on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  const space = eye.space;
  if (space === 0) return;
  
  const was = twice; twice = false;
  let flat = lensOf() === 0 && (mainCamera.rotation === undefined || (mainCamera.rotation.x === 0 && mainCamera.rotation.y === 0)), said = false;
  plane.z = eye.z;
  for (const t of $havingAt($s0, "light/flat", "at")) {
    if (t.at.parent === null) { where[0] = t.at.space; where[3] = t.at.z; } else if (!worldPosition(t, where)) continue;
    if (where[0] !== space) continue;
    if (said) { twice = true; continue; }
    said = true; flat = !!t.light.flat; plane.z = where[3];
  }
  plane.flat = flat;
  
  
  const maps = plane.casters;
  plane.atlas = flat || !maps ? undefined : maps[0].ran ? true : maps[1].ran ? false : undefined;
  
  $run.rule=2;if (plane.eyed) {
    const c = plane.cell, far = (det !== (det = flat ? -detail : detail)) | (sp !== (sp = space + 2 ** 32 * seconds.length)) | (cx !== (cx = focusPlace[1] >> c)) | (cy !== (cy = focusPlace[2] >> c)) | (cz !== (cz = focusPlace[3] >> c));
    if (far | seconds.length) plane.eyed(far);
  }
  if (twice && !was) Promise.reject(sentence("light-flats", new Error("light: a second thing in this place has light/flat: a place has one plane")));;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});;$run.rule=3;

;$run.rule=2;$module("light/now.js",$m,{});
