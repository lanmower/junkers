import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./nearest.js";$run.rule=3;
"no things";
export let NEAR = new Float64Array(2); 
export function nearestIn(x, y, z, P) {
  const ax = P[0], ay = P[1], az = P[2], bx = P[3] - ax, by = P[4] - ay, bz = P[5] - az, cx = P[6] - ax, cy = P[7] - ay, cz = P[8] - az, a0 = x - ax, a1 = y - ay, a2 = z - az, b0 = x - P[3], b1 = y - P[4], b2 = z - P[5], c0 = x - P[6], c1 = y - P[7], c2 = z - P[8], d1 = bx * a0 + by * a1 + bz * a2, d2 = cx * a0 + cy * a1 + cz * a2, d3 = bx * b0 + by * b1 + bz * b2, d4 = cx * b0 + cy * b1 + cz * b2, d5 = bx * c0 + by * c1 + bz * c2, d6 = cx * c0 + cy * c1 + cz * c2, vc = d1 * d4 - d3 * d2, vb = d5 * d2 - d1 * d6, va = d3 * d6 - d5 * d4;
  let u = 0, v = 0; if (d1 <= 0 && d2 <= 0) u = 0; else if (d3 >= 0 && d4 <= d3) u = 1; else if (d6 >= 0 && d5 <= d6) v = 1; else if (vc <= 0 && d1 >= 0 && d3 <= 0) u = d1 / (d1 - d3); else if (vb <= 0 && d2 >= 0 && d6 <= 0) v = d2 / (d2 - d6); else if (va <= 0 && d4 >= d3 && d5 >= d6) { v = (d4 - d3) / (d4 - d3 + d5 - d6); u = 1 - v; } else { const k = 1 / (va + vb + vc); u = vb * k; v = vc * k; } NEAR[0] = u; NEAR[1] = v;
}

;$run.rule=2;$module("avatar/nearest.js",$m,{});
