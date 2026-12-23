import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./folding.js";$run.rule=3;



import { BI, smooth } from "./person.js";
import { CROWN } from "./feathers.js";
import { SLEEVES, WIDES } from "./rigged.js";
import { wordsOf, wordsWorn } from "./words.js";

export const WINGS = SLEEVES + WIDES[0] * WIDES[1];
export const SWEPT = 0.6, FOLDS = {
  
  "feather wings": { at: [0.045, 1.3, -0.1], to: [0.045 + CROWN[0] * Math.cos(SWEPT), 1.3 + CROWN[1], -0.1 - CROWN[0] * Math.sin(SWEPT)], fan: [0.1, 1.35], turn: [0.6, 0.1], rest: 0.3, open: { fan: [-0.08, -0.22], turn: [-0.25, -0.2] } },
  "bat wings": { at: [0.08, 1.3, -0.1], to: [0.38, 1.62, -0.24], fan: [0.2, 1.6], turn: [-0.1, -0.15], rest: 0, open: { fan: [0, 0], turn: [0, 0] }, second: [-0.25, 1.4], claw: [0.07, 0.02], near: 0.05, middle: 0.12 } };

for (const R of Object.values(FOLDS)) R.shut = { fan: R.fan, turn: R.turn };

export function hingesOf(P, word) { const F = FOLDS[word]; if (F.second) return [F.at, F.to]; const size = wordsWorn(P).find(([, w]) => w === word)?.[0].size ?? 1; return [F.at, F.at.map((v, k) => v + (F.to[k] - v) * size)]; }
export function wingOn(word, x, y, z, s) { const { at, to, second, claw, near, middle } = FOLDS[word];  if (!second) return [[BI.chest, 1]]; const u = s * x - to[0], i = smooth(0, near, Math.hypot(s * x - at[0], y - at[1], z - at[2])) * smooth(0, middle, s * x), o = smooth(second[0], second[1], Math.atan2(u, to[1] - y)) * smooth(claw[0], claw[1], y - to[1]), b = s > 0 ? WINGS : WINGS + 2; return [[BI.chest, 1 - i], [b, i * (1 - o)], [b + 1, i * o]]; }

export function wingsOf(P, rigged) { return (rigged < WINGS + 4 || P.held || P.body?.plan ? null : wordsOf(P, P.raw ?? {}).find((w) => w === "feather wings" || w === "bat wings") ?? null); }

;$run.rule=2;$module("avatar/folding.js",$m,{});
