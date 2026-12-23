import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./answers.mjs";$run.rule=3;

export const ANSWERS = {};
export function answers(whose, is) { ANSWERS[whose] = is; return is; }

;$run.rule=2;$module("lib/answers.mjs",$m,{});
