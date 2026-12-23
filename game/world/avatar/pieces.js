import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./pieces.js";$run.rule=3;


import { PIECE } from "./words.js";
const MAGIC = 0x31636550;

export function saidOf(buf) { if (buf.byteLength < 12) return null; const h = new Uint32Array(buf, 0, 2); return h[0] === MAGIC ? { W: JSON.parse(String.fromCharCode(...new Uint8Array(buf, 8, h[1]))), at: 8 + ((h[1] + 3) & ~3) } : null; }

export const lacksIn = (m) => (w) => { if (!PIECE.test(w)) return false; const b = m.table("p8/w/" + w); return b !== null && b !== undefined && !saidOf(b); };

export const lacksFor = (m, P) => { const lacks = lacksIn(m), both = P.both; return both ? (w) => lacks(w) || (both.some((a) => a.like === w) && !m.table("p8/w/" + w)) : lacks; };

;$run.rule=2;$module("avatar/pieces.js",$m,{});
