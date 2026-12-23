import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./cracks.js";$run.rule=3;


export const schema = { near: { is: "f32", min: 0 }, far: { is: "f32", min: 0 }, bend: { is: "f32", min: 0 }, pieces: { is: "u8", min: 2, max: 31 }, most: { is: "u8", min: 2, max: 31 } };
export const starts = { near: 0.04, far: 0.79, bend: 1.6, pieces: 4, most: 7 };

;$run.rule=2;$module("physics/cracks.js",$m,{});
