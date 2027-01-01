import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./budget.mjs";$run.rule=3;




export const initial = 2.8;
export const dear = { benchmark: initial };

;$run.rule=2;$module("light/budget.mjs",$m,{});
