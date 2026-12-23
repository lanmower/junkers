import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./flats.js";$run.rule=3;
import { buffers } from "./light.js";
export const listed = [];
export const passes = [{ label: "flat shadows", shader: "flatShades", target: "overBlock", times: () => buffers.lightNow[3], awake: "flatWoke" }];

;$run.rule=2;$module("light/flats.js",$m,{});
