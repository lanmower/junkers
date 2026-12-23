import{later as $later,module as $module,on}from"../../../spawn/core/world.mjs";import{gpu}from"../../../spawn/draw/gpu.mjs";import{canvas}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./grid.js";$run.rule=3;

import { eye } from "../lib/eye.mjs";
import { boxOf, lensOf } from "../lib/lens.mjs";
import { had, held, passes } from "./tone.js";
const WRAP = 720720;
let gridX = 0, gridY = 0, wasKind = -1, wasYaw = 0, wasTilt = 0, wasX = 0, wasY = 0, wasZ = 0, woke = false, whole = null;
$run.rule=2;on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  
  const e = eye, stood = wasKind >= 0 && e.x === wasX && e.y === wasY && e.z === wasZ && e.turn === wasYaw && e.tilt === wasTilt;
  if (stood && wasKind === 1 && lensOf() > 0) return;
  
  $run.rule=2;if (woke !== (woke = passes[0].ran) && woke) gpu.readBuffer(had, 0, 1).then(() => had[0] && $later("tone/bloom.js", () => import("./bloom.js")));
  if (!passes[4].ran) return;
  whole ??= $later("tone/squares.js", () => import("./squares.js"));
  const fov = lensOf(), size = fov === 0 ? boxOf() : undefined;
  if (e.space === 0 || fov < 0 || (fov === 0 && !(size?.y > 0))) return;
  
  const high = canvas.height * (devicePixelRatio || 1);
  if (!stood || fov !== 0 || wasKind !== 0) {
    const { x, y, z, turn: yaw, tilt, ahead } = e, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(tilt), sp = Math.sin(tilt), rx = cy, rz = -sy, ux = sp * sy, uy = cp, uz = sp * cy;
    if (fov === 0) { gridX = x * rx + z * rz; gridY = -(x * ux + y * uy + z * uz); wasKind = 0; }
    else {
      
      const f = high / (2 * Math.tan(fov / 2));
      if (wasKind === 1) {
        let turned = yaw - wasYaw; turned -= 2 * Math.PI * Math.round(turned / (2 * Math.PI));
        gridX -= f * cp * turned; gridY -= f * (tilt - wasTilt);
        
        if (ahead > 1) { const dx = x - wasX, dy = y - wasY, dz = z - wasZ; gridX += f * (dx * rx + dz * rz) / ahead; gridY -= f * (dx * ux + dy * uy + dz * uz) / ahead; }
      }
      wasKind = 1;
    }
    wasYaw = yaw; wasTilt = tilt; wasX = x; wasY = y; wasZ = z;
  }
  const per = fov === 0 ? size.y / high : 1, hx = ((Math.round(gridX / per) % WRAP) + WRAP) % WRAP, hy = ((Math.round(gridY / per) % WRAP) + WRAP) % WRAP;
  if (hx !== held[0] || hy !== held[1]) { held[0] = hx; held[1] = hy; gpu.writeBuffer(held); };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});;$run.rule=3;

;$run.rule=2;$module("tone/grid.js",$m,{});
