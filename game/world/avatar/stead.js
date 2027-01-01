import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./stead.js";$run.rule=3;






import "../frame/words.js";
import "../camera/inside.js";
import { glance } from "../frame/glance.js";
import { TALL, formed } from "./outline.js";
export const schema = "bool";
export const local = ["it"];

export const pointerEvents = "none";

export const ahead = "place";

export const attributes = { normal: "snorm8x4", glance: "snorm16x4", by: "uint8x4" };

export function mesh(m) {
  m.dye(0.45, 0.45, 0.45);
  
  
  formed(0.2, (part, s, t, [x, y, z], n) => {
    const leg = part > 11 && part < 15, on = part < 3 || (part > 5 && part < 15) ? 1 : 0; if (leg || part === 15 || (part > 5 && part < 9)) x += 0.018 * Math.sin(2.3 * Math.min(y, 1.36)); if (part === 14) x += 0.2 * s * z; if (leg && s < 0) z += 0.035 * Math.sin(3.6 * y);
    const limb = part < 8 ? +(part < 6) : 2 + [0, +(t > 0.25), 1, 2, 2 + (t < 0.51), 3][part - 9] + (s < 0 ? 4 : 0), turns = part < 15 && part !== 8 && t !== 0.87;
    m.vertex((-3 * on * x) / TALL, on * (y / TALL - 0.5), (-3 * on * z) / TALL, -n[0], n[1], -n[2], 0, -x / 2 / TALL, y / 2 / TALL, -z / 2 / TALL, turns ? -1 : part < 15 ? 0 : t / TALL, part, part > 5 ? 21 : 255, 22, turns ? 23 + 7 * limb : part < 15 ? 255 : part + 3);
  }, 0.3);
}

export const shader = `${glance("avatar_glimpse_n", "avatar_outline_n")}
struct VertexOutput { at: vec3f, normal: vec3f, tone: vec3f, soft: f32 }
fn vertex(v: VertexInput, k: Thing) -> VertexOutput {
  _ = unseen_; var c: VertexOutput; c.thing = k;
  let part = v.by.x; let p = glance_(k, v.glance, v.by); let none = p.w < 0.0 || ((isDepth_ || (isEye && camera.layer_ < 0.5)) && motion_body_stood(k) > 0.0); let b = glanceTone_(p.w); c.tone = b * b; c.soft = select(0.2025, 0.45, part < 2u || part == 11u);
  c.at = toWorld(vec3f(0.0, select(-0.5, 0.0, none), 0.0), k) + rotate(p.xyz, k) * select(size_y(k), 0.0, none); c.normal = rotate(v.normal.xyz, k); return c;
}
fn fragment(c: VertexOutput) -> Lit { if (!c.frontFacing) { discard; } soft_(c.soft, c.tone); return face_(c.tone, c.at, normalize(c.normal)); }
fn overlay(c: VertexOutput) -> vec4f { discard; }
fn sdfPaint(c: VertexOutput) -> bool { return false; }
fn waterDepths(c: VertexOutput) -> bool { return false; }
`;

;$run.rule=2;$module("avatar/stead.js",$m,{});
