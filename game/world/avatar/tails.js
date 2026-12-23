import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./tails.js";$run.rule=3;

import { clamp, mix, smooth } from "./person.js";

const LIFT = 0.4,STANDS = 0.03, SHORT = 0.14, MOST = 400, REACH = 0.055, FAN = 0.32, WIDE = 0.2, BY = 0.05, TIGHT = 0.012;
function some(P, most) { const n = P.length / 3, step = Math.max(1, Math.ceil(n / most)), at = []; for (let i = 0; i < n; i += step) at.push([P[i * 3], P[i * 3 + 1], P[i * 3 + 2]]); return at; }
const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);


export function posed(P, J, skin, rear, u, { lift = false, most = 1.7, joins = true, was = false } = {}) {
  const at = some(P, joins ? MOST : 4 * MOST); if (at.length < 4) return null; let near = 9; for (const p of at) near = Math.min(near, far(p, J));
  const root = at.filter((p) => far(p, J) < near + 0.06 * u), R = [0, 1, 2].map((e) => root.reduce((s, p) => s + p[e], 0) / root.length), thick = joins ? Math.min(0.12 * u, Math.max(...root.map((p) => Math.abs(p[0] - R[0])))) : 0.05 * u;
  const skip = Math.max(0, Math.max(R[2], skin) - rear(clamp(R[0], -0.05 * u, 0.05 * u), clamp(R[1], J[1] - 0.06 * u, J[1] + 0.05 * u), 0.02 * u)) + thick + 0.05 * u;
  const all = at.map((p) => [p[0] - R[0], p[1] - R[1], p[2] - R[2]]), d = all.filter((p) => Math.hypot(p[0], p[1], p[2]) > skip && (joins || Math.abs(p[0] + R[0]) < 0.22 * u)), soft = joins ? 0.35 * thick : 0.03 * u;
  
  const lowest = (H, c, s) => { let y = Infinity; for (let i = 0; i < P.length; i += 3) { const v = H[1] + (P[i + 1] - R[1]) * c + (P[i + 2] - R[2]) * s; if (v < y) y = v; } return y; };
  const off = (H, a, stands) => { if (!d.length) return 0; const c = Math.cos(a), s = Math.sin(a); let low = was ? 0 : Math.max(0, 0.004 * u - lowest(H, c, s)); const w = d.map((p) => { const y = H[1] + p[1] * c + p[2] * s, z = H[2] + p[2] * c - p[1] * s, r = rear(H[0] + p[0], y, 0.012 * u); if (was) low = Math.max(low, 0.004 * u - y); return r > 8 ? 0 : z - r - soft + stands * u * smooth(skip, skip + 0.2 * u, Math.hypot(p[0], p[1], p[2])); }).sort((x, y) => x - y); return Math.max(0, low, w[Math.floor((joins ? 0.97 : 1) * (w.length - 1))]); };
  let from = 0; if (lift && d.length) { const tip = all.slice().sort((x, y) => Math.hypot(...y) - Math.hypot(...x)).slice(0, Math.max(1, Math.round(0.06 * all.length))), up = Math.atan2(tip.reduce((s, p) => s + p[1], 0), Math.max(1e-6, -tip.reduce((s, p) => s + p[2], 0))); if (up > LIFT) from = up - LIFT; }
  const front = Math.max(...root.map((p) => p[2])), worn = rear(clamp(R[0], -0.05 * u, 0.05 * u), clamp(R[1], J[1] - 0.06 * u, J[1] + 0.05 * u), 0.02 * u), apart = joins && (skin - front > 0.025 * u || Math.abs(R[1] - J[1]) > 0.08 * u || Math.abs(R[0]) > 0.08 * u); if (from === 0 && !apart && off(R, 0, 0) < TIGHT * u) return null;
  const H = joins && (apart || lift) ? [clamp(R[0], -0.04 * u, 0.04 * u), clamp(R[1], J[1] - 0.06 * u, J[1] + 0.04 * u), apart || was ? Math.max(R[2], skin + 0.012 * u) : R[2] + Math.max(0, (worn > 8 ? skin : Math.min(skin, worn)) + 0.012 * u - front)] : R;
  let turn = from, least = Infinity; for (let k = 0; k * BY <= most && least >= 0; k++) for (const s of k ? [1, -1] : [1]) { const o = off(H, from + s * k * BY, STANDS); if (o < TIGHT * u) { turn = from + s * k * BY; least = -1; break; } if (o + 0.003 * u * k < least) { least = o + 0.003 * u * k; turn = from + s * k * BY; } }
  const c = Math.cos(turn), s = Math.sin(turn); return (p) => { const x = p[0] - R[0], y = p[1] - R[1], z = p[2] - R[2]; return [H[0] + x, H[1] + y * c + z * s, H[2] + z * c - y * s]; };
}

export function lineOf(P, root, u) {
  const at = some(P, 320), n = at.length; if (n < 4) return null; let r = 0; for (let i = 1; i < n; i++) if (far(at[i], root) < far(at[r], root)) r = i;
  
  const D = new Float64Array(n).fill(Infinity), done = new Uint8Array(n); D[r] = 0; for (let k = 0; k < n; k++) { let b = -1; for (let i = 0; i < n; i++) if (!done[i] && (b < 0 || D[i] < D[b])) b = i; if (D[b] === Infinity) { let least = Infinity, to = b, from = r; for (let i = 0; i < n; i++) if (!done[i]) for (let j = 0; j < n; j++) if (done[j]) { const l = far(at[i], at[j]); if (l < least) { least = l; to = i; from = j; } } b = to; D[b] = D[from] + least; } done[b] = 1; for (let i = 0; i < n; i++) if (!done[i]) { const l = far(at[i], at[b]); if (l < REACH * u && D[b] + l < D[i]) D[i] = D[b] + l; } }
  const ways = Array.from(D).sort((a, b) => a - b), long = ways[Math.floor(0.97 * (n - 1))]; if (long < SHORT * u) return null;
  const N = clamp(Math.round(long / (0.055 * u)), 4, 14), line = []; for (let k = 0; k <= N; k++) { const s = (long * k) / N, w = (0.62 * long) / N, c = [0, 0, 0]; let m = 0; for (let i = 0; i < n; i++) if (Math.abs(D[i] - s) < w || (k === N && D[i] > s)) { for (let e = 0; e < 3; e++) c[e] += at[i][e]; m++; } if (!m) continue; for (let e = 0; e < 3; e++) c[e] /= m; const t = []; for (let i = 0; i < n; i++) if (Math.abs(D[i] - s) < w) t.push(far(at[i], c)); t.sort((a, b) => a - b); const thick = Math.max(0.006 * u, t[Math.floor(0.75 * t.length)] ?? 0); line.push([c[0], c[1], c[2], thick,  Math.max(thick, t[t.length - 1] ?? 0)]); }
  return line.length < 3 || line.some((l) => l[3] > Math.min(FAN * long, WIDE * u)) ? null : line;
}


export function besideIt(line, p, whole = false) {
  let best = 9, side = 1, w = [0, 1, 0]; for (let i = 0; i + 1 < line.length; i++) { const a = line[i], b = line[i + 1], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], t = clamp(((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1] + (p[2] - a[2]) * d[2]) / Math.max(1e-9, d[0] * d[0] + d[1] * d[1] + d[2] * d[2])), x = p[0] - a[0] - d[0] * t, y = p[1] - a[1] - d[1] * t, z = p[2] - a[2] - d[2] * t, o = Math.hypot(x, y, z) - 1.1 * (whole ? mix(a[4], b[4], t) : mix(a[3], b[3], t)); if (o < best) { best = o; side = x < 0 ? -1 : 1; if (whole) { const zb = Math.min(z, 0), l = Math.hypot(x, y, zb); w = l > 1e-6 ? [x / l, y / l, zb / l] : [0, 1, 0]; } } }
  return whole ? [best, w[0], w[1], w[2]] : [best, side, 0, 0];
}

;$run.rule=2;$module("avatar/tails.js",$m,{});
