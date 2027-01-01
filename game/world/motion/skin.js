import{module as $module,on}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./skin.js";$run.rule=3;







import { larger } from "../lib/larger.mjs";
import { BONE, walk } from "./ways.js";

import "./body.js";
import "../camera/inside.js";
export const ROWS = 7, SEATS = 250, MADE = 255;

const rowsLeft = on("end", () => ({ home }));
export let home = rowsLeft?.home ?? new Float32Array(256);
export const buffers = { skeletons: home };
export function lengthens(n) { home = buffers.skeletons = larger(home, n); }

const SKIN = "motionSkin", POSE = "motionPose_";
export const listed = ["skinned", "boned", "skinnedNormal", "bonedNormal", "motionPut", "motionTurns", "motionSize", "motionHead", "motionShown", "motionUnseen", "motionAtRest", "motionRested", POSE, "skeletons", "motionTime", "MotionSkin", SKIN];

export const puts = (said, rows = said || BONE, rest = "motionAtRest") => `fn bonedNormal(normal: vec3f, nth: u32, k: Thing) -> vec3f { let first = u32(motion_body_first(k)); ${rows("nth")} return motionTurns(normalize(A), normal); }
fn boned(at: vec3f, nth: u32, k: Thing) -> vec3f {
  _ = unseen_;
  let first = u32(motion_body_first(k)); let h = skeletons[first]; if (!motionShown(k, first, h)) { return vec3f(0.0); }
  let own = motionSize(k); ${rows("nth")} return motionPut(T, A, ${rest}(at, own, motion_body_tall(k) > 0.5, k)) / own;
}
${walk(POSE, "MotionSkin", [["normal", "n"]], MADE, said, rows, rest)}
fn ${SKIN}(at: vec3f, normal: vec3f, bones: vec4u, weights: vec4f, k: Thing) -> MotionSkin {
  _ = unseen_; return ${POSE}(at, normal, bones, weights, k);
}
fn skinned(at: vec3f, bones: vec4u, weights: vec4f, k: Thing) -> vec3f { return ${SKIN}(at, vec3f(0.0), bones, weights, k).at; }
fn skinnedNormal(normal: vec3f, bones: vec4u, weights: vec4f, k: Thing) -> vec3f { return motionWays(normal, vec3f(0.0), vec3f(0.0), bones, weights, k).x; }`;
export const shader = `
var<storage, read> skeletons: array<vec4f>;
const motionHead = ${ROWS}u;
fn motionTurns(q: vec4f, v: vec3f) -> vec3f { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
// A BONE'S TWO ROWS, and where they put a place v of the body at rest. T: the bone's place and size. A: its turn from its rest, as
// long, squared, as the bone is stretched along the thing's up at rest (1: as it is; a pass that says a pose says it).
fn motionPut(T: vec4f, A: vec4f, v: vec3f) -> vec3f { let s = dot(A, A); return T.xyz + T.w * motionTurns(A * inverseSqrt(s), vec3f(v.x, v.y * s, v.z)); }
// boned(at, nth, k): a vertex that rides one bone, where the pose puts it: hand it to toWorld. skinned: one that four bones share.
fn motionSize(k: Thing) -> vec3f { return max(vec3f(size_x(k), size_y(k), size_z(k)), vec3f(1.0e-9)); }
// (the frame's clock at a body's last pose; nought at rest)
fn motionTime(k: Thing) -> f32 {
  let first = u32(motion_body_first(k)); if (first == 0u || skeletons[first].x != motion_body_seat(k) || skeletons[first + 3u].w != 0.0) { return 0.0; }
  return skeletons[first + 2u].w;
}
// (a body's rows hold its pose. h, the first of them: its z is the seat it is shown for)
fn motionShown(k: Thing, first: u32, h: vec4f) -> bool { return first != 0u && h.z == motion_body_seat(k); }
// (unseen_: what names it is drawn in no view of this device's own while it looks out of that body, camera/inside: the engine lists it for none. A mirror's, a doorway's and a shadow's have it. motionUnseen: that word, as a game's own copy of a body's shader asks it)
fn motionUnseen(k: Thing) -> bool { return unseen_; }
// (where a vertex of a body lies at rest, meters: a model's where its file's own skeleton has it, the engine's one rest for it (rested_); else in the size box, as its box or, tall, as its height)
// Camera visibility belongs to the draw. The pose is shared with first-person arms.
fn motionAtRest(at: vec3f, own: vec3f, tall: bool, k: Thing) -> vec3f { let r = rested_(at, own.y, k); return select(select(own, vec3f(own.y), tall) * at, r.xyz, r.w > 0.5); }
fn motionRested(at: vec3f, own: vec3f, tall: bool, k: Thing) -> vec3f { _ = unseen_; return motionAtRest(at, own, tall, k); }
${puts()}
`;

;$run.rule=2;$module("motion/skin.js",$m,{});
