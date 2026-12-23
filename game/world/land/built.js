import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./built.js";$run.rule=3;


export const schema = { rows: "f32[]", order: "u32" };
export const requires = ["passable"];

;$run.rule=2;$module("land/built.js",$m,{});
