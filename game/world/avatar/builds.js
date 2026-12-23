import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./builds.js";$run.rule=3;

import { womanOf, young } from "./necks.js";
import { plainlyGrown } from "./person.js";
export function builtAs(how, P) { if (!how.grown) return how; const { grown, woman, man, ...all } = how; return young(P) ? all : { ...all, ...((plainlyGrown(P.raw ?? P) ? (womanOf(P) ? woman : man) : null) ?? grown) }; }

export const broadAs = (how = {}) => (said) => { const { wide = 1, bulk = 1 } = builtAs(how, { ...said, body: said.body ?? {}, raw: said }); return (wide + bulk) / 2; };

;$run.rule=2;$module("avatar/builds.js",$m,{});
