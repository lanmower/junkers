import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./sun.js";$run.rule=3;


export const schema = { intensity: "f32", angle: "f32" };
export const starts = { intensity: 3, angle: 0.01 };

;$run.rule=2;$module("light/sun.js",$m,{});
