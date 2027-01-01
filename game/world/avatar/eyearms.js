import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./eyearms.js";$run.rule=3;


import * as art from "./art.js";
import { SENDS } from "./corner.js";
import * as spinning from "./spinning.js";
import * as RIG from "./rigged.js";
export { attributes, listed } from "./art.js";
export const schema = {};
export const local = true;
export const pointerEvents = "none";
export const pipeline = { ...(art.pipeline ?? {}) };

export const lods = art.lods, detailRange = art.detailRange;

export const tables = art.tables ?? {};

const H0 = RIG.SHOULDERS ?? 1e9, H2 = RIG.HINGES ?? 1e9,  S0 = RIG.SLEEVES ?? 1e9, S1 = (RIG.PEGS ?? 1e9) - 4, SR = S0 + (RIG.WIDES?.[1] ?? 0);
const arm = (c, o) => { let w = 0, all = 0; for (let j = o + 19; j < o + 23; j++) { const b = c[j]; all += c[j + 4]; if ((b > 5 && b < 12) || (b > 19 && b < 50) || (b >= S0 && b < S1)) w += c[j + 4]; else if (b === H0 || b === H0 + 1) w += c[j + 4] / 2; else if (b === H2 || b === H2 + 1) w += c[j + 4]; } return 2 * w > all; };
const arms = (m) => { const put = m.vertex, F = [], says = (d, r, w) => { if (F.push(d, r, w) < 9) return; if (arm(F[0], F[1] * F[2]) && arm(F[3], F[4] * F[5]) && arm(F[6], F[7] * F[8])) for (let k = 0; k < 9; k += 3) F[k + 2] ? put.row(F[k], F[k + 1], F[k + 2]) : put(...F[k]); F.length = 0; }, vertex = (...a) => says(a, 0, 0); if (put.row) vertex.row = says; return { __proto__: m, vertex }; };


const right = (b) => (b > 8 && b < 12) || (b > 24 && b < 30) || (b > 39 && b < 50) || b === H0 + 1 || (b >= SR && b !== H2 && b !== H0);
arms.hand = (c, o) => {
  let j = o + 19;
  for (let i = j + 1; i < o + 23; i++) if (c[i + 4] > c[j + 4]) j = i;
  return right(c[j]) ? 2 : 1;
};

export const armed = (m, lod, text, home, l0, l1, l2, whole, lost) => art.turned(m, lod, text, home, l0, l1, l2, whole, arms, 0, lost);
export const stands = true;
export const mesh = (m, lod, thing) => { const a = thing.avatar; if (!art.painted || a === undefined || thing["avatar/eyearms"] === undefined) return m.none?.(), 0; return armed(m, lod, a.bodied || a.drawn, a.home, a.l0, a.l1, a.l2, a.lies > 15, a.lost); };


const RIGHT = Array.from({ length: 8 }, (_, i) => { let w = 0; for (let k = 0; k < 32; k++) if (right(32 * i + k)) w |= 1 << k; return (w >>> 0) + "u"; });
const HELD = `{ var b = v.bones.x; var w = v.weights.x; if (v.weights.y > w) { b = v.bones.y; w = v.weights.y; } if (v.weights.z > w) { b = v.bones.z; w = v.weights.z; } if (v.weights.w > w) { b = v.bones.w; }
  if (avatarIdle(k, (avatarRight_[b >> 5u] >> (b & 31u)) % 2u == 1u)) { c.at *= 0.0; } }`;
export const shader = art.painted ? art.painted(spinning.pose, art.handed ? "" : HELD) + (art.handed ? "" : `\nconst avatarRight_ = array<u32, 8>(${RIGHT.join(", ")});`) + "\nfn castShadow(c: VertexOutput) -> bool { return false; }" : SENDS;

;$run.rule=2;$module("avatar/eyearms.js",$m,{});
