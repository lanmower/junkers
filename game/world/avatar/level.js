import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./level.js";$run.rule=3;




export const SCATTERED = new Set(["dots", "polka", "speckle", "camo", "flowers", "leopard", "stars", "hearts", "leaves"]);
const STEP = 0.02;
export function leveled(uv, high, behind) {
  const rows = Math.ceil(1.34 / STEP), sum = new Float64Array(rows), many = new Float64Array(rows), n = high.length;
  const ends = [9, 9], by = [0, 1].map(() => [new Float64Array(rows), new Float64Array(rows)]), on = (i) => high[i] < 1.3 && high[i] >= 0;
  for (let i = 0; i < n; i++) if (on(i)) { const b = behind[i], r = Math.round(high[i] / STEP); ends[b] = Math.min(ends[b], high[i]); by[b][0][r] += uv[i * 2 + 1] - high[i]; by[b][1][r]++; }
  { let d = 0, k = 0; for (let r = 0; r < rows; r++) if (by[0][1][r] && by[1][1][r]) { d += by[0][0][r] / by[0][1][r] - by[1][0][r] / by[1][1][r]; k++; } if (k) for (let i = 0; i < n; i++) if (high[i] < 9 && behind[i]) uv[i * 2 + 1] += d / k; }
  for (let i = 0; i < n; i++) if (high[i] < 1.32 && high[i] >= 0) { const r = high[i] / STEP, a = Math.floor(r), t = r - a, v = uv[i * 2 + 1] - high[i]; sum[a] += v * (1 - t); many[a] += 1 - t; sum[a + 1] += v * t; many[a + 1] += t; }
  for (let r = 0; r < rows; r++) if (many[r]) sum[r] /= many[r];
  for (let i = 0; i < n; i++) if (high[i] < 1.3 && high[i] >= 0) { const r = high[i] / STEP, a = Math.floor(r), t = r - a, w = Math.min(1, (1.3 - high[i]) / 0.1), mean = high[i] + (many[a] ? (many[a + 1] ? sum[a] * (1 - t) + sum[a + 1] * t : sum[a]) : sum[a + 1]); uv[i * 2 + 1] += w * w * (3 - 2 * w) * (mean - uv[i * 2 + 1]); }
}

;$run.rule=2;$module("avatar/level.js",$m,{});
