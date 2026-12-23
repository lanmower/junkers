import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./loop.js";$run.rule=3;

export const schema = { name: "text", group: "text", gain: "f32", rate: "f32", front: "f32", of: "thing", space: "f32", x: "f32", y: "f32", z: "f32" };
export const local = true;

;$run.rule=2;$module("sound/loop.js",$m,{});
