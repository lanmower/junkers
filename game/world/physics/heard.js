import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./heard.js";$run.rule=3;

export const touch = { rings: null, struck: null, late: undefined };

;$run.rule=2;$module("physics/heard.js",$m,{});
