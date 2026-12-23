import{canvas}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./cursor.js";$run.rule=3;

let shown = "", theirs = null;
export function shows(says) {const $r=$run.rule,$t=$run.thing;try{ if (says === shown) return; if (shown === "") theirs = canvas.style.cursor; shown = says; $run.rule=2;canvas.style.cursor = says === "" ? theirs : says;;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("boxes/cursor.js",$m,{});
