import{later as $later,module as $module,on}from"../../../spawn/core/world.mjs";import{gpu}from"../../../spawn/draw/gpu.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./bloom.js";$run.rule=3;
import "../frame/words.js";
export const listed = [];

export const textures = { bloom4: { format: "rg11b10ufloat", size: 0.25 }, bloom16: { format: "rgba16float", size: 1 / 16 }, bloom64: { format: "rgba16float", size: 1 / 64 } };
function makeBloomPasses(half) {
  const s = half ? "16_" : "";
  return [
    { label: "bloom bright parts", shader: `blooms${s}`, target: "bloom4" },
    { label: "bloom shrink", shader: `bloomShrinks${s}`, target: "bloom16" },
    { label: "bloom shrink wide", shader: `bloomWides${s}`, target: "bloom64" },
    { label: "bloom spread", shader: `bloomSpreads${s}`, target: "bloom8" },
  ];
}
export const bloomPasses16 = makeBloomPasses(true), bloomPasses32 = makeBloomPasses(false);

const read = (of, x, y, half) => `${half ? "vec3h(" : ""}textureSampleLevel(${of}, linearSampler, there_(vec2f(${x}.x, ${y}.y)), 0.0).rgb${half ? ")" : ""}`;
const reads = (of, at, worth, half) => {
  const f = (v) => (half ? `f16(${v})` : `${v}`);
  return `${at.map((o, k) => `let u${k} = ${of}_uv_(p.uv + ${o}.0 * d);`).join(" ")} return vec4f(${half ? "vec3f(" : ""}${at.flatMap((y, j) => at.map((o, i) => `${f(worth(o) * worth(y))} * ${read(of, "u" + i, "u" + j, half)}`)).join(" + ")}${half ? ")" : ""}, 1.0);`;
};
const cubic = (of, c, half) => {
  const k = (x) => (half ? `f16(${c}.lo.${x})` : `${c}.lo.${x}`);
  return `mix(mix(${read(of, c + "v", c + "v", half)}, ${read(of, c + "u", c + "v", half)}, ${k("x")}), mix(${read(of, c + "v", c + "u", half)}, ${read(of, c + "u", c + "u", half)}, ${k("x")}), ${k("y")})`;
};
const glows = (c) => `max(bloom(max(${c}, vec3f(0.0))), vec3f(0.0))`;

export function code(half) {
  const s = half ? "16_" : "", f = (v) => (half ? `f16(${v})` : `${v}`), v3 = (e) => (half ? `vec3h(${e})` : e), to3 = (e) => (half ? `vec3f(${e})` : e);
  return `${half ? "enable f16;\n" : ""}
fn blooms${s}(p: Pixel) -> vec4f {
  // (THE FOUR AND THE EYE'S ARE ASKED TOGETHER: a quarter of the glow's texel off its middle, on it in squares no finer. q: the picture's scale in its texture; at: none past its far texel's middle)
  let n = vec2f(textureDimensions(scene)); let d = max(n / vec2f(textureDimensions(bloom4)) - 1.0, vec2f(0.0)) / (3.0 * n); let q = 2.0 * scene_uv_(vec2f(0.5)); let at = min(p.uv, 1.0 - 0.5 / n - d) * q; let lo = at - d * q; let hi = at + d * q;
  let a = ${read("scene", "lo", "lo", false)}; let b = ${read("scene", "hi", "lo", false)}; let c = ${read("scene", "lo", "hi", false)}; let f = ${read("scene", "hi", "hi", false)}; let open = eyeOpen_();
  // (an effect's picture there glows in its place, told by bits: none is no line)
  let mean = vec4f(0.25 * (a + b + c + f), 1.0); let seen = scenePicture_(p.uv, mean); if (any(bitcast<vec3u>(seen.rgb) != bitcast<vec3u>(mean.rgb))) { return vec4f(${glows("seen.rgb * open")}, 1.0); }
  return vec4f(0.25 * (${["a", "b", "c", "f"].map((c) => glows(`${c} * open`)).join(" + ")}), 1.0);
}
// (A LIGHT THAT MOVES BY A TEXEL MOVES ITS GLOW BY AS MUCH: a texel takes of a place by how near it is, and neighbors' takes of any one sum to one)
// (the sixteenth: eight texels of the quarter each way, the outer two a quarter, the rest three. A PIXEL'S FOURTH READ EACH WAY IS ITS QUAD'S OTHER'S THIRD: k, an eighth toward it)
fn bloomShrinks${s}(p: Pixel) -> vec4f {
  let k = 0.125 - 0.25 * vec2f(p.px & vec2u(1u)); let d = 2.0 * k / vec2f(textureDimensions(bloom16)); ${[-3, -1, 1].map((o, k) => `let u${k} = bloom4_uv_(p.uv + ${o}.0 * d);`).join(" ")}
  ${[0, 1, 2].map((j) => [0, 1, 2].map((i) => `let t${i}${j} = ${read("bloom4", "u" + i, "u" + j, half)};`).join(" ")).join(" ")}
  ${[0, 1, 2].map((j) => `let r${j} = ${f(0.125)} * t0${j} + ${f(0.375)} * t1${j} + ${f(0.5)} * t2${j} + ${v3(`k.x * dpdxFine(${to3(`t2${j}`)})`)};`).join(" ")}
  return vec4f(${to3(`${f(0.125)} * r0 + ${f(0.375)} * r1 + ${f(0.5)} * r2`)} + k.y * dpdyFine(${to3("r2")}), 1.0);
}
// (the sixty-fourth: six of the sixteenth each way, a quarter, three and one: a read between each end's two takes them so)
fn bloomWides${s}(p: Pixel) -> vec4f { let d = 1.75 / vec2f(textureDimensions(bloom16)); ${reads("bloom16", [-1, 0, 1], (o) => 0.5 - Math.abs(o) / 4, half)} }
// (a cubic over a picture's texels: four reads between them, u and v each way, and u's worth)
struct BloomCubic${s} { u: vec2f, v: vec2f, lo: vec2f }
fn bloomCubic${s}(uv: vec2f, side: vec2u) -> BloomCubic${s} {
  let s = vec2f(side); let x = uv * s - 0.5; let i = floor(x); let f = x - i; let g = 1.0 - f; let b = (f * f * (3.0 * f - 6.0) + 4.0) / 6.0; let lo = g * g * g / 6.0 + b;
  return BloomCubic${s}((i - 0.5 + b / lo) / s, (i + 1.5 + f * f * f / (6.0 - 6.0 * lo)) / s, lo);
}
fn bloomSpreads${s}(p: Pixel) -> vec4f {
  let n = textureDimensions(bloom16); let d = 0.1875 / vec2f(n); let a = bloomCubic${s}(p.uv, n); let b = bloomCubic${s}(p.uv, textureDimensions(bloom64));
  let u = bloom4_uv_(p.uv - d); let v = bloom4_uv_(p.uv + d); let au = bloom16_uv_(a.u); let av = bloom16_uv_(a.v); let bu = bloom64_uv_(b.u); let bv = bloom64_uv_(b.v);
  let near = ${f(0.25)} * (${read("bloom4", "u", "u", half)} + ${read("bloom4", "v", "u", half)} + ${read("bloom4", "u", "v", half)} + ${read("bloom4", "v", "v", half)});
  return vec4f(${to3(`(near + ${cubic("bloom16", "a", half)} + ${cubic("bloom64", "b", half)}) * ${f(1 / 3)}`)}, 1.0);
}
`;
}
on("gpu", () => { if (gpu.features.has("shader-f16")) $later("tone/bloom16.js", () => import("./bloom16.js")); else $later("tone/bloom32.js", () => import("./bloom32.js")); });

;$run.rule=2;$module("tone/bloom.js",$m,{});
