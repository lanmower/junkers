import{me}from"../../../spawn/net/players.mjs";import{changedAt as $changedAt,groupOf,havingAt as $havingAt,madeBefore,module as $module,perPlayer,worldPosition}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./own.mjs";$run.rule=3;const $s0=$site("lib/own.mjs",17,0),$s1=$site("lib/own.mjs",18,1),$s2=$site("lib/own.mjs",19,2),$s3=$site("lib/own.mjs",26,3);



import { bodies } from "./bodies.mjs";
let own = null, look = true, stood = false, people = null, walks = null, came = 0;

export const placed = (t) => (t.at.parent ? t.at.parent.player !== t.player : t.at.space !== 0);
const theirs = (t) => t.player === me && t.at !== undefined && t.at.parent?.player !== me;
const is = (t) => (bodies.people?.(t) ? 2 : bodies.moves?.(t) !== undefined ? 1 : 0);
const ahead = (a, b) => { const p = placed(a), g = groupOf(a) !== 0, z = a.size !== undefined, s = perPlayer(a); if (p !== placed(b)) return p; if (g !== (groupOf(b) !== 0)) return g; if (z !== (b.size !== undefined)) return z; const h = is(a) - is(b); return h !== 0 ? h > 0 : s !== perPlayer(b) ? s : madeBefore(a, b); };
const meets = (t) => {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;if (t !== own && theirs(t) && (own === null || ahead(t, own))) { own = t; stood = placed(t); };$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};
export function mine() {const $r=$run.rule,$t=$run.thing;try{
  const n = bodies.came?.() ?? 0; if (bodies.people !== people || bodies.moves !== walks || n !== came) { people = bodies.people; walks = bodies.moves; came = n; look = true; }
  if (own !== null && !(theirs(own) && placed(own) === stood)) { own = null; look = true; }
  
  for (const t of $changedAt($s0, "player", "at.space")) {let $g0=$run.rule=$runs($run.thing=t);{$run.rule=2;if (!look) meets(t);;$run.rule=$g0;};};$run.rule=$r;$run.thing=$t;
  for (const t of $changedAt($s1, "player", "size")) {let $g1=$run.rule=$runs($run.thing=t);{$run.rule=2;if (!look) meets(t);;$run.rule=$g1;};};$run.rule=$r;$run.thing=$t;
  $run.rule=2;if (look && me !== null) { look = false; for (const t of $havingAt($s2, "player", "at")) {$run.thing=t;meets(t);;};$run.thing=$t; }
  return own;
}finally{$run.rule=$r;$run.thing=$t}}

export const stands = (out) =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  (mine() === null || !stood ? -1 : +worldPosition(own, out));}finally{$run.rule=$r;$run.thing=$t}};

export function whose(player) {const $r=$run.rule,$t=$run.thing;try{
  let is = null; for (const t of $havingAt($s3, "player", "at")) {let $g3=$run.rule=$runs($run.thing=t);if (t.player === player && t.at !== undefined && t.at.parent?.player !== player && (is === null || ahead(t, is))) is = t;;};$run.rule=$r;$run.thing=$t;
  return is;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("lib/own.mjs",$m,{});
