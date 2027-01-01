import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./overlaid.js";$run.rule=3;import { passes as onto } from "./onto.js";
import { passes as over } from "./overlay.js";
import { overlain } from "./motion.js";

const solved = p => !p.count() || p.ran;
overlain[0] = () => onto[0].ran && solved(onto[1]) && over.every(solved);
overlain[1] = onto[1];

;$run.rule=2;$module("motion/overlaid.js",$m,{});
