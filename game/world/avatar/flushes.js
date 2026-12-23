import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./flushes.js";$run.rule=3;

export const FLUSHES = (much) => `avatarFlush(tone, ${much})`;

export const PALES = "avatarPale(first)";

;$run.rule=2;$module("avatar/flushes.js",$m,{});
