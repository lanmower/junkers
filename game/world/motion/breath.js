import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./breath.js";$run.rule=3;

import { TALL } from "../avatar/outline.js";
import "./body.js";
import "./limp.js";
export const listed = ["avatarBreathes"];
export const shader = `
// WHO STANDS BREATHES, however long their body's pose has lain (lib/motion lets it lie after half a minute, and then it costs nothing): what is over the waist goes up 10 mm and down again each four seconds, most of all their shoulders, and nothing past the foot of their neck (body.js, neck).
// HEAD AND HANDS KEEP WHERE THEIR BONES HAVE THEM: what rides a bone, a hat, a mask, a thing in a hand, is laid by the bone's rows, which lie: all of them rose and leaned, and a head slid 17 mm in its hat. By the world's clock, as their eyes' is, each in their own time, on whole turns an hour (camera.time's end moves nothing). No machine does, no card (body.js, still), and no one limp
fn avatarBreathes(at: vec3f, k: Thing, rest: vec3f) -> vec3f {
  if (isDepth_) { return at; }
  let first = u32(motion_body_first(k)); let neck = motion_body_neck(k); if (first == 0u || neck == 0.0 || motion_body_still(k) > 0.5 || u32(motion_limp_first(k)) != 0u) { return at; }
  let t = abs(2.0 * fract(camera.time * 0.26 + f32(first % 8191u) * 0.618034) - 1.0); let y = rest.y / neck;
  return at + vec3f(0.0, 0.01 * t * t * (3.0 - 2.0 * t) * smoothstep(0.6, 0.98, y) * (1.0 - smoothstep(0.98, 1.03, y)) * (size_y(k) / ${TALL}), 0.0);
}
`;

;$run.rule=2;$module("motion/breath.js",$m,{});
