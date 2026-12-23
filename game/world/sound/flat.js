import{mainCamera}from"../../../spawn/draw/gpu.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./flat.js";$run.rule=3;



export function flat() { const c = mainCamera; return c.camera === 0 && c.size !== undefined ? c.size.x / 2 : 0; }

;$run.rule=2;$module("sound/flat.js",$m,{});
