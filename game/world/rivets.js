import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./rivets.js";$run.rule=3;export const schema={cells:'u32',die:'u8'}
export const local=true

;$run.rule=2;$module("rivets.js",$m,{"game":true});
