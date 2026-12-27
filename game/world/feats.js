import{page}from"../../spawn/device/device.mjs";import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./feats.js";$run.rule=3;const $s0=$site("feats.js",5,0),$s1=$site("feats.js",9,1),$s2=$site("feats.js",10,2);export const schema={name:'text'}
export function earn(p,name,title){
 if(p['first_'+name])return
 p['first_'+name]=true
 $spawnAt($s0, {player:p.player,feats:{name}})
 page.moment(title,10,8)
}
export function step(){const $r=$run.rule,$t=$run.thing;try{
 for(const t of $havingAt($s1, 'feats','player')){let $g0=$run.rule=$runs($run.thing=t);
  $spawnAt($s2, {player:t.player,milestone:{name:t.feats.name,step:1},ends:time.now+60})
  destroy(t)
 };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("feats.js",$m,{"step":"tool","game":true});
