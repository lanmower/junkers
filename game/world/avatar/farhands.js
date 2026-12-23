import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./farhands.js";$run.rule=3;



import { BI } from "./person.js";
import { cross, dot, norm as unit, sub } from "../lib/vectors.mjs";
import { fewer } from "./fewer.js";
import { SAYS } from "./dressed.js";
import { body as SIZES } from "./sizes.js";

const FINEST = SIZES.findIndex((px) => px < 1e9) + 1; const OWN = 1400;
const MITTEN = 4, MOST = { 2: 400, 3: 88 }, SIDE = new Uint8Array(4096), THUMB = new Uint8Array(4096);
for (const [s, side] of [[1, "left"], [2, "right"]]) for (const f of ["Hand", "Thumb", "Index", "Middle", "Ring", "Little"]) for (const n of ["", "2", "3"]) { const b = BI[side + f + n]; if (b === undefined) continue; SIDE[b] = s; if (f === "Thumb") THUMB[b] = 1; }
const laps = (n, f, k = 16) => { for (let i = 0; i < n; i += k) f(i, Math.min(n, i + k)); }, add = (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];

const AT = [-0.02, 0.42, 0.8], RING = [[1, 0.94], [-1, 0.94], [-1, -0.94], [1, -0.94]];

function whose({ d, u, gloved }) { const on = new Uint8Array(u), its = new Uint8Array(u), thumb = new Uint8Array(u), arm = new Float32Array(u); laps(u, (i, e) => { for (let o = i * SAYS; i < e; i++, o += SAYS) { if (!(d[o + 28] & 1) && !gloved.has(i)) continue; let l = 0, r = 0, t = 0; for (let k = o + 19; k < o + 23; k++) { const w = d[k + 4], s = SIDE[d[k]]; if (s === 1) l += w; else if (s === 2) r += w; if (THUMB[d[k]]) t += w; } its[i] = 1; on[i] = l > 0.5 ? 1 : r > 0.5 ? 2 : 0; thumb[i] = t > 0.5 ? 1 : 0; arm[i] = 1 - Math.max(l, r); } }); return { on, its, thumb, arm }; }
export function handsOf(kept, F0, F, lod, at9, odd, cut, size, places) {
  const { d, gloved } = kept, plain = (i) => !(d[i * SAYS + 27] > 0 && d[i * SAYS + 27] < 107), { on, its, thumb, arm } = whose(kept);
  
  const pair = () => [new Set(), new Set()], own = [[], []], near = [[], []], rims = [[], []], wrist = pair(), arms = pair(), edges9 = pair(); laps(F0.length, (t, e) => { for (; t < e; t += 3) { const a = F0[t], b = F0[t + 1], z = F0[t + 2], s = on[a] || on[b] || on[z]; if (s === 0) continue; if (on[a] === s && on[b] === s && on[z] === s) (kept.hands > 0 && t >= kept.hands ? near : own)[s - 1].push(t); else if (its[a] && its[b] && its[z]) { const c = [a, b, z]; if (c.every(plain)) rims[s - 1].push(t); for (const i of c) (on[i] === s ? wrist : arms)[s - 1].add(i); for (let k = 0; k < 3; k++) { const i = c[k], j = c[(k + 1) % 3]; if ((on[i] === s) !== (on[j] === s)) edges9[s - 1].add(on[i] === s ? j + " " + i : i + " " + j); } } } }, 48);
  
  const bare = (t) => !gloved.has(F0[t]); for (let s = 0; s < 2; s++) { const b = near[s].some(bare), g = near[s].some((t) => !bare(t)); if (b || g) own[s] = near[s].concat(own[s].filter((t) => (bare(t) ? !b : !g || ![0, 1, 2].every((k) => kept.shells?.has(F0[t + k]))))); }
  const says = [], done = own.map((l, s) => l.length > 11 && (lod < MITTEN ? whole(kept, F0, l.concat(rims[s]), says, size === FINEST ? OWN : MOST[lod], at9, odd, rims[s], places) : mitten(d, F0, l, rims[s], thumb, arm, says))); const mean = (l, n = 1) => { const m = [0, 0, 0], w = 1 / (l.size ?? l.length * n); for (const t of l) for (let k = 0; k < n; k++) { const o = (n === 1 ? t : F0[t + k]) * SAYS; for (let j = 0; j < 3; j++) m[j] += d[o + j] * w; } return m; }, ends = own.map((l, s) => done[s] && wrist[s].size ? { o: mean(wrist[s]), n: unit(sub(mean(l, 3), mean(arms[s]))) } : null), past = (i, E) => dot(sub([d[i * SAYS], d[i * SAYS + 1], d[i * SAYS + 2]], E.o), E.n);
  
  const rings9 = [1, 2].map((s) => { const E = ends[s - 1]; if (!E) return []; const all = []; for (const key of edges9[s - 1]) { const [b, a] = key.split(" ").map(Number), sa = past(a, E), sb = past(b, E); all.push(sa > 0 && sb < 0 ? cut(d, b, a, -sb / (sa - sb), true) : d.slice((sa > 0 ? b : a) * SAYS, ((sa > 0 ? b : a) + 1) * SAYS)); } return all; }), ride = (r, s) => { let b = null, bd = 9; for (const q of rings9[s - 1]) { const x = sub(q, r), z = dot(x, x); if (z < bd) { bd = z; b = q; } } if (b) for (let k = 19; k < 27; k++) r[k] = b[k]; };
  
  const cutOff = (c, s) => { const E = ends[s - 1], p = []; for (let k = 0; k < 3; k++) { const i = c[k], j = c[(k + 1) % 3], row = (r) => d.slice(r * SAYS, (r + 1) * SAYS); if (E === null || on[i] !== s) { p.push(row(i)); } else if (past(i, E) <= 0) p.push(row(i)); const a = E !== null && on[i] === s ? i : j, b = a === i ? j : i; if (E !== null && (on[i] === s) !== (on[j] === s) && past(a, E) > 0) { const sa = past(a, E), sb = Math.min(0, past(b, E)); const r = cut(d, b, a, sa - sb > 0 ? -sb / (sa - sb) : 0, true); ride(r, s); p.push(r); } } for (let k = 1; k + 1 < p.length; k++) says.push(p[0], p[k], p[k + 1]); };
  const left = [], ids = []; laps(F.length, (t, e) => { for (; t < e; t += 3) { const s = on[F[t]] || on[F[t + 1]] || on[F[t + 2]], c = s > 0 && done[s - 1] && [F[t], F[t + 1], F[t + 2]]; if (c && c.every((i) => its[i])) { if (c.every((i) => on[i] === s)) continue; if (c.every(plain)) { cutOff(c, s); continue; } } left.push(F[t], F[t + 1], F[t + 2]); if (F.ids) ids.push(F.ids[t / 3]); } }, 48);
  const R = Uint32Array.from(left); if (F.ids) R.ids = Uint32Array.from(ids); return { F: R, says };
}

export const ofHand = (b) => SIDE[b] > 0;

export function handsNear(kept, F, ids, at, odd, dear) { whose(kept).on.forEach((s, i) => { if (s > 0) dear[i] = KEPT; }); return [F, ids]; }

const NETS = new WeakMap(); new Uint16Array(0).on = null;
export function handNet(B, L0) {
  let H = NETS.get(B); if (H !== undefined) return H; H = null; const o = (7 + 6 * new Uint32Array(L0, 0, 1)[0]) & ~3;
  if (o < L0.byteLength) { const n = B.bones.length / 4, T = B.twin, on = new Uint8Array(n); for (let i = 0; i < n; i++) { const w = [0, 0, 0]; for (let k = 4 * i; k < 4 * i + 4; k++) w[SIDE[B.bones[k]]] += B.w[k]; on[i] = w[1] > w[0] + w[2] ? 1 : w[2] > w[0] + w[1] ? 2 : 0; }
    const few = new Uint16Array(L0, o + 4, 3 * new Uint32Array(L0, o, 1)[0]), left = FINEST > 1 ? ownHand(B, on, few) : few, m = left.length; H = new Uint16Array(2 * m); H.set(left); for (let f = 0; f < m; f += 3) { H[m + f] = T[H[f]]; H[m + f + 1] = T[H[f + 2]]; H[m + f + 2] = T[H[f + 1]]; } H.on = on; }
  NETS.set(B, H); return H;
}

const endOf = (F) => { const n = new Map(); for (let f = 0; f < F.length; f += 3) for (let k = 0; k < 3; k++) { const a = F[f + k], b = F[f + ((k + 1) % 3)], e = Math.min(a, b) * 65536 + Math.max(a, b); n.set(e, !n.has(e)); } const P = new Set(); for (const [e, open] of n) if (open) P.add(Math.floor(e / 65536)).add(e % 65536); return P; };

function ownHand({ q, nq, shape: [, S] }, on, few) {
  const F = [], ends = endOf(few), to = new Map(), at = (i) => [S[3 * i], S[3 * i + 1], S[3 * i + 2]]; for (let o = 0; o < 4 * nq; o += 4) for (let k = 1; k < 3; k++) { const a = q[o], b = q[o + k], c = q[o + k + 1]; if (b !== c && on[a] === 1 && on[b] === 1 && on[c] === 1) F.push(a, b, c); }
  for (const i of endOf(F)) to.set(i, ends.has(i) ? i : [...ends].reduce((m, e) => { const x = sub(at(e), at(i)), y = sub(at(m), at(i)); return dot(x, x) < dot(y, y) ? e : m; }));
  const L = []; for (let f = 0; f < F.length; f += 3) { const [a, b, c] = [F[f], F[f + 1], F[f + 2]].map((i) => to.get(i) ?? i); if (a !== b && b !== c && c !== a) L.push(a, b, c); } return L;
}

const KEPT = 4096;
function fewest(F, faces, most, at, odd, ends) {
  let N = new Uint32Array(3 * faces.length); faces.forEach((t, k) => N.set(F.subarray(t, t + 3), 3 * k)); N.ids = Uint32Array.from(faces); if (faces.length <= most) return N;
  
  const of = Uint32Array.from(new Set(N)).sort(), to = new Map(); of.forEach((i, k) => to.set(i, k)); const P = new Float32Array(3 * of.length), dear = new Float32Array(of.length).fill(1); of.forEach((i, k) => P.set(at.subarray(3 * i, 3 * i + 3), 3 * k)); for (const t of faces) for (let c = t; c < t + 3; c++) if (ends(c)) dear[to.get(F[c])] = KEPT;
  const L = fewer(P, N.map((i) => to.get(i)), most, (a, b) => odd(of[a], of[b]), true, null, dear, null, false, N.ids, false, false, true); N = L.map((k) => of[k]); N.ids = L.ids; return N;
}

function whole(kept, F0, faces, says, most, at, odd, rim, places) {
  const { d } = kept, of = new Set(rim), N = fewest(F0, faces, most, at, odd, (c) => of.has(c - (c % 3))), G = N.slice(); G.ids = N.ids.map((c) => c / 3); const on = places?.(G), uvs = kept.uvs;
  for (let k = 0; k < N.length; k++) { const c = N.ids[(k / 3) | 0] + (k % 3), o = N[k] * SAYS, r = d.slice(o, o + SAYS); const [x, y] = on ? on.subarray(2 * k) : kept.flagged && N[k] === F0[c] ? uvs.subarray(2 * c) : []; if (x >= 0) { r[15] = x; r[16] = y; } says.push(r); } return true;
}
const near = (P, p, of) => { let b = of[0], bd = 9; for (const i of of) { const a = P[i], x = a[0] - p[0], y = a[1] - p[1], z = a[2] - p[2], q = x * x + y * y + z * z; if (q < bd) { bd = q; b = i; } } return b; };
function ring({ P, F, c, way, e1, e2, a0, a1, all, thumb, round9, its }, s) {
  const a = a0 + (a1 - a0) * s; let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const t of all) for (let k = 0; k < 3; k++) { const i = F[t + k], j = F[t + ((k + 1) % 3)], b = P[i][3], g = P[j][3]; if (b > a === g > a || (thumb[i] && thumb[j])) continue; const q = sub(add(P[i], sub(P[j], P[i]), (a - b) / (g - b)), c), x = dot(q, e1), y = dot(q, e2); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (x1 < x0) return null; const m = add(add(add(c, way, a), e1, (x0 + x1) / 2), e2, (y0 + y1) / 2), k = s < 0 ? 0.82 : 1, w = (k * (x1 - x0)) / 2, h = (k * (y1 - y0)) / 2; return RING.map(([x, y]) => { const p = add(add(m, e1, x * w), e2, y * h); return { p, n: unit(add(add([0, 0, 0], e1, x / (w || 1)), e2, y / (h || 1))), by: near(P, p, s < 0 ? round9 : its) }; });
}

function mitten(d, F, faces, rim, thumb, arm, says) {
  const P = [], collect = (l) => { const r = new Set(); for (const t of l) for (let k = t; k < t + 3; k++) r.add(F[k]); return [...r]; }, rows = collect(faces), edge = collect(rim), allRows = rows.concat(edge), its = rows.filter((i) => !thumb[i]); if (its.length < 8) return false; for (const i of allRows) P[i] = [d[i * SAYS], d[i * SAYS + 1], d[i * SAYS + 2], 0];
  
  const c = its.reduce((s, i) => add(s, P[i], 1 / its.length), [0, 0, 0]), M = [0, 0, 0, 0, 0, 0]; for (const i of its) { const q = sub(P[i], c); M[0] += q[0] * q[0]; M[1] += q[0] * q[1]; M[2] += q[0] * q[2]; M[3] += q[1] * q[1]; M[4] += q[1] * q[2]; M[5] += q[2] * q[2]; }
  const by = (v) => [M[0] * v[0] + M[1] * v[1] + M[2] * v[2], M[1] * v[0] + M[3] * v[1] + M[4] * v[2], M[2] * v[0] + M[4] * v[1] + M[5] * v[2]], most = (v, not) => { for (let k = 0; k < 40; k++) { v = by(v); if (not) v = add(v, not, -dot(v, not)); v = unit(v); } return v; };
  let way = most([0.6, 0.7, 0.4], null), lean = 0, all = 0; for (const i of its) { const q = dot(sub(P[i], c), way); lean += arm[i] * q; all += q * q; } if (!(all > 0)) return false; if (lean > 0) way = [-way[0], -way[1], -way[2]];
  const e1 = most(unit(cross(way, Math.abs(way[0]) < 0.8 ? [1, 0, 0] : [0, 1, 0])), way), e2 = cross(way, e1); let a0 = 9, a1 = -9; for (const i of allRows) P[i][3] = dot(sub(P[i], c), way); for (const i of its) { a0 = Math.min(a0, P[i][3]); a1 = Math.max(a1, P[i][3]); }
  const W = { P, F, c, way, e1, e2, a0, a1, all: faces.concat(rim), thumb, round9: its.concat(edge), its }, rings = AT.map((s) => ring(W, s) ?? ring(W, -s)); if (rings.some((r) => r === null)) return false;
  
  let round = 0; for (const t of faces) { const p = P[F[t]], x = cross(sub(P[F[t + 1]], p), sub(P[F[t + 2]], p)); for (let k = 0; k < 3; k++) { const o = F[t + k] * SAYS; round += x[0] * d[o + 3] + x[1] * d[o + 4] + x[2] * d[o + 5]; } }
  const face = (p, q, r) => { const o = near(P, add(add(add([0, 0, 0], p.p, 1 / 3), q.p, 1 / 3), r.p, 1 / 3), rows) * SAYS, x = cross(sub(q.p, p.p), sub(r.p, p.p)); for (const v of (dot(x, p.n) + dot(x, q.n) + dot(x, r.n)) * round < 0 ? [p, r, q] : [p, q, r]) { const s = d.slice(o, o + SAYS), b = v.by * SAYS; s.set(v.p, 0); s.set(v.n, 3); s[6] = 1; if (s[27] > 0 && s[27] < 107) s[15] = s[16] = s[27] = 0; for (let k = 19; k < 27; k++) s[k] = d[b + k]; says.push(s); } };
  for (let k = 0; k < 2; k++) for (let e = 0; e < 4; e++) { const A = rings[k], B = rings[k + 1], g = (e + 1) % 4; face(A[e], B[e], B[g]); face(A[e], B[g], A[g]); }
  const last = rings[2].map((v) => ({ ...v, n: unit(add(v.n, way, 1)) })), m = last.reduce((s, v) => add(s, v.p, 1 / 4), [0, 0, 0]), tip = { p: add(m, way, a1 - dot(sub(m, c), way)), n: way, by: 0 }; tip.by = near(P, tip.p, its); for (let e = 0; e < 4; e++) face(last[e], tip, last[(e + 1) % 4]);
  const root = rings[0].map((v) => ({ ...v, n: [-way[0], -way[1], -way[2]] })); face(root[0], root[1], root[2]); face(root[0], root[2], root[3]); return true;
}

;$run.rule=2;$module("avatar/farhands.js",$m,{});
