import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./soles.js";$run.rule=3;


import { counts } from "./motion.js";
import { BONES, TALL, HANGS } from "../avatar/person.js";
import { AT, PASS } from "../avatar/motion.js";
import { SOFTS, swung } from "../avatar/soft.js";
import * as rigged from "../avatar/rigged.js";
import { TOES } from "../avatar/toes.js";
import { stares } from "../avatar/stares.js";
import { HALF, avatarCapedGoes, avatarCapedTurn } from "../avatar/halves.js";
import "./skin.js";

const SPRINGS = SOFTS.length + (rigged.THIGHS == null ? 0 : 2);
const FLEX = SPRINGS + (TOES > 0 ? 2 : 0), JOINTS = FLEX + HALF.length;
export const passes = [
  { label: "people joints", shader: "avatarJoints", count: () => JOINTS * counts.stirs, awake: "motionAwake", ahead: true },
  { label: "people faces", shader: "avatarStares", count: stares, moving: false, spared: true },
];
export const shader = `
var<storage, read> motionData: array<u32>;
var<storage, read_write> motionSaid: array<vec4f>;
var<storage, read_write> skeletons: array<vec4f>;
${swung}

// The two rows of a spring are its position relative to the actor, in
// world axes, and its velocity. A seat and time keep a new arrival from
// inheriting an impulse. Only bound the visible excursion, so it can
// release from a deep landing with the velocity it actually had.
fn followSpring(row: u32, seat: f32, home: vec3f, kick: vec3f, hz: f32, ebb: f32, reach: f32) -> vec3f {
  let a = motionSaid[row]; let b = motionSaid[row + 1u];
  let dt = motionSince(b.w);
  let kept = a.w == seat && dt > 0.0 && dt < 0.25 && distance(a.xyz, home) < 6.0 * reach;
  let d = select(vec3f(0.0), a.xyz - home, kept);
  let v = select(vec3f(0.0), b.xyz - kick, kept);
  let on = swung(d, v, swungAt(d, v, 6.2831853 * hz, reach), ebb, min(dt, 0.07));
  motionSaid[row] = vec4f(home + on[0], seat);
  motionSaid[row + 1u] = vec4f(on[1], camera.time);
  let l = length(on[0]); return on[0] * (reach * tanh(l / reach) / max(l, 1.0e-6));
}

struct AvatarJoin { to: u32, at: vec3f, turn: vec4f, wide: f32, long: f32, rest: vec3f }
${HALF.length ? `${avatarCapedGoes.wgsl}
${avatarCapedTurn.wgsl}
// Carry each bend between its two parent joints, sharing their turn.
fn avatarSocket(k: Thing, R: u32, rows: u32, e: u32) -> AvatarJoin {
  var b = 0u; var parent = 0u; var bone = 0u; var share = 0.0;
  switch (e) {
    ${HALF.map((h, idx) => `case ${idx}u: { b = ${h.of}u; parent = ${HANGS[h.of]}u; bone = ${h.bone}u; share = ${h.share.toFixed(3)}; }`).join("\n    ")}
    default: { return AvatarJoin(); }
  }
  let T = skeletons[rows + 2u * b]; let A = skeletons[rows + 2u * b + 1u]; let c = rows + 2u * parent; let C = skeletons[c + 1u];
  let long = dot(A, A); if (!(long > 0.0) || !(dot(C, C) > 0.0)) { return AvatarJoin(); }
  let S = size_y(k); let o = R + 8u + 16u * b; let at = S * motionV3(o); let carries = normalize(C); let q = motionMul(motionBack(carries), A * inverseSqrt(long));
  var goes = 0.5; var by = normalize(mix(vec4f(0.0, 0.0, 0.0, 1.0), select(-q, q, q.w >= 0.0), share));
  // (CAPES: what hangs behind an arm goes by lib/avatar/halves.js's rule: where the elbow goes and no roll of the arm, and let go of one that goes up)
  if (share == 0.0) { let made = normalize(motionV3(o + 16u) - motionV3(o)); let way = motionTurns(q, made); goes = avatarCapedGoes(way, 1.0); by = avatarCapedTurn(made, way, 1.0, goes); }
  // A shoulder shell tracks the direction of the humerus independently
  // of forearm twist. Roll its convex face out past the head on a high reach.
  if (share == 1.0) {
    let made = normalize(motionV3(o + 16u) - motionV3(o));
    let way = motionTurns(q, made);
    let swing = motionFromTo(made, way);
    by = motionMul(motionAbout(way, -sign(made.x) * 3.141593 * smoothstep(-0.06, 0.88, way.y)), swing);
    goes = 1.0;
  }
  return AvatarJoin(rows + 2u * bone, mix(motionPut(skeletons[c], C, at), motionPut(T, A, at), goes), motionMul(carries, by), T.w, long, at);
}` : ""}
// Keep the skeleton writes in one place. A third write here loses a PowerVR D.
fn avatarJoints(i: u32) {
  let j = avatarJoint(i);
  if (j.to != 0u) { motionPuts(j.to, j.at, j.turn, j.wide, j.long, j.rest); }
}
fn avatarJoint(i: u32) -> AvatarJoin {
  let who = i / ${JOINTS}u; let n = i % ${JOINTS}u;
  if (who >= motionStirs_count()) { return AvatarJoin(); }
  let s = motionStirs_k(who); let k = motion_stirs_body(s); if (!has(k)) { return AvatarJoin(); }
  let first = u32(motion_body_first(k)); let R = motionRig(k);
  if (first == 0u || R == 0u || motionBy(R) != ${PASS}u) { return AvatarJoin(); }
  let rows = first + motionHead;
  ${HALF.length ? `if (n >= ${FLEX}u) { return avatarSocket(k, R, rows, n - ${FLEX}u); }` : ""}
  let said = u32(motion_body_said(k)); if (said == 0u) { return AvatarJoin(); }
  let toe = n >= ${SPRINGS}u; let thigh = n >= ${SOFTS.length}u;
  let b = select(select(${BONES.length}u + n, ${rigged.THIGHS ?? 0}u + (n & 1u), thigh), ${TOES}u + (n & 1u), toe);
  if (b >= motionData[R]) { return AvatarJoin(); }
  let joint = R + 8u + b * 16u;
  let parent = rows + 2u * motionData[joint + 3u];
  let T = skeletons[parent]; let A = skeletons[parent + 1u]; let long = dot(A, A); if (!(long > 0.0)) { return AvatarJoin(); }
  let S = size_y(k); let rest = S * motionV3(joint);
  let origin = motionPut(T, A, rest); let turn = A * inverseSqrt(long); let to = rows + 2u * b;
  // The mixer leaves the paired rows of pass-owned joints to their pass.
  let state = said + 2u + 2u * b;
  let bits = u32(avatar_move(k, 4)) >> 4u; let g = select(f32((bits >> (4u * n)) & 15u) / 15.0, f32((bits >> 16u) & 7u) / 7.0, thigh);
  // A soft part at rest lies as its parent, as a toe that does not tip.
  if (toe || g == 0.0 || motion_stirs_lies(s) > 0.0) {
    let says = motionSaid[state];
    let tips = select(0.0, 0.5 * says.x, toe && says.y == motion_body_seat(k) && u32(motion_limp_first(k)) == 0u);
    return AvatarJoin(to, origin, motionMul(turn, vec4f(sin(tips), 0.0, 0.0, cos(tips))), T.w, long, rest);
  }
  // When a whole-body clip is playing, the mixer alone can lay a pose.
  let base = said + ${AT.said + AT.own}u; let soft = base + ${AT.soft}u;
  let posed = motionSaid[soft + ${(AT.hung ?? 12) - 1}u]; let went = posed.z == camera.time;
  if (!went && skeletons[first + 2u].w != camera.time) { return AvatarJoin(); }
  let ordinary = u32(motion_stirs_live(s)) == ${PASS}u && went;
  let size = S / ${TALL}; let beat = select(sqrt(size), motionSaid[base + 69u].z, ordinary);
  let fine = select(1.0, saturate(posed.w), went);
  let kick = select(vec3f(0.0), motionSaid[soft].xyz * vec3f(0.35, 0.45, 0.35), went);
  let jelly = f32((bits >> 19u) & 1u); let one = vec4f(vec4u(0u, 1u, 2u, 3u) == vec4u(n));
  // Frequency at light and full weight, travel in metres, damping.
  // A damping ratio near 0.32 leaves about a third on the first return.
  var response = vec4f(6.3, 3.2, 0.041, 0.32);
  if (!thigh) {
    response = one.x * vec4f(6.5, 2.7, 0.045, 0.32) + one.y * vec4f(6.0, 2.2, 0.034, 0.28)
             + one.z * vec4f(7.0, 3.1, 0.030, 0.26) + one.w * vec4f(3.6, 1.7, 0.120, 0.4);
  }
  response = mix(response, vec4f(4.0, 2.4, 0.055, 0.14), jelly);
  let hz = mix(response.x, response.y, g) / beat;
  let reach = response.z * (0.12 + 0.88 * g) * size;
  // Some of the mass stays with the supporting bone on impact.
  let free = select(1.0, 0.87, (thigh || n == 0u) && jelly < 0.5);
  // The resting chest already bears its weight upright. Only the change
  // in the direction of gravity loads it when the rib cage tips. Move
  // the spring's equilibrium by acceleration / angular frequency squared.
  var load = vec3f(0.0);
  if (!thigh && n == 0u && jelly == 0.0) {
    let up = vec3f(0,1,0);
    let tilted = rotate(motionTurns(turn, up), k);
    load = (tilted - up) * (9.81 * g / (39.478418 * hz * hz));
  }
  let delta = free * fine * (load + followSpring(state, motion_body_seat(k), rotate(origin, k) + load, kick, hz, response.w, reach));
  let local = vec3f(dot(delta, rotate(vec3f(1,0,0), k)), dot(delta, rotate(vec3f(0,1,0), k)), dot(delta, rotate(vec3f(0,0,1), k)));
  var q = motionTurns(motionBack(turn), local);
  // A swinging thigh lags across its axis. On impact shorten the
  // displacement along the bone and spread the tissue outward instead.
  let spread = 1.0 - select(0.0, 0.065 * tanh(q.y / (0.023 * size)), thigh);
  q *= select(mix(select(vec3f(0.55, 1.0, 0.5 + 0.5 * one.x), vec3f(1.0, 0.4, 1.0), n == 3u), vec3f(1.0), jelly), vec3f(0.78, 0.75, 0.9), thigh);
  q.z *= select(1.0, 0.3, select(q.z, -q.z, n >= 2u) > 0.0 && jelly < 0.5 && !thigh);
  let rate = select(0.35 * (1.0 - jelly), 0.0, thigh) / (select(dot(one, vec4f(0.13, 0.16, 0.12, 0.4)), 1.0, thigh) * size);
  let roll = 0.5 * clamp(rate * q.x, -0.3, 0.3) * select(1.0, -1.0, n == 3u);
  let pitch = 0.5 * clamp(rate * select(q.y, -q.z, n == 3u), -0.22, 0.22) * select(1.0, -1.0, n == 2u);
  let swing = motionMul(vec4f(0.0, 0.0, sin(roll), cos(roll)), vec4f(sin(pitch), 0.0, 0.0, cos(pitch)));
  return AvatarJoin(to, origin + motionTurns(turn, q), motionMul(turn, swing), T.w * spread, long / spread, rest);
}
`;

;$run.rule=2;$module("motion/soles.js",$m,{});
