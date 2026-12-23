import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./stirs.js";$run.rule=3;



export const schema = { body: "thing", over: "thing", lies: "u32", live: "u32", near: "u32", feet: "u32", held: "u8", hand: "u8", sought: "bool", strode: "u32" };
export const local = true;

;$run.rule=2;$module("motion/stirs.js",$m,{});
