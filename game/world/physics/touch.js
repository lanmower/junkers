import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./touch.js";$run.rule=3;


export const schema = { a: "thing", b: "thing", land: "bool", at: "vec3f", n: "vec3f", impulse: "f32", speed: "f32", other: "u32", mine: "bool" };
export const local = ["mine"];

;$run.rule=2;$module("physics/touch.js",$m,{});
