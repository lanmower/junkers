import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./limbof.js";$run.rule=3;
import { HALF } from "./halves.js";
import { footOf } from "./toes.js";
export const jointOf = (b) => HALF.find((h) => h.bone === b)?.of ?? footOf(b);

;$run.rule=2;$module("avatar/limbof.js",$m,{});
