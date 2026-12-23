import{gpu}from"../../../spawn/draw/gpu.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./frost.js";$run.rule=3;






import { HELD, TAKES, GIVES, REACH } from "./pane.js";
import { SHEER } from "../frame/over.js";
import { FROST } from "./form.mjs";
import "../frame/words.js";
export { local, schema, vertexCount, pointerEvents } from "./mid.js";
export const listed = ["boxes_frosted", "boxes_frost_at"];
export const instances = "boxes_frost_count";
export const pipeline = SHEER;



const sigmas = (n) => { const out = []; let v = 16 / 12 + 16; for (let k = 0; k < n; k++) { const texel = 4 * 2 ** k; if (k !== 0) v += 1.75 * (texel / 2) ** 2; out.push(Math.sqrt(v + (texel * texel) / 6)); } return out; };


export const LEVELS = 9, SIGMA = sigmas(LEVELS);


export function level(sigma) {
  if (!(sigma > SIGMA[0])) return 0;
  for (let k = 0; k + 1 < LEVELS; k++) if (sigma < SIGMA[k + 1]) return k + (sigma * sigma - SIGMA[k] * SIGMA[k]) / (SIGMA[k + 1] * SIGMA[k + 1] - SIGMA[k] * SIGMA[k]);
  return LEVELS - 1;
}

let ROWS = new Uint32Array(4 * 16), LEVEL = new Float32Array(ROWS.buffer), most = -1;
export const buffers = { boxesFrosts: ROWS };

export function rows(n) { if (ROWS.length < n * 4) { ROWS = new Uint32Array(Math.max(n * 4, ROWS.length * 2)); LEVEL = new Float32Array(ROWS.buffer); buffers.boxesFrosts = ROWS; } return ROWS; }
export const levels = () => LEVEL;
export function said(n, widest, covers) { if (n === 0 && most < 0) return; most = n === 0 ? -1 : Math.min(LEVELS - 1, Math.ceil(widest)); ROWS[2] = n; ROWS[3] = covers; if (n === 0) gpu.writeBuffer(ROWS, 0, 4); else { gpu.writeBuffer(ROWS, 0, n * 4); gpu.dirty(ROWS, 0, 0, 0, 0); } }
const NAME = (k) => (k < 0 ? "boxesFrostSmall" : `boxesFrost${k}`), T = (size) => ({ format: "rgba8unorm", size });


export const textures = { boxesFrostSmall: T(0.25), boxesFrost0: T(0.25), boxesFrost1: T(0.125), boxesFrost2: T(0.0625), boxesFrost3: T(0.03125), boxesFrost4: T(0.015625), boxesFrost5: T(0.0078125), boxesFrost6: T(0.00390625), boxesFrost7: T(0.001953125), boxesFrost8: T(0.0009765625) };
export const passes = [
  { label: "behind frosted boxes, the scene small", shader: "boxes_frost_small", target: "boxesFrostSmall", times: () => +(most >= 0) },
  { label: "behind frosted boxes, blur 0", shader: "boxes_frost_0", target: "boxesFrost0", times: () => +(most >= 0) },
  { label: "behind frosted boxes, blur 1", shader: "boxes_frost_1", target: "boxesFrost1", times: () => +(most >= 1), awake: "boxesFrosts" },
  { label: "behind frosted boxes, blur 2", shader: "boxes_frost_2", target: "boxesFrost2", times: () => +(most >= 2), awake: "boxesFrosts" },
  { label: "behind frosted boxes, blur 3", shader: "boxes_frost_3", target: "boxesFrost3", times: () => +(most >= 3), awake: "boxesFrosts" },
  { label: "behind frosted boxes, blur 4", shader: "boxes_frost_4", target: "boxesFrost4", times: () => +(most >= 4), awake: "boxesFrosts" },
  { label: "behind frosted boxes, blur 5", shader: "boxes_frost_5", target: "boxesFrost5", times: () => +(most >= 5), awake: "boxesFrosts" },
  { label: "behind frosted boxes, blur 6", shader: "boxes_frost_6", target: "boxesFrost6", times: () => +(most >= 6), awake: "boxesFrosts" },
  { label: "behind frosted boxes, blur 7", shader: "boxes_frost_7", target: "boxesFrost7", times: () => +(most >= 7), awake: "boxesFrosts" },
  { label: "behind frosted boxes, blur 8", shader: "boxes_frost_8", target: "boxesFrost8", times: () => +(most >= 8), awake: "boxesFrosts" },
];

export const ran = () => { for (let k = 0; k <= most + 1; k++) if (passes[k].ran !== true) return false; return true; };

const reads = (of, at, worth) => at.flatMap((y) => at.map((x) => `${worth(x) * worth(y)} * textureSampleLevel(${of}, linearSampler, p.uv + vec2f(${x}, ${y}) * d, 0.0).rgb`)).join(" + ");

const HALF = (of) => `let d = 1.0 / vec2f(textureDimensions(${of})); return vec4f(${reads(of, [-1.75, 0, 1.75], (x) => (x === 0 ? 0.5 : 0.25))}, 1.0);`;



export const drawn = (first, covers) => `
struct VertexOutput { at: vec3f, ${HELD()}, @interpolate(flat, either) level: f32 }
fn vertex(v: VertexInput, k: Thing, i: u32) -> VertexOutput {
  var c: VertexOutput; let o = toWorld(vec3f(0.0), k); let row = boxes_frosted(u32(${first}(k)) + i);
  let l = boxes_laid(row.x, quad(v.vertexIndex), ${FROST}u, ${REACH});
  ${TAKES()} c.level = bitcast<f32>(row.y);
  c.at = vec3f(o.xy + l.q, o.z);
  return c;
}
// (the row is a panel of white that hides all: what its pixel comes to is how much of it the box's shape covers, its opacity and its cuts with it; what lies behind is worked by the box's own functions of a color, and laid by that)
fn overlayEncoded(c: VertexOutput) -> vec4f {
  ${GIVES()} let cover = ${covers}(l); if (cover <= 0.0) { return vec4f(0.0); }
  return boxes_hued(vec4f(boxes_frost_at(c.pixel.xy / camera.resolution, c.level), 1.0), l) * cover;
}
fn overlay(c: VertexOutput) -> vec4f { return boxes_light(overlayEncoded(c)); }
`;
export const shader = drawn("boxes_frost_first", "boxes_shape_mid") + `
var<storage, read> boxesFrosts: array<vec4u>;
fn boxes_frosted(i: u32) -> vec4u { return boxesFrosts[i]; }
// (the scene as the frame shows it, its light's mean of four by four of its pixels shown once)
fn boxes_frost_small(p: Pixel) -> vec4f {
  let d = 1.0 / vec2f(textureDimensions(scene)); let a = scene(p.uv - d); let b = scene(p.uv + vec2f(d.x, -d.y)); let c = scene(p.uv + vec2f(-d.x, d.y)); let f = scene(p.uv + d);
  return vec4f(shownAs_(0.25 * (a + b + c + f), p.uv, p.uv).rgb, 1.0);
}
// (five by five texels by 1 4 6 4 1 each way, in three by three reads between them)
fn boxes_frost_0(p: Pixel) -> vec4f { let d = 1.0 / vec2f(textureDimensions(${NAME(-1)})); return vec4f(${reads(NAME(-1), [-1.2, 0, 1.2], (x) => (x === 0 ? 0.375 : 0.3125))}, 1.0); }
${Array.from({ length: LEVELS - 1 }, (_, k) => `fn boxes_frost_${k + 1}(p: Pixel) -> vec4f { ${HALF(NAME(k))} }`).join("\n")}
fn boxes_frost_at(uv: vec2f, level: f32) -> vec3f {
  let e = fract(level);
  ${Array.from({ length: LEVELS - 1 }, (_, k) => `if (level < ${k + 1}.0) { return mix(textureSampleLevel(${NAME(k)}, linearSampler, uv, 0.0).rgb, textureSampleLevel(${NAME(k + 1)}, linearSampler, uv, 0.0).rgb, e); }`).join("\n  ")}
  return textureSampleLevel(${NAME(LEVELS - 1)}, linearSampler, uv, 0.0).rgb;
}
`;

;$run.rule=2;$module("boxes/frost.js",$m,{});
