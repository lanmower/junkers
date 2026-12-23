import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./style.js";$run.rule=3;


import "../boxes/boxes.js";
export { reads as parse } from "../boxes/reads.mjs";
export const schema = "text";
export const local = true;

export const requires = ["children"];

;$run.rule=2;$module("lib/style.js",$m,{});
