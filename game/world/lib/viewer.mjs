import{groupOf,havingAt as $havingAt,module as $module,worldPosition}from"../../../spawn/core/world.mjs";import{me}from"../../../spawn/net/players.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./viewer.mjs";$run.rule=3;const $s0=$site("lib/viewer.mjs",13,0);



export const bent = { of: null, space: 0, x: 0, y: 0, z: 0, turn: 0 };

export const own = new Set();


export const openings = [];

export function seen(C) {
  for (const v of $havingAt($s0, "camera", "at")) if (groupOf(v) === 0 || v.player === me) return !worldPosition(v, C) ? 0 : v.camera === 0 && Math.abs(v.rotation === undefined ? 0 : v.rotation.x) < 0.5 ? 2 : 1;
  return 0;
}

;$run.rule=2;$module("lib/viewer.mjs",$m,{});
