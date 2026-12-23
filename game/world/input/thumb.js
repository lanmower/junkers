import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./thumb.js";$run.rule=3;





export const LOOK = 0.0006, DRAG = 1.75, THUMB = 7 * 390;

export const REST = 0.12;

export const thrown = (x, y, to, at) => { const far = Math.sqrt(x * x + y * y), by = far < REST ? 0 : (far > 1 ? 1 : (far - REST) / (1 - REST)) / far; to[at] = x * by; to[at + 1] = y * by; };




export const REACH = 1.16, ROUND = REACH + 1;




const RADIUS = 0.17, X = 0.22, Y = 0.26, HAND = 450;

export const ringAt = (short, foot, to) => { const k = Math.min(1, HAND / short); to[0] = X * k; to[1] = Math.max(Y * k, foot > 0 ? RADIUS * k + foot / short : 0); to[2] = RADIUS * k; };

;$run.rule=2;$module("input/thumb.js",$m,{});
