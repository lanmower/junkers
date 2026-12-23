import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./simple.js";$run.rule=3;

export const simple = () => false;

;$run.rule=2;$module("avatar/simple.js",$m,{});
