import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./lineplaces.js";$run.rule=3;
export const placesOf = (line) => Array.from({ length: line.length / 4 }, (_, i) => [0, 1, 2, 3].map((e) => line[i * 4 + e] / 1000));

;$run.rule=2;$module("avatar/lineplaces.js",$m,{});
