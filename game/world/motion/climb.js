import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./climb.js";$run.rule=3;


export const listed = ["motionClimbs", "motionReaching", "motionClimb", "motionReach", "motionHold"];
export const shader = `
// Overridden by motion/move when the game supplies a mover.
fn motionClimbs(k: Thing) -> f32 { return 0.0; }
// motionClimb: going: how fast it goes across the face and up it; reach: meters; own: its own time -> half a reach along its way (one that stays hangs as one that goes up), the share of its cycle a hold is held, and cycles a second
fn motionClimb(going: vec2f, reach: f32, own: f32) -> vec4f { let speed = length(going); let cycle = reach + min(speed * own, reach); let way = going + vec2f(0.0, 0.1 * reach / own); return vec4f(way * (0.5 * reach / max(length(way), 0.03 * reach / own)), reach / cycle, speed / cycle); }
// Keep a hand on the face even in a fast traverse. Once the body moves
// a reach in less than a swing, each swing must finish in half a cycle.
// The wall query and both rigs use that same time to the next contact.
fn motionReaching(pace: vec4f, own: f32) -> f32 { return max(1.0 / own, 2.0 * pace.w); }
// motionReach: where a limb goes for its next hold, from where it is at home, and where it is in its cycle. clock: cycles gone; limb: 0 the left hand, 1 the right, 2 the left foot, 3 the right. Aside along the face a hand and the foot
// across from it hold a little higher than the other two
fn motionReach(home: vec2f, pace: vec4f, clock: f32, limb: u32) -> vec3f {
  let f = fract(clock + 0.5 * f32(limb & 1u) + 0.25 * f32(limb >> 1u)); let high = (length(pace.xy) - abs(pace.y)) * select(-0.4, 0.4, limb == 0u || limb == 3u);
  return vec3f(home + pace.xy * 2.0 * select(0.5 - f / pace.z, 0.5, f >= pace.z) + vec2f(0.0, high), f);
}
// motionHold: a limb's hold in the body's own frame, across the face, up it and out to it, a moment on. w: how far it is to its next, 0 it holds, under nought it has just taken it. to: motionReach's, and how far out the face is
// there; far: further from its home, or behind its body, it is let go of at once, and no limb is drawn a third further off than it reaches, nor half as far behind it; on: the moment, in the body's own times. It goes no quicker than half way there, three reaches in the body's own time, and
// takes its hold where it has come to it: where that is told it lies may change under it
fn motionHold(hold: vec4f, home: vec2f, to: vec4f, share: f32, far: f32, reach: f32, on: f32) -> vec4f {
  let off = hold.xy - home; let h = vec4f(home + off * min(1.0, 1.3 * reach / max(length(off), 1.0e-4)), max(hold.z, -0.5 * far), hold.w); var w = h.w; if (w < 0.0 && to.w < share) { w = 0.0; }
  if ((w == 0.0 && to.w >= share) || (w <= 0.0 && (length(off) > far || h.z < -0.1 * far))) { w = 1.0e-4; }
  if (w <= 0.0) { return vec4f(h.xyz, w); }
  let is = min(w + on, 1.0); let was = smoothstep(0.0, 1.0, w); let go = (to.xyz - h.xyz) * clamp((smoothstep(0.0, 1.0, is) - was) / max(1.0 - was, 1.0e-6), 0.0, 1.0);
  let at = h.xyz + go * min(1.0, 3.0 * far * on / max(length(go), 1.0e-4)); return vec4f(at, select(min(is, 0.999), -1.0, is >= 1.0 && distance(at, to.xyz) < 0.1 * far));
}
`;

;$run.rule=2;$module("motion/climb.js",$m,{});
