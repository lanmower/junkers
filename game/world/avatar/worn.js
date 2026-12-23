import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./worn.js";$run.rule=3;

import * as S from "./person.js";
export function wornOf(P) { if (!S.fy || !S.legSaid || !S.mixedOf || S.legSaid(P) === null) return 0; const heavy = S.mixedOf(P).w[2] ?? 0; return P.wear.reduce((m, w) => (w.kind === "legs" && !w.under && !(w.clear > 0) && S.fy(w.ends ?? w.hem) < 0.5 ? Math.max(m, 0.036 * (w.fit ?? 0) * (1 + 0.6 * heavy)) : m), 0); }

;$run.rule=2;$module("avatar/worn.js",$m,{});
