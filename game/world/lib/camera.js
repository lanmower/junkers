import{changedAt as $changedAt,destroy,goneAt as $goneAt,groupOf,havingAt as $havingAt,module as $module,on,regroup,spawnAt as $spawnAt,worldPosition}from"../../../spawn/core/world.mjs";import{me}from"../../../spawn/net/players.mjs";import{page}from"../../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./camera.js";$run.rule=3;const $s0=$site("lib/camera.js",27,0),$s1=$site("lib/camera.js",35,1),$s2=$site("lib/camera.js",36,2),$s3=$site("lib/camera.js",41,3),$s4=$site("lib/camera.js",42,4),$s5=$site("lib/camera.js",43,5),$s6=$site("lib/camera.js",44,6);

export const schema = "f32";






const W = new Float64Array(11), of = new Map(), free = [];
let at = 0;

const looks = (v) => groupOf(v) === 0 || v.player === me;


const says = (v, g) => {
  if (!worldPosition(v, W)) return;
  const flat = (W[7] = v.camera) === 0 ? v.size : undefined;
  W[8] = flat?.x ?? 1; W[9] = flat?.y ?? 1; W[10] = flat?.z ?? 1;
  let o = of.get(v), same = true;
  if (o === undefined) of.set(v, (o = { t: free.pop(), was: new Float64Array(11).fill(NaN) }));
  
  
  if (o.t !== undefined && o.t.camera == null) { o.t = undefined; o.was.fill(NaN); }
  for (let k = 0; k < 11; k++) { if (o.was[k] !== W[k]) same = false; o.was[k] = W[k]; }
  if (same) return;
  if (o.t === undefined) regroup((o.t = $spawnAt($s0, { "camera/said": {}, camera: W[7], at: [W[0], W[1], W[2], W[3]], rotation: [W[5], W[4], W[6]] })), g);
  else { const t = o.t; t.camera = W[7]; t.at = [W[0], W[1], W[2], W[3]]; t.rotation = [W[5], W[4], W[6]]; }
  if (W[7] === 0) o.t.size = [W[8], W[9], W[10]];
};
on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  const said = page.said, g = Math.abs(said), turned = said !== at;
  if (turned) {
    at = said; of.clear();
    if (g !== 0) {for (const t of $havingAt($s1, "camera/said")) {let $g0=$run.rule=$runs($run.thing=t);if (groupOf(t) === g) { if (said > 0) free.push(t); else destroy(t); };};$run.rule=$r;$run.thing=$t;}
    if (said > 0) {for (const v of $havingAt($s2, "camera", "at")) {let $g1=$run.rule=$runs($run.thing=v);{$run.rule=2;if (looks(v)) says(v, g);;$run.rule=$g1;};};$run.rule=$r;$run.thing=$t;}
    for (let k = 0; k < free.length; k++) destroy(free[k]);
    free.length = 0;
  }
  if (!(said > 0)) return "doze";
  for (const v of $changedAt($s3, 0, "at", "camera")) {let $g2=$run.rule=$runs($run.thing=v);{$run.rule=2;if (!turned && looks(v)) says(v, g);;$run.rule=$g2;};};$run.rule=$r;$run.thing=$t;
  for (const v of $changedAt($s4, "camera", "rotation")) {let $g3=$run.rule=$runs($run.thing=v);{$run.rule=2;if (!turned && looks(v)) says(v, g);;$run.rule=$g3;};};$run.rule=$r;$run.thing=$t;
  for (const v of $changedAt($s5, "camera", "size")) {let $g4=$run.rule=$runs($run.thing=v);{$run.rule=2;if (!turned && looks(v)) says(v, g);;$run.rule=$g4;};};$run.rule=$r;$run.thing=$t;
  for (const v of $goneAt($s6, "camera")) {let $g5=$run.rule=$runs($run.thing=v); const o = of.get(v); if (o !== undefined) { of.delete(v); if (o.t !== undefined) destroy(o.t); } };$run.rule=$r;$run.thing=$t;
  return "loop";
}finally{$run.rule=$r;$run.thing=$t}}, "lib/camera.js");

;$run.rule=2;$module("lib/camera.js",$m,{});
