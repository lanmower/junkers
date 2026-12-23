import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./hung.js";$run.rule=3;



import { rig } from "../motion/motion.js";

const hangs = (name, swing) => rig(name, { fist: { at: [0, 0, 0] }, hung: { parent: "fist", at: [0, 0, 0], loose: 2, drag: 0.4, swing }, end: { parent: "hung", at: [0, -1, 0] } });
export const HUNG = hangs("worn/hung", 3.14), WAIST = hangs("worn/waist", 0.4);

;$run.rule=2;$module("worn/hung.js",$m,{});
