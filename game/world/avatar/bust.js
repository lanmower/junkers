import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./bust.js";$run.rule=3;

import { mix, smooth } from "./person.js";
import { LOW, gridded } from "./chestground.js";

const FAR = [0.007, 0.014, 0.022, 0.034, 0.05, 0.072], WAYS = [[0, 1, 1], [0.707, 0.707, 0.9], [-0.707, 0.707, 0.9], [1, 0, 0.75], [-1, 0, 0.75], [0.707, -0.707, 0.4], [-0.707, -0.707, 0.4], [0, -1, 0.25]], ALL = WAYS.reduce((t, w) => t + w[2], 0);

function openAt(zAt) { const Z = gridded(zAt); return gridded((x, y) => { const h = Z(x, y); let shut = 0; for (let k = 0; k < WAYS.length; k++) { const a = WAYS[k][0], b = WAYS[k][1], w = WAYS[k][2]; let t = 0; for (let e = 0; e < FAR.length; e++) { const r = FAR[e]; t = Math.max(t, (Z(x + a * r, y + b * r) - h) / r); } shut += (w * t) / Math.sqrt(1 + t * t); } return 1 - shut / ALL; }); }

const bends = (A, B, C, far) => { const turn = (k) => Math.abs(A.n[k] - B.n[k]) > 0.3 * far || Math.abs(C.n[k] - (A.n[k] + B.n[k]) / 2) > 0.06 * far; return turn(0) || turn(1) || Math.abs(C.light - (A.light + B.light) / 2) > 0.05 * far; };

const UNDER = 0.012, SHORT = 0.0055, kept = (tell) => { const had = new Map(); return (x, y) => { const key = Math.round((x + 1) * 1e5) * 4e5 + Math.round(y * 1e5); let r = had.get(key); if (r === undefined) had.set(key, (r = tell(x, y))); return r; }; };

export function baredOf({ zAt: hersAt, ownsAt, F, ring }, netAt, S, far) {
  const zAt = gridded((x, y) => mix(netAt(x, y), hersAt(x, y), smooth(0.3, 0.6, ownsAt(x, y))));
  const E = 0.006, sky = openAt(zAt), at = kept((x, y) => { const a = (zAt(x + E, y) - zAt(x - E, y)) / (2 * E), u = (zAt(x, y + E) - zAt(x, y - E)) / (2 * E), l = Math.hypot(a, u, 1); return { z: zAt(x, y), n: [-a / l, -u / l, 1 / l], light: sky(x, y), own: smooth(0.34, 0.87, ownsAt(x, y)) * (ring ? smooth(0.143, 0.089, Math.abs(x)) * smooth(F.top + 0.005, F.up + 0.066, y) : 1) * smooth(F.fold - 0.055, F.fold - 0.02, y) }; });
  return { lies: (s) => s[2] > 0.03 && s[1] > LOW - 0.02 && s[1] < F.rim + 0.023 && Math.abs(s[0]) < 0.16,
    fine: (a, b, long) => long > far * SHORT && bends(at(a[0], a[1]), at(b[0], b[1]), at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), far),
    laid: (c) => { const g = at(c.s[0], c.s[1]),  k = g.own * smooth(0.022, 0.006, Math.abs(g.z - c.s[2])) * smooth(0.03, 0.06, c.s[2]),  far = Math.max(c.far ?? 0, UNDER * smooth(0.9, 0, c.o)); if (!(k > 0)) return far > (c.far ?? 0) ? { ...c, far, ao: 1 } : null; const n = [g.n[0] / S[0], g.n[1] / S[1], g.n[2] / S[2]], l = Math.hypot(...n), m = c.n.map((v, e) => mix(v, n[e] / l, k)), q = Math.hypot(...m); return { ...c, far, p: [c.p[0], c.p[1], c.p[2] + (g.z - c.s[2]) * k * S[2]], n: m.map((v) => v / q), ao: 1 - (0.76 * (1 - Math.exp(-4 * (1 - g.light)))) * k }; } };
}

export function cutOver(R, S, far) {
  const zOf = (x, y) => { let z = 0.14; for (let k = 0; k < 4; k++) { const r = R(y, x, z); z = Math.sqrt(Math.max(1e-4, r * r - x * x)); } return z; }, sky = openAt(zOf), much = (q) => smooth(1.1, 1.14, q[1]) * smooth(1.365, 1.335, q[1]) * smooth(0.01, 0.05, q[2]), Y = 0.006, A = 0.05, SA = Math.sin(A), CA = Math.cos(A);
  const once = new Map(), tell = (q) => { let g = once.get(q); if (g === undefined) once.set(q, (g = told(q))); return g; }, told = (q) => { const r = Math.hypot(q[0], q[2]) || 1e-6, X = q[0] / r, Z = q[2] / r, y = q[1], o = R(y, X, Z), dy = (R(y + Y, X, Z) - R(y - Y, X, Z)) / (2 * Y), da = (R(y, X * CA + Z * SA, Z * CA - X * SA) - R(y, X * CA - Z * SA, Z * CA + X * SA)) / (2 * SA * o), a = X - da * Z, b = -dy, c = Z + da * X, l = Math.hypot(a, b, c); return { n: [a / l, b / l, c / l], light:  q[2] > 0.01 ? 1 - 0.4 * (1 - sky(q[0], y)) : 1 }; };
  return { much, tell, out: (q, more) => R(q[1], q[0], q[2]) + more,
    faces: (n0, g, k) => { const n = [g.n[0] / S[0], g.n[1] / S[1], g.n[2] / S[2]], l = Math.hypot(...n), m = [0, 1, 2].map((e) => mix(n0[e], n[e] / l, k)), q = Math.hypot(...m); return m.map((v) => v / q); },
    fine: (a, b) => { if (!(much(a) > 0.05 && much(b) > 0.05)) return false; const long = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); if (!(long > far * 1.2 * SHORT)) return false; return bends(tell(a), tell(b), told([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]), far); } };
}

;$run.rule=2;$module("avatar/bust.js",$m,{});
