import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./heights.js";$run.rule=3;
import { BI, place } from "./person.js";

export function highOn(sk, y) { const at = place(sk, y > 1.1 ? BI.chest : y > 0.93 ? BI.hips : y > 0.515 ? BI.leftUpperLeg : BI.leftLowerLeg, [0, y, 0])[1], b = BI[sk.stance?.spec.chain?.[0]], hip = sk.J[b]?.[1]; return at < hip ? hip - (hip - at) * Math.min(1, sk.stance.J[b][1] / hip) : at; }

;$run.rule=2;$module("avatar/heights.js",$m,{});
