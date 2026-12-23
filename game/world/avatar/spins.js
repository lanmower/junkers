import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./spins.js";$run.rule=3;


export const SPINS = 8;
export const schema = { n: "f32[48]", a: "f32[8]", r: "f32[8]" };
export const local = true;

;$run.rule=2;$module("avatar/spins.js",$m,{});
