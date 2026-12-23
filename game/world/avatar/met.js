import{me}from"../../../spawn/net/players.mjs";import{changedAt as $changedAt,goneAt as $goneAt,havingAt as $havingAt,module as $module,on,worldPosition}from"../../../spawn/core/world.mjs";import{canvas}from"../../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./met.js";$run.rule=3;const $s0=$site("avatar/met.js",19,0),$s1=$site("avatar/met.js",26,1),$s2=$site("avatar/met.js",27,2);

import { eye } from "../lib/eye.mjs";
import { lensOf } from "../lib/lens.mjs";
const STANDS = 3, met = new Float64Array(6), at = new Float64Array(6), from = new Float64Array(6).fill(NaN); let who = null, far = Infinity, asks = false;

const before = (t, slack) => {
  if (t.avatar === undefined || t.player === me || !worldPosition(t, at) || at[0] !== eye.space) return Infinity;
  const x = at[1] - eye.x, y = at[2] - eye.y, z = at[3] - eye.z, off = Math.hypot(x, y, z), ahead = x * eye.fx + y * Math.sin(eye.tilt) + z * eye.fz, wide = Math.tan(lensOf() / 2);
  return ahead > 0 && off * wide < STANDS * slack && Math.sqrt(Math.max(0, off * off - ahead * ahead)) < slack * ahead * wide * Math.hypot(1, canvas.width / canvas.height) ? off : Infinity;
};
const meets = (t, d) => { who = t; far = d; met.set(at); };

eye.meets = () => {
  const lens = lensOf(), was = asks; asks = eye.space !== 0 && lens > 0 && (eye.ahead === 0 || (eye.own ?? 0) * Math.tan(lens / 2) > 2 * STANDS); if (!asks) { who = null; return; }
  const d = who === null ? Infinity : before(who, 1.25), lost = who !== null && d === Infinity; if (lost) who = null; else if (who !== null) meets(who, d);
  if (lost || !was || !(Math.abs(eye.x - from[0]) + Math.abs(eye.y - from[1]) + Math.abs(eye.z - from[2]) < 0.5 && Math.abs(eye.fx - from[3]) + Math.abs(eye.fz - from[4]) + Math.abs(eye.tilt - from[5]) < 0.05)) {
    from[0] = eye.x; from[1] = eye.y; from[2] = eye.z; from[3] = eye.fx; from[4] = eye.fz; from[5] = eye.tilt; if (who === null) far = Infinity;
    for (const t of $havingAt($s0, "avatar", "at")) if (t !== who) { const d = before(t, 1); if (d < (who === null ? far : 0.75 * far)) meets(t, d); }
  }
  return who === null ? null : met;
};

on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  if (!asks) return "loop"; let said = false;
  for (const t of $changedAt($s1, 0, "at", "avatar")) if (t === who) said = true; else { const d = before(t, 1); if (d < (who === null ? Infinity : 0.75 * far)) { meets(t, d); said = true; } }
  for (const t of $goneAt($s2, "avatar")) if (t === who) said = true;
  $run.rule=2;if (said) eye.lit?.(); return "loop";
}finally{$run.rule=$r;$run.thing=$t}});
eye.lit?.();

;$run.rule=2;$module("avatar/met.js",$m,{});
