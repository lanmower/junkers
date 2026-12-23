import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./onto.js";$run.rule=3;


import { counts } from "./motion.js";
const count = () => (counts.onto ? counts.said : 0);
export const passes = [
  ["body pose overlays touching walk", "motionWalkTouching"],
  ["body pose overlays touching", "motionSaysTouching"],
].map(([label, shader]) => ({ label, shader, count, awake: "motionAwake", spared: true }));
export const listed = [];
export const shader = `
var<storage, read> motionData: array<u32>;
var<storage, read_write> motionSaid: array<vec4f>;
var<storage, read_write> skeletons: array<vec4f>;
var<storage, read_write> motionWork: array<vec4f>;
// (a motion over the i-th body is asked to a thing or aims; skip asleep/unposed bodies before walking their overlay chain)
fn motionTouches(i: u32) -> bool { if (i >= motionSaid_count()) { return false; } let e = motionSaid_k(i); let k = motion_said_body(e); if (!has(k)) { return false; } let first = u32(motion_body_first(k)); if (first == 0u || skeletons[first + 1u].w == 0.0) { return false; } for (var u = motion_said_over(e); has(u); u = motion_over_next(u)) { let m = u32(motion_over_keys(u)); if (has(motion_over_to(u)) || (m > 1u && (motionData[m + 7u] & 0x7fff0000u) != 0u)) { return true; } } return false; }
@compute @workgroup_size(1) fn motionWalkTouching(@builtin(workgroup_id) w: vec3u, @builtin(num_workgroups) ws: vec3u) { let i = w.x + w.y * ws.x; if (i >= motionSaid_count() || i * 11u + 10u >= arrayLength(&motionWork)) { return; } if (motionTouches(i)) { motionWalkTouchingBody(i); } else { motionWork[i * 11u + 10u] = vec4f(0.0); } }
@compute @workgroup_size(1) fn motionSaysTouching(@builtin(workgroup_id) w: vec3u, @builtin(num_workgroups) ws: vec3u) { motionSaysTouchingBody(w.x + w.y * ws.x); }
`;

;$run.rule=2;$module("motion/onto.js",$m,{});
