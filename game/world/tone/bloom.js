import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./bloom.js";$run.rule=3;
import "../frame/words.js";
export const listed = [];

export const textures = { bloom4: { format: "rg11b10ufloat", size: 0.25 }, bloom16: { format: "rg11b10ufloat", size: 1 / 16 }, bloom64: { format: "rg11b10ufloat", size: 1 / 64 } };
export const passes = [
  { label: "bloom bright parts", shader: "blooms", target: "bloom4" },
  { label: "bloom shrink", shader: "bloomShrinks", target: "bloom16" },
  { label: "bloom shrink wide", shader: "bloomWides", target: "bloom64" },
  { label: "bloom spread", shader: "bloomSpreads", target: "bloom8" },
];

const read = (source, x, y) => `textureSampleLevel(${source}, linearSampler, there_(vec2f(${x}.x, ${y}.y)), 0.0).rgb`;
const cubic = (source, c) => {
  const u = c + "u", v = c + "v";
  const row = (y) => `mix(${read(source, v, y)}, ${read(source, u, y)}, ${c}.lo.x)`;
  return `mix(${row(v)}, ${row(u)}, ${c}.lo.y)`;
};
const glows = (c) => `max(bloom(max(${c}, vec3f(0.0))), vec3f(0.0))`;
export const shader = `
fn blooms(p: Pixel) -> vec4f {
  // (THE FOUR AND THE EYE'S ARE ASKED TOGETHER: a quarter of the glow's texel off its middle, on it in squares no finer. q: the picture's scale in its texture; at: none past its far texel's middle)
  let n = vec2f(textureDimensions(scene)); let d = max(n / vec2f(textureDimensions(bloom4)) - 1.0, vec2f(0.0)) / (3.0 * n); let q = 2.0 * scene_uv_(vec2f(0.5)); let at = min(p.uv, 1.0 - 0.5 / n - d) * q; let lo = at - d * q; let hi = at + d * q;
  let a = ${read("scene", "lo", "lo")}; let b = ${read("scene", "hi", "lo")}; let c = ${read("scene", "lo", "hi")}; let f = ${read("scene", "hi", "hi")}; let open = eyeOpen_();
  // (an effect's picture there glows in its place, told by bits: none is no line)
  let mean = vec4f(0.25 * (a + b + c + f), 1.0); let seen = scenePicture_(p.uv, mean); if (any(bitcast<vec3u>(seen.rgb) != bitcast<vec3u>(mean.rgb))) { return vec4f(${glows("seen.rgb * open")}, 1.0); }
  return vec4f(0.25 * (${["a", "b", "c", "f"].map((c) => glows(`${c} * open`)).join(" + ")}), 1.0);
}
// Both 4:1 levels integrate the same footprint. The quad shares its inner taps.
fn bloomRow_(source: texture_2d<f32>, u: vec3f, y: f32, k: f32) -> vec3f {
  let a = textureSampleLevel(source, linearSampler, there_(vec2f(u.x, y)), 0.0).rgb;
  let b = textureSampleLevel(source, linearSampler, there_(vec2f(u.y, y)), 0.0).rgb;
  let c = textureSampleLevel(source, linearSampler, there_(vec2f(u.z, y)), 0.0).rgb;
  return 0.125 * a + 0.375 * b + 0.5 * c + k * dpdxFine(c);
}
fn bloomDown_(p: Pixel, source: texture_2d<f32>, scale: vec2f, size: vec2u) -> vec4f {
  let k = 0.125 - 0.25 * vec2f(p.px & vec2u(1u)); let d = 2.0 * k / vec2f(size);
  let a = (p.uv - 3.0 * d) * scale; let b = (p.uv - d) * scale; let c = (p.uv + d) * scale;
  let x = vec3f(a.x, b.x, c.x); let last = bloomRow_(source, x, c.y, k.x);
  return vec4f(0.125 * bloomRow_(source, x, a.y, k.x) + 0.375 * bloomRow_(source, x, b.y, k.x) + 0.5 * last + k.y * dpdyFine(last), 1.0);
}
fn bloomShrinks(p: Pixel) -> vec4f { return bloomDown_(p, bloom4, 2.0 * bloom4_uv_(vec2f(0.5)), textureDimensions(bloom16)); }
fn bloomWides(p: Pixel) -> vec4f { return bloomDown_(p, bloom16, 2.0 * bloom16_uv_(vec2f(0.5)), textureDimensions(bloom64)); }
// (a cubic over a picture's texels: four reads between them, u and v each way, and u's worth)
struct BloomCubic { u: vec2f, v: vec2f, lo: vec2f }
fn bloomCubic(uv: vec2f, side: vec2u) -> BloomCubic {
  let s = vec2f(side); let x = uv * s - 0.5; let i = floor(x); let f = x - i; let g = 1.0 - f; let b = (f * f * (3.0 * f - 6.0) + 4.0) / 6.0; let lo = g * g * g / 6.0 + b;
  return BloomCubic((i - 0.5 + b / lo) / s, (i + 1.5 + f * f * f / (6.0 - 6.0 * lo)) / s, lo);
}
fn bloomSpreads(p: Pixel) -> vec4f {
  let n = textureDimensions(bloom16); let d = 0.1875 / vec2f(n); let a = bloomCubic(p.uv, n); let b = bloomCubic(p.uv, textureDimensions(bloom64));
  let u = bloom4_uv_(p.uv - d); let v = bloom4_uv_(p.uv + d); let au = bloom16_uv_(a.u); let av = bloom16_uv_(a.v); let bu = bloom64_uv_(b.u); let bv = bloom64_uv_(b.v);
  let near = 0.25 * (${read("bloom4", "u", "u")} + ${read("bloom4", "v", "u")} + ${read("bloom4", "u", "v")} + ${read("bloom4", "v", "v")});
  return vec4f((near + ${cubic("bloom16", "a")} + ${cubic("bloom64", "b")}) / 3.0, 1.0);
}
`;

;$run.rule=2;$module("tone/bloom.js",$m,{});
