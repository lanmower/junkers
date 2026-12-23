import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./tally.js";$run.rule=3;

export const SOUGHT = 0.5;
export const many = [0, 0], posed = [];
export const tallies = (s, live) => { const is = live === 1 ? 2 : live === 0 && s.rig.treads ? 1 : 0, was = s.tally ?? 0; many[0] += (is & 1) - (was & 1); many[1] += (is >> 1) - (was >> 1); s.tally = is; if (s.posed > 1) posed[s.posed]--; s.posed = live; if (live > 1) posed[live] = (posed[live] | 0) + 1; };
export const untallied = (all) => { many[0] = many[1] = posed.length = 0; if (all) for (const s of all.values()) s.tally = s.posed = 0; };

;$run.rule=2;$module("motion/tally.js",$m,{});
