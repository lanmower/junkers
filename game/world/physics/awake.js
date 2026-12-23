import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./awake.js";$run.rule=3;

export const schema = { angularVelocity: "vec3f", keeper: "u32" };

export const requires = ["velocity", "rotation"];

;$run.rule=2;$module("physics/awake.js",$m,{});
