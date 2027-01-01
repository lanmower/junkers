import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./rigged.js";$run.rule=3;
import { BI, NB } from "./person.js";

export const SOFTS = [["bust", "chest", [0, 1.22, 0.1]], ["belly", "spine", [0, 1.03, 0.09]], ["seat", "hips", [0, 0.89, -0.08]], ["crown", "head", [0, 1.56, -0.05]]].map(([name, on, at]) => ({ name, on: BI[on], at }));





export const ROUND = [8, 3], BACK = [5, 4], WIDES = [2, 4], LOCKS = 6, EACH = 6, CHAINS = NB + SOFTS.length, RINGS = CHAINS + LOCKS * EACH, BACKS = RINGS + ROUND[0] * ROUND[1], SLEEVES = BACKS + BACK[0] * BACK[1], PEGS = SLEEVES + WIDES[0] * WIDES[1] + 4, SWAYS = PEGS + ROUND[0], HINGES = SWAYS + 4, TOES = HINGES + 4, SHOULDERS = TOES + 2, CAPED = SHOULDERS + 2, PLATED = CAPED + 2, THIGHS = PLATED + 2, RIGGED = THIGHS + 2;


export const HUNG = 3;

export const THIGH_AT = 0.39;
export function thighAt(joint, e) {
  const b = BI.leftUpperLeg + 3 * e, a = joint(b), c = joint(b + 1);
  return [0, 1, 2].map((k) => a[k] + THIGH_AT * (c[k] - a[k]));
}

;$run.rule=2;$module("avatar/rigged.js",$m,{});
