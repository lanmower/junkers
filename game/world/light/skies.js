import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./skies.js";$run.rule=3;skyWayOf.wgsl=`fn skyWayOf(i: f32) -> vec3f {
  let y: f32 = (1.0 - (((2.0 * i) + 1.0) / 128.0));
  let r: f32 = sqrt((1.0 - (y * y)));
  let a: f32 = (i * 2.39996323);
  return vec3f((r * cos(a)), y, (r * sin(a)));
}`;

import "./ways.js";
export const listed = [];

export const DISC = 3, GATHER = 128;
export function skyWayOf(i) { const y = 1 - (2 * i + 1) / GATHER, r = Math.sqrt(1 - y * y), a = i * 2.39996323; return [r * Math.cos(a), y, r * Math.sin(a)]; }

const skyWeights = new Float32Array(576), bits = new Uint32Array(skyWeights.buffer);
for (let n = 0, ways = Array.from({ length: GATHER }, (_, i) => skyWayOf(i)); n < 8; n++) { const c = ways.map((w) => (n & 1 ? w[0] : -w[0]) + (n & 2 ? w[1] : -w[1]) + (n & 4 ? w[2] : -w[2])); let sum = 0, k = n * 72; for (const x of c) if (x > 0) sum += x; for (let i = 0; i < GATHER; i++) if (c[i] > 0) { skyWeights[k] = Math.fround(c[i]) / sum; bits[k] = ((bits[k] - i + 64) & -128) + i; k++; } }
export const buffers = { skyWeights, skyCorners: () => 128 };
export const textures = { skyWay: { format: "rgba16float", size: [GATHER, 1] } };
export const passes = [{ label: "sky light samples", shader: "skyWays", target: "skyWay" }, { label: "sky light gathered", shader: "skyGathers", count: 72, anew: true }];
export const shader = `
${skyWayOf.wgsl}
var<storage, read_write> skyCorners: array<vec4f, 8>;
var<storage, read> skyWeights: array<vec4f, 144>;
var<storage, read> skyRows: array<vec4f, 128>;
fn skyWays(p: Pixel) -> vec4f { return skyKept_(p.px.x, vec4f(min(environment(skyWayOf(f32(p.px.x))), vec3f(${DISC}.0)), 1.0)); }
var<workgroup> skyParts_: array<vec3f, 72>;
@compute @workgroup_size(72) fn skyGathers(@builtin(local_invocation_index) t: u32) {
  let s = skyWeights[2u * t]; let u = skyWeights[2u * t + 1u]; let a = bitcast<vec4u>(s) & vec4u(127u); let b = bitcast<vec4u>(u) & vec4u(127u);
  skyParts_[t] = ${[..."xyzw"].map((c) => `skyRows[a.${c}].rgb * s.${c} + skyRows[b.${c}].rgb * u.${c}`).join(" + ")};
  workgroupBarrier();
  if (t % 9u == 0u) { skyCorners[t / 9u] = vec4f(${[...Array(9).keys()].map((k) => `skyParts_[t + ${k}u]`).join(" + ")}, 1.0); }
}
`;

;$run.rule=2;$module("light/skies.js",$m,{});
