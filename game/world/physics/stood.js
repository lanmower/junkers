import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./stood.js";$run.rule=3;


export const STOOD = { gives: null, owed: false, asks: null, stale: [], came: 0, anew: 0 };

export const SINK = 0.005;

;$run.rule=2;$module("physics/stood.js",$m,{});
