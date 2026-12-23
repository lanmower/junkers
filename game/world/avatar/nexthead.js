import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./nexthead.js";$run.rule=3;
import { lods as all } from "./head.js";
export const lods = (all ?? []).filter((px) => px > 300);
export const schema = { home: "bool", headed: "text", cells: "u8", factsHead: "u32" };
export const local = true;
export const instances = 0;
export const mesh = (m, lod, thing) => void (lod && thing["avatar/nexthead"]);

;$run.rule=2;$module("avatar/nexthead.js",$m,{});
