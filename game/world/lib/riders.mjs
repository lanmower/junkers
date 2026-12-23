import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./riders.mjs";$run.rule=3;

export const riders = { of: new Map(), on: new Map(), heard: null, posed: null };

;$run.rule=2;$module("lib/riders.mjs",$m,{});
