import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./plain.js";$run.rule=3;
import { simple } from "./simple.js";

export const SIMPLE = typeof matchMedia === "function" ? +(simple() === true) : 0;

;$run.rule=2;$module("avatar/plain.js",$m,{});
