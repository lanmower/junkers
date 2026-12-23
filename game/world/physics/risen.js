import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./risen.js";$run.rule=3;

import { larger } from "../lib/larger.mjs";

export const floats = { n: 0, rows: 0, lifted() {} };
export let liquidFloats = new Float32Array(64), liquidLifts = new Float32Array(64);
export const buffers = { liquidFloats, liquidLifts };

export function lengthens(f, l) { if (f > liquidFloats.length) liquidFloats = buffers.liquidFloats = larger(liquidFloats, f); if (l > liquidLifts.length) liquidLifts = buffers.liquidLifts = larger(liquidLifts, l); }
export const listed = ["liquidLifted_"];
export const shader = `
fn liquidLifted_(at: vec3f, k: Thing) -> vec3f { return at; }
`;

;$run.rule=2;$module("physics/risen.js",$m,{});
