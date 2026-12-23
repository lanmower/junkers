import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./began.js";$run.rule=3;

export const local = true;
export const schema = { since: "time", turned: "time", page: "u32" };

;$run.rule=2;$module("boxes/began.js",$m,{});
