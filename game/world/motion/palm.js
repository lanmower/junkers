import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./palm.js";$run.rule=3;
import "./words.js";
import { handBack, HAND_SHARE } from "../hands/arm.js";
export const listed = ["motionHand", "motionPalm", "motionRoll", "motionRolls", "MotionTouch", "motionTouch", "motionTouchLay"];
export const shader = `
${handBack.wgsl}
var<storage, read> motionData: array<u32>;
// (a hand's own table in its rig, motion.js handOf: nought for a leg, and where the rig's pass says no fingers)
fn motionHand(R: u32, lo: u32) -> u32 { let at = motionData[lo + 7u] >> 4u; return select(0u, R + at, motionData[lo + 3u] == 0u && at != 0u); }
// (WHAT A HAND IS ASKED BY IS ITS PALM: half the way from its wrist to the bone its fingers are, on its forearm's own line. by: how much the hand is asked)
fn motionPalm(R: u32, lo: u32, S: vec3f, by: f32) -> f32 {
  let h = motionHand(R, lo); if (h == 0u) { return 0.0; }
  return 0.5 * by * distance(S * motionV3(R + 8u + motionData[lo + 2u] * 16u), S * motionV3(R + 8u + motionData[h] * 16u));
}
// A HAND ASKED TO A PLACE OF A THING LAYS ITS PALM ON IT, from outside: at a place on a face of its size box on that face, at one
// inside where the line from the shoulder comes in. Its fingers go the arm's own way over the face, and up it by as much of the
// arm's way as goes straight in; on a face shorter than its reach its knuckles stand at the edge they close over. A hand
// that lies on a face stays on it while the line from its shoulder meets that face within half a hand of it (lay: kept face,
// switch time, previous face; now, fade: blend over face switch, or now < 0 for single-face query with stays = fade != 0). half: half the hand's
// thickness, to the way from its wrist to its fingers.
// at: where the middle of its palm lies; q: the hand's turn from rest; f: the fingers' way; far, side: metres from the
// palm's middle to the face's edge along the fingers and the thumb; deep: how deep the thing is behind the face. half: the palm's
// middle from the wrist. f0, t0, m0: at rest the fingers' way, the thumb's side of the hand, and the palm's way. on: 1 where it touches.
struct MotionTouch { at: vec3f, half: f32, q: vec4f, f: vec3f, far: f32, f0: vec3f, side: f32, t0: vec3f, deep: f32, m0: vec3f, on: f32, face: f32 }
fn motionEdge(P: vec3f, d: vec3f) -> f32 { let r = (0.5 - P * sign(d)) / max(abs(d), vec3f(1.0e-6)); return min(r.x, min(r.y, r.z)); }
fn motionTouchLay(to: Thing, key: vec3f, R: u32, lo: u32, S: vec3f, size: f32, root: vec3f, O: vec3f, bx: vec3f, by: vec3f, bz: vec3f, lay: vec4f, now: f32, fade: f32, half: f32) -> MotionTouch {
  var T: MotionTouch; let hand = motionHand(R, lo); let edge = motionData[hand + 7u + 2u * motionData[hand + 6u]];
  if (hand == 0u) { return T; }
  let far = max(abs(key.x), max(abs(key.y), abs(key.z))); if (far > 0.5001) { return T; }
  // (one row_k_(to) shared across origin and basis axes instead of 4x motionSpot; elsewhere preserves rotation via rotate)
  let w0 = toWorld(vec3f(0.0), to); var d0 = w0;
  var dx = toWorld(vec3f(1.0, 0.0, 0.0), to) - w0; var dy = toWorld(vec3f(0.0, 1.0, 0.0), to) - w0; var dz = toWorld(vec3f(0.0, 0.0, 1.0), to) - w0;
  if (motionElsewhere(at_space(to))) {
    d0 = vec3f(at_x(to), at_y(to), at_z(to));
    for (var k = 0u; k < 3u; k++) { let v = rotate(vec3f(f32(k == 0u) * size_x(to), f32(k == 1u) * size_y(to), f32(k == 2u) * size_z(to)), to); if (k == 0u) { dx = v; } else if (k == 1u) { dy = v; } else { dz = v; } }
  }
  d0 -= O;
  let c = vec3f(dot(d0, bx), dot(d0, by), dot(d0, bz));
  let ex = vec3f(dot(dx, bx), dot(dx, by), dot(dx, bz)); let ey = vec3f(dot(dy, bx), dot(dy, by), dot(dy, bz)); let ez = vec3f(dot(dz, bx), dot(dz, by), dot(dz, bz));
  let E = mat3x3f(ex, ey, ez); let wide = vec3f(length(ex), length(ey), length(ez)); if (min(wide.x, min(wide.y, wide.z)) < 1.0e-4) { return T; }
  let L = (root - c) * E / (wide * wide); let seen = abs(L) > vec3f(0.5);
  var P0 = key; var which = select(vec3f(-1.0e9), L * sign(key), abs(key) > vec3f(0.4999));
  if (far <= 0.4999) {
    if (!any(seen)) { return T; }
    let d = key - L; which = select(vec3f(-1.0), (0.5 * sign(L) - L) / select(d, vec3f(1.0), abs(d) < vec3f(1.0e-6)), seen); P0 = L + max(which.x, max(which.y, which.z)) * d;
  }
  let W = S * motionV3(R + 8u + motionData[lo + 2u] * 16u);
  let w = S * motionV3(R + 8u + motionData[hand] * 16u) - W;
  let h = S * motionV3(R + 8u + edge * 16u) - W;
  let th = S * motionV3(R + 8u + motionData[hand + 1u] * 16u) - W;
  let long = length(w); T.f0 = w / long; T.half = 0.5 * size * long; let across = normalize(h - T.f0 * dot(h, T.f0)); T.t0 = across * sign(dot(across, th));
  T.m0 = cross(T.f0, T.t0) * select(1.0, -1.0, motionSide(lo) > 0.0);
  let thick = half * size * long;
  let baseFace = select(select(3.0, 2.0, which.y >= which.z), 1.0, which.x >= max(which.y, which.z));
  var curFace = 0.0; var goes = 1.0;
  for (var pass = 0u; pass < 2u; pass++) {
    var face = baseFace; var P = P0;
    let ask = select(select(lay.w, lay.y, curFace != lay.y), lay.y, pass == 0u);
    let stays = pass != 0u || (now < 0.0 && fade != 0.0);
    if (far <= 0.4999 && ask > 0.0) {
      let held = vec3f(vec3f(ask) == vec3f(1.0, 2.0, 3.0));
      if (dot(held, abs(L)) > 0.5) {
        let d = dot(held, key - L); let on = L + ((0.5 * sign(dot(held, L)) - dot(held, L)) / select(d, 1.0, abs(d) < 1.0e-6)) * (key - L);
        if (stays || all((1.0 - held) * (abs(on) - 0.5) * wide <= vec3f(T.half))) { face = ask; P = clamp(on, vec3f(-0.5), vec3f(0.5)); }
      }
    }
    let is = vec3f(vec3f(face) == vec3f(1.0, 2.0, 3.0)); P = mix(P, 0.5 * sign(P), is); let fwd = E * (is * sign(P)); let n = normalize(fwd); let deep = length(fwd);
    let at0 = c + E * P; let way = motionWay(at0 - root, -n); let straight = dot(way, n); let over = way - n * straight; let up = vec3f(0.0, 1.0, 0.0) - n * n.y;
    var f = motionWay(over + up * straight * straight, motionWay(up, over)); f = normalize(f - n * dot(f, n));
    let q1 = motionFromTo(T.f0, f); let m1 = motionTurns(q1, T.m0); let q = motionMul(motionAbout(f, atan2(dot(f, cross(m1, -n)), -dot(m1, n))), q1); let t1 = motionTurns(q, T.t0);
    let per = (1.0 - is) / (wide * wide); let Q = P * (1.0 - is);
    var fa = motionEdge(Q, f * E * per); let si = motionEdge(Q, t1 * E * per);
    let back = max(T.half - fa, 0.0); fa += back; let at = at0 + n * thick - f * back;
    if (pass == 0u) {
      T.at = at; T.q = q; T.f = f; T.far = fa; T.side = si; T.deep = deep; T.on = 1.0; T.face = face; curFace = face;
      if (now < 0.0) { break; }
      let switched = face != lay.y; let prevFace = select(lay.w, lay.y, switched); let since = select(lay.z, now, switched);
      goes = select(1.0, smoothstep(0.0, max(abs(fade), 1.0e-3), now - since), prevFace > 0.0);
      if (goes >= 1.0) { break; }
    } else {
      T.at = mix(at, T.at, goes); T.q = normalize(mix(q, motionNear(q, T.q), goes)); T.f = motionTurns(T.q, T.f0);
      T.far = mix(fa, T.far, goes); T.side = mix(si, T.side, goes); T.deep = mix(deep, T.deep, goes);
    }
  }
  return T;
}
// (kept for press-overlap with any world holding an older copy of overlay.js)
fn motionTouch(to: Thing, key: vec3f, R: u32, lo: u32, S: vec3f, size: f32, root: vec3f, O: vec3f, bx: vec3f, by: vec3f, bz: vec3f, face: f32, stays: bool, half: f32) -> MotionTouch {
  return motionTouchLay(to, key, R, lo, S, size, root, O, bx, by, bz, vec4f(0.0, face, 0.0, 0.0), -1.0, f32(stays), half);
}
// (A FOREARM'S ROLL IS ITS HAND'S: it takes HAND_SHARE of how far its hand is turned about it from how the arm bends, whatever laid the hand there. rel: a hand's turn from its forearm as the arm bends; d: the forearm's line as it rests)
fn motionRoll(rel: vec4f, d: vec3f) -> f32 { let h = select(rel, -rel, rel.w < 0.0); let a = 2.0 * atan2(dot(h.xyz, d), h.w); return ${HAND_SHARE} * a * handBack(a); }
// (up, low, hand: an arm's three turns from rest, as it is laid -> its forearm's)
fn motionRolls(up: vec4f, low: vec4f, hand: vec4f, d: vec3f) -> vec4f {
  let bent = motionMul(motionFromTo(motionTurns(up, d), motionTurns(low, d)), up);
  return normalize(motionMul(bent, motionAbout(d, motionRoll(normalize(motionMul(motionBack(bent), hand)), d))));
}
`;

;$run.rule=2;$module("motion/palm.js",$m,{});
