import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./aged.js";$run.rule=3;


import { BEDS, FINGERS } from "./fingers.js";
import { KNUCKLE } from "./knuckle.js";
const n = (v) => v.toFixed(5), far = (end, at) => Math.hypot(end[0] - at[0], end[1] - at[1]);

const ROWS = FINGERS.slice(1).map((f) => { const { end, way, half } = BEDS[f], l = Math.hypot(way[0], way[1]); return { at: [KNUCKLE[f][0], KNUCKLE[f][1]], end: [end[0], end[1], way[0] / l, way[1] / l], back: [far(end, KNUCKLE[f + "2"]), far(end, KNUCKLE[f + "3"]), half] }; });
const each = (kind, of) => `array<${kind}, 4>(${ROWS.map((r) => `${kind}(${of(r).map(n).join(", ")})`).join(", ")})`;
export const AGED = `fn avatarOld_(much: f32) -> f32 { return clamp(0.75 * much - 0.25, 0.0, 1.0); }
fn avatarOldRing(d: f32, wide: f32, px: f32) -> f32 { let w = max(wide, px * 1.1); return exp(-d * d / (w * w)) * wide / w; }
fn avatarOldNeck_(q: vec3f, late: f32, px: f32) -> f32 {
  let ax = abs(q.x); let u = ax / (ax + max(q.z + 0.01, 0.0) + 1.0e-5); let y = q.y - 0.011 * u * u;
  let one = avatarOldRing(y + 0.1375, 0.0021, px) * (1.0 - smoothstep(0.5, 0.86, u)); let two = 0.85 * avatarOldRing(y + 0.1585 + 0.05 * q.x, 0.0023, px) * (1.0 - smoothstep(0.36, 0.7, u));
  let cord = late * avatarOldRing(ax - 0.0115 + 0.16 * (q.y + 0.125), 0.0042, px) * (1.0 - smoothstep(-0.136, -0.122, q.y)) * smoothstep(-0.186, -0.166, q.y) * step(0.0, q.z);
  return max(one, two) - 0.6 * cord;
}
fn avatarOldNeck(q: vec3f, dx: vec3f, dy: vec3f, much: f32) -> vec3f {
  let deep = avatarOld_(much); var lies = vec3f(0.0); if (deep > 0.0 && q.y <= -0.115 && q.y >= -0.195 && q.z >= -0.03) {
  let late = smoothstep(1.2, 2.2, much); let px = 0.5 * (length(dx) + length(dy)); let f = avatarOldNeck_(q, late, px);
  lies = deep * vec3f(f, avatarOldNeck_(q + dx, late, px) - f, avatarOldNeck_(q + dy, late, px) - f); }
  return lies;
}
fn avatarOldHand(a: f32, z: f32, nu: f32, much: f32, px: f32) -> vec2f {
  let deep = avatarOld_(much); var worn = vec2f(1.0, 0.0); if (deep > 0.0 && nu >= 0.05 && a >= 0.0) {
  let knuckle = ${each("vec2f", (r) => r.at)}; let ends = ${each("vec4f", (r) => r.end)}; let joints = ${each("vec3f", (r) => r.back)};
  var cord = 0.0; var lies = 0.0; var all = 1.0e-5; var near = 9.0; var s = 0.0; var x = 0.0; var j = joints[0]; var root = 0.08;
  for (var i = 0u; i < 4u; i++) {
    let k = knuckle[i]; let d = z - k.y * mix(0.36, 1.0, clamp(a / k.x, 0.0, 1.0)); cord = max(cord, avatarOldRing(d, 0.0031, px) * (1.0 - smoothstep(k.x - 0.016, k.x - 0.003, a))); let w = exp(-d * d / 0.00012); lies += w * k.x; all += w;
    let e = ends[i]; let p = e.x - a; let r = e.y - z; let c = abs(p * e.w - r * e.z); if (c < near) { near = c; s = p * e.z + r * e.w; x = c; j = joints[i]; root = k.x; }
  }
  let back = smoothstep(0.05, 0.6, nu); let rise = smoothstep(0.006, 0.03, a); let hollow = rise * (1.0 - smoothstep(-0.02, -0.004, a - lies / all)); let at = x / j.z; let bow = 0.0016 * at * at; let on = (1.0 - smoothstep(0.7, 1.15, at)) * smoothstep(root, root + 0.01, a);
  let m2 = s - j.x; let m1 = s - j.y; let fold = on * max(max(avatarOldRing(m2 - 0.0012 - bow, 0.0007, px), avatarOldRing(m2 + 0.0012 + bow, 0.0007, px)), max(0.8 * max(avatarOldRing(m2 - 0.0046 - bow, 0.0008, px), avatarOldRing(m2 + 0.0046 + bow, 0.0008, px)), 0.6 * max(avatarOldRing(m1 - 0.0014 - bow, 0.0006, px), avatarOldRing(m1 + 0.0014 + bow, 0.0006, px))));
  worn = vec2f(1.0 - deep * back * (0.15 * (1.0 - cord) * hollow + 0.26 * fold), deep * back * (0.0016 * cord * rise - 0.0003 * fold)); }
  return worn;
}
`;

;$run.rule=2;$module("avatar/aged.js",$m,{});
