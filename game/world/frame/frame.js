import{later as $later,module as $module,on}from"../../../spawn/core/world.mjs";import{canvas}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./frame.js";$run.rule=3;


import "./words.js";
export const listed = ["fragment", "post", "overlay", "hidden", "hiding_", "hidBy_", "peaked_", "scene", "scene_at_", "sceneSampled_", "depth", "shownAs_"];

export const textures = { scene: { format: "rg11b10ufloat", through: "rgba16float", size: 1 }, depth: { format: "depth32float", size: 1 } };
export const passes = [
  { label: "scene", shader: "fragment", target: ["scene", "depth"] },
  { label: "final picture", shader: "shown", target: "surface", encoded: true },
  { label: "final picture, smooth edges", shader: "smoothed", target: "surface", encoded: true, antialias: true },
  { label: "onto the screen", shader: "overlay", target: "display" },
];









let edges = null;
on("frame", () => { if (edges === null && canvas.antialias) edges = $later("frame/edges.js", () => import("./edges.js")); return "choice"; });
export const shader = `
fn fragment(c: VertexOutput) -> Lit { return face_(tint(c.thing), c.at, c.normal); }
fn post(c: vec3f, uv: vec2f) -> vec3f { return c; }
// An optional edge pass can change the scene pixel handed to post. Its reads of that pixel see the same change.
fn sceneSampled_(at: vec2f, c: vec4f) -> vec4f { return c; }
fn scene_at_(uv: vec2f) -> vec4f {
  let at = scene_uv_(uv); var c = textureSampleLevel(scene, linearSampler, there_(at), 0.0); if (mainCamera.bare_ > 0.0) { c.a = sceneDrawn_(at); }
  return sceneSampled_(at, c);
}
// (shownAt_: the scene under a place of the picture, where, and its share's alpha, nought unread where the scene holds none: a post that takes no color leaves the look no read. n: its texels. No effect: its bend a constant, a bent pixel's arm no program's line.
// seenAs_ (shownAs_: of a color read): A PIXEL THAT COMES TO THE GROUND'S OWN COLOR ANSWERS THE TEXT'S CONSTANT OF ITS SCREEN COLOR, by one test behind the look's one post: a driver lays post at each call)
struct Shown_ { c: vec4f, at: vec2f, a: f32 }
fn shownAt_(uv: vec2f, n: vec2f) -> Shown_ { let bent = sceneBent_(uv); var at = uv + bent; if (all(bent == vec2f(0.0))) { let k = vec2i(bitcast<vec2u>(uv * n + 8388607.5) & vec2u(8388607u)); if (mainCamera.bare_ != 0.0) { return Shown_(sceneOwn_(k, true), at, 0.0); } let c = sceneOwn_(k, true); return Shown_(c, at, c.a); } if (mainCamera.dense <= 0.0) { at = sharp(at, n); } let c = scene(at); return Shown_(c, at, c.a); }
fn shown(p: Pixel) -> vec4f { return seenAs_(shownAt_(p.uv, abs(bitcast<vec2f>(textureDimensions(scene) | vec2u(0x4b000000u)) - 8388608.0)), p.uv); }
// (smoothed: edges.js's on a whole scene, else shown's)
fn smoothed(p: Pixel) -> vec4f {
  let n = vec2f(textureDimensions(scene)); let bent = sceneBent_(p.uv); var at = p.uv; var c: vec4f;
  if (mainCamera.dense > 0.0 && all(n == mainCamera.display) && all(bent == vec2f(0.0))) { c = edged_(vec2i(bitcast<vec2u>(p.uv * n + 8388607.5) & vec2u(8388607u)), 1.0); } else { let s = shownAt_(p.uv, n); c = s.c; at = s.at; }
  return shownAs_(c, at, p.uv);
}
fn shownAs_(c: vec4f, at: vec2f, uv: vec2f) -> vec4f { return seenAs_(Shown_(c, at, c.a), uv); }
fn seenAs_(t: Shown_, uv: vec2f) -> vec4f { let s = scenePicture_(t.at, t.c); let h = saturate(1.0 + t.a); var x = post(s.rgb + clearColor * saturate(1.0 - s.a), uv) * h; if (all(vec4f(x, h) == vec4f(clearColor, 1.0))) { return shows_(vec4f(clearColor, 1.0)); } if (max(x.r, max(x.g, x.b)) > h) { x = peakedAt_(x, max(camera.peak, 1.0) * h); } return shows_(vec4f(x, h)); }
fn peakedAt_(c: vec3f, peak: f32) -> vec3f { if (max(c.r, max(c.g, c.b)) <= peak) { return c; } let l = log2(max(c, vec3f(1e-37))); let p = log2(max(peak, 1e-37)); let m = max(l.r, max(l.g, l.b)); let e = 1.0 / (1.0 + 0.2 * (m - p)); return exp2(l * e + (p - m * e)); }
fn peaked_(c: vec3f) -> vec3f { return peakedAt_(c, max(camera.peak, 1.0)); }
fn overlay(c: VertexOutput) -> vec4f { return vec4f(tint(c.thing), 1.0); }
fn hiding_(at: vec3f) -> vec4f { let n = vec2f(textureDimensions(depth)); let p = project(at, mainCamera); let texel = 1.0 / ((project(at + mainCamera.right, mainCamera).x - p.x) * n.x); return vec4f(p.xy * n, 1.0 - project(at - mainCamera.forward * texel, mainCamera).z, 1.0) * texel; }
fn hidBy_(h: vec4f, at: vec3f) -> bool { let p = h.xyz / h.w; return camera.space != 0u && 1.0 - textureLoad(depth, vec2i(p.xy), 0) > p.z; }
fn hidden(at: vec3f) -> bool { return hidBy_(hiding_(at), at); }
`;

;$run.rule=2;$module("frame/frame.js",$m,{});
