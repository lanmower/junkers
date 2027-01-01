import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./surface.js";$run.rule=3;import { leads } from "./leads.js";
export const listed = ["Surface", "SurfaceAt", "surface", "surfaceAt", "surfaceTiled", "surfaceBy", "SurfacePlane_", "surfacePlane_", "surfaceFaced_", "surfaceWarp_", "surfaceParted_", "surfaceOne_", "surfaceFar_", "surfaceFiltered_", "blend", "triplanar", "surfaceOf_", "surfaceScaled_", "surfaceAligned_", "surfaceLaid_", "surfaceOn_", "surfaceApart_", "surfaceOver_"];





const LEVEL = 0.9;


const SPOTS = 3, WARP = 0.25;


const H = Math.SQRT1_2;
const FACE = [["vec3f(g.z, 0.0, 0.0)", "vec3f(0.0, -1.0, 0.0)"], ["vec3f(0.0, 0.0, -g.x)", "vec3f(0.0, -1.0, 0.0)"], ["vec3f(1.0, 0.0, 0.0)", "vec3f(0.0, 0.0, 1.0)"]];
const EDGE = [["vec3f(0.0, 0.0, -g.x)", `vec3f(g.x * g.y, -1.0, 0.0) * ${H}`], ["vec3f(g.z, 0.0, 0.0)", `vec3f(0.0, -1.0, g.z * g.y) * ${H}`], [`vec3f(g.z, 0.0, -g.x) * ${H}`, "vec3f(0.0, -1.0, 0.0)"]];
const plane = (k) => { const way = (i) => `select(${EDGE[i][k]}, ${FACE[i][k]}, face)`; return `select(select(${way(1)}, ${way(0)}, x), ${way(2)}, z)`; };
const SLOT = `let p = surfaceLies_(b); let lies = max(p[0], p[1]);
  let z = lies.z >= lies.x && lies.z >= lies.y; let x = lies.x >= lies.y; let face = select(select(p[0].y > p[1].y, p[0].x > p[1].x, x), p[0].z > p[1].z, z);`;
const signed = (v) => `select(vec3f(-1.0), vec3f(1.0), ${v} >= vec3f())`;
const WAYS = `SurfacePlane_(${plane(0)}, ${plane(1)}, select(select(3.0, 1.0, x), 5.0, z) + select(1.0, 0.0, face))`;
export const shader = `
diagnostic(off, derivative_uniformity);
struct Surface_ { color: vec3f, normal: vec3f, roughness: f32, metalness: f32, height: f32 }
alias Surface = Surface_;
// (how far a way faces each of the three planes and their edges, the level one ahead: f, then d)
fn surfaceLies_(b: vec3f) -> mat2x3f { return mat2x3f(b.zxy + vec3f(0.0, 0.0, ${leads("b.y")}), (b.xzx + b.yyz) * ${H}); }
// WHERE A PIXEL LIES ON A SURFACE: its place in meters and its slope as its thing lies, and the thing's axes.
struct SurfaceAt_ { at: vec3f, normal: vec3f, m: mat3x3f, normalScale: f32, turned: bool, pixels: f32, flat: bool }
alias SurfaceAt = SurfaceAt_;
fn surfaceAt(c: VertexOutput) -> SurfaceAt_ {
  let turned = has(c.thing); let n = normalize(c.normal); faceNormal(n);
  return SurfaceAt_(c.local, select(n, n * c.axes, turned), c.axes, 1.0, turned, surfaceWide_(c.at), c.flat);
}
// (a pixel's measure, asked at every read of a surface and worked out once: a word and _once)
fn surfaceWide_(at: vec3f) -> f32 { return pixels(1.0, at); }
fn surfaceWide__once(at: vec3f) -> bool { return true; }
// surfaceLevel_: A PICTURE'S LEVEL AT A PIXEL WHOSE GPU HAS NO DERIVATIVE OF ITS OWN: the longer side of its footprint, along the view at a slant (a turned thing's axes are not at hand: the facing one).
// (surfaceTaps_: the share of that side a read takes the mean of: 1, a block of two choices, whose row is one pixel; 4, a read under her branch, as its own has: the sampler's maxAnisotropy)
var<private> surfaceTaps_: f32 = 1.0;
fn surfaceLevel_(a: SurfaceAt_, meters: f32) -> f32 {
  let slant = select(clamp(surfaceTaps_ * abs(dot(normalize(select(camera.forward, a.at - camera.at, camera.fov > 0.0)), a.normal)), 1.0 / 256.0, 1.0), 1.0, a.turned);
  return log2(max(f32(textureDimensions(surfaces_color).x) / (max(a.pixels, 0.001) * meters * slant), 1.0));
}
// (the nearest plane's two ways and which of the six, 1 to 6. ONE RETURN: a PowerVR D refuses a fragment that calls twice what returns from six places)
struct SurfacePlane_ { x: vec3f, y: vec3f, id: f32 }
fn surfacePlane_(normal: vec3f) -> SurfacePlane_ {
  let b = abs(normal); let g = sign(normal); ${SLOT}
  return ${WAYS};
}
fn surfaceSlot_(b: vec3f) -> vec3<bool> { ${SLOT} return vec3(x, z, face); }
// A FACE LAID BY THE PLANE ITS VERTICES LEAN TO WEARS ITS PICTURE PAST TWICE AS LONG where they lean level and it stands (a riser, a wall's strip): its own face's plane lays it (slope: as drawn), a tie by how its vertices lean. (no plane reads a nought way's sign)
fn surfaceFaced_(normal: vec3f, slope: vec3f) -> SurfacePlane_ {
  var is = SurfacePlane_(${FACE[2][0]}, ${FACE[2][1]}, 5.0);
  if (abs(normal.y) < ${LEVEL} || abs(slope.y) < 0.5) {
    var g = ${signed("normal")}; var k = surfaceSlot_(abs(normal)); let f = slope * g;
    if (abs(select((select(select(f.z, f.x, k.x), f.x, k.y) + select(f.y, f.z, k.y)) * ${H}, select(select(f.x, f.z, k.x), f.y, k.y), k.z)) < 0.5) { let m = select(-slope, slope, dot(slope, normal) >= 0.0) + 0.1 * normal; g = ${signed("m")}; k = surfaceSlot_(abs(normalize(m))); }
    let x = k.x; let z = k.y; let face = k.z; is = ${WAYS};
  }
  return is;
}
// (a block of four pixels answers alike: each asks its row, its column, the other row. One that parts reads no one picture: no level)
fn surfaceParted_(f: f32) -> bool { let e = abs(dpdxFine(f)); return e + abs(dpdyFine(f)) + abs(dpdyFine(e)) != 0.0; }
// THE BEND OF A PICTURE OFF A THING: a smooth noise of a place, read of no picture (two multipliers spread the four corners' counts' bits; a count, as a name, is the low bits of the single 2^23 more: no device turns one)
fn surfaceWarp_(name: i32, a: SurfaceAt_, at: vec3f, meters: f32) -> vec2f {
  if (a.turned) { return vec2f(); }
  let q = (at.xz + at.y * vec2f(0.37, 0.61)) * (${1 / SPOTS} / meters) + (bitcast<f32>(name + 0x4b000000) - 8388608.0) * 5.11; let f = floor(q); let i = bitcast<vec2u>(f + 12582912.0); let u = q - f; let t = u * u * (3.0 - 2.0 * u);
  let h0 = i.x * 0x9e3779b1u + i.y * 0x85ebca6bu - 0x3b000000u; var h = vec4u(h0, h0 + 0x9e3779b1u, h0 + 0x85ebca6bu, h0 + 0x9e3779b1u + 0x85ebca6bu); h = (h ^ (h >> vec4u(15u))) * 0x2c1b3c6du; h ^= h >> vec4u(12u);
  let k = vec4u(0x4b000000u); let lo = bitcast<vec4f>((h & vec4u(0xffffu)) | k); let hi = bitcast<vec4f>((h >> vec4u(16u)) | k); let m = mix(vec4f(lo.xz, hi.xz), vec4f(lo.yw, hi.yw), t.x);
  return vec2f(mix(m.x, m.y, t.y), mix(m.z, m.w, t.y)) * ${(2 * WARP) / 65535} - ${WARP * (1 + 16777216 / 65535)};
}
// (one plane's picture at a place. laid: how far off its place in its picture it lies)
fn surfaceOne_(name: i32, a: SurfaceAt_, is: SurfacePlane_, at: vec3f, meters: f32, laid: vec2f, parted: bool) -> Surface_ {
  let uv = vec2f(dot(at, is.x), dot(at, is.y)) * (1.0 / meters) + laid; var r: vec4f; var t: vec4f;
  if (parted) { let lod = surfaceLevel_(a, meters); r = textureSampleLevel(surfaces_color, repeatSampler, uv, name, lod); t = textureSampleLevel(surfaces_normal, repeatSampler, uv, name, lod); }
  else { r = textureSample(surfaces_color, repeatSampler, uv, name); t = textureSample(surfaces_normal, repeatSampler, uv, name); }
  let o = normalize(a.normal + (is.x * (t.x - 0.5) - is.y * (t.y - 0.5)) * (2.0 * a.normalScale));
  return Surface_(r.rgb, select(o, a.m * o, a.turned), min(t.z, 1.0), 1.0 - t.a, r.a);
}
// A linear change of normal across a pixel has variance |delta|²/12 on each axis.
// Reflection turns twice as far at normal incidence. Add that angular variance to roughness⁴, the squared glint width.
fn surfacePixel_(s: Surface_, area: f32) -> Surface_ {
  let x = dpdx(s.normal); let y = dpdy(s.normal);
  let r = s.roughness * s.roughness;
  var o = s; o.roughness = sqrt(sqrt(min(1.0, r*r + (dot(x,x) + dot(y,y)) * area / 3.0))); return o;
}
fn surfaceFiltered_(s: Surface_) -> Surface_ { return surfacePixel_(s, 1.0); }
// A layer under minification: add only the variance beyond one authored
// texel. A final blend has no single texel width and uses the full pixel.
fn surfaceFar_(s: Surface_, a: SurfaceAt_, meters: f32) -> Surface_ {
  let texel = a.pixels * meters / f32(textureDimensions(surfaces_color).x);
  return surfacePixel_(s, select(0.0, max(0.0, 1.0 - texel * texel), a.pixels > 0.0));
}
fn surfaceApart_(name: i32, a: SurfaceAt_, at: vec3f, meters: f32) -> Surface_ { surfaceTaps_ = 4.0; let s = surfaceOne_(name, a, surfacePlane_(a.normal), at, meters, vec2f(), true); surfaceTaps_ = 1.0; return s; }
// (the nearest plane, of no number where its block of four parts)
fn surfaceNearest_(normal: vec3f) -> SurfacePlane_ { var is = surfacePlane_(normal); is.id *= f32(!surfaceParted_(is.id)); return is; }
fn surfaceRead_(name: i32, a: SurfaceAt_, at: vec3f, meters: f32, laid: vec2f, fiber: vec3f) -> Surface_ {
  var is = surfaceNearest_(a.normal);
  // Rotate the plane and tangent normals together. Leave the end face as-is.
  let along = vec2f(dot(is.x, fiber), dot(is.y, fiber));
  if (along.x != 0.0) {
    let v = normalize(along);
    let u = v.y * is.x - v.x * is.y;
    is.y = v.x * is.x + v.y * is.y; is.x = u;
  }
  return surfaceFiltered_(surfaceOne_(name, a, is, at, meters, laid, is.id == 0.0)); }
fn surfaceOn_(name: i32, a: SurfaceAt_, at: vec3f, meters: f32) -> Surface_ { return surfaceRead_(name, a, at, meters, vec2f(), vec3f()); }
fn surfaceLaid_(name: i32, a: SurfaceAt_, meters: f32) -> Surface_ { return surfaceRead_(name, a, a.at, meters, surfaceWarp_(name, a, a.at, meters), vec3f()); }
// (a face lib/mesh writes, whose normal is its front's on both its sides, is read as the side the eye sees, its relief and the side its light is held by, and answered about its front's normal: material turns what is seen from behind)
fn surfaceScaled_(name: i32, c: VertexOutput, meters: f32, strength: f32) -> Surface_ { return surfaceAligned_(name, c, meters, strength, vec3f()); }
fn surfaceAligned_(name: i32, c: VertexOutput, meters: f32, strength: f32, fiber: vec3f) -> Surface_ { let side = select(-1.0, 1.0, c.frontFacing); var seen = c; seen.normal *= side; var a = surfaceAt(seen); a.normalScale *= strength; var s = surfaceRead_(name, a, a.at, meters, surfaceWarp_(name, a, a.at, meters), fiber); s.normal *= side; return s; }
fn surfaceOf_(name: i32, c: VertexOutput, meters: f32) -> Surface_ { return surfaceScaled_(name, c, meters, 1.0); }
// (her words, beside the library's own names of what they do: a game's own surface or blend is no file of the library's)
fn surface(name: i32, c: VertexOutput, meters: f32) -> Surface_ { return surfaceLaid_(name, surfaceAt(c), meters); }
fn surfaceTiled(name: i32, c: VertexOutput, at: vec3f, meters: f32) -> Surface_ { return surfaceOn_(name, surfaceAt(c), at, meters); }
fn surfaceBy(name: i32, a: SurfaceAt_, at: vec3f, meters: f32, apart: bool) -> Surface_ { if (apart) { return surfaceApart_(name, a, at, meters); } return surfaceOn_(name, a, at, meters); }
fn blend(a: Surface_, b: Surface_, t: f32, seam: f32) -> Surface_ { return surfaceOver_(a, b, t, seam); }
fn triplanar(texture: texture_2d<f32>, c: VertexOutput, meters: f32) -> vec4f {
  let a = surfaceAt(c); let p = a.at / meters; let g = sign(a.normal); let m = surfaceLies_(abs(a.normal)); let lies = max(m[0], m[1]);
  var w = max((lies - max(lies.x, max(lies.y, lies.z))) * 4.0 + 1.0, vec3f()); w *= w; w *= w; w *= w; w *= w; var s = vec4f();
  ${FACE.map(([x, y], i) => `if (w[${i}] > 0.004) { let face = m[0][${i}] > m[1][${i}]; let x = select(${EDGE[i][0]}, ${x}, face); let y = select(${EDGE[i][1]}, ${y}, face); s += textureSample(texture, repeatSampler, vec2f(dot(p, x), dot(p, y))) * w[${i}]; }`).join("\n  ")}
  return s / (w.x + w.y + w.z);
}
fn surfaceOver_(a: Surface_, b: Surface_, t: f32, seam: f32) -> Surface_ {
  let ha = a.height + 2.0 - 2.0 * t; let hb = b.height + 2.0 * t; let m = max(ha, hb) - seam; let wb = max(hb - m, 0.0); let k = wb / (wb + max(ha - m, 0.0));
  return Surface_(mix(a.color, b.color, k), normalize(mix(a.normal, b.normal, k)), mix(a.roughness, b.roughness, k), mix(a.metalness, b.metalness, k), mix(a.height, b.height, k));
}
`;

;$run.rule=2;$module("surface/surface.js",$m,{});
