import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./eyed.js";$run.rule=3;

export const DARK = 2 ** -16;
export const eyed = new Float32Array([1, 0]);
export const buffers = { eyed };
export const listed = ["eyed"];

;$run.rule=2;$module("tone/eyed.js",$m,{});
