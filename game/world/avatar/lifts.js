import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./lifts.js";$run.rule=3;avatarLifts.wgsl=`fn avatarLifts(x: f32, y: f32, z: f32, px: f32, py: f32, pz: f32) -> vec3f {
  let ll: f32 = (((x * x) + (y * y)) + (z * z));
  let k: f32 = ((((px * x) + (py * y)) + (pz * z)) / max(ll, 0.000001));
  let ox: f32 = (px - (x * k));
  let oy: f32 = (py - (y * k));
  let oz: f32 = (pz - (z * k));
  let e: f32 = (y + ((sqrt(max((1.0 - ll), 0.0)) * oy) / max(sqrt((((ox * ox) + (oy * oy)) + (oz * oz))), 0.000001)));
  let a: f32 = min(1.0, max(0.0, ((e + 0.5) / 1.5)));
  let b: f32 = min(1.0, max(0.0, (((z - (0.5 * min(x, 0.0))) - 0.2) / 0.8)));
  let up: f32 = ((a * a) * (3.0 - (2.0 * a)));
  let on: f32 = ((b * b) * (3.0 - (2.0 * b)));
  return vec3f((((-0.06) * up) - (0.03 * on)), (0.13 * up), ((0.06 * on) * (1.0 - up)));
}`;


export function avatarLifts(x, y, z, px, py, pz) {
  const ll = x * x + y * y + z * z, k = (px * x + py * y + pz * z) / Math.max(ll, 1e-6), ox = px - x * k, oy = py - y * k, oz = pz - z * k, e = y + (Math.sqrt(Math.max(1 - ll, 0)) * oy) / Math.max(Math.sqrt(ox * ox + oy * oy + oz * oz), 1e-6);
  const a = Math.min(1, Math.max(0, (e + 0.5) / 1.5)), b = Math.min(1, Math.max(0, (z - 0.5 * Math.min(x, 0) - 0.2) / 0.8)), up = a * a * (3 - 2 * a), on = b * b * (3 - 2 * b);
  return [-0.06 * up - 0.03 * on, 0.13 * up, 0.06 * on * (1 - up)];
}

;$run.rule=2;$module("avatar/lifts.js",$m,{});
