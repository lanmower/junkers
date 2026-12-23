import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./floors.js";$run.rule=3;







import { bodies } from "../lib/bodies.mjs";
import { raycast } from "../ray/ray.js";
import { movable } from "../ray/box.js";
const DOWN = [0, -1, 0], STANDS = Math.SQRT1_2, f = Math.fround;
let whose = null; const passes = (c) => c === whose || movable(c) || bodies.people?.(c) === true;

bodies.floors = (t) => {
  whose = t; const hit = raycast(t, DOWN, undefined, passes), was = t.motion.floor;
  if (hit === null || !(hit.ny > STANDS)) { if (was === undefined || was.y === 0) return false; t.motion.floor = [0, 0, 0, 0]; return true; }
  if (was !== undefined && was.x === f(hit.nx) && was.y === f(hit.ny) && was.z === f(hit.nz) && was.w === f(-hit.distance)) return false;
  t.motion.floor = [hit.nx, hit.ny, hit.nz, -hit.distance]; return true;
};

;$run.rule=2;$module("motion/floors.js",$m,{});
