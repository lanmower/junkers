import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./held.js";$run.rule=3;

import { home } from "../motion/skin.js";

export const PACE = 4.2, GIVE = (0.03) / 3, STIRS = 256;




export const buffers = { heldPoses: () => Math.max(16, home.length * 4), figureStirs: () => 4 * STIRS + 4, figureWake: () => 16 };
export const listed = [];

;$run.rule=2;$module("avatar/held.js",$m,{"game":true});
