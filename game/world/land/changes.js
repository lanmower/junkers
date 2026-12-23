import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./changes.js";$run.rule=3;

export const schema = { list: "u32[]", by: "player" };
export const requires = ["passable"];

;$run.rule=2;$module("land/changes.js",$m,{});
