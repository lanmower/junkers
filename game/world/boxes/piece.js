import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./piece.js";$run.rule=3;






export const local = true;
export const schema = { x: "f32", y: "f32", width: "f32", height: "f32", of: "f32", order: "f32", holder: "f32", box: "f32", left: "f32", top: "f32", right: "f32", bottom: "f32", over: "f32", ownLeft: "f32", ownTop: "f32", ownRight: "f32", ownBottom: "f32", press: "f32", front: "f32", says: "text" };

;$run.rule=2;$module("boxes/piece.js",$m,{});
