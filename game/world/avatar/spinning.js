import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./spinning.js";$run.rule=3;


import * as skin from "../motion/skin.js";
import "./spins.js";
import "./corner.js";
import { LID, SPIN_AT } from "./spun.js";

export const pose = /\bfn\s+motionPose_\s*\(/.test(skin.shader) ? "motionPose_" : "motionSkin";
export const LIDS = SPIN_AT + LID, lid = (p, at, way, over) => `let up = normalize(vec3f(0.0, 1.0, 0.0) - ${way} * ${way}.y); ${p} = ${at} - up * (${over} * 0.9 * avatarShut(k, 0u));`;
export const shader = `
fn avatarTurn(v: vec3f, d: vec3f, c: f32, s: f32) -> vec3f { return v * c + cross(d, v) * s + d * (dot(d, v) * (1.0 - c)); }
// (over: how high it is over an eye's lower edge, of the size box. shut: how much of it the lid takes, all but a line)
fn avatarSpun(at: vec3f, normal: vec3f, bones: vec4u, weights: vec4f, over: f32, k: Thing) -> MotionSkin {
  var p = at; var n = normal;
  if (bones.y >= ${SPIN_AT}u) {
    let part = bones.y - ${SPIN_AT}u;
    if (part == ${LID}u) { ${lid("p", "at", "normal", "over")} }
    else if (part < ${LID}u) {
      let row = part * 6u; let d = vec3f(avatar_spins_n(k, row + 3u), avatar_spins_n(k, row + 4u), avatar_spins_n(k, row + 5u));
      if (dot(d, d) >= 0.25) {
        let q = vec3f(avatar_spins_n(k, row), avatar_spins_n(k, row + 1u), avatar_spins_n(k, row + 2u)); let turned = avatar_spins_a(k, part) + 6.2831853 * fract(avatar_spins_r(k, part) * camera.time); let c = cos(turned); let s = sin(turned);
        p = q + avatarTurn(at - q, d, c, s); n = avatarTurn(normal, d, c, s);
      }
    }
  }
  return ${pose}(p, n, bones, weights, k);
}
// (a game's own older art poses its body by this word and names no unseen_ itself: without it here they saw their own head from within)
fn avatarPosed(at: vec3f, normal: vec3f, bones: vec4u, weights: vec4f, over: f32, k: Thing) -> MotionSkin { _ = unseen_; return avatarSpun(at, normal, bones, weights, over, k); }
// (of the arms a device sees of its own player, eyearms.js: this hand holds nothing, or the camera is no eye of theirs)
fn avatarIdle(k: Thing, right: bool) -> bool {
  return (avatar_move(k, select(11u, 15u, right)) < 1.0 && avatar_move(k, select(61u, 62u, right)) >= 0.0) || distance(camera.at, toWorld(vec3f(0.0), k)) > 0.6 * size_y(k);
}
`;

;$run.rule=2;$module("avatar/spinning.js",$m,{});
