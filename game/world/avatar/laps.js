import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./laps.js";$run.rule=3;

export const laps = (n, f, a, b, c, d, e, g, h) => { for (let i = 0; i < n; i += 16) f(i, Math.min(n, i + 16), a, b, c, d, e, g, h); };
function beside(much, c, to, a, b) { if (!much[a]) return; for (let k = 0; k < c[a]; k++) if (to[a * 8 + k] === b) return; if (c[a] < 8) to[a * 8 + c[a]++] = b; }
export function sided(e, z, q, much, c, to) { for (; e < z; e++) { const a = q[e], b = q[(e & ~3) + ((e + 1) & 3)]; if (a === b) continue; beside(much, c, to, a, b); beside(much, c, to, b, a); } }

;$run.rule=2;$module("avatar/laps.js",$m,{});
