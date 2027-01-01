import{me}from"../../../spawn/net/players.mjs";import{canvas}from"../../../spawn/device/device.mjs";import{changedAt as $changedAt,destroy,goneAt as $goneAt,havingAt as $havingAt,module as $module,on}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./somebody.js";$run.rule=3;const $s0=$site("avatar/somebody.js",25,0),$s1=$site("avatar/somebody.js",27,1),$s2=$site("avatar/somebody.js",27,2),$s3=$site("avatar/somebody.js",28,3),$s4=$site("avatar/somebody.js",28,4);









import { noOne } from "./savi.js";
import { thrownBy } from "./throws.js";
import { thrown } from "./thrown.js";
import { whose, glimpsed } from "./who.js";
import { asksAhead, begins } from "./reader.js";

const cardOf = (who) => who.person || (thrownBy(who) === undefined ? undefined : thrown(who));

const asks = () => {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;const is = me && canvas.getContext !== undefined ? cardOf(me) : undefined; if (is !== undefined && !noOne("", is)) asksAhead(me, is);;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};

if (canvas.getContext !== undefined) begins(); asks();
const unknown = new Set();
const puts = (t) => { const a = t.avatar, own = a.person, who = whose(t), is = noOne(own, who?.person) ? null : own || (who ? cardOf(who) : null); if (is !== null) glimpsed(t, is); if (t["avatar/stead"] !== (is !== null)) t["avatar/stead"] = is !== null; if (is === undefined) unknown.add(t); else unknown.delete(t); };
const comes = (t) => {const $r=$run.rule,$t=$run.thing;try{ if (!unknown.has(t)) return; const is = t.avatar !== undefined, who = is && whose(t); if (who && cardOf(who) === undefined) return; $run.rule=2;if (who === me) asks();;$run.rule=$r; if (is && t.avatar.drawn === "" && t["avatar/stead"] === true) puts(t); else unknown.delete(t); }finally{$run.rule=$r;$run.thing=$t}};
$run.rule=2;if (canvas.getContext !== undefined) {for (const t of $havingAt($s0, "avatar")) {$run.thing=t;if (t["avatar/stead"] === false && t.avatar.drawn === "") puts(t);;};$run.thing=null;}
const empties = (t) => { if (t.avatar === undefined && t["avatar/stead"] === true) t["avatar/stead"] = false; };;$run.rule=3;
on("draw", () => {const $r=$run.rule,$t=$run.thing;try{ for (const t of $goneAt($s1, "avatar")) {let $g1=$run.rule=$runs($run.thing=t);empties(t);;};$run.rule=$r;$run.thing=$t; for (const t of $changedAt($s2, "avatar/stead")) {let $g2=$run.rule=$runs($run.thing=t);empties(t);;};$run.rule=$r;$run.thing=$t; return "loop"; }finally{$run.rule=$r;$run.thing=$t}});
if (unknown.size !== 0) { const ear = on("draw", () => {const $r=$run.rule,$t=$run.thing;try{ for (const t of $changedAt($s3, "player")) {let $g3=$run.rule=$runs($run.thing=t);comes(t);;};$run.rule=$r;$run.thing=$t; for (const t of $changedAt($s4, "avatar.double")) {let $g4=$run.rule=$runs($run.thing=t);comes(t);;};$run.rule=$r;$run.thing=$t; if (unknown.size === 0) destroy(ear); return "loop"; }finally{$run.rule=$r;$run.thing=$t}}); }

;$run.rule=2;$module("avatar/somebody.js",$m,{});
