import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./said.js";$run.rule=3;


export const schema = { body: "thing", over: "thing", posed: "thing", knock: "thing", rows: "u32", rest: "u32", own: "u32", seat: "u8", since: "time" };
export const local = true;

;$run.rule=2;$module("motion/said.js",$m,{});
