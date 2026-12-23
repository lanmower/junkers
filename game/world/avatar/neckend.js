import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./neckend.js";$run.rule=3;

import { smooth } from "./person.js";


export const sinks = (f, c, y, child, back) => { const fore = back * smooth(-0.2, 0.4, c); return (0.013 + 0.02 * fore - (child ? 0.0095 * f[4] : 0)) * smooth(0.013, 0.029, f[6] + 0.01 * fore + (child ? 0.037 * (f[4] - smooth(0.45, 0.9, c)) : 0) - y); };

;$run.rule=2;$module("avatar/neckend.js",$m,{});
