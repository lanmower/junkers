import{changedAt as $changedAt,goneAt as $goneAt,module as $module,on}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./bone.js";$run.rule=3;const $s0=$site("lib/bone.js",12,0),$s1=$site("lib/bone.js",19,1);
import { riders } from "./riders.mjs";
import { asFiled } from "./rests.mjs";
export const schema = "u8";
export const requires = ["bone/rest"];
function leaves(t) {
  const c = riders.on.get(t), L = c && riders.of.get(c); if (!L) return undefined;
  riders.on.delete(t); L.splice(L.indexOf(t), 2); if (L.length === 0) riders.of.delete(c);
  return c;
}
on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  for (const t of $changedAt($s0, "bone", "at")) {let $g0=$run.rule=$runs($run.thing=t);
    const c = t.at.parent, was = riders.on.get(t), L = c && riders.of.get(c);
    if (c && c === was ? L[L.indexOf(t) + 1] === t.bone : !c && !was) continue;
    leaves(t);
    if (c) { if (L && L.length !== 0) L.push(t, t.bone); else riders.of.set(c, [t, t.bone]); riders.on.set(t, c); }
    if (riders.heard !== null) riders.heard(t, was); else if (c) asFiled(c);
  };$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s1, "bone")) {let $g1=$run.rule=$runs($run.thing=t); const was = leaves(t); if (was) riders.heard?.(t, was); };$run.rule=$r;$run.thing=$t;
  return "loop";
}finally{$run.rule=$r;$run.thing=$t}});

on("kind", (c) => { if (riders.heard === null) asFiled(c); });

;$run.rule=2;$module("lib/bone.js",$m,{});
