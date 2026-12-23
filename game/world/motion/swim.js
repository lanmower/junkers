import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./swim.js";$run.rule=3;


export const listed = ["motionSwim", "motionPitch", "motionStroke", "motionKick"];
export const shader = `
fn motionSwim(v: vec3f) -> vec4f {
  let speed = length(v); let go = smoothstep(0.1, 0.55, speed);
  let way = v / max(speed, 0.001);
  let along = go * (way.y * way.y + way.z * way.z);
  let back = go * min(way.y, 0.0) * min(way.y, 0.0);
  return vec4f(way.x * go, along - back, back, go);
}
fn motionPitch(v: vec3f, swim: vec4f) -> f32 {
  // Stay face up while retreating. Keep the body on the stroke line
  // when diving and rise toward the surface as the vertical speed changes.
  let angle = atan2(v.z, max(v.y, 0.04));
  return 0.16 + swim.y * (1.26 - angle) - 0.46 * swim.z;
}
// Wrist from shoulder, in arm lengths. Out from the body, up along the
// chest, forward. The hand catches close to the shoulder line, drives
// under the chest and returns wide with a folded elbow. No switch at entry.
fn motionStroke(a: f32, side: f32, swim: vec4f) -> vec3f {
  let s = sin(a); let c = cos(a); let recover = max(-s, 0.0); let pull = max(s, 0.0);
  let crawl = vec3f(0.15 + 0.46 * recover * recover, 0.055 + 0.88 * c - 0.14 * pull * pull, 0.1 + 0.61 * pull - 0.46 * recover);
  let lead = side * swim.x;
  let scull = vec3f(0.53 + 0.15 * s, -0.39 + 0.1 * c, 0.37 + 0.17 * c);
  let sweep = vec3f(0.12 + 0.1 * lead + 0.05 * c, 0.22 * lead - 0.12 * s, -0.2 * lead * s);
  let push = vec3f(0.12 * s, 0.12 + 0.24 * c, 0.1 + 0.18 * s);
  return mix(scull, crawl, swim.y) + abs(swim.x) * sweep + swim.z * push;
}
// Ankle relative to a straight leg below its hip. Alternating scissors
// carry a lateral stroke. The feet circle under a treading swimmer.
fn motionKick(a: f32, side: f32, swim: vec4f, pitch: f32) -> vec3f {
  let s = sin(a); let c = cos(a); let lead = side * swim.x;
  let tread = vec3f(0.12 + 0.09 * c, 0.29 + 0.12 * s, 0.14 * c);
  let sweep = vec3f(0.08 - 0.13 * lead + 0.14 * s, 0.23 + 0.16 * c, -0.1 + 0.26 * s);
  let beat = sin(3.0 * a); let bend = cos(3.0 * a);
  let tilt = pitch + 0.13 * beat; let reach = 0.976 - 0.018 * bend;
  let flutter = vec3f(0.025, 1.0 - reach * cos(tilt), -reach * sin(tilt));
  let back = vec3f(0.09, 0.23 + 0.11 * c, 0.35 + 0.16 * s);
  return mix(tread, sweep, swim.x * swim.x) + swim.z * (back - tread) + swim.y * (flutter - tread);
}
`;

;$run.rule=2;$module("motion/swim.js",$m,{});
