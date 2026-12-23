import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./words.js";$run.rule=3;


export const MODE = 8191;
export const BOXES = { css: null, wraps: null, layer: null, fits: null, lists: null, stirred: null, kind: null, from: null, hand: null, over: null, mine: null, busy: null, wakes: null, mends: null };

export const mended = (things) => { let own = false; for (const t of things) own = true; if (own) BOXES.mends?.(); return "loop"; };

;$run.rule=2;$module("boxes/words.js",$m,{});
