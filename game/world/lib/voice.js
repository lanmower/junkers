import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./voice.js";$run.rule=3;


export const schema = { player: "player", gain: "f32", pan: "f32", send: "bool" };
export const local = true;

;$run.rule=2;$module("lib/voice.js",$m,{});
