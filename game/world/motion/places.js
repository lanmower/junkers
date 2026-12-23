import{module as $module,time}from"../../../spawn/core/world.mjs";import{gpu}from"../../../spawn/draw/gpu.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./places.js";$run.rule=3;

import { larger } from "../lib/larger.mjs";

export const LASTS = 36;
const since = (then) => { const d = time.now - then; return d < 0 ? d + 3600 : d; };

export function table(words, begins, grows) {
  
  const of = new Map(), left = new Map(), free = []; let top = 1;
  
  
  function frees() {
    for (const [t, then] of left) {
      if (!T.rows[0] && since(then) <= LASTS) break;
      left.delete(t); free.push(of.get(t)); of.delete(t);
    }
  }
  const T = {
    of, rows: new Uint32Array(4 * words),
    anew(t) { const at = of.get(t) * words; if (at !== at) return; T.rows.fill(0, at, at + words); begins(t, T.rows, at); gpu.writeBuffer(T.rows, at, words); },
    
    goes(t) { if (of.has(t)) { left.delete(t); left.set(t, time.now); } },
    at(t) {
      const had = of.get(t); if (had !== undefined) { left.delete(t); return had; }
      frees();
      if (free.length === 0 && (top + 1) * words > T.rows.length) grows((T.rows = larger(T.rows, (top + 1) * words)));
      const p = free.pop() ?? top++; of.set(t, p); T.anew(t); return p;
    },
    plays() { T.rows[0] = 1; frees(); gpu.writeBuffer(T.rows, 0, 1); },
    home(then) {
      frees(); if (!of.size) return then();
      
      let lo = 1, hi = top - 1;
      if (free.length) { lo = top; hi = 0; for (const p of of.values()) { lo = Math.min(lo, p); hi = Math.max(hi, p); } }
      
      return gpu.readBuffer(T.rows, lo * words, (hi + 1 - lo) * words, null).then(then);
    },
  };
  return T;
}

;$run.rule=2;$module("motion/places.js",$m,{});
