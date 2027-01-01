import{canvas}from"../../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{module as $module,spawnAt as $spawnAt}from"../../../spawn/core/world.mjs";import*as $m from"./ring.js";$run.rule=3;const $s0=$site("input/ring.js",16,0);
import { laid } from "../lib/box.mjs";
import { ringAt, REACH, ROUND } from "./thumb.js";

const SAID = new Float32Array(3), NOW = new Float32Array(3);
const rest = (to, standard = true) => {const $r=$run.rule,$t=$run.thing;try{
  const w = canvas.width, h = canvas.height, safe = canvas.safeArea, short = Math.min(w, h) || 1;
  const foot = safe[3] > 0 ? h - safe[1] - safe[3] : 0;
  ringAt(short, foot, to);
  
  
  const x = to[0] * short, r = to[2] * short;
  $run.rule=2;const hud = standard && laid.shelf?.(x - r, x + r, h - foot - 2 * r, h);
  if (hud > foot) to[1] = Math.max(to[1], (hud + x) / short);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}};
export const makes = () => { rest(SAID); return $spawnAt($s0, { at: [0, 0, 0, -1], "input/control": { x: SAID[0], y: SAID[1], radius: SAID[2] } }); };

export function footed(c) {
  const r = c["input/control"];
  if (r.by !== 0) return;
  rest(NOW, r.x === SAID[0] && r.radius === SAID[2]);
  if (NOW[0] === SAID[0] && NOW[1] === SAID[1] && NOW[2] === SAID[2]) return;
  if (r.x === SAID[0]) r.x = NOW[0]; if (r.y === SAID[1]) r.y = NOW[1]; if (r.radius === SAID[2]) r.radius = NOW[2];
  SAID.set(NOW);
}

export function reaches(c, x, y, play = false) {const $r=$run.rule,$t=$run.thing;try{
  const r = c["input/control"], half = canvas.width / (Math.min(canvas.width, canvas.height) || 1) / 2;
  if (Math.hypot(x - r.x, y - r.y) >= r.radius * (play && x < half === r.x < half ? ROUND : REACH)) return false;
  $run.rule=2;r.dx = x - r.x; r.dy = y - r.y;
  return true;
}finally{$run.rule=$r;$run.thing=$t}}

export function flung(c, x, y) { c["input/control"].tx = x - c["input/control"].x - c["input/control"].dx; c["input/control"].ty = y - c["input/control"].y - c["input/control"].dy; }
export function rests(c) { c["input/control"].dx = 0; c["input/control"].dy = 0; c["input/control"].tx = 0; c["input/control"].ty = 0; }

;$run.rule=2;$module("input/ring.js",$m,{});
