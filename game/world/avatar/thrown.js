import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./thrown.js";$run.rule=3;
import { roll } from "./dice.js";
import { numbered } from "./throws.js";
export const thrown = (who) => JSON.stringify(roll(numbered(who)));

;$run.rule=2;$module("avatar/thrown.js",$m,{});
