import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./travel.js";$run.rule=3;


export const listed = ["motionAcross", "motionSideHand", "motionGather", "motionStance", "motionDrive", "motionFlight", "motionProne", "motionTipped", "motionBorne", "motionTrail", "motionFloat"];
export const shader = `
// Contact time follows the distance a planted leg can sweep. Resolve the
// sideways component in the body's frame (left, forward). Keep the last
// shoulder-width of clearance as the trailing foot gathers under the hip.
fn motionAcross(v: vec2f) -> f32 { return v.x * v.x / max(dot(v, v), 1.0e-8); }
fn motionStance(along: f32, across: f32, leg: f32, stride: f32) -> f32 {
  return mix(along, min(along, 0.32 * leg / stride), across);
}
// Outward, up and forward from the shoulder in arm lengths. The low
// hand swings away from the thigh as the opposite leg takes the load.
fn motionSideHand(v: vec2f, side: f32, load: f32, run: f32) -> vec3f {
  let lead = side * v.x;
  let swing = side * load;
  let open = 0.095 + 0.052 * lead - 0.059 * swing;
  return motionAcross(v) * vec3f(open, 0.062 - 0.042 * swing, 0.095 - 0.084 * swing) * (0.7 + 0.3 * run);
}
// A short, flat recovery step. Lift the trailing toe a little earlier
// than the reaching toe. Match height and vertical speed at both ends.
fn motionGather(k: f32, lead: f32, run: f32) -> f32 {
  let arc = 4.0 * k * (1.0 - k);
  return arc * arc * (0.068 + 0.05 * run) * (1.0 + lead * (k - 0.5));
}
fn motionDrive(way: vec2f) -> f32 { return 0.45 + 0.55 * way.y * way.y; }
// One side leads in sustained flight. The opposite knee bends. Each foot
// trails the actual direction of travel, even in a backwards drift.
fn motionFlight(way: vec2f, speed: f32) -> vec3f {
  return vec3f(way * smoothstep(0.05, 0.9, speed), smoothstep(1.25, 2.8, speed * way.y));
}
// How far a flyer lies into its way, radians. A game may have tipped the
// body ahead itself (top its up, fwd its ahead): that much of the pitch is
// done, and laid on again it would hang one who flies level head down.
fn motionProne(way: vec3f) -> f32 { return 0.08 + 0.49 * way.y + 0.72 * way.z; }
fn motionTipped(top: vec3f, fwd: vec3f) -> f32 { return atan2(length(top.xz) * select(-1.0, 1.0, dot(top.xz, fwd.xz) > 0.0), top.y); }
fn motionBorne(way: vec3f, tip: f32) -> vec3f { return vec3f(way.x, way.yz * (1.0 - saturate(tip / motionProne(vec3f(0.0, 1.0, 1.0))))); }
fn motionTrail(side: f32, lead: f32, way: vec3f, pulse: f32) -> vec3f {
  let fold = 0.5 - 0.5 * side * lead;
  let aft = 0.13 + 0.14 * fold + 0.28 * way.y + 0.025 * pulse;
  let out = -side * way.x * 0.21;
  let drift = vec3f(out, 0.04 + 0.085 * fold + 0.5 * (aft * aft + out * out), -aft);
  let angle = 1.19 - 0.16 * fold + 0.04 * pulse;
  let reach = 0.98 - 0.07 * fold;
  return mix(drift, vec3f(out, 1.0 - reach * cos(angle), -reach * sin(angle)), way.z);
}
fn motionFloat(side: f32, lead: f32, way: vec3f, pulse: f32, hang: f32) -> vec3f {
  // Let the chest lead. As the body tips into flight both hands slide
  // back beside the hips. The low arm opens into a bank for balance.
  let turn = side * way.x;
  let sway = side * (0.035 * pulse + 0.055 * lead);
  let drift = vec3f(hang + 0.24 + 0.13 * turn, -0.68 + sway, 0.19 + sway - 0.22 * way.y);
  let glide = vec3f(hang + 0.1 + 0.23 * max(0.0, turn), -0.89 + 0.4 * sway, -0.16 + sway);
  return mix(drift, glide, way.z);
}
`;

;$run.rule=2;$module("motion/travel.js",$m,{});
