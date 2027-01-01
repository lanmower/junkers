import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./thinline.js";$run.rule=3;

import { PRINTS } from "./glimpse.js";

export const LINE = PRINTS.length, HALFLINE = 0.0021, OVER = 0.001;
const WIDE = 6, SAID = 4 * Math.PI, TOP = 0.9;

const ways = (...n) => { const [x, y, z] = n.map((v) => Math.round(v * 127) / 127), a = Math.abs(y) > TOP ? [0, -z, y] : [z, 0, -x], l = Math.hypot(...a) || 1; for (let k = 0; k < 3; k++) a[k] /= l; return [a, [y * a[2] - z * a[1], z * a[0] - x * a[2], x * a[1] - y * a[0]]]; };
export function lineWay(n, to, far) { const [a, b] = ways(...n), on = (c) => to[0] * c[0] + to[1] * c[1] + to[2] * c[2]; return [Math.atan2(on(b), on(a)), far]; }

export function lineOver(t, g) {
  const [p, q, r] = t.map((v) => v.p), e = [0, 1, 2].map((k) => q[k] - p[k]), f = [0, 1, 2].map((k) => r[k] - p[k]), x = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], N = x(e, f), c = x(f, N), d = x(N, e), way = [0, 1, 2].map((k) => (g[1] - g[0]) * c[k] + (g[2] - g[0]) * d[k]), l = Math.hypot(...way) || 1;
  return t.map((v, i) => lineWay(v.n, way.map((w) => w / l), Math.max(-1, Math.min(1, g[i] / HALFLINE))));
}

export function linesApart(d, u, says, tall) {
  for (let o = 0; o < u * says; o += says) if (Math.round(d[o + 14] * 255) === LINE) { const [a, b] = ways(d[o + 3], d[o + 4], d[o + 5]), c = Math.cos(d[o + 17]), s = Math.sin(d[o + 17]), by = (d[o + 18] * (WIDE - 1) * HALFLINE) / tall; for (let k = 0; k < 3; k++) d[o + k] += (a[k] * c + b[k] * s) * by; d[o + 17] += SAID; }
}

export const avatarLine = `fn avatarLine(v: VertexInput, k: Thing) -> vec4f {
  if (u32(v.tone2.a * 255.0 + 0.5) != ${LINE}u) { return vec4f(0.0, 0.0, 0.0, 1.0); }
  let n = v.normal.xyz; let p = toWorld(v.at, k); let px = avatarTall / (max(pixels(1.0, p), 1.0e-3) * max(size_y(k), 1.0e-6));
  let wide = clamp(1.1 * px / (${2 * HALFLINE} * max(abs(dot(normalize(rotate(n, k)), -eyeWay_(p))), 0.4)), 1.0, ${WIDE}.0);
  let a = normalize(cross(select(vec3f(0.0, 1.0, 0.0), vec3f(1.0, 0.0, 0.0), abs(n.y) > ${TOP}), n)); let b = cross(n, a);
  return vec4f((a * cos(v.strip.x) + b * sin(v.strip.x)) * v.strip.y * (wide - select(1.0, ${WIDE}.0, v.strip.x > 6.0)) * ${HALFLINE} / avatarTall, -1.0 / wide);
}`;



export const listed = ["avatarLineOver"];
export const shader = `
// (it stands as far before its cloth, to the eye, as it is wider than it was sewn. One seen so far from beside that it is under a pixel goes into its cloth, or along a body's edge it stood off it in dots. at, n: where it is and which way it faces there; left: what avatarLine answered last)
fn avatarLineOver(at: vec3f, n: vec3f, left: f32, k: Thing) -> vec3f {
  if (left > 0.0) { return at; }
  let eye = -eyeWay_(at); let wide = -1.0 / left; let one = size_y(k) / avatarTall; let faces = normalize(n);
  let seen = smoothstep(0.5, 1.0, dot(faces, eye) * wide * ${2 * HALFLINE} * one * pixels(1.0, at));
  return at + (eye * (wide - 1.0) * seen * ${2 * HALFLINE} - faces * (1.0 - seen) * ${2 * OVER}) * one;
}`;

;$run.rule=2;$module("avatar/thinline.js",$m,{});
