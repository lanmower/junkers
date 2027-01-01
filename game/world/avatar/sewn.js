import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./sewn.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};


import { v3, clamp, smooth, MATTER, FABRIC } from "./person.js";
import { flatNet } from "./cloth.js";
import { BARE, strung, between, lineAt } from "./cuts.js";
import { lock } from "./fur.js";

import * as cuts from "./cuts.js";
import { breakOf, collared, ground, hoodDown, hoodUp, sewsCollar, zipsOn } from "./collars.js";
import { cowled, scarf } from "./scarf.js";

function curled(pts, m, n) { const out = []; let x = 0, y = 0, turn = 0; for (let k = 0; k < m; k++) { let w = 0; const arc = [0]; for (let r = 1; r < n; r++) arc.push((w += v3.len(v3.sub(pts[k * n + r], pts[k * n + r - 1])))); if (k) { const a = v3.len(v3.sub(pts[k * n], pts[(k - 1) * n])), b = v3.len(v3.sub(pts[k * n + n - 1], pts[(k - 1) * n + n - 1])), d = -(b - a) / Math.max(w, 0.004); turn += d / 2; x += a * Math.cos(turn); y += a * Math.sin(turn); turn += d / 2; } for (let r = 0; r < n; r++) out.push([x - Math.sin(turn) * arc[r], y + Math.cos(turn) * arc[r]]); } return out; }


function quartered(all, idx, n) { if (idx.length * 2 === all.length) return all; const out = new Float32Array(idx.length * 2); for (let f = 0; f < idx.length; f += 3) { const t = [idx[f], idx[f + 1], idx[f + 2]], a = Math.min(...t.map((v) => Math.floor(v / n))), b = Math.min(...t.map((v) => v % n)); t.forEach((v, k) => { const i = ((a * (n - 1) + b) * 6 + [0, 5, 1, 2][(Math.floor(v / n) - a) * 2 + (v % n) - b]) * 2; out[(f + k) * 2] = all[i]; out[(f + k) * 2 + 1] = all[i + 1]; }); } return out; }
function unrolled(pts, m, n) { const st = curled(pts, m, n), out = new Float32Array((m - 1) * (n - 1) * 12), far = (a, b) => v3.len(v3.sub(pts[a], pts[b])), meet = (p, q, a, b) => { const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1e-6, t = (a * a - b * b + l * l) / (2 * l), h = Math.sqrt(Math.max(0, a * a - t * t)); return [p[0] + (dx * t + dy * h) / l, p[1] + (dy * t - dx * h) / l]; };
  for (let b = 0; b + 1 < n; b++) { const L = [[[0, 0], [0, far(b, b + 1)]]]; for (let k = 0; k + 1 < m; k++) { const i = k * n + b, [p, s] = L[k], r = meet(p, s, far(i, i + n + 1), far(i + 1, i + n + 1)), q = meet(p, r, far(i, i + n), far(i + n, i + n + 1)); L.push([q, r]); }
    let mx = 0, my = 0, gx = 0, gy = 0, c = 0, s1 = 0; const w = 1 / (2 * m); L.forEach((l, k) => l.forEach((p, e) => { const g = st[k * n + b + e]; mx += p[0] * w; my += p[1] * w; gx += g[0] * w; gy += g[1] * w; })); L.forEach((l, k) => l.forEach((p, e) => { const g = st[k * n + b + e], x = p[0] - mx, y = p[1] - my, u = g[0] - gx, v = g[1] - gy; c += x * u + y * v; s1 += x * v - y * u; })); const l1 = Math.hypot(c, s1) || 1; c /= l1; s1 /= l1;
    for (let k = 0; k + 1 < m; k++) { const o = (k * (n - 1) + b) * 12; [L[k][0], L[k + 1][0], L[k + 1][1], L[k][0], L[k + 1][1], L[k][1]].forEach((p, e) => { const q = [gx + c * (p[0] - mx) - s1 * (p[1] - my), gy + s1 * (p[0] - mx) + c * (p[1] - my)]; out[o + e * 2] = q[0]; out[o + e * 2 + 1] = q[1]; }); } }
  return out; }

let ASKED9 = new Int32Array(4096), asked9 = 0;
function faceAt(C, by, at, u, v, o, w, ax, s) { const F = C.fan(); asked9++; let f1 = -1, fd = -9, g1 = null; for (const i of by) for (let k = F.from[i]; k < F.from[i + 1]; k++) { const f = F.to[k]; if (f >= ASKED9.length) { const more = new Int32Array(2 * f); more.set(ASKED9); ASKED9 = more; } if (ASKED9[f] === asked9) continue; ASKED9[f] = asked9; const [x, y, z] = F.of(f), X = at(z, o), Y = at(z, w), a = at(x, o) - X, c = at(x, w) - Y, d = at(y, o) - X, e = at(y, w) - Y, D = a * e - d * c; if (Math.abs(D) < 1e-10) continue; const g = ((u - X) * e - d * (v - Y)) / D, h = (a * (v - Y) - (u - X) * c) / D; if (g < -1e-4 || h < -1e-4 || g + h > 1.0001) continue; const k9 = s * (g * at(x, ax) + h * at(y, ax) + (1 - g - h) * at(z, ax)); if (k9 > fd) { fd = k9; f1 = f; g1 = [g, h, 1 - g - h]; } } return f1 < 0 ? null : C.placeOn(f1, g1); }
const L = 0.012, own = (q) => typeof q === "object", key = (x, y, z) => (Math.floor(x / L) + 200) * 1e6 + (Math.floor(y / L) + 200) * 1e3 + Math.floor(z / L) + 200; function under(G, pts, x, y, z) { let best = 0.00016, on = -1; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) for (const q of G.get(key(x + a * L, y + b * L, z + c * L)) ?? []) { const p = pts[q], d = (p[0] - x) ** 2 + (p[1] - y) ** 2 + (p[2] - z) ** 2; if (d < best) { best = d; on = q; } } return on; }
const NECKS = ["HEAD", "backed", "bells", "hangsBy", "hooded", "offArm", "onHead", "onSkull", "presses"];
export function sewing(C) {
   if (C.cut === undefined || NECKS.some((k) => C[k] === undefined)) C.cut = C.held = true; C.whole ??= (f) => f();
  const { lo, waved, ow, bones, bw, NP, beside, put, lay, M } = C, tmp = [0, 0, 0],  W = new Float64Array(4 * NP).fill(NaN), held = (i) => { const o = 4 * i, h = C.over[i]; if (h !== W[o + 3]) { W[o + 3] = h; for (let k = 0; k < 3; k++) W[o + k] = C.worn(i, k); } return o; }, at = (i, k) => W[held(i) + k];
  
  function net(pts, by, idx, o) { C.over9?.push({ at: pts, by, idx });
    const stands = () => pts.map((_, i) => C.stood(P3[i * 3], P3[i * 3 + 1], P3[i * 3 + 2], own(by[i]) ? by[i].b : bones, own(by[i]) ? by[i].w : bw, own(by[i]) ? 0 : by[i] * 4, [0, 0, 0]));
    const N = pts.length, P3 = new Float32Array(N * 3); for (let k = 0; k < N; k++) { if (own(by[k])) C.putBy(pts[k], by[k], tmp); else put(pts[k][0], pts[k][1], pts[k][2], by[k], tmp); P3.set(tmp, k * 3); }  if (o.sits && C.before) { const m = [0, 0, 0]; for (let k = 0; k < N * 3; k++) m[k % 3] += P3[k] / N; const d = C.before(m[0], m[1]) + o.sits - m[2]; if (Math.abs(d) < 0.012) for (let k = 2; k < N * 3; k += 3) P3[k] += d; }
     if (o.clears && C.before) for (let k = 0; k < N; k++) if (pts[k][2] > 0.02) { const d = C.before(P3[k * 3], P3[k * 3 + 1]) + o.clears[k] - P3[k * 3 + 2]; if (d > 0 && d < 0.03) P3[k * 3 + 2] += d; }
    let turn = o.flip; if (turn === undefined) { let s = 0; for (let f = 0; f < idx.length; f += 3) { const a = pts[idx[f]], n = v3.cross(v3.sub(pts[idx[f + 1]], a), v3.sub(pts[idx[f + 2]], a)), q = by[idx[f]], i = q.i ?? q; s += own(i) ? n[0] * a[0] + n[2] * a[2] : n[0] * ow[i * 3] + n[1] * ow[i * 3 + 1] + n[2] * ow[i * 3 + 2]; } turn = s < 0; } C.necks9?.push({ p: P3, C: idx, turn }); const nr = C.facing(idx, P3, N), flip = turn ? -1 : 1,  lain = pts.map((p, v) => { const i = own(by[v]) ? by[v].i : by[v]; return i >= 0 ? near(p, i) : -1; });  o.out?.forEach((n, v) => { if (n) for (let e = 0; e < 3; e++) nr[v * 3 + e] = n[e] * flip; });  if (o.shut) for (let n = o.across ?? o.rows, a = 0, b = (N - n) * 3; a < n * 3; a += 3, b += 3) { const n = v3.norm([0, 1, 2].map((e) => nr[a + e] + nr[b + e])); for (let e = 0; e < 3; e++) nr[a + e] = nr[b + e] = n[e]; } const laid = o.asLaid || !(o.print || (o.cell ?? 0) > 106) ? null : o.rows ? quartered(unrolled(stands(), N / o.rows, o.rows), idx, o.rows) : flatNet(Float32Array.from(stands().flat()), idx, (v) => { const s = o.strip?.[v]; return s ? [s[0], s[1]] : [pts[v][0], pts[v][1]]; }, o.panels ?? 1, o.panel);  if (laid && o.slant) { const c = Math.cos(o.slant), s = Math.sin(o.slant); for (let k = 0; k < laid.length; k += 2) { const x = laid[k], y = laid[k + 1]; laid[k] = c * x - s * y; laid[k + 1] = s * x + c * y; } } for (let f = 0; f < idx.length; f += 3) for (const q of turn ? [0, 2, 1] : [0, 1, 2]) { const v = idx[f + q],  put9 = o.back ? (...a) => C.layBack(o.back[v], ...a) : lay, bv = by[v], e = own(bv) ? 0 : bv * 4, p3 = [P3[v * 3], P3[v * 3 + 1], P3[v * 3 + 2]], n3 = [nr[v * 3] * flip, nr[v * 3 + 1] * flip, nr[v * 3 + 2] * flip]; if (o.signs) C.signs?.(p3, n3, own(bv) ? { b: bv.rides ?? bv.b, w: bv.shares ?? bv.w } : bv); put9(p3, n3, o.ao ? o.ao[v] : 1, o.tones ? o.tones[v] : o.tone, o.matter, o.tone2 ?? o.tone, o.print ?? 0,  o.about ?? [0, 0], laid ? [turn ? -laid[(f + q) * 2] : laid[(f + q) * 2], laid[(f + q) * 2 + 1]] : o.strip ?  (o.finer ? o.strip[v].map((q) => q * o.finer) : o.strip[v]) : [0, 0], own(bv) ? bv.rides ?? bv.b : bones.subarray(e, e + 4), own(bv) ? bv.shares ?? bv.w : bw.subarray(e, e + 4), o.cell ?? 0, o.flag ?? 0, o.edge ? o.edge[v] : 255, o.size ?? 0, bv.hung, lain[v]); }
  }
  const grid = (A, B, closed) => { const idx = []; for (let a = 0; a + 1 < A; a++) for (let b = 0; b + (closed ? 0 : 1) < B; b++) { const b2 = (b + 1) % B, p = a * B + b, q = (a + 1) * B + b, r = (a + 1) * B + b2, s = a * B + b2; idx.push(p, q, r, p, r, s); } return idx; };
  
  const off = (p, i) => { const x = p[0] - at(i, 0), y = p[1] - at(i, 1), z = p[2] - at(i, 2); return x * x + y * y + z * z; };
  const NB = beside(), near = (p, from) => { let b = from.i ?? from, bd = off(p, b); for (let go = true; go; ) { go = false; for (let k = NB.from[b], e = k + NB.n[b]; k < e; k++) { const d = off(p, NB.to[k]); if (d < bd) { bd = d; b = NB.to[k]; go = true; break; } } } return b; };
  
  const onto = (p, from) => C.onFace(p, near(p, from), 1);
  
  function hides(pts, by, A, B, rim) {
    const G = new Map(), mask = new Uint8Array(NP), line = []; pts.forEach((p, i) => { const k = key(p[0], p[1], p[2]), l = G.get(k); if (l) l.push(i); else G.set(k, [i]); }); const seen = new Uint8Array(NP), take = (i) => { if (!seen[i]) { seen[i] = 1; line.push(i); } };
    for (const b of by) if (b.i >= 0) take(b.i); for (let ring = 0, from = 0; ring < 3; ring++) { const to = line.length; for (; from < to; from++) for (let k = NB.from[line[from]], e = k + NB.n[line[from]]; k < e; k++) take(NB.to[k]); }
    for (const i of line) { const on = under(G, pts, at(i, 0), at(i, 1), at(i, 2)); if (on < 0) continue; const a = Math.floor(on / B), b = on % B; if (a >= rim && a < A - rim && b >= rim && b < B - rim) mask[i] = 1; }
    C.hides(mask);
  }
  
  const axes = (side) => (side === "left" || side === "right" ? [0, 2, 1] : side === "top" ? [1, 0, 2] : [2, 0, 1]),  is1 = (i, side, legs) => NB.n[i] && (C.armW[i] <= 0.35 || (side !== "left" && side !== "right" && Math.abs(at(i, 0)) < 0.13)) && (!legs || C.legW[i] >= 0.3) && (side === "left" ? at(i, 0) > 0 : side !== "right" || at(i, 0) < 0);
  function seen(u, v, side, legs, from, sure = false) {
    const [ax, o, w] = axes(side), s = side === "back" || side === "right" ? -1 : 1, by = []; let b = -1, bd = -9;
    const ask = (i, any) => { const q = held(i), du = W[q + o] - u, dv = W[q + w] - v; if (du * du + dv * dv > C.apart || !(any || is1(i, side, legs))) return; by.push(i); const k = s * W[q + ax] - 8 * (du * du + dv * dv); if (k > bd) { bd = k; b = i; } };  const S9 = C.std, far = S9 ? Math.sqrt(C.apart) + 0.2 : 9; if (from) for (const i of from) ask(i, true); else for (let i = 0; i < NP; i++) if (!S9 || (Math.abs(S9[i * 3 + o] - u) < far && Math.abs(S9[i * 3 + w] - v) < far)) ask(i, false); if (b < 0) return null;
    
    const q = faceAt(C, by, at, u, v, o, w, ax, s); if (q || sure) return q; const p = [0, 0, 0]; p[ax] = at(b, ax); p[o] = u; p[w] = v; return onto(p, b);
  }
  
  
  function patch(u, y, side, legs, w, h, o) {
    const b0 = seen(u, y, side, legs); if (!b0) return null; const A = lo ? 3 : Math.max(o.fine ?? 5, Math.ceil((Math.max(w, h) * 2) / 0.022)), pts = [], by = [], ao = []; let from = b0[2]; const face = side === "left" || side === "right" ? 0 : 2, oax = face === 0 ? 2 : 0, rows = [];
    for (let a = 0; a <= A; a++) { const row = []; for (let c = 0; c <= A; c++) { const s = (c / A) * 2 - 1, t = (a / A) * 2 - 1, p = b0[0].slice(); p[oax] += s * w * (1 - (o.taper ?? 0) * 0.5 * (t + 1)); p[1] -= t * h; if (o.point && t > 0.5) p[1] += Math.abs(s) * h * 0.35 * (t - 0.5) * 2; let q = onto(p, from); if ((q[0][oax] - p[oax]) ** 2 + (q[0][1] - p[1]) ** 2 > 0.0001) q = seen(p[oax], p[1], side, legs) ?? q; row.push(q); from = c === A ? row[0][2] : q[2]; } rows.push(row); }
    
    const hung = rows.map((r) => r.slice()), s9 = side === "back" ? -1 : 1; if (o.deep > 0.02 && !legs && face === 2) for (let a = 1; a <= A; a++) for (let c = 0; c <= A; c++) { const q = hung[a][c], up = hung[a - 1][c]; if (s9 * (up[0][2] - q[0][2]) > 0) hung[a][c] = [[q[0][0], q[0][1], up[0][2]], up[1], q[2]]; }
    const R = A + 3, push = (q, k, sh) => { pts.push(v3.add(q[0], v3.mul(q[1], k))); by.push(q[2]); ao.push(sh); };
    for (let a = -1; a <= A + 1; a++) for (let c = -1; c <= A + 1; c++) { const q = (a < 0 || c < 0 || a > A || c > A ? rows : hung)[clamp(a, 0, A)][clamp(c, 0, A)], rim = a < 0 || c < 0 || a > A || c > A, e = Math.min(Math.min(a, A - a), Math.min(c, A - c)); push(q, rim ? -0.002 : o.deep * (o.soft ? smooth(-0.6, o.soft, e) : 1), rim ? 0.3 : 1); }
     const idx = grid(R, R); net(pts, by, idx, { ...o, ao });  if (!((o.flag ?? 0) > 63) && !o.adds) hides(pts, by, R, R, 2); if (o.deep < 0.012) C.raises(rows.flat().map((q) => ({ on: q[3] })), o.deep); return b0;
  }
  
  function dome(q, r, high, o) { const n = lo ? 5 : 8, pts = [v3.add(q[0], v3.mul(q[1], high))], by = [q[2]], idx = [], up = q[1], x = v3.norm(v3.cross(Math.abs(up[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], up)), y = v3.cross(up, x); for (let j = 0; j < 2; j++) for (let k = 0; k < n; k++) { const a = (k / n) * 6.2832, rr = j ? r : r * 0.8, hh = j ? -Math.max(0.001, r * 0.6) : high * 0.9; pts.push(v3.add(q[0], v3.add(v3.mul(x, Math.cos(a) * rr), v3.add(v3.mul(y, Math.sin(a) * rr), v3.mul(up, hh))))); by.push(q[2]); } for (let k = 0; k < n; k++) { const b = (k + 1) % n; idx.push(0, 1 + k, 1 + b, 1 + k, 1 + n + k, 1 + n + b, 1 + k, 1 + n + b, 1 + b); } net(pts, by, idx, o); }
  
  function buckle(q, d, a, b, o, round = false) {
    const n = q[1], x = v3.norm(v3.sub(d, v3.mul(n, v3.dot(d, n)))), y = v3.cross(n, x), t = Math.max(0.0018, 0.2 * Math.min(a, b)),  flat = Math.min(1, a / 0.01), at = (u, v, h) => v3.add(q[0], v3.add(v3.mul(x, u), v3.add(v3.mul(y, v), v3.mul(n, h * flat)))), pts = [], by = [], ring = lo ? [[-t, 0.008], [t, 0.008], [t, 0.001]] : [[-t, 0.003], [-t, 0.0085], [-t * 0.5, 0.0105], [t * 0.5, 0.0105], [t, 0.0085], [t, 0.001]];
    const path = round ? Array.from({ length: 17 }, (_, j) => [Math.cos(j * Math.PI / 8), Math.sin(j * Math.PI / 8)]) : [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]];
    for (const [u, v] of path) for (const [e, h] of ring) { pts.push(at(u * (a + e), v * (b + e), h)); by.push(q[2]); }
    net(pts, by, grid(path.length, ring.length, true), o);
  }
  
  
  
  
  
  
  function tension(run) {
    const span = [];
    for (const q of run) {
      const p = q[0];
      while (span.length > 1) {
        const a = span[span.length - 2][0], b = span[span.length - 1][0];
        if ((b[2] - a[2]) * (p[1] - b[1]) > (b[1] - a[1]) * (p[2] - b[2])) break;
        span.pop();
      }
      span.push(q);
    }
    
    
    
    const d = [0];
    for (let i = 1; i < span.length; i++) d.push(d[i - 1] + v3.len(v3.sub(span[i][0], span[i - 1][0])));
    const end = d[d.length - 1], count = Math.max(2, Math.ceil(end / (C.lod > 2 ? 0.028 : lo ? 0.014 : 0.008)));
    const on = (q) => ({ on: [q[2].b, q[2].w] });
    const at = (s) => {
      let i = 1;
      while (i < d.length - 1 && s > d[i]) i++;
      const a = span[i - 1], b = span[i], u = (s - d[i - 1]) / (d[i] - d[i - 1] || 1);
      const [ids, weights] = C.between1(on(a), on(b), u), near = u < 0.5 ? a : b;
      return [v3.mix(a[0], b[0], u), v3.norm(v3.mix(a[1], b[1], u)), { i: near[2].i, b: ids, w: weights }, null, null, null, near[6]];
    };
    return Array.from({ length: count + 1 }, (_, j) => {
      if (!j || j === count) return span[j ? span.length - 1 : 0].slice();
      const s = end * j / count, q = at(s), r = Math.min(0.016, s, end - s);
      
      const a = at(s - r), b = at(s + r), ends = C.between1(on(a), on(b), 0.5);
      [q[2].b, q[2].w] = C.between1(on(q), { on: ends }, 2 / 3);
      q[0] = v3.mix(q[0], v3.mix(a[0], b[0], 0.5), 0.5);
      return q;
    });
  }
  
  
  
  function elastic(p, n, neckScale = 0) {
    const roundNeck = neckScale > 0;
    const end = p.length - 1;
    const next = (a, i) => i < end ? a[i + 1] : roundNeck ? [-a[i - 1][0], a[i - 1][1], a[i - 1][2]] : a[end];
    
    
    const crest = roundNeck ? end : p.reduce((best, q, i) => q[1] > p[best][1] ? i : best, 0);
    const range = 0.072 * (neckScale || 1), dist = [0], u = [0];
    for (let i = 1; i <= end; i++) dist.push(dist[i - 1] + v3.len(v3.sub(p[i], p[i - 1])));
    for (let i = 1; i < end; i++) u.push((dist[i] - dist[i - 1]) / (dist[i + 1] - dist[i - 1] || 1));
    const grip = dist.map((s) => 0.06 * smooth(1, 0, ((s - dist[crest]) / range) ** 2));
    let pts = p.map((c) => c.slice());
    
    
    for (let it = 0; it < 32; it++) {
      let moved = 0;
      for (let j = 1; j <= 2; j++) for (let i = j; i < end; i += 2) {
        const a = pts[i - 1], b = pts[i + 1], q = pts[i], norm = n[i];
        let x = a[0] + (b[0] - a[0]) * u[i], y = a[1] + (b[1] - a[1]) * u[i];
        const z = a[2] + (b[2] - a[2]) * u[i];
        if (roundNeck) y += (p[crest][1] - y) * grip[i];
        else x += (p[crest][0] - x) * grip[i];
        const h = Math.max(0, (p[i][0] - x) * norm[0] + (p[i][1] - y) * norm[1] + (p[i][2] - z) * norm[2]);
        const dx = x + h * norm[0] - q[0], dy = y + h * norm[1] - q[1], dz = z + h * norm[2] - q[2];
        moved = Math.max(moved, dx * dx + dy * dy + dz * dz);
        q[0] += 1.75 * dx; q[1] += 1.75 * dy; q[2] += 1.75 * dz;
      }
      if (moved < 0.00002 ** 2) break;
    }
    
    if (!roundNeck && !lo) for (let j = 0; j < 3; j++) {
      pts = pts.map((v, i) => i && i < end ? v3.mix(v, v3.mix(pts[i - 1], pts[i + 1], u[i]), 0.5) : v);
    }
    
    
    const prev = (i) => Math.max(0, i - 1);
    const way = pts.map((_, i) => v3.norm(v3.sub(next(pts, i), pts[prev(i)])));
    let side = way.map((d, i) => v3.norm(v3.cross(d, n[i])));
    for (let j = 0; j < 8; j++) side = side.map((v, i) => {
      const t = v3.add(v3.add(side[prev(i)], next(side, i)), v3.mul(v, 2));
      return v3.norm(v3.sub(t, v3.mul(way[i], v3.dot(t, way[i]))));
    });
    return pts.map((c, i) => [c, side[i], v3.norm(v3.cross(side[i], way[i]))]);
  }

  
  
  
  function attachment(lines, [p, x, n], across, width, back, scale, span) {
    const t = v3.mul(v3.cross(n, x), back ? -1 : 1);
    const tuck = v3.mul(t, 0.009 * scale), start = v3.add(p, tuck);
    const offset = across.map((u) => {
      const eye = v3.add(start, v3.mul(x, u * width));
      let best = eye, score = Infinity;
      for (const run of lines) for (let j = 1; j < run.length; j++) {
        const a = run[j - 1], b = run[j];
        if (a[2] * eye[2] < 0) continue;
        const e = v3.sub(b, a), h = v3.sub(eye, a);
        const l = v3.dot(e, x), alpha = v3.dot(h, x);
        const f = clamp((v3.dot(e, h) + 36 * l * alpha) / (v3.dot(e, e) + 36 * l * l || 1));
        const point = v3.mix(a, b, f), gap = v3.sub(point, eye);
        const d = v3.dot(gap, gap) + 36 * v3.dot(gap, x) ** 2;
        if (d < score) { score = d; best = point; }
      }
      return v3.sub(best, eye);
    });
    return (distance) => {
      const amount = smooth(Math.max(width, span), 0, distance);
      return amount > 0 ? (q, j) => v3.add(q, v3.mul(offset[j], amount)) : null;
    };
  }

  function band(run, w, t, o) {
    if (run.length < 2) return;
    const clearance = lo ? 2 * t : t;
    if (o.ends) {
      run = tension(run);
      
      for (const q of run) q[0][1] += clearance * smooth(1.32, 1.381, q[0][1]) * smooth(0.06, 0.13, Math.abs(q[0][0]));
    }
    
    
    const simple = C.lod > 2 && o.ends;
    const pts = [], by = [], ao = [], strip = [],  w9 = typeof w === "function" ? w(0) : w, M9 = C.held === false && w9 > 0.018 ? 2 * Math.ceil(w9 / 0.012) : 2, U9 = simple ? [-1, 1] : o.binding ? [-1, -0.72, 0, 0.72, 1] : Array.from({ length: M9 + 1 }, (_, j) => (2 * j) / M9 - 1);
    const frame = o.ends && elastic(run.map((q) => q[0]), run.map((q) => q[1]));
    const end = run.length - 1, width = (u) => Math.max(simple ? 0.01 : 0, typeof w === "function" ? w(u) : w);
    
    
    const span = (e) => v3.len(v3.sub(frame[e][0], frame[end >> 1][0]));
    const first = frame && attachment(o.ends, frame[0], U9, width(0), false, 1, span(0));
    const last = frame && attachment(o.ends, frame[end], U9, width(1), true, 1, span(end));
    let s = 0;
    run.forEach((q, k) => {
      const a = run[Math.max(0, k - 1)], b = run[Math.min(end, k + 1)];
      const [center, x, normal] = frame ? frame[k] : [q[0], v3.norm(v3.cross(v3.sub(b[0], a[0]), q[1])), q[1]];
      if (k) s += v3.len(v3.sub(center, frame ? frame[k - 1][0] : a[0]));
      const W = width(k / end), front = k * 2 < end;
      const distance = frame && v3.len(v3.sub(center, frame[front ? 0 : end][0]));
      const foot = frame && (front ? first : last)(distance);
      const seated = frame ? smooth(0, lo ? 0.011 : 0.028, distance) : 1;
      const t9 = !frame || lo ? t : -0.0015 + (t + 0.0015) * seated;
      const R9 = U9.map((u, j) => {
        if (u === 0 && !frame) return q;
        let p = v3.add(center, v3.mul(x, u * W));
        if (foot) p = foot(p, j);
        if (frame && !seated) return [p, normal, q[2]];
        const hit = q[6]?.(p), near = hit && v3.len(v3.sub(hit[0], p)) < W ? hit : onto(p, q[2]);
        if (!frame) return near;
        
        
        
        const gap = v3.dot(v3.sub(p, near[0]), near[1]);
        const h = Math.max(0, clearance - gap) * seated;
        
        
        const contact = Math.max(smooth(0.5, -0.5, normal[2]), smooth(0, 1, normal[1]));
        let ride = q[2];
        if (contact === 1) ride = near[2];
        else if (contact > 0) {
          const on = v => ({ on: [v.b, v.w] });
          const [b, w] = C.between1(on(ride), on(near[2]), contact);
          ride = { i: ride.i, b, w };
        }
        return [v3.add(p, v3.mul(near[1], h)), normal, ride];
      });
      
      
      if (frame && foot) {
        const mid = v3.mix(R9[0][0], R9[R9.length - 1][0], 0.5);
        R9.forEach((r, j) => {
          r[0] = v3.add(r[0], v3.mul(x, U9[j] * W - v3.dot(v3.sub(r[0], mid), x)));
        });
      }
      if (o.trimAt) {
        const mid = R9[(R9.length - 1) / 2];
        o.trimAt.push([v3.add(mid[0], v3.mul(normal, t9)), normal, mid[2], x, W]);
      }
      const underside = Math.min(frame ? -t : -0.001, t9);
      for (const [P, h, sh] of simple ? R9.map((p) => [p, t9, 1]) : [[R9[0], underside, 0.4], ...R9.map((P, j) => [P, t9 * (1.15 - 0.15 * Math.abs(U9[j])), 1 - 0.15 * Math.abs(U9[j])]), [R9[U9.length - 1], underside, 0.4]]) {
        pts.push(v3.add(P[0], v3.mul(P[1], h))); by.push(P[2]); ao.push(sh);
      }
      for (const u of simple ? U9 : [-1, ...U9.map((u) => 0.8 * u), 1]) strip.push([u * W, s]);
    });
    const rows = simple ? 2 : U9.length + 2, tones = !simple && o.binding ? pts.map((_, i) => i % rows < 2 || i % rows >= rows - 2 ? o.binding : o.tone) : undefined;
    
    
    if (frame && !lo) {
      const original = pts.slice(), anchors = by.slice();
      const on = i => ({ on: [anchors[i].b, anchors[i].w] });
      for (let k = 1; k < end; k++) {
        const g = smooth(0, 1, frame[k][2][1]);
        if (!g) continue;
        for (let i = k * rows; i < (k + 1) * rows; i++) {
          const a = i - rows, b = i + rows;
          pts[i] = v3.mix(original[i], v3.mix(original[a], original[b], 0.5), g * 0.5);
          const [ids, weights] = C.between1(on(i), { on: C.between1(on(a), on(b), 0.5) }, g * 0.5);
          by[i] = { i: anchors[i].i, b: ids, w: weights };
        }
      }
    }
    net(pts, by, grid(run.length, rows), { ...o, tones, ao, strip, flip: true });
  }
  
  function path(marks, step = 0.02) {
     const ends = ([u, y, side, legs]) => { let q = null; for (let k = 0; k < 9 && !(q = seen(u * (1 - 0.04 * k), y, side, legs, undefined, true)); k++); return q ?? seen(u, y, side, legs); };
    const pins = marks.map((m) => [m, ends(m)]).filter(([, q]) => q), out = [];
    for (let k = 0; k + 1 < pins.length; k++) {
      const [[A, a], [B, b]] = [pins[k], pins[k + 1]], n = Math.max(2, Math.ceil(v3.len(v3.sub(b[0], a[0])) / (lo ? step * 2 : step))), side = A[2] === B[2] ? A[2] : Math.min(a[0][1], b[0][1]) > 1.3 ? "top" : null; let last = a[2], from = null; const [, o, w] = axes(side), U = [a[0][o], b[0][o]], V = [a[0][w], b[0][w]];
      if (side) { from = []; const du = U[1] - U[0], dv = V[1] - V[0], ll = du * du + dv * dv || 1; for (let i = 0; i < NP; i++) if (is1(i, side, A[3])) { const x = at(i, o) - U[0], y = at(i, w) - V[0], t = clamp((x * du + y * dv) / ll); if ((x - du * t) ** 2 + (y - dv * t) ** 2 < C.apart) from.push(i); } }
       const look = side ? (p) => seen(p[o], p[w], side, A[3], from) : null; a[6] ??= look; b[6] = look;
      const is = (t) => { const q = side ? seen(U[0] + (U[1] - U[0]) * t, V[0] + (V[1] - V[0]) * t, side, A[3], from) : onto(v3.add(v3.mix(a[0], b[0], t), v3.mul(v3.norm(v3.mix(a[1], b[1], t)), 0.03)), last); if (q) { last = q[2]; q[6] = look; } return q; };
       const goes = (t0, p, t1, q) => { if (!lo && t1 - t0 > 0.12 / n && (v3.len(v3.sub(q[0], p[0])) > 1.5 * step || (v3.dot(p[1], q[1]) < 0.87 && v3.len(v3.sub(q[0], p[0])) > 0.7 * step))) { const t = (t0 + t1) / 2, m = is(t); if (m) { goes(t0, p, t, m); goes(t, m, t1, q); return; } } out.push(q); };
      if (!out.length) out.push(a); for (let j = 1, p = a; j <= n; j++) { const q = j === n ? b : is(j / n); if (q) { goes((j - 1) / n, p, j / n, q); p = q; } }
    }
    if (pins.length === 1) out.push(pins[0][1]); return out; }
  
  function finish(kind, run, shut, o) {
    const m = run.length; if (m < 3) return; const len = []; let s = 0; run.forEach((q, k) => { if (k) s += v3.len(v3.sub(q.p, run[k - 1].p)); len.push(s); }); const K = shut ? run.concat([run[0]]) : run; if (shut) len.push(s + v3.len(v3.sub(run[0].p, run[m - 1].p))); const total = len[len.length - 1], K0 = K, len0 = len;
    const strip = (rows, fn, oo, K = K0, len = len0) => { const pts = [], by = [], ao = [], st = [],  tones = oo?.tones || K.some((q) => q.tone) ? [] : null; K.forEach((q, k) => { for (let r = 0; r < rows; r++) { const [p, sh] = fn(q, len[k], r / (rows - 1), k); pts.push(p); by.push(r > 0 && o.lain ? o.lain(p)[2] : r > 0 && q.lowers ? q.lowers((r / (rows - 1)) * wide) : q.i); ao.push(sh); st.push([len[k], (r / (rows - 1)) * (o.wide ?? 0.03)]); if (tones) tones.push(q.tone ?? (oo?.tones ? oo.tones(r / (rows - 1), k) : o.tone)); } }); net(pts, by, grid(K.length, rows), { ...o, ...oo, ao,  ...(o.lain ? { edge: pts.map((_, v) => [0, 70][rows - 1 - (v % rows)] ?? 255) } : null), strip: st, rows: rows, tones,  ...(o.stands ? { out: pts.map((_, v) => { const q = K[Math.floor(v / rows)]; return v3.norm(v3.sub(q.n, v3.mul(q.in, 0.8))); }) } : null),  flip: oo?.flip ?? !o.falls }); };
    const tuft = (l, a) => { const s = Math.sin(Math.round(l * 140) * 12.99 + Math.round(a * 1.4) * 78.23) * 43758.5453; return s - Math.floor(s); }, wide = o.wide ?? 0.02, P = (q, a, b) => { const p = v3.add(q.p, v3.mul(q.in, a)); if (a > 0.012 && !q.free && q.i.i >= 0) { const h = onto(p, q.i); return v3.add(h[0], v3.mul(h[1], b)); }  if (waved && a < 0 && q.under) { const p1 = v3.add(p, v3.mul(q.n, b)), h = q.under(-a), d = v3.dot(v3.sub(h[0], p1), h[1]) + 0.003; return d > 0 ? v3.add(p1, v3.mul(h[1], d)) : p1; } return v3.add(p, v3.mul(q.n, b)); };
    if (kind === "band" || kind === "rib") { const t = 0.0028; strip(5, (q, l, v) => { const u = v * 4, a = [-0.004, -0.004, wide * 0.5, wide, wide][Math.round(u)], b = [-0.003, t, t * 1.2, t, -0.001][Math.round(u)], g = kind === "rib" ? 0.0012 * Math.sin(l * 900) : 0; return [P(q, a, b + g), [0.5, 0.9, 1, 0.9, 0.5][Math.round(u)]]; }); return; }
    
    if (kind === "embroidered") { const turns = Math.max(2, Math.round(total / 0.1)), at = (l) => wide + 0.02 + 0.011 * Math.sin((l / total) * turns * 6.2832); strip(3, (q, l, v) => [P(q, at(l) + (v - 0.5) * 0.006, v === 0.5 ? 0.0035 : 0.0005), 1]); let k = 0; for (let j = 0; j < turns * 4 && !lo; j++) { const l = ((j + 0.5) / (turns * 4)) * total, e = j % 4 < 2 ? 1 : -1, mid = j % 2 === 1; while (k + 1 < K.length - 1 && len[k + 1] < l) k++; const q = K[k]; dome([P(q, at(len[k]) + e * (mid ? -0.014 : 0.009), 0.001), q.n, q.i], mid ? 0.0065 : 0.0045, 0.0035, o); } return; }
    if (kind === "lit") kind = "piping";
    if (kind === "piping" || kind === "fur") { const r = kind === "fur" ? Math.max(0.016, wide * 0.8) : Math.max(0.0045, wide * 0.7),  locks = kind === "fur" && !C.held && C.lod < 3, r9 = Math.min(r, 0.021), far = r9 * (C.lod < 2 ? 0.8 : 1.5),  few = kind === "piping" && !C.held && lo, turns = (k) => v3.dot(v3.norm(v3.sub(K[k].p, K[k - 1].p)), v3.norm(v3.sub(K[k + 1].p, K[k].p))) < 0.94, R = locks ? 2 * Math.max(4, Math.round((Math.PI * r) / far)) : kind === "fur" ? 9 : few ? 4 : 6, L9 = []; if (locks || few) for (let k = 0, at = 0, step = few ? 0.02 : Math.min(far, total / 16); k < K.length; k++) if (k === 0 || k === K.length - 1 || len[k] - at >= step || (few && len[k] - at > 0.004 && turns(k))) { at = len[k]; L9.push(k); } strip(R + 1, (q, l, v, j) => { const a = v * 6.2832 -  (locks ? 1.5708 : 0), [up, sh] = locks ? lock(j, Math.round(v * R) % R) : [0, 1], k = locks ? 0.98 * r + (0.2 * r9 * r9 * up) / r : kind === "fur" ? r * (0.84 + 0.26 * tuft(l, a)) : r; const x = -Math.cos(a) * k + (kind === "fur" ? 0.004 : 0), y = Math.sin(a) * k + (kind === "fur" ? r * 0.45 : 0); return [ locks ? v3.add(q.p, v3.add(v3.mul(q.in, x), v3.mul(q.n, y))) : P(q, x, y), kind === "fur" ? (0.75 + 0.25 * Math.sin(a)) * sh : 1]; }, { ...(kind === "fur" ? { matter: M.fur } : null),  flip: false }, ...(locks || few ? [L9.map((k) => K[k]), L9.map((k) => len[k])] : [])); if (kind === "piping") C.raises(run, r); return; }
    
    
    if (kind === "ruffle" || kind === "lace") {  const plain = (C.held === false || o.onto1 > 0) && C.lod > 2 && !o.falls && !o.lain;  const soft = C.soft === true && kind === "ruffle", turns9 = o.falls ? -1 : 1, f = kind === "lace" ? 0.032 : soft ? Math.max(0.03, (o.falls ? 0.42 : 0.75) * (o.among ?? wide)) : 0.03, amp = plain ? 0 : kind === "lace" ? 0.004 : soft ? Math.min(0.028, 0.2 * wide) : Math.min(0.016, wide * 0.4), K = waved ? [] : K0, len = waved ? [] : len0; if (waved) { const far = Math.max(f / 6, total / (3 * (K0.length - 1))); for (let k = 0; k + 1 < K0.length; k++) { const a = K0[k], b = K0[k + 1], n = Math.max(1, Math.ceil((len0[k + 1] - len0[k]) / far), Math.min(6, Math.ceil(Math.acos(clamp(v3.dot(a.in, b.in), -1, 1)) / 0.35))); for (let j = 0; j < n; j++) { const u = j / n, by = u < 0.5 ? a : b; K.push(j ? { p: v3.mix(a.p, b.p, u), n: v3.norm(v3.mix(a.n, b.n, u)), in: v3.norm(v3.mix(a.in, b.in, u)), i: both(a.i, b.i, u), lowers: by.lowers, free: by.free,  long: (a.long ?? 1) * (1 - u) + (b.long ?? 1) * u, tone: a.tone, under: a.under && b.under ? (d) => { const A = a.under(d), B = b.under(d); return [v3.mix(A[0], B[0], u), v3.norm(v3.mix(A[1], B[1], u))]; } : undefined } : a); len.push(len0[k] + (len0[k + 1] - len0[k]) * u); } } K.push(K0[K0.length - 1]); len.push(total);  const rim = K.map((q) => v3.add(q.p, v3.mul(q.in, -wide * turns9))), fans = []; for (let k = 0; k + 1 < K.length; k++) { if (v3.dot(v3.sub(rim[k + 1], rim[k]), v3.sub(K[k + 1].p, K[k].p)) >= 0) continue; let a = k, b = k + 1; for (let it = 0; it < 24 && v3.dot(v3.sub(rim[b], rim[a]), v3.sub(K[b].p, K[a].p)) <= 0; it++) { if (it & 1) b = Math.min(K.length - 1, b + 1); else a = Math.max(0, a - 1); } const mid = v3.mix(rim[a], rim[b], 0.5); fans.push([a, b]); for (let j = a + 1; j < b; j++) { rim[j] = mid; K[j] = { ...K[j], in: v3.mul(v3.sub(K[j].p, mid), turns9 / wide), calm: true, under: undefined }; } k = Math.max(k, b - 1); }  if (!o.hung && !o.falls) for (const [a, b] of fans) for (let k = 0; k < K.length; k++) { const q = K[k]; if (len[k] >= len[a] - wide && len[k] <= len[b] + wide && !q.lowers && !q.free && q.i?.i >= 0) K[k] = { ...q, lowers: (d) => { const p = v3.add(q.p, v3.mul(q.in, -d)), h = onto(p, q.i); return both(q.i, h[2], Math.min(1, d / wide) * Math.max(0, 1 - v3.len(v3.sub(p, h[0])) / wide)); } }; } } const steps = K.length - 1, turns = waved ? Math.max(shut ? 1 : 0.5, Math.min(Math.round(total / f), Math.floor(steps / 6))) : Math.max(3, Math.round(total / f)), w0 = waved ? (k) => (k / steps) * turns * 6.2832 : (k) => (len[k] / total) * turns * 6.2832,  again = (v, c) => v / (1 - (1 - v) * c), pale = v3.len(o.tone) / 442, panel = (k) => 1 - (0.5 - 0.5 * Math.sin(w0(k))) ** 3;  const evened = (l) => { for (let it = 0; it < 24; it++) l = l.map((p, k) => (!shut && (k === 0 || k === steps) ? p : v3.mix(p, v3.mix(l[k ? k - 1 : steps - 1], l[k < steps ? k + 1 : 1], 0.5), 0.6))); return l; }; const lain9 = o.falls ? (p, k) => onto(p, K[k].i) : o.lain; const rows9 = Math.max(lo ? 3 : 5, o.falls ? Math.ceil(wide / (lo ? 0.035 : 0.018)) + 1 : 0); let fall = null, ends = lain9 && K.map((q) => v3.add(q.p, v3.mul(q.in, -wide * turns9))), outs = null; if (ends) { for (let it = 0; it < 3; it++) { const on = ends.map((p, k) => lain9(p, k)); ends = on.map((h) => h[0]); if (it < 2) ends = evened(ends); else outs = evened(evened(on.map((h) => h[1]))).map(v3.norm); } if (o.falls) {  let rides = ends.map((p, k) => onto(p, K[k].i)[2]); ends = evened(ends); for (let it = 0; it < 24; it++) rides = rides.map((r, k) => (!shut && (k === 0 || k === steps) ? r : both(r, both(rides[k ? k - 1 : steps - 1], rides[k < steps ? k + 1 : 1], 0.5), 0.6))); rides.forEach((r, k) => { const i = K[k].i; K[k] = { ...K[k], lowers: (d) => both(i, r, d / wide) }; });  outs = outs.map((n, k) => { const l = [n[0], 0, n[2]]; return v3.len(l) > 0.3 ? v3.norm(l) : n; }); outs = evened(outs).map(v3.norm); const R9 = rows9 - 1, clear = (c, i) => { const h = onto(c, i), up = v3.dot(v3.sub(c, h[0]), h[1]); return up > 0.004 ? [c, null, h[2]] : [v3.add(h[0], v3.mul(h[1], 0.004)), h[1], h[2]]; }; fall = Array.from({ length: R9 }, () => []); K.forEach((q, k) => { const way = v3.sub(ends[k], q.p), step = v3.len(way) / R9, back = v3.dot(way, outs[k]), d = v3.norm(back < 0 ? v3.sub(way, v3.mul(outs[k], back)) : way); let on = [q.p, q.n, q.i]; for (let r = 0; r < R9; r++) { const n = on[1], down = n ? v3.dot(d, n) : 0; on = clear(v3.add(on[0], v3.mul(down < 0 ? v3.norm(v3.sub(d, v3.mul(n, down))) : d, step)), on[2]); fall[r].push(on[0]); } }); fall = fall.map((l) => evened(l).map((p, k) => clear(p, K[k].i)[0])); } }
      strip( plain ? 2 : rows9, (q, l, v, k) => { const w = wide * v * (q.long ?? 1) * (kind === "lace" && !plain ? 1 - 0.18 * v * Math.abs(Math.sin(w0(k) * 0.5)) : 1), y = (q.calm ? 0 : amp) * v * (q.long ?? 1) *  (o.round && !C.held ? 0.5 + 0.5 * Math.sin(w0(k)) : Math.sin(w0(k)));  if (o.falls) { const s = panel(k), at = v * (0.89 + 0.11 * s) * (rows9 - 1), r = Math.min(rows9 - 2, Math.floor(at)), on = (r) => (r ? fall[r - 1][k] : v3.add(q.p, v3.mul(q.n, 0.004))); return [v3.add(v3.mix(on(r), on(r + 1), at - r), v3.mul(v3.norm(v3.mix(q.n, outs[k], v)), 0.005 * v + (o.over ?? 0) * Math.min(1, 2 * v) + (0.01 + 2.2 * amp * s) * v)), again((0.3 + 0.7 * s) * (o.beneath ? 0.3 + 0.7 * smooth(o.beneath - 0.05, o.beneath + 0.3, v) : 1), pale)]; } if (ends) { const h = o.lain(v3.mix(q.p, ends[k], v * (1 - 0.16 * v * (1 - Math.abs(Math.sin(w0(k) * 0.5)))))); return [v ? v3.add(h[0], v3.mul(v3.norm(v3.mix(q.n, outs[k], v)), 0.003 + 0.5 * y + 0.003 * v)) : v3.add(q.p, v3.sub(v3.mul(q.in, 0.004), v3.mul(q.n, 0.001))), 0.75 + 0.25 * smooth(-1, 1, Math.sin(w0(k)))]; } const p = P(q, (v ? 0 : o.onto1 ?? 0) - w, (plain ? (o.onto1 ? 0.015 : 0.009) : 0.003) + y + (plain ? 0.01 : o.lift ?? 0.006) * v); return [[p[0], p[1] - 0.12 * w * v * Math.abs(q.in[1]), p[2]], plain ? 0.8 : 0.62 + 0.38 * smooth(-1, 1, Math.sin(w0(k)))]; }, kind === "lace" ? { cell: o.lace } : o.falls ? {  tones: (_, k) => { const v = (o.beneath ? 0.6 : 1) * (0.35 + 0.65 * Math.min(panel(k), panel(Math.min(k + 1, K.length - 1)))); return o.tone.map((c) => c * again(v, c / 255)); } } : null, K, len); return; }
    if (kind === "fringe") {  const goesDown = (p, q, L, rows, down) => {  const aside = o.over ? v3.norm( o.tiered ? [p[2] / 0.0144, 0, -p[0] / 0.0256] : [(p[2] / 0.12) ** 3, 0, -((p[0] / 0.16) ** 3)]) : null, back = (a) => v3.sub(a, v3.mul(aside, v3.dot(v3.sub(a, p), aside))); let c = p, n9 = q.n, i9 = q.i, lies = false; return Array.from({ length: rows + 1 }, (_, r) => { let s = (L * r) / rows; if (r && o.over) { const in9 = v3.dot(down, n9), way = in9 < 0 || o.over !== "plumb" ? v3.norm(v3.add(down, v3.mul(n9, -in9))) : down, to = back(v3.add(c, v3.mul(way, o.tiered ? L / rows / Math.max(0.6, -way[1]) : L / rows))), h = onto(back(onto(to, i9)[0]), i9); lies = o.over !== "plumb" || v3.dot(v3.sub(h[0], to), h[1]) >= 0; c = lies ? back(h[0]) : to; if (lies) { n9 = h[1]; i9 = h[2]; } s = 0; } else if (r && q.under) { const h = q.under(s, down, i9), to = v3.add(p, v3.mul(down, s)), in9 = v3.dot(v3.sub(h[0], to), h[1]); c = o.tiered ? h[0] : in9 > 0 ? v3.add(to, v3.mul(h[1], in9)) : to; if (o.tiered || in9 > 0) n9 = h[1]; i9 = (o.tiered && h[2]()) || (q.lowers ? q.lowers(s, h) : q.i); s = 0; } return [c, n9, i9, lies, s]; }); };
      
      if (o.tiered) { let n = Math.max(8, Math.round(total / (lo ? 0.02 :  o.strips ? 0.0068 : 0.0085))), rows = lo ? 4 : o.ends ? 9 : 6,  whole = o.loose ? Math.round(rows * (o.strips ? 0.89 : 0.67)) : rows, pts = [], by = [], idx = [], ao = []; let k = 0; let cols = Array.from({ length: n + 1 }, (_, j) => { const l = ((j + (o.strips && j % 2 ? 0.5 : 0)) / n) * total; while (k + 1 < K.length - 1 && len[k + 1] < l) k++; const q = K[k], q2 = K[Math.min(K.length - 1, k + 1)], u = clamp((l - len[k]) / (len[Math.min(K.length - 1, k + 1)] - len[k] || 1)), p = v3.mix(q.p, q2.p, u), g = { ...(u < 0.5 ? q : q2), n: v3.norm(v3.mix(q.n, q2.n, u)),  under: q.under && q2.under && ((...s) => { const a = q.under(...s), b = q2.under(...s); return [v3.mix(a[0], b[0], u), v3.norm(v3.mix(a[1], b[1], u)), u < 0.5 ? a[2] : b[2]]; }) }; return goesDown(p, g, (o.ends ? o.ends(p) : wide) * (0.97 + 0.06 * Math.abs(Math.sin(j * 7.3))), rows, o.over ? [0, -1, 0] : v3.norm(v3.add(v3.mul(g.in, -0.5), [0, -0.8, 0]))).map(([c, n9, i9, , s]) => [v3.add(c, [0, -s, 0]), i9, n9]); });  if (o.strips) { let best = [0, 0], from = 0; for (let j = 0; j <= n + 1; j++) if (j > n || cols[j].some(([, q]) => C.armW[own(q) ? q.i : q] > 0.44)) { if (j - from > best[1] - best[0]) best = [from, j]; from = j + 1; } cols = cols.slice(best[0] + (best[0] % 2), best[1]); n = cols.length - 1; if (n < 2) return; }  const closed = v3.len(v3.sub(cols[0][0][0], cols[n][0][0])) < 0.002; for (let t = 0; t < (o.over ? 8 : 14); t++) cols = cols.map((col, j) => { const a = cols[j ? j - 1 : closed ? n - 1 : 0], b = cols[j < n ? j + 1 : closed ? 1 : n]; return col.map((q, r) => (r ? [v3.mix(q[0], v3.mix(a[r][0], b[r][0], 0.5), 0.5), q[1], q[2]] : q)); });  const lift = (r) => (!r ? -0.001 : o.ends ? 0.005 + (0.013 * r) / rows : 0.0015 + (0.0145 * r) / rows); cols = cols.map((col, j) => col.map(([c, i9, n9], r) => [v3.add(c, v3.mul(n9, lift(r) + 0.0012 * (j % 2))), i9,  (o.ends ? 1 : 0.68 + 0.32 * smooth(0.1, 0.36, r / rows)) * (o.strips ? (j % 2 ? 0.1 + 0.3 * (r / whole) ** 3 : 1) :  j % 2 ? 1 : 0.87) * (0.92 + 0.08 * Math.sin(j * 2.4))])); cols.forEach((col, j) => { for (let r = 0; r < whole; r++) { pts.push(col[r][0]); by.push(col[r][1]); ao.push(col[r][2]); if (j && r) { const a = (j - 1) * whole + r, b = j * whole + r; idx.push(a - 1, a, b, a - 1, b, b - 1); } } });  const up9 = pts.map((_, k) => lift(k % whole)), steps = o.strips ? rows - whole + 1 : 1, thin = o.strips ? 0.12 : 0.25; for (let j = 0; j < n; j++) { if (o.strips && j % 2 === 1) continue; let x = j * whole + whole - 1, y = x + whole; for (let t = 1; t <= steps; t++) { const r = whole - 1 + ((rows - whole + 1) * t) / steps, a = cols[j][r], b = cols[j + 1][r], at = pts.length; for (const u of [(thin * t) / steps, 1 - (thin * t) / steps]) { pts.push(v3.mix(a[0], b[0], u)); by.push(u < 0.5 ? a[1] : b[1]); ao.push(o.strips ? a[2] + (b[2] - a[2]) * u : 1); up9.push(lift(r)); } idx.push(x, at, at + 1, x, at + 1, y); x = at; y = at + 1; } } net(pts, by, idx, { ...o, ao,  tones: ao.map((v) => o.tone.map((c, e) => c * (1 - (1 - v) * (o.strips ? [0.62, 0.66, 0.7] : [0.6, 0.7, 0.85])[e]))), clears: o.over ? up9 : null }); return; }
       const beads = o.beaded && !lo, every = lo ?  (C.held === false ? clamp(0.5 * wide, 0.007, 0.02) : 0.02) : beads ? 0.0075 :  o.strips ? 0.015 : (o.every ?? 0.011), n = Math.max(4, Math.floor(total / every)), pts = [], by = [], idx = [], ao = []; let k = 0; for (let j = 0; j < n; j++) { const l = ((j + 0.5) / n) * total; while (k + 1 < K.length - 1 && len[k + 1] < l) k++; const q = K[k];  if (o.fine && !o.over && Math.abs(q.in[1]) < 0.75) continue; const q2 = K[Math.min(K.length - 1, k + 1)], u = clamp((l - len[k]) / (len[Math.min(K.length - 1, k + 1)] - len[k] || 1)), p = v3.mix(q.p, q2.p, u), d = v3.norm(v3.sub(q2.p, q.p)), L = wide * (0.85 + 0.3 * Math.abs(Math.sin(j * 7.3))), b = pts.length, hw = every * (o.strips ? 0.45 : 0.4), rows = beads ? 2 * Math.max(2, Math.round(L / 0.011)) : o.over || q.under ? 6 : 2, down = o.over ? [0, -1, 0] : v3.norm(v3.add(v3.mul(q.in, -0.5), [0, -0.8, 0]));   const d8 = o.strips ? v3.norm(v3.sub(d, v3.mul(down, v3.dot(d, down)))) : d; goesDown(p, q, L, rows, down).forEach(([c, n9, i9, lies, s], r) => { const v = r / rows; for (const e of [-1, 1]) { pts.push(v3.add(v3.add(v3.add(c, v3.mul(d8, e * hw * (beads ? (r % 2 ? 1 : 0.22) : 1 - 0.4 * v))), v3.mul(down, s)), v3.mul(n9, r === 0 ? -1.5 * hw : o.strips ? 0.004 + (0.009 + 0.003 * Math.sin(j * 3.1)) * v : 0.003 + (lies ? 0.004 : 0) + 0.004 * v * Math.sin(j * 3.1)))); by.push(i9); ao.push(beads ? (r % 2 ? 1 : 0.7) : o.strips ? 0.55 + 0.45 * smooth(0, 0.6, v) : 1 - 0.4 * v); } if (r) idx.push(b + 2 * r - 2, b + 2 * r, b + 2 * r + 1, b + 2 * r - 2, b + 2 * r + 1, b + 2 * r - 1); }); } net(pts, by, idx, { ...o, ao }); return; }
    if (kind === "coins" || kind === "pearls") { const every = kind === "coins" ? 0.024 : 0.013, n = Math.min(150, Math.max(3, Math.floor(total / every))); let k = 0; for (let j = 0; j < n && !lo; j++) { const l = ((j + 0.5) / n) * total; while (k + 1 < K.length - 1 && len[k + 1] < l) k++;  const a = K[k], b = K[Math.min(K.length - 1, k + 1)], u = clamp((l - len[k]) / (v3.len(v3.sub(b.p, a.p)) || 1)), q = { ...(u < 0.5 ? a : b), p: v3.mix(a.p, b.p, u), n: v3.norm(v3.mix(a.n, b.n, u)) }, p = P(q, kind === "coins" ? -0.006 : 0.002, 0.004); dome([kind === "coins" ? [p[0], p[1] - 0.003, p[2]] : p, q.n, q.i], kind === "coins" ? 0.01 : 0.0055, kind === "coins" ? 0.003 : 0.006, { ...o, matter: kind === "coins" ? M.metal : M.plastic }); } return; }
    if (kind === "studs") {  const rows = o.lines ?? 1, every = rows > 1 ? 0.024 : 0.03, r9 = rows > 1 ? 0.0046 : 0.0055, n = Math.min(60, Math.max(2, Math.floor(total / every))); for (let r = 0; r < rows && !lo; r++) { let k = 0; for (let j = 0; j < n - (r % 2); j++) { const l = ((j + 0.5 + 0.5 * (r % 2)) / n) * total; while (k + 1 < K.length - 1 && len[k + 1] < l) k++; const q = K[k]; dome([P(q, 0.014 + 0.018 * r, 0.001), q.n, q.i], r9, r9, { ...o, matter: M.metal }); } } }
  }
  return { net, grid, unrolled, onto, seen, patch, dome, buckle, band, path, finish, near, elastic, attachment };
}


const EDGE = { band: 0.018, piping: 0.005, rib: 0.03, fur: 0.026, ruffle: 0.045, lace: 0.04, fringe: 0.07, studs: 0.02, turned: 0.045, lit: 0.0075, embroidered: 0.014, hem: 0.045 }, CUFF = { band: 0.04, turned: 0.055, rib: 0.04, fur: 0.04, ruffle: 0.06, lace: 0.06 }, THICK = { band: 0.0015, rib: 0.0025, turned: 0.004, hem: 0.003 };
const edgeTone = (w) => w.edgeTone ?? (w.edge === "studs" ? w.closeTone ?? [196, 198, 206] : w.trim ?? w.tone2 ?? w.tone), cuffTone = (w) => w.edgeTone ?? w.tone2 ?? w.trim ?? w.tone, edgeWide = (w) => EDGE[w.edge] * (w.edgeWide ?? 1), banded = (kind, wide, tone) => ({ wide, tone, thick: THICK[kind], ...(kind === "rib" ? { ribs: true, matter: MATTER.knit } : null) });

export function roundHair(M9, K, R, c, places, lowers) { let P9 = places(), goes = new Float32Array(K * R); const rad = (p) => Math.hypot(p[0], p[2] - M9.c[2]), ends = P9.map(([p]) => M9.low[Math.floor(((Math.atan2(p[0], p[2] - M9.c[2]) / 6.28319 + 1) % 1) * M9.A) % M9.A]), back = P9.map((_, j) => j).filter((j) => c(j) > 0.5), long = back.filter((j) => ends[j] < P9[j][0][1] + 0.012 * M9.u).length * 2 > back.length; if (long) { lowers(0.55); P9 = places(); }
  for (let j = 0; j < K; j++) for (let e = 1; e < R; e++) { const f = smooth(0.01, 0.15, c(j)); if (long) goes[j * R + e] = Math.min(0, rad(P9[j][0]) + 0.002 * M9.u * (e / (R - 1)) - rad(P9[j][e])) * f; else { const [x, y, z] = P9[j][e], m = M9.out(x, y, z); if (m > 0) goes[j * R + e] = Math.min(0.075 * M9.u, Math.max(0, m + 0.024 * M9.u - rad(P9[j][e]))) * f; } }
  for (let it = 0; it < 6; it++) { const was = goes.slice(); for (let j = 0; j < K; j++) for (let e = 1; e < R; e++) { const n = (was[Math.max(0, j - 1) * R + e] + was[Math.min(K - 1, j + 1) * R + e] + was[j * R + e - 1] + was[j * R + Math.min(R - 1, e + 1)]) / 4; goes[j * R + e] = long ? (was[j * R + e] + n) / 2 : Math.max(was[j * R + e], (was[j * R + e] + n) / 2); } }
  if (!long) for (let j = 0; j < K; j++) for (let e = 2; e < R; e++) goes[j * R + e] = Math.max(goes[j * R + e], goes[j * R + e - 1]);
  for (let j = 0; j < K * R; j++) goes[j] /= M9.u; return goes; }

const RB = new Array(8).fill(0); let RW = new Float64Array(8); 
export const both = (A, B, u) => { if (!A?.w || !B?.w || A.stood || B.stood || A.rides || B.rides) return u < 0.5 ? A : B; let n = 0; for (let h = 0; h < 2; h++) { const H = h ? B : A, s = h ? u : 1 - u; for (let e = 0; e < 4; e++) if (H.w[e]) { let k = 0; while (k < n && RB[k] !== H.b[e]) k++; if (k === n) { RB[n] = H.b[e]; RW[n++] = 0; } RW[k] += s * H.w[e]; } } for (let i = 1; i < n; i++) { const b = RB[i], w = RW[i]; let k = i; for (; k > 0 && RW[k - 1] < w; k--) { RB[k] = RB[k - 1]; RW[k] = RW[k - 1]; } RB[k] = b; RW[k] = w; } for (let k = n; k < 4; k++) RB[k] = RW[k] = 0; const all = RW[0] + RW[1] + RW[2] + RW[3] || 1; return { ...(u < 0.5 ? A : B), b: [RB[0], RB[1], RB[2], RB[3]], w: [RW[0] / all, RW[1] / all, RW[2] / all, RW[3] / all] }; };
export function edgeOf(w) { return (w.edge === "band" || w.edge === "rib" || w.edge === "hem" || w.edge === "embroidered" ? banded(w.edge === "embroidered" ? "band" : w.edge, edgeWide(w), edgeTone(w)) : null); } export function cuffOf(w) { return (!w.cuff || w.cuff === "none" ? (w.edge === "turned" ? banded("turned", edgeWide(w), edgeTone(w)) : null) : THICK[w.cuff] ? banded(w.cuff, CUFF[w.cuff], cuffTone(w)) : CUFF[w.cuff] ? null : banded("band", CUFF.band, cuffTone(w))); }

export function ribOf(w) { return w.kind === "top" && !w.edge && !(w.wrap || w.peplum > 0 || w.puff) && ["crew", "v", undefined].includes(w.neck) && (w.matter === "knit" || (w.sleeve >= 0 && [undefined, "cloth"].includes(w.matter))) ? w.matter === "knit" && w.open > 0 && w.close !== "zip" ?  { wide: 0.034, tone: w.trim ?? w.tone, thick: 0.002, opens: true, matter: MATTER.cloth } : { wide: 0.02, tone: w.trim ?? w.tone, thick: 0.002, ribs: true,  matter: w.neck === "v" && w.matter !== "knit" ? undefined : MATTER.knit } : null; }

export function closesAt(w, hemY, cut) { return ({ top: Math.min(cut ? 9 : breakOf(w.collar, w) - 0.02,  !cut && zipsOn(w.collar, { ...w, close: "zip" }) ? 1.4 : w.wrap ? 1.2 : { v: cuts.lapFrom(w), hood: 1.348, low: 1.2, scoop: 1.32, square: 1.31, sweetheart: w.deep ?? 1.27,  ...(cut ? null : { off: 1.295, slid: 1.295, cami: 1.28, tube: (w.from ?? 1.288) - 0.023 }) }[w.neck] ?? 1.37),  foot: w.kind === "top" && !w.leg && hemY > 0.78 ? hemY : 0.95 }); }

export const stuffsOf = (w, o) => { const plain = { tone: w.tone, matter: o.matter, cell: o.cell, flag: o.flag }; return { t2: w.tone2 ?? w.trim ?? w.tone, cloth: { ...plain, print: o.print, tone2: o.tone2, size: o.size }, plain, metal: { tone: w.closeTone ?? w.trim ?? [196, 170, 90], matter: MATTER.metal, flag: 0 } }; };

export function finished(S, C, w, g, runs, o) {
  const { lo, M } = C, { t2, cloth, plain, metal } = stuffsOf(w, o);
  const kinds = (...k) => runs.filter((r) => k.includes(r.kind)), lie = (q, d, up) => { let p = q.p, i = q.i, way = q.in; const n = Math.max(1, Math.ceil(Math.abs(d) / 0.03)); let hit = [q.p, q.n, q.i]; for (let k = 0; k < n; k++) { hit = S.onto(v3.add(p, v3.mul(way, d / n)), i); const mv = v3.sub(hit[0], p), l = v3.len(mv); if (l > 1e-5) way = v3.mul(mv, Math.sign(d) / l); p = hit[0]; i = hit[2]; } return [v3.add(hit[0], v3.mul(hit[1], up)), hit[2], hit[1]]; };
  const rows = (run, n, fn, oo) => { const pts = [], by = [], ao = []; run.forEach((q, k) => { for (let r = 0; r < n; r++) { const f = fn(q, k / (run.length - 1), r / (n - 1), k); pts.push(f[0]); by.push(f[1]); ao.push(f[2] ?? 1); } }); S.net(pts, by, S.grid(run.length, n), { ...cloth, ...oo, ao, rows: n, flip: oo?.flip }); };
  
  const neckOf = (root) => { const r = kinds("neck").sort((a, b) => (b.stood ?? 0) - (a.stood ?? 0) || b.pts.length - a.pts.length)[0]; if (!r) return null; let p = (root && r.root) || r.pts; if (r.shut) { let b = 0; p.forEach((q, k) => { if (q.p[2] - 3 * Math.abs(q.p[0]) > p[b].p[2] - 3 * Math.abs(p[b].p[0])) b = k; }); p = p.slice(b).concat(p.slice(0, b)); p.push(p[0]); } return p; };
  
  const k9 = g.lapels ? "coat" : w.collar, own9 = (!C.cut || g.lapels) && sewsCollar(k9);
  
  
  const edged = (runs, whole = false) => {
   if (w.edgeAt === "collar") return;
  
  const hung = (r) => (r.pts[0].i.i === undefined || r.pts[0].free) && !r.banded;
  
  const upper9 = (r) => rowed && (r.kind === "neck" || (r.kind === "armhole" && BARE.includes(w.neck))), fringed = (r) => r.kind === "hem" || r.kind === "cuff2" || (w.kind === "legs" && r.kind === "cuff") || upper9(r), rowed = w.kind === "top" && w.tiers > 0;
  if (w.edge) { const wide = edgeWide(w), tone = edgeTone(w), cut = w.edge === "band" || w.edge === "rib" || w.edge === "hem", falls9 = C.soft === true && w.edge === "ruffle", vine = w.edge === "embroidered"; const strapped = strung(w), mid = w.leg?.cut, keeps = (q) => (!strapped ||  !C.held || q.p[1] < 1.325) && (!mid || !between(mid, q.p[0], q.p[1], q.p[2])); const line = strapped || mid ? runs.flatMap((r) => { if ((r.kind === "hem" && strapped) || (!strapped && r.pts.every(keeps))) return [r]; const out = []; let cur = []; for (const q of r.shut ? r.pts.concat([r.pts[0]]) : r.pts) { if (keeps(q) && !(rowed && !w.fine && r.kind === "neck" && Math.abs(q.p[0]) > C.strapX)) cur.push(q); else { if (cur.length > 5) out.push({ kind: r.kind, pts: cur, shut: false }); cur = []; } } if (cur.length > 5) out.push({ kind: r.kind, pts: cur, shut: false }); return out; }) : runs;  const one = [],  thigh = (r) => r.kind === "neck" && r.pts[0].p[1] < 1 && !(mid && between(mid, 0, 0.75, 0)); let l = null; for (const r of line) { if (!(!(g.tucked && r.kind === "hem") && !(w.edge === "fringe" && !fringed(r)) && w.edge !== "turned" && (!cut || hung(r)) && (!vine || r.kind === "hem" || r.kind === "cuff" || r.kind === "cuff2")) ||  (r.kind === "neck" && r.pts[0].p[1] < 0.5)) { l = null; continue; } const lie = C.waved ? r.of : undefined; if (l !== null && lie !== undefined && l.of !== undefined && l.of[0] === lie[0] && lie[1] >= l.to && lie[1] <= l.to + 2) { l.pts = l.pts.concat(lie[1] === l.to ? r.pts.slice(1) : r.pts); l.to = lie[2]; $z(l.n += $adds(1)); } else one.push((l = { kind: r.kind, pts: r.pts, shut: r.shut, of: lie, to: lie?.[2], n: 1, end: fringed(r), upper: BARE.includes(w.neck) && ["neck", "armhole", "top"].includes(r.kind), neck: r.kind === "neck" && hung(r), lain: r.kind === "neck" && !hung(r) && !thigh(r) })); }  for (const r of one) if (r.of?.[3] > 0 && r.of[1] + r.of[3] - r.to <= 3) r.shut = true;  if (w.edge === "fringe" && rowed && w.fine && w.line) { const from = one.map((r) => r.pts[0]), next = one.map((r) => (r.upper && !r.shut ? from.find((q, k) => one[k].upper && v3.len(v3.sub(q.p, r.pts.at(-1).p)) < 0.04) : null)); one.forEach((r, k) => { if (next[k]) r.pts = r.pts.concat([next[k]]); }); } const fallen = falls9 ? one.find((r) => r.upper && r.shut) : undefined, under9 = (r) => fallen && r !== fallen &&  (r.upper || !r.end) && r.pts.every((q) => fallen.pts.some((p) => v3.len(v3.sub(p.p, q.p)) < wide)); for (const r of one) { if ( under9(r)) continue; const full9 = wide, sewnOn = (wide, over, beneath) => S.finish(w.edge, r.pts, r.shut, { ...plain, tone, wide, over, beneath, fine: w.fine, beaded: w.beaded, hung: r.end, round: r.kind === "cuff" || thigh(r), onto1: thigh(r) ? 0.004 : 0,  falls: falls9 && r.upper, among:  w.tiers > 1 ? full9 : undefined, ...(w.edge === "fringe" && upper9(r) ? ((step) => ({ wide: step * 1.3,  over: true, tiered: w.fine && !!w.line,  ends: (p) => Math.max(0.1, p[1] - ((up) => 0.93 + up * Math.floor(0.315 / up))(step - (0.07 * (w.edgeWide ?? 1)) / w.tiers) + Math.max(0, -lineAt(w, Math.atan2(p[0], p[2]), 0.985 - w.hem))) }))((0.985 - w.hem) / w.tiers) : null), ...(w.edge === "studs" && C.held === false ? { lines: clamp(Math.round(wide / 0.02), 1, 3) } : null), ...(w.edge === "lace" && !C.cut && r.lain && r.n === 1 ? { lain: ground(S, C) } : null), lace: C.laceCell, matter: w.edge === "fur" ? M.fur : w.edge === "studs" || w.beaded ? M.metal : w.edge === "lit" ? M.glow : o.matter }); const along = () => {  const two = w.tiers > 1 && C.soft === true && w.edge === "ruffle" && r.upper; sewnOn(wide, 0, two ? 0.58 : 0); if (two) sewnOn(wide * 0.58, 0.014); };  if (r.neck && C.held === false && !whole) C.whole(along); else if (falls9 && r.upper && C.borne)  C.borne(along); else along(); } }
  }; if (!own9) edged(w.hood && !C.cut ? runs.filter((r) => r.kind !== "neck") : runs);
  if (CUFF[w.cuff] && !THICK[w.cuff]) for (const r of kinds("cuff")) S.finish(w.cuff, r.pts, r.shut, { ...plain, round: true,  lift: !C.held && w.sleeve > 0.4 ? 0.016 : undefined, tone: cuffTone(w), wide: CUFF[w.cuff], lace: C.laceCell, matter: w.cuff === "fur" ? M.fur : o.matter });
  
  const neck = w.collar && w.collar !== "none" && !own9 && (C.cut || !cowled(w)) ? neckOf(w.collar === "ruff") : null;
  if (neck && neck.length > 6) {
    const k = w.collar, tone = w.collarTone ?? w.tone, oo = { ...cloth, tone, ...(w.collarTone ? { print: 0, tone2: tone } : null) }, c = (u) => 1 - Math.abs(2 * u - 1), up = (q, o2, h) => v3.add(q.p, v3.add(v3.mul(v3.norm([q.p[0], 0, q.p[2] + 0.006]), o2), [0, h, 0]));
     const about = (M) => { const on = (q) => g.stood || q.p[1] > 1.365 || q.p[2] < -0.01, a = neck.findIndex(on), l = neck.slice(Math.max(0, a), neck.length - neck.slice().reverse().findIndex(on)), len = [0]; if (a < 0 || l.length < 7) return []; for (let k = 1; k < l.length; k++) len.push(len[k - 1] + v3.len(v3.sub(l[k].p, l[k - 1].p))); const shut = v3.len(v3.sub(l[0].p, l[l.length - 1].p)) < 1e-6; let k = 0, out = Array.from({ length: M }, (_, j) => { const s = (len[l.length - 1] * j) / (M - 1); while (k + 2 < l.length && len[k + 1] < s) k++; const u = clamp((s - len[k]) / (len[k + 1] - len[k] || 1)); return { p: v3.mix(l[k].p, l[k + 1].p, u), i: l[u < 0.5 ? k : k + 1].i }; }); for (let it = 0; it < 8; it++) out = out.map((q, j) => (!shut && (j === 0 || j === M - 1) ? q : { i: q.i, p: v3.mix(q.p, v3.mix(out[j ? j - 1 : M - 2].p, out[j < M - 1 ? j + 1 : 1].p, 0.5), 0.5) })); return out; }, FOLDS = 18, stands = g.stood && k !== "high" && k !== "ruff" ? [] : k === "stand" || k === "high" || k === "bow" ? about(lo ? 17 : 41) : k === "ruff" ? about(1 + FOLDS * (lo ? 4 : 8)) : [];
    if (k === "ruff") {   if (stands.length) rows(about(lo ? 17 : 41), 4, (q, u, r, k) => { const e = Math.round(r * 3); return [up(q, [0.004, 0.0045, 0.001, -0.004][e], [-0.004, 0.011, 0.014, 0.002][e]), q.i, 0.8]; }, { ...oo, tone: w.collarTone ?? [246, 244, 238] }); if (stands.length) for (const way of [1, -1]) rows(stands, 6, (q, u, r) => { const s = way * Math.sin(u * FOLDS * 6.2832 + 3.1416 / (lo ? 4 : 8)), out = smooth(0.05, 0.6, r) * smooth(1, 0.6, r); return [up(q, 0.003 + 0.082 * r, -0.006 +  (C.held ? 0.04 : 0.03) * smooth(0, 0.35, r) * smooth(1, 0.35, r) + 0.021 * out * s), q.i, 0.72 + 0.14 * r + 0.14 * r * s]; }, { ...oo, tone: w.collarTone ?? [246, 244, 238] }); }
    
    else if (stands.length && k === "high" && C.nape) {
      let high9 = 1; const R = 5, K = stands.length, foot = (q) => (q.i.b ? q.i : q.i.i ?? q.i), place9 = (q, u, r, more = 0) => up(q, 0.006 - 0.002 * r + 0.016 * r + 0.06 * r * r * (0.35 + 0.65 * c(u)) + more, -0.014 + (0.074 + 0.075 * c(u)) * high9 * r), rides = () => stands.map((q, j) => Array.from({ length: R }, (_, e) => C.nape(place9(q, j / (K - 1), e / (R - 1)), foot(q), 0.3 * smooth(0.1, 0.8, e / (R - 1))))), M9 = C.mane(); let by = rides(), goes = new Float32Array(K * R);
      if (M9) { const at9 = (j, e) => { const o = [0, 0, 0]; C.putBy(place9(stands[j], j / (K - 1), e / (R - 1)), by[j][e], o); return o; }, h9 = roundHair(M9, K, R, (j) => c(j / (K - 1)), () => { by = rides(); return stands.map((_, j) => Array.from({ length: R }, (_, e) => at9(j, e))); }, (h) => (high9 = h)); goes = h9; }
      rows(stands, R, (q, u, r, j) => { const e = Math.round(r * (R - 1)); return [place9(q, u, r, goes[j * R + e]), by[j][e], 0.7 + 0.3 * r]; }, oo);
    }
    else if (stands.length) rows(stands, 5, (q, u, r) => { const h = k === "high" ? 0.06 + 0.075 * c(u) : 0.036, fl = k === "high" ? 0.016 * r + 0.06 * r * r * (0.35 + 0.65 * c(u)) : 0.003; return [up(q, (k === "high" ? 0.006 - 0.002 * r : 0.006 - 0.009 * r) + fl, -0.014 + (h + 0.014) * r), q.i, 0.7 + 0.3 * r]; }, oo);
    else if (k === "cowl") rows(neck, 11, (q, u, r) => { const e = 1 - c(u), a = r * 9.4; return [v3.add(up(q, 0.012 + 0.03 * Math.sin(a) ** 2 + 0.03 * r * e, 0.03 * (1 - r) + 0.012 * Math.cos(a * 2) - 0.075 * r * e), [0, 0, 0.03 * e * r]), q.i, 0.6 + 0.4 * Math.sin(a) ** 2]; }, oo);
    else if (k === "fur") S.finish("fur", neck, false, { ...plain, tone, wide: 0.04, matter: M.fur });
  }
  
  const front = kinds("front"), { top: y1, foot: hem } = closesAt(w, g.hemY, C.cut || C.held);
  if (w.close && w.close !== "none" && w.kind === "top" && (!lo || C.told)) {
    
    const tell = (q, o) => C.told(q[0], q[2], o.tone), T = C.told ? { ...S, dome: (q, r, h, o) => tell(q, o), band: (run, wide, h, o) => run.forEach((q) => tell(q, o)), patch: (u, y, side, legs, pw, ph, o) => { const q = S.seen(u, y, side, legs); if (q) tell(q, o); } } : S;
    const k = w.close, every = k === "buttons" || k === "double" || k === "snaps" ? 0.085 : k === "toggles" || k === "hooks" ? 0.11 : 0.1, n = Math.max(1, Math.floor((y1 - hem) / every)), B = w.closeTone ? { tone: w.closeTone, matter: k === "snaps" ? M.metal : w.closeMatter ?? M.plastic, flag: 0 } : metal;
    if (w.open > 0 && front.length) { for (const r of k === "zip" ? [] : front) { const side = r.pts[0].p[0] > 0; if (!side && k !== "double") continue; let last = -9, l = 0; r.pts.forEach((q, j) => { if (j) l += v3.len(v3.sub(q.p, r.pts[j - 1].p)); if (l - last < every || q.p[1] > y1 || q.p[1] < hem + 0.02) return; last = l; const h = lie(q, k === "double" ? 0.05 : 0.016, 0.002); T.dome([h[0], h[2], h[1]], 0.0105, 0.005, B); }); } }
    else if (k === "zip") {  if (C.told && C.teeth) for (let y = y1 - 0.02; y > hem; y -= 0.015) { const q = S.seen(0, y, "front"); if (q) C.told(q[0], q[2], metal.tone, true); } const q = own9 && y1 > 1.39 ? null : S.seen(0, y1 - 0.005, "front"); if (q) T.dome(q, 0.008, 0.008, metal); }
    else if (k === "laces") { const ys = []; for (let y = y1 - 0.02; y > hem + 0.02; y -= 0.035) ys.push(y); const wd = 0.028; for (const sx of [1, -1]) { for (let j = 0; j + 1 < ys.length; j++) T.band(T.path([[sx * wd * (j % 2 ? 1 : -1), ys[j], "front"], [sx * wd * (j % 2 ? -1 : 1), ys[j + 1], "front"]], 0.02), 0.0032, 0.004, { ...metal, matter: M.cloth, tone: w.closeTone ?? t2 }); T.band(T.path([[sx * wd * 1.25, y1, "front"], [sx * wd * 1.25, hem, "front"]], 0.02), 0.006, 0.003, { ...plain, tone: t2 }); } }
    else if (k === "buckles") for (let j = 0; j < Math.min(n, 5); j++) { const y = y1 - 0.06 - j * ((y1 - hem - 0.1) / Math.max(1, Math.min(n, 5) - 1 || 1)); T.band(T.path([[-0.075, y, "front"], [0.075, y, "front"]], 0.02), 0.011, 0.004, { ...plain, tone: t2, matter: M.leather }); const q = S.seen(0.02, y, "front"); if (q) S.buckle([v3.add(q[0], v3.mul(q[1], 0.003)), q[1], q[2]], [1, 0, 0], 0.014, 0.016, metal); }
    else for (let j = 0; j < n; j++) { const y = y1 - 0.045 - j * every; for (const x of k === "double" ? [-0.055, 0.055] : [0]) { const q = T.seen(x, y, "front"); if (!q) continue; if (k === "toggles" || k === "hooks") { T.band(T.path([[-0.03, y, "front"], [0.03, y, "front"]], 0.02), 0.004, 0.004, { ...metal, tone: w.closeTone ?? t2, matter: M.cloth }); T.dome(q, 0.009, 0.007, B); } else T.dome(q, k === "snaps" ? 0.007 : 0.0105, 0.005, B); } }
  }
  
  const low = w.kind === "top" ? ((g.hemY ?? 0) < 0.88 && !w.leg ? 0.045 : 0) + Math.max(0, (g.hemY ?? 0) + 0.085 - 1.0) : 0; for (const k of w.kind === "skirt" ? [] : w.pockets ?? []) {
    const P = { ...plain, tone: w.pocketTone ?? w.tone }, flap = (x, y, s, legs, wd, top) => { S.patch(x, top - 0.012, s, legs, wd * 1.06, 0.016, { ...P, deep: 0.0085 + (k === "cargo" || k === "pouch" ? 0.02 : 0), fine: 3 }); if (!lo) { const q = S.seen(x, top - 0.017, s, legs); if (q) S.dome([v3.add(q[0], v3.mul(q[1], k === "cargo" || k === "pouch" ? 0.028 : 0.008)), q[1], q[2]], 0.007, 0.004, metal); } };
    if (w.kind === "legs") { if (k === "cargo") for (const s of ["left", "right"]) { S.patch(0.005, 0.585, s, true, 0.06, 0.075, { ...P, deep: 0.02, soft: 1.2 }); flap(0.005, 0, s, true, 0.06, 0.66); } else if (k === "back" || k === "patch" || k === "flap") for (const s of [-1, 1]) { const [out, deep] = C.seat ?? [0.085, 0.004], x = s * out; S.patch(x, 0.87, "back", false, 0.045, 0.05, { ...P, deep, point: 1 }); if (k === "flap") flap(x, 0, "back", false, 0.045, 0.92); } if (k === "slant" || k === "patch") for (const x of [-1, 1]) S.band(S.path([[x * 0.075, 1.0, "front"], [x * 0.135, 0.9, "front"]], 0.02), 0.004, 0.0035, { ...P, tone: t2 }); if (k === "knee") for (const x of [-0.11, 0.11]) S.patch(x, 0.5, "front", true, 0.06, 0.075, { ...P, tone: w.pocketTone ?? t2, deep: 0.006 }); continue; }
    
    const beside = (wide, was = 0) => (C.covered !== false || !cuts.frontAt ? 0.085 + was * (w.open ?? 0) : Math.max(0.085, w.open > 0 ? cuts.frontAt(w, 1.1, C.half()) + 0.02 + 1.06 * wide : 0));
    if (k === "chest") for (const x of w.pocketOne ? [beside(0.038)] : [-beside(0.038), beside(0.038)]) { S.patch(x, 1.235, "front", false, 0.038, 0.042, { ...P, deep: 0.0045, point: 1 }); }
    if (k === "patch" || k === "flap") for (const s of [-1, 1]) { const x = s * beside(0.05, 0.06); S.patch(x, 1.0 + low, "front", false, 0.05, 0.05, { ...P, deep: 0.0055 }); if (k === "flap") flap(x, 0, "front", false, 0.05, 1.05 + low); }
    if (k === "kangaroo") S.patch(0, 1.0 + low, "front", false, 0.105, 0.06, { ...P, deep: C.covered === false ? 0.0055 : 0.009, taper: -0.2, fine: 6 });
    if (k === "slant") for (const x of [-1, 1]) S.band(S.path([[x * 0.06, 1.03 + low, "front"], [x * 0.12, 0.98 + low, "front"]], 0.02), 0.009, 0.0045, P);
    if (k === "cargo") for (const x of [-beside(0.045), beside(0.045)]) { S.patch(x, 1.22, "front", false, 0.045, 0.055, { ...P, deep: 0.022, soft: 1 }); flap(x, 0, "front", false, 0.045, 1.278); }
    if (k === "pouch") { for (const x of [-0.105, -0.035, 0.035, 0.105]) { S.patch(x, 1.09, "front", false, 0.029, 0.052, { ...P, deep: 0.034, soft: 1 }); flap(x, 0, "front", false, 0.029, 1.145); } S.patch(0.075, 1.26, "front", false, 0.05, 0.03, { ...P, deep: 0.02, soft: 1 }); S.patch(-0.08, 1.265, "front", false, 0.03, 0.04, { ...P, deep: 0.026, soft: 1 }); for (const y of [1.175, 1.2]) S.band(S.path([[-0.14, y, "front"], [0.14, y, "front"]], 0.03), 0.008, 0.003, { ...P, tone: t2 }); S.patch(0, 1.2, "back", false, 0.1, 0.12, { ...P, deep: 0.02, soft: 1 }); }
    if (k === "rig") { for (const [x, wd] of [[-0.075, 0.03], [-0.012, 0.028], [0.062, 0.038]]) { S.patch(x, 1.165, "front", false, wd, 0.042, { ...P, deep: 0.034, soft: 1 }); flap(x, 0, "front", false, wd, 1.212); } S.band(S.path([[-0.11, 1.232, "front"], [0.11, 1.232, "front"]], 0.02), 0.01, 0.004, { ...P, tone: w.strapTone ?? t2 }); }
    if (k === "cartridges") for (const x of [-1, 1]) for (let j = 0; j < 5; j++) { const q = S.seen(x * (0.05 + j * 0.018), 1.24, "front"); if (q) S.dome(q, 0.007, 0.018, metal); }
  }
  
  for (const k of w.fringe ?? []) {
    const wide = EDGE.fringe * (w.edgeWide ?? 1), o9 = { ...plain, tone: w.edgeTone ?? w.tone, wide, strips: w.fine && o.matter === M.leather }, hang = (run, way, over, bends, more) => S.finish("fringe", run.map((q) => ({ p: v3.add(q[0], v3.mul(q[1], 0.001)), n: q[1], i: q[2], in: way,  ...(bends && { under: (d, down, from) => S.onto(v3.add(q[0], v3.mul(down, d)), from), lowers: (d, on) => on[2] }) })), false, { ...o9, ...more, over }),  sewnTo = (run) => run.reduce((a, q) => { if (!(C.over[own(q[2]) ? q[2].i : q[2]] > 0)) a.push([]); else a[a.length - 1].push(q); return a; }, [[]]).filter((r) => r.length > 1);
    if (k === "sleeves" && C.std) for (const s of [1, -1]) { const R2 = Math.SQRT1_2, run = [], end = Math.min(w.sleeve ?? 0, 0.5) - 0.015; let from = -1; for (let a = -0.01; a < end; a += 0.012) { const p = [s * (0.148 + a * R2 + 0.016), 1.335 - a * R2 + 0.016, -0.085]; if (from < 0) { let d9 = 9; for (let i = 0; i < C.NP; i++) { const x = C.std[i * 3] - p[0], y = C.std[i * 3 + 1] - p[1], z = C.std[i * 3 + 2] - p[2], d = x * x + y * y + z * z; if (C.armW[i] > 0.3 && d < d9) { d9 = d; from = i; } } if (from < 0) break; } const q = S.onto(p, from); run.push(q); from = q[2]; } if (run.length > 3) hang(run,  [-s * 1.2, 0.5, 0.8], false, C.held === false); }
    if (k === "yoke") for (const side of ["front", "back"]) {  const own9 = w.fine && w.seams === "yoke", y0 = side === "front" ? 1.215 : 1.2, X = own9 ? 0.15 : 0.125, at = (x) => [x, own9 ? y0 + 0.1 + 0.04 * (0.1 - Math.abs(x)) : y0 + 0.5 * Math.abs(x), side], from = side === "front" ? w.open > 0 ? C.front(w, y0) + 0.012 : 0 : 0; for (const run of from > 0 ? [[at(-X), at(-from)], [at(from), at(X)]] : [[at(-X), at(0), at(X)]]) for (const part of sewnTo(S.path(run, 0.016))) hang(part, [0, 1, 0],  w.fine ? true : "plumb", false, own9 && { tiered: true, loose: true,  ends: (p) => wide * (1.5 - 3.8 * Math.abs(p[0])) }); }
    if (k === "legs") for (const side of ["left", "right"]) { const s = side === "left" ? 1 : -1, top = (w.top ?? 1) - 0.09, foot = (w.hem ?? 0.1) + 0.03, marks = []; for (let j = 0; j <= 6; j++) marks.push([-0.01, top + ((foot - top) * j) / 6, side, true]); hang(S.path(marks, 0.016), v3.norm([-s * 0.8, 0.6, 0])); }
  }
  
  
  
  
  const crownAt = (lines, s, halter) => {
    let best, high = -Infinity;
    for (const run of lines) for (const p of run) {
      if (p[2] <= 0.035 || s * p[0] <= 0) continue;
      
      
      const h = w.cup?.triangle ? p[1] : p[1] + (halter ? 0.5 * p[2] : 1.56 * s * p[0] + 0.24 * p[2]);
      if (h > high) { best = p; high = h; }
    }
    return best;
  };
  const neckEdge = (lines, x, z) => { let far = 9, y = 0; for (const pts of lines) for (let k = 1; k < pts.length; k++) { const a = pts[k - 1], b = pts[k]; if (a[2] * z < 0 || a[0] * x < 0) continue; const t = clamp((x - a[0]) / (b[0] - a[0] || 1e-9), 0, 1), d = Math.abs(x - a[0] - t * (b[0] - a[0])), h = a[1] + t * (b[1] - a[1]); if (d < far - 1e-6 || (d < far + 1e-6 && h > y)) { far = d; y = h; } } return y; };
  const rims = kinds("neck").map((r) => r.pts), paths = rims.map((pts) => pts.map((q) => q.p));
  
  
  if (w.cup?.high && w.trim && w.tie !== "bow" && !C.held && !lo && !w.open && !w.leg && !w.wrap) {
    let center;
    for (const r of rims) for (const q of r) if (q.p[2] > 0.05 && Math.abs(q.p[0]) < 0.01 && (!center || Math.abs(q.p[0]) < Math.abs(center.p[0]))) center = q;
    if (center) {
      const at = [[0, center.p[1] - 0.008, center.p[2] + 0.003], [0, 0, 1], center.i];
      const clasp = { ...metal, tone: w.trim };
      if (w.cup.triangle) S.buckle(at, [1, 0, 0], 0.016, 0.016, clasp, true);
      else if (w.panel) S.buckle(at, [1, 0, 0], 0.014, 0.007, clasp);
      else {
        const pearl = { ...clasp, tone: w.edgeTone ?? w.trim };
        S.dome(at, 0.008, 0.011, pearl);
        for (const [x, y] of [[0, -0.011], [-0.01, 0], [0.01, 0], [0, 0.01]]) {
          S.dome([v3.add(at[0], [x, y, 0.003]), at[1], at[2]], 0.005, 0.005, clasp);
        }
      }
    }
    const back = !w.tie && S.seen(0, (w.cup.wing + Math.min(w.hem, w.cup.limit) + 0.02 * w.cup.high) / 2, "back");
    if (back) S.buckle(back, [1, 0, 0], 0.013, 0.011, metal);
  }
  if (strung(w) && !C.held) for (const s of [1, -1]) {
    const wide9 = 0.9 * Math.max(0, w.strap - 0.016), half = w.strap / 2;
    const X9 = Math.min(Math.max(C.strapX, 0.088 + wide9, w.cup ? 0.116 : 0), 0.144 - half);
    const bare = { ...w, strap: 0 };
    const from = (side) => {
      const front = side === "front", z = front ? 0.1 : -0.1;
      const shoulder = (y) => s * (X9 - (w.cup ? 0.03 : 0.1) * (1.4 - y) * (front ? 1 : 1.4));
      let y = 1.36;
      while (y > 1.15 && cuts.neckIn(bare, 0, shoulder(y), y, z) < 0.001) y -= 0.001;
      let x = shoulder(y);
      if (w.cup) {
        const crown = front && crownAt(paths, s);
        if (crown) x = crown[0] - s * 0.24 * half;
        if (!front) x = s * Math.min(Math.abs(x), 0.113 - half);
      }
      const h = !front && w.cup && !w.back ? w.cup.wing : neckEdge(paths, x, z);
      return [x, h ? h - 0.006 : y, side];
    };
    const a = from("front"), b = from("back");
    if (w.crossBack) b[0] = -b[0];
    const own8 = w.strapTone ? { ...plain, tone: w.strapTone } : plain, run8 = a[1] < 1.36 ? S.path([a, [s * (X9 - 0.002), 1.375, "front"], [s * (X9 - 0.004), 1.375, "back"], b],  lo ? 0.005 : 0.011) : [];
    if (run8.length > 1) {
      const t = wide9 || C.lod > 2 ? 0.0036 : 0.0026;
      const binding = w.cup && !w.strapTone && w.strap >= 0.02 && w.edge === "band" ? w.edgeTone : null;
      const frill = C.lod <= 2 && w.straps?.includes("ruffled"), buckle = !lo && w.straps?.includes("buckled");
      const trimAt = frill || buckle ? [] : null;
      const lay = () => S.band(run8, half, t, { ...own8, binding, ends: paths, trimAt });
      if (C.lod > 2) C.whole(lay, 9); else lay();
      C.raises(run8.map((q) => ({ on: q[3] })), 1.3 * t);
      
      
      if (frill) S.finish("ruffle", trimAt.map(([p, n, i, x, W], k) => {
        const out = v3.mul(x, Math.sign(x[0] * s) || 1);
        const long = Math.max(0.1, Math.sin(Math.PI * k / (trimAt.length - 1))) ** 0.6;
        return { p: v3.add(p, v3.mul(out, W * 0.85)), n, i, in: v3.mul(v3.norm(v3.add(out, v3.mul(n, 0.55))), -1), free: true, long };
      }), false, { ...own8, wide: 0.036, stands: true });
      if (buckle) {
        const crest = trimAt.reduce((a, b, k) => b[0][1] > trimAt[a][0][1] ? k : a, 0);
        const q = trimAt[Math.round(crest / 2)];
        S.buckle(q, v3.cross(q[1], q[3]), 0.0065, q[4] + 0.001, { tone: w.closeTone ?? [172, 176, 184], matter: M.metal, flag: 0 });
      }
    }
  }
  
  const cup9 = w.neck === "triangle" || w.neck === "butterfly", top9 = w.neck === "halter" && C.heroine, halter = (crossed, half, o9) => {
    const x9 = top9 ? () => (w.strapWide < 0.012 ? 0.006 : 0.026) : crossed ? (y) => 0.03 + 0.45 * Math.max(0, 1.36 - y) : w.cup && !w.deep ? () => w.cup?.peak ?? 0.05 : cup9 ? (y) => 0.078 - 0.23 * Math.max(0, y - 1.31) : (y) => (C.heroine && half > 0.012 ? 0.067 : 0.052) + 0.19 * Math.max(0, 1.41 - y), bare = { ...w, strap: 0 }; let y = top9 ? (w.strapWide < 0.012 ? 1.385 : 1.415) : cup9 ? (w.fine ? 1.352 : 1.368) : 1.36; while (y > 1.15 && cuts.neckIn(bare, 0, x9(y), y, 0.1) < (C.held ? 0.012 : 0)) y -= C.held ? 0.004 : 0.002;
    if (!C.held) C.haltered?.(w, crossed, half, x9, y, o9, rims, crownAt);  else for (const s of [1, -1]) { const e = crossed ? -s : s; S.band(S.path([[s * x9(y), y, "front"], ...(crossed ? [[0, 1.385, "front"]] : []), [e * 0.05, 1.415, "front"], [e * 0.045, 1.425, "back"], [0, 1.43, "back"]]), half, 0.003 + (s > 0 ? 0.0015 : 0), o9); }
  };
   if (top9) halter(false, w.strapWide, cloth);
  for (const k of w.straps ?? []) {
    const B = { tone: w.strapTone ?? t2, matter: w.strapMatter ?? M.leather, flag: 0 }, wd = w.strapWide ?? 0.014, over1 = (x0, x1, x2, y0, y2) => S.path([[x0, y0, "front"], [x1, 1.3, "front"], [x1 * 0.98, 1.375, "front"], [x1 * 0.95, 1.375, "back"], [x1 * 0.9, 1.3, "back"], [x2, y2, "back"]]), buckle = (x, y, s, d = [0, 1, 0], legs = false) => { const q = S.seen(x, y, s ?? "front", legs); if (q) S.buckle([v3.add(q[0], v3.mul(q[1], 0.006)), q[1], q[2]], d, wd * 0.95, wd * 1.3, { ...metal, tone: w.closeTone ?? [172, 176, 184] }); };
    if (k === "suspenders" || k === "harness" || k === "overall") for (const s of [1, -1]) { S.band(over1(s * (k === "overall" ? 0.085 : 0.08), s * 0.088, s * 0.06, k === "overall" ? 1.22 : 1.03, k === "overall" ? 1.1 : 1.03), wd, 0.0045, k === "overall" ? { ...plain } : B); buckle(s * 0.082, k === "overall" ? 1.235 : 1.06); }
    if (k === "harness") { for (const y of [1.21, 1.06]) for (const side of ["front", "back"]) S.band(S.path([[-0.15, y, side], [0, y, side], [0.15, y, side]]), wd, 0.0045, B); buckle(0, 1.21, "front", [1, 0, 0]); for (const s of [1, -1]) buckle(s * 0.086, 1.315); }
    if (k === "halter" || k === "crossed halter") halter(k !== "halter", wd, w.strapTone ? (w.strapMatter ? B :  { ...plain, tone: w.strapTone }) : cloth);
    if (k === "cross") for (const s of [1, -1]) { S.band(S.path([[s * 0.09, 1.36, "front"], [0, 1.2, "front"], [-s * 0.13, 1.03, "front"]]), wd, 0.0045 + (s > 0 ? 0.002 : 0), B); S.band(S.path([[s * 0.09, 1.36, "back"], [0, 1.2, "back"], [-s * 0.13, 1.03, "back"]]), wd, 0.0045 + (s > 0 ? 0.002 : 0), B); }
    if (k === "sling" || k === "bandolier") { const run = S.path([[-0.14, 1.0, "back"], [-0.03, 1.2, "back"], [0.085, 1.37, "back"], [0.085, 1.375, "front"], [0.02, 1.22, "front"], [-0.13, 1.02, "front"]]); S.band(run, wd * 1.25, 0.006, B); if (k === "bandolier" && !lo) run.forEach((q, j) => { if (j % 2 === 0 && q[0][2] > 0) S.dome([v3.add(q[0], v3.mul(q[1], 0.006)), q[1], q[2]], 0.0075, 0.02, metal); }); else buckle(0.02, 1.22); }
    if (k === "sash") { const run = S.path([[-0.13, 1.0, "back"], [-0.02, 1.2, "back"], [0.09, 1.37, "back"], [0.09, 1.375, "front"], [0.0, 1.2, "front"], [-0.13, 1.0, "front"]]); S.band(run, 0.045, 0.004, { ...B, matter: o.matter }); }
    if (k === "garter") for (const s of [1, -1]) for (const [x, side] of [[0.085, "front"], [0.125, "front"], [0.09, "back"]]) { S.band(S.path([[s * x, 0.99, side], [s * x, 0.86, side], [s * (x + 0.006), 0.76, side, true], [s * (x + 0.008), 0.665, side, true]]), 0.007, 0.0035, { ...B, matter: o.matter, tone: w.strapTone ?? w.tone }); const q = S.seen(s * (x + 0.008), 0.672, side, true); if (q && !lo) S.dome(q, 0.0075, 0.005, metal); }
    if (k === "chain") for (const run of [[[-0.062, 1.385, "front"], [-0.03, 1.28, "front"], [0, 1.17, "front"], [0, 1.06, "front"]], [[0.062, 1.385, "front"], [0.03, 1.28, "front"], [0, 1.17, "front"]], [[-0.15, 1.08, "front"], [-0.07, 1.05, "front"], [0, 1.035, "front"], [0.07, 1.05, "front"], [0.15, 1.08, "front"]], [[-0.15, 1.08, "back"], [0, 1.06, "back"], [0.15, 1.08, "back"]]]) { const p = S.path(run, 0.011); if (lo) S.band(p, 0.003, 0.004, metal); else p.forEach((q, j) => { if (j % 1 === 0) S.dome(q, 0.0046, 0.005, metal); }); }
    if (k === "thigh") for (const x of [0.11, -0.11]) S.band(S.path([[x - 0.07, 0.66, "front", true], [x, 0.655, "front", true], [x + 0.07, 0.66, "front", true]]), wd, 0.005, B);
  }
  
  if (w.kind === "band" && w.on !== "neck" && (w.close === "buckles" || w.buckle !== 1)) for (const s of [1, -1]) { const trunk = w.on === "waist" || w.on === "chest", l = kinds("neck", "hem").flatMap((x) => x.pts).filter((q) => (trunk ? s > 0 : Math.sign(q.p[0]) === s)); if (l.length < 6 || (!trunk && w.side !== "both" && s > 0 !== (w.side === "left"))) continue; const xs = l.map((q) => q.p[0]), mid = trunk ? 0 : (Math.min(...xs) + Math.max(...xs)) / 2, fore = (q) => q.p[2] - 2 * Math.abs(q.p[0] - mid), q0 = l.reduce((a, b) => (fore(b) > fore(a) ? b : a)), [p, i, n] = lie(q0, w.wideBand / 2, 0.004); S.buckle([p, n, i], v3.cross(n, q0.in), Math.max(0.01, w.wideBand * 0.42) * (w.buckle ?? 1), w.wideBand * 0.62 * (w.buckle ?? 1), { ...metal, tone: w.closeTone ?? [172, 176, 184] }); }
  const straps = g.fastens?.();
  if (own9) {  const turns = (on = w) => { let rims; C.whole(() => (rims = collared(S, C, w, k9, runs, { ...cloth, ground: on === w ? o.toneAt : () => on.tone, atop: on !== w, hem: C.hem(o.matter) })), 4); C.whole(() => edged(rims, true)); }; if (C.late && (k9 === "shirt" || k9 === "round")) C.late(turns); else turns(); }
  straps?.();
  if (cowled(w) && !C.cut) C.winds(() => scarf(S, C, w, cloth, 0));
   const cloaks = w.hooded && { ...cloth, print: 0, tone2: w.hooded.tone, ...(w.hooded.matter && { matter: MATTER[w.hooded.matter] ?? MATTER.cloth, cell: 106 + 7 * (FABRIC[w.hooded.fabric] ?? 0) }) };
  if ((w.hood === "down" || (w.hooded && w.hood !== "up")) && !C.cut) C.hoods(() => edged(hoodDown(S, C, w.hooded ? { ...w, tone: w.hooded.tone } : w, runs, { ...(w.hooded?.matter || w.hooded?.tone.some((v, k) => v !== w.tone[k]) ? cloaks : cloth), ...(w.hooded && { lining: w.hooded.lining }), ground: o.toneAt, hem: C.hem(o.matter) }, !C.corded && w.hooded?.corded !== false), true));
  if (w.hood === "up" && !C.held) C.hoods(() => C.hooded(() => edged(hoodUp(S, C, w.hooded ? { ...w, ...w.hooded, trim: w.hooded.lining } : w, runs, { ...(cloaks ?? cloth), ground: o.toneAt, hem: C.hem(o.matter) }, !C.corded && w.hooded?.corded !== false), true)));
}

export function draped(S, C, w, o, hangs) {
  const { lo } = C, WAYS = { sari: [[[-0.13, 0.99, "front"], [-0.05, 1.12, "front"], [0.05, 1.28, "front"], [0.105, 1.38, "front"], [0.105, 1.385, "back"], [0.09, 1.25, "back"], [0.075, 1.05, "back"], [0.07, 0.9, "back"]], 0.075], toga: [[[-0.13, 0.95, "front"], [-0.04, 1.1, "front"], [0.06, 1.27, "front"], [0.11, 1.38, "front"], [0.11, 1.385, "back"], [0.06, 1.26, "back"], [-0.05, 1.1, "back"], [-0.13, 0.97, "back"]], 0.1], stole: [[[-0.085, 0.97, "front"], [-0.09, 1.2, "front"], [-0.085, 1.375, "front"], [-0.05, 1.4, "back"], [0.05, 1.4, "back"], [0.085, 1.375, "front"], [0.09, 1.2, "front"], [0.085, 0.97, "front"]], 0.042], shawl: [[[-0.02, 1.2, "front"], [-0.11, 1.33, "front"], [-0.13, 1.37, "back"], [-0.06, 1.3, "back"], [0.06, 1.3, "back"], [0.13, 1.37, "back"], [0.11, 1.33, "front"], [0.02, 1.2, "front"]], 0.075] }, [way, wide] = WAYS[w.drape], run = S.path(way, lo ? 0.04 : 0.016), M2 = lo ? 5 : 17, pts = [], by = [], ao = []; if (run.length < 3) return;
  
  const from = w.drape === "sari" ? run.findIndex((q) => q[0][2] < -0.03 && q[0][1] < 1.3) : -1; if (from > 0) { const [x0, y0, z0] = run[from][0]; let z = z0, i = run[from][2]; run.length = from + 1; for (let y = y0 - 0.02; y > 0.6; y -= lo ? 0.05 : 0.022) { const q = S.seen(x0, y, "back"); let out = q ? q[0][2] : z; if (q && y > 1) i = q[2];  for (const u of C.cut ? [0] : [-1, -0.5, 0, 0.5, 1]) { const x = x0 + u * wide, h = u && S.seen(x, y, "back"); if (h) out = Math.min(out, h[0][2]); for (const b of hangs.bells) if (y < b.y0 && y > b.y1) { const r = b.at(y, Math.atan2(x, -0.2)); out = Math.min(out, -Math.sqrt(Math.max(0, r * r - x * x))); } } z = Math.min(z + 0.003, out); run.push([[x0, y, z - 0.008], [0, 0, -1], y > 1 ? i :  hangs.bells.length && !C.cut ? null : hangs.by, null, null, true]); } }
  run.forEach((q, k) => { const a = run[Math.max(0, k - 1)], b = run[Math.min(run.length - 1, k + 1)], d = v3.norm(v3.sub(b[0], a[0])), x = v3.norm(v3.cross(d, q[1])), t = k / (run.length - 1), full = wide * (0.62 + 0.38 * Math.abs(2 * t - 1)); for (let c = 0; c < M2; c++) { const u = (c / (M2 - 1)) * 2 - 1, at = v3.add(q[0], v3.mul(x, u * full)), h = q[5] ? [at, q[1], q[2] ?? C.hangsBy(...at)] : S.onto(at, q[2]), f = Math.abs(Math.sin(u * 8 + 0.6 * Math.sin(t * 7))), rim = c === 0 || c === M2 - 1; pts.push(v3.add(h[0], v3.mul(h[1], (rim ? 0.001 : 0.005 + 0.011 * f) +  (C.cut || !(C.lod > 1) ? 0 : C.lod > 2 ? 0.009 : 0.005)))); by.push(h[2]); ao.push(rim ? 0.4 : 0.55 + 0.45 * f); } });
  S.net(pts, by, S.grid(run.length, M2), { ...o, tone: w.drapeTone ?? w.tone, ao, rows: M2, edge: pts.map((_, i) => (w.trim && (i % M2 < 2 || i % M2 > M2 - 3) ? 5 : 255)) });
}

;$run.rule=2;$module("avatar/sewn.js",$m,{});
