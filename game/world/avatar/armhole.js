import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./armhole.js";$run.rule=3;
export const armhole = (x, y) => Math.abs(x) - 0.15 - 2.2 * (Math.max(y, 1.235) - 1.32) ** 2;

;$run.rule=2;$module("avatar/armhole.js",$m,{});
