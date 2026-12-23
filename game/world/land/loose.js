import{law as $law,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./loose.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};


import "../frame/words.js";
import * as GROUND from "./ground.js";
export const listed = [];
export const schema = { made: "u8", round: "bool", when: "time", spreads: "bool", left: "u8", by: "player", vx: "f32", vy: "f32", vz: "f32" };
export const requires = ["passable"];

export const instances = GROUND.moves ? undefined : 0;
export function step(t, dt=$run.dt) { const is = t["land/loose"]; $z(t.at.x += $law(is.vx * dt)); $z(t.at.y += $law(is.vy * dt)); $z(t.at.z += $law(is.vz * dt)); }
export const attributes = { normal: "snorm8x4" };
export function mesh(m, lod) {
  const rows = [8, 6, 5, 4, 3][lod - 1], cols = rows * 2;
  const at = (i, j) => { const t = (i / rows) * Math.PI, a = ((j % cols) / cols) * 2 * Math.PI; return [Math.sin(t) * Math.cos(a), Math.cos(t), Math.sin(t) * Math.sin(a)]; };
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) for (const v of [at(i, j), at(i, j + 1), at(i + 1, j), at(i + 1, j), at(i, j + 1), at(i + 1, j + 1)]) m.vertex(v[0] / 2, v[1] / 2, v[2] / 2, v[0], v[1], v[2], 0);
}


export const shader = `
struct VertexOutput { at: vec3f, normal: vec3f, high: f32, flame: f32, beat: f32 }
fn vertex(v: VertexInput, k: Thing) -> VertexOutput {
  let beat = camera.time * 9.0 + at_x(k) * 3.1 + at_z(k) * 1.7; let flame = land_loose_spreads(k); var p = v.at; let high = p.y + 0.5;
  if (flame > 0.5) { let thin = 1.0 - 0.85 * high * high; p.x = p.x * thin + 0.12 * high * sin(beat + high * 5.0); p.z = p.z * thin + 0.12 * high * cos(beat * 1.3 + high * 4.0); p.y = -0.5 + high * (1.7 + 0.3 * sin(beat * 1.7)); }
  else { let squash = sin(beat) * 0.12; p.y *= 1.0 + squash; p.x *= 1.0 - 0.5 * squash; p.z *= 1.0 - 0.5 * squash; }
  var c = VertexOutput(toWorld(p, k), worldNormal(v.normal.xyz, k), high, flame, beat); c.flat = false; return c;
}
fn overlay(c: VertexOutput) -> vec4f { discard; }
fn fragment(c: VertexOutput) -> vec4f {
  if (c.flame > 0.5) { return vec4f(fogged(mix(vec3f(2.4, 1.05, 0.12), vec3f(1.1, 0.07, 0.0), smoothstep(0.05, 0.9, c.high)) * (0.85 + 0.15 * sin(c.beat * 2.3)), c.at), 1.0); }
  return vec4f(lit_(tint(c.thing), c.at, normalize(c.normal)), 1.0);
}
`;

;$run.rule=2;$module("land/loose.js",$m,{"step":"each"});
