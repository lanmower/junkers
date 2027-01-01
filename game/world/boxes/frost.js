import{canvas}from"../../../spawn/device/device.mjs";import{gpu}from"../../../spawn/draw/gpu.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./frost.js";$run.rule=3;


import { HELD, TAKES, GIVES, REACH } from "./pane.js";
import { SHEER } from "../frame/over.js";
import { FROST } from "./form.mjs";
import "../frame/words.js";
export { local, schema, vertexCount, pointerEvents } from "./mid.js";
export const listed = ["boxes_frosted", "boxes_frost_at"];
export const instances = "boxes_frost_count";
export const pipeline = SHEER;



export const LEVELS = 9;


export function level(sigma) {
  return Math.max(0, Math.min(LEVELS - 1, 0.5 * Math.log2((3 * sigma * sigma + 12) / 20)));
}


let ROWS = new Uint32Array(4 * 16), LEVEL = new Float32Array(ROWS.buffer), most = -1;
export const buffers = { boxesFrosts: ROWS };
export function rows(n) { if (ROWS.length < n * 4) { ROWS = new Uint32Array(Math.max(n * 4, ROWS.length * 2)); LEVEL = new Float32Array(ROWS.buffer); buffers.boxesFrosts = ROWS; } return ROWS; }
export const levels = () => LEVEL;


const size = [1, 2 ** (LEVELS - 1)];
export function said(n, widest, covers) {const $r=$run.rule,$t=$run.thing;try{
  if (n === 0 && most < 0) return;
  if (n) {
    const ratio = (devicePixelRatio || 1) / 4;
    const w = Math.max(1, Math.round(canvas.width * ratio)), h = Math.max(1, Math.round(canvas.height * ratio));
    $run.rule=2;if (size[0] !== w || size[1] !== h) {
      size[0] = w; size[1] = h;
      gpu.writeTexture(size);
    };$run.rule=$r;
  }
  most = n ? Math.min(LEVELS - 1, Math.ceil(widest)) : -1;
  ROWS[2] = n;
  ROWS[3] = covers;
  gpu.writeBuffer(ROWS, 0, Math.max(1, n) * 4);
  if (n) gpu.dirty(ROWS, 0, 0, 0, 0);
}finally{$run.rule=$r;$run.thing=$t}}
export const textures = { boxesFrost: { format: "rgba8unorm", size, get mipLevelCount() { return Math.min(LEVELS, 32 - Math.clz32(Math.max(...size))); } } };
export const passes = [{ label: "behind frosted boxes", shader: "boxes_frost", target: "boxesFrost", count: () => most + 1 }];
export const ran = () => most < 0 || passes[0].ran === true;

const omitted = ["tone", "own", "seen"];
export const drawn = (first, covers) => `
struct VertexOutput { at: vec3f, ${HELD(...omitted)}, @interpolate(flat, either) blur: vec2f }
fn vertex(v: VertexInput, k: Thing, i: u32) -> VertexOutput {
  var c: VertexOutput; let o = toWorld(vec3f(0.0), k); let row = boxes_frosted(u32(${first}(k)) + i);
  let l = boxes_laid(row.x, quad(v.vertexIndex), ${FROST}u, ${REACH});
  ${TAKES(...omitted)} c.blur = vec2f(bitcast<f32>(row.y), l.tone.a);
  c.at = vec3f(o.xy + l.q, o.z);
  return c;
}
fn overlayEncoded(c: VertexOutput) -> vec4f {
  ${GIVES(...omitted)} l.tone.a = c.blur.y; let cover = ${covers}(l); if (cover <= 0.0) { return vec4f(0.0); }
  return boxes_hued(vec4f(boxes_frost_at(c.pixel.xy / camera.resolution, c.blur.x), 1.0), l) * cover;
}
fn overlay(c: VertexOutput) -> vec4f { return boxes_light(overlayEncoded(c)); }
`;
export const shader = drawn("boxes_frost_first", "boxes_shape") + `
var<storage, read> boxesFrosts: array<vec4u>;
fn boxes_frosted(i: u32) -> vec4u { return boxesFrosts[i]; }
fn boxes_frost(p: Pixel) -> vec4f {
  let d = 1.0 / vec2f(textureDimensions(scene)); let v = vec2f(d.x, -d.y);
  let c = 0.25 * (scene(p.uv - d) + scene(p.uv + d) + scene(p.uv - v) + scene(p.uv + v));
  return vec4f(shownAs_(c, p.uv, p.uv).rgb, 1.0);
}
fn boxes_frost_at(uv: vec2f, level: f32) -> vec3f {
  return textureSampleLevel(boxesFrost, linearLevel_, uv, level).rgb;
}
`;

;$run.rule=2;$module("boxes/frost.js",$m,{});
