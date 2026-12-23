import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./legs.js";$run.rule=3;

import { clamp, heavyOf, legSaid, mix, smooth } from "./person.js";
import { laps, sided } from "./laps.js";
import { SLIM } from "./slim.js";
import { fy, hung } from "./hangs.js";
import { figureOf } from "./hers.js";
import { builtOf } from "./built.js";

const YS = [0.8, 0.765, 0.73, 0.695, 0.66, 0.625, 0.59, 0.555, 0.515, 0.48, 0.44, 0.4, 0.36, 0.3, 0.24, 0.18, 0.13];

const HERS = [1, 0.985, 0.955, 0.915, 0.862, 0.8, 0.732, 0.66, 0.588, 0.572, 0.598, 0.613, 0.588, 0.5, 0.41, 0.342, 0.308];

export const hersAt = (P, j) => mix(HERS[j], figureOf(P).round[j], P.hers ? P.hers.much * (1 - 0.35 * heavyOf(P)) : 0);

const TAKES = [0.18, 0.185, 0.18, 0.17, 0.155, 0.14, 0.12, 0.1, 0.08, 0.075, 0.075, 0.07, 0.06, 0.045, 0.03, 0.02, 0.01];

export const takes = (y) => at(TAKES, y), toHip = (y) => 1 - smooth(0.86, 1.06, y);
const byXY = (a, b) => a[0] - b[0] || a[1] - b[1]; function half(q) { const h = []; for (const c of q) { while (h.length > 1 && (h[h.length - 1][0] - h[h.length - 2][0]) * (c[1] - h[h.length - 2][1]) <= (h[h.length - 1][1] - h[h.length - 2][1]) * (c[0] - h[h.length - 2][0])) h.pop(); h.push(c); } h.pop(); return h; } function round(p) { p.sort(byXY); const h = half(p).concat(half(p.reverse())); let s = 0; h.forEach((c, i) => { const d = h[(i + 1) % h.length]; s += Math.hypot(d[0] - c[0], d[1] - c[1]); }); return s; }

const slope = (row, j, k) => (row[k] - row[j]) / (YS[j] - YS[k]);
function at(row, y) { let i = 1; while (i < YS.length - 1 && y < YS[i]) i++; const t = clamp((YS[i - 1] - y) / (YS[i - 1] - YS[i])), a = row[i - 1], b = row[i], d0 = i > 1 ? (slope(row, i - 2, i - 1) + slope(row, i - 1, i)) / 2 : slope(row, 0, 1), d1 = i < YS.length - 1 ? (slope(row, i - 1, i) + slope(row, i, i + 1)) / 2 : slope(row, i - 1, i), l = YS[i - 1] - YS[i], u = t * t, v = u * t; return (2 * v - 3 * u + 1) * a + (v - 2 * u + t) * l * d0 + (3 * u - 2 * v) * b + (v - u) * l * d1; }



function crossed(e, z, cuts, std, q) { for (; e < z; e++) { const a = q[e] * 3, b = q[(e & ~3) + ((e + 1) & 3)] * 3, ya = std[a + 1], yb = std[b + 1]; if (std[a] <= 0 || std[b] <= 0 || std[a] > 0.3 || std[b] > 0.3 || (ya > 0.81 && yb > 0.81) || (ya < 0.12 && yb < 0.12)) continue; for (let j = 0; j < YS.length; j++) if (ya > YS[j] !== yb > YS[j]) { const t = (YS[j] - ya) / (yb - ya); cuts[j].push([std[a] + (std[b] - std[a]) * t, std[a + 2] + (std[b + 2] - std[a + 2]) * t]); } } }
function eased(std, to, next, p, i, m, gm) { let x = 0, y = 0, z = 0; for (let j = i * 8, e = j + m; j < e; j++) { const a = to[j] * 3; x += std[a]; y += std[a + 1]; z += std[a + 2]; } const o = i * 3, x0 = std[o], y0 = std[o + 1], z0 = std[o + 2]; next[p] = x0 + (m ? gm * (x / m - x0) : 0); next[p + 1] = y0 + (m ? gm * (y / m - y0) : 0); next[p + 2] = z0 + (m ? gm * (z / m - z0) : 0); }

function easing(std, to, next, is, c, much, g) { for (let k = 0; k < is.length; k++) { const i = is[k]; eased(std, to, next, k * 3, i, c[i], g * much[i]); } for (let k = 0; k < is.length; k++) { const o = is[k] * 3, p = k * 3; std[o] = next[p]; std[o + 1] = next[p + 1]; std[o + 2] = next[p + 2]; } }

export const fuller = (P, j, fill) => fill + (1 + fill) * TAKES[j] * legSaid(P) - (builtOf(P) ? 0 : SLIM[j] * heavyOf(P) * (0.5 + 0.35 * (P.hers?.much ?? 0)));


function filled(i, e, std, K, more, [mx, mz, rim], share, T, hem) { for (; i < e; i++) {
  const o = i * 3, y = std[o + 1], s = std[o] < 0 ? -1 : 1, x = std[o] * s, z = std[o + 2]; if (y < 0.1 || y > (T > 0 ? 1.06 : 0.98) || x > 0.3) continue;
  
  const k = at(K, Math.min(y, 0.8)) * smooth(0.1, 0.13, y), dx = x - at(mx, Math.min(y, 0.8)), dz = z - at(mz, Math.min(y, 0.8)), r2 = dx * dx + dz * dz; if (r2 < 1e-8) continue;
  const out = dx > 0 ? (dx * dx) / r2 : 0, inn = dx < 0 ? (dx * dx) / r2 : 0, front = dz > 0 ? (dz * dz) / r2 : 0, back = dz < 0 ? (dz * dz) / r2 : 0;
  const g = out * at(more, Math.min(y, 0.8)) * (toHip(y) * Math.max(1, (rim * smooth(0.8, 0.88, y)) / Math.sqrt(r2)) - 1 + smooth(0.75, 0.97, y)) + k * (out * (1 - smooth(0.75, 0.97, y)) + inn * (1 - smooth(0.8, 0.838, y)) + front * (1 - smooth(0.78, 0.9, y)) + back * (1 - smooth(0.76, 0.85, y))), sweep = 0.005 * share * out * Math.exp(-(((y - 0.72) / 0.085) ** 2));
  let x1 = x + dx * (g - k * inn * 0.5 * (1 - smooth(0.54, 0.74, y))) + sweep * Math.sqrt(out);
  
  
  if (dx < 0 && x1 > 0) x1 += (0.004 + Math.sqrt(r2) + dx - x1) * smooth(0, 0.004, x1) * 0.85 * share * clamp(1 + 3 * T) * Math.exp(-(((y - 0.815) / 0.035) ** 2)) * smooth(0.055, 0.025, x1) * inn;
  if (x1 < 0.04 && y < 0.83) { const e = 0.0025, m = 0.0035 + 0.0185 * smooth(hem - 0.02, hem + 0.06, y), near = m + e * Math.log(1 + Math.exp((x1 - m) / e)); x1 += (near - x1) * (1 - smooth(0.8, 0.83, y)); }
  std[o] = s * x1; std[o + 2] = z + dz * g;
} }

function sidesOf(i, e, std, much, mx, mz, [fore, behind, outer, inner]) { for (; i < e; i++) { const o = i * 3, y = std[o + 1], s = std[o] < 0 ? -1 : 1, x = std[o] * s; if (y < 0.1 || y > 0.8 || x > 0.3) continue; const dx = x - at(mx, y), dz = std[o + 2] - at(mz, y), g = much * smooth(0.1, 0.13, y) * smooth(0.8, 0.74, y); std[o] = s * (x + dx * g * (at(dx > 0 ? outer : inner, y) - 1)); std[o + 2] += dz * g * (at(dz > 0 ? fore : behind, y) - 1); } }
function eases(i, e, std, much, is, more, low, high) { for (; i < e; i++) { const o = i * 3, x = Math.abs(std[o]), y = std[o + 1], z = std[o + 2]; if (y < low || y > high || x > 0.34 || (y > 0.94 && x > 0.28)) continue; const leg = y < 0.78 ? smooth(0.16, 0.26, y) * (0.55 + 0.45 * smooth(0.42, 0.48, y) * (1 - smooth(0.62, 0.7, y))) : 0, hip = y >= 0.72 ? smooth(0.05, 0.1, x) * (0.15 + 0.85 * smooth(-0.1, -0.04, z)) * (1 - smooth(1.02, 1.1, y)) * smooth(0.72, 0.78, y) : 0, fork = y >= 0.72 ? 0.9 * Math.exp(-(((y - 0.825) / 0.045) ** 2)) * (1 - smooth(0.06, 0.1, x)) : 0, lap = y >= 0.72 && z > 0 ? 0.95 * smooth(0.74, 0.8, y) * (1 - smooth(0.93, 1, y)) * (1 - smooth(0.13, 0.17, x)) * smooth(0, 0.03, z) : 0, w = Math.max(leg * (1 - smooth(0.72, 0.78, y)), hip, fork, lap, more ? more(x, y) : 0); if (w > 0.01) { much[i] = w; is.push(i); } } }

function across(std, q, nq) { const cuts = YS.map(() => []);
  laps(nq * 4, crossed, cuts, std, q);
  return cuts.some((c) => c.length < 6) ? null : { own: cuts.map(round), mid: [0, 1].map((e) => cuts.map((c) => (Math.max(...c.map((p) => p[e])) + Math.min(...c.map((p) => p[e]))) / 2)) }; }

export function evened(std, n, q, nq, more = null, low = 0.16, high = 1.1) {
  const much = new Float32Array(n), is = [], to = new Int32Array(n * 8), c = new Uint8Array(n); laps(n, eases, std, much, is, more, low, high);
  laps(nq * 4, sided, q, much, c, to);
  const next = new Float32Array(is.length * 3); for (let it = 0; it < 12; it++) easing(std, to, next, is, c, much, it & 1 ? -0.53 : 0.5);
}

export const closedTo = (P) => P.wear.reduce((a, w) => (hung(w) && !w.open && !w.slit ? Math.min(a, fy(w.hem)) : a), 9);

export function legged(P, std, n, q, nq) {
  const T = legSaid(P), built = builtOf(P) !== null; if (T === null || (built && T === 0)) return;
  const as = across(std, q, nq); if (as === null) return;
  const { own, mid } = as, fills = YS.map((y, j) => (built ? 0 : Math.max((hersAt(P, j) * own[0]) / own[j] - 1, -0.25))), K = fills.map((f, j) => fuller(P, j, f)), more = fills.map((f, j) => (1 + f) * TAKES[j] * Math.max(0, T));
  laps(n, filled, std, K, more, [...mid, own[0] / (2 * Math.PI)], built ? 0 : 1, T, closedTo(P)); if (built) return;
  const her = P.hers?.much ?? 0; if (her > 0) laps(n, sidesOf, std, her * (1 - 0.6 * heavyOf(P)), mid[0], mid[1], figureOf(P).sides); 
  evened(std, n, q, nq);
}

;$run.rule=2;$module("avatar/legs.js",$m,{});
