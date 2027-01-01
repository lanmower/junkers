import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./control.js";$run.rule=3;



export const local = true;

export const pointerEvents = "none";
export const moment = true;



export const schema = { x: "f32", y: "f32", radius: "f32", dx: "f32", dy: "f32", tx: "f32", ty: "f32", by: "u16" };
export const vertexCount = 6;
export const pipeline = { depthCompare: "always", blend: { color: { srcFactor: "src-alpha", dstFactor: "one-minus-src-alpha" }, alpha: { srcFactor: "one", dstFactor: "one-minus-src-alpha" } } };




export const listed = [];
const LINE = 0.02, EDGE = 0.008;
export const shader = `
struct VertexOutput { at: vec3f, away: vec2f, wide: f32, knob: vec2f }
fn vertex(v: VertexInput, k: Thing) -> VertexOutput {
  var c: VertexOutput; let short = min(camera.resolution.x, camera.resolution.y);
  c.wide = input_control_radius(k) * 2.0 * short;
  let middle = vec2f(input_control_x(k) + input_control_dx(k), input_control_y(k) + input_control_dy(k));
  let to = vec2f(input_control_tx(k), input_control_ty(k)) * short;
  c.knob = to * min(1.0, c.wide * 0.5 / max(length(to), 0.001));
  c.away = (quad(v.vertexIndex) * 2.0 - 1.0) * (max(c.wide * 0.5, length(c.knob) + c.wide * 0.225) + max(1.0, c.wide * ${EDGE}) + 1.0);
  let dense = pixels(1.0, vec3f(0.0)); let up = (middle * short + c.away) / dense;
  c.at = vec3f(up.x, camera.resolution.y / dense - up.y, 0.0);
  return c;
}
fn overlay(c: VertexOutput) -> vec4f {
  let inside = c.wide * 0.5 - length(c.away); let line = max(2.0, c.wide * ${LINE});
  let ring = max(0.05, 0.85 * (1.0 - clamp(inside - line, 0.0, 1.0))) * clamp(inside, 0.0, 1.0);
  let within = c.wide * 0.225 - length(c.away - c.knob); let edge = max(1.0, c.wide * ${EDGE});
  let knob = max(0.55, 0.85 * (1.0 - clamp(within - edge, 0.0, 1.0))) * clamp(within, 0.0, 1.0);
  let ink = knob + ring * (1.0 - knob);
  let rim = 0.5 * max(1.0 - clamp(abs(inside - line * 0.5) - line * 0.5 - edge, 0.0, 1.0), 1.0 - clamp(abs(within) - edge, 0.0, 1.0));
  let all = ink + rim * (1.0 - ink);
  if (all <= 0.0) { discard; }
  return vec4f(mix(vec3f(0.0021, 0.0021, 0.0024), vec3f(0.905, 0.846, 0.752), ink / all), all);
}
`;

;$run.rule=2;$module("input/control.js",$m,{});
