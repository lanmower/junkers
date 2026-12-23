import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./bloom16.js";$run.rule=3;import { code, bloomPasses16 as passes } from "./bloom.js";
export const listed = [], shader = code(true);
export { passes };

;$run.rule=2;$module("tone/bloom16.js",$m,{});
