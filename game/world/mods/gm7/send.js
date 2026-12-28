import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt}from"../../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../../spawn/core/run.mjs";import{runs as $runs}from"../../../../spawn/net/authority.mjs";import*as $m from"./send.js";$run.rule=3;const $s0=$site("mods/gm7/send.js",2,0),$s1=$site("mods/gm7/send.js",4,1),$s2=$site("mods/gm7/send.js",6,2),$s3=$site("mods/gm7/send.js",6,3);export function step(){const $r=$run.rule,$t=$run.thing;try{
 for(let t of $havingAt($s0, 'mods/gm7/fab','player')){let $g0=$run.rule=$runs($run.thing=t);if(t['mods/gm7/fab'].send){
 t['mods/gm7/fab'].send=false
 if(t.player.builds)$spawnAt($s1, {player:t.player,'mods/gm7/request':{to:t.player,wake:true}})
 };};$run.rule=$r;$run.thing=$t;
 for(let r of $havingAt($s2, 'mods/gm7/request')){const $h1=r;let $g1=$run.rule=$runs($run.thing=r);if(r['mods/gm7/request'].done){for(let t of $havingAt($s3, 'mods/gm7/fab','player')){$run.thing=t;if(t.player===r.player)t['mods/gm7/fab'].result=r['mods/gm7/request'].error?3:2;;};$run.thing=$h1;destroy(r)};};$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("mods/gm7/send.js",$m,{"scope":"mods/gm7","step":"tool","game":true});
