import{canvas,navigator}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./lock.js";$run.rule=3;

const RAW = { unadjustedMovement: true };
let raw = typeof navigator === "object" && navigator !== null && !/^Mac/.test(navigator.platform);

export function locks(plain, still, refused) {const $r=$run.rule,$t=$run.thing;try{
  const no = (e) => { if (raw && e?.name === "NotSupportedError") { raw = false; if (still()) locks(plain, still, refused); } else refused(e); };
  try { $run.rule=2;(raw && !plain ? canvas.requestPointerLock(RAW) : canvas.requestPointerLock())?.catch?.(no);;$run.rule=$r; } catch (e) {$run.rule=$r; no(e); }
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("input/lock.js",$m,{});
