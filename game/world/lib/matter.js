import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./matter.js";$run.rule=3;
import { MATTERS } from "../matter/matter.js";
export const schema = MATTERS;

;$run.rule=2;$module("lib/matter.js",$m,{});
