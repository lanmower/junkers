import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./letterwide.js";$run.rule=3;
export const MORE = { M: 2.4, W: 3.6 };

export const asMany = (text) => [...text].reduce((n, c) => n + (MORE[c] ?? 0) / 8.4, text.length);

;$run.rule=2;$module("avatar/letterwide.js",$m,{});
