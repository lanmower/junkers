import{changedAt as $changedAt,module as $module}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./rove.js";$run.rule=3;const $s0=$site("sound/rove.js",2,0);
export function rove(R, f) {const $r=$run.rule,$t=$run.thing;try{ let n = R.size; for (const t of $changedAt($s0, 0, "at")) {let $g0=$run.rule=$runs($run.thing=t); if (!n--) break; f(R.get(t)); };$run.rule=$r;$run.thing=$t; if (n < 0) R.forEach(f); }finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("sound/rove.js",$m,{});
