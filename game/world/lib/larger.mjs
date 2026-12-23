import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./larger.mjs";$run.rule=3;




const MOST = 134217728;
export const grown = (a, n, from = a.length) => { const most = MOST / a.BYTES_PER_ELEMENT, long = (Math.max(n, Math.ceil(1.5 * from)) + 63) & ~63; return n > most ? long : Math.min(long, most); };
export const larger = (a, n) => { const to = new a.constructor(grown(a, n)); to.set(a); to.begins = a.length; return to; };

;$run.rule=2;$module("lib/larger.mjs",$m,{});
