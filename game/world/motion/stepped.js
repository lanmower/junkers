import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./stepped.js";$run.rule=3;
import { counts } from "./motion.js";
import { BONES } from "../avatar/person.js";
import { RIGGED } from "../avatar/soft.js";
import { GIVE, PACE, STIRS } from "../avatar/held.js";
import "./skin.js";

const LATE = 6;
export const passes = [{ label: "people held", shader: "avatarHolds", count: () => counts.stirs, awake: "motionAwake" }];
export const shader = `
var<storage, read_write> heldPoses: array<vec4f>;
var<storage, read_write> skeletons: array<vec4f>;
var<storage, read_write> figureStirs: array<atomic<u32>>;
var<storage, read_write> figureWake: array<u32>;
var<storage, read> motionData: array<u32>;
fn avatarHolds(i: u32) {
  if (i >= motionStirs_count()) { return; }
  let s = motionStirs_k(i); let k = motion_stirs_body(s); if (!has(k)) { return; }
  let first = u32(motion_body_first(k)); let R = motionRig(k); if (first == 0u || R == 0u || motionData[R] != ${RIGGED}u) { return; }
  // (that their poses are held is said where lib/avatar's pass reads it, shown or not: when, a second over the clock. One who is held is given no waiting hand: it would be a doing at every throw of it, and one who stands is still)
  skeletons[first + 6u].y = camera.time + 1.0;
  let h = skeletons[first]; if (!motionShown(k, first, h)) { return; }
  // (no two step at one instant: each has the pace's beat of its own rows)
  var is = heldPoses[first]; let now = floor(camera.time * f32(${PACE}) + fract(f32(first) * 0.618)); let anew = is.w != h.z + 1.0 || abs(camera.time - is.x) > 0.5;
  // (ONE WHO HAS COME TO REST IS HELD AS THEY REST. Where a body lies still its rest's number is kept with its pose (lib/motion motionLaid), and in the frame it is so laid its bones are its rest's, ahead of the held ones being laid over them below: its pose is taken then, once a rest, with no give: nothing of it moves from there. Until then one who stands is held in a moment of their stand, their first where the first look comes as they stop, any other where it comes later (a program made late, a frame over half a second, one who is seen again), and that moment was held for good: of four who stood, heads 16 to 129 mm from the middle of their feet, by the play, where their rest has them 47 to 89 mm)
  let lies = f32(motion_stirs_lies(s)); let rests = motionLaid(k, lies) && heldPoses[first + 3u].w != lies;
  is.x = camera.time;
  // (far: how far a joint of theirs went from where it is held, or how much another size its bone has, of their height)
  var takes = false;
  if (anew || rests || now != is.y) {
    is.y = now; is.w = h.z + 1.0; let S = size_y(k); var far = 0.0; var feet = 0.0;
    for (var b = 0u; b < ${BONES.length}u; b++) { let o = first + motionHead + b * 2u; let r = S * motionV3(R + 8u + b * 16u); let d = distance(motionPut(skeletons[o], skeletons[o + 1u], r), motionPut(heldPoses[o], heldPoses[o + 1u], r)) + S * abs(skeletons[o].w - heldPoses[o].w); far = max(far, d); feet = max(feet, d * f32(b == ${BONES.indexOf("leftFoot")}u || b == ${BONES.indexOf("rightFoot")}u)); }
    // (one whose feet stand where they stood sways and shifts their weight, and is drawn still: a joint of theirs gives three and a half times as far)
    let moves = anew || (rests && far > 0.0) || !(far < ${GIVE} * S * select(1.0, 3.5, feet < ${0.5 * GIVE} * S)); let settles = !moves && is.z >= 0.0 && now - is.z >= ${LATE}.0;
    // (and a drawing of them is another, sprites.js)
    takes = moves || settles; if (takes) { atomicStore(&figureStirs[1u + atomicAdd(&figureStirs[0], 1u) % ${STIRS}u], first); figureWake[0] = 1u;
      is.z = select(-1.0, now, moves && !rests); }
  }
  // (and else their bones are as they are held, for whatever draws them or rides them)
  for (var n = 0u; n < ${2 * RIGGED}u; n++) { let o = first + motionHead + n; if (takes) { heldPoses[o] = skeletons[o]; } else { skeletons[o] = heldPoses[o]; } }
  heldPoses[first] = is; if (rests) { heldPoses[first + 3u].w = lies; }
}
`;

;$run.rule=2;$module("motion/stepped.js",$m,{"game":true});
