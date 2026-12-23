import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./necks.js";$run.rule=3;
import { figureOf } from "./hers.js";
import { BI, childish, clamp, heavyOf, held, manly, plainlyGrown } from "./person.js";
export const womanOf = (P) => (P.face?.kind ? P.face.kind === "woman" : P.body.bust > 0.1);

export const young = (P) => held(P) && (childish(P) || !plainlyGrown(P.raw ?? {}));

export const neckMan = (P) => (young(P) ? 0 : held(P) ? +!womanOf(P) : manly(P));

export const neckWide = (m, fat = 0) => (0.044 + 0.0075 * m) * (1 + 0.16 * fat);

export function neckSlim(P, sk, hs, jaw) { const m = neckMan(P), fat = heavyOf(P), her = P.hers?.much ?? 0, [by, least, most] = childish(P) ? [0.67, 0.66, 1] : [0.78, 0.75, 1.12]; return clamp(((by + (figureOf(P).neck[0] - by) * her + 0.165 * m + 0.1 * fat * (1 - m)) * jaw * hs) / (neckWide(m, fat) * sk.S[BI.neck][0]), least + (figureOf(P).neck[1] - least) * her, most); }

;$run.rule=2;$module("avatar/necks.js",$m,{});
