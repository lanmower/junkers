import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./features.js";$run.rule=3;
import { STD, EAR_Y, noseOf } from "./person.js";
import { ballAt, formOf, roomOf, smin } from "./forms.js";

export { neckOf } from "./neckform.js";

export const jawOf = (H) => 0.8 + 0.4 * H.jaw, cheekOf = (H) => 0.018 + 0.014 * H.cheeks, chinOf = (H) => [0.014 + 0.012 * H.chin, 0.02 + 0.01 * H.chin], earOf = (H) => 0.5 + 0.6 * H.ears, browOf = (H) => 0.012 * (0.6 + H.brow);
export const NECK = { a: [0, 1.36, -0.012], b: [0, 1.5, -0.008], ra: 0.046, rb: 0.043 }, SKULL = [0.094, 0.098, 0.106];   

const TIP = [0.0125, 0.0098, 0.0105], chinAt = (H) => [0, -0.094 * H.long, 0.05], tipAt = (H) => [0, -0.037, 0.109 + 0.008 * H.nose];
export const chinLow = (H) => chinAt(H)[1] - chinOf(H)[0], noseLow = (H) => tipAt(H)[1] - TIP[1] * noseOf(H);

const HEADMELT = 0.03;


export function headShapes(H) {
  const C = STD.headCentre, turn = [0, 0, 0], at = (x, y, z) => [C[0] + x, C[1] + y, C[2] + z], ball = (p, r, fine = false) => ({ shape: "ball", at: p, r, turn, fine }), both = (f) => [1, -1].map(f);
  return [ball(at(0, 0.02, -0.01), [SKULL[0] * H.wide, SKULL[1] * H.long, SKULL[2]]), { shape: "box", at: at(0, -0.022 * H.long, 0.056), size: [0.056 * H.wide * (0.9 + 0.2 * H.jaw), 0.066 * H.long, 0.036], round: 0.03, turn, fine: false },
    ...both((s) => ball(at(s * 0.042 * H.wide * jawOf(H), -0.066 * H.long, 0.004), [0.02 + 0.012 * H.jaw, 0.026, 0.03])), ...both((s) => ball(at(s * 0.044 * H.wide, -0.04, 0.064), [cheekOf(H), 0.018 + 0.012 * H.cheeks, 0.02 + 0.012 * H.cheeks])), ball(at(...chinAt(H)), [0.02 + 0.01 * H.jaw, ...chinOf(H)]),
    ...(H.nose > 0.02 ? [ball(at(0, -0.027, 0.104 + 0.007 * H.nose), [0.0105, 0.019, 0.012].map((r) => r * noseOf(H)), true), ball(at(...tipAt(H)), TIP.map((r) => r * noseOf(H)), true)] : []),
    ...(H.ears > 0.02 ? both((s) => ball(at(s * (0.09 * H.wide + 0.002), EAR_Y, -0.01), [0.009 + 0.004 * H.ears, 0.03 * earOf(H), 0.019 * earOf(H)], true)) : []),
    ...(H.ears > 0.02 && H.point > 0.05 ? both((s) => ({ shape: "cone", at: at(s * (0.096 * H.wide + 0.006), 0.005, -0.012), to: at(s * (0.096 * H.wide + 0.02 + 0.05 * H.point), 0.03 + 0.07 * H.point, -0.03), r: [0.014, 0.004], turn, fine: true })) : []),
    ...(H.brow > 0.02 ? [ball(at(0, 0.03, 0.09), [0.058, 0.011, browOf(H)], true)] : [])];
}

function round(shapes) {
  const L = shapes.map((s) => { const F = s.shape === "cone" ? formOf(s) : null, r = s.shape === "ball" ? s.r : s.size, e = Math.max(...(F ? [0] : r)), room = F ? roomOf(s, F) : null, at = F ? room.lo.map((v, i) => (v + room.hi[i]) / 2) : s.at; return { F, box: s.shape === "box", x: at[0], y: at[1], z: at[2], r, far: F ? Math.hypot(...room.lo.map((v, i) => room.hi[i] - v)) / 2 : s.shape === "box" ? Math.hypot(...r) : e, soft: s.round ?? 0 }; });
  return (p) => { let best = 1e9; for (let i = 0; i < L.length; i++) {
    const o = L[i], x = p[0] - o.x, y = p[1] - o.y, z = p[2] - o.z, w = Math.max(best, 0) + HEADMELT + o.far; if (x * x + y * y + z * z > w * w) continue; let e;
    if (o.F) e = o.F.d(p); else if (o.box) { const a = Math.abs(x) - o.r[0] + o.soft, b = Math.abs(y) - o.r[1] + o.soft, c = Math.abs(z) - o.r[2] + o.soft, a0 = a > 0 ? a : 0, b0 = b > 0 ? b : 0, c0 = c > 0 ? c : 0; e = Math.sqrt(a0 * a0 + b0 * b0 + c0 * c0) + Math.min(Math.max(a, b, c), 0) - o.soft; } else e = ballAt(x, y, z, o.r);
    best = smin(best, e, HEADMELT); } return best; };
}

const pointed = (s) => s.shape === "cone";
export const headEars = (H) => headShapes(H).filter(pointed);

export const headCore = (H, all = false) => round(headShapes(H).filter((s) => all || !s.fine));


const ROUND = 0.2, FOOT = 1e-4;

export function outOf(H) {
  const C = STD.headCentre, d = round(headShapes(H).filter((s) => !pointed(s))), q = [0, 0, 0];
  return (w) => { const f = (t) => { q[0] = C[0] + w[0] * t; q[1] = C[1] + w[1] * t; q[2] = C[2] + w[2] * t; return d(q); };
    let far = ROUND, near = 0, t = far, e0 = f(t); for (let k = 0; k < 24 && far - near > FOOT && !(Math.abs(e0) < FOOT); k++) { if (e0 > 0) far = t; else near = t; t -= e0; if (!(t > near && t < far)) t = (near + far) / 2; e0 = f(t); }
    const p = [C[0] + w[0] * t, C[1] + w[1] * t, C[2] + w[2] * t], h = 1e-3, g = [0, 1, 2].map((k) => { q[0] = p[0]; q[1] = p[1]; q[2] = p[2]; q[k] += h; return d(q) - e0; }), m = Math.hypot(...g) || 1; return [p[0], p[1], p[2], g[0] / m, g[1] / m, g[2] / m]; };
}
export function headNet(H, edge) {
  const out = outOf(H), N = Math.round(0.314 / edge), kept = new Map(), at = (x, y, z) => {
    const key = ((x + N) * (2 * N + 1) + y + N) * (2 * N + 1) + z + N; let r = kept.get(key); if (r !== undefined) return r; if (x < 0) { const o = at(-x, y, z); kept.set(key, (r = [-o[0], o[1], o[2], -o[3], o[4], o[5]])); return r; }
    
    const ways = [x, y, z].map((v) => Math.tan((v / N) * (Math.PI / 4))), l = Math.hypot(...ways), r1 = out(ways.map((v) => v / l)); kept.set(key, r1); return r1;
  };
  const n = 12 * N * N, P = new Float32Array(n * 9), ways = new Float32Array(n * 9); let c = 0;
  for (let k = 0; k < 3; k++) for (const s of [1, -1]) for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const u = (a, b) => { const v = [0, 0, 0]; v[k] = s * N; v[(k + 1) % 3] = 2 * a - N; v[(k + 2) % 3] = 2 * b - N; return at(v[0], v[1], v[2]); }, A = u(i, j), B = u(i + 1, j), D = u(i, j + 1), E = u(i + 1, j + 1);
    for (const r of s > 0 ? [A, B, E, A, E, D] : [A, E, B, A, D, E]) { for (let e = 0; e < 3; e++) { P[c + e] = r[e]; ways[c + e] = r[3 + e]; } c += 3; }
  }
  return { n, P, N: ways, E: new Float32Array(n * 3), U: new Float32Array(n * 6), A: new Float32Array(n * 3).fill(1) };
}

;$run.rule=2;$module("avatar/features.js",$m,{});
