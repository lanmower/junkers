import{group,module as $module,regroup}from"../../../spawn/core/world.mjs";import{files}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./fars.js";$run.rule=3;



import { FAR, corner, levelOf } from "../lib/cube.mjs";



const LEVELS = [5, 7, 9, 11], MOST = LEVELS[LEVELS.length - 1], NONE = 0x7fffffff, cubeOf = (space, level, x3, y3, z3) => group("far", space, level, corner(x3, level), corner(y3, level), corner(z3, level));

let mid = new Int32Array(0);

FAR.homes = (t, was, space, x3, y3, z3) => {
  const own = levelOf(Math.max(t.size.x, t.size.y, t.size.z) / 2);
  if (t["home/far"] === undefined || own > MOST) return 0;
  let f = 0; while (LEVELS[f] < own) f++;
  const L = LEVELS[f];
  const g = cubeOf(space, L, x3, y3, z3); if (was !== g && !files.has(t)) regroup(t, g);
  return L;
};


FAR.moves = (k, ears, row, many, cell) => {
  const n = 3 * LEVELS.length; let moved = false;
  if (mid.length < n * many) { mid = new Int32Array(2 * n * Math.max(many, 2)).fill(NONE); moved = true; }
  for (let f = 0, w = n * k, e = k * row; f < LEVELS.length; f++, w += 3) for (let axis = 0, side = cell << LEVELS[f]; axis < 3; axis++) {
    const m = ears[e + 1 + axis], c = mid[w + axis];
    if (c === NONE || m < c * side - (side >> 4) || m >= (c + 1) * side + (side >> 4)) { mid[w + axis] = Math.floor(m / side); moved = true; }
  }
  return moved;
};

FAR.names = (level, ears, row, from, to, asks) => {
  const f = LEVELS.indexOf(level), each = 3 * LEVELS.length;
  if (f >= 0) for (let k = from, e = from * row, w = each * from + 3 * f; k < to && each * (k + 1) <= mid.length; k++, e += row, w += each) {
    if (ears[e] === 0 || mid[w] === NONE) continue;
    for (let n = 13; n < 40; n++) { const o = n % 27; const x3 = (mid[w] + (o % 3) - 1) << level, y3 = (mid[w + 1] + (((o / 3) | 0) % 3) - 1) << level, z3 = (mid[w + 2] + ((o / 9) | 0) - 1) << level; asks(cubeOf(ears[e], level, x3, y3, z3), ears[e], 1, level, x3, y3, z3); }
  }
};

;$run.rule=2;$module("home/fars.js",$m,{});
