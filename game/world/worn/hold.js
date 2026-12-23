import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./hold.js";$run.rule=3;
export const schema = { side: "i8", kind: ["up", "out", "palm", "as", "hangs"], lo: "vec3f", hi: "vec3f", r: "f32", roll: "vec2f", two: "vec3f" };

;$run.rule=2;$module("worn/hold.js",$m,{});
