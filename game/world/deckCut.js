import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./deckCut.js";$run.rule=3;
export const schema={wreck:'thing',x:'i32',z:'i32'}

;$run.rule=2;$module("deckCut.js",$m,{"game":true});
