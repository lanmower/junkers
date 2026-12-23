import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./sums.js";$run.rule=3;


import { BASE, BODIES, BODY, CLOTH, FACE, FACES, FIRST, PARTS, RELIEFS } from "./bins.js";

import * as packs from "./packs.js";
const PIECE = "p8/w/piece-", THREE = [BODY, FACES, CLOTH], of = (all, k) => (Object.hasOwn(all, k) ? all[k] : undefined);

export function fileOf(name, heads, tones) { return (name.startsWith(PIECE) ? packs.farAt?.(name.slice(5)) : name.startsWith("p8/w/") ? (packs.packAt ? packs.packAt(name.slice(5)) : of(packs.PACKS ?? {}, name.slice(5))) : name.startsWith("p8/l/") ? packs.lockAt?.(name.slice(5)) : name.startsWith("p8/t/") ? tones && of(tones, name.slice(5)) : name.startsWith("p8/b/") ? BODIES[name.slice(5) - 1] : name.startsWith("p8/n/") ? RELIEFS[name.slice(5)] : name.startsWith("avatar/face/") ? FACE[name.slice(12) - 1] ?? heads?.list[name.slice(12) - 1 - FIRST]?.table : THREE[BASE.indexOf(name)] ?? of(PARTS, name)); }

export function named(name, heads, tones) {
  const at = name.startsWith(PIECE) ? undefined : fileOf(name, heads, tones);
  return at === undefined ? name : name + "@" + at.slice(8, 24);
}

;$run.rule=2;$module("avatar/sums.js",$m,{});
