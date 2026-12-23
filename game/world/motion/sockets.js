import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./sockets.js";$run.rule=3;

import { HANGS } from "../avatar/person.js";
import { PASS } from "../avatar/motion.js";
import { HALF, avatarCapedGoes, avatarCapedTurn } from "../avatar/halves.js";
import "./motion.js";
import "./skin.js";
const OF = HALF.length;

export const SOCKETS = OF, listed = ["AvatarJoin", ...(OF === 0 ? [] : ["avatarSocket"])];

const JOIN = `struct AvatarJoin { to: u32, at: vec3f, turn: vec4f, wide: f32, long: f32, rest: vec3f }`;
export const shader = OF === 0 ? JOIN : `${JOIN}
var<storage, read> motionData: array<u32>;
var<storage, read_write> skeletons: array<vec4f>;
${avatarCapedGoes.wgsl}
${avatarCapedTurn.wgsl}
// (a thread a joint of each who stirs)
fn avatarSocket(i: u32) -> AvatarJoin {
  ${OF === 8 ? "let n = i >> 3u; let e = i & 7u;" : `let n = i / ${OF}u; let e = i % ${OF}u;`} if (n >= motionStirs_count()) { return AvatarJoin(); }
  let k = motion_stirs_body(motionStirs_k(n)); if (!has(k)) { return AvatarJoin(); }
  let first = u32(motion_body_first(k)); let R = motionRig(k); if (first == 0u || R == 0u || motionBy(R) != ${PASS}u) { return AvatarJoin(); }
  var b = 0u; var parent = 0u; var bone = 0u; var share = 0.0;
  switch (e) {
    ${HALF.map((h, idx) => `case ${idx}u: { b = ${h.of}u; parent = ${HANGS[h.of]}u; bone = ${h.bone}u; share = ${h.share.toFixed(3)}; }`).join("\n    ")}
    default: { return AvatarJoin(); }
  }
  let rows = first + motionHead; let T = skeletons[rows + 2u * b]; let A = skeletons[rows + 2u * b + 1u]; let c = rows + 2u * parent; let C = skeletons[c + 1u];
  let long = dot(A, A); if (!(long > 0.0) || !(dot(C, C) > 0.0)) { return AvatarJoin(); }
  let S = size_y(k); let o = R + 8u + 16u * b; let at = S * motionV3(o); let carries = normalize(C); let q = motionMul(motionBack(carries), A * inverseSqrt(long));
  var goes = 0.5; var by = normalize(mix(vec4f(0.0, 0.0, 0.0, 1.0), select(-q, q, q.w >= 0.0), share));
  // (CAPES: what hangs behind an arm goes by lib/avatar/halves.js's rule: where the elbow goes and no roll of the arm, and let go of one that goes up)
  if (share == 0.0) { let made = normalize(motionV3(o + 16u) - motionV3(o)); let way = motionTurns(q, made); goes = avatarCapedGoes(way, 1.0); by = avatarCapedTurn(made, way, 1.0, goes); }
  return AvatarJoin(rows + 2u * bone, mix(motionPut(skeletons[c], C, at), motionPut(T, A, at), goes), motionMul(carries, by), T.w, long, at);
}
`;

;$run.rule=2;$module("motion/sockets.js",$m,{});
