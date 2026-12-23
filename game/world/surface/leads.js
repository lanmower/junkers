import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./leads.js";$run.rule=3;
export const leads = (y) => `0.06 * saturate(${y} * 25.0 - 21.25)`;

;$run.rule=2;$module("surface/leads.js",$m,{});
