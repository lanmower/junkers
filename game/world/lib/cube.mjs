import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./cube.mjs";$run.rule=3;

export const TOP = 21;     

export const LEAST = 4;

const UP = 2;

const within = Int32Array.from({ length: TOP + 1 }, (_, level) => -1 << level);
export const corner = (cell, level) => ((cell + 0x100000) & 0x1fffff & within[level]) - 0x100000;

const sized = new Float32Array(1), halves = new Uint16Array(sized.buffer);
export const levelOf = (size) => { sized[0] = size; const top = halves[1], l = ((top >> 7) & 0xff) - 127 + ((top & 0x7f) | halves[0] ? 1 : 0) + UP; return l < LEAST ? LEAST : l > TOP ? TOP : l; };



export const MANY = 96;
export function settles(level, full) {
  for (let l = level; l > 0; l--) if (!full(l)) return l;
  return 0;
}
export const FOLDER = "cells";

export const FAR = { homes: null, moves: null, names: null };

export const HEARD = { at: () => true, told: () => true };

;$run.rule=2;$module("lib/cube.mjs",$m,{});
