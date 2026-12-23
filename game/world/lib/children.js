import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./children.js";$run.rule=3;
import "../boxes/boxes.js";
export const schema = "thing[]";
export const local = true;

;$run.rule=2;$module("lib/children.js",$m,{});
