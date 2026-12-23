import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./locks.js";$run.rule=3;

import { BI, STD, clamp, held, mix, place, smooth, v3 } from "./person.js";
import { LINES, TAILS } from "./lines.js";
import { HANG } from "./locklines.js";
import { placesOf } from "./lineplaces.js";
import { PLAITED } from "./plait.js";
import { CHAINS, EACH, LOCKS } from "./rigged.js";
import { BEARDS, WORDS, beardOf } from "./words.js";
const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);




const MET = [];
export function meets(S, list, n, p, u, kept, at) {
  const T2 = (0.022 * u) ** 2, a = p[0], b = p[1], c = p[2]; let best = -9, nx = 0, ny = 0, nz = 0, low = 9, ox = 0, oy = 0, oz = 0, m = 0, all = null;
  if (kept) { const C = kept.get(at); if (C && (a - C.a) ** 2 + (b - C.b) ** 2 + (c - C.c) ** 2 <= T2) { list = C; n = C.length; } else { kept.set(at, (all = [])); all.a = a; all.b = b; all.c = c; } }
  for (let k = 0; k < n; k++) {
    const o = list[k] * 7, x = a - S[o], y = b - S[o + 1], z = c - S[o + 2], i = S[o + 3], j = S[o + 4], e = S[o + 5], d = x * i + y * j + z * e, r = x * x + y * y + z * z;
    if (all && !(i * i + j * j + e * e < 1.000001 && Math.sqrt(r - d * d) - 0.002 * Math.sqrt(r) > 0.0441 * u + 1e-5)) all.push(list[k]);
    if (r - d * d > T2) continue; MET[m++] = o; if (d > best) { best = d; nx = i; ny = j; nz = e; }
  }
  for (let k = 0; k < m; k++) { const o = MET[k], d = (a - S[o]) * S[o + 3] + (b - S[o + 1]) * S[o + 4] + (c - S[o + 2]) * S[o + 5]; if (d < low && d > best - S[o + 6] && S[o + 3] * nx + S[o + 4] * ny + S[o + 5] * nz > 0.6) { low = d; ox = S[o + 3]; oy = S[o + 4]; oz = S[o + 5]; } }
  return best > -9 ? [low, ox, oy, oz] : null;
}



export function laid(line, touch, u, more = false, round = false, back = false, full = false, still = false) {
  const n = line.length, P = new Float64Array(n * 3), W = new Float64Array(n * 3), len = new Float64Array(n), thick = new Float64Array(n), lo = new Float64Array(n), hi = new Float64Array(n), STEPS = 32, q = [0, 0, 0];
  for (let i = 0; i < n; i++) { for (let e = 0; e < 3; e++) P[i * 3 + e] = line[i][e]; const r = line[i][3]; thick[i] = r < 0.016 * u ? 0.85 * r : 0.0136 * u + 0.3 * (r - 0.016 * u); lo[i] = Math.min(line[i][0], line[0][0]) - 0.02 * u; hi[i] = Math.max(line[i][0], line[0][0]) + 0.02 * u; }
  for (let i = 1; i < n; i++) { const x = P[i * 3] - P[i * 3 - 3], y = P[i * 3 + 1] - P[i * 3 - 2], z = P[i * 3 + 2] - P[i * 3 - 1], l = Math.hypot(x, y, z) || 1e-6; len[i] = l; W[i * 3] = x / l; W[i * 3 + 1] = y / l; W[i * 3 + 2] = z / l; }
  
  if (!still) for (let i = 1; i < n; i++) { const o = i * 3; if (W[o + 2] * (line[i][2] - line[0][2]) > 0) { const l = Math.hypot(W[o], W[o + 1], (W[o + 2] *= 1 - 0.8 * smooth(0.035 * u, 0.06 * u, line[0][1] - line[i - 1][1]))) || 1; for (let e = 0; e < 3; e++) W[o + e] /= l; } for (let e = 0; e < 3; e++) P[o + e] = P[o - 3 + e] + W[o + e] * len[i]; }
  
  const held = (i) => { const x = P[i * 3] - P[i * 3 - 3], y = P[i * 3 + 1] - P[i * 3 - 2], z = P[i * 3 + 2] - P[i * 3 - 1], l = Math.hypot(x, y, z) || 1e-6, k = len[i] / l; P[i * 3] = P[i * 3 - 3] + x * k; P[i * 3 + 1] = P[i * 3 - 2] + y * k; P[i * 3 + 2] = P[i * 3 - 1] + z * k; };
  
  const bends = (i, x, y, z, least) => { const o = i * 3, bx = (P[o] - P[o - 3]) / len[i], by = (P[o + 1] - P[o - 2]) / len[i], bz = (P[o + 2] - P[o - 1]) / len[i], c = x * bx + y * by + z * bz; if (c < least) { const t = clamp((least - c) / 2, 0, 0.5); P[o] = P[o - 3] + len[i] * (bx + (x - bx) * t); P[o + 1] = P[o - 2] + len[i] * (by + (y - by) * t); P[o + 2] = P[o - 1] + len[i] * (bz + (z - bz) * t); } return c < least; };
  
  const turns = (i, most) => { if (i < 2) return; const o = i * 3; bends(i, (P[o - 3] - P[o - 6]) / len[i - 1], (P[o - 2] - P[o - 5]) / len[i - 1], (P[o - 1] - P[o - 4]) / len[i - 1], Math.min(most, W[o - 3] * W[o] + W[o - 2] * W[o + 1] + W[o - 1] * W[o + 2] - 0.1)); };
  for (let it = 0; it < STEPS; it++) {
    const heavy = 0.006 * u * (it < STEPS - 10 ? 1 : 0.3);
     if (full && (it === STEPS - 12 || it === STEPS - 5 || (!still && it > 7 && it < STEPS - 12))) { const up = P[n * 3 - 2] - line[n - 1][1] - (it < STEPS - 12 ? 0.1 * u : 0); if (up > 0) { let all = 0; for (let i = 1; i < n; i++) all += len[i]; for (let i = 1; i < n; i++) len[i] *= 1 + up / all; } }
    
    for (let i = 1; i < n; i++) { P[i * 3 + 1] -= heavy; for (let e = 0; e < 3; e++) P[i * 3 + e] += 0.06 * (P[i * 3 - 3 + e] + W[i * 3 + e] * len[i] - P[i * 3 + e]); }
    for (let i = 1; i < n; i++) { if (P[i * 3] > hi[i]) P[i * 3] = mix(P[i * 3], hi[i], 0.5); else if (P[i * 3] < lo[i]) P[i * 3] = mix(P[i * 3], lo[i], 0.5); }
    for (let i = 1; i < n; i++) {
      turns(i, 0.35);
      held(i);
      
      for (let half = 0, rose = 0, parts = more ? Math.max(2, Math.ceil(len[i] / (0.045 * u))) : 2; half < parts; half++) {
        const f = 1 - half / parts; for (let e = 0; e < 3; e++) q[e] = mix(P[i * 3 - 3 + e], P[i * 3 + e], f); const r = mix(thick[i - 1], thick[i], f), o = touch(i, q, it, half); if (!o || !(o[0] < r)) {
          
          if (!o && !still && half === 0 && i > 1) for (let e = 0; e < 3; e++) P[i * 3 + e] += 0.3 * (P[i * 3 - 3 + e] + W[i * 3 + e] * len[i] - P[i * 3 + e]);  if (back && o && half === 0 && i > 1 && Math.abs(o[2]) < 0.7 && o[0] < 0.14 * u) { const by = Math.min((full ? 0.012 : 0.0045) * u, 0.3 * (o[0] - r)); P[i * 3] -= o[1] * by; P[i * 3 + 2] -= o[3] * by; } continue; }
        
        const by = Math.min(0.03 * u, (r - o[0]) * (half ? 1.2 : 1)), top = round ? heavy - rose : Math.max(0, P[1] + 0.035 * u - P[i * 3 + 1]), y = Math.min(o[2] * by, top), side = (round ? 1 : 0.25) * (o[2] * by - y),  az = o[3] + (round === 1 ? 0.5 : round === -2 ? -0.5 : 0), h = Math.hypot(o[1], az) || 1; rose += Math.max(0, y); const dx = o[1] * by + (o[1] / h) * side, dz = o[3] * by + (az / h) * side;
        
        for (let j = i, part = full && half && i > 1 ? 0.5 : 1; j >= i - (part < 1 ? 1 : 0); j--) { P[j * 3] += part * dx; P[j * 3 + 1] += part * y; P[j * 3 + 2] += part * dz; }
      }
    }
  }
  
  for (let i = 1; i < n; i++) { if (still) { held(i); continue; } turns(i, Math.cos(1.2 * Math.min(1, len[i] / (0.05 * u)))); for (let k = 0; k < 3 && (bends(i, W[i * 3], W[i * 3 + 1], W[i * 3 + 2], round && i === n - 1 ? 0.35 : 0.05) || k === 0); k++) held(i); }
  const out = []; for (let i = 0; i < n; i++) out.push([P[i * 3], P[i * 3 + 1], P[i * 3 + 2]]); return out;
}

export const finer = (l, each) => l.flatMap((b, i) => { if (i === l.length - 1) return [b]; const a = l[Math.max(0, i - 1)], c = l[i + 1], d = l[Math.min(l.length - 1, i + 2)]; return Array.from({ length: each }, (_, j) => { const t = j / each; return b.map((v, e) => (e > 2 ? mix(v, c[e], t) : 0.5 * (2 * v + (c[e] - a[e]) * t + (2 * a[e] - 5 * v + 4 * c[e] - d[e]) * t * t + (3 * (v - c[e]) + d[e] - a[e]) * t * t * t))); }); });



export function laidOver(line, S, n, u, mid, heavy = false) {
  const own = Math.sign(line[1][0]), low = Math.min(...line.map((p) => p[1])) - 0.03 * u, near = []; for (let o = 0; o < n * 7; o += 7) if (S[o] * own > -0.01 * u && S[o + 1] > low && S[o + 2] > mid[2] - 0.06 * u) near.push(o);
  const T = line.map(([x, y, z, r]) => { const up = Math.max(0, y - mid[1]), side = 0.3 * x, ahead = Math.max(0.02 * u, z - mid[2]), l = Math.hypot(side, up, ahead), d = heavy ? [0, 0, 1] : [side / l, up / l, ahead / l], R = (r + 0.004 * u) ** 2; let t = 0;
    for (const o of near) { const a = S[o] - x, b = S[o + 1] - y, c = S[o + 2] - z, q = a * d[0] + b * d[1] + c * d[2], e = a * a + (heavy ? 5 : 1) * b * b + c * c - q * q; if (q < (heavy ? 0.3 : 0.16) * u && q + 0.04 * u > t && e < R) t = Math.max(t, heavy ? q + 0.2 * r : q + Math.sqrt(R - e) - 0.35 * r); } return { d, t }; }), far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  if (heavy) { const Z = line.map((p, i) => p[2] + T[i].t); for (let i = 1; i < Z.length; i++) Z[i] = Math.max(Z[i], Z[i - 1] - 0.15 * far(line[i], line[i - 1])); Z[0] = Math.max(line[0][2], Z[1] - 0.03 * u); for (let i = Z.length - 2; i > 0; i--) Z[i] = Math.max(Z[i], Z[i + 1] - far(line[i], line[i + 1])); const soft = (w) => w.map((v, i) => (i && i < w.length - 1 ? (w[i - 1] + 2 * v + w[i + 1]) / 4 : v)), G = soft(soft(soft(soft(soft(Z))))); return line.map(([x, y], i) => [x, y, G[i]]); }
  T[0].t = 0; for (let i = 1; i < T.length; i++) T[i].t = Math.max(T[i].t, T[i - 1].t - 0.25 * far(line[i], line[i - 1])); for (let i = T.length - 2; i > 0; i--) T[i].t = Math.max(T[i].t, T[i + 1].t - 0.8 * far(line[i], line[i + 1]));
   const ease = (w) => w.map((t, i) => (i && i < w.length - 1 ? (w[i - 1] + 2 * t + w[i + 1]) / 4 : t)), W = ease(ease(ease(T.map((q) => q.t))));
  const P = T.map(({ d }, i) => [0, 1, 2].map((e) => line[i][e] + W[i] * d[e])), out = [P[0]]; let at = 1, from = P[0];
  for (let i = 1; i < P.length; i++) { let left = far(line[i], line[i - 1]); for (;;) { const l = far(P[at], from); if (l >= left || at === P.length - 1) { const k = left / Math.max(1e-6, l); from = from.map((v, e) => v + (P[at][e] - v) * k); break; } left -= l; from = P[at++]; } out.push(from); }
  return out;
}

export function easyBend(L, was) {
  let D = L.map((p, i) => p.map((v, e) => v - was[i][e])); for (let it = 0; it < 4; it++) D = D.map((d, i) => (i === 0 ? d : d.map((v, e) => (D[i - 1][e] + 2 * v + D[Math.min(L.length - 1, i + 1)][e]) / 4)));
  const out = [L[0]]; for (let i = 1; i < L.length; i++) { const way = [0, 1, 2].map((e) => was[i][e] + D[i][e] - was[i - 1][e] - D[i - 1][e]), k = Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1], L[i][2] - L[i - 1][2]) / (Math.hypot(...way) || 1e-6); out.push(way.map((v, e) => out[i - 1][e] + v * k)); }
  return out;
}

export function overEdge(L) { const [, y0, z0] = L[0]; for (let i = 1; i < L.length - 1; i++) for (let j = i + 1; j < L.length; j++) if (L[j][1] < L[i][1]) L[i][2] = Math.max(L[i][2], z0 + ((L[j][2] - z0) * (y0 - L[i][1])) / (y0 - L[j][1])); return L; }

export const locksOf = (word, k) => (k === 1 ? LINES[word] : TAILS[word] ?? LINES[word]) ?? null;

const PLAIT = [[[2, 15], [4, 15], [6, 15], [8, 14], [10, 12], [11, 10]].flatMap(([i, r]) => [...PLAITED[i].map((v) => Math.round(v * 1000)), r])];

export const locksOn = (P, word) => { const own = inLocks(P, word), l = own ? (word === "high tail" && !held(P) && /\bbraid/i.test(P.raw?.hair?.like ?? "") ? PLAIT : HANG[word] ?? null) : locksOf(word, P.hair.long), all = own ? l && l.map(placesOf) : l; return all && P.hair.part === "right" ? all.map((a) => a.map(([x, ...r]) => [-x, ...r])) : all; };

export const inLocks = (P, word) => Object.hasOwn(WORDS, word) && !!WORDS[word].locks;


const [, FULL, LONG, BRAID, GOATEE] = BEARDS.keys(), LIES = 0.045;
export const beardDown = (a, word) => (word === FULL || word === LONG || word === BRAID || word === GOATEE ? a.length : 0),  leansOut = (down, far) => mix(0.04, 0.2, smooth(0.1, 0.3, down)) * Math.min(far, 0.46);
export function beardLines(P) { const word = P.beard && !P.hide.includes("head") ? beardOf(P) : -1, down = word < 0 ? 0 : beardDown(P.beard, word), [x0, y0, z0] = STD.headCentre; return down > LIES ? (word === BRAID ?  [0, -1, 1].map((s) => s * 0.088 * mix(0.6, 1, smooth(0.1, 0.4, down))) : word === LONG ? [0, -0.055, 0.055] : [0]).map((x) => Array.from({ length: 6 }, (_, j) => { const far = ((word === BRAID ? 0.87 : 1) * down - (x ? 0.1 * Math.min(1, down / 0.4) : 0)) * (j / 5); return [x0 + x, y0 - 0.105 - far, z0 + 0.074 + leansOut(down, far), word === GOATEE ? 0.012 : word === BRAID ? 0.03 : 0.022]; })) : null; }

export const underBeard = (P, lines) => (P.beard && beardOf(P) === LONG && P.beard.length > 0.3 ? lines.map((l) => { const [, low, ahead] = l[l.length - 1], k = ahead > 0 ? 0.15 / Math.max(0.15, 1.4 - low) : 1; return l.map(([x, y, z, r]) => [mix(x, Math.sign(x) * Math.min(Math.abs(x), 0.045), smooth(1.47, 1.37, y) * smooth(0, 0.05, z)), 1.4 - (1.4 - y) * (y < 1.4 ? k : 1), z, r]); }) : lines);

const ahead = (l) => l[l.length - 1][2] > l[0][2] + 0.03;

export const slimOf = (P, word) => (held(P) ? WORDS[word]?.lap ?? 1 : WORDS[word]?.full && P.face?.kind === "man" ? 0.5 : 1), SHEET = 0.048;


export const wornLines = (P, lines, word) => { const slim = slimOf(P, word), all = held(P) ? lines.map((l) => (l[0][1] > JAW[1] && l[0][2] < 0 && l[l.length - 1][2] > 0.05 ? l.map(([x, y, z, r]) => [x, y, l[0][2] - 0.75 * (z - l[0][2]), r]) : l)) : lines; return !WORDS[word]?.full ? underBeard(P, all) : slim >= 1 ? all : all.map((l) => (ahead(l) ? l.map(([x, ...r], i) => [x + Math.sign(x) * SHEET * (1 - slim) * Math.min(1, i / 2), ...r]) : l)); };



export function drawnOut(all, k, sk) {
  const lines = all.map((l) => { const n = l.length, low = l.reduce((m, p, i) => (p[1] < l[m][1] ? i : m), 0); if (low === n - 1) return l; return l.map((_, q) => { const v = (low * q) / (n - 1), i = Math.min(low - 1, Math.floor(v)); return l[i].map((b, e) => mix(b, l[i + 1][e], v - i)); }); });
  const a =place(sk, BI.head, [0, 1, 0], 2)[1], floor = 1 + (0.05 * sk.u - a) / (place(sk, BI.head, [0, 2, 0], 2)[1] - a), tip = Math.min(...lines.flat().map((p) => p[1])), f = 1 + Math.min((k - 1) * (1.7 - tip), Math.max(0, tip - floor)) / (Math.max(...lines.map((l) => l[0][1])) - tip);
  const deeps = lines.map((l) => l[0][1] - Math.min(...l.map((p) => p[1]))), down = deeps.map((deep) => { const end = Math.min(0.05, deep / 3) / deep, by = Math.max(0.1, (f - end) / (1 - end)); return (d) => { const over = Math.max(0, d - (1 - end)); return (d - over) * by + over; }; });
  const out = f < 1 ? lines : lines.map((l, j) => l.map(([x, y, z, r]) => [x, l[0][1] - down[j]((l[0][1] - y) / deeps[j]) * deeps[j], z, r])); return { made: lines, out, tips: out.map((l, j) => (f < 1 ? onLine(l, spotOn(l, down[j](1))) : l[l.length - 1])), down: f < 1 ? down : null };
}

const onLine = (l, s) => { const i = Math.min(l.length - 2, Math.floor(s)); return [0, 1, 2].map((e) => mix(l[i][e], l[i + 1][e], s - i)); };
function spotOn(l, d) { const y = l[0][1] - d * (l[0][1] - l[l.length - 1][1]); let i = 0; while (i < l.length - 2 && l[i + 1][1] > y) i++; return i + clamp((l[i][1] - y) / Math.max(1e-6, l[i][1] - l[i + 1][1])); }

export function broadOf(lines, P) {
  const all = lines.map((l) => l.map(() => [0, 0, 0])); for (let o = 0; o + 2 < P.length; o += 3) { if (P[o + 1] > JAW[1]) continue; const p = [P[o], P[o + 1], P[o + 2]]; let best = [9, 0, 0], k = 0; for (let j = 0; j < lines.length; j++) { const q = nearest(lines[j], p); if (q[0] < best[0]) { best = q; k = j; } } const [, i, f] = best, on = onLine(lines[k], i + f); for (const [m, w] of [[i, 1 - f], [i + 1, f]]) { const s = all[k][m]; s[0] += w * Math.abs(p[0] - on[0]); s[1] += w * Math.abs(p[2] - on[2]); s[2] += w; } }
  return all.map((l) => { const n = l.length, own = l.map(([x, z, w]) => (w > 0 ? [Math.max(0.002, x / w), Math.max(0.002, z / w)] : [0.01, 0.01])); own[n - 1] = own[n - 2]; return own.map((v, i) => v.map((b, e) => 0.5 * b + 0.25 * (own[Math.max(0, i - 1)][e] + own[Math.min(n - 1, i + 1)][e]))); });
}

function turn(a, b) { const c = v3.cross(a, b), d = v3.dot(a, b), k = 1 / Math.max(1e-3, 1 + d); return [d + k * c[0] * c[0], k * c[0] * c[1] - c[2], k * c[0] * c[2] + c[1], k * c[0] * c[1] + c[2], d + k * c[1] * c[1], k * c[1] * c[2] - c[0], k * c[0] * c[2] - c[1], k * c[1] * c[2] + c[0], d + k * c[2] * c[2]]; }
function by3(A, B) { const o = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) o.push(A[r * 3] * B[c] + A[r * 3 + 1] * B[3 + c] + A[r * 3 + 2] * B[6 + c]); return o; } const go = (A, v) => [A[0] * v[0] + A[1] * v[1] + A[2] * v[2], A[3] * v[0] + A[4] * v[1] + A[5] * v[2], A[6] * v[0] + A[7] * v[1] + A[8] * v[2]];
function joined(lines, laids, drawn, upright, behind) { return lines.map((l, k) => { if (behind > 1 && Math.max(l[0][2], l[l.length - 1][2]) < 0) { const own = (a) => [a.filter((_, i) => i % behind === 0)], [j] = joined(own(l), own(laids[k]), own(drawn[k]), upright, 0), to = (a) => a.flatMap((v, i) => (i + 1 < a.length ? Array.from({ length: behind }, (_, e) => (v.length ? v.map((x, m) => mix(x, a[i + 1][m], e / behind)) : mix(v, a[i + 1], e / behind))) : [v])); return { l: to(j.l), q: to(j.q), along: to(j.along), R: to(j.R) }; } const q = laids[k], n = l.length, seg = []; let R = [1, 0, 0, 0, 1, 0, 0, 0, 1]; for (let i = 0; i + 1 < n; i++) { const a = go(R, v3.norm(minus(l[i + 1], l[i]))), b = v3.norm(minus(q[i + 1], q[i])); R = by3(turn(a, b), R); seg.push(R); } const hangs = behind === 1 && Math.max(l[0][2], l[n - 1][2]) < 0 && v3.dot(v3.norm(minus(l[n - 1], l[n - 2])), v3.norm(minus(q[n - 1], q[n - 2]))) > 0.8, along = [0]; for (let i = 1; i < n; i++) along.push(along[i - 1] + far(drawn[k][i], drawn[k][i - 1]));
  return { l, q, along, R: l.map((_, i) => (i === 0 || upright || hangs ? [1, 0, 0, 0, 1, 0, 0, 0, 1] : i === n - 1 ? seg[n - 2] : seg[i - 1].map((v, e) => 0.5 * (v + seg[i][e])))) }; }); }

const laps = (n, f, k, a, b, c, d, e) => { for (let i = 0; i < n; i += k) f(i, Math.min(n, i + k), a, b, c, d, e); }, root = (up, i) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, under = (P, i) => P[i * 3 + 1] < JAW[0]; function joins(c, z, C, P, up) { for (; c < z; c += 3) for (let e = 0; e < 3; e++) { const a = C[c + e], b = C[c + ((e + 1) % 3)]; if (under(P, a) && under(P, b)) up[root(up, a)] = root(up, b); } }  function runsBy(c, z, C, P, up, q, had) { for (; c < z; c++) { const i = C[c], j = C[c % 3 === 2 ? c - 2 : c + 1]; if (i > j || !under(P, i) || !under(P, j)) continue; const x = P[i * 3] - q[0], y = P[i * 3 + 1] - q[1], w = P[i * 3 + 2] - q[2], a = P[j * 3] - P[i * 3], b = P[j * 3 + 1] - P[i * 3 + 1], d = P[j * 3 + 2] - P[i * 3 + 2], t = clamp(-(x * a + y * b + w * d) / (a * a + b * b + d * d || 1)); if (Math.hypot(x + a * t, y + b * t, w + d * t) < q[3] + 0.012) had.add(root(up, i)); } } function nearest(l, p) { const [x, y, z] = p; let best = 81, at = 0, f = 0; for (let i = 0; i + 1 < l.length; i++) { const a = l[i], b = l[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], t = clamp((px * dx + py * dy + pz * dz) / Math.max(1e-9, dx * dx + dy * dy + dz * dz)), q = (px - dx * t) ** 2 + (py - dy * t) ** 2 + (pz - dz * t) ** 2; if (q < best) { best = q; at = i; f = t; } } return [Math.sqrt(best), at, f]; }

export function apart(lines, P, C, n) {
  const same = new Map(), up = new Int32Array(n), mine = new Map(), of = new Int32Array(n);
  for (let i = 0; i < n; i++) { const k = P[i * 3] + "," + P[i * 3 + 1] + "," + P[i * 3 + 2], had = same.get(k); up[i] = had ?? i; if (had === undefined) same.set(k, i); }
  laps(C.length - 2, joins, 48, C, P, up);
  for (let k = 0; k < lines.length; k++) { const l = lines[k], runs = new Map(); for (let j = 1; j < l.length; j++) { const had = new Set(); laps(C.length, runsBy, 48, C, P, up, l[j], had); for (const r of had) runs.set(r, (runs.get(r) ?? 0) + 1); } for (const [r, m] of runs) if (m * 2 >= l.length - 1) mine.set(r, (mine.get(r) ?? 0) | (1 << k)); }
  for (let i = 0; i < n; i++) of[i] = under(P, i) ? mine.get(root(up, i)) ?? 0 : 0;
  return of;
}

function onChest(off, j, m, lap, u) { const top = j.l[0][1], deep = (top - j.l[m][1]) / (top - j.l[j.l.length - 1][1]), s = Math.min(1, m / 2) * clamp((0.95 - deep) * 4) * mix(0.34 * clamp((0.75 - deep) * 4), 1, clamp(-off[2] / (0.003 * u))); off[0] *= mix(1, off[0] * j.l[m][0] > 0 ? 1.4 : lap, s); off[2] -= s * clamp(4 - (17 * Math.abs(j.q[m][0] + off[0])) / u) * clamp(-5 * off[2], 0, 0.1 * u); }

export function bent(lines, laids, u, drawn = lines, upright = false, each = 1, slim = 1, cut = null, behind = 0) {
  const J = joined(lines, laids, drawn, upright, behind), by = (d, least) => Math.max(0, 1 - (d - least) / (0.06 * u)) ** 2;
  
  const up = (k, i, f, p) => { const l = J[k].l, at = onLine(l, i + f), deep = l[0][1] - l[l.length - 1][1], s = spotOn(l, cut.down[k]((l[0][1] - at[1]) / deep)), to = onLine(l, s), b = cut.broad?.[k], wide = (v, e) => { const q = v / each, m = Math.min(b.length - 2, Math.floor(q)); return mix(b[m][e], b[m + 1][e], q - m); }, by = (e) => (b ? Math.min(1, wide(s, e) / wide(i + f, e)) : 1); const m = Math.min(l.length - 2, Math.floor(s)); return [s, [to[0] + (p[0] - at[0]) * by(0), to[1] + p[1] - at[1], to[2] + (p[2] - at[2]) * by(1)], m === i ? null : turn(v3.norm(minus(l[i + 1], l[i])), v3.norm(minus(l[m + 1], l[m])))]; };
  const to = (p0, own = 0) => {
    let p = p0, most = 0, way = null;
    const whole = typeof own === "object", near = J.map((j, k) => ((whole ? !(own[k] > 0) : own && !(own & (1 << k))) ? [9, 0, 0] : nearest(j.l, p))), least = Math.min(...near.map((x) => x[0])), o = [0, 0, 0]; let sum = 0, along = 0; const parts = [];
    for (let k = 0; k < J.length; k++) { let [d, i, f] = near[k]; const w = whole ? own[k] : by(d, least); if (!(w > 0)) continue; const j = J[k]; if (cut) { const [s, at, turned] = up(k, i, f, p0); i = Math.min(j.l.length - 2, Math.floor(s)); f = s - i; p = at; if (w > most) { most = w; way = turned; } } parts.push(k, Math.floor(i / each), ((i % each) + f) / each, w); sum += w; along += w * mix(j.along[i], j.along[i + 1], f); for (const [m, s] of [[i, 1 - f], [i + 1, f]]) { const off = minus(p, j.l[m]); if (slim !== 1 && ahead(j.l)) slim > 1 ? onChest(off, j, m, slim, u) : (off[0] *= mix(1, slim, Math.min(1, m / 2))); const v = go(j.R[m], off); for (let e = 0; e < 3; e++) o[e] += w * s * (j.q[m][e] + v[e]); } }
    return [o[0] / sum, o[1] / sum, o[2] / sum, along / sum, sum, parts, least, way];
  };
  
  to.shares = (pts) => { const d = J.map((j) => { let s = 0; for (let i = 0; i < pts.length; i += 3) s += nearest(j.l, [pts[i], pts[i + 1], pts[i + 2]])[0]; return s / Math.max(1, pts.length / 3); }), least = Math.min(...d); return  least > 0.1 * u ? null : d.map((v) => by(v, least)); };
  return to;
}

export function avatarRidesBy(along, loose) { const hd = smooth(mix(0.12, 0.3, loose), mix(0.01, 0.03, loose), along), ch = smooth(mix(0.03, 0.08, loose), mix(0.15, 0.34, loose), along) * (1 - hd); return [hd, 1 - hd - ch, ch]; }

export function avatarRides(along) { return avatarRidesBy(along, 0); }

const byMost = (a, b) => b[1] - a[1]; export const most4 = (l) => l.sort(byMost).slice(0, 4);

export function ridesBy(q, w, u, rides, from = LOCKS) {
  const [hd, nk, ch] = rides(q[3] / u), head = [BI.head, 1 - w + w * hd]; if (from >= LOCKS) return [head, [BI.neck, w * nk], [BI.chest, w * ch]];
  let of = [head]; const rest = w * (1 - hd);
  for (let c = 0; c < q[5].length; c += 4) { const m = (rest * q[5][c + 3]) / q[4], at = CHAINS + (from + q[5][c] < LOCKS ? from + q[5][c] : from) * EACH + q[5][c + 1]; of.push([at, m * (1 - q[5][c + 2])], [at + 1, m * q[5][c + 2]]); }
  of = most4(of.filter((x) => x[1] > 0)); const sum = of.reduce((a, x) => a + x[1], 0) || 1; return of.map(([b, v]) => [b, v / sum]);
}

export const JAW = [1.45, 1.49];
;$run.rule=2;$module("avatar/locks.js",$m,{});
