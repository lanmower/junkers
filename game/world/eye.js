import{me}from"../../spawn/net/players.mjs";import{canvas}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import{havingAt as $havingAt,module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import*as $m from"./eye.js";$run.rule=3;const $s0=$site("eye.js",8,0),$s1=$site("eye.js",12,1);
export const schema = { onFoot:"bool", mate:"player",seatX:"f32",seatY:"f32",seatZ:"f32",cabYaw:"f32",wire:"bool",bridge:"bool", look: "aim", own: "thing", subject: "thing" };
export const local = true;
const STEEP = 1.45; 

export const wide = () => me?.fov || (canvas.width < canvas.height ? 1.3 : canvas.height < 480 ? .95 : 1.1);

$run.rule=2;$spawnAt($s0, { eye: {}, camera: wide(), at: [1, 0, 1.62, 0], rotation: [0, 0, 0] });
export function step(eye) {const $q=$run.rule,$t=$run.thing;let $r=$q;try{
  if (!me) return;
  const e = eye.eye, look = e.look;
  $run.rule=2;if (e.own === null || e.own.player !== me) { let own = null; for (const t of $havingAt($s1, "walk", "player")) if (t.player === me) { own = t; break; } if (own === null) return; e.own = own; }
  const inspect=!!e.own?.walk?.squares.held
  if(e.wire!==inspect)e.wire=inspect
  if (look.tilt > STEEP) look.tilt = STEEP; else if (look.tilt < -STEEP) look.tilt = -STEEP;
  
  const own = e.own, turn = Math.fround(look.turn);
  if (!own.ridingBike && !own.selfOrbit && !own.walk.hiddenCab && !own.shopActive && own.rotation !== undefined && own.at?.parent === null && own.rotation.y !== turn) own.rotation.y = turn;;$run.rule=$r;
}finally{$run.rule=$q;$run.thing=$t}};$run.rule=3;

;$run.rule=2;$module("eye.js",$m,{"step":"each","game":true});
