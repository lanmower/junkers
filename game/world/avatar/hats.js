import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./hats.js";$run.rule=3;


import { clamp, mix, STD, hatLine } from "./person.js";
import { formOf, roomOf } from "./forms.js";

export const GRID = 72 * 40;
const TH = 72, EL = 40, LEAN = 0.2, BAND = 4, IN = 0.005, DEEP = 0.012;

export const scalp = (x, y, z, d) => { const a = x / 0.073, b = y / 0.101, c = z / (z > 0 ? 0.096 : 0.08); return d / Math.sqrt(a * a + b * b + c * c); };

export const skull = (x, y, z, d) => { const a = Math.abs(x / 0.079), b = Math.abs(y / (y > 0 ? 0.109 : 0.13)), c = Math.abs(z / (z > 0 ? 0.118 : 0.083)); return d / (a * a * Math.sqrt(a) + b * b * Math.sqrt(b) + c * c * Math.sqrt(c)) ** 0.4; };

export function skin(d, lo, hi, out) {
  const n = [0, 1, 2].map((e) => Math.min(40, Math.ceil((hi[e] - lo[e]) / 0.012)) || 1), step = n.map((m, e) => Math.max(1e-4, (hi[e] - lo[e]) / m)), near = 0.6 * Math.max(...step), p = [0, 0, 0], q = [0, 0, 0], at = (e, h) => { q[0] = p[0]; q[1] = p[1]; q[2] = p[2]; q[e] += h; return d(q); };
  for (let i = 0; i <= n[0]; i++) for (let j = 0; j <= n[1]; j++) for (let k = 0; k <= n[2]; k++) {
    p[0] = lo[0] + i * step[0]; p[1] = lo[1] + j * step[1]; p[2] = lo[2] + k * step[2]; const off = d(p); if (!(Math.abs(off) < near)) continue;
    const gx = at(0, 0.004) - off, gy = at(1, 0.004) - off, gz = at(2, 0.004) - off, g = Math.hypot(gx, gy, gz) || 1, t = off / g; out.push(p[0] - gx * t, p[1] - gy * t, p[2] - gz * t);
  }
}

export function crowned(shapes, out) {
  for (const s of shapes) { if (s.carve) continue; const f = formOf(s), { lo, hi } = roomOf(s, f), from = out.length; skin(f.d.bind(f), lo, hi, out); if (s.mirror) for (let i = from, n = out.length; i < n; i += 3) out.push(-out[i], out[i + 1], out[i + 2]); }
}

export function capped(P, out) {
  if (!P.cap) return; const line = P.cap === 2 ? -9 : STD.headCentre[1] + hatLine(P) - 1.6;
  for (let e = 0; e < EL; e++) for (let a = 0; a < TH; a++) { const u = ((e + 0.5) / EL - 0.5) * Math.PI, v = ((a + 0.5) / TH) * 2 * Math.PI, x = Math.cos(u) * Math.sin(v), y = Math.sin(u), z = Math.cos(u) * Math.cos(v), s = scalp(x, y, z, 1); if (y * s > line) { const d = s + 0.004 + IN; out.push(x * d, 1.6 + y * d, z * d - 0.005); } }
}


export function limit(places, all = false, leans = null) {
  const D = new Float32Array(TH * EL).fill(9), under = [], top = new Float32Array(TH);
  
  for (let i = 0; i + 2 < places.length; i += 3) { const x = places[i], y = places[i + 1] - 1.6, z = places[i + 2] + 0.005, d = Math.sqrt(x * x + y * y + z * z) || 1e-4, s = scalp(x, y, z, d); if (d < s - DEEP) continue; const o = wayOf(x, y, z, d), v = d - 0.006, a = o % TH; if (y > top[a] * d) top[a] = y / d; if (d < s) under.push(o, v); else if (v < D[o]) D[o] = v; } const ring = leans !== null && !all && top.filter((t) => t > 0.05 && t < 0.93).length > 0.9 * TH;
  let over = 0, room = 0; for (let e = EL >> 1; e < EL; e++) { const w = Math.cos(((e + 0.5) / EL - 0.5) * Math.PI); for (let a = 0; a < TH; a++) { room += w; if (D[e * TH + a] < 9) over += w; } }
  
  const whole = over >= 0.5 * room, lean = leans ?? (whole ? LEAN : BAND), least = whole ? -0.004 : 0.002; if (whole) for (let i = 0; i < under.length; i += 2) if (under[i + 1] < D[under[i]]) D[under[i]] = under[i + 1];
  const own = D.slice();
  
  if (leans !== null) { const was = new Float32Array(TH * EL); for (let e = 0; e < EL; e++) for (let a = 0; a < TH; a++) { let m = 9; for (let i = -2; i < 3; i++) { const v = D[e * TH + ((a + i + TH) % TH)]; if (v < m) m = v; } was[e * TH + a] = m; } for (let e = 0; e < EL; e++) for (let j = Math.max(0, ring ? e : e - 2), n = Math.min(EL - 1, e + 2); j <= n; j++) for (let a = 0; a < TH; a++) { const v = was[j * TH + a]; if (v < D[e * TH + a]) D[e * TH + a] = v; } }
  
  const away = new Float64Array(EL * 9), moved = new Int32Array(EL + 2), read = new Int32Array(EL).fill(-1); for (let e = 0; e < EL; e++) for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) away[e * 9 + (i + 1) * 3 + j + 1] = lean * Math.hypot(i * ((2 * Math.PI) / TH) * Math.cos(((e + 0.5) / EL - 0.5) * Math.PI), j * (Math.PI / EL));
  for (let pass = 0, now = 0, any = true; pass < 60 && any; pass++) { any = false; for (let e = 0; e < EL; e++) { if (moved[e] < read[e] && moved[e + 1] < read[e] && moved[e + 2] < read[e]) continue; read[e] = ++now; for (let a = 0; a < TH; a++) { const o = e * TH + a; for (let i = -1; i < 2; i++) { const c = a + i < 0 ? TH - 1 : a + i === TH ? 0 : a + i, k = e * 9 + (i + 1) * 3 + 1; for (let j = -1; j < 2; j++) { if ((!i && !j) || e + j < 0 || e + j >= EL) continue; const v = Math.fround(D[(e + j) * TH + c] + away[k + j]); if (v < D[o]) { D[o] = v; moved[e + 1] = now; any = true; } } } } } }
  const may = (x, y, z, d0) => { const d = d0 || 1e-4; waysOf(x, y, z, d); return Math.max(readAt(D) - IN + (all ? 0 : 1.2 * Math.max(0, -0.05 - y)), Math.max(scalp(x, y, z, d) + least, Math.min(skull(x, y, z, d) + 0.002, readAt(own) - 0.008))); }; may.ring = ring ? top : null; return may;
}

export function wayOf(x, y, z, d, th = TH, el = EL) { return Math.min(el - 1, Math.floor((Math.asin(clamp(y / d, -1, 1)) / Math.PI + 0.5) * el)) * th + (Math.floor((Math.atan2(x, z) / (2 * Math.PI) + 1) * th) % th); }

let a0 = 0, a1 = 0, e0 = 0, e1 = 0, ta = 0, te = 0; export function waysOf(x, y, z, d) { const fa = (Math.atan2(x, z) / (2 * Math.PI) + 1.5) * TH - 0.5, fe = (Math.asin(clamp(y / d, -1, 1)) / Math.PI + 0.5) * EL - 0.5, a = Math.floor(fa); ta = fa - a; a0 = (a + TH / 2) % TH; a1 = (a0 + 1) % TH; const e = Math.floor(clamp(fe, 0, EL - 1.001)); te = clamp(fe - e); e0 = e * TH; e1 = Math.min(EL - 1, e + 1) * TH; }
export const readAt = (D) => mix(mix(D[e0 + a0], D[e0 + a1], ta), mix(D[e1 + a0], D[e1 + a1], ta), te);
export const roundAt = (L) => mix(L[a0], L[a1], ta);
export function between(D) { return (x, y, z, d) => { waysOf(x, y, z, d); return readAt(D); }; }


const CELL = 0.01, MOST = 64, BALL = 4;
export function roundOf(p) {
  const lo = [9e9, 9e9, 9e9], hi = [-9e9, -9e9, -9e9]; for (let i = 0; i < p.length; i++) { const e = i % 3; if (p[i] < lo[e]) lo[e] = p[i]; if (p[i] > hi[e]) hi[e] = p[i]; } if (!(hi[0] > lo[0])) return [];
  
  const C = Math.max(CELL, ...hi.map((v, e) => (v - lo[e]) / MOST)), at = lo.map((v) => v - (BALL + 0.13) * C), [X, Y, Z] = hi.map((v, e) => Math.ceil((v - at[e]) / C + BALL)), w = new Int8Array(X * Y * Z), dy = X, dz = X * Y;
  
  for (let o = 0; o + 8 < p.length; o += 9) {
    const y = [p[o + 1], p[o + 4], p[o + 7]], z = [p[o + 2], p[o + 5], p[o + 8]], turn = (y[1] - y[0]) * (z[2] - z[0]) - (z[1] - z[0]) * (y[2] - y[0]); if (!turn) continue; const from = (v, e) => Math.max(0, Math.ceil((Math.min(...v) - at[e]) / C - 0.5)), to = (v, e) => Math.floor((Math.max(...v) - at[e]) / C - 0.5);
    for (let k = from(z, 2); k <= to(z, 2); k++) for (let j = from(y, 1); j <= to(y, 1); j++) { const q = at[1] + (j + 0.5) * C, r = at[2] + (k + 0.5) * C, b = ((q - y[0]) * (z[2] - z[0]) - (r - z[0]) * (y[2] - y[0])) / turn, c = ((y[1] - y[0]) * (r - z[0]) - (z[1] - z[0]) * (q - y[0])) / turn; if (b < 0 || c < 0 || b + c > 1) continue; const i = Math.ceil((p[o] + b * (p[o + 3] - p[o]) + c * (p[o + 6] - p[o]) - at[0]) / C - 0.5); w[(k * Y + j) * X + clamp(i, 0, X - 1)] += turn > 0 ? 1 : -1; }
  }
  const N = w.length, inside = new Uint8Array(N); for (let i = 0, s = 0; i < N; i++) { s = i % X ? s + w[i] : w[i]; inside[i] = +(s !== 0); }
  const ball = (n) => { const l = []; for (let x = -n; x <= n; x++) for (let y = -n; y <= n; y++) for (let z = -n; z <= n; z++) if (x * x + y * y + z * z <= n * n) l.push(x + y * dy + z * dz); return l; }, big = ball(BALL), edge = ball(1);
  const core = new Uint8Array(N); for (let i = 0; i < N; i++) if (inside[i]) { let all = 1; for (const o of big) if (!inside[i + o]) { all = 0; break; } core[i] = all; }
  
  let most = []; for (let i = 0; i < N; i++) if (core[i] === 1) { const piece = [i]; core[i] = 2; for (let g = 0; g < piece.length; g++) for (const o of [1, -1, dy, -dy, dz, -dz]) if (core[piece[g] + o] === 1) { core[piece[g] + o] = 2; piece.push(piece[g] + o); } if (piece.length > most.length) most = piece; }
  let is = inside; if (most.length) { const open = new Uint8Array(N); for (const i of most) for (const o of big) open[i + o] = 1; is = new Uint8Array(N); for (let i = 0; i < N; i++) if (open[i]) for (const o of edge) if (inside[i + o]) is[i + o] = 1; }
  const out = []; for (let i = 0; i < N; i++) if (is[i]) { const x = +!is[i + 1] - +!is[i - 1], y = +!is[i + dy] - +!is[i - dy], z = +!is[i + dz] - +!is[i - dz]; if (x || y || z) { const l = C / 2 / Math.hypot(x, y, z); out.push(at[0] + ((i % X) + 0.5) * C + x * l, at[1] + ((((i / X) | 0) % Y) + 0.5) * C + y * l, at[2] + (((i / dz) | 0) + 0.5) * C + z * l); } }
  return out;
}

export function farOut(round) {
  const D = new Float32Array(TH * EL); for (let r = 0; r < round.length; r += 3) { const x = round[r], y = round[r + 1] - 1.6, z = round[r + 2] + 0.005, d = Math.hypot(x, y, z) || 1e-4, o = wayOf(x, y, z, d); if (d > D[o]) D[o] = d; }
  for (let gaps = true, pass = 0; gaps && pass < 60; pass++) { gaps = false; const was = D.slice(); for (let e = 0; e < EL; e++) for (let a = 0; a < TH; a++) { const o = e * TH + a; if (was[o]) continue; let s = 0, n = 0; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) if (e + j >= 0 && e + j < EL) { const v = was[(e + j) * TH + ((a + i + TH) % TH)]; if (v) { s += v; n++; } } if (n) D[o] = s / n; else gaps = true; } }
  const far = between(D); return (q) => { const x = q[0], y = q[1] - 1.6, z = q[2] + 0.005, d = Math.hypot(x, y, z) || 1e-4; return d - far(x, y, z, d); };
}
export const FOOT = [0, 1.43, -0.01];

const EYES = 0.045, CLEAR = 0.004, THICK = 0.018, BRIM = 0.04, COIN = 6, LINE = STD.headCentre[1] + hatLine({}), CROWN = 1.701, WIDE = 0.073, LONG = 0.088, MID = 0.003;


function meets(l, how, deep, f) { for (let i = 0; i + 2 < l.length; i += 3) { const x = l[i], y = l[i + 1] - 1.6, z = l[i + 2] + 0.005, d = Math.hypot(x, y, z) || 1e-4, s = scalp(x, y, z, d); if (d >= s - deep && (y >= 0 || (how !== "round" && (how === "whole" || how === "mask" ? -y <= Math.hypot(x, z) : d <= s + BRIM)))) f(wayOf(x, y, z, d, 2 * TH, 2 * EL), d, Math.max(d, s)); } }
export function shellOf(places, how) { const D = new Float32Array(4 * TH * EL).fill(9), first = D.slice(); meets(places, how, DEEP, (o, d, s) => { if (s < first[o]) first[o] = s; }); meets(places, how, DEEP, (o, d, s) => { if (s < first[o] + THICK && (D[o] === 9 || s > D[o])) D[o] = s; }); return D; }
function least9(places, how, deep) { const D = new Float32Array(4 * TH * EL).fill(9); meets(places, how, deep, (o, d) => { if (d < D[o]) D[o] = d; }); return D; }
export function leastOf(places, how) { return least9(places, how, 0); }
export function coarseOf(places, how) { return least9(places, how, BRIM); }




export function seated(D, round, how, big = 1, shown = null, eye = 0) {
  const helm = how === "whole", whole = helm || how === "mask", at = (x, y, z, d) => wayOf(x, y, z, d, 2 * TH, 2 * EL);
  const rows = (least) => { const l = []; for (let r = 0; r < round.length; r += 3) if (round[r + 1] >= least) l.push(r); return l; }, far = (l, e, s, n = COIN) => { const q = l.map((r) => round[r + e]).sort((a, b) => s * (b - a)); return q[Math.min(n, q.length - 1)] ?? 0; }, middle = (l) => (far(l, 2, 1) + far(l, 2, -1)) / 2;
  const all = rows(FOOT[1] + 0.03), top = far(all, 1, 1, 4 * COIN), tall = (top - FOOT[1]) / (CROWN - FOOT[1]), low = top - tall * (CROWN - LINE), high = eye + ((top - eye) * EYES) / (CROWN - LINE + EYES), clear = top - high > 0.15 * (top - FOOT[1]), up = mix(eye, top, 0.8), z1 = eye > low && !clear && !how ? far(rows(up), 2, 1) : 0, z0 = z1 ? far(rows(low), 2, -1) : 0, tip = z1 > z0 ? (up - low) / (z1 - z0) : 0, line = tip ? (up + low) / 2 : eye && (!how || how === "said") && high > low && clear ? high : how === "said" && eye > low ? Math.max(low, LINE) : low, over = (r) => round[r + 1] - tip * (round[r + 2] - (z0 + z1) / 2) >= line, from = whole ? FOOT[1] : LINE, on = whole ? all : tip ? all.filter(over) : rows(line), wide = Math.max(far(on, 0, 1), -far(on, 0, -1), 0.01) / WIDE, long = (Math.max(far(on, 2, 1) - far(on, 2, -1), 0.01) / (2 * LONG)) * Math.hypot(1, tip), kx = helm ? Math.max(wide, long) : wide, kz = helm ? kx : long;
  const outside = ([[a, b, c], , [, to, mid, t = 0]], lining = (u, v, w, d) => D[at(u, v, w, d)]) => (x, y, z) => { const l = Math.hypot(1, t), u = x / a, v = (y - to - t * (z - mid)) / l / b + from - 1.6, w = (z - mid + t * (y - to)) / l / c + MID + 0.005, d = Math.hypot(u, v, w) || 1e-4; return (d - lining(u, v, w, d)) * b; }, holds = (f, l) => { let n = 0; for (const r of l) if (f(round[r], round[r + 1], round[r + 2]) > (how === "said" ? 0.05 : -CLEAR) && ++n > COIN) return false; return true; }, least = (a, b, is) => { for (let it = 0; it < 12; it++) { const m = (a + b) / 2; if (is(m)) b = m; else a = m; } return b; };
  const mid = tip ? (z0 + z1) / 2 : middle(on), by = (m) => [[m * kx, helm ? m * kx : Math.max(tall, Math.sqrt((tall * m * (kx + kz)) / 2)), m * kz], [0, from, MID], [0, whole ? FOOT[1] : line, mid, tip]], size = Math.cbrt(kx * kz * tall), said = (seat) => { const f = shown ? outside(seat, (u, v, w, d) => shown[at(u, v, w, d)]) : () => -9; return [...seat, tip ? (x, y, z) => (y - tip * (z - mid) < line ? -9 : f(x, y, z)) : f]; }, fits = (l) => { const s = by(Math.min(eye && !how ? 1 : 4, least(tip ? 0.9 : 0.4, 4, (m) => holds(outside(by(m)), l)))); return said([s[0].map((v) => v * Math.max(1, big)), s[1], s[2]]); };
  if (how && how !== "said") return fits(on);
  if (how !== "said" && (tip || (least(0.4, 4, (m) => holds(outside(by(m), (u, v, w, d) => scalp(u, v, w, d) + CLEAR), on)) * (kx + kz)) / 2 < 1.5 * size)) return fits(all.filter((r) => over(r) || round[r + 2] < mid));
  const k = how === "said" ? 1 : size * big, stood = (to) => [[k, k, k], [0, from, MID], [0, to, middle(rows(Math.min(to, top - CELL)))]];
  
  return said(stood(D ? least(line, top + 0.1, (to) => { const s = stood(to); return holds(outside(s), all.filter((r) => round[r + 1] >= to || round[r + 2] < s[2][2])); }) : line));
}

;$run.rule=2;$module("avatar/hats.js",$m,{});
