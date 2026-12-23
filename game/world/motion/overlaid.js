import{module as $module,on}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./overlaid.js";$run.rule=3;
import { passes } from "./overlay.js";
import * as M from "./motion.js";
if (M.overlain) M.overlain[0] = () => passes[0].ran; else on("tick", () => { if (passes[0].ran) M.overlaid(); });

;$run.rule=2;$module("motion/overlaid.js",$m,{});
