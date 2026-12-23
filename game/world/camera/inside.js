import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./inside.js";$run.rule=3;
export const schema = "bool";
export const local = ["it"];
export const moment = true;

;$run.rule=2;$module("camera/inside.js",$m,{});
