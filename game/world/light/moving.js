import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./moving.js";$run.rule=3;
export const local = true;
export const schema = { level: "u8", space: "i32", x: "f32", y: "f32", z: "f32", pitch: "f32", yaw: "f32", deep: "f32", wide: "f32", px: "u16", omit: "u8" };

;$run.rule=2;$module("light/moving.js",$m,{});
