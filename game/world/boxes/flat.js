import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./flat.js";$run.rule=3;

import { OUT, TAKES, GIVES, REACH } from "./pane.js";
import { SHEER } from "../frame/over.js";
export { local, listed, schema, vertexCount, pointerEvents, screenDamage } from "./mid.js";
export const instances = "boxes_flat_count";
export const pipeline = { ...SHEER };
export const shader = `
${OUT()}
fn vertex(v: VertexInput, k: Thing, i: u32) -> VertexOutput {
  var c: VertexOutput; let l = boxes_lays(boxesSlots[u32(boxes_flat_first(k)) + i], quad(v.vertexIndex), ${REACH}); if (l.how == 0u) { return c; } let o = toWorld(vec3f(0.0), k);
  ${TAKES()}
  c.at = vec3f(o.xy + select(l.q, vec2f(0.0), (l.how & (1u << 30u)) != 0u), o.z);
  return c;
}
fn overlayEncoded(c: VertexOutput) -> vec4f { ${GIVES()} return boxes_inks_flat(l); }
fn overlay(c: VertexOutput) -> vec4f { return boxes_light(overlayEncoded(c)); }
`;

;$run.rule=2;$module("boxes/flat.js",$m,{});
