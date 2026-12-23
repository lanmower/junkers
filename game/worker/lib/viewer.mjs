import{groupOf,having,me,worldPosition}from"../../../spawn/device/worker.mjs";



export const bent = { of: null, space: 0, x: 0, y: 0, z: 0, turn: 0 };

export const own = new Set();


export const openings = [];

export function seen(C) {
  for (const v of having("camera", "at")) if (groupOf(v) === 0 || v.player === me) return !worldPosition(v, C) ? 0 : v.camera === 0 && Math.abs(v.rotation === undefined ? 0 : v.rotation.x) < 0.5 ? 2 : 1;
  return 0;
}
