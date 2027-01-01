import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./painted.js";$run.rule=3;


import "./words.js";
export const listed = ["Painted_", "painted_", "avatarBump", "partLayer_", "layerDepth_"];
export const shader = `
// Height change in world meters across a screen pixel, in either orientation.
fn avatarBump(n: vec3f, at: vec3f, dh: vec2f) -> vec3f { let x = dpdx(at); let r = cross(dpdy(at), n); let d = dot(x, r); return normalize(n - (dh.x * r + dh.y * cross(n, x)) * d / max(d * d, 1.0e-20)); }
struct Painted_ { color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f, alpha: f32, air: bool }
// A painted layer can sort deeper along its eye ray than the surface
// receiving light. It has no separate face normal. Store the distance
// for deferred light or use the displacement directly for forward light.
var<private> partLayer_: vec4f;
fn layerDepth_(meters: f32, toEye: vec3f) { partLayer_ = vec4f(toEye * meters, meters); }
fn painted_(s: Painted_) -> vec4f {
  let at = s.at + partLayer_.xyz;
  let e = select(vec3f(0.0), s.emissive, s.air);
  return vec4f(pbr(s.color, at, s.normal, s.roughness, s.metalness, e) + (s.emissive - e), s.alpha);
}
`;

;$run.rule=2;$module("frame/painted.js",$m,{});
