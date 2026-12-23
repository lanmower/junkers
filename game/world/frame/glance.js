import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./glance.js";$run.rule=3;



export const glance = (n, m = n) => { const by = (i) => `${m}(k, by.w + ${i}u)`; return `
fn glance_(k: Thing, w: vec4f, by: vec4u) -> vec4f {
  var p = w.xyz * 2.0; if (w.w > 0.0) { p.y -= w.w * ${n}(k, by.w); } if (by.y < 255u) { let wide = ${n}(k, by.y); p.x *= wide; p.z *= wide; } if (by.z < 255u) { p *= ${n}(k, by.z); }
  if (w.w < 0.0) { let q = vec4f(${[0, 1, 2, 3].map(by)}); p += 2.0 * cross(q.xyz, cross(q.xyz, p) + q.w * p) + vec3f(${[4, 5, 6].map(by)}); }
  return vec4f(p, ${n}(k, by.x));
}
fn glanceTone_(says: f32) -> vec3f { let hue = u32(max(says, 0.0)); return vec3f(vec3u(hue >> 16u, hue >> 8u, hue) & vec3u(255u)) / 255.0; }`; };

;$run.rule=2;$module("frame/glance.js",$m,{});
