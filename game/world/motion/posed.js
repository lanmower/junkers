import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./posed.js";$run.rule=3;

export const schema = { body: "thing", next: "thing", turn: "quat", weight: "f32", bone: "u16", over: "bool" };
export const local = ["next"];

;$run.rule=2;$module("motion/posed.js",$m,{});
