import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./sentence.mjs";$run.rule=3;



export const sentence = (name, e, note = false, on) => { e.name = name; if (note) e.note = name; if (on !== undefined) e.on = on; return e; };

;$run.rule=2;$module("lib/sentence.mjs",$m,{});
