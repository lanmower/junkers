import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./plants.js";$run.rule=3;




import { counts } from "./motion.js";
import { BI } from "../avatar/person.js";
import { AT, PASS } from "../avatar/motion.js";
import { TOES } from "../avatar/toes.js";
import "./skin.js";
export const passes = TOES > 0 ? [{ label: "people stand", shader: "avatarPlants", count: () => counts.stirs, awake: "motionAwake", ahead: true }] : [];

const LOW = 0.006, HIGH = 0.011, HEEL = 0.026, STEP = 0.026, NEAR = 0.05, LEFT = 0.1, TURNED = 0.6, TOOK = 0.32, UP = 0.35;
export const shader = `
var<storage, read> motionData: array<u32>;
var<storage, read_write> motionSaid: array<vec4f>;
var<storage, read_write> skeletons: array<vec4f>;
fn plantTurns(v: vec2f, by: f32) -> vec2f { let s = sin(by); let c = cos(by); return vec2f(v.x * c + v.y * s, v.y * c - v.x * s); }
fn avatarPlants(i: u32) {
  if (i >= motionStirs_count()) { return; }
  let st = motionStirs_k(i); let k = motion_stirs_body(st); if (!has(k)) { return; }
  let first = u32(motion_body_first(k)); let said = u32(motion_body_said(k)); let R = motionRig(k); if (first == 0u || said == 0u || R == 0u || motionBy(R) != ${PASS}u) { return; }
  // (one posed anew in this frame: the rows of who was not hold their feet already)
  if (skeletons[first + 2u].w != camera.time) { return; }
  let row = said + ${AT.said + AT.plants}u; var is = motionSaid[row + 4u]; let seat = motion_body_seat(k); let S = size_y(k); let O = skeletons[first + 1u].xyz;
  if (has(motion_stirs_over(st)) | (skeletons[first + 3u].x > 0.0)) { is.z = camera.time; }
  let since = motionSince(is.z); let posed = (since >= 0.0) & (since < 0.5) & (motion_limp_first(k) < 1.0);
  if (!posed) { if (is.y != 0.0) { motionSaid[row + 4u] = vec4f(0.0); } return; }
  if (motionSeenIn(O, S, at_space(k)) < ${NEAR}) { motionSaid[row + 4u] = vec4f(0.0, 0.0, is.z, 0.0); return; }
  let bx = skeletons[first + 4u].xyz; let by = skeletons[first + 5u].xyz; let bz = cross(bx, by); let ride = motionRide(k, has(at_parent(k)));
  // (a picture at the last one's own moment, on a screen that beats faster than the clock, is posed and held again as that was: let go there, every foot slid by its whole offset at the next)
  let gap = motionSince(is.x); let dt = clamp(gap, 4.0e-3, 0.1); var fresh = (is.y != seat) | (gap < 0.0) | (gap > 0.3);
  // where each sole is by the pose, and how fast it goes
  var heel: array<vec3f, 2>; var ball: array<vec3f, 2>; var low: array<f32, 2>; var ends: array<f32, 2>; var went: array<vec2f, 2>; var own = vec4f(0.0);
  for (var j = 0u; j < 2u; j++) {
    let b = ${BI.leftFoot}u + ${BI.rightFoot - BI.leftFoot}u * j; let o = first + motionHead + 2u * b; let T = skeletons[o]; let A = skeletons[o + 1u]; let a = S * motionV3(R + 8u + 16u * b); let t = S * motionV3(R + 8u + 16u * (${TOES}u + j));
    let h = motionPut(T, A, vec3f(a.x, -0.5 * S, a.z + ${HEEL} * S)); let c = motionPut(T, A, vec3f(t.x, -0.5 * S, t.z)); low[j] = (min(h.y, c.y) + 0.5 * S) / S; ends[j] = clamp(0.5 + (h.y - c.y) / (0.018 * S), 0.0, 1.0); if (j == 0u) { own = vec4f(c.xz, own.zw); } else { own = vec4f(own.xy, c.xz); }
    heel[j] = motionAboard(ride, O + bx * h.x + by * h.y + bz * h.z); ball[j] = motionAboard(ride, O + bx * c.x + by * c.y + bz * c.z);
    let was = motionSaid[row + 2u * j]; went[j] = mix(heel[j].xz - was.xy, ball[j].xz - was.zw, ends[j]) / dt; if (dot(went[j], went[j]) * dt * dt > 1.0) { fresh = true; }
  }
  if (fresh) { went[0] = vec2f(0.0); went[1] = vec2f(0.0); }
  let steps = own - motionSaid[row + 5u]; is.w = select(0.0, is.w + dt, !fresh & (max(dot(steps.xy, steps.xy), dot(steps.zw, steps.zw)) < 0.01 * dt * dt)); motionSaid[row + 4u] = vec4f(camera.time, seat, is.z, is.w); motionSaid[row + 5u] = own;
  // how far from its pose each is left
  var off: array<vec4f, 2>; var bad: array<f32, 2>; 
  for (var j = 0u; j < 2u; j++) {
    var c = motionSaid[row + 2u * j + 1u]; let was = motionSaid[row + 2u * j]; let H = heel[j].xz; let B = ball[j].xz; let o = 1u - j; let goes = length(went[j]); motionSaid[row + 2u * j] = vec4f(H, B);
    if (fresh) { c = vec4f(vec3f(0.0), select(-1.0, 0.0, low[j] < ${LOW})); }
    else {
      let turned = motionRound(atan2(B.x - H.x, B.y - H.y) - atan2(was.z - was.x, was.w - was.y));
      if (c.w > 0.0) {
        // (it comes down as far ahead as it would be left behind by half the next)
        let to = min(c.w + dt / ${TOOK}, 1.0); let e0 = c.w * c.w * (3.0 - 2.0 * c.w); let e1 = to * to * (3.0 - 2.0 * to); let on = vec3f(went[j] * min(1.0, 0.1 * S / max(goes * 0.16, 1.0e-6)), clamp(turned / dt, -2.8, 2.8)) * 0.16; c = vec4f(mix(c.xyz, on, clamp((e1 - e0) / max(1.0 - e0, 1.0e-3), 0.0, 1.0)), select(to, 0.0, to >= 1.0));
      } else if ((low[j] > select(${LOW}, ${HIGH}, c.w == 0.0)) | ((goes > length(went[o]) + 0.35) & (low[j] > low[o] - 0.0006)) | ((c.w < 0.0) & (length(c.xy) > 0.03 * S))) { let free = max(c.w - dt / 0.05, -1.0); c = vec4f(c.xyz * exp(free * dt / 0.09), free); }
      else {
        let turn = c.z - turned * (1.0 - abs(2.0 * ends[j] - 1.0)); let C0 = mix(was.xy, was.zw, ends[j]); let C1 = mix(H, B, ends[j]);
        let at = was.zw + c.xy + plantTurns(C0 - was.zw, c.z) - B - plantTurns(C1 - B, turn); c = vec4f(at * min(1.0, 0.18 * S / max(length(at), 1.0e-6)), turn, 0.0);
      }
    }
    bad[j] = max(length(c.xy) / (${LEFT} * S), abs(c.z) / ${TURNED}); off[j] = c;
  }
  if ((off[0].w == 0.0) & (off[1].w == 0.0)) {
    let j = u32(bad[1] > bad[0]); if (((bad[j] > 1.0) & (is.w > 0.05)) | ((bad[j] > 0.35) & (is.w > 0.25) & (length(went[j]) < 0.1))) { off[j].w = 1.0e-3; }
  }
  // and the leg is bent to it
  for (var j = 0u; j < 2u; j++) {
    let c = off[j]; motionSaid[row + 2u * j + 1u] = c; let up = ${STEP} * S * select(-c.w * min(length(c.xy) / (${LEFT} * S), 1.0), sin(3.14159 * c.w), c.w > 0.0); if ((dot(c.xy, c.xy) < 2.5e-7) & (abs(c.z) < 2.0e-3) & (up <= 0.0)) { continue; }
    let bf = ${BI.leftFoot}u + ${BI.rightFoot - BI.leftFoot}u * j; let bu = bf - 2u; let bl = bf - 1u; let at = first + motionHead; let Tu = skeletons[at + 2u * bu]; let Au = skeletons[at + 2u * bu + 1u]; let Tl = skeletons[at + 2u * bl]; let Al = skeletons[at + 2u * bl + 1u]; let Tf = skeletons[at + 2u * bf]; let Af = skeletons[at + 2u * bf + 1u];
    let Pu = S * motionV3(R + 8u + 16u * bu); let Pl = S * motionV3(R + 8u + 16u * bl); let Pf = S * motionV3(R + 8u + 16u * bf); let lu = dot(Au, Au); let ll = dot(Al, Al); let lf = dot(Af, Af); let qu = Au * inverseSqrt(lu); let ql = Al * inverseSqrt(ll); let qf = Af * inverseSqrt(lf);
    let hip = motionPut(Tu, Au, Pu); let knee = motionPut(Tl, Al, Pl); let tip = motionPut(Tf, Af, Pf); let B = ball[j].xz; let t = motionAboard(ride, O + bx * tip.x + by * tip.y + bz * tip.z).xz; let d = B + c.xy + plantTurns(t - B, c.z) - t;
    let way = ride.bx * d.x + ride.bz * d.y + ride.by * up; var to = tip + vec3f(dot(way, bx), dot(way, by), dot(way, bz)); let n = vec3f(dot(ride.by, bx), dot(ride.by, by), dot(ride.by, bz)); var lifts = motionAbout(n, c.z);
    // (A FOOT FURTHER THAN ITS LEG REACHES STAYS ON ITS BALL, AND ITS HEEL COMES UP: by the turn about the ball, round the foot's own side, that brings the ankle as near the hip as the leg is long. Not round the line from the ball to the ankle: that stands upright as the heel is up, and says no way)
    let b3 = motionPut(Tf, Af, S * motionV3(R + 8u + 16u * (${TOES}u + j))) + vec3f(dot(ride.bx * c.x + ride.bz * c.y + ride.by * up, bx), dot(ride.bx * c.x + ride.bz * c.y + ride.by * up, by), dot(ride.bx * c.x + ride.bz * c.y + ride.by * up, bz)); let long = 0.999 * (distance(knee, hip) + distance(tip, knee));
    if (distance(to, hip) > long) {
      let v = to - b3; let u = hip - b3; let across = motionTurns(motionMul(lifts, qf), vec3f(-1.0, 0.0, 0.0)); let side = motionWay(across - n * dot(across, n), vec3f(-1.0, 0.0, 0.0)); let aft = cross(n, side); let wide = dot(v, side); let u2 = vec2f(dot(u, aft), dot(u, n)); let v2 = vec2f(dot(v, aft), dot(v, n)); let w = dot(u, side) - wide; let r = max(length(v2), 1.0e-4); let h = max(length(u2), 1.0e-4);
      let up9 = clamp(atan2(u2.y, u2.x) - acos(clamp((h * h + r * r + w * w - long * long) / (2.0 * h * r), -1.0, 1.0)) - atan2(v2.y, v2.x), 0.0, 0.9); let is9 = plantTurns(vec2f(v2.y, v2.x), up9).yx; to = b3 + aft * is9.x + n * is9.y + side * wide; lifts = motionMul(motionAbout(side, up9), lifts);
      if ((c.w == 0.0) & (up9 > ${UP})) { motionSaid[row + 2u * j + 1u].w = -1.0e-3; }
    }
    let lo = motionData[R + 6u] + (max(motionData[R + 22u + 16u * bu] >> 21u, 1u) - 1u) * 8u;
    let bent = motionBends(hip, knee, tip, to, qu, ql, motionTurns(qu, motionHinge(R, lo, vec3f(S))), 1.0, vec4f(0.0));
    motionPuts(at + 2u * bu, hip, bent[0], Tu.w, lu, Pu); let k1 = motionPut(skeletons[at + 2u * bu], skeletons[at + 2u * bu + 1u], Pl); motionPuts(at + 2u * bl, k1, bent[1], Tl.w, ll, Pl);
    motionPuts(at + 2u * bf, motionPut(skeletons[at + 2u * bl], skeletons[at + 2u * bl + 1u], Pf), motionMul(lifts, qf), Tf.w, lf, Pf);
  }
}
`;

;$run.rule=2;$module("motion/plants.js",$m,{});
