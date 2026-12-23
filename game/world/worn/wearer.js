import{changedAt as $changedAt,module as $module,on}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./wearer.js";$run.rule=3;const $s0=$site("worn/wearer.js",6,0),$s1=$site("worn/wearer.js",7,1),$s2=$site("worn/wearer.js",8,2);
import { bodies } from "../lib/bodies.mjs";
on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  const W = bodies.worn;
  
  for (const t of $changedAt($s0, "avatar.drawn", "avatar.shown", "avatar.head", "avatar.home", "avatar.cells", "size")) {let $g0=$run.rule=$runs($run.thing=t); const L = W.wears.get(t); if (L) { const a = t.avatar, s = t.size, is = `${a.drawn || a.shown} ${a.head} ${a.home} ${a.cells} ${s.x} ${s.y} ${s.z}`; if (L.drawn !== is) { L.drawn = is; W.owes(t); L.forEach(W.dueIn); } } };$run.rule=$r;$run.thing=$t;
  for (const t of $changedAt($s1, "motion/body", "size")) W.wears.get(t)?.forEach(W.dueIn);
  for (const b of $changedAt($s2, "player", "motion/body")) {let $g1=$run.rule=$runs($run.thing=b);W.seeks(b);;};$run.rule=$r;$run.thing=$t;
  W.laysDue(); return "loop";
}finally{$run.rule=$r;$run.thing=$t}});

;$run.rule=2;$module("worn/wearer.js",$m,{});
