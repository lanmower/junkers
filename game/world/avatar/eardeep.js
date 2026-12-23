import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./eardeep.js";$run.rule=3;


import { pointsOf } from "./headnet.js";
const MIDDLE = [-0.017, -0.015], HALF = [0.036, 0.025], DEEP = new WeakMap();   
export function earDeep(A) {
  const bytes = A.pos.buffer; let D = DEEP.get(bytes), was = []; if (D) return D; D = []; const p = pointsOf(A, A, 0), n = p.length / 3, rise = new Float64Array(8), deeps = [];
  for (const side of [1, -1]) {
    const E = []; let own = false; for (let v = 0; v < n; v++) { const x = side * p[v * 3], y = p[v * 3 + 1] - MIDDLE[0], z = p[v * 3 + 2] - MIDDLE[1]; if (x > 0.05 && (y / HALF[0]) ** 2 + (z / HALF[1]) ** 2 < 1) E.push([x, y, z, v, null]); }
    E.sort((a, b) => b[0] - a[0] || a[1] - b[1] || a[2] - b[2]).forEach(([x, y, z, v], i) => {
      const o = was[i]; if ((own ||= !(o?.[0] === x && o[1] === y && o[2] === z))) {
        rise.fill(0); for (let u = 0; u < i; u++) { const e = E[u], j = e[1] - y, k = e[2] - z, t = (e[0] - x) / (Math.hypot(j, k) + 0.001), w = (j > 0 ? 4 : 0) + (k > 0 ? 2 : 0) + (Math.abs(j) > Math.abs(k) ? 1 : 0); if (t > rise[w]) rise[w] = t; }
        let hid = 0; for (const t of rise) hid += t / Math.sqrt(1 + t * t); deeps[i] = Math.min(1, (hid / 8 - 0.24) / 0.46);
      }
      if (deeps[i] > 0) D.push([v, deeps[i]]);
    }); was = E;
  }
  DEEP.set(bytes, D); return D;
}

;$run.rule=2;$module("avatar/eardeep.js",$m,{});
