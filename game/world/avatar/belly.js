import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./belly.js";$run.rule=3;

import { clamp, smooth, heavyOf, held, plainlyGrown } from "./person.js";
import { builtOf } from "./built.js";
const NAVEL = 1.05; 
const bell = (d, s) => { const q = d / s; return q > 4 || q < -4 ? 0 : Math.exp(-0.5 * q * q); };


export function bellied(P, small, bare) {
  if (held(P) || !plainlyGrown(P.raw ?? {}) || P.beast || P.skin.matter !== "skin" || P.hide.includes("trunk")) return null;
  const B = P.body, built = builtOf(P) !== null, w = built ? 0 : 1, f = heavyOf(P), m = clamp(w ? ((B.muscle ?? 0) - 0.3) / 0.7 : B.muscle ?? 0) * (1 - f) * (1 - 0.3 * w), slim = clamp((1 - (B.bulk ?? 1)) / 0.15) * (1 - f), soft = (1 - f) * (1 - m), lean = soft * (1 - f);
  const yn = P.hers?.figure?.navel ?? (built ? NAVEL : 1.071 + 0.006 * f), where = bare(yn); if (where === null) return null; const low = Math.max(0.945, where.low), high = Math.min(1.185, where.high);
   const smooth9 = w * (1 - f) * (1 - m), a = 0.0055 + 0.0011 * smooth9 + (0.0095 - 0.0035 * w) * f, b = 0.0098 - (0.003 - 0.001 * w) * f, deep = 0.0065 - 0.0018 * smooth9 + (0.0035 + 0.003 * w) * f, rows = [0.006, 0.05, 0.094], crease = (x, y) => y - (yn + 0.034 - 1.2 * x * x);
  
  const cup = (x, y) => { const v = (y - yn) / b; if (v > 1 || v < -1) return 0; const r2 = (x / (a * (1 - (0.22 + 0.11 * smooth9) * clamp(-v)))) ** 2 + v * v; return r2 < 1 ? (1 - r2) ** (1.5 + 0.6 * f) * (0.72 + 0.28 * clamp(0.5 + v)) : 0; };
  
  const hollow = (ax, y) => bell(ax - 0.056 - 0.1 * (y - yn), 0.021) * smooth(yn - 0.07, yn + 0.02, y) * smooth(yn + 0.1, yn + 0.05, y), groin = (ax, y) => bell(y - 0.972 - 0.8 * (ax - 0.085), 0.024) * smooth(0.035, 0.06, ax) * smooth(0.125, 0.1, ax);
  const at = (x, y) => {
    if (y < low || y > high) return 0; const ax = Math.abs(x), edge = smooth(low, low + 0.02, y) * smooth(high, high - 0.026, y);
    const beside = 0.05 - 0.004 * w + 0.1 * Math.max(0, y - 1); let v = -deep * cup(x, y) + (0.0007 - 0.0003 * smooth9) * (1 - f) * bell(x, 0.006) * bell(y - yn - 1.25 * b, 0.0032);
    v += (0.003 - 0.0003 * smooth9) * soft * bell(y - yn + 0.026, 0.036) * bell(x, 0.054) - (0.002 * soft + 0.0012 * m + (0.0075 - 0.0025 * w) * f) * bell(Math.hypot((1 - 0.3 * (1 - w) * f) * x, 1.1 * (y - yn)), 0.015 + 0.012 * f);
    v -= (0.0024 * soft + 0.0036 * m + 0.0008 * slim) * (1 - 0.24 * smooth9) * bell(x, 0.0085 + 0.002 * smooth9) * (smooth(yn, yn + 0.035, y) + 0.4 * smooth(yn - 0.01, yn - 0.026, y) * smooth(0.955, 0.985, y));
    v -= (1 - smooth9) * (0.0019 * lean + 0.001 * slim + 0.0038 * m) * bell(ax - beside, 0.011) * smooth(0.96, 1, y); if (smooth9 > 0) v -= smooth9 * (0.0042 * hollow(ax, y) + 0.003 * groin(ax, y) - 0.0023 * bell(ax - 0.1, 0.031) * bell(y - 0.992, 0.034));
    v -= (1 - smooth9) * (0.0015 * lean + 0.0018 * slim + 0.0022 * m) * bell(y - (1.178 - 1.15 * ax), 0.012) * smooth(0.012, 0.04, ax) * smooth(0.125, 0.1, ax);
    if (m > 0) { const on = smooth(beside + 0.004, beside - 0.012, ax); v += 0.0018 * m * on * smooth(0.004, 0.02, ax); if (on > 0) for (const row of rows) v -= 0.0034 * m * bell(y - (yn + row + 0.1 * ax), 0.0065) * on * smooth(0.002, 0.012, ax); v -= 0.0026 * m * (1 - 0.5 * w) * bell(y - 1 - 0.9 * (ax - 0.075), 0.01) * smooth(0.045, 0.07, ax) * smooth(0.13, 0.11, ax); }
    
    if (f > 0) v -= 0.0042 * f * bell(crease(x, y), 0.009) * smooth(0.15, 0.03, ax);
     return v * edge - smooth9 * deep * cup(x, y) * (smooth(low, low + 0.006, y) - edge);
  };
  
  const stands = (x, y) => { if (y < low || y > high) return 0; return f * (0.006 * smooth(low, low + 0.009, y) * bell(y - low - 0.015, 0.012) * smooth(0.19, 0.08, Math.abs(x))); };
  
  const gives = built ? f : f + 0.22 * soft, folds = (x, y) => { if (y < low || y > high) return 0; const c = crease(x, y), ax = Math.abs(x); return smooth(low - 0.008, low + 0.03, y) * smooth(high, high - 0.02, y) * ((built ? -0.0015 * soft * bell(c, 0.018) * smooth(0.11, 0.03, ax) : 0) + gives * smooth(0.2, 0.1, ax) * (-0.017 * bell(c, 0.01) + 0.012 * bell(c - 0.025, 0.016) + 0.042 * bell(y - Math.max(low + 0.02, yn - 0.012), 0.02))); };
  const E = 0.0035, far = small ? 2 : 1, kept = new Map(), on = (x, y) => { const key = Math.round((x + 1) * 1e5) * 4e5 + Math.round(y * 1e5); let r = kept.get(key); if (r === undefined) { const o = at(x, y), l = at(x - E, y), q = at(x + E, y), u = at(x, y + E), d = at(x, y - E), k = cup(x, y) ** (0.8 - 0.16 * smooth9),  light = 1 - (smooth9 > 0 ?  0.67 * smooth9 * k + 0.45 * smooth9 * (1 - k) * bell(x, a) * bell(y - yn - b / 2, b / 2) + smooth9 * smooth(low, low + 0.02, y) * smooth(high, high - 0.026, y) * (0.18 * bell(x, 0.0085) * smooth(yn, yn + 0.034, y) + 0.145 * hollow(Math.abs(x), y) + 0.07 * groin(Math.abs(x), y)) : 0) - (0.75 - 0.38 * m * (1 - (k > 0))) * (1 - smooth9 * (k > 0 ? 0.72 : 1)) * clamp((l + q + u + d - 4 * o) / (130 * E * E)) - 0.3 * f * smooth(low + 0.018, low + 0.005, y) * smooth(0.17, 0.05, Math.abs(x)), t = 1 - 0.22 * (1 - light) + (0.2 - 0.2 * f) * (1 - 0.68 * smooth9) * bell(x, 0.7 * a) * bell(y - yn + 1.2 * b, 0.0026); kept.set(key, (r = { out: o + stands(x, y), across: (q - l + stands(x + E, y) - stands(x - E, y)) / (2 * E), up: (u - d + stands(x, y + E) - stands(x, y - E)) / (2 * E), light, dims: [0.46, 0.56, 0.56].map((s) => t - s * (1 - smooth9) * k) })); } return r; };
  const bends = new Map(), sits = (x, y) => { const key = Math.round((x + 1) * 1e5) * 4e5 + Math.round(y * 1e5); let r = bends.get(key); if (r === undefined) bends.set(key, (r = [folds(x, y),  Math.max(-0.5, Math.min(0.5, (folds(x, y + 0.002) - folds(x, y - 0.002)) / 0.004))])); return r; };
  const turns = (p, q) => !small && gives > 0.3 && Math.abs(p[0]) < 0.2 && Math.abs(sits((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)[1] - (sits(p[0], p[1])[1] + sits(q[0], q[1])[1]) / 2) > 0.16;
  return { built, navel: yn, low, dent: where.dent, on, sits, bends: turns, lies: (p) => p[2] > -0.02 && p[1] > low && p[1] < high,  side: (p) => smooth(-0.02, 0.03, p[2]),
    fine: (p, q, long) => { const x = (p[0] + q[0]) / 2, y = (p[1] + q[1]) / 2, d = Math.hypot(x, y - yn); if (d < 0.02) return long > far * (d < 0.4 * a + b ? 0.0036 - 0.0012 * smooth9 : 0.0072); if (!(long > far * 0.0055)) return false; if (turns(p, q)) return true; if (!(long > far * 0.009)) return false;  const half9 = 1 - 0.75 * smooth9, A = on(p[0], p[1]), B = on(q[0], q[1]), C = on(x, y); return Math.abs(C.across - (A.across + B.across) / 2) > 0.06 * far * half9 || Math.abs(C.up - (A.up + B.up) / 2) > 0.08 * far * half9 || Math.abs(C.light - (A.light + B.light) / 2) > 0.06 * far * half9; } };
}

;$run.rule=2;$module("avatar/belly.js",$m,{});
