import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./levels.js";$run.rule=3;






export const LEVELS = 4, CELL = [0.25, 0.5, 1, 2], B = 8, RB = 4, REACH = 4, WAY = 2.5;


export const SIDE = B + 1, RC = B * RB, AIR = 0xff808080, ROCK = 0x01808080;



export const SX = 16, SY = 16, SZ = 16, LAYER = SX * SZ;

export function nearer(a, b) { const p = (a >>> 24) - 128, q = (b >>> 24) - 128, far = Math.abs(p) - Math.abs(q); return far < 0 || (far === 0 && (q >= 0 || p < 0)) ? a : b; }

;$run.rule=2;$module("sdf/levels.js",$m,{});
