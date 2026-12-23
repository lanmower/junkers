import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./land.js";$run.rule=3;

import { LAND } from "../land/words.js";

function sunk(s, x, y, z) { const Y = LAND.y; if (!Y) return +LAND.depth(s, x, +y, z); Y[0] = +y; LAND.depth(s, x, undefined, z); return +Y[0]; }
export function slope(space, x, y, z, out) {
  const e = 0.05, gx = sunk(space, x + e, y, z) - sunk(space, x - e, y, z), gy = sunk(space, x, y + e, z) - sunk(space, x, y - e, z), gz = sunk(space, x, y, z + e) - sunk(space, x, y, z - e), l = Math.sqrt(gx * gx + gy * gy + gz * gz);
  if (l > 1e-9) { out[0] = -gx / l; out[1] = -gy / l; out[2] = -gz / l; } else { out[0] = 0; out[1] = 1; out[2] = 0; }
}
export function met(space, ox, oy, oz, dx, dy, dz, far, out) {
  if (LAND.cast === null) return -1;
  if (sunk(space, ox, oy, oz) > 0) { out[0] = -dx; out[1] = -dy; out[2] = -dz; return 0; }
  const d = LAND.cast(space, ox, oy, oz, dx, dy, dz, far, 0.5);
  if (d >= 0) slope(space, ox + dx * d, oy + dy * d, oz + dz * d, out);
  return d;
}

;$run.rule=2;$module("ray/land.js",$m,{});
