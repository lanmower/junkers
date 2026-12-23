import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./planemid.js";$run.rule=3;
import { SHEER } from "../frame/over.js";
import { sheet } from "./plane.js";
export { local, listed, schema, vertexCount } from "./plane.js";
export const instances = "boxes_planemid_count", ahead = "place";
export const pipeline = SHEER;
export const shader = sheet("boxes_planemid", "boxes_inks_mid");

;$run.rule=2;$module("boxes/planemid.js",$m,{});
