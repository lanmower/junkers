import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./skinned.js";$run.rule=3;

export const schema = { n: "f32[60]" };
export const local = true;

;$run.rule=2;$module("avatar/skinned.js",$m,{});
