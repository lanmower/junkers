import{Worker,page}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./threads.js";$run.rule=3;



import { lull, young } from "../lib/lull.mjs";
import { serves } from "./cells.mjs";
let thread = null, bell = 0, n = 0, stands = 1, lost = false, began = false, close = null, ear = null, falls; const has = new Map();

export const next = () => ++n;
export const near = (hears, word) => { ear = hears; (close ??= serves((word) => ear({ data: word }), 1))([...word, [], []]); };

export const begun = () => began || lost, live = () => began && !lost;

export const begins = (hears, fell) => {
  ear = hears; falls = fell;
  if (thread === null && !lost) { clearTimeout(bell); bell = 0; began = false; const is = (thread = new Worker("boxes/cell.js")); has.clear(); is.onmessage = (e) => { if (e.data.length < 4) ear(e); else if (began) { has.clear(); falls?.(); } else began = true; }; is.onerror = () => { if (thread !== is || falls === undefined) return; clearTimeout(bell); bell = 0; is.terminate(); thread = null; lost = true; falls(); }; }
};
export const tell = (hears, word, given, faces, fell) => {
  begins(hears, fell); if (lost) { near(hears, word); return false; }
  clearTimeout(bell); bell = 0; const came = [], gone = [];
  if (faces !== undefined) { for (const f of faces) if (!has.has(f)) { has.set(f, next()); came.push([has.get(f), ...f]); } if (has.size !== faces.length) for (const [f, k] of has) if (!faces.includes(f)) { has.delete(f); gone.push(k); } }
  thread.postMessage([...word, came, gone], given);
};
const ends = () => { bell = 0; if (thread === null) return; if (young() && !page.lowMemory) return lulls(); thread.terminate(); thread = null; stands *= 2; };
export const lulls = () => { if (thread !== null) bell ||= setTimeout(ends, stands * lull()); };

;$run.rule=2;$module("boxes/threads.js",$m,{});
