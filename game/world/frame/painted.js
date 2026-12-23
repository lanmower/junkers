import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./painted.js";$run.rule=3;


import "./words.js";
export const listed = ["Painted_", "painted_"];
export const shader = `
struct Painted_ { color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f, alpha: f32, air: bool }
fn painted_(s: Painted_) -> vec4f {
  var e = s.emissive; if (s.air) { e *= max(fogged(vec3f(1.0), s.at) - fogged(vec3f(0.0), s.at), vec3f(0.0)); }
  return vec4f(pbr(s.color, s.at, s.normal, s.roughness, s.metalness, e), s.alpha);
}
`;

;$run.rule=2;$module("frame/painted.js",$m,{});
