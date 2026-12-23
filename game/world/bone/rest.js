import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./rest.js";$run.rule=3;

export const schema = { x: "f32", y: "f32", z: "f32" };
export const local = ["x", "y", "z"];

;$run.rule=2;$module("bone/rest.js",$m,{});
