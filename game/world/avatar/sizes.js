import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./sizes.js";$run.rule=3;


import { SIMPLE } from "./plain.js";

export const lists = [{ body: [560, 240, 90, 90, 32, 12], head: [400, 90, 90, 32, 12] }, { body: [1e12, 1800, 90, 90, 32, 12], head: [1e12, 90, 90, 32, 12] }];
export const { body, head } = lists[SIMPLE];

;$run.rule=2;$module("avatar/sizes.js",$m,{});
