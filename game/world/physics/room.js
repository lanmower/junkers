import{WeakRef}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./room.js";$run.rule=3;

export const FM = 20, EM = 3 * FM - 6, VM = 2 * FM - 4, LM = 2 * EM;


const ENDS = new FinalizationRegistry(([all, key, ref]) => { if (all.get(key) === ref) all.delete(key); });
export function lists(all, key, is) { const ref = new WeakRef(is); all.set(key, ref); ENDS.register(is, [all, key, ref]); return is; }

export const UW = new Float64Array(6);
export function across(nx, ny, nz) {
  if (nx * nx > 0.33) { const l = 1 / Math.sqrt(nx * nx + ny * ny); UW[0] = ny * l; UW[1] = -nx * l; UW[2] = 0; } else { const l = 1 / Math.sqrt(ny * ny + nz * nz); UW[0] = 0; UW[1] = nz * l; UW[2] = -ny * l; }
  UW[3] = ny * UW[2] - nz * UW[1]; UW[4] = nz * UW[0] - nx * UW[2]; UW[5] = nx * UW[1] - ny * UW[0];
}

;$run.rule=2;$module("physics/room.js",$m,{});
