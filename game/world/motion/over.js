import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./over.js";$run.rule=3;



export const schema = { body: "thing", to: "thing", next: "thing", above: "thing", motion: "u32", keys: "u32", gone: "time", since: "time", lead: "f32", rate: "f32", blend: "f32", weight: "f32", fade: "f32", out: "u32", late: "bool", waits: "bool", secs: "f32", nth: "u32", wide: "u32" };
export const local = ["next", "above", "keys", "gone"];

;$run.rule=2;$module("motion/over.js",$m,{});
