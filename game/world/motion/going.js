import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./going.js";$run.rule=3;


import { counts, listed as its } from "./motion.js";
import { listed as going } from "./goes.js";
import "./words.js";
import { GROUP } from "./bones.js";
import { SOUGHT, many, posed, tallies, untallied } from "./tally.js";
export { SOUGHT, posed, tallies, untallied };
export const passes = [{ label: "body treads", shader: "motionTreading", count: () => (many[0] === 0 ? 0 : counts.lone), awake: "motionAwake" }, { label: "body movement", shader: "motionGoing", count: () => (many[1] === 0 ? 0 : counts.stirs), awake: "motionAwake" }, { label: "body poses by bones", shader: "motionBones", count: () => counts.bones, awake: "motionAwake" }];
export const listed = [];
const TROD = its.includes("motionTrod") ? "motionTrod" : "motionTreads", DUE = its.includes("motionIth") ? "motionIth = ~i; " : (its.includes("motionDue") ? "if (motionDue(k, motionRig(k), toWorld(vec3f(0.0), k), f32(motion_stirs_lies(s)) > 0.0, false, motion_stirs_sought(s), i) < 0.0) { return; } " : "") + "motionFollows(k, motion_stirs_hand(s), 0.0); ", NEWS = going.includes("motionGrounds") ? "motionGrounds(u32(motion_stirs_held(s)) >> 3u); " : "", ROW = "let s = motionStirs_k(i); let k = motion_stirs_body(s);";
export const shader = `
var<storage, read> motionData: array<u32>;
var<storage, read_write> motionSaid: array<vec4f>;
var<storage, read_write> skeletons: array<vec4f>;
@compute @workgroup_size(${GROUP}) fn motionBones(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) lane: u32) { motionLanes(wg.x, lane); }
// (the list's ith that stirs, its pose said by least to most: else none)
fn motionStirred(i: u32, least: u32, most: u32) -> bool {
  if (i >= motionStirs_count()) { return false; }
  ${ROW} let live = u32(motion_stirs_live(s));
  return live >= least && live <= most && has(k) && u32(motion_body_first(k)) != 0u && !motionLaid(k, f32(motion_stirs_lies(s)));
}
fn motionTreading(i: u32) { if (motionStirred(i, 0u, 0u)) { ${ROW} ${DUE}${TROD}(k, motion_stirs_over(s), u32(motion_stirs_near(s)), (u32(motion_stirs_held(s)) & 4u) != 0u); } }
fn motionGoing(i: u32) {
  if (!motionStirred(i, 1u, 1u)) { return; }
  ${ROW} let lies = f32(motion_stirs_lies(s)); let first = motion_body_first(k); let seat = motion_body_seat(k); let limp = u32(motion_limp_first(k)) != 0u; let whole = lies > 0.0 || limp;
  // (its ask's row a second: x first row, less once read posed (who waits is asked whole, unread); w less its seat; y how small, less as it waits)
  let at = arrayLength(&motionSaid) - 1u - i; let was = motionSaid[at]; let own = abs(was.x) == first && was.w == -seat && motionSince(was.z) <= 1.0;
  let every = motionEvery(i >> 6u, was.y); let waits = own && !whole && every != 0.0;
  if (waits && !motionTurn(every)) { motionSaid[at] = vec4f(was.x, -abs(was.y), camera.time, was.w); return; }
  let fresh = (!own || was.x > 0.0) && skeletons[u32(first)].x != seat;
  let O = motionSpot(vec3f(0.0), k);
  let sought = motion_stirs_sought(s);
  let seen = motionEyed(k, O, whole, fresh, select(sought, -1.0, waits && sought == 0.0), i);
  motionSaid[at] = vec4f(select(-first, first, fresh), seen, camera.time, -seat);
  if (seen < 0.0) { return; }
  motionFollows(k, motion_stirs_hand(s), 1.0);
  // (a limp one follows every frame and goes while its pose is made, as that tells: this program has the shape's buffers and no word of the falls)
  if (limp && !fresh && motionSince(skeletons[u32(first) + 2u].w) > ${SOUGHT}) { return; }
  motionTakes(f32((u32(motion_stirs_held(s)) >> 1u) & 1u)); ${NEWS}motionGoes(k, O, lies, u32(motion_stirs_near(s)), u32(motion_stirs_feet(s)));
}
`;

;$run.rule=2;$module("motion/going.js",$m,{});
