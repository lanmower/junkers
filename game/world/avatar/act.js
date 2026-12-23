import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./act.js";$run.rule=3;

export const schema = { body: "thing", n: "u16", since: "time", words: "text" };

;$run.rule=2;$module("avatar/act.js",$m,{});
