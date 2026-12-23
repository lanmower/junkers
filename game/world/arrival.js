import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./arrival.js";$run.rule=3;
export const schema='bool'
export const local=true
export function step(dt=$run.dt){}

;$run.rule=2;$module("arrival.js",$m,{"step":"tool","game":true});
