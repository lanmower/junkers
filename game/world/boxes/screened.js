import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./screened.js";$run.rule=3;import { OUT, TAKES, GIVES, REACH } from "./pane.js";

export const screened = (first, ink) => `
${OUT()}
fn vertex(v: VertexInput, k: Thing, i: u32) -> VertexOutput {
  // (the slot a vertex draws: the i-th of its glass's order, from its thing's word of where that begins)
  var c: VertexOutput; let l = boxes_lays(boxesSlots[u32(${first}(k)) + i], quad(v.vertexIndex), ${REACH}); if (l.how == 0u) { return c; } let o = toWorld(vec3f(0.0), k);
  ${TAKES()}
  c.at = vec3f(o.xy + l.q, o.z);
  return c;
}
fn overlayEncoded(c: VertexOutput) -> vec4f { ${GIVES()} return boxes_hued(${ink}(l), l); }
fn overlay(c: VertexOutput) -> vec4f { return boxes_light(overlayEncoded(c)); }
`;

;$run.rule=2;$module("boxes/screened.js",$m,{});
