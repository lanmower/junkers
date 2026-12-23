import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./gloss.js";$run.rule=3;
export const listed = ["glint", "mirrorSent"];
export const shader = `
// The reflected GGX lobe at normal incidence. Its half-angle slope width is sqrt(wide2)/2.
// It integrates to one on the sphere before the existing 64x highlight ceiling. At w=4 it is isotropic.
fn glint(way: vec3f, to: vec3f, wide2: f32) -> f32 {
  let w = clamp(wide2, 0.000001, 4.0);
  let d = w + (2.0 - 0.5*w) * max(0.0, 1.0 - dot(way, to));
  return min((0.31830989*w) / (d*d), 64.0);
}
// (the share of what lies along the mirror's way that a face sends on: f0 to one that looks at the eye, more at a glancing one. flesh: how much light goes in and comes out again, 0 to 1)
fn mirrorSent(f0: vec3f, roughness: f32, facing: f32, flesh: f32) -> vec3f { return (f0 + (max(vec3f(1.0 - roughness), f0) - f0) * pow(1.0 - saturate(facing), 5.0) * (1.0 - 0.7 * flesh)) * (1.0 - 0.45 * flesh); }
`;

;$run.rule=2;$module("gloss/gloss.js",$m,{});
