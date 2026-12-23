import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./turns.js";$run.rule=3;avatarTurned.wgsl=`fn turnBright_b26tc2(r: f32, g: f32, b: f32) -> f32 {
  return ((((0.2126 * r) + (0.7152 * g)) + (0.0722 * b)) + 0.002);
}
fn turnRamp_s4k4un(a: f32, b: f32, x: f32) -> f32 {
  let t: f32 = min(1.0, max(0.0, ((x - a) / (b - a))));
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn turnKept_1afgkze(p: f32, t: f32, o: f32, s: f32, by: f32, keeps: f32) -> f32 {
  return min(1.0, ((t * s) * pow(min(4.0, max(0.25, (((p + 0.002) * by) / (o + 0.002)))), keeps)));
}
fn avatarTurned(p: vec3f, t: vec3f, o: vec3f) -> vec3f {
  let l: f32 = turnBright_b26tc2(p[0], p[1], p[2]);
  let lo: f32 = turnBright_b26tc2(o[0], o[1], o[2]);
  let lt: f32 = turnBright_b26tc2(t[0], t[1], t[2]);
  let up: f32 = log2((lt / lo));
  let m: f32 = max(lo, min(0.86, lt));
  let k: f32 = ((m * (1.0 - lo)) / (lo * (1.0 - m)));
  let s0: f32 = (((k * l) / (1.0 + ((k - 1.0) * l))) / m);
  let s: f32 = select(s0, (1.0 + ((s0 - 1.0) * (1.0 - (0.6 * turnRamp_s4k4un(0.0, 3.0, up))))), (s0 > 1.0));
  let off: f32 = max(abs(log2(((t[0] + 0.004) / (o[0] + 0.004)))), max(abs(log2(((t[1] + 0.004) / (o[1] + 0.004)))), abs(log2(((t[2] + 0.004) / (o[2] + 0.004))))));
  let keeps: f32 = ((1.0 - (turnRamp_s4k4un(0.15, 1.0, off) * (1.0 - (0.7 * turnRamp_s4k4un(0.015, 0.08, lo))))) * (1.0 - (0.8 * turnRamp_s4k4un(1.0, 3.0, up))));
  let by: f32 = (lo / l);
  return vec3f(turnKept_1afgkze(p[0], t[0], o[0], s, by, keeps), turnKept_1afgkze(p[1], t[1], o[1], s, by, keeps), turnKept_1afgkze(p[2], t[2], o[2], s, by, keeps));
}`;

export const NONE = [0, 0, 0];
export const turnOf = (to, from) => (to && from && to.some((v, k) => v !== from[k]) ? to.map((v) => Math.max(1, v)) : NONE);
const light = (v) => (v / 255) ** 2.2;
function turnRamp(a, b, x) { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
function turnBright(r, g, b) { return 0.2126 * r + 0.7152 * g + 0.0722 * b + 0.002; }
function turnKept(p, t, o, s, by, keeps) { return Math.min(1, t * s * Math.pow(Math.min(4, Math.max(0.25, ((p + 0.002) * by) / (o + 0.002))), keeps)); }

export function avatarTurned(p, t, o) {
  const l = turnBright(p[0], p[1], p[2]), lo = turnBright(o[0], o[1], o[2]), lt = turnBright(t[0], t[1], t[2]), up = Math.log2(lt / lo), m = Math.max(lo, Math.min(0.86, lt)), k = (m * (1 - lo)) / (lo * (1 - m)), s0 = (k * l) / (1 + (k - 1) * l) / m, s = s0 > 1 ? 1 + (s0 - 1) * (1 - 0.6 * turnRamp(0, 3, up)) : s0;
  const off = Math.max(Math.abs(Math.log2((t[0] + 0.004) / (o[0] + 0.004))), Math.max(Math.abs(Math.log2((t[1] + 0.004) / (o[1] + 0.004))), Math.abs(Math.log2((t[2] + 0.004) / (o[2] + 0.004))))), keeps = (1 - turnRamp(0.15, 1, off) * (1 - 0.7 * turnRamp(0.015, 0.08, lo))) * (1 - 0.8 * turnRamp(1, 3, up)), by = lo / l;
  return [turnKept(p[0], t[0], o[0], s, by, keeps), turnKept(p[1], t[1], o[1], s, by, keeps), turnKept(p[2], t[2], o[2], s, by, keeps)];
}

export const turned = (c, to, from) => (to === NONE || !from ? c : avatarTurned(c.map(light), to.map(light), from.map(light)).map((v) => 255 * v ** (1 / 2.2)));

;$run.rule=2;$module("avatar/turns.js",$m,{});
