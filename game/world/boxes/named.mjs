import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./named.mjs";$run.rule=3;
export const parse = (text) => { const t = text.trim(); return t === "" ? [] : t.split(/\s+/); };

;$run.rule=2;$module("boxes/named.mjs",$m,{});
