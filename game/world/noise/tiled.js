import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./tiled.js";$run.rule=3;
export const listed = ["tiledNoise", "tiledWorley"];
export const shader = `
fn tiledCell(q: vec3i, round: i32) -> u32 { let w = ((q % round) + round) % round; return u32(w.x + 64 * w.y + 4096 * w.z); }
// (four smooth numbers of 0 to 1)
fn tiledNoise(p: vec3f, round: i32, seed: u32) -> vec4f {
  let i = vec3i(floor(p)); let f = p - floor(p); let u = f * f * (3.0 - 2.0 * f); var sum = vec4f(0.0);
  for (var c = 0; c < 8; c++) { let o = vec3i(c & 1, (c >> 1) & 1, c >> 2); let w = mix(1.0 - u, u, vec3f(o)); sum += hash(tiledCell(i + o, round), seed) * (w.x * w.y * w.z); }
  return sum;
}
// (Worley's: 1 at a cell's own point, and less by how far the nearest point lies, in cells' widths: billows, round on top and creased between)
fn tiledWorley(p: vec3f, round: i32, seed: u32) -> f32 {
  let i = vec3i(floor(p)); let f = p - floor(p); var least = 1.0;
  for (var c = 0; c < 27; c++) { let o = vec3i(c % 3, (c / 3) % 3, c / 9) - 1; let d = vec3f(o) + hash(tiledCell(i + o, round), seed).xyz - f; least = min(least, dot(d, d)); }
  return 1.0 - sqrt(least);
}
`;

;$run.rule=2;$module("noise/tiled.js",$m,{});
