import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./savi.js";$run.rule=3;
export const SAVI = '{"is":"savi"}';




export const isText = (s) => "{[=".includes(s?.trimStart()[0]), noOne = (person, shown) => person === "{ }" || person === SAVI || (shown === SAVI && !isText(person));

;$run.rule=2;$module("avatar/savi.js",$m,{});
