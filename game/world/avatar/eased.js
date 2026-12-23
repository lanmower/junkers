import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./eased.js";$run.rule=3;

import { BI, TALL } from "./person.js";
import * as rigged from "./rigged.js";
const HINGES = rigged.HINGES ?? rigged.RIGGED, WITHIN = 0.09 / TALL, R = Math.SQRT1_2;

export const easedAt = (P, sk) => { if (sk.stance || P.move.machine) return [0, 0]; const e = sk.J[BI.leftLowerArm], k = sk.J[BI.leftLowerLeg]; return [R * (e[0] / TALL - (e[1] / TALL - 0.5)), 0.5 - k[1] / TALL]; };

export const EASED = (elbow, knee) => `
fn avatarEased(was: vec3f, way: vec3f, at: vec3f, posed: vec3f, bones: vec4u, more: vec4u, k: Thing) -> vec3f {
  let b = bones.x; let left = at.x < 0.0; let arm = select(${BI.rightUpperArm}u, ${BI.leftUpperArm}u, left); let leg = select(${BI.rightUpperLeg}u, ${BI.leftUpperLeg}u, left); let hinge = select(${HINGES + 1}u, ${HINGES}u, left);
  let armed = b == arm || b == arm + 1u || b == hinge; if ((!armed && b != leg && b != leg + 1u && b != hinge + 2u) || (more.x | more.y) == 0u) { return was; }
  let first = u32(motion_body_first(k)); let e = select(avatar_face(k, ${knee}), avatar_face(k, ${elbow}), armed); if (e == 0.0 || !motionShown(k, first, skeletons[first])) { return was; }
  let up = select(leg, arm, armed); let nth = select(hinge + 2u, hinge, armed); let own = motionSize(k); let T = skeletons[first + motionHead + nth * 2u];
  let along = select(vec3f(0.0, -1.0, 0.0), vec3f(select(${R.toFixed(5)}, -${R.toFixed(5)}, left), -${R.toFixed(5)}, 0.0), armed); let half = bonedNormal(along, nth, k);
  let bend = dot(half, bonedNormal(along, up, k)); let l = (dot(half, posed * own - T.xyz) / (T.w * own.y) - e) / (${WITHIN.toFixed(5)} * max(bend, 0.2)); let far = smoothstep(1.0, 2.0, abs(l)); if (far == 1.0) { return was; }
  let n = mix(bonedNormal(way, up, k), bonedNormal(way, up + 1u, k), smoothstep(-1.0, 1.0, l)); return mix(n - half * (dot(half, n) * (1.0 - smoothstep(0.0, 1.0, abs(l))) * min(13.0 * (1.0 - bend), 1.0)), was, far);
}
`;

;$run.rule=2;$module("avatar/eased.js",$m,{});
