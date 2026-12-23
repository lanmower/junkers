import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./eyearms.js";$run.rule=3;


import * as art from "./art.js";
import { SENDS } from "./corner.js";
import * as skin from "../motion/skin.js";
import { walk } from "../motion/ways.js";

import * as RIG from "./rigged.js";
export { attributes, listed } from "./art.js";
export const schema = {};
export const local = true;
export const pipeline = { ...(art.pipeline ?? {}) };

export const lods = art.lods, detailRange = art.detailRange;

export const tables = art.tables ?? {};

const H0 = RIG.SHOULDERS ?? 1e9, H2 = RIG.HINGES ?? 1e9,  S0 = RIG.SLEEVES ?? 1e9, S1 = (RIG.PEGS ?? 1e9) - 4, SR = S0 + (RIG.WIDES?.[1] ?? 0);
const arm = (c, o) => { let w = 0, all = 0; for (let j = o + 19; j < o + 23; j++) { const b = c[j]; all += c[j + 4]; if ((b > 5 && b < 12) || (b > 19 && b < 50) || (b >= S0 && b < S1)) w += c[j + 4]; else if (b === H0 || b === H0 + 1) w += c[j + 4] / 2; else if (b === H2 || b === H2 + 1) w += c[j + 4]; } return 2 * w > all; };
const arms = (m) => { const put = m.vertex, F = [], says = (d, r, w) => { if (F.push(d, r, w) < 9) return; if (arm(F[0], F[1] * F[2]) && arm(F[3], F[4] * F[5]) && arm(F[6], F[7] * F[8])) for (let k = 0; k < 9; k += 3) F[k + 2] ? put.row(F[k], F[k + 1], F[k + 2]) : put(...F[k]); F.length = 0; }, vertex = (...a) => says(a, 0, 0); if (put.row) vertex.row = says; return { __proto__: m, vertex }; };
const draws = !!art.painted && skin.listed?.includes("motionAtRest") === true;

export const armed = (m, lod, text, home, l0, l1, l2, whole, lost) => art.turned(m, lod, text, home, l0, l1, l2, whole, arms, 0, lost);
export const stands = true;
export const mesh = (m, lod, thing) => { const a = thing.avatar; if (!draws || a === undefined || thing["avatar/eyearms"] === undefined) return m.none?.(), 0; return armed(m, lod, a.bodied || a.drawn, a.home, a.l0, a.l1, a.l2, a.lies > 15, a.lost); };


const HELD = " { var b9 = v.bones.x; var w9 = v.weights.x; if (v.weights.y > w9) { b9 = v.bones.y; w9 = v.weights.y; } if (v.weights.z > w9) { b9 = v.bones.z; w9 = v.weights.z; } if (v.weights.w > w9) { b9 = v.bones.w; } let right9 = (b9 > 8u && b9 < 12u) || (b9 > 24u && b9 < 30u) || (b9 > 39u && b9 < 50u) || b9 == " + Math.min(H0 + 1, 255) + "u || (b9 >= " + Math.min(SR, 255) + "u && b9 != " + Math.min(H2, 255) + "u && b9 != " + Math.min(H0, 255) + "u); if ((avatar_move(k, select(11u, 15u, right9)) < 1.0 && avatar_move(k, select(61u, 62u, right9)) >= 0.0) || distance(camera.at, toWorld(vec3f(0.0), k)) > 0.6 * size_y(k)) { c.at *= 0.0; } }";
export const shader = draws ? walk("motionSkinSeen", "MotionSkinSeen", [["normal", "n"]], skin.MADE).replace("motionRested(", "motionAtRest(") + "\n" + art.painted("motionSkinSeen", HELD) + "\nfn castShadow(c: VertexOutput) -> bool { return false; }" : SENDS;

;$run.rule=2;$module("avatar/eyearms.js",$m,{});
