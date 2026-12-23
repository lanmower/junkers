import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./shaped.mjs";$run.rule=3;

export const shaped = { sdf: null, out: false, cover: null, asks: [], hues: new Map(), hued: 0 };

;$run.rule=2;$module("lib/shaped.mjs",$m,{});
