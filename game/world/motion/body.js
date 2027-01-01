import{later as $later,module as $module}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./body.js";$run.rule=3;







export const schema = { rig: "u32", first: "u32", own: "u32", said: "u32", seat: "u8", keeps: "u32", stood: "u8", apart: "u32", still: "bool", neck: "f32", tall: "bool" };
export const local = ["first", "seat", "own", "said", "keeps", "stood", "apart", "still", "neck", "tall"];

$later("motion/inside.js", () => import("./inside.js"));
export const requires = ["skeleton", "skeleton/still", "skeleton/said", "camera/inside"];

;$run.rule=2;$module("motion/body.js",$m,{});
