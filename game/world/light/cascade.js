import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./cascade.js";$run.rule=3;


export const local = true;
export const schema = { level: "u8", space: "i32", x: "f32", y: "f32", z: "f32", pitch: "f32", yaw: "f32", deep: "f32", frames: "u8", wide: "f32", far: "f32", px: "u16", crop: "u16", omitted: "bool", direct: "bool", primary: "bool", sky: "thing" };

;$run.rule=2;$module("light/cascade.js",$m,{});
