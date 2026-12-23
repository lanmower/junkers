import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./rims.js";$run.rule=3;
"no things";

const UPPER = [-13.6, 0.1, -9.1, -1, -6.8, -0.2, -3.7, 0.1, -0.2, 0, 3.4, -0.9, 6.6, -2, 9.3, -3.4, 10.9, -4.2, 12.4, -5.7, 12.7, -7.5], LOWER = [-14.6, 0.4, -11, -2.5, -7.2, -3.1, -5.2, -4.5, -2.2, -5.4, 0.5, -6.2, 3.3, -6.9, 6.1, -7.6, 8.6, -8, 10.3, -8.2, 12.7, -8.1];
const near = (L, x, y) => { let d = 1e9; for (let i = 0; i < L.length - 2; i += 2) { const a = L[i], b = L[i + 1], c = L[i + 2] - a, e = L[i + 3] - b, t = Math.min(1, Math.max(0, ((x - a) * c + (y - b) * e) / (c * c + e * e))); d = Math.min(d, Math.hypot(x - a - c * t, y - b - e * t)); } return d; };

const onto = (L, x) => { let i = 2; while (i < L.length - 2 && L[i] < x) i += 2; return L[i - 1] + (L[i + 1] - L[i - 1]) * Math.min(1, Math.max(0, (x - L[i - 2]) / (L[i] - L[i - 2]))); };

export function rimsOf(H) {
  if (H.rims) return H.rims; const { corners: C, kind, nv } = H, seen = new Uint8Array(nv), E = [0, 1].map(() => ({ up: [], low: [], lid: [], edge: [] })), at = new Float32Array(nv * 2);
  for (let c = 0; c < C.length; c += 3) { const v = C[c]; if (seen[v]) continue; seen[v] = 1; const s = C[c + 2] / 65535 - 0.4484, x = (Math.abs(s) - 0.096) * 532, y = (0.306 - C[c + 1] / 65535) * 347, k = kind[v] & 7; if (Math.abs(x) > 48 || y < -40 || y > 16) continue; at[v * 2] = x; at[v * 2 + 1] = y; if (Math.abs(x) > 24 || y < -14) continue;
    if (k === 1 || k === 2) { E[k - 1].lid.push(v); if (H.turn[v] < 0) (near(UPPER, x, y) < 0.5 ? E[k - 1].up : y < onto(UPPER, x) ? E[k - 1].edge : []).push(v); } else if (k === 0 && near(LOWER, x, y) < 0.35) E[s > 0 ? 0 : 1].low.push(v); }
  const all = { E, at }; if (!H.own) H.rims = all; return all;
}

export const rimLines = (p, balls, H, mid, times) => rimsOf(H).E.map(({ up, low }, e) => [up, low].map((V) => { const L = []; for (const q of V.map((v) => [(Math.abs(p[v * 3] - mid) - Math.abs(balls[e][0] - mid)) * times, (p[v * 3 + 1] - balls[e][1]) * times]).sort((a, b) => a[0] - b[0])) if (!L.length || q[0] > L[L.length - 1][0] + 0.05) L.push(q); return L; }));

export function irised(p, irises, reach, H, wide, share) {
  const { E } = rimsOf(H), over = (V, x) => { let a = -1, b = -1; for (const v of V) { const d = p[v * 3] - x; if (d <= 0 && (a < 0 || p[v * 3] > p[a * 3])) a = v; if (d > 0 && (b < 0 || p[v * 3] < p[b * 3])) b = v; } if (a < 0 || b < 0) return NaN; const t = (x - p[a * 3]) / (p[b * 3] - p[a * 3]); return p[a * 3 + 1] + (p[b * 3 + 1] - p[a * 3 + 1]) * t; };
  for (let e = 0; e < 2; e++) { const i = irises[e], up = over(E[e].up, i[0]), low = over(E[e].low, i[0]), r = Math.max(reach[e] * wide * share, (up - low) / 2); if (!(up > low)) continue; reach[e] = r / wide / share; i[1] = Math.min(i[1], low + r); }
}

;$run.rule=2;$module("avatar/rims.js",$m,{});
