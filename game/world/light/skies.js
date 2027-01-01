import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./skies.js";$run.rule=3;skyWayOf.wgsl=`fn skyWayOf(i: f32) -> vec3f {
  let y: f32 = (1.0 - (((2.0 * i) + 1.0) / 128.0));
  let r: f32 = sqrt((1.0 - (y * y)));
  let a: f32 = (i * 2.39996323);
  return vec3f((r * cos(a)), y, (r * sin(a)));
}`;


export const listed = [];

export const DISC = 3, GATHER = 128;
export function skyWayOf(i) { const y = 1 - (2 * i + 1) / GATHER, r = Math.sqrt(1 - y * y), a = i * 2.39996323; return [r * Math.cos(a), y, r * Math.sin(a)]; }
export const buffers = { skySH: () => 64 };
export const textures = { skyWay: { format: "rgba16float", size: [GATHER + 1, 1] } };
export const passes = [{ label: "sky light samples", shader: "skyWays", target: "skyWay" }, { label: "sky light gathered", shader: "skyGathers", count: 3 * GATHER, anew: true }];
export const shader = `
${skyWayOf.wgsl}
// Evaluate the sky in every lane before branching so the game can use derivatives.
// The extra texel holds the air at the camera.
fn skyWays(p: Pixel) -> vec4f {
  let i = u32(p.px.x); let rgb = environment(skyWayOf(f32(i % ${GATHER}u)));
  if (i == ${GATHER}u) {
    if (skyMist__said) { return skyMist_(); }
    return vec4f(0.0);
  }
  return vec4f(min(rgb, vec3f(${DISC}.0)), 1.0);
}
// Each workgroup owns one color. Scalar air slots let the groups write independently.
// Readers see three harmonics and a fourth vec4 of lit air and log2 transmission per meter.
struct SkySums_ { rgb: array<vec4f, 3>, air: array<f32, 4> }
var<storage, read_write> skySH: SkySums_;
var<workgroup> skyParts_: array<vec4f, ${GATHER}>;
@compute @workgroup_size(${GATHER}) fn skyGathers(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) t: u32) {
  let c = textureLoad(skyWay, vec2u(t, 0u), 0)[group.x] / ${GATHER}.0;
  let w = 2.0 * skyWayOf(f32(t));
  skyParts_[t] = vec4f(c, c * w);
  for (var stride = ${GATHER / 2}u; stride > 0u; stride >>= 1u) {
    workgroupBarrier();
    if (t < stride) { skyParts_[t] += skyParts_[t + stride]; }
  }
  if (t == 0u) {
    let air = textureLoad(skyWay, vec2u(${GATHER}u, 0u), 0);
    skySH.rgb[group.x] = skyParts_[0];
    skySH.air[group.x] = air[group.x] * skyParts_[0].x;
    if (group.x == 0u) { skySH.air[3] = -${Math.LOG2E} * max(air.a, 0.0); }
  }
}
`;

;$run.rule=2;$module("light/skies.js",$m,{});
