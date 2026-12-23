import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./line.js";$run.rule=3;


export const local = true;
export const schema = { x: "f32", y: "f32", width: "f32", height: "f32" };

;$run.rule=2;$module("boxes/line.js",$m,{});
