import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./lull.mjs";$run.rule=3;



const came = performance.now();
export const young = () => performance.now() - came < 60000;
export const lull = () => (young() ? 1000 : 5000);

;$run.rule=2;$module("lib/lull.mjs",$m,{});
