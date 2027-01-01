import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./mouth.js";$run.rule=3;
"no things";
import { FI as F, mix, smooth } from "./person.js";
import { TEETH } from "./teeth.js";


export function mouthed(put, up, low, ends, hs, lod) {
  const strip = (at, w, rows, step = 1) => { const lay = (i, j) => put(...at(i, j)); for (let i = 0; i < w; i++) for (let r = 0; r < rows; r++) { const j = step < 0 ? 1 : r; lay(i, j); lay(i + 1, j); lay(i + 1, j + step); lay(i, j); lay(i + 1, j + step); lay(i, j + step); } };
  const [a, b] = ends[0][0] < ends[1][0] ? ends : [ends[1], ends[0]], n = lod > 2 ? 6 : lod > 1 ? 10 : 16;
  const tooth = (i, v) => { const t = (2 * i) / n - 1, c = t < 0 ? a : b, s = 1.08 * Math.abs(t), q = s * s; return [up[0] + (c[0] - up[0]) * s, mix(up[1] + (0.0062) * hs, up[1] - (0.0026 - 0.0014 * t * t) * hs, v) + 0.7 * (c[1] - up[1]) * q, up[2] - 0.0056 * hs + (c[2] - up[2] - 0.0085 * hs) * q - 0.0012 * hs * (1 - v), 0.62 * t, v ? -0.12 : 0.1, 0.8, 1, 0, 0, 5 * t, v]; };
  strip(tooth, n, 1, -1);
  if (lod > 1) return;
  
  const under = (i, v) => { const t = (2 * i) / n - 1, c = t < 0 ? a : b, s = 0.8 * Math.abs(t), q = s * s; return [low[0] + (c[0] - low[0]) * s, low[1] + mix(-0.0095, -0.0012 - 0.0008 * t * t, v) * hs, up[2] - 0.0078 * hs + (c[2] - up[2] - 0.009 * hs) * q - 0.001 * hs * (1 - v), 0.62 * t, 0.15, 0.78, 1, 0, 1, 5.6 * t, 0.62 * v]; };
  strip(under, n, 1);
  
  const W = 6, L = 5, at = (i, j) => { const u = (2 * i) / W - 1, v = j / L, r = Math.sqrt(1 - (1 - Math.min(1, 2.2 * v)) ** 2), x = 0.0155 * u * mix(0.25, 1, r), y = -0.0035 + 0.0065 * Math.sin(Math.PI * Math.min(1, 0.3 + 0.75 * v)) - 0.0045 * u * u - 0.0012 * Math.exp(-((5 * u) ** 2)) - 0.005 * (1 - r), z = -0.0135 - 0.042 * v; return [low[0] + x * hs, low[1] + y * hs, low[2] + z * hs, 0.5 * u, 0.85, 0.5 - 0.5 * v, 0, 1, smooth(0.04, 0.1, low[2] / hs + z), u, v]; };
  strip(at, W, L);
}


export function fanged(put, { kind, size }, up, ends, hs, lod, ahead) {
  const [a, b] = ends[0][0] < ends[1][0] ? ends : [ends[1], ends[0]], mm = hs * 0.001, points = kind === "fangs" || kind === "sharp teeth", sides = lod > 1 ? 4 : 8, T = lod > 1 ? [0, 1] : points ? [0, 0.4, 0.75, 1] : [0, 0.55, 0.9, 1];
  for (const [x0, long, thick] of TEETH[kind]) for (const side of [-1, 1]) {
    const c = side < 0 ? a : b, x = up[0] + side * x0 * mm * Math.min(1, 0.5 + size / 2), q = Math.min(1, Math.abs((x - up[0]) / (c[0] - up[0]))) ** 2, y = up[1] + 0.7 * (c[1] - up[1]) * q, z = up[2] + (c[2] - up[2]) * q, L = long * size * mm, r = thick * Math.sqrt(size) * mm;
    
    const rows = [[x, y + 4.5 * mm, z - 3.5 * mm, r], ...T.map((t) => { const h = y - t * L, w = points ? r * (1 - 0.86 * t ** 1.5) : r * Math.sqrt(1 - (0.94 * Math.max(0, (t - 0.5) / 0.5)) ** 2); return [x - side * (points ? 0.06 * t * L : 0), h, Math.max(z + 0.4 * mm, ahead(x, h) + 0.45 * r * smooth(0, 0.35, t)), w]; })];
    const n = rows.length, at = (i, j) => { const [cx, cy, cz, w] = rows[i], u = (2 * Math.PI * j) / sides, s = i && i < n - 1 ? (rows[i - 1][3] - rows[i + 1][3]) / Math.max(1e-6, rows[i - 1][1] - rows[i + 1][1]) : i ? 1 : 0, k = Math.hypot(1, s); return [cx + Math.sin(u) * w, cy, cz + Math.cos(u) * w * 0.8, Math.sin(u) / k, -s / k, Math.cos(u) / k]; };
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < sides; j++) for (const [p, o] of [[i + 1, j], [i + 1, j + 1], [i, j + 1], [i + 1, j], [i, j + 1], [i, j]]) put(...at(p, o));
    for (let j = 1; j < sides - 1; j++) for (const o of [0, j + 1, j]) { const e = at(n - 1, o); put(e[0], e[1], e[2], 0, -1, 0); }
  }
}

export const mouth = `
fn headMouth(k: Thing, what: vec4f, uv: vec2f, deep: f32) -> vec4f {
  let maw = avatar_face(k, ${F.inside}); let dark = select(vec3f(0.19, 0.046, 0.049), avatarTone(max(maw, 0.0)), maw >= 0.0) * mix(1.0, 0.45, deep);
  // (one whom the guard holds has what they had: a band of one tone)
  if (what.g > 0.5 && what.a < 0.5) { return vec4f(0.78, 0.76, 0.7, 0.0); }
  if (what.g > 0.5) { let wide = fwidth(uv.x); let line = smoothstep(0.86, 1.0, 2.0 * abs(fract(uv.x) - 0.5)) * (1.0 - smoothstep(0.08, 0.3, wide)); return vec4f(vec3f(0.59, 0.55, 0.49) * (1.0 - 0.28 * line) * mix(0.36, 1.0, smoothstep(0.1, 0.85, uv.y)) * (1.0 - 0.84 * smoothstep(1.6, 4.4, abs(uv.x))), 0.0); }
  if (what.b > 0.5) { return vec4f(mix(vec3f(0.5, 0.085, 0.1), dark, 0.6 * deep), 1.0); }
  return vec4f(dark, 1.0);
}
`;

;$run.rule=2;$module("avatar/mouth.js",$m,{});
