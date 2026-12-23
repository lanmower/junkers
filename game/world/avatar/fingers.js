import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./fingers.js";$run.rule=3;

import { KNUCKLE } from "./knuckle.js";
export const FINGERS = ["Thumb", "Index", "Middle", "Ring", "Little"];
export const TIPS = { Thumb: [0.0937, 0.0544, -0.0404], Index: [0.158, 0.0337, -0.0085], Middle: [0.17, 0, 0], Ring: [0.1577, -0.0258, 0.0065], Little: [0.1266, -0.0422, 0.0038] };


const FLESH = [[0.0038, 0.0083, 0.0079], [0, 0.0074, 0.0086], [-0.0017, 0.0071, 0.0075], [-0.0014, 0.0069, 0.0062], [-0.0011, 0.0058, 0.0053]], unit = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
export const BEDS = Object.fromEntries(FINGERS.map((f, i) => {
  const [aside, half, up] = FLESH[i], T = TIPS[f], K = KNUCKLE[f + "3"], w = unit(T.map((v, e) => v - K[e])), b = i > 0 ? [0.2, 0, 1] : [-0.18, 0.91, 0.38], d = b[0] * w[0] + b[1] * w[1] + b[2] * w[2], n = unit(b.map((v, e) => v - d * w[e])), c = [w[1] * n[2] - w[2] * n[1], w[2] * n[0] - w[0] * n[2], w[0] * n[1] - w[1] * n[0]], end = T.map((v, e) => v + aside * c[e]);
  return [f, { end, way: w, face: n, across: c, half, nail: end.map((v, e) => v - 0.0083 * w[e] + up * n[e]) }];
}));
export const FAT = [[0.0072, 0.0126, 0.01, 0.0092], [0.0138, 0.0215, 0.0178, 0.0165]], FATS = [0, 0.2, 1, 0.2];

export const MITTEN = { hand: [[-0.016, 0, 0, 0.029, 0.023], [0.012, 0.001, 0, 0.034, 0.0245], [0.04, 0.001, 0.001, 0.0415, 0.0245], [0.07, 0, 0.001, 0.0475, 0.0235], [0.098, -0.001, 0.001, 0.0495, 0.0225], [0.125, -0.002, 0, 0.048, 0.0215], [0.148, -0.002, -0.001, 0.0435, 0.02], [0.165, -0.002, -0.002, 0.0355, 0.0175], [0.177, -0.002, -0.003, 0.0235, 0.0135], [0.183, -0.002, -0.003, 0.012, 0.008], [0.185, -0.002, -0.003, 0, 0]],
  thumb: [[0.018, 0.012, -0.004, 0.018, 0.018], [0.033, 0.023, -0.011, 0.0185, 0.0185], [0.05, 0.035, -0.019, 0.0175, 0.0175], [0.066, 0.043, -0.027, 0.0165, 0.0165], [0.082, 0.05, -0.035, 0.0155, 0.0155], [0.095, 0.0555, -0.041, 0.0125, 0.0125], [0.103, 0.059, -0.045, 0.007, 0.007], [0.1055, 0.06, -0.046, 0, 0]] };

export const palmOf = (fat) => FAT[0][3] + (FAT[1][3] - FAT[0][3]) * fat - Math.min(...FINGERS.slice(1).map((f) => KNUCKLE[f][2]));

;$run.rule=2;$module("avatar/fingers.js",$m,{});
