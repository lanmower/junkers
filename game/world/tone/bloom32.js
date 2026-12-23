import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./bloom32.js";$run.rule=3;import { code, bloomPasses32 as passes } from "./bloom.js";
export const listed = [], shader = code(false);
export { passes };

;$run.rule=2;$module("tone/bloom32.js",$m,{});
