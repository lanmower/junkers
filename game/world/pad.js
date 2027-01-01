import{mainCamera}from"../../spawn/draw/gpu.mjs";import{me}from"../../spawn/net/players.mjs";import{pointer}from"../../spawn/device/device.mjs";import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./pad.js";$run.rule=3;const $s0=$site("pad.js",5,0),$s1=$site("pad.js",6,1);
let button = null;

export function pressed() {const $r=$run.rule,$t=$run.thing;try{
  $run.rule=2;if (mainCamera?.eye?.own?.ridingBike || [...$havingAt($s0, "drive")].some(t=>t.drive.driver===me)||!pointer.touch || mainCamera?.eye?.own?.kit?.below || mainCamera?.eye?.own?.walk?.hiddenCab) { if (button !== null) { destroy(button); button = null; } return false; }
  button ??= $spawnAt($s1, { press: {}, text: "JUMP", style: `position:absolute; right:calc(env(safe-area-inset-right) + min(12vmin, 54px)); bottom:calc(env(safe-area-inset-bottom) + min(16vmin, 72px)); width:min(20vmin, 90px); height:min(20vmin, 90px); display:flex; align-items:center; justify-content:center; font:16px/20px "cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf"; color:rgba(244,240,222,.95); border-radius:50%; border:1.5px solid rgba(244,240,222,.9); background:rgba(0,0,0,.2); &:active { background:rgba(255,255,255,.45) }` });
  return button.press.pressed;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("pad.js",$m,{"game":true});
