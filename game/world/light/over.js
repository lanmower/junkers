import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./over.js";$run.rule=3;
export const local = true;
export const schema = { level: "u8", space: "i32", x: "f32", y: "f32", z: "f32", deep: "f32", direct: "bool" };

;$run.rule=2;$module("light/over.js",$m,{});
