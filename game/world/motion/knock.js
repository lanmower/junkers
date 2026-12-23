import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./knock.js";$run.rule=3;

export const schema = { body: "thing", next: "thing", at: "vec3f", v: "vec3f", since: "time", bone: "u16" };
export const local = ["next"];

;$run.rule=2;$module("motion/knock.js",$m,{});
