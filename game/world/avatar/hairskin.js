import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./hairskin.js";$run.rule=3;

import { avatarHairAt } from "./hairline.js";
import { smooth } from "./person.js";
import { MID } from "./tresses.js";
const NEAR = 0.005, IN = 0.0035, BESIDE = 62, AROUND = Math.cos(0.14), CLOSE = Math.cos(0.06), D = 180 / Math.PI;

export function skims(p) {
  const F = []; for (let o = 0; o < p.length; o += 3) { const x = p[o], y = p[o + 1] - 0.015, z = p[o + 2] + 0.005, r = Math.hypot(x, y, z); if (z > 0.4 * Math.abs(x) && y > -0.8 * r) F.push(x / r, y / r, z / r, r); }
  return (x, y, z) => {
    const a = x - MID[0], b = y - MID[1], c = z - MID[2], r = Math.hypot(a, b, c) || 1e-6, az = Math.abs(Math.atan2(a, c)) * D; if (az > BESIDE || r > 0.15 || Math.asin(b / r) * D > avatarHairAt(az)) return [x, y, z];
     let top = 0, s = 0, n = 0; const near = []; for (let o = 0; o < F.length; o += 4) { const d = (F[o] * a + F[o + 1] * b + F[o + 2] * c) / r; if (d > AROUND) { near.push(d, F[o + 3]); if (d > CLOSE && F[o + 3] > top) top = F[o + 3]; } } for (let i = 0; i < near.length; i += 2) if (near[i + 1] > top - 0.006) { const k = (1 - near[i] + 1e-5) ** -2; s += k * near[i + 1]; n += k; } if (n === 0) return [x, y, z];
    const k = 1 - (IN * smooth(NEAR, 0.0005, r - s / n)) / r; return [MID[0] + a * k, MID[1] + b * k, MID[2] + c * k];
  };
}

;$run.rule=2;$module("avatar/hairskin.js",$m,{});
