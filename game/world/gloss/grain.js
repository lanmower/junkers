import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./grain.js";$run.rule=3;
export const listed = ["grained_"];
export const shader = `
// low: the light's way's share along the normal. rough: the glint's own width (a roughness squared). Smith's share of one way: all for a mirror; for rough cloth less the lower the light, and none where its side ends. Cut off there alone, a glint as wide as rough cloth's
// ended at full strength in a line over a shoulder, saw-toothed by the weave's own normals
fn grained_(low: f32, rough: f32) -> f32 { let on = max(low, 0.0); let a = rough * rough; return 2.0 * on / (on + sqrt(a + (1.0 - a) * on * on) + 0.000001); }
`;

;$run.rule=2;$module("gloss/grain.js",$m,{});
