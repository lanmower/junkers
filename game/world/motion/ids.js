import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./ids.js";$run.rule=3;

const FOLD = 2 ** 24, firsts = new Map();
const fold = (name, h, by) => { for (let i = 0; i < name.length; i++) h = Math.imul(h ^ name.charCodeAt(i), by); return h ^ (h >>> 24); };
export const idOf = (name) => (fold(name, 2166136261, 16777619) & 0xffffff) || 1;

const here = (low, wide) => { if (!(wide > 0)) return low; const is = firsts.get(low); if (is === undefined) firsts.set(low, wide); return is === undefined || is === wide ? low : low + FOLD * wide; };
export const motionId = (name) => here(idOf(name), (fold(name, 0x9e3779b9, 0x85ebca6b) >>> 7 & 0xffff) || 1);
export const lowId = (id) => id % FOLD, wideId = (id) => Math.floor(id / FOLD) || (firsts.get(id) ?? 0);

export const idIn = (L) => here(L.motion, L.wide);

;$run.rule=2;$module("motion/ids.js",$m,{});
