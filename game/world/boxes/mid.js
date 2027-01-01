import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./mid.js";$run.rule=3;

import { screened } from "./screened.js";
import { SHEER } from "../frame/over.js";
export const local = true;
export const listed = [];
export const schema = { first: "u32", count: "u32" };
export const vertexCount = 6;
export const pointerEvents = "none";
export const instances = "boxes_mid_count";
export const pipeline = { ...SHEER };
export const screenDamage = "boxesPieces";
export const shader = screened("boxes_mid_first", "boxes_inks_mid");

;$run.rule=2;$module("boxes/mid.js",$m,{});
