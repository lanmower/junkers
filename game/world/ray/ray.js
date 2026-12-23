import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./ray.js";$run.rule=3;


import { own } from "../physics/share.js";
import { asked } from "../physics/asked.js";
import { boxes } from "./box.js";
import { met } from "./land.js";



const hit = own.hit, NONE = [], OUT = [0, 0, 0];



export function raycast(origin, direction, far = 256, ignore = null) {
  const most = far < 3e7 ? +far : 3e7;
  hit.thing = null; hit.scattered = false; hit.distance = most; hit.x = hit.y = hit.z = hit.nx = hit.ny = hit.nz = hit.vx = hit.vy = hit.vz = 0;
  if (!origin || !direction) return null;
  if (origin.at?.space !== undefined) origin = origin.at;
  const o = origin.x === undefined, d = direction.x === undefined, space = o ? origin[0] : origin.space, ox = o ? origin[1] : origin.x, oy = o ? origin[2] : origin.y, oz = o ? origin[3] : origin.z;
  let dx = d ? direction[0] : direction.x, dy = d ? direction[1] : direction.y, dz = d ? direction[2] : direction.z;
  const long = Math.sqrt(dx * dx + dy * dy + dz * dz), sum = ox + oy + oz;
  if (!(long > 0) || sum !== sum || !(most >= 0)) return null;
  const asks = asked();
  if (asks !== null && asks.raycast === asks.plain) {
    const W = asks.WAY;
    if (long !== 1) { W[0] = dx / long; W[1] = dy / long; W[2] = dz / long; } else { W[0] = dx; W[1] = dy; W[2] = dz; }
    return asks.raycast(space, ox, oy, oz, void 0, void 0, void 0, most, ignore) ? hit : null;
  }
  if (long !== 1) { dx /= long; dy /= long; dz /= long; }
  if (asks !== null) return asks.raycast(space, ox, oy, oz, dx, dy, dz, most, ignore) ? hit : null;
  const any = boxes([space, ox, oy, oz], [dx, dy, dz], most, ignore, false, true) >= 0, l = met(space, ox, oy, oz, dx, dy, dz, hit.distance, OUT);
  if (l < 0 || (any && l >= hit.distance)) return any ? hit : null;
  hit.thing = null; hit.distance = l; hit.x = ox + dx * l; hit.y = oy + dy * l; hit.z = oz + dz * l; hit.nx = OUT[0]; hit.ny = OUT[1]; hit.nz = OUT[2];
  return hit;
}


export function inside(place) { const asks = asked(); return asks === null ? NONE : asks.inside(place); }

export function solids(thing) { const asks = asked(); return asks === null ? null : asks.solids(thing); }

;$run.rule=2;$module("ray/ray.js",$m,{});
