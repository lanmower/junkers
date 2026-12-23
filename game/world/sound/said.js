import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./said.js";$run.rule=3;




export const VOICES = 48, WAYS = 8, MAIN = 3, NUMBERS = 12, CLEAR = 1e5, TURN = 1e6, RUNG = TURN + 1, ECHO = TURN + 2, BLOCK = 128, RING = 32768;


export const RINGS = 7, LEAST = 0.125, LONG = 400, GONE = 1e-5;

export function air(meters, f) { return 10 ** (-8e-11 * f * f * meters); }

export function sounds(x, from = 0) { for (let j = from; j < from + BLOCK; j++) if (x[j] > GONE || x[j] < -GONE) return true; return false; }

;$run.rule=2;$module("sound/said.js",$m,{});
