import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./plane.js";$run.rule=3;




import "../frame/words.js";
import { OUT, TAKES, GIVES } from "./pane.js";
import { SHEER } from "../frame/over.js";
import { PLAIN, HANDED, DRAWN, FAR } from "./form.mjs";
export const local = true;
export const listed = [];
export const schema = { on: "thing", first: "u32", count: "u32", how: "u8", deep: "f32" };
export const vertexCount = 6;
export const instances = "boxes_plane_count";
export const pipeline = { ...SHEER };
export const ahead = "place";
export const shader = `
${OUT().replace("{", "{ hid: vec4f,")}
fn vertex(v: VertexInput, k: Thing, i: u32) -> VertexOutput {
  var c: VertexOutput; let l = boxes_lays(u32(boxes_plane_first(k)) + i, quad(v.vertexIndex), ${FAR}.0); if (l.how == 0u) { return c; } c.thing = boxes_plane_on(k);
  // (no piece lies as the glass does: a pixel's neighbours say how long it is, and a panel's inside: lays.mjs insides)
  ${TAKES()}
  // A CORNER IS LAID BY ONE toWorld OF ITS PLACE IN THE PLANE'S OWN THING, the vertex's last, which the kernel keeps from the camera exactly: summed on the thing's place
  // it is rounded to the world's single (100 km out a letter 3 mm wide stood on a grid of 8 mm). (s: its axes' lengths: square, so z is their cross)
  let s = size(k); let q = l.q * 0.01 - s.xy * 0.5; let x = rotate(vec3f(1.0, 0.0, 0.0), k); let y = rotate(vec3f(0.0, 1.0, 0.0), k); let z = cross(x, y);
  // (side: the face to the camera, its rays' way under one of no fov; 0: it faces it. Its lift is added in the world)
  var p: vec3f; var side = 0.0;
  if (boxes_plane_how(k) == 1.0) { let to = camera.right * q.x - camera.up * q.y; p = to * mat3x3f(x, y, z); }
  else { side = select(1.0, -1.0, dot(z, select(camera.at - toWorld(vec3f(0.0), k), -camera.forward, camera.fov == 0.0)) < 0.0); p = vec3f(q.x * side, -q.y, 0.0); }
  c.at = toWorld(p / max(s, vec3f(0.000001)), k) + z * ((boxes_plane_deep(k) + 0.002) * side);
  c.hid = hiding_(c.at); return c;
}
// (a pixel of no alpha, or hidden, leaves ahead of its filters: discard runs on)
fn overlayEncoded(c: VertexOutput) -> vec4f {
  ${GIVES()}
  // World signs have no fixed screen-pixel size. Widen the safe interior
  // margins by one projected pixel before skipping the border there.
  l.how &= ${~(PLAIN | HANDED) >>> 0}u;
  if (l.half.w >= 0.0) {
    if ((l.how & ${15 | (1 << 28)}u) == ${DRAWN.panel}u) {
      let pad = max(length(dpdx(l.p.xy)), length(dpdy(l.p.xy)));
      l.half = vec4f(l.half.xy, l.half.zw + pad);
    } else { l.half.w = ${FAR}.0; }
  }
  let i = boxes_inks(l); if (i.a == 0.0 || hidBy_(c.hid, c.at)) { discard; return i; } let k = boxes_hued(i, l); if (k.a == 0.0) { discard; }
  // The hit test measures coverage and occlusion. Haze affects the displayed ink.
  if (isPick_) { return k; }
  return k * (1.0 - fogHides_(c.at)) * (1.0 - airHides_(c.at));
}
fn overlay(c: VertexOutput) -> vec4f { return boxes_light(overlayEncoded(c)); }
`;

;$run.rule=2;$module("boxes/plane.js",$m,{});
