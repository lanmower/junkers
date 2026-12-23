import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./ways.js";$run.rule=3;
export const listed = ["skyKept_"];
export const buffers = { skyRows: () => 2048 };
export const shader = `
var<storage, read_write> skyRows: array<vec4f, 128>;
fn skyKept_(i: u32, v: vec4f) -> vec4f { skyRows[i] = finite_(v, 65504.0); return v; }
`;

;$run.rule=2;$module("light/ways.js",$m,{});
