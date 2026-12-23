import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./raybox.mjs";$run.rule=3;



export const ALONG = new Float64Array(12);
export function rayBox() {
  const R = ALONG, c = Math.cos(R[6]), n = Math.sin(R[6]);
  let near = -Infinity, end = Infinity;
  for (let k = 0; k < 3; k++) {
    
    const o = k === 1 ? R[1] : k === 0 ? R[0] * c - R[2] * n : R[0] * n + R[2] * c, d = k === 1 ? R[4] : k === 0 ? R[3] * c - R[5] * n : R[3] * n + R[5] * c, h = R[7 + k];
    if (d === 0) { if (o < -h || o > h) end = -Infinity; continue; }
    const a = (-h - o) / d, b = (h - o) / d;
    near = Math.max(near, Math.min(a, b)); end = Math.min(end, Math.max(a, b));
  }
  R[10] = near > end || end < 0 ? Infinity : near; R[11] = end;
}

export function along(t, at, out, ray) {
  const R = ALONG, s = t.size;
  R[0] = ray[1] - out[0]; R[1] = ray[2] - out[1]; R[2] = ray[3] - out[2]; R[3] = ray[4]; R[4] = ray[5]; R[5] = ray[6]; R[6] = at[4]; R[7] = s.x / 2; R[8] = s.y / 2; R[9] = s.z / 2;
  rayBox();
  if (!(R[10] < ray[7])) return false;
  ray[7] = R[10]; return true;
}

;$run.rule=2;$module("lib/raybox.mjs",$m,{});
