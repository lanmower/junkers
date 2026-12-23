import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./throws.js";$run.rule=3;

export const numbered = (who) => parseInt(who.slice(8), 16);

export function dice(seed) { let a = (seed >>> 0) || 1; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export const thrownBy = (who) => (who.guest === undefined ? undefined : numbered(who));

;$run.rule=2;$module("avatar/throws.js",$m,{});
