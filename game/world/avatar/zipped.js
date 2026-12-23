import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./zipped.js";$run.rule=3;

export const TAPE = { half: 0.012, high: 0.0012 }, TEETH = { half: 0.0046, high: 0.0026 }, SIDE = { half: 0.0027, high: 0.0022 }, SLIDER = [0.0075, 0.0062, 0.0045];



const FINER = 4;
export const toothed = (metal, far, held) => { const gap = metal.tone.map((v) => v * (held ? 0.7 : 0.82)); return held ? { ...metal, print: 1, tone2: gap, size: 2 } : far ? { ...metal, tone: metal.tone.map((v, k) => (v + gap[k]) / 2) } : { ...metal, print: 1, tone2: gap, size: 2 * FINER, finer: FINER }; };

;$run.rule=2;$module("avatar/zipped.js",$m,{});
