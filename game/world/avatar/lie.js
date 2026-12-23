import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./lie.js";$run.rule=3;



import { BI, J0, clamp, mix, smooth } from "./person.js";
import { dot } from "../lib/vectors.mjs";
import { plainAt } from "./hold.js";
import { back, by, endsOf, halfOf, measureOf, roomOf, times, turnRows } from "./forms.js";
export function onTrunk(on) { return on === "chest" || on === "back" || on === "belly" || on === "hips" || on === "neck" || on === "leftShoulder" || on === "rightShoulder"; }



export const HUNG = 0.66;

export function standing({ NP, std, sn, over, armW, hangs, hung: H, of, faces, standard = () => ({ NP, std, sn, over, armW }), bells, arm = J0[BI.leftUpperArm], arm0 = arm, sculpted = 0 }) {
  const NA = 72, V = 0.011, NY = 94, Y0 = 0.5, S = 0.02, R = new Float32Array(NA * NY), I = new Int32Array(NA * NY).fill(-1), T = new Float32Array(32 * 24);
  for (let i = 0; i < NP; i++) {
    const x = std[i * 3] + sn[i * 3] * over[i], y = std[i * 3 + 1] + sn[i * 3 + 1] * over[i], z = std[i * 3 + 2] + sn[i * 3 + 2] * over[i];
    if (armW[i] > (y > 1.2 ? (sculpted ? 0.5 : 0.25) : 0.4)) continue; const b = Math.floor((y - Y0) / V); if (b < 0 || b >= NY) continue; const r = Math.hypot(x, z), a = Math.floor(((Math.atan2(x, z) / (2 * Math.PI) + 1) % 1) * NA) % NA; if (r > R[b * NA + a]) { R[b * NA + a] = r; I[b * NA + a] = of ? of[i] : i; }
  }
  
  for (let f = 0, Q = S / 2; f < (faces?.length ?? 0); f += 3) {
    const p = faces[f] * 3, q = faces[f + 1] * 3, r = faces[f + 2] * 3, px = H[p], pz = H[p + 2], qx = H[q], qz = H[q + 2], rx = H[r], rz = H[r + 2], i0 = Math.max(0, Math.ceil((Math.min(px, qx, rx) + 0.32) / Q - 0.5)), i1 = Math.min(63, Math.floor((Math.max(px, qx, rx) + 0.32) / Q - 0.5)), j0 = Math.max(0, Math.ceil((Math.min(pz, qz, rz) + 0.24) / Q - 0.5)), j1 = Math.min(47, Math.floor((Math.max(pz, qz, rz) + 0.24) / Q - 0.5)), d = (qz - rz) * (px - rx) + (rx - qx) * (pz - rz); if (i0 > i1 || j0 > j1 || !d) continue;
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const x = (i + 0.5) * Q - 0.32, z = (j + 0.5) * Q - 0.24, u = ((qz - rz) * (x - rx) + (rx - qx) * (z - rz)) / d, v = ((rz - pz) * (x - rx) + (px - rx) * (z - rz)) / d, w = 1 - u - v; if (u < 0 || v < 0 || w < 0) continue; const y = u * H[p + 1] + v * H[q + 1] + w * H[r + 1], k = (i >> 1) * 24 + (j >> 1); if (y > (u * hangs[p / 3] + v * hangs[q / 3] + w * hangs[r / 3] > 0.5 || (sculpted && Math.abs(x) > arm[0]) ? arm[1] : 1.1) && y > T[k]) T[k] = y; } }
  for (const bl of bells) for (let k = 0; k < NA * NY; k++) { const a = k % NA, y = Y0 + ((k - a) / NA + 0.5) * V; if (y > bl.y0 || y < bl.y1) continue; const r = bl.at(y, ((a + 0.5) / NA) * 2 * Math.PI); if (r > R[k]) { R[k] = r; I[k] = -2; } }
  
  let high = NY; while (high > 0 && R.subarray((high - 1) * NA, high * NA).every((r) => !r)) high--;
  for (let it = 0; it < 4; it++) { const q = R.slice(); for (let c = 0; c < NA * NY; c++) { if (q[c]) continue; const a = c % NA, b = c - a, l = q[b + ((a + NA - 1) % NA)], r = q[b + ((a + 1) % NA)], u = b ? q[c - NA] : 0, d = c < NA * NY - NA ? q[c + NA] : 0, n = (l > 0) + (r > 0) + (u > 0) + (d > 0); if (n) { R[c] = (l + r + u + d) / n; const k = (l && (a + NA - 1) % NA + b) || (r && (a + 1) % NA + b) || (u && c - NA) || (d && c + NA); I[c] = k ? I[k] : -1; } } }
  
  const whole = (G) => { for (let it = 0; it < 2; it++) { const q = G.slice(); for (let c = 0; c < 768; c++) { if (q[c]) continue; const j = c % 24, u = c < 24 ? 0 : q[c - 24], d = c < 744 ? q[c + 24] : 0, l = j ? q[c - 1] : 0, r = j < 23 ? q[c + 1] : 0, n = (u > 0) + (d > 0) + (l > 0) + (r > 0); if (n > 1) G[c] = (u + d + l + r) / n; } }
    for (const s of [-1, 1]) for (let j = 0; j < 24; j++) for (let i = s < 0 ? 15 : 16, h = 0; i >= 0 && i < 32; i += s) { const c = i * 24 + j; if (G[c]) h = G[c]; else G[c] = h; } };
  whole(T);
  const at = (y, ang) => { const u = (((ang / (2 * Math.PI)) % 1) + 1) % 1 * NA - 0.5, v = clamp((y - Y0) / V - 0.5, 0, NY - 1.001), a = Math.floor(u), b = Math.floor(v), g = (j, i) => R[j * NA + ((i % NA) + NA) % NA]; return mix(mix(g(b, a), g(b, a + 1), u - a), mix(g(b + 1, a), g(b + 1, a + 1), u - a), v - b); };
  
  const read = (G, x, z) => { const u = clamp((x + 0.32) / S - 0.5, 0, 31), v = clamp((z + 0.24) / S - 0.5, 0, 23), a = Math.min(30, Math.floor(u)), b = Math.min(22, Math.floor(v)); let sum = 0, all = 0; for (const [i, j, k] of [[a, b, (1 - u + a) * (1 - v + b)], [a + 1, b, (u - a) * (1 - v + b)], [a, b + 1, (1 - u + a) * (v - b)], [a + 1, b + 1, (u - a) * (v - b)]]) if (G[i * 24 + j]) { sum += G[i * 24 + j] * k; all += k; } return all ? sum / all : 0; }, top = (x, z) => read(T, x, z);
  
  let T0 = null; const top0 = (x, z) => { if (T0 === null) { const M = standard(); T0 = new Float32Array(32 * 24); for (let i = 0; i < M.NP; i++) { const h = M.over[i], px = M.std[i * 3] + M.sn[i * 3] * h, py = M.std[i * 3 + 1] + M.sn[i * 3 + 1] * h, pz = M.std[i * 3 + 2] + M.sn[i * 3 + 2] * h, s = px < 0 ? -1 : 1, e = HUNG * Math.min(1, M.armW[i]), ex = px * s - arm0[0], ey = py - arm0[1], c = e ? Math.cos(e) : 1, n = e ? Math.sin(e) : 0, hx = arm0[0] + ex * c + ey * n, hy = arm0[1] - ex * n + ey * c; if (hy > (M.armW[i] > 0.5 || (sculpted && hx > arm0[0]) ? arm0[1] : 1.1) && hx < 0.31 && Math.abs(pz) < 0.23) { const k = Math.floor((s * hx + 0.32) / S) * 24 + Math.floor((pz + 0.24) / S); if (hy > T0[k]) T0[k] = hy; } } whole(T0); } return read(T0, x, z); };
  
  const near = (y, ang) => I[Math.floor(clamp((y - Y0) / V, 0, NY - 1)) * NA + (Math.floor((((ang / (2 * Math.PI)) % 1) + 1) % 1 * NA) % NA)];
  return { at, top: faces ? top : top0, top0, near, arm, wide: arm[0] / (sculpted || 1) - arm0[0], high: Y0 + high * V, sculpted };
}
const pts = endsOf, half = halfOf;

function goesWith(list, room, there, more) { const R = list.map((q) => room(q.s)), near = there?.find(([, , k]) => R.some((r) => [0, 1, 2].every((e) => r.lo[e] < k.hi[e] + 0.012 && r.hi[e] > k.lo[e] - 0.012))); if (!near) return null; const [m, f] = near, e = [0, 1, 2].map((k) => m[k] - f.c[k]), v = f.R ? by(f.R, e) : e; for (const q of list) q.frame = { ...f, push: f.push.map((x, k) => x + v[k] - e[k]), R: null, ...more }; return done({ shapes: list.map((q) => q.s) }, list); }

const FIRM = ["leather", "rubber", "paper", "glow"], HARD = ["metal", "glass", "wood", "stone", "bone", "ice", "brick"], LONG = 0.25;
const mid = (s) => { const p = pts(s); return [0, 1, 2].map((k) => (Math.min(...p.map((v) => v[k])) + Math.max(...p.map((v) => v[k]))) / 2); };

const measures = () => { const K = new Map(); return (s) => K.get(s) ?? K.set(s, measureOf(s)).get(s); };

function span(s, d) { const m = mid(s); return Math.max(...pts(s).map((p, i) => Math.abs(dot([p[0] - m[0], p[1] - m[1], p[2] - m[2]], d)) + half(s, d, Math.min(i, 1)))); }


export function lying(A, B, fy, kept, held, others = [], rear = null) {
  const of1 = measures(), half = (s, d, i) => of1(s).half(d, i), mid = (s) => of1(s).mid, span = (s, d) => of1(s).span(d), room = (s) => of1(s).room, touch = (a, b, e) => { const p = room(a.s), o = room(b.s); return [0, 1, 2].every((k) => p.lo[k] < o.hi[k] + e && p.hi[k] > o.lo[k] - e); };
  const solid = A.shapes.filter((s) => !s.carve), sh = /Shoulder$/.test(A.on), list = [];
  for (const s of solid) {
    const P = of1(s).ends.map((p, i) => { let l = Math.hypot(p[0], p[2]), d = l > 0.03 ? [p[0] / l, 0, p[2] / l] : [0, 0, A.on === "back" ? -1 : 1]; const h = half(s, d, Math.min(i, 1)), inner = dot(p, d) - h; return { p, d, h, gap: inner - plainAt(p[1], d[0], d[2]) }; });
    const len = P.length > 1 ? P.slice(1).reduce((a, q, i) => a + away(q.p, P[i].p), 0) : 0; list.push({ s, P, len, gap: Math.min(...P.map((q) => q.gap)), most: Math.max(...P.map((q) => q.gap)), vol: span(s, [1, 0, 0]) * span(s, [0, 1, 0]) * span(s, [0, 0, 1]) });
  }
  
  for (const q of list) { const c = mid(q.s); q.low = c[1] < 0.5; q.round = q.low || (Math.hypot(c[0], c[2]) < 0.06 && Math.min(span(q.s, [1, 0, 0]), span(q.s, [0, 0, 1])) > (B.sculpted && A.on === "neck" && (q.s.matter ?? "cloth") === "cloth" && (q.s.shape === "tube" || q.s.shape === "ring") ? 0.06 : 0.09)); }
  for (const q of list) if (q.low && list.some((o) => !o.round && touch(q, o, 0.003))) q.round = false;
  const goes = (there, more) => goesWith(list, room, there, more);
  if (!list.length || list.every((q) => q.round)) return null;
  if (sh) return shouldered(A, B, list, held);
  
  for (const q of list) { q.off = !q.round && fy(room(q.s).lo[1]) > B.high; if (q.round || q.off) q.gap = q.most = 9; }
  if (list.every((q) => q.round || q.off)) return goes(kept) ?? goes(others, { on: -1 });
  
  const lead = new Map(); for (const q of list) if (q.s.part) { const k = q.s.part * 2 + (q.s.m < 0 ? 1 : 0), m = lead.get(k); if (m) q.of = m; else lead.set(k, q); }
  const least = Math.min(...list.map((q) => q.gap));
  
  if (least > 0.016) { const with9 = goes(kept); if (with9) return with9; }
  if (least > 0.1) return kept?.length ? follows(list, kept) : null;
  const near = Math.max(0.022, least + 0.012), frames = [];
  for (const q of list) q.strap = A.on === "chest" && q.most < 0.16 && q.len > 0.3 && q.P[0].p[0] * q.P[q.P.length - 1].p[0] < 0;
  
  const bends = (q) => !q.s.stiff && (q.s.shape === "curve" || !(FIRM.includes(q.s.matter) || HARD.includes(q.s.matter)) || (q.len > LONG && !HARD.includes(q.s.matter) && Math.max(...q.s.r) < 0.034 && Math.max(...q.s.r) - Math.min(...q.s.r) < 0.002));
  
  const spines = []; if (!held) for (const q of list) { const s = q.s, box = s.shape === "box" && !s.bend && !s.twist; if (q.s.part || q.round || q.gap > near || !(box || (s.shape === "curve" ? s.stiff : q.P.length === 2)) || bends(q)) continue; const [e0, e1] = box ? line(s) : [q.P[0].p, q.P.at(-1).p], l = away(e0, e1), u = e1.map((v, k) => (v - e0[k]) / l); const c = mid(s), high = l * Math.abs(u[1]); const [thin, thick = thin] = box ? [...s.size].sort((a, b) => a - b) : [Math.max(...s.r)]; q.thick = thick; if (!(q.most < near + 0.02 && high > (s.shape === "lathe" ? 0.06 : LONG))) { if (!(rear !== null && l > Math.max(LONG, 8 * thin) && 2 * high < l && c[2] < -Math.abs(c[0]))) continue; q.level = true; } q.long = l; q.down = u.map((v) => (u[1] > 0 ? -v : v)); q.top = c.map((v, k) => v - (q.down[k] * l) / 2);  q.deep = box ? (d) => back(turnRows(s.turn)).reduce((a, v, k) => a + Math.abs(dot(v, d)) * s.size[k], (-Math.abs(dot(u, d)) * l) / 2) : s.shape === "lathe" ? (d) => half(s, d) : () => q.thick; spines.push(q); }
  
  for (const sp of spines.sort((a, b) => b.long - a.long)) { if (sp.of) continue; sp.spine = true; const own = [sp]; for (let i = 0; i < own.length; i++) for (const q of list) if (!q.round && !q.of && !q.spine && !bends(q) && touch(q, own[i], sp.thick)) { q.of = sp; own.push(q); }
    if (sp.level || (rear !== null && A.on === "back" && own.length === list.length)) { const lain = slung({ ...A, shapes: own.map((q) => q.s) }, fy, ...rear()); for (const q of own) q.frame = lain?.of.get(q.s); } }
  
  if (B.sculpted && A.on === "chest") for (const side of [-1, 1]) { const own = list.filter((q) => { const c = mid(q.s); return !q.round && q.s.shape !== "curve" && c[0] * side > 0.14 && Math.abs(c[2]) < 0.06 && c[1] >= B.arm[1]; }); if (own.length) shouldered({ on: side > 0 ? "leftShoulder" : "rightShoulder", shapes: own.map((q) => q.s) }, B, own, held); }
  for (const q of list) {
    const { s, P } = q; if (q.frame || q.of || (q.gap > near && !q.strap)) continue; const lift = (p, d, h, gap) => { const y = fy(p[1]), a = Math.atan2(d[0], d[2]), r = B.at(y, a) + clamp(gap - Math.max(0, least), -0.8 * h, 0.0015) + h; return [d[0] * r, y, d[2] * r]; };
    
    if (!q.spine && q.len > 0.06 && Math.max(...s.r) < 0.034 && (q.most < near + 0.02 || q.strap)) {
      const n = Math.max(3, Math.min(14, Math.round(q.len / 0.028))), L = []; for (let i = 0; i <= n; i++) { const u = (i / n) * (P.length - 1), k = Math.min(P.length - 2, Math.floor(u)), f = u - k, p = [0, 1, 2].map((e) => mix(P[k].p[e], P[k + 1].p[e], f)), l = Math.hypot(p[0], p[2]), d = l > 0.03 ? [p[0] / l, 0, p[2] / l] : P[k].d; L.push(lift(p, d, mix(s.r[0], s.r[s.r.length - 1], i / n), mix(P[k].gap, P[k + 1].gap, f))); }
      
      const S2 = L.map((p, i) => { const a = L[Math.max(0, i - 1)], b = L[Math.min(n, i + 1)], m = [0, 1, 2].map((k) => (a[k] + 2 * p[k] + b[k]) / 4), r = Math.hypot(p[0], p[2]), rm = Math.hypot(m[0], m[2]); return rm >= r ? m : [p[0], m[1], p[2]]; });
      q.made = { ...s, shape: "curve", points: S2 }; delete q.made.to; q.rides = B.near;  const [e0, e1] = [S2[0], S2[S2.length - 1]]; if ((A.on === "hips" || A.on === "belly") && Math.abs(e0[1] - e1[1]) > 0.5 * q.len) [q.foot, q.top] = e0[1] < e1[1] ? [e0, e1] : [e1, e0]; continue;
    }
    
    
    const hung = q.spine === true, whole = q.most < near + 0.02, end = P.reduce((a, b) => (b.gap < a.gap ? b : a)), c = hung ? q.top : whole ? mid(s) : end.p, l = Math.hypot(c[0], c[2]), d = l > 0.03 ? [c[0] / l, 0, c[2] / l] : P[0].d, u = [d[2], 0, -d[0]], hu = whole ? Math.min(0.14, span(s, u)) * 0.8 : end.h, hy = whole && !hung ? Math.min(0.2, span(s, [0, 1, 0])) * 0.8 : 0, h = hung ? q.deep(d) : whole ? span(s, d) : end.h, y0 = fy(c[1]), a0 = Math.atan2(d[0], d[2]), r0 = Math.max(0.05, B.at(y0, a0)), along = (t, v) => { const e = Math.asin(clamp(t / r0, -0.95, 0.95)); return B.at(y0 + v, a0 + e) * Math.cos(e); };
    let lean = hy > 0.012 ? clamp((along(0, hy) - along(0, -hy)) / (2 * hy), -0.9, 0.9) : 0, on = -9, sum = 0; for (const t of [-1, -0.5, 0, 0.5, 1]) for (const v of [-1, -0.5, 0, 0.5, 1]) { const r = along(t * hu, v * hy) - lean * v * hy; on = Math.max(on, r); if (Math.abs(t) < 0.8) sum += r / 15; }
    
    if (Math.max(hu, hy) > 0.06) on = mix(on, sum, 0.5);
    const inner = dot(c, d) - h, gap = inner - plainAt(c[1], d[0], d[2]) - Math.max(0, least); let out = h - 0.003 + clamp(gap, -0.55 * 2 * h, 0);
    
    if (hung) { const n = Math.max(4, Math.round(q.long / 0.03)), needs = []; let most = 0, best = null; for (let i = 1; i <= n; i++) { const p = c.map((v, e) => v + (q.down[e] * q.long * i) / n), L = c[1] - p[1]; if (L < 0.03) continue; const x = d[0] * (on + out) + p[0] - c[0], z = d[2] * (on + out) + p[2] - c[2], need = B.at(y0 - L, Math.atan2(x, z)) + 0.003 + h - Math.hypot(x, z); needs.push([need, L]); if (need > most) most = need; } for (let a = 0; a < most + 0.005; a += 0.01) { let t = 0; for (const [need, L] of needs) t = Math.max(t, (need - a) / L); t = Math.min(t, 0.9); const cost = 2 * a + t * q.long; if (!best || cost < best[0] - 1e-9) best = [cost, a, t]; } out += best[1]; lean = -best[2]; }
    const k = 1 / Math.hypot(1, lean), up = [d[0] * lean * k, k, d[2] * lean * k], outw = [d[0] * k, -lean * k, d[2] * k];
    let R = lean ? [0, 1, 2].map((i) => [0, 1, 2].map((j) => u[i] * u[j] + up[i] * (j === 1 ? 1 : 0) + outw[i] * d[j])) : null;
    
    if (whole && (s.shape === "box" || (s.part && s.shape === "slab")) && c[1] < 1.45) { const w = Math.max(0.02, hu),  su = [-1, -0.5, 0.5, 1].reduce((a, t) => a + [-0.5, 0, 0.5].reduce((b, v) => b + t * along(t * w, v * hy), 0), 0) / (7.5 * w), n = [d[0] - u[0] * su, 0, d[2] - u[2] * su], T = back(turnRows(s.turn)); let f = null, best = 0.6; for (const k of [0, 2]) { const a = T[k], e = a[0] * d[0] + a[2] * d[2]; if (Math.abs(a[1]) < 0.4 && Math.abs(e) > best) { best = Math.abs(e); f = e > 0 ? a : a.map((v) => -v); } } if (f) { let yaw = Math.atan2(n[0], n[2]) - Math.atan2(f[0], f[2]); yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); if (Math.abs(yaw) < 0.8) { const Y = turnRows([0, (yaw * 180) / Math.PI, 0]); R = R ? times(R, Y) : Y; } } }
    const push = [0, 1, 2].map((i) => (i === 1 ? y0 : d[i] * on) + outw[i] * out - c[i]);
    
    if (hung) { let clear = 0; for (const o of list) if (o === q || o.of === q) for (const p of of1(o.s).hull) { const r0 = [p[0] - c[0], p[1] - c[1], p[2] - c[2]], r = R ? by(R, r0) : r0, x = c[0] + push[0] + r[0], z = c[2] + push[2] + r[2]; clear = Math.max(clear, B.at(c[1] + push[1] + r[1], Math.atan2(x, z)) + 0.003 - Math.hypot(x, z)); } push[0] += d[0] * clear; push[2] += d[2] * clear; }
    
    if (whole && !hung && s.shape !== "curve") { const told = 0.003 + clamp(-gap, 0, 1.1 * h),  Q = (s.shape === "box" || s.shape === "slab") && Math.max(hu, hy) <= 0.06 ? [-0.5, 0, 0.5] : [], under = Q.flatMap((a) => Q.map((b) => c.map((v, e) => v + u[e] * a * hu - d[e] * h + (e === 1 ? b * hy : 0)))), at9 = (p, deep) => { const r = [p[0] - c[0], p[1] - c[1], p[2] - c[2]]; return [...(R ? by(R, r) : r), deep]; },  H = of1(s).hull.concat(under).map((p) => at9(p, told)).concat(list.filter((o) => o.of === q).map((o) => { const p = mid(o.s), l = Math.hypot(p[0], p[2]) || 1; return at9(p, 0.003 + Math.max(0, plainAt(p[1], p[0] / l, p[2] / l) - l)); })), deepest = (t) => { let m = -9; for (const r of H) { const x = c[0] + push[0] + d[0] * t + r[0], y = c[1] + push[1] + r[1], z = c[2] + push[2] + d[2] * t + r[2], e = B.at(y, Math.atan2(x, z)) - Math.hypot(x, z) - r[3]; if (e > m) m = e; } return m; }; let a = -0.12, b = 0.06; for (let k = 0; k < 9; k++) { const t = (a + b) / 2; if (deepest(t) > 0) a = t; else b = t; } if (b < 0.055) { push[0] += d[0] * b; push[2] += d[2] * b; } }
    
    if (A.spread && Math.abs(c[0]) > 0.06) push[0] = 0;
    
    const t = [c[0] - d[0] * h, c[1], c[2] - d[2] * h], e = [t[0] - c[0], 0, t[2] - c[2]], v = R ? by(R, e) : e; q.frame = { c: t, push: [0, 1, 2].map((k) => c[k] + push[k] + v[k] - t[k]), R, on: B.near(y0, a0) }; frames.push(q);
  }
  joins(frames, room, mid);
  for (const q of list) if (q.of?.frame) q.frame = q.of.frame;
  for (const q of list) { if (q.made || q.frame || q.round) continue; const m = mid(q.s); let best = null, bd = 9; for (const f of frames) { const n = mid(f.s), e = Math.max(0, away(m, n) - span(f.s, [0, 1, 0])); if (e < bd) { bd = e; best = f; } }  const L = list.find((o) => o.made && touch(q, o, 0.003)) ?? (best ? null : list.find((o) => o.made)); if (!L) { if (best) q.frame = best.frame; } else { const p = L.P.reduce((a, b) => (away(m, b.p) < away(m, a.p) ? b : a)), g = L.made.points[Math.round((L.P.indexOf(p) / (L.P.length - 1)) * (L.made.points.length - 1))]; q.frame = { c: p.p, push: [0, 1, 2].map((k) => g[k] - p.p[k]), R: null, on: B.near(g[1], Math.atan2(g[0], g[2])) }; } }
  return done(A, list);
}


function flatOn(hull, p, u) {
  const unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); }, w = unit([-u[2] * u[0], -u[2] * u[1], 1 - u[2] * u[2]]), s = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], wide = (d) => { const t = hull.map((g) => dot(d, [g[0] - p[0], g[1] - p[1], g[2] - p[2]])); return Math.max(...t) - Math.min(...t); };
  if (wide(w) < 1.5 * wide(s)) return [[1, 0, 0], [0, 1, 0], [0, 0, 1]]; const m = s[1] > 0 ? -1 : 1; return [0, 1, 2].map((i) => [0, 1, 2].map((j) => u[i] * u[j] + m * (s[i] * w[j] - w[i] * s[j])));
}
const away = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

function line(s) { if (s.points) return [s.points[0], s.points.at(-1)]; const wide = s.r === undefined ? 0 : Math.max(...[s.r].flat()), down = (c, a) => { const u = [0, 1, 0].map((v, k) => v - a[k] * a[1]), l = Math.hypot(...u), w = l > 0.2 ? u.map((v) => v / l) : [1, 0, 0]; return [1, -1].map((m) => c.map((v, k) => v + m * w[k] * wide)); }; if (s.to) { const l = away(s.at, s.to); return l < wide ? down(s.at.map((v, k) => (v + s.to[k]) / 2), s.to.map((v, k) => (l > 1e-6 ? (v - s.at[k]) / l : +(k === 2)))) : [s.at, s.to]; } const size = s.size ?? (s.shape === "slab" ? [0, Math.max(...s.runs[0].filter((_, i) => i % 2)), 0] : null); if (!size) return down(s.at, [0, 0, 1]); const k = size.indexOf(Math.max(...size)), u = back(turnRows(s.turn))[k]; return [1, -1].map((m) => s.at.map((v, e) => v + m * u[e] * size[k])); }

export function slung(A, fy, stands, near, kept) {
  const of1 = measures(), Q = A.shapes.filter((s) => !s.carve).map((s) => ({ s })); const long = (q) => away(...line(q.s));
  { const with9 = kept ? goesWith(Q, (s) => of1(s).room, kept) : null; if (with9) return with9; }
  const main = Q.reduce((a, b) => (long(b) > long(a) ? b : a)), [p0, e0] = line(main.s).sort((a, b) => b[1] - a[1]), l0 = long(main), u0 = e0.map((v, k) => (v - p0[k]) / l0), T = Q.flatMap((q) => of1(q.s).hull.map((g) => dot(u0, [g[0] - p0[0], g[1] - p0[1], g[2] - p0[2]]))), [p, e] = [Math.min(0, ...T), Math.max(l0, ...T)].map((t) => p0.map((v, k) => v + u0[k] * t)), flat = flatOn(Q.flatMap((q) => of1(q.s).hull), p, u0);
  
  if (Math.hypot(u0[0], u0[1]) < Math.abs(u0[2])) return null;
  
   const toward9 = of1(main.s).hull.map((g) => by(flat, g.map((v, i) => v - p[i]))[2]), press = A.caped ? -0.003 : (Math.max(...toward9) - Math.min(...toward9)) / 7;
  const l1 = away(p, e), u1 = e.map((v, k) => (v - p[k]) / l1), asks = [], along = [], ask = (x, y, t, near) => { if (y > 1.45) return false; const at = clamp(t, 0, 1); asks.push(at, Math.max(0.02, -(stands(x, y + fy(p[1]) - p[1]) ?? 0)) + near - press, Math.max(at, 0.02)); return true; };
  const bulk = (q) => { const { lo, hi } = of1(q.s).room; return (hi[0] - lo[0]) * (hi[1] - lo[1]) * (hi[2] - lo[2]); }, most = Math.max(...Q.map(bulk));  for (const q of Q) { if (bulk(q) < 0.12 * most) continue; let t0 = 9, t1 = -9, x = 0, near = -9; const H = of1(q.s).hull, by1 = (g) => { const r = by(flat, g.map((v, i) => v - p[i])), t = dot(u1, r) / l1; return [r, t, r[2] - u1[2] * t * l1]; }; for (const g of H) { const [r, t, toward] = by1(g); ask(p[0] + r[0], p[1] + r[1], t, toward); t0 = Math.min(t0, t); t1 = Math.max(t1, t); x += (r[0] - u1[0] * t * l1) / H.length; near = Math.max(near, toward); }  const c = [0, 1].map((k) => H.reduce((s, g) => s + g[k], 0) / H.length); if (H.some((g) => Math.hypot(g[0] - c[0], g[1] - c[1]) > 0.08)) for (const g of H) { const [r, t, toward] = by1(g); for (const f of [0.35, 0.7]) ask(mix(c[0], p[0] + r[0], f), mix(c[1], p[1] + r[1], f), mix((t0 + t1) / 2, t, f), mix(toward, near, 1 - f * f)); } for (let i = 0; i <= 6; i++) { const t = mix(t0, t1, i / 6), m = [0, 1, 2].map((k) => mix(p[k], e[k], t)); if (ask(m[0] + x, m[1], t, near)) along.push(asks.at(-3), asks.at(-2)); } }
   let best = null, least = Infinity; for (let a = 0; a < 0.32; a += 0.004) { let b = 0, left = 0; for (let i = 0; i < asks.length; i += 3) { const rest = asks[i + 1] - a * (1 - asks[i]); if (rest > 0) { const at = rest / asks[i + 2]; if (at > b) b = at; } } for (let i = 0; i < along.length; i += 2) left += (mix(a, b, along[i]) - along[i + 1]) ** 2; if (left < least) { least = left; best = [a, b]; } } if (!best) return null;
  const P = [p[0], fy(p[1]), -best[0]], E = [e[0], fy(p[1]) + e[1] - p[1], -best[1]], unit = (a, b) => { const v = [0, 1, 2].map((k) => b[k] - a[k]), l = Math.hypot(...v) || 1; return v.map((x) => x / l); }, u = unit(p, e), v = unit(P, E), w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], c = dot(u, v), k = 1 / (1 + c), R = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (i === j ? c : 0) + w[i] * w[j] * k + (i === j ? 0 : (j === (i + 1) % 3 ? -1 : 1) * w[3 - i - j])));
  const push = P.map((x, i) => x - p[i]);
  main.frame = { c: p, push, R: R.map((row) => [0, 1, 2].map((j) => row[0] * flat[0][j] + row[1] * flat[1][j] + row[2] * flat[2][j])), on: near(fy(mix(p[1], e[1], 0.4))) }; for (const q of Q) if (q !== main) q.frame = main.frame; return done(A, Q);
}
function done(A, list) { const of = new Map(), shapes = []; let i = 0; for (const s of A.shapes) { if (s.carve) { shapes.push(s); continue; } const q = list[i++], t = q.made ?? s; shapes.push(t); if (q.frame && !q.made) {  const { lo, hi } = roomOf(q.s), cord = list.find((c) => { if (!c.foot) return false; const p = c.P.reduce((a, b) => (b.p[1] > a.p[1] ? b : a)).p; return [0, 1, 2].every((k) => p[k] > lo[k] - 0.03 && p[k] < hi[k] + 0.03); }); of.set(t, cord ? { ...q.frame, foot: cord.foot, top: cord.top } : q.frame); } else if (q.made && q.rides) of.set(t, { rides: q.rides, foot: q.foot }); } return { shapes, of, frames: list.filter((q) => q.frame).map((q) => [mid(q.s), q.frame, roomOf(q.s)]) }; }
function follows(list, kept) { for (const q of list) { const m = mid(q.s); let best = null, bd = 9; for (const [n, f] of kept) { const e = away(m, n); if (e < bd) { bd = e; best = f; } } if (bd < 0.25) q.frame = best; } return done({ shapes: list.map((q) => q.s) }, list); }

function joins(frames, room, mid, apart = false) {
  const box = (q) => { const r = room(q.s); return [0, 1, 2].map((k) => [r.lo[k], r.hi[k]]); }, wide = (q) => { const r = room(q.s), d = [0, 1, 2].map((k) => (r.hi[k] - r.lo[k]) / 2); return (d[0] + d[2]) * d[1]; }, big = frames.slice().sort((a, b) => wide(b) - wide(a));
  for (let i = 0; i < big.length; i++) for (let j = 0; j < i; j++) { const a = box(big[i]), b = box(big[j]), m = mid(big[i].s), n = mid(big[j].s); if (!(apart && big[i].s.shape !== big[j].s.shape) && wide(big[i]) > 0.7 * wide(big[j]) && away(m, n) > 0.02) continue; if ([0, 1, 2].every((k) => a[k][0] < b[k][1] + 0.003 && a[k][1] > b[k][0] - 0.003)) { big[i].frame = big[j].frame; break; } }
}




function shouldered(A, B, list, held) {
  const side = A.on[0] === "l" ? 1 : -1, TOP = 1.376, lies = (q) => (q.s.shape === "curve" ? mid(q.s)[1] - span(q.s, [0, 1, 0]) >= TOP - 0.06 : mid(q.s)[1] >= B.arm[1]), domed = (s) => s.shape === "ball" && span(s, [1, 0, 0]) * 0.8 >= 0.06 && mid(s)[1] - span(s, [0, 1, 0]) < TOP, worn = list.some((q) => lies(q) && domed(q.s)), W = worn ? 0 : side * B.wide, top = worn ? B.top0 : B.top, lain = list.filter((q) => q.s.shape !== "curve" && lies(q)), far = lain.length ? Math.max(...lain.map((q) => side * mid(q.s)[0])) : 0, inn = far > 0.135 ? -side * Math.min(0.04, far - 0.135) : 0; let dy = null, out = 0;
  for (const q of list) { const s = q.s, c = mid(s), hy = span(s, [0, 1, 0]), hx = span(s, [1, 0, 0]), low = c[1] - hy; if (!lies(q)) continue;
    const post = s.to && Math.abs(s.to[1] - s.at[1]) > 0.7 * q.len, x0 = clamp(c[0] + inn, -0.24, 0.24), z0 = clamp(c[2], -0.1, 0.1), w = Math.min(0.06, hx * 0.8), t = [-1, 0, 1].map((k) => top(x0 + W + k * w, z0)), dome = domed(s), lean = post || (s.shape === "ball" && !dome) ? 0 : clamp((t[2] - t[0]) / (2 * w), -0.8, 0.8), on = post ? Math.min(...t) : (t[0] + 2 * t[1] + t[2]) / 4, k = 1 / Math.hypot(1, lean), to = dome ? Math.max(...t.map((v, i) => v - hy * Math.sqrt(1 - (((i - 1) * w) / hx) ** 2))) - hy + 0.003 : on - (post ? 0.006 : 0.003) + clamp(low - TOP, -0.8 * hy, 0);
    q.frame = { c, push: [inn + W, to - low, 0], R: lean ? [[k, -lean * k, 0], [lean * k, k, 0], [0, 0, 1]] : null }; dy = dy === null ? to - low : Math.max(dy, to - low); }
  for (const q of list) { if (q.s.shape !== "curve") continue; const hi = q.P.reduce((a, b) => (b.p[1] > a.p[1] ? b : a)).p; if (hi[1] > TOP - 0.08 && dy === null) dy = (top(clamp(hi[0], -0.15, 0.15) + W, clamp(hi[2], -0.1, 0.1)) || TOP) + Math.max(...q.s.r) - hi[1]; }
  for (const q of list) { if (q.frame || q.s.shape === "curve") continue; const c = mid(q.s); for (const v of [-0.8, 0, 0.8]) { const y = c[1] + v * span(q.s, [0, 1, 0]) + (dy ?? 0); for (const z of [-0.06, 0, 0.06]) { const r = B.at(y, Math.atan2(side * 0.15 + W, z)), x = Math.sqrt(Math.max(0, r * r - z * z)); out = Math.max(out, x + 0.004 - (side * (c[0] + W) - span(q.s, [1, 0, 0]))); } } }
  for (const q of list) { if (q.frame) continue; const go = (p) => { const w = smooth(1.34, 1.2, p[1]), x = side * Math.min(side * p[0], mix(0.15, 9, smooth(0, 0.25, w))); return [x + W + side * out * w, p[1] + (dy ?? 0), p[2]]; }; if (q.s.shape === "curve") q.made = { ...q.s, points: q.s.points.map(go) }; else q.frame = { c: mid(q.s), push: [side * out + W, dy ?? 0, 0], R: null }; }
  
  joins(list.filter((q) => q.s.shape !== "curve" && lies(q)), roomOf, mid, !held);
  return done(A, list);
}

export function atHeadSide(shapes, wide, narrow, hair) {
  const side = (y, z) => 0.0752 * wide * Math.sqrt(Math.max(0.16, 1 - ((z + 0.004) / 0.1) ** 2 - ((y - 1.59) / 0.125) ** 2)) + hair, go = (p, r) => { const s = p[0] < 0 ? -1 : 1, x = (side(p[1], p[2]) + r * 0.6) / narrow; return Math.abs(x - s * p[0]) < 0.06 ? [s * x, p[1], p[2]] : p; };
  return shapes.map((s) => { if (s.carve || s.shape === "ring") return s; const r = s.to ? Math.max(...s.r) : half(s, [1, 0, 0]), P = pts(s); if (!P.every((p) => Math.abs(p[0]) > 0.062 && Math.abs(p[2]) < 0.09 && p[1] > 1.535 && p[1] < 1.67 && r < 0.03)) return s; const t = go(P[0], r); return s.shape === "curve" ? { ...s, points: s.points.map((p) => go(p, r)) } : s.to ? { ...s, at: t, to: go(s.to, r) } : { ...s, at: s.at.map((v, k) => v + t[k] - P[0][k]) }; });
}

;$run.rule=2;$module("avatar/lie.js",$m,{});
