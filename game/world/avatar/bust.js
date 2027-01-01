import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./bust.js";$run.rule=3;

import { mix, smooth } from "./person.js";
import { LOW, gridded } from "./chestground.js";

const FAR = [0.007, 0.014, 0.022, 0.034, 0.05, 0.072], WAYS = [[0, 1, 1], [0.707, 0.707, 0.9], [-0.707, 0.707, 0.9], [1, 0, 0.75], [-1, 0, 0.75], [0.707, -0.707, 0.4], [-0.707, -0.707, 0.4], [0, -1, 0.25]], ALL = WAYS.reduce((t, w) => t + w[2], 0);

function openAt(zAt) {
  const Z = gridded(zAt), step = 0.006;
  return gridded((x, y) => {
    const h = Z(x, y), dx = (Z(x + step, y) - Z(x - step, y)) / (2 * step);
    const dy = (Z(x, y + step) - Z(x, y - step)) / (2 * step);
    let shut = 0;
    for (const [a, b, w] of WAYS) {
      
      
      const tangent = a * dx + b * dy;
      let high = tangent;
      for (const r of FAR) high = Math.max(high, (Z(x + a * r, y + b * r) - h) / r);
      shut += w * (1 + high * tangent < 0 ? 1 :
        (high - tangent) ** 2 / ((1 + tangent * tangent) * (1 + high * high)));
    }
    return 1 - shut / ALL;
  });
}

const bends = (A, B, C, far) => { const turn = (k) => Math.abs(A.n[k] - B.n[k]) > 0.3 * far || Math.abs(C.n[k] - (A.n[k] + B.n[k]) / 2) > 0.06 * far; return turn(0) || turn(1) || turn(2) || Math.abs(C.light - (A.light + B.light) / 2) > 0.05 * far || Math.hypot(C.fall - (A.fall + B.fall) / 2, C.z - (A.z + B.z) / 2) > 0.00065 * far; };

const SHORT = 0.0055, kept = (tell) => { const had = new Map(); return (x, y) => { const key = Math.round((x + 1) * 1e5) * 4e5 + Math.round(y * 1e5); let r = had.get(key); if (r === undefined) had.set(key, (r = tell(x, y))); return r; }; };

export function baredOf({ zAt: hersAt, ownsAt, F, ring, lower }, netAt, S, far, roll) {
  const zAt = gridded((x, y) => mix(netAt(x, y), hersAt(x, y), smooth(0.3, 0.6, ownsAt(x, y))));
  const E = 0.006, sky = openAt(zAt), at = kept((x, y) => { const a = (zAt(x + E, y) - zAt(x - E, y)) / (2 * E), u = (zAt(x, y + E) - zAt(x, y - E)) / (2 * E), l = Math.hypot(a, u, 1); const z = zAt(x, y);
    
    
    const own = smooth(0.34, 0.87, ownsAt(x, y)) * (ring ? smooth(0.143, 0.089, Math.abs(x)) * smooth(F.top + 0.005, F.up + 0.066, y) : smooth(0.157, 0.105, Math.abs(x))) * smooth(F.bellyTop, F.fold, y);
    return { z, fall: lower(x, y, z), n: [-a / l, -u / l, 1 / l], light: mix(1, sky(x, y), own), own }; });
  const level = y => y > LOW - 0.02 && y < F.rim + 0.023;
  return { level,
    lies: s => level(s[1]) && Math.abs(s[0]) < 0.16 && (s[2] > 0.03 || roll?.(...s) > 0),
    fine(a, b, long) {
      if (long <= far * SHORT * 0.6) return false;
      const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2;
      if (long > far * SHORT && bends(at(a[0], a[1]), at(b[0], b[1]), at(x, y), far)) return true;
      if (!roll) return false;
      const u = roll(...a), v = roll(...b), w = roll(x, y, (a[2] + b[2]) / 2);
      
      return Math.abs(w - (u + v) / 2) > far * 0.035 || Math.abs(u - v) > far * 0.27;
    },
    laid(c) {
      
      const [x, y, z] = c.s, g = at(x, y);
      const front = smooth(0.022, 0.006, Math.abs(g.z - z)) * smooth(0.03, 0.06, z);
      const k = g.own * front, dip = roll?.(x, y, z) ?? 0;
      if (!(k > 0 || dip > 0)) return null;
      const n = [g.n[0] / S[0], g.n[1] / S[1], g.n[2] / S[2]], l = Math.hypot(...n);
      const m = c.n.map((v, e) => mix(v, n[e] / l, k)), depth = -Math.sign(x) * S[0] * 0.005;
      if (dip > 0) {
        
        
        const t = 0.001, d = depth / (2 * t);
        m[0] /= 1 + d / S[0] * (roll(x + t, y, z) - roll(x - t, y, z));
        m[1] -= m[0] * d / S[1] * (roll(x, y + t, z) - roll(x, y - t, z));
        m[2] -= m[0] * d / S[2] * (roll(x, y, z + t) - roll(x, y, z - t));
      }
      const q = Math.hypot(...m);
      return { ...c, p: [c.p[0] + depth * dip, c.p[1], c.p[2] + (g.z - z) * k * S[2]],
        n: m.map(v => v / q), ao: mix(1, g.light, front) * (1 - 0.7 * dip) };
    } };
}

export function cutOver(R, S, far, lower) {
  const zOf = (x, y) => { let z = 0.14; for (let k = 0; k < 4; k++) { const r = R(y, x, z); z = Math.sqrt(Math.max(1e-4, r * r - x * x)); } return z; }, sky = openAt(zOf), much = (q) => smooth(1.1, 1.14, q[1]) * smooth(1.365, 1.335, q[1]) * smooth(0.01, 0.05, q[2]), Y = 0.006, A = 0.05, SA = Math.sin(A), CA = Math.cos(A);
  const once = new Map(), tell = (q) => { let g = once.get(q); if (g === undefined) once.set(q, (g = told(q))); return g; }, told = (q) => { const r = Math.hypot(q[0], q[2]) || 1e-6, X = q[0] / r, Z = q[2] / r, y = q[1], o = R(y, X, Z), dy = (R(y + Y, X, Z) - R(y - Y, X, Z)) / (2 * Y), da = (R(y, X * CA + Z * SA, Z * CA - X * SA) - R(y, X * CA - Z * SA, Z * CA + X * SA)) / (2 * SA * o), a = X - da * Z, b = -dy, c = Z + da * X, l = Math.hypot(a, b, c); return { n: [a / l, b / l, c / l], z: Z * o, fall: lower(X * o, y, Z * o), light:  q[2] > 0.01 ? 1 - 0.4 * (1 - sky(q[0], y)) : 1 }; };
  return { much, tell, out: (q, more) => R(q[1], q[0], q[2]) + more,
    faces: (n0, g, k) => { const n = [g.n[0] / S[0], g.n[1] / S[1], g.n[2] / S[2]], l = Math.hypot(...n), m = [0, 1, 2].map((e) => mix(n0[e], n[e] / l, k)), q = Math.hypot(...m); return m.map((v) => v / q); },
    fine: (a, b) => { if (!(much(a) > 0.05 && much(b) > 0.05)) return false; const long = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); if (!(long > far * 1.2 * SHORT)) return false; return bends(tell(a), tell(b), told([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]), far); } };
}

;$run.rule=2;$module("avatar/bust.js",$m,{});
