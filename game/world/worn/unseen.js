import{changedAt as $changedAt,destroy,goneAt as $goneAt,module as $module,on,standin}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./unseen.js";$run.rule=3;const $s0=$site("worn/unseen.js",14,0),$s1=$site("worn/unseen.js",16,1),$s2=$site("worn/unseen.js",17,2),$s3=$site("worn/unseen.js",18,3),$s4=$site("worn/unseen.js",19,4);
import { bodies } from "../lib/bodies.mjs";
import { wears } from "./by.js";

const unseen = new Map();
function asks(t) {
  const w = t.worn, is = w !== undefined && w.by !== null && ((w.by.avatar !== undefined && bodies.drawn?.(w.by) === false) || bodies.fade?.(w.by) === 1 || (w.by["camera/inside"] === true && !/Hand|Forearm/.test(w.on)) || bodies.headless?.(w.by, t.bone) === true), s = unseen.get(t);
  if (is && s === undefined) { const none = standin(t, "none"); if (none) unseen.set(t, none); } else if (!is && s !== undefined) { destroy(s); unseen.delete(t); }
}

bodies.undrawn = (t) => unseen.has(t);
const all = (bodies.unsees = (b) => wears.get(b)?.forEach(asks));
on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  for (const b of $changedAt($s0, "avatar.drawn", "avatar.person", "avatar.named")) {let $g0=$run.rule=$runs($run.thing=b);all(b);;};$run.rule=$r;$run.thing=$t;
  
  for (const b of $changedAt($s1, "player", "avatar.person")) {let $g1=$run.rule=$runs($run.thing=b);all(b);;};$run.rule=$r;$run.thing=$t;
  for (const b of $changedAt($s2, "camera/inside")) {let $g2=$run.rule=$runs($run.thing=b);all(b);;};$run.rule=$r;$run.thing=$t;
  for (const t of $changedAt($s3, "worn.by", "worn.on")) {let $g3=$run.rule=$runs($run.thing=t);asks(t);;};$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s4, "worn")) {let $g4=$run.rule=$runs($run.thing=t);asks(t);;};$run.rule=$r;$run.thing=$t;
  return "loop";
}finally{$run.rule=$r;$run.thing=$t}});

;$run.rule=2;$module("worn/unseen.js",$m,{});
