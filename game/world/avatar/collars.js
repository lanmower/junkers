import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./collars.js";$run.rule=3;


import { v3 } from "./person.js";
import { bent, clamp, encloses, mix, smooth } from "./forms.js";
import { frontAt, lineAt } from "./cuts.js";
import { both, edgeOf, roundHair } from "./sewn.js";
import { MID, frameAt } from "./tresses.js";
import { TAPE, TEETH, SIDE, SLIDER, toothed } from "./zipped.js";
const far = (a, b) => { const x = a[0] - b[0], y = a[1] - b[1], z = a[2] - b[2]; return Math.sqrt(x * x + y * y + z * z); }, shift = (p, d, k) => [p[0] + d[0] * k, p[1] + d[1] * k, p[2] + d[2] * k], DARK = (t) => t.map((v) => v * 0.55);

const outOf = (p) => v3.norm([p[0], 0, p[2] + 0.012]);

export function edgeRound(runs, held) {
  const necks = runs.filter((r) => r.kind === "neck" && r.pts.length > 5).sort((a, b) => (b.stood ?? 0) - (a.stood ?? 0) || b.pts.length - a.pts.length); if (!necks.length) return null;  let r = necks[0]; const pts = r.root ?? (r.shut || held ? r.pts : onceRound(necks.filter((q) => q.stood === r.stood))); if (pts !== r.pts) r = { ...r, pts, shut: r.shut || (!r.root &&  far(pts[0].p, pts.at(-1).p) < (runs.some((f) => f.kind === "front" && f.pts.length > 3) ? 0.03 : 0.07)) };
   if (!r.shut) for (const f of runs) if (f.kind === "front" && f.pts.length > 3) { const [a, b] = [f.pts[0], f.pts.at(-1)], [c, d] = [r.pts[0], r.pts.at(-1)]; if (Math.max(far(a.p, d.p), far(b.p, c.p)) < 0.03) r = { ...r, pts: [...r.pts, ...f.pts], shut: true }; else if (Math.max(far(a.p, c.p), far(b.p, d.p)) < 0.03) r = { ...r, pts: [...r.pts, ...f.pts.slice().reverse()], shut: true }; }
   const gone = (a, b) => [1, 2, 3, 4, 5].map((k) => { const q = between(a, b, k / 6); return { ...q, p: to(q.p, mix(around(a.p), around(b.p), k / 6)) }; }); if (!runs.some((f) => f.kind === "front")) { const a = r.pts.at(-1), b = r.pts[0]; if (r.shut) r = r.root ? { ...r, pts: r.pts.flatMap((q, k) => { const p = r.pts.at(k - 1); return far(p.p, q.p) > 0.02 ? [...gone(p, q), q] : [q]; }) } : r; else if ( !a.free && Math.min(a.p[2], b.p[2]) > 0.02 && far(a.p, b.p) < 0.1) r = { ...r, pts: [...r.pts, ...gone(a, b)], shut: true }; }
  if (r.shut) { let b = 0; r.pts.forEach((q, k) => { if (q.p[2] - 3 * Math.abs(q.p[0]) > r.pts[b].p[2] - 3 * Math.abs(r.pts[b].p[0])) b = k; }); const pts = [...r.pts.slice(b), ...r.pts.slice(0, b), r.pts[b]]; return { left: [], neck: pts[pts.length >> 2].p[0] > 0 ? pts : pts.reverse(), right: [], shut: true }; }
  const neck = r.pts[0].p[0] > r.pts.at(-1).p[0] ? r.pts : r.pts.slice().reverse(),  side = (q, up) => { let best = [], d = 0.06; for (const f of runs) if (f.kind === "front" && f.pts.length > 3) for (const first of [true, false]) { const e = far(f.pts.at(first ? 0 : -1).p, q.p); if (e < d) { d = e; best = first === up ? f.pts.slice().reverse() : f.pts; } } return best; };
  return { left: side(neck[0], true), neck, right: side(neck.at(-1), false), shut: false };
}

export function onceRound(runs) {
  const [first, ...left] = runs.slice().sort((a, b) => b.pts.length - a.pts.length); let line = first?.pts; if (!first || first.shut) return line;
  for (;;) { let best = null, d = 0.07; for (const r of left) if (!r.shut) for (const a of [0, -1]) for (const b of [0, -1]) { const e = far(line.at(a).p, r.pts.at(b).p); if (e < d) { d = e; best = [r, a, b]; } } if (!best) return line; const [r, a, b] = best, on = (a === 0) === (b === -1) ? r.pts : r.pts.slice().reverse(); left.splice(left.indexOf(r), 1); line = a === 0 ? [...on, ...line] : [...line, ...on]; }
}

function upTo(pts, d) { let k = pts.length - 1, s = 0; while (k > 0 && s < d) { s += far(pts[k].p, pts[k - 1].p); k--; } return pts.slice(Math.max(0, k)); }

export function evenly(pts, M, calm = 6, shut = false) {
  const out = along(pts, M, between); if (!(calm > 0)) return out;  const to = new Float64Array(9 * M), was = new Float64Array(9 * M), KEYS = ["p", "n", "in"], j0 = shut ? 0 : 1, j1 = shut ? M : M - 1,  goes = M < 30 ? Math.min(calm, calm * (0.014 / (out.slice(1).reduce((d, q, j) => d + far(q.p, out[j].p), 0) / (M - 1))) ** 2) : calm, turns = Math.ceil(goes), part = (0.5 * goes) / turns; for (let j = 0; j < M; j++) for (let g = 0; g < 3; g++) for (let e = 0; e < 3; e++) to[j * 9 + g * 3 + e] = out[j][KEYS[g]][e];
  for (let it = 0; it < turns; it++) { was.set(to); for (let j = j0; j < j1; j++) { const a = 9 * (j ? j - 1 : M - 2), b = 9 * (j < M - 1 ? j + 1 : 1), o = 9 * j; for (let e = 0; e < 9; e++) to[o + e] = mix(was[o + e], mix(was[a + e], was[b + e], 0.5), part); for (let g = o + 3; g < o + 9; g += 3) { const l = Math.hypot(to[g], to[g + 1], to[g + 2]) || 1; to[g] /= l; to[g + 1] /= l; to[g + 2] /= l; } } }
  for (let j = j0; j < j1; j++) for (let g = 0; g < 3; g++) { const o = j * 9 + g * 3; out[j][KEYS[g]] = [to[o], to[o + 1], to[o + 2]]; } return out;
}

function along(pts, M, make) { const len = [0]; for (let k = 1; k < pts.length; k++) len.push(len[k - 1] + far(pts[k].p, pts[k - 1].p)); let k = 0; return Array.from({ length: M }, (_, j) => { const s = (len.at(-1) * j) / (M - 1); while (k + 2 < pts.length && len[k + 1] < s) k++; return make(pts[k], pts[k + 1], clamp((s - len[k]) / (len[k + 1] - len[k] || 1))); }); }
const between = (a, b, u) => ({ ...(u < 0.5 ? a : b), p: v3.mix(a.p, b.p, u), n: v3.norm(v3.mix(a.n, b.n, u)), in: v3.norm(v3.mix(a.in, b.in, u)) }), place = (a, b, u) => v3.mix(a.p, b.p, u);

const led = (pts, lead) => { const M = pts.length, F = evenly(pts, 8 * M, 0), len = F.slice(1).reduce((s, q, k) => s + far(q.p, F[k].p), 0), a = clamp(lead / len, 0, 1 / (M - 1)); return pts.map((_, j) => F[Math.round((j === 0 ? 0 : j === M - 1 ? 1 : mix(a, 1 - a, (j - 1) / (M - 3))) * (8 * M - 1))]); };

function rimOf(face, k0, out, by, shut) { const M = face.length, K = face[0].length, at = (j, k, j2, k2) => ({ p: face[j][k], n: out(j, k), in: v3.norm(v3.sub(face[j2][k2], face[j][k])), i: by(j, k), free: true, j, row: k, foot: face[j][1] }), top = face.map((_, j) => at(j, K - 1, j, K - 2)); if (shut) return top; const up = [], down = []; for (let k = k0; k < K - 1; k++) { up.push(at(0, k, 1, k)); down.unshift(at(M - 1, k, M - 2, k)); } return [...up, ...top, ...down]; }

const offOf = (p, lines) => { let m = 9; for (const e of lines) for (let i = 1; i < e.length; i++) { const a = e[i - 1], d = v3.sub(e[i], a), u = clamp(v3.dot(v3.sub(p, a), d) / (v3.dot(d, d) || 1)), q = far(p, shift(a, d, u)); if (q < m) m = q; } return m; };

const hems = (face, r, shut) => { const L = [...(shut ? [] : [face[0], face.at(-1)]), face.map((l) => l[r])]; return face.map((l) => l.map((p) => offOf(p, L))); };

const framed = (face, w, shut) => { const M = face.length, K = face[0].length, rim = [face.map((l) => l[K - 1])], ends = shut ? [] : [face[0], face[M - 1]]; return face.map((l, j) => { const to = [0]; for (let k = K - 1; k > 0; k--) to.unshift(to[0] + far(l[k], l[k - 1])); return l.map((p, k) => { if (k === K - 1 || (!shut && (j === 0 || j === M - 1))) return 0; const d = Math.min(to[k], k > 2 ? offOf(p, rim) : 9, offOf(p, ends)); return k === K - 2 && Math.abs(d - w) < 0.15 * w ? w : d; }); }); };

const folded = (face, fold, row, w) => { const A = [face.map((l) => l[fold])], B = [face.map((l) => l[row])]; return face.map((l) => l.map((p, k) => (k === row ? w : k > row ? w + offOf(p, B) : Math.min(k > fold ? 0.9 * w : 9, offOf(p, A))))); };

const looksIn = (face, j, k, n) => v3.dot(v3.cross(v3.sub(face[j + 1][k], face[j][k]), v3.sub(face[j + 1][k + 1], face[j][k])), n) < 0;

function facing(face, j, k, way, shut) { const M = face.length, l = face[j], n = v3.norm(v3.cross(v3.sub(face[j < M - 1 ? j + 1 : shut ? 1 : j][k], face[j ? j - 1 : shut ? M - 2 : 0][k]), v3.sub(l[Math.min(l.length - 1, k + 1)], l[Math.max(0, k - 1)]))); return v3.dot(n, way) < 0 ? v3.mul(n, -1) : n; }

export function sheet(S, face, by, ways, t, o) {
   const raw = face.map((l, j) => l.map((p, k) => facing(face, j, k, [0, 0, 0], o.shut))), most = raw.reduce((s, l, j) => l.reduce((s, n, k) => s + v3.dot(n, v3.norm(typeof ways[j][0] === "number" ? ways[j] : ways[j][k])), s), 0), M = face.length, K = face[0].length, N = most < 0 ? raw.map((l) => l.map((n) => v3.mul(n, -1))) : raw, thick = typeof t === "function" ? t : () => t;
  const R = 2 * K + 1, pts = [], on = [], ao = [], tones = [], edge = [], own = (j, k) => (Array.isArray(by[j]) ? by[j][k] : by[j]), hem = o.hem ?? 0.016, lining = o.lining ?? DARK(o.tone);
  
  const off = hems(face, K - 1, o.shut);  for (const m of o.seams ?? []) for (let k = 0; k < K; k++) for (const e of [-1, 0, 1]) off[m + e][k] = Math.min(off[m + e][k], o.stitch - 0.006 + far(face[m + e][k], face[m][k]));
  const line = (j, close) => { const T = thick(j), rim = v3.norm(v3.sub(face[j][K - 1], face[j][K - 2]));
    for (let r = 0; r < R; r++) { const k = r < K ? r : r === K ? K - 1 : R - 1 - r, inner = r > K, free = k === K - 1, n = N[j][k]; let p = r === K ? shift(shift(face[j][k], n, -T / 2), rim, T * 0.35) : shift(face[j][k], n, inner ? -T : 0); if (r === R - 1 && o.sinks) p = o.sinks(j, p); if (close) p = shift(shift(face[j][k], n, -T / 2), close, T * 0.35);
      pts.push(p); on.push(own(j, k)); ao.push(inner ? (o.deep ?? 0.8) : o.shade ? o.shade(j, k) : 1); tones.push(inner && !(free && close) ? lining : o.tones ? o.tones(k) : o.tone); edge.push(inner || !(o.stitch > 0) ? 255 : clamp(Math.round((off[j][k] * hem * 2550) / o.stitch), 1, 255)); } };
  const end = (j, i) => v3.norm(v3.sub(face[j][K >> 1], face[i][K >> 1])); if (!o.shut) line(0, end(0, 1)); for (let j = 0; j < M; j++) line(j); if (!o.shut) line(M - 1, end(M - 1, M - 2));
   const idx = S.grid(pts.length / R, R); for (let f = 0; f < idx.length; f += 6) if ((f / 6) % (R - 1) > K) { const [p, q, r, , , s] = idx.slice(f, f + 6); idx.splice(f, 6, p, q, s, q, r, s); }
   if (o.mitred) { const at = (R - 1 + K - 2) * 6, [p, q, r, , , s] = idx.slice(at, at + 6); idx.splice(at, 6, p, q, s, q, r, s); }
  S.net(pts, on, o.filled ? idx.filter((_, f) => Math.floor(f / 6) % (R - 1) < R - 1 - o.filled) : idx, { ...o, ao, tones, edge, rows: R, across: R, shut: !!o.shut, flip: looksIn(face, (M - 1) >> 1, K - 2, N[(M - 1) >> 1][K - 2]) });
  return rimOf(face, 1, (j, k) => N[j][k], own, o.shut);
}

const AXIS = -0.008, around = (p) => Math.hypot(p[0], p[2] - AXIS), to = (p, d) => { const l = around(p) || 1; return [(p[0] * d) / l, p[1], AXIS + ((p[2] - AXIS) * d) / l]; };
function necked(C) { const NB = C.beside(), L = [], stood = (C.ringed ??= []).slice(); for (let i = 0; i < C.NP; i++) if (NB.n[i]) { const p = [0, 1, 2].map((k) => C.worn(i, k)), d = around(p); if (p[1] > 1.38 && p[1] < 1.53 && d < 0.085) L.push([p[1], Math.atan2(p[0], p[2] - AXIS), d]); } return (p) => { const a = Math.atan2(p[0], p[2] - AXIS); let m = 0, w = 0; for (const [y, b, d] of L) { const u = ((y - p[1]) / 0.012) ** 2; if (u >= 12) continue; const e = Math.abs(((a - b + 9.42478) % 6.28319) - 3.14159), g = u + (e / 0.4) ** 2; if (g < 12) { const k = Math.exp(-g); m += d * k; w += k; } }  let out = w ? m / w : 0; for (const [y, b, d] of stood) if (Math.abs(y - p[1]) < 0.01 && Math.abs(((a - b + 9.42478) % 6.28319) - 3.14159) < 0.12) out = Math.max(out, d); return out; }; }

const stood = (C, lines) => { for (const l of lines) for (const p of l) C.ringed.push([p[1], Math.atan2(p[0], p[2] - AXIS), around(p)]); };

const walls = (o, q, h, hug, gap = 0.005) => { const p = shift(q.p, [0, 1, 0], h), r = around(p), n = o.N(p) + gap; return to(p, Math.max(n, mix(r, Math.min(r, n), hug))); };

function stands(S, C, E, { high: most, leans: out9, hug: drawn, t, from = 0, hair = null, opens = null }, o) {
   let low = 1;  const worn9 = !!C.scarved, high = (c, q) => most(c, q) * (worn9 ? 0.75 : 1) * low, leans = (c, r) => out9(c, r) * (worn9 ? 0.2 : 1), hug = worn9 ? Math.max(0.5, drawn) : drawn;
  
  
  
  const step = o.few ? 2 : 1, M = 32 / step + 1, K = 6 / step, whole = E.shut ? E.neck : [...upTo(E.left, 0.014), ...E.neck.slice(1, -1), ...upTo(E.right.slice().reverse(), 0.014).reverse()], about = (q) => q.p[1] > from || q.p[2] < -0.01, edge = whole.slice(whole.findIndex(about), whole.length - whole.slice().reverse().findIndex(about));  if (edge.length < 2) return null; const L = evenly(edge, M, 6),  F = evenly(edge, M, 0), c = (j) => 1 - Math.abs((2 * j) / (M - 1) - 1), up = (k) => (k - 1) / (K - 2),  round = E.shut && !C.held, from9 = (q, j, k) => (round ? { ...q, p: v3.mix(F[j].p, q.p, smooth(0, 0.7, up(k))) } : q);
  for (const q of E.neck) if (from === 0 || edge.includes(q)) o.on.add(q);
  const place = (q, j, k, more = 0) => { const r = up(k), p = opens && !worn9 ? opens(q, c(j), j < M / 2 ? 1 : -1, r * low) : walls(o, q, high(c(j), q) * r, hug * r), at = shift(p, outOf(p), 0.003 + leans(c(j), r) + more); if (low === 1) return at;  const n = o.N(at) + 0.004; return to(at, Math.max(n, mix(around(at), n, smooth(0, 0.8, r) * smooth(0.15, 0.5, c(j))))); }, rides = () => L.map((q, j) => Array.from({ length: K }, (_, k) => (k && hair ? C.nape(place(from9(q, j, k), j, k), q.i.b ? q.i : q.i.i ?? q.i, 0.3 * smooth(0.1, 0.8, up(k))) : q.i)));
  let by = rides(); const goes = hair ? roundHair(hair, M, K - 1, c, () => { by = rides(); return L.map((q, j) => by[j].slice(1).map((b, k) => { const p = [0, 0, 0]; C.putBy(place(from9(q, j, k + 1), j, k + 1), b, p); return p; })); }, (h) => (low = h)) : null;
   const sunk = (f) => { const p = shift(f.p, f.in,  o.few ? (round ? 0.009 : 0.012) : 0.0035), i = f.i.i ?? f.i, h =  i >= 0 ? S.onto(p, i) : [p, f.n]; return shift(h[0], h[1], round ? (o.few ? -0.008 : -0.005) : -0.0015); };
  const face = L.map((q, j) => Array.from({ length: K }, (_, k) => (k ? place(from9(q, j, k), j, k, goes ? goes[j * (K - 1) + k - 1] : 0) : sunk(F[j]))));
  stood(C, face.map((l) => l.slice(1)));  const necks = C.necks9; if (goes && low === 1) C.necks9 = null; const rim = sheet(S, face, by, L.map((q) => outOf(q.p)), o.few ? 0.004 : t, { ...o, mitred: !C.held, ...(o.few || C.held || !C.onFace ? null : {  sinks: (j, p) => { const f = F[j], i = f.i.i ?? f.i, w = smooth(0.14, 0.4, c(j)); if (!(i >= 0 && w > 0)) return p; const [q, n] = C.onFace(f.p, i, 0); return v3.mix(p, shift(shift(q, n, -0.002), f.in, 0.002), w); } }) }); C.necks9 = necks; return rim;
}

function clears(face, G, gap) { const M = face.length, K = face[0].length; for (let k = 3; k < K; k++) for (let j = 0; j < M; j++) for (const [e, f] of [[j + 1, k], [j, k + 1], [j + 1, k + 1]]) { if (e >= M || f >= K) continue; const m = v3.mix(face[j][k], face[e][f], 0.5), h = G(m), d = gap - v3.dot(v3.sub(m, h[0]), h[1]); if (d > 0 && d < 0.02) { face[j][k] = shift(face[j][k], h[1], d); face[e][f] = shift(face[e][f], h[1], d); } } }

function tops(face, o) { const C = o.C, NB = C.beside(), W = []; for (let i = 0; i < C.NP; i++) if (NB.n[i] && C.armW[i] < 0.5) { const w = [0, 1, 2].map((e) => C.worn(i, e)); if (w[1] > 1.25 && w[1] < 1.5) W.push(w); } let N = face.map((l) => l.map((p, k) => (k < 3 ? null : o.G(p)[1]))); for (let it = 0; it < 3; it++) N = N.map((l, j) => l.map((n, k) => (n === null ? n : v3.norm(v3.add(v3.mul(n, 2), v3.add(N[Math.max(0, j - 1)][k], N[Math.min(N.length - 1, j + 1)][k]))))));
  const up = face.map((l, j) => l.map((p, k) => (k < 3 ? 0 : W.reduce((m, w) => { const d = v3.sub(w, p), a = v3.dot(d, N[j][k]), r = v3.dot(d, d) - a * a; return r < 0.0004 && Math.abs(a) < 0.03 ? Math.max(m, a + 0.004 - r * 4) : m; }, 0))));
   for (let it = 0; it < 12; it++) for (let j = 0; j < face.length; j++) for (let k = 3; k < face[j].length; k++) for (const [e, f] of [[j + 1, k], [j - 1, k], [j, k + 1], [j, k - 1]]) if (up[e]?.[f] > 0) up[j][k] = Math.max(up[j][k], up[e][f] - 0.25 * far(face[j][k], face[e][f]));
  face.forEach((l, j) => { for (let k = 3; k < l.length; k++) l[k] = shift(l[k], N[j][k], up[j][k]); }); }

function covers(face, o) { const { C } = o, M = face.length, K = face[0].length, k0 = o.from ?? 3, L = [face.map((l) => l[K - 1])], lo = [9, 9, 9], hi = [-9, -9, -9], deep = new Float32Array(C.NP); for (const l of face) for (let k = k0; k < K; k++) for (let e = 0; e < 3; e++) { lo[e] = Math.min(lo[e], l[k][e] - 0.012); hi[e] = Math.max(hi[e], l[k][e] + 0.012); }
  for (let i = 0; i < C.NP; i++) { const p = [0, 0, 0]; let e = 0; for (; e < 3; e++) if ((p[e] = C.worn(i, e)) < lo[e] || p[e] > hi[e]) break; if (e < 3) continue; let b = o.laps ? 0.003 : 0.0009, on = 0; for (let j = 0; j < M; j++) for (let k = k0; k < K; k++) { const q = face[j][k], d = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 + (q[2] - p[2]) ** 2; if (d < b) { b = d; on = k === K - 1 ? -1 : !o.laps && (k === k0 || (!o.shut && (j === 0 || j === M - 1))) ? 0 : 1; } } if (on) { let q = null, m = 9; for (const g of o.edge) { const d = far(g.p, p); if (d < m) { m = d; q = g; } } deep[i] = Math.min(0.02 + on * offOf(p, L), v3.dot(v3.sub(p, q.p), q.in) + (o.laps ?? -0.01)); } }
  C.hides(new Uint8Array(C.NP), deep); }


function studded(S, face, by, under, off, o) {
  const e = 0.0135, h = e * 0.87, metal = { tone: o.studs, matter: o.C.M.metal, flag: 0 }; for (let j = 0; j + 1 < face.length; j++) for (let k = o.from ?? 3; k + 1 < face[0].length; k++) for (const T of [[[j, k], [j + 1, k], [j, k + 1]], [[j + 1, k], [j + 1, k + 1], [j, k + 1]]]) {
    const [a, b, c] = T.map(([m, n]) => face[m][n]), all = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); if (Math.abs(all) < 1e-9 || a[2] < 0) continue; const xs = [a, b, c].map((p) => Math.abs(p[0])), ys = [a[1], b[1], c[1]], s = a[0] < 0 ? -1 : 1;
    for (let r = Math.ceil(Math.min(...ys) / h); r * h < Math.max(...ys); r++) for (let i = Math.ceil(Math.min(...xs) / e - 0.5 * (r & 1)); (i + 0.5 * (r & 1)) * e < Math.max(...xs); i++) { const x = s * (i + 0.5 * (r & 1)) * e, y = r * h, v = ((x - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (y - a[1])) / all, w = ((b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1])) / all, u = 1 - v - w; if (u < 0 || v < 0 || w < 0) continue;
      const mix3 = (f) => [0, 1, 2].map((q) => u * f(T[0])[q] + v * f(T[1])[q] + w * f(T[2])[q]), n = v3.norm(mix3(([m, l]) => facing(face, m, l, under[m][1]))); if (n[2] < 0.45 || u * off[T[0][0]][T[0][1]] + v * off[T[1][0]][T[1][1]] + w * off[T[2][0]][T[2][1]] < 0.006) continue; S.dome([shift(mix3(([m, l]) => face[m][l]), n, 0.0005), n, Array.isArray(by[j]) ? by[j][k] : by[j]], 0.0038, 0.0036, metal); } }
}
function lies(S, face, by, under, t, o) {
   if (!(o.C?.lod > 2) || o.C.held) clears(face, o.G, 0.0022); if (o.atop && !o.few) tops(face, o); if (o.C && !o.C.held && !o.few) covers(face, o); const thick = typeof t === "function" ? t : () => t, M = face.length, K = face[0].length,  R = K + (o.few ? 1 : 3), pts = [], on = [], ao = [], tones = [], edge = [],  ways = [], hem = o.hem ?? 0.016, off = o.fold ? folded(face, o.fold, o.row, o.stitch) : framed(face, o.stitch, o.shut || o.ribs);  if (o.rolls && !o.fold) face.forEach((l, j) => { const r = (o.from ?? 3); for (const way of [1, -1]) for (let k = r, d = 0; k >= 0 && k < K; k += way) { off[j][k] = Math.min(off[j][k], d); if (l[k + way]) d =  way > 0 && k === r && !o.few ? o.stitch : d + 2 * far(l[k], l[k + way]); } });
  const line = (j, close) => { const t = thick(j), l = face[j], [at, up, rides] = under[j], below = o.ground(under[j]), own = below === null,  side = o.brim ?? o.tone, rim = v3.norm(v3.sub(l[K - 1], l[K - 2])), out = v3.norm(v3.sub(rim, v3.mul(up, v3.dot(rim, up))));
    for (let k = 0; k < K; k++) { pts.push(close ? shift(shift(l[k], close, t * 0.3), up, -t * 0.55) : l[k]); on.push(Array.isArray(by[j]) ? by[j][k] : by[j]); ao.push(o.shade ? o.shade(k, j) : 1); tones.push(k < (o.fold ?? 0) ? o.lining : o.tone); edge.push( o.ribs ? Math.round(clamp(0.022 - 0.25 * off[j][k], 0.006, 0.022) * 2550) : o.stitch > 0 ? clamp(Math.round((off[j][k] * hem * 2550) / o.stitch), 1, 255) : 255); }
    const c = close ? shift([0, 0, 0], close, t * 0.5) : [0, 0, 0], foot = v3.add(shift(at, up, own && !o.C.held ? t * 0.5 : 0.0006), c); for (const [p, sh, tone] of [[v3.add(v3.mix(shift(l[K - 1], rim, t * 0.3), foot, 0.4), c), 0.8, side], [own ? shift(foot, out, -0.003) : foot, 0.3, below ?? side], [shift(foot, out, own ? -0.004 : !o.shut && (j === 0 || j === M - 1) ? 0.0008 : 0.0045), own ? 0.3 : 0.95, below ?? side]].filter((_, r) => !o.few || r === 1)) { pts.push(p); on.push(rides); ao.push(sh); tones.push(tone); edge.push(255); if (sh !== 0.8) ways[pts.length - 1] = up; } };
  const end = (j, i) => v3.norm(v3.sub(face[j][K - 2], face[i][K - 2])); if (!o.shut) line(0, end(0, 1)); for (let j = 0; j < M; j++) line(j); if (!o.shut) line(M - 1, end(M - 1, M - 2));
   const far9 = [0]; for (let j = 1; j < M; j++) far9.push(far9[j - 1] + far(face[j][K - 1], face[j - 1][K - 1])); const fold = o.fold ?? 0, flat = (o.fold || o.print || o.cell > 106) && pts.map((_, v) => { const r = v % R, j = clamp(Math.floor(v / R) - (o.shut ? 0 : 1), 0, M - 1); let y = 0; for (let k = Math.min(r, K - 1); k > fold; k--) y += far(face[j][k], face[j][k - 1]); for (let k = r; k < fold; k++) y -= far(face[j][k], face[j][k + 1]); return  o.upright ? [y, far9[j]] : [far9[j], y]; });
   const far3 = o.C?.lod > 2, row3 = [...((o.from ?? 3) > 1 ? [0] : []), o.from ?? 3, ...(o.trim ? [K - 2] : o.rolls && !o.fold ? [off[M >> 1].reduce((m, d, k, l) => (k > (o.from ?? 3) && k < K - 1 && d > l[m] ? k : m), K - 2)] : []), K - 1], step3 = M > 7 ? 2 : 1, lines3 = Array.from({ length: Math.floor((M - 1) / step3) + 1 }, (_, i) => i * step3 + (o.shut ? 0 : 1));
  const idx = far3 ? S.grid(lines3.length, row3.length).map((v) => lines3[Math.floor(v / row3.length)] * R + row3[v % row3.length]) : S.grid(pts.length / R, R); if (!far3 && !o.fold && !o.shut) {  const at = (2 * (R - 1) + K - 3) * 6, [p, q, r, , , s] = idx.slice(at, at + 6); idx.splice(at, 6, p, q, s, q, r, s); }
  const how = { ...o, signs: true, ao, tones, edge, out: ways, rows: flat ? undefined : R, across: R, strip: flat || undefined, shut: !!o.shut, flip: looksIn(face, (M - 1) >> 1, K - 2, under[(M - 1) >> 1][1]) };
   if (o.trim) { const row = (v) => v % R, at = (v) => clamp(Math.floor(v / R) - (o.shut ? 0 : 1), 0, M - 1), rim = [(v) => row(v) >= K - 2, (v) => row(v) >= (o.from ?? 3) && at(v) >= M - 2, (v) => row(v) >= (o.from ?? 3) && !o.upright && at(v) <= 1, (v) => row(v) >= K || off[at(v)][row(v)] < o.stitch * 1.02], parts = [[], []]; for (let f = 0; f < idx.length; f += 3) parts[+rim.some((is) => [0, 1, 2].every((e) => row(idx[f + e]) <= K && is(idx[f + e])))].push(idx[f], idx[f + 1], idx[f + 2]); S.net(pts, on, parts[0], how); S.net(pts, on, parts[1], { ...how, print: 0, tone2: o.trim, tones: tones.map(() => o.trim) }); } else S.net(pts, on, idx, how);
  if (o.studs && !o.few) studded(S, face, by, under, off, o);
  o.raises([...under.map((u) => ({ on: u[3] })), ...(o.also ?? [])], thick(M >> 1));
  return rimOf(face, o.from ?? 3, (j, k) => facing(face, j, k, under[j][1]), (j, k) => (Array.isArray(by[j]) ? by[j][k] : by[j]), o.shut);
}


export function ground(S, C, arm = 0.5, low = 1) {
  const NB = C.beside(), L = [], Y = [], CM = 0.01; let y0 = 9, y1 = -9; for (let i = 0; i < C.NP; i++) if (NB.n[i] && C.armW[i] < arm) { const y = C.worn(i, 1); if (y > Math.min(1, low) && y < 1.5) { L.push(i); Y.push(y); if (y < y0) y0 = y; if (y > y1) y1 = y; } }
  const R = L.length ? Math.floor((y1 - y0) / CM) + 1 : 0, first = new Int32Array(R + 1), at = new Int32Array(L.length), row = (y) => Math.min(R - 1, Math.max(0, Math.floor((y - y0) / CM))), W = new Float64Array(4 * L.length).fill(NaN); for (const y of Y) first[row(y) + 1]++; for (let r = 0; r < R; r++) first[r + 1] += first[r]; { const n = first.slice(); L.forEach((i, k) => { at[n[row(Y[k])]++] = i; }); }
  let b = L[0], bd = 9, last = 0; const look = (p, k, end) => { for (let o = 4 * k; k < end; k++, o += 4) { const i = at[k], h = C.over[i]; if (h !== W[o + 3]) { W[o + 3] = h; for (let e = 0; e < 3; e++) W[o + e] = C.worn(i, e); } const x = p[0] - W[o], y = p[1] - W[o + 1], z = p[2] - W[o + 2], d = x * x + y * y + z * z; if (d < bd || (d === bd && i < b)) { bd = d; b = i; last = k; } } };
  return Object.assign((p) => { const r0 = row(p[1]); b = L[0]; bd = 9; if (R) look(p, last, last + 1); for (let d = 0; d < R; d++) { const off = (d - 1) * CM - 0.02; if (off > 0 && off * off > bd) break; if (r0 - d >= 0) look(p, first[r0 - d], first[r0 - d + 1]); if (d && r0 + d < R) look(p, first[r0 + d], first[r0 + d + 1]); } return S.onto(p, b); }, { held: C.held });
}

function even(G, under, pinned, it = 3,  shut = false) { const M = under.length; for (let n = 0; n < it; n++) under = under.map((h, j) => ((!shut && (j === 0 || j === M - 1)) || pinned(j) ? h : G(shift(v3.mix(h[0], v3.mix(under[j ? j - 1 : M - 2][0], under[j < M - 1 ? j + 1 : 1][0], 0.5), 0.5), h[1], 0.004)))); return under; }

function taut(R, shut) { const M = R.length, at = (j) => (shut ? R[((j % (M - 1)) + M - 1) % (M - 1)] : R[clamp(j, 0, M - 1)]), out = R.map((_, j) => { let n = [0, 0, 0]; for (let k = -5; k < 6; k++) n = v3.add(n, at(j + k)[1]); return v3.norm(n); });
  return R.map((h, j) => { let m = 0.0005, q = h; for (let a = 1; a < 12; a++) for (let b = 1; b < 12; b++) { if (!shut && (j < a || j + b >= M)) continue; const x = at(j - a), y = at(j + b), u = a / (a + b), p = v3.mix(x[0], y[0], u), e = v3.dot(v3.sub(p, h[0]), out[j]); if (e > m && far(x[0], y[0]) < 0.18) { m = e; q = [p, v3.norm(v3.mix(x[1], y[1], u)), both(h[2], both(x[2], y[2], u), smooth(0.008, 0.03, e)), []]; } } return q; }); }

const over = (G, q, d) => G(shift(shift(q.p, q.in, d), q.n, d * 0.35));

const ahead = (G, x, y, z, s = 1) => { let h = null; for (let n = 0; n < 4; n++) { h = G([x, y, z]); const on = ((h[0][0] - x) * h[1][0] + (h[0][1] - y) * h[1][1] + (h[0][2] - z) * h[1][2]) / (s * Math.max(0.3, s * h[1][2])); if (!G.held && Math.abs(on) < 0.0003) break; z += on; } return h; };

const farOff = (C) => (C.lod > 2 ? 0.009 : C.lod > 1 ? 0.005 : 0);

function turned(S, L0, { stand, falls, tip, t: near9, ends: puffs = 0, mids: at9, hug = 0, roll = 0.004, swell = 0, pulled = false }, o) {
  const most = near9 + farOff(o.C), mids = at9 ?? (o.few ? [0.35, 0.7] :  o.rolls ? [0.05, 0.06, 0.3, 0.6, 0.7] : [0.3, 0.6, 0.7]);
  const L = led(L0, Math.max(0.005, o.stitch)), M = L.length, D = [0]; for (let j = 1; j < M; j++) D.push(D[j - 1] + far(L[j].p, L[j - 1].p)); const c = (j) => 1 - Math.abs((2 * D[j]) / D[M - 1] - 1), from = (j) => Math.min(D[j], D[M - 1] - D[j]), U = [0, 1, 0], ends = tip ? [tip(1), tip(-1)] : [], end = (j) => ends[j < M / 2 ? 0 : 1], past = (j) => Math.min(j, M - 1 - j),  full = (j) => (puffs ? Math.max(0.2, round1(from(j) + 0.001, puffs)) : 1), thick = (j) => most * full(j);
  
  const free = L.map((q, j) => over(o.G, q, falls(c(j), from(j), q))), half = L.findIndex((_, j) => c(j) >= 0.5), straight = (j) => { const g = end(j), h = free[j < M / 2 ? half : M - 1 - half], a = clamp(o.stitch / (far(g[0], h[0]) || 1), 0, 0.5), u = mix(a, 1, clamp((from(j) - from(1)) / (from(half) - from(1)))); return o.G(shift(v3.mix(g[0], h[0], u), v3.norm(v3.mix(g[1], h[1], u)), 0.02)); };
  const lain = even(o.G, free.map((d, j) => (!end(j) || past(j) >= half ? d : past(j) ? straight(j) : end(j))), (j) => end(j) && past(j) === 1, o.calm ?? 4, o.shut), under = pulled ? taut(lain, o.shut) : lain, also = [],  rides = L.map((q) => [q.i, q.i, q.i, q.i]);
  const face = L.map((q, j) => { const t = thick(j), h = stand(c(j), from(j), q), O = v3.norm(v3.add(outOf(q.p), v3.mul(q.in, 0.6))), e = under[j], top = shift(hug ? walls(o, q, h, hug * smooth(0, 0.02, h)) : shift(q.p, U, h), outOf(q.p), 0.0015), bend = shift(shift(top, O, roll * full(j)), U, -0.0008), mid = (u, w) => { const a = o.G(v3.mix(q.p, e[0], u)); rides[j].push(a[2]); const b = v3.mix(bend, shift(e[0], e[1], t), u), d = v3.dot(v3.sub(b, a[0]), a[1]); also.push({ on: a[3], by: Math.min(0.009, Math.max(d, t) + w) }); return shift(b, a[1], Math.max(0, t + 0.001 - d) + w +  4 * u * (1 - u) * swell * full(j)); };
    
    
    const inside = o.ribs && !o.C.held ? shift(q.p, q.in, -t * 0.5) : v3.mix(shift(shift(q.p, q.in, 0.003), q.n, -0.003), shift(shift(q.p, U, -0.007), outOf(q.p), -clamp(around(q.p) - o.N(q.p) - 0.002, 0.002, 0.008)), smooth(0.1, 0.35, c(j)));
    return [inside, shift(top, O, -0.001), shift(top, U, 0.0015), bend, ...mids.map((u, k) => {  const in9 = mids.length - 1 - k; const W = far(bend, e[0]), hem = clamp(1 - o.stitch / W, 0.3, 0.92), past = clamp(1 - (o.stitch + 0.006) / W, 0.6 * hem, 0.93 * hem); return mid(u < 0.1 ? Math.min(u * 4, (0.5 * o.stitch + (u > 0.05 ? 0.006 : 0)) / W) : in9 === 0 ? hem : in9 === 1 && !o.few ? past : u * Math.min(1, past / 0.6), 0.0022 - 0.0017 * u); }), shift(e[0], e[1], t)]; });
   if (stand(0, 0, L[0]) > 0.005) for (const g of [L.slice(0, 5), L.slice(-5)]) sheet(S, g.map((q, j) => { const i = g[0] === L[0] ? j : M - 5 + j, h = stand(c(i), from(i), q) - mix(0.002, -0.0025, smooth(0.005, 0.001, from(i))); return [shift(q.p, q.n, -0.001), ...[0.5, 1].map((u) => shift(walls(o, q, h * u, hug * u, 0.004), outOf(q.p), mix(0.0015, 0.003 + 0.002 * u, smooth(0.014, 0.005, from(i)))))]; }), g.map((q) => q.i), g.map((q) => outOf(q.p)), 0.002, { ...o, stitch: 0 });
  
  if (!o.few && o.stitch) for (const [a, b, c] of [[0, 1, 2], [M - 1, M - 2, M - 3]]) face[b] = face[b].map((p, k) => { const l = far(p, face[a][k]); return k < 1 || l < 1e-4 ? p : l > o.stitch ? v3.mix(face[a][k], p, o.stitch / l) : v3.mix(p, face[c][k], clamp((o.stitch - l) / (far(p, face[c][k]) || 1), 0, 0.8)); });
  stood(o.C, face.map((l) => l.slice(1, 5)));  let on = rides.map((r, j) => [...r, under[j][2]]); for (let n = 0; n < 4; n++) on = on.map((r, j) => r.map((q, k) => (j && j < M - 1 && !(pulled && (k < 4 || n > 0)) ? both(q, both(on[j - 1][k], on[j + 1][k], 0.5), 0.5) : q))); return lies(S, face, on, under.map((u, j) => [u[0], u[1], on[j].at(-1), u[3]]), thick, { ...o, also, shade: (k) => [0.45, 0.7][k] ?? 1 });
}

const past5 = (L, all, few) => { const F = along(all, few ? 48 : 160, place); return L.map((q) => { let e = F[0], d = far(e, q.p); for (const r of F) { const l = far(r, q.p); if (l < d) { d = l; e = r; } } const by = smooth(1.41, 1.37, q.p[1]); return { ...q, p: shift(shift(q.p, q.in, -0.005 * by), q.n, smooth(1.43, 1.4, q.p[1]) * Math.max(0, v3.dot(v3.sub(e, q.p), q.n))) }; }); };

function lapel(S, line, { tip, bow, lift = 0 }, s, t, o) {
  const M = o.few ? 7 : 14,  few = o.few && !o.C.held, N = few ? 33 : 97, F = past5(evenly(line, N, few ? 3 : 24), line, few), len = F.slice(1).reduce((s, q, k) => s + far(q.p, F[k].p), 0), U = Array.from({ length: M }, (_, j) => (j === M - 1 ? 1 :  bow && !o.few && j < M - 2 ? (j / (M - 3)) * (1 - (Math.max(0.005, o.stitch) + 0.006) / len) : (j / (M - 2)) * (1 - Math.max(0.005, o.stitch) / len))), L = U.map((u) => F[Math.round(Math.max(0, u) * (N - 1))]), G = L[M - 1].p, B = L[0].p, T = [Math.abs(G[0]) + tip[0], G[1] + tip[1]], bx = Math.abs(B[0]), K = o.few ? [0, 0.12, 0.35, 0.65, 1] : o.rolls ? [0, 0.05, 0.12, 0.35, 0.6, 0.65, 1] : [0, 0.12, 0.35, 0.6, 0.65, 1];
  
  const [b0, b1] = bow ?? [0.62, 0.36], P = [mix(bx, T[0], b0), mix(B[1], T[1], b1)], outer = (u) => [0, 1].map((e) => (1 - u) ** 2 * [bx, B[1]][e] + 2 * u * (1 - u) * P[e] + u * u * T[e]), under = [], by = [], also = [], face = L.map((q, j) => { const u = U[j], [x1, y1] = outer(u), x0 = Math.abs(q.p[0]), hem = clamp(1 - o.stitch / Math.max(0.01, x1 - x0), 0.45, 0.92), l = [shift(q.p, q.n, -0.003), shift(shift(q.p, q.in, -0.0015), q.n, 0.004)], rides = [q.i, q.i]; let h = null; for (let k = 1; k < K.length; k++) { const r = K[k] === 0.05 ? Math.min((0.1 * hem) / 0.65, (0.5 * o.stitch) / Math.max(0.01, x1 - x0)) : k === K.length - 2 ? hem : k === K.length - 3 && !o.few ? Math.max(0.5 * hem, hem - 0.006 / Math.max(0.01, x1 - x0)) : K[k] * (k === K.length - 1 ? 1 : hem / 0.65); h = ahead(o.G, s * mix(x0, x1, r), mix(q.p[1], y1, r), h ? h[0][2] : q.p[2]);  const off = lift * (K[k] < 1 ? 0.4 + 2.4 * K[k] * (1 - K[k]) : 0.3) * (1 - smooth(0.65, 0.9, u) * smooth(0.95, 0.65, K[k])) * smooth(0, 0.2, u); l.push(shift(h[0], h[1], t + 0.001 + 0.003 * (1 - K[k]) * smooth(0, 0.2, u) + off)); rides.push(h[2]); also.push({ on: h[3], by: t + 0.004 + off }); } under.push(h); by.push(rides); return l; });
  
  if (bow && !o.few) { const R = K.length, w = Math.max(0.005, o.stitch), into = (l, E, w) => { let a = 0; for (let k = 1; k < l.length; k++) { const b = offOf(l[k], [E]); if (b >= w) return v3.mix(l[k - 1], l[k], (w - a) / (b - a)); a = b; } return null; }, rim = face.map((l) => l[R]), top = face[M - 1]; for (const l of face.slice(0, -1)) { const back = l.slice(R - 4).reverse(), a = into(back, rim, w), b = into(back, rim, w + 0.006); if (a && b) l.splice(R - 2, 2, b, a); } const [c, e] = [w, w + 0.006].map((w) => top.map((p, k) => (k && k < R && into([p, face[M - 2][k], face[M - 3][k], face[M - 4][k]], top, w)) || null)); for (const [j, l] of [[M - 2, c], [M - 3, e]]) face[j] = face[j].map((p, k) => l[k] ?? p); }
  o.lain.push([...face.map((l) => l[0]), ...face.map((l) => l.at(-1)).reverse()]); return lies(S, face, by, under, t, { ...o, also, from: 1, upright: true });
}

const LAPELS = { notch: { tip: [0.066, -0.03], leaf: [0.044, -0.006], high: 0.026, back: 0.02, t: 0.0042, from: 1.15 }, peak: { tip: [0.072, 0.004], leaf: [0.044, -0.004], high: 0.026, back: 0.02, t: 0.0042, from: 1.15 }, coat: { tip: [0.106, -0.03], leaf: [0.104, -0.012], high: 0.064, back: 0.098, t: 0.006, from: 1.12, gorge: 1.37 },
   biker: { tip: [0.084, -0.032], leaf: [0.054, -0.004], high: 0.026, back: 0.02, t: 0.0044, from: 1.15, bow: [0.34, 0.5], lift: 0.012 } }, round1 = (s, R) => Math.sqrt(Math.max(0, 1 - (1 - clamp(s / R)) ** 2));

export const breakOf = (k, w) => (w.open > 0 && (LAPELS[k] || k === "shawl") ? ((w.closes ?? w.close) === "double" ? 1.1 : LAPELS[k]?.from ?? 1.15) : 9);
const breaks = (E, k, w) => (E.left.length ? Math.max(breakOf(k, w), E.left[0].p[1]) : 0);

const frontOf = (C, w, y) => frontAt(w, y, C.half(), C.cut || C.held);

function opened(S, C, E, y, w) {
  if (!(w.open > 0) || (!E.shut && E.left.length)) return E; const at = (v) => frontOf(C, w, v), n = E.neck, a = n.findIndex((q) => q.p[0] > at(q.p[1]) - 0.004), b = n.findLastIndex((q) => q.p[0] < 0.004 - at(q.p[1])); if (a < 0 || b <= a) return E;
  const up = (s, top) => { const l = []; for (let v = y; v < top - 0.012; v += 0.03) { const h = S.seen(s * at(v), v, "front"); if (h) l.push({ p: h[0], n: h[1], in: [s, 0, 0], i: h[2] }); } return l; };
  return { left: [...up(1, n[a].p[1]), n[a]], neck: n.slice(a, b + 1), right: [n[b], ...up(-1, n[b].p[1]).reverse()], shut: false };
}

function sides(E, y, on) { const all = [...E.left.slice(0, -1), ...E.neck, ...E.right.slice(1)], half = all.findIndex((q) => q.p[0] < 0 && q.p[2] < 0); return [all.slice(0, half), all.slice(half).reverse()].map((l) => { const k = l.findIndex((q) => q.p[1] >= y); const part = l.slice(Math.max(0, k)); if (on) for (const q of part) on.add(q); return part; }); }

const line = (E, y, M, on, calm = 4) => { const [a, b] = sides(E, y, on); return evenly([...a, ...b.reverse()], M, calm); };

const corner = (E) => (E.shut ? 0 : Math.min(E.neck[0].p[1], E.neck.at(-1).p[1]) - 0.004);



const rounds = (c) => mix(0.5, 1, Math.sqrt(1 - Math.max(0, 1 - c / 0.15) ** 2));

const deep = (C, E) => !C.held && E.shut && E.neck[0].p[1] < 1.36;
const standing = (S, C, E, o) => [(E.shut ? stands(S, C, E, { high: (c, q) => mix( Math.min(0.042, 1.446 - E.neck[0].p[1]), 0.05, smooth(0, 0.7, c)) * (deep(C, E) ? smooth(1.35, 1.415, q.p[1]) : 1), hug: 0.6, leans: (c, r) => 0.004 * r, t: 0.0045, from: deep(C, E) ? 1.35 : 0 }, o) : stands(S, C, E, { high: (c) => (C.held ? mix(0.05, 0.062, smooth(0, 0.8, c)) : mix(0.04, 0.052, smooth(0, 0.8, c)) * rounds(c)), hug: 0, leans: (c, r) => 0.006 * r + (C.held ? 0.016 * r * r + 0.004 * r : 0.01 * r * r) * (1 - smooth(0, 0.3, smooth(0, 0.8, c))), t: 0.0045 }, o))];

const roundArms = (C, w) => C.hers && (w.neck === "off" ||  w.neck === "slid"), offShoulders = (S, E, o, w, shirt) => { const whole = !shirt && E.shut; let l =  E.shut ? [...E.left, ...E.neck, ...E.right] : E.neck; for (const q of l) o.on.add(q); if (shirt) l = l.filter((q) => q.p[2] < 0 || Math.abs(q.p[0]) > 0.042); else { const b = l.reduce((m, q, k) => (q.p[2] + Math.abs(q.p[0]) < l[m].p[2] + Math.abs(l[m].p[0]) ? k : m), 0); l = [...l.slice(b), ...l.slice(E.shut ? 1 : 0, b + 1)]; } const line = evenly(l, o.few ? 49 : 65, 1, whole),  over9 = shirt ? [] : l.map((a) => [a.p, a.p[1] - line.reduce((m, q) => (far(q.p, a.p) < far(m.p, a.p) ? q : m)).p[1]]).filter((a) => a[1] > 0.001); return [turned(S, line, { t: shirt ? 0.0034 : 0.006, roll: shirt ? 0.005 : 0.01, swell: shirt ? 0 : 0.004, stand: (c, s, q) => over9.reduce((m, [p, h]) => Math.max(m, 0.004 + 2 * h - 0.1 * far(p, q.p)), 0.004), falls: () => (shirt ? 0.062 : 0.1), pulled: w.neck === "off" }, shirt ? o : { ...o, shut: whole,  stitch: 0, ground: () => null,  about: [0.5, 0], laps: 0.015,  ...(w.fabric === "cable" ? { cell: o.C.ribCell } : null) })]; };
const SEWN = {
  stand: standing, bow: standing,
  high: (S, C, E, o) => { const  high = (c) => (C.heroine && !E.shut ? mix(0.066, 0.082, smooth(0, 0.5, c)) * rounds(c) : mix(0.135, 0.06, (Math.hypot(1 - c, 0.15) - 0.15) / 0.861)); return [stands(S, C, E, { high, hug: 0, leans: (c, r) => 0.016 * r + r * r * mix(0.021, 0.03, c), t: 0.005, from: 1.365, hair: C.nape && C.mane(),  opens: C.heroine && !E.shut ? (q, c, s, r) => shift(q.p, [Math.sign(q.p[0]), 0, -0.25], 0.056 * r ** 1.2 * rounds(c) * (1 - smooth(0, 0.6, c))).map((v, e) => (e === 1 ? v + high(c) * r : v)) : null }, o)]; },
  
  flared: (S, C, E, o, k, w) => { const  turns = E.neck[E.neck.length >> 2].p[0] < 0 ? -1 : 1, ends = (c, s) => { const a = mix(1.12, Math.PI, smooth(-0.12, 1, c)), on = 1 - (1 - Math.min(1, c / 0.75)) ** 2, R = mix(0.172, 0.102, on); return [s * turns * Math.sin(a) * R, mix(1.478, 1.528, on), AXIS + Math.cos(a) * R]; };
    return [stands(S, C, E, { high: (c) => mix(0.1, 0.06, c), leans: () => 0, hug: 0, t: 0.005, from: 1.365, hair: C.nape && C.mane(),  opens: (q, c, s, r) => { const e = ends(c, s), m = shift(v3.mix(q.p, e, 0.4), [0, 1, 0], 0.028), u = 1 - r; return [0, 1, 2].map((x) => u * u * q.p[x] + 2 * r * u * m[x] + r * r * e[x]); } }, { ...o, ...(w.lining && { lining: w.lining }) })]; },
  shirt: (S, C, E, o, k, w) => { if (roundArms(C, w)) return offShoulders(S, E, o, w, true); const deep = E.neck[0].p[1] < 1.365 || !E.shut,  L = line(E, deep ? (E.shut ? Math.max(1.345, E.neck.reduce((y, q) => (q.p[2] > 0 && Math.abs(q.p[0]) > 0.045 ? Math.min(y, q.p[1]) : y), 1.38)) : 1.345) : 0, o.few ? 15 : 37, o.on), x = Math.abs(L[0].p[0]); return [turned(S, L, { t: 0.0032, hug:  deep ? (C.held ? 0.45 : 1) : 0.75, stand: (c) => mix(deep ? 0 : 0.016, 0.034, smooth(0, deep ? 0.5 : 0.35, c)), falls: (c) => mix(0.046, 0.016, smooth(0.05, 0.75, c)), tip: (s) => ahead(o.G, s * (x + 0.044), L[0].p[1] - (deep ? 0.034 : 0.05), L[0].p[2]) }, o)]; },
  round: (S, C, E, o, k, w) => { const L = line(E, corner(E), o.few ? 15 : 41, o.on),  rib = !E.shut && w.edge === "rib"; return [turned(S, L, { t: rib ? 0.0045 : 0.0035, stand: (c) => (C.held ? mix(0.014, 0.034, smooth(0, 0.15, c)) : 0) + (E.shut ? 0.012 : 0.026) * smooth(0, E.shut ? 0.3 : 0.5, c),  falls: (c, s) => (E.shut ? 0.05 : rib ? 0.035 : mix(0.042, 0.03, smooth(0, 0.6, c))) * round1(s + 0.001, E.shut ? 0.045 : rib ? 0.012 : 0.022), ends: rib ? 0.04 : 0 }, { ...o, calm: 2, ...(rib ? { matter: C.M.knit, print: 0, cell: 106,  ribs: true,  ground: () => null } : null) })]; },
  sailor: (S, C, E, o) => { const L = line(E, corner(E), o.few ? 17 : 45, o.on); return [turned(S, L, { t: 0.0032, mids: o.few ? [0.3, 0.65] : [0.14, 0.28, 0.42, 0.56, 0.7, 0.8, 0.85], stand: (c) => 0.012 * smooth(0, 0.4, c), falls: (c, s, q) => mix(0.05 * smooth(-0.01, 0.06, s), Math.min(0.15, (0.135 - Math.abs(q.p[0])) / Math.max(0.2, Math.abs(q.in[0]))), smooth(0.02, -0.03, q.p[2])) }, { ...o, calm: 1 })]; },
  fur: (S, C, E9, o, k, w) => { const E = opened(S, C, E9, 1.31, w), L = line(E, E.shut ? 0 : 1.31, o.few ? 15 : 37, o.on).map((q) => (C.held && !E.shut ? { ...q, p: shift(q.p, [-Math.sign(q.p[0]), 0, 0], Math.min(Math.abs(q.p[0]), 0.034 * smooth(0, 0.03, q.p[2]))) } : q)); turned(S, L, { ...(C.held ? { t: 0.02, roll: 0.016, ends: 0.03, hug: 0.9 } : { t: 0.034, roll: 0.036, ends: 0.07, swell: 0.026 }), stand: (c) => (C.held ? 0.05 : 0.015) + 0.022 * smooth(0, 0.4, c), falls: (c, s) => mix(C.held ? 0.085 : 0.1, C.held ? 0.065 : 0.075, c) * round1(s + 0.002, C.held ? 0.04 : 0.1) }, { ...o, matter: C.M.fur, stitch: 0, print: 0, calm: 14 }); return []; },
  shawl: (S, C, E9, o, k, w) => { if (roundArms(C, w) && !(w.open > 0)) return offShoulders(S, E9, o, w, false); const E = opened(S, C, E9, breakOf(k, w), w), L = past5(line(E, breaks(E, k, w), o.few ? 29 : 49, o.on, 3), [...E.left, ...E.neck, ...E.right], o.few && !C.held); return [turned(S, L, { t: 0.0042, stand: (c, s, q) => 0.026 * smooth(1.37, 1.425, q.p[1]), falls: (c, s, q) => mix(0.074 * smooth(0, 0.16, s) ** 0.8, 0.026, smooth(1.35, 1.43, q.p[1])) }, o)]; },
  notch: lapels, peak: lapels, coat: lapels,
};

const meets = (G, q, y) => Array.from({ length: 13 }, (_, k) => { const u = k / 12, s = q.p[0] < 0 ? -1 : 1, h = ahead(G, mix(s * 0.005, q.p[0], u), mix(y, q.p[1], u), q.p[2]); return u === 1 ? q : { p: h[0], n: h[1], in: [s, 0, 0], i: h[2] }; });
function lapels(S, C, E9, o, k, w) {
  const  low9 = roundArms(C, w), lain = [], on = (h) => h[2] > 0 && lain.some((l) => encloses(l, h)), E = opened(S, C, E9, breakOf(k, w), w), cut = LAPELS[!C.held && k === "notch" && w.matter === "leather" && (w.closes ?? w.close) === "zip" ? "biker" : k], { leaf, high, back, t: t0, gorge = 1.374 } = cut, t = t0 + farOff(C), two = sides(E, breaks(E, k, w), o.on);  if (!two.every((l) => l.length)) return []; const G = two.map((l) => { const y = Math.min(gorge, l.reduce((m, q) => Math.max(m, q.p[1]), 0) - 0.02), b = l.findIndex((q) => q.p[1] >= y); const up = k === "coat" && w.open > 0 ? meets(o.G, l[b], LAPELS[k].from) : l.slice(0, b + 1); return [up,  [...upTo(up, 0.018).slice(0, -1), ...l.slice(b)], l[b].p]; });
  const rims = G.some(([l]) => l.length < 3) ? [] : G.map(([l], e) => lapel(S, l, cut, e ? -1 : 1, t - 0.0007, { ...o, lain,  ground: (h) => { const x = w.open > 0 ? Math.abs(h[0][0]) - frontOf(C, w, h[0][1]) : 9; return x < 0 ? null : x + 0.005 < (o.trimmed?.wide ?? 0) ? o.trimmed.tone : o.ground(h); } })), all = [...G[0][1], ...G[1][1].slice().reverse()], L = past5(low9 ?  evenly(all, o.few ? 17 : 49, 1) : evenly(all, o.few ? 13 : 33, 4), all, o.few && !C.held);
  return [...rims, turned(S, L, { t: t0, hug: 0.15, stand: (c) => (low9 ? 0.004 : high * smooth(0, 0.55, c)), falls: (c) => mix(leaf[0], back, smooth(0.1, 0.8, c)), tip: low9 ? null : (s) => { const g = G[s > 0 ? 0 : 1][2]; return ahead(o.G, g[0] + s * leaf[0], g[1] + leaf[1], g[2]); } }, { ...o,  ground: (h) => (on(h) ? o.tone : o.ground(h)) })];
}

function zips(S, C, w, E, rim, o) {
  if (w.closes !== "zip" || o.few) return; const steel = { tone: w.closeTone ?? w.trim ?? [196, 170, 90], matter: C.M.metal, flag: 0 }, metal = { ...toothed(steel, C.lo, C.held !== false), asLaid: true }, top = rim.filter((q) => Math.abs(v3.dot(q.in, [0, 1, 0])) > 0.5), up = (q, e, d) => [0, 0.25, 0.5, 0.75, 0.97].map((u) => [shift(shift(v3.mix(q.foot, q.p, u), v3.norm(v3.sub(e.p, q.p)), d), q.n, 0.0004), q.n, q.i]);
  const a = [top[0], top[1]], b = [top.at(-1), top.at(-2)]; if (!E.shut) { for (const [q, e] of [a, b]) S.band(up(q, e, 0.005).map(own), SIDE.half, SIDE.high, metal); return; }
  const y = up(...b, 0), mid = up(...a, 0).map((q, k) => own([v3.mix(q[0], y[k][0], 0.5), v3.norm(v3.add(q[1], y[k][1])), q[2]])); S.band(mid, TAPE.half, TAPE.high, { ...o, print: 0, tone: w.tone2 ?? w.trim ?? w.tone }); S.band(mid, TEETH.half, TEETH.high, metal); C.fast().plate([shift(mid[4][0], mid[4][1], 0.0016), mid[4][1], mid[4][2]], [0, 1, 0], ...SLIDER, steel);
}

const own = (q) => { q[6] = (p) => [p, q[1], q[2]]; return q; };

const rimBand = (w) => (w.edge === "rib" ? null : edgeOf(w));

export const longBehind = (C) => { const M = C.mane(), back = M ? Array.from(M.low).filter((_, a) => Math.abs((a + 0.5) / M.A - 0.5) < 0.2) : []; return back.filter((y) => y < M.c[1]).length * 2 > back.length; };

export function hoodDown(S, C, w, runs, cloth, cords) {
  const E = edgeRound(runs, C.held); if (!E) return []; const few = C.lo, shut = E.shut, G = ground(S, C), band = rimBand(w),  M = !few ? 41 : C.lod > 2 || C.held ? 17 : 25, U = [0, 1, 0], c = (j) => 1 - Math.abs((2 * j) / (M - 1) - 1), side = (j) => (j < M / 2 ? 1 : -1);
  const L = evenly(shut ? E.neck : fronted(E), M, 6, shut), step = far(L[0].p, L[1].p), hem = band && !(cloth.print > 0) ? Math.min(0.016, band.wide) : 0.016;
  const behind = (j) => smooth(0.5, 0.96, c(j)),  beside = (j) => smooth(0.02, 0.5, c(j)) * (C.held === false && w.neck === "slid" ? 1 - 0.85 * smooth(0.07, 0.14, L[j].p[0]) : 1),  ends = (j) => (shut ? 1 : mix(0.34, 1, smooth(0, 0.05, Math.min(j, M - 1 - j) * step))), by = few ? [0.5, 1] : [0.13, 0.28, 0.45, 0.63, 0.82, 1], t = 0.005,  packed = C.backed(), bag = packed ? 0.08 : 0.195,  flat = C.scarved || longBehind(C) ? 0.55 : 1;
   const nape = packed || (C.held && !w.hooded) ? [0.055, 0.025] : C.held ? [0.02, 0.1] : [0.09, -0.042 * flat];
   const root = L.reduce((m, q) => (q.p[2] < m.p[2] ? q : m)).p[1], hangs = (j) => { const a = (Math.PI / 2) * clamp((c(j) - 0.46) / 0.54); return ahead(G, side(j) * 0.13 * Math.cos(a) ** 1.5, root - 0.03 - (bag - 0.03) * Math.sin(a) ** 1.5, -0.1, -1); };
  const under = even(G, L.map((q, j) => { const h = over(G, q, ends(j) * mix(0.03, 0.066, beside(j))), k = smooth(0.46, 0.64, c(j)); return k > 0 ? G(v3.mix(h[0], hangs(j)[0], k)) : h; }), () => false, 3, shut);
  const face = L.map((q, j) => { const b = behind(j), d = beside(j) * (C.scarved ? 0.25 : 1), e = ends(j), up = v3.norm(v3.mix(q.n, U, d)), O = v3.norm(v3.mix(q.in, outOf(q.p), d)), R = shift(shift(q.p, O, mix(0.2, 1, e) * mix(mix(0.013, 0.018, d), nape[0] * flat, b)), up, e * mix(mix(C.scarved ? 0.004 :  C.held ? 0.018 : 0.011, C.held && w.hooded ? 0.075 : 0.05, d), nape[1], b * b)), F = shift(under[j][0], under[j][1], t), W = far(R, F), C1 = shift(shift(R, O, mix(0.5 * Math.min(W, 0.12), 0.045 * flat, b)), up, mix(0.24 * Math.min(W, 0.12), packed ? 0.01 : -0.03, b)), C2 = shift(shift(F, under[j][1], mix(0.5 * W, (packed ? 0.055 : 0.092) * flat, b)), U, 0.012 * b), seam = G(shift(shift(q.p, q.in, 0.006), q.n, 0)), low = v3.mix(shift(seam[0], seam[1], 0.004), shift(shift(q.p, q.in, -0.002), q.n, 0.008), d),  sinks = 0.012 * b * flat;
    const bow = (u) => { const a = (1 - u) ** 3, f = 3 * u * (1 - u) ** 2, g = 3 * u * u * (1 - u), h = u ** 3; return [0, 1, 2].map((e) => a * R[e] + f * C1[e] + g * C2[e] + h * F[e]); }, len = [0]; for (let k = 1; k < 33; k++) len.push(len[k - 1] + far(bow(k / 32), bow((k - 1) / 32)));
     const outer = (s) => { let k = 0; while (k < 31 && len[k + 1] < s) k++; const u = (k + clamp((s - len[k]) / (len[k + 1] - len[k] || 1))) / 32; return shift(bow(u), v3.norm(v3.mix(O, under[j][1], u)), -b * 0.009 * Math.exp(-(((u - 0.52) / 0.11) ** 2)) + (few ? 0 : 0.0035 * d * Math.sin(j * 1.05 + u * 5) * Math.sin(u * 3.14))); }, sewn = Math.min(hem, 0.4 * len[32]);
     return [shift(shift(q.p, q.in, -e * mix(0.006, 0.01, d)), q.n, mix(0.0015, -0.009, d)), low, v3.mix(low, R, 0.55).map((v, e) => v - (0.006 * d + sinks) * up[e] + 0.004 * O[e]), shift(shift(R, O, -t * 0.4), up, -0.003), shift(R, up, 0.001), ...(few ? [] : [outer(sewn * 0.4)]), outer(sewn), ...by.map((u) => outer(mix(sewn, len[32], u)))].map((p) => shift(shift(p, q.in,  0.006 * (1 - e)), q.n, -0.0035 * (1 - e))); });
   for (let it = 0; it < (few ? 1 : 4); it++) { const was = face.slice(); for (let j = 1; j < M - 1; j++) { const k9 = 0.5 * smooth(0.24, 0.42, c(j)) * smooth(0.86, 0.66, c(j)); if (k9) face[j] = was[j].map((p, k) => (k < 3 ? p : v3.mix(p, v3.mix(was[j - 1][k], was[j + 1][k], 0.5), k9))); } }
  if (few && !C.cut) cleared(C, G, face, 5);
  const also = face.flatMap((l) => l.slice(-5, -1).map((p) => { const g = G(p); return { on: g[3], by: Math.min(0.03, Math.max(t, v3.dot(v3.sub(p, g[0]), g[1]))) }; })); if (C.ringed) stood(C, face.map((l) => l.slice(2, 5)));
  const deep = [0.35, 0.35, 0.55, 0.85, 1], fold = 4, rides = face.map((l, j) => [C.offArm(L[j].i), C.offArm(under[j][2])]), K = face[0].length; lies(S, face, face.map((l, j) => l.map((_, k) => rides[j][k < K - 3 ? 0 : 1])), under.map((u, j) => [u[0], u[1], rides[j][1], u[3]]), t, { ...cloth, tone: w.tone, lining: cloth.lining ?? DARK(w.tone), G, few, raises: C.raises, also, fold, shut, row: few ? 5 : 6, stitch: hemmed(C, cloth, band, hem), shade: (k) => deep[k] ?? 1, ...(band && !(cloth.print > 0) ? { print: 22, tone2: band.tone } : null) });
  if (cords && !(C.lod > 2)) for (const e of  C.scarved ? [0] : [0, M - 1]) { const j = e ? M - 1 - Math.round(0.03 / step) : Math.round(0.03 / step), l = face[j], out = (k) => facing(face, j, k, under[j][1]);
    const on = few ? [5, 6, K - 1] : [6, 8, 10, K - 1]; cord(S, C, w, cloth, side(j), [l[on[0]], out(on[0]), rides[j][0]], on.map((k, n) => [shift(l[k], out(Math.min(k, K - 2)), n ? 0.003 : 0.001), out(Math.min(k, K - 2)), rides[j][0]])); }
  return [{ kind: "neck", pts: face.map((l, j) => ({ p: l[fold], n: v3.norm(v3.sub(l[fold], v3.mix(l[fold - 2], l[fold + 2], 0.5))), in: v3.norm(v3.sub(l[fold + 2], l[fold])), i: rides[j][0], free: true })), shut, banded: !!band || w.edge === "rib" }];
}

const hemmed = (C, cloth, band, hem) => (cloth.matter === C.M.knit && !band ? 0 : hem);

const fronted = (E) => [...upTo(E.left, 0.03), ...E.neck.slice(1, -1), ...upTo(E.right.slice().reverse(), 0.03).reverse()];

function hoodLine(E, M) {
  const L = evenly(E.shut ? E.neck : fronted(E), M, 6), step = far(L[0].p, L[1].p), side = (j) => (j < M / 2 ? 1 : -1);
  return [E.shut ? L.map((q, j) => { const k = smooth(0.06, 0, Math.min(j, M - 1 - j) * step); return k ? { ...q, p: shift(shift(q.p, [-side(j), 0, 0],  (side(j) > 0 ? 0.011 : -0.004) * k), q.n, (side(j) > 0 ? 0.011 : 0) * k) } : q; }) : L, step];
}

function cord(S, C, w, cloth, s, q, run, locked) {
  const few = C.lo, off = 0.0042 + farOff(C) * 0.5; if (!few) S.dome(q, 0.0055, 0.0015, { tone: w.closeTone ?? [186, 188, 194], matter: C.M.metal, flag: 0 });
  const [x1, y0] = run.at(-1)[0], x0 = Math.abs(x1); for (let k = 1; k < (w.cordLong ? Math.min(16, Math.max(6, Math.round(w.cordLong / 0.017))) : 9); k++) { const h = S.seen(s * (x0 + 0.0012 * k), y0 - 0.017 * k, "front"); if (h) run.push([shift(h[0], h[1], off), h[1], h[2]]); }
  if (few) run = run.filter((_, k) => k < 3 || k % 2 === 1 || k === run.length - 1);
  const trim = w.cordTone ?? w.trim ?? w.tone2 ?? w.tone, ends = run.length - (few ? 2 : 3); tube(S, run, (k) => (few ? 0.0063 : k > ends ? 0.0046 : 0.0036), { tone: trim, matter: cloth.matter, flag: cloth.flag, tones: (k) => (k > ends ? DARK(trim) : trim), sides: few ? 3 : 5 });
   if (locked && !few) { const [a, b] = run.slice(-7, -5); if (b) tube(S, [0, 0.15, 0.85, 1].map((u) => [v3.mix(a[0], b[0], u), a[1], a[2]]), (k) => (k % 3 ? 0.0066 : 0.0035), { tone: [28, 29, 32], matter: C.M.plastic, flag: cloth.flag, tones: () => [28, 29, 32], sides: 8 }); }
}


export const mantled = (w) => w.hood === "up" && tattered(w);
const tattered = (w) => w.line === "torn" || w.torn > 0.3, within = (pts, d) => upTo(upTo(pts, pts.reduce((s, q, k) => s + (k ? far(q.p, pts[k - 1].p) : 0), 0) - d).reverse(), pts.reduce((s, q, k) => s + (k ? far(q.p, pts[k - 1].p) : 0), 0) - 2 * d).reverse();

const overSewn = (C, on) => { const M = on[0].length, sewn = (C.over9 ?? []).flatMap((l) => l.at).filter((p) => p[1] > 1.1), lift = on.map((l) => l.map((h) => sewn.reduce((m, p) => { const d = v3.sub(p, h[0]), o = v3.dot(d, h[1]); return o > m && o < 0.06 && v3.dot(d, d) - o * o < 0.0005 ? o : m; }, 0))); return lift.map((l, k) => l.map((v, j) => Math.max(v, 0.6 * Math.max(l[(j + M - 1) % M], l[(j + 1) % M], lift[k - 1]?.[j] ?? 0, lift[k + 1]?.[j] ?? 0)))); };

const middles = (face) => face.slice(1).flatMap((l, j) => l.slice(1).map((p, k) => v3.mix(p, face[j][k], 0.5)));

function cleared(C, G, face, from) {
  const n = face[0].length - 1, lift = face.map((l) => l.map(() => null)), need = 0.003 + 2 * farOff(C);
  for (let j = 1; j < face.length; j++) for (let k = from; k < n; k++) { const q = [[j - 1, k], [j, k], [j - 1, k + 1], [j, k + 1]]; for (const on of [q, [q[0], q[1]], [q[0], q[2]], [q[2], q[3]]]) { const p = on.reduce((m, [a, b]) => v3.add(m, v3.mul(face[a][b], 1 / on.length)), [0, 0, 0]), h = G(p), by = need - v3.dot(v3.sub(p, h[0]), h[1]); if (by > 0) for (const [a, b] of on) if (!(lift[a][b]?.[0] >= by)) lift[a][b] = [Math.min(0.03, by), h[1]]; } }
  lift.forEach((l, j) => l.forEach((v, k) => { if (v) face[j][k] = shift(face[j][k], v[1], v[0]); }));
}

function mantle(S, C, E, cloth, tone) {
  const few = C.lo, M = few ? 29 : 73, shut = E.shut, G = ground(S, C, 1.1), L = evenly(shut ? E.neck : fronted(E), M, 6, shut), c = (j) => 1 - Math.abs((2 * j) / (M - 1) - 1), U = [0, 1, 0], t = 0.005, angle = (q) => Math.atan2(q.p[0], q.p[2] + 0.012);
  const most = (j) => mix(mix(0.125, 0.185, smooth(0.1, 0.4, c(j))), 0.2, smooth(0.6, 0.95, c(j))), long = L.map((q, j) => most(j) - lineAt({ line: "torn" }, angle(q), 0.5) - (j % 2 && !few ? 0.02 * Math.abs(Math.sin(j * 2.7)) : 0)), by = few ? [0.3, 0.65, 1] : [0.17, 0.29, 0.41, 0.53, 0.65, 0.77, 0.89, 1];
  let on = by.map((u) => even(G, L.map((q, j) => over(G, q, u * mix(0.62 * most(j), long[j], u * u))), () => false, u < 0.8 ? 5 : u < 1 ? 1 : 0)); if (shut) for (const l of on) l[M - 1] = l[0];
  const eased = overSewn(C, on);
  const face = L.map((q, j) => { const a = angle(q), side = smooth(0.08, 0.35, c(j)), O = outOf(q.p), top = shift(shift(q.p, O, 0.014), U, mix(0.012, 0.026, side));
    return [shift(shift(q.p, q.in, -0.006), q.n, 0.001), shift(shift(q.p, O, 0.004), U, mix(0.008, 0.018, side)), top, ...on.map((l, k) => { const u = by[k], h = l[j]; return shift(h[0], h[1], (few ? 0.011 : t) + eased[k][j] + 0.019 * Math.exp(-(((u - 0.2) / 0.16) ** 2)) + (few || u === 1 ? 0 : smooth(1, 0.8, u) * (0.0065 * (1 + Math.sin(u * 17 + 1.6 * Math.sin(2 * a + 0.6))) + 0.004 * (1 + Math.sin(9 * a + 5 * u))))); })]; });
  if (few) { cleared(C, G, face, 2); if (shut) face[M - 1] = face[0]; }
  const rides = face.map((l, j) => l.map((_, k) => (k < 3 ? C.offArm(L[j].i) : on[k - 3][j][2])));
  lies(S, face, rides, L.map((_, j) => on.at(-1)[j]), t, { ...cloth, G, few, raises: C.raises, tone, shut, shade: (k) => [0.45, 0.8][k] ?? 1, also: face.flatMap((l, j) => on.slice(0, -1).map((g, k) => ({ on: g[j][3], by: Math.min(0.03, Math.max(t, far(l[k + 3], g[j][0]))) }))) });
}
const HEAD = [0, 1.6, -0.005], EGG = [0.112, 0.15, 0.175, 0.15, 0.125], BROW = [[0.052, 1.49, 0.074], [0.09, 1.55, 0.058], [0.104, 1.625, 0.056], [0.089, 1.695, 0.074], [0.048, 1.73, 0.089], [0, 1.74, 0.094]];

const boxed = (d) => ((Math.abs(d[0]) / EGG[0]) ** 2.5 + (Math.abs(d[1]) / EGG[d[1] > 0 ? 1 : 2]) ** 2.5 + (Math.abs(d[2]) / EGG[d[2] > 0 ? 4 : 3]) ** 2.5) ** -0.4;
const egg = (d) => 1 / Math.hypot(d[0] / EGG[0], d[1] / EGG[d[1] > 0 ? 1 : 2], d[2] / EGG[d[2] > 0 ? 4 : 3]);

const rimThrough = (P, M, calm, shut) => { const curve = []; for (let k = 0; k + 1 < P.length; k++) for (let i = 0; i < 12; i++) curve.push(bent(P, k, i / 12)); curve.push(P.at(-1)); return evenly(curve.map((p) => ({ p, n: [0, 0, 1], in: [0, 0, 1] })), M, calm, shut); };


const STRIP = 0.052, DRAWN = [[[-0.75, 0.2, 0.006], [-0.2, 0.17, 0.009], [0.28, 0.2, 0.007], [0.85, 0.2, 0.009], [1.35, 0.16, 0.005]], [[-0.55, 0.18, 0.007], [0.05, 0.19, 0.009], [0.55, 0.17, 0.006], [1.05, 0.2, 0.009]]];
function striped(P, M, aside) { const F = rimThrough(P, 8 * (M - 1) + 1, 2), len = F.slice(1).reduce((s, q, k) => s + far(q.p, F[k].p), 0), x = aside / ((M - 1) / 2), y = STRIP / (len / 2); return Array.from({ length: M }, (_, j) => { const a = (2 * j) / (M - 1) - 1, b = Math.abs(a), v = b < x ? (b * y) / x : y + ((b - x) * (1 - y)) / (1 - x); return F[Math.round((1 + Math.sign(a) * v) * 4 * (M - 1))]; }); }

function taped(S, C, face, rides, j, way, o) {
  const few = C.lo, across = few ? [[-6.5, 0, 0.62], [-1, 1.5, 1], [1, 1.5, 1], [6.5, 0, 0.62]] : [[-6.7, -0.4, 0.5], [-6, 1, 1], [-4.5, 1.3, 1], [-4, 0.8, 0.5], [-3.5, 1.4, 1], [3.5, 1.4, 1], [4, 0.8, 0.5], [4.5, 1.3, 1], [6, 1, 1], [6.7, -0.4, 0.5]], K = face[j].length, R = across.length, pts = [], on = [], ao = [], tones = [];
  face[j].forEach((p, k) => { const n = facing(face, j, k, way(p)); for (const [x, up, sh] of across) { const q = face[j + Math.sign(x)][k], a = Math.min(1, Math.abs(x) / 1000 / far(p, q)); pts.push(shift(v3.mix(p, q, a), n, up / 1000 + (few ? 0.001 : 0.0003))); on.push(rides[j][k]); ao.push(sh); tones.push(sh < 0.9 ? o.tone.map((v) => v * (few ? 0.8 : 0.6)) : o.tone); } });
  S.net(pts, on, S.grid(K, R), { ...o, ao, tones, stitch: 0 });
}

const headed = (C, i, p) => { const h = smooth(1.44, 1.52, p[1]), own9 = typeof i === "object", b = [], k9 = []; for (let k = 0; k < 4; k++) { b.push(own9 ? i.b[k] : C.bones[i * 4 + k]); k9.push((own9 ? i.w[k] : C.bw[i * 4 + k]) * (1 - h)); } let least = 0; for (let k = 1; k < 4; k++) if (k9[k] < k9[least]) least = k; if (h) { const s = 1 - h - k9[least] || 1; for (let k = 0; k < 4; k++) k9[k] *= (1 - h) / s; b[least] = C.HEAD; k9[least] = h; } return { i: own9 ? i.i : i, b, w: k9 }; };

const onOwnHead = (C, p) => { const h = smooth(1.44, 1.52, p[1]); return h ? v3.mix(p, C.onHead(p), h) : p; };

const overRound = (mid, high, B, n, late) => {
  const way = (p) => v3.sub(p, mid), e = [B[0], B[3]].map((p) => v3.len(way(p)) - high(v3.norm(way(p)))), path = [], len = [0];
  for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u, d = v3.norm(way([0, 1, 2].map((x) => v ** 3 * B[0][x] + 3 * v * v * u * B[1][x] + 3 * v * u * u * B[2][x] + u ** 3 * B[3][x]))); path.push(shift(mid, d, high(d) + mix(e[0], e[1], late ? u * u : u))); if (i) len.push(len[i - 1] + far(path[i], path[i - 1])); }
  return [len, (s) => { let i = 0; while (i < n - 1 && len[i + 1] < s) i++; return v3.mix(path[i], path[i + 1], clamp((s - len[i]) / (len[i + 1] - len[i] || 1))); }];
};
export function hoodUp(S, C, w, runs, cloth, cords) {
  const E = edgeRound(runs, C.held); if (!E) return [];  const few = C.lo, mid = few && C.lod < 3, M = mid ? 33 : few ? 17 : 57, torn = tattered(w), [L, step] = hoodLine(torn ? { ...E, shut: false, neck: within(E.neck, 0.04), left: [], right: [] } : E, M), tone = w.tone, rags = torn && !few ? 1 : 0, band = rimBand(w), c = (j) => 1 - Math.abs((2 * j) / (M - 1) - 1), t = 0.006, hem = 0.02, mid9 = (M - 1) / 2;
  
  const cut = !torn && !C.hoodTone && cloth.matter !== C.M.knit && (mid || !few), aside = !cut ? 0 : mid ? 4 : 7, round = cut ? boxed : egg, seams = torn || C.hoodTone || (few && !mid) ? [] : cut ? [mid9 - aside, mid9 + aside] : [mid9];
  
  const one = (s, q) => [shift(shift(q.p, [0, 1, 0], 0.028), q.n, 0.003), ...(C.hoodTone ? LOOSE : BROW).map((p, k) => [s * (p[0] + (torn && !C.hoodTone ? [0.022, 0.008][k] ?? 0 : 0)), p[1], p[2]])], P = [...one(1, L[0]), ...one(-1, L[M - 1]).slice(0, -1).reverse()];
  const rim = cut ? striped(P, M, aside) : rimThrough(P, M, 2), by = mid ? [0, 0.05, 0.12, 0.21, 0.32, 0.43, 0.53, 0.62, 0.71, 0.8, 0.9] : few ? [0, 0.1, 0.4, 0.72] : [...(cut ? [0] : []), 0, 0.02, 0.045, 0.075, 0.105, 0.135, 0.165, 0.2, 0.24, 0.285, 0.335, 0.39, 0.44, 0.48, 0.512, 0.544, 0.576, 0.608, 0.64, 0.672, 0.705, 0.74, 0.78, 0.825, 0.875, 0.935], at9 = (u) => by.reduce((m, v, k) => (Math.abs(v - u) < Math.abs(by[m] - u) ? k : m), 0);
  const face = L.map((q, j) => {
    const N = shift(shift(q.p, q.in, 0.01), q.n, 0.0005), F = rim[j].p, l = far(N, F), k = 0.45 * l,  wide9 = cut ? 0.1 * smooth(0.3, 0.72, c(j)) : 0, B = [N, shift(shift(N, [0, 1, 0], k), [0, 0, -1], wide9), shift(shift(F, [0, 0, -1], k), [0, 1, 0], wide9), F], way = (p) => v3.sub(p, HEAD), b = smooth(0.5, 0.9, c(j)), [len, on] = overRound(HEAD, round, B, 40);
     const J = (36 * j) / (M - 1), all = len[40] - rags * 0.011 * (1 + Math.sin(J * 2.3) * Math.sin(J * 0.9 + 1));
    
     const h = Math.min(hem, 0.4 * all), laps = E.shut && !torn && (j < M / 2 ? 1 : -1) > 0 ? 0.009 * smooth(0.085, 0.045, Math.min(j, M - 1 - j) * step) : 0, put = (s, up) => { const p = on(s), O = v3.norm(way(p)), g = Math.exp(-(((s - 0.035) / 0.025) ** 2)); return shift(p, O, up + laps + rags * smooth(0.03, 0.09, s) * (0.004 * Math.sin(J * 1.9 + 14 * s) + 0.003 * Math.sin(J * 0.7 - 31 * s)) + cornered(j, s / all) + (few || cut ? 0 : smooth(0, 0.02, s) * (0.0028 * Math.sin(J * 1.1) * g * smooth(0.1, 0.4, c(j))) - b * 0.008 * Math.exp(-(((s - 0.075) / 0.018) ** 2)))); };
    return [...by.map((u) => put(u * (all - h), 0)), ...(mid ? [] : [put(all - h, 0.0004), put(all - h * 0.8, 0.0026)]), put(all, 0.0022)];
  });
  
  C.presses([...face.flat(), ...middles(face)].filter((p) => p[1] > 1.48).map((p) => { const d = v3.sub(p, HEAD), l = v3.len(d); return shift(HEAD, v3.norm(d), l - t); }));
  const G = ground(S, C), feet9 = even(G, L.map((q, j) => over(G, q, (torn ? 0.35 : 1) * (cut ? mix(0.02, 0.06, smooth(0.25, 0.75, c(j))) : mix(0.034, 0.072, smooth(0.4, 0.95, c(j)))))), () => false, 5), own9 = face.map((l) => l.map((p) => onOwnHead(C, p))).map(hung), rides = own9.map((l, j) => { const i = both(L[j].i, feet9[j][2], back(j)); return l.map((p) => headed(C, i, p)); });
  
  function back(j) { return smooth(0.15, 0.55, c(j)); }
  
  function cornered(j, u) { if (!cut) return 0; const x = Math.abs(j - mid9) / aside; return smooth(0.25, 0.55, u) * (0.0035 * Math.exp(-(((x - 1) / 0.35) ** 2)) - 0.001 * Math.max(0, 1 - x * x)) * (1 - 0.5 * smooth(0.85, 1, u)); }
  function creased(j, u, p) {
    if (!cut) return 0; const s = j < mid9 ? 0 : 1, v = [-(p[2] - 0.03), p[1] - 1.5 + 0.008 * s], r = Math.hypot(...v), a = Math.atan2(v[1], v[0]), k = mid ? 0.6 : 1; let h = 0;
    for (const [at, wide, deep] of DRAWN[s]) h += deep * Math.exp(-(((a - at) / wide) ** 2)); h *= smooth(0.01, 0.045, r) * smooth(0.2, 0.06, r) * smooth(0.06, 0.2, c(j));
    const x = (j - mid9) / mid9, roll = smooth(0.35, 0.8, c(j)) * smooth(0.03, 0.12, u) * smooth(0.62, 0.3, u) * (0.0035 * Math.sin(27 * u + 4.5 * x + 1.4 * Math.sin(6 * x + 1)) + 0.002 * Math.sin(41 * u - 9 * x));
    return k * (h + roll);
  }
  function hung(l, j) {
    const b = back(j), r = (p) => Math.hypot(p[0], p[2] - HEAD[2]), w = l.reduce((m, p, k) => (p[1] < 1.67 && r(p) > r(l[m]) ? k : m), 0), len = [0], most = 1 - c(j), [at, n] = feet9[j], lies9 = cut && !few ? smooth(0.5, 0.68, c(j)) : 0, A = shift(at, n, mix(-0.006, 0.002, lies9)), W = l[w], high = W[1] - A[1], to = v3.sub(L[j].p, at), way = v3.norm(shift(v3.norm(shift(to, n, -v3.dot(to, n))), n, mix(0.9, 0.5, lies9))), B = [A, shift(A, way, 0.34 * high), shift(W, [0, 1, 0], -0.55 * high), W]; for (let k = 1; k < l.length; k++) len.push(len[k - 1] + far(l[k], l[k - 1]));
    return l.map((p, k) => { const s = len[k], u =  w ? s / len[w] : 1, v = 1 - u, q = k < w && b ? v3.mix(p, [0, 1, 2].map((x) => v ** 3 * B[0][x] + 3 * v * v * u * B[1][x] + 3 * v * u * u * B[2][x] + u ** 3 * B[3][x]), b) : p;
        if (cut && !few && !k) return shift(A, n, -0.002 - 0.006 * lies9); const sags = cut ? creased(j, s / len.at(-1), q) : few ? 0 : b * 0.005 * Math.sin(15 * u + 5 * most + 2.5 * Math.sin(3 * j / M)) * smooth(0.05, 0.25, u) * smooth(0.85, 0.5, u);
      return shift(q, v3.norm(v3.sub(p, HEAD)), sags + (cut ? 0 : 0.005) * Math.max(0, 1 - most / 0.2) * smooth(0.02, 0.09, s) * smooth(0, 0.07, len.at(-1) - s)); });
  }
  if (C.ringed) stood(C, face.map((l) => l.slice(1, at9(mid ? 0.69 : few ? 0.72 : 0.23) + 1)));
  if (torn) mantle(S, C, E, { ...cloth, ...(C.hoodTone ? { print: 0, tone2: tone } : null), stitch: 0 }, tone);
   const necks = C.necks9; C.necks9 = null; const edge = sheet(S, own9, rides, face.map((l) => l.map((p) => v3.sub(p, HEAD))), t, { ...cloth, tone, lining: C.hoodTone ?? w.trim ?? DARK(tone), deep: 0.6,  filled: mid ? 6 : few ? 2 : cut ? 5 : 0, stitch: hemmed(C, cloth, band, hem), ...(C.hoodTone ? { print: 22, tone2: C.hoodTone, stitch: 0.045 } : band && !(cloth.print > 0) ? { print: 22, tone2: band.tone, stitch: Math.min(hem, band.wide) } : seams.length && !cut ? { seams } : null), ...(cut && { shade: (_, k) => [0.5, 0.85][few ? k : Math.max(0, k - 1)] ?? 1 }) }); if (cut) for (const j of seams) taped(S, C, own9, rides, j, (p) => v3.sub(p, HEAD), { ...cloth, tone }); C.necks9 = necks;
  if (cords && !(C.lod > 2) && !torn) for (const s of [1, -1]) { const j = s > 0 ? Math.round(0.026 / step) : M - 1 - Math.round(0.026 / step), l = own9[j], out = (k) => facing(own9, j, k, L[j].n), on = (few ? [0.69, 0.38] : [0.69, 0.39, 0.16, 0.05]).map(at9);
    cord(S, C, w, cloth, s, [l[on[0]], out(on[0]), rides[j][on[0]]], on.map((k, n) => [shift(l[k], out(k), n ? 0.005 : 0.002), out(k), rides[j][k]]), cut); }
  return [{ kind: "neck", pts: edge, shut: false, banded: !!band || w.edge === "rib" }];
}

function tube(S, run, r, o) { const n = o.sides ?? 5, pts = [], on = [], tones = []; run.forEach((q, k) => { const d = v3.norm(v3.sub(run[Math.min(run.length - 1, k + 1)][0], run[Math.max(0, k - 1)][0])), x = v3.norm(v3.cross(d, q[1])), y = v3.cross(x, d); for (let a = 0; a < n; a++) { const g = (a / n + (n === 3 ? 0.25 : 0)) * 6.2832; pts.push(shift(shift(q[0], x, Math.cos(g) * r(k)), y, Math.sin(g) * r(k))); on.push(q[2]); tones.push(o.tones(k)); } }); S.net(pts, on,  S.grid(run.length, n, true).filter((_, f) => n > 3 || Math.floor(f / 6) % 3 !== 1), { ...o, tones, flip: false }); }
export const sewsCollar = (k) => k in SEWN,  turnsOut = (w) => w.hood === "down" || ["notch", "peak", "shawl", "fur", "shirt", "round", "sailor"].includes(w.collar),  zipsOn = (k, w) => w.close === "zip" && ["stand", "bow", "high"].includes(k) && !(w.open > 0) && ["crew", "high", "mock"].includes(w.neck);

export function collared(S, C, w, k, runs, cloth) {
  const E = edgeRound(runs, C.held); if (!E) return runs; const tone = ( C.small && k === "high" && w.neck === "v" ? null : w.collarTone) ?? w.tone, cord = w.edge === "piping" || w.edge === "lit", trimmed = edgeOf(w) ?? (cord ? { wide: 0.01 * (w.edgeWide ?? 1), tone: w.edgeTone ?? w.trim ?? w.tone2 ?? w.tone } : w.trim ? { wide: 0.02, tone: w.trim } : null), band = w.collarTone && !cord ? null : trimmed, on = new Set(), stood = k === "stand" || k === "bow" || k === "high";
   const rims = SEWN[k](S, C, E, { ...cloth, C,  G: ground(S, C, roundArms(C, w) ? 2 : 0.5), N: necked(C), raises: C.raises, tone, trimmed, brim: band?.tone, few: C.lo, studs: w.edgeAt === "collar" ? (w.edgeTone ?? w.closeTone ?? [196, 198, 206]) : null, on, edge: [...E.left, ...E.neck, ...E.right], ...(w.collarTone ? { print: 0, tone2: tone } : null), stitch: 0.006, rolls: cord, ...(band ? (cloth.print > 0 ? { trim: band.tone, stitch: band.wide } : { print: 22, tone2: band.tone, stitch: band.wide }) : null) }, k, w).filter(Boolean);
  if (rims.length && stood && !deep(C, E)) zips(S, C, w, E, rims[0], cloth);
  return [...runs.flatMap((r) => { if (!r.pts.some((q) => on.has(q))) return [r]; const out = []; let l = []; for (const q of r.pts) if (!on.has(q)) l.push(q); else { if (l.length > 3) out.push({ ...r, pts: l, shut: false, of: undefined }); l = []; } if (l.length > 3) out.push({ ...r, pts: l, shut: false, of: undefined }); return out; }), ...rims.map((pts) => ({ kind: "neck",  pts: k === "round" && (w.edge === "ruffle" || w.edge === "lace") ? pts.filter((q) => Math.min(far(q.p, pts[0].p), far(q.p, pts.at(-1).p)) > 0.03) : pts, shut: false, banded: !!edgeOf(w) }))];
}

const CLOSE = [[0, 1.47, 0.088], [0.03, 1.476, 0.083], [0.05, 1.502, 0.067], [0.063, 1.545, 0.06], [0.071, 1.59, 0.056], [0.07, 1.635, 0.066], [0.05, 1.662, 0.088], [0.022, 1.672, 0.1], [0, 1.674, 0.104]], LOOSE = [[0.07, 1.45, 0.035], [0.079, 1.49, 0.042], [0.083, 1.54, 0.046], [0.081, 1.59, 0.05], [0.073, 1.64, 0.066], [0.049, 1.674, 0.088], [0.022, 1.685, 0.1], [0, 1.687, 0.104]];

const ROUND = [0.089, 0.107, 0.15, 0.106, 0.1];
export function headcloth(S, C, w, low, cloth) {
  const few = C.lo, shut = w.front > 0.75, M = few ? 25 : 65, HALF = shut ? CLOSE : LOOSE, rim = rimThrough([...HALF, ...HALF.slice(0, -1).reverse().map((p) => [-p[0], p[1], p[2]])], M, 2, shut), TURN = 2 * Math.PI, none = () => false;
  const way = (p) => v3.sub(p, MID), surf = (d) => { const a = 1 / Math.hypot(d[0] / ROUND[0], d[1] / ROUND[d[1] > 0 ? 1 : 2], d[2] / ROUND[d[2] > 0 ? 4 : 3]),  b = mix(a, frameAt(...d) + 0.008, smooth(-0.86, -0.76, d[1])); return 0.5 * (a + b + Math.hypot(a - b, 0.005)); };
  
  const about = rim.map((_, j) => mix(shut ? 0 : 0.95, shut ? TURN : TURN - 0.95, j / (M - 1))), neck = necked(C), N = about.map((a) => { const x = Math.sin(a), z = Math.cos(a), p = [x * 0.084, Math.max(1.456, low - 0.02) - 0.01 * z, AXIS + z * (z > 0 ? 0.074 : 0.09)]; return to(p, Math.max(around(p), neck(p) + 0.009)); });
  
  const G = ground(S, C, 1.1, low - 0.1),  long = low > 1.45 ? 0.025 : Math.max(0.05, (1.45 - low) / 0.86), over1 = Math.min(long, 0.24), side = (j) => Math.abs(Math.sin(about[j])), by = few ? [0.35, 0.7, 1] : [0.14, 0.28, 0.42, 0.56, 0.7, 0.82, 0.93, 1];
  const calm = (l, it) => even(G, l, none, it, shut);
  const on = by.map((u) => calm(N.map((p, j) => { const a = about[j], z = Math.cos(a), dip = mix(0.3, z > 0 ? 1.0 : 1.25, z * z), O = [Math.sin(a), 0, z]; return over(G, { p, in: [O[0] * Math.cos(dip), -Math.sin(dip), O[2] * Math.cos(dip)], n: [O[0] * Math.sin(dip), Math.cos(dip), O[2] * Math.sin(dip)] }, u * Math.min(long, mix(0.24, 0.2, side(j)))); }), u < 0.8 ? 5 : 2));
  const eased = overSewn(C, on), fold = (u, a) => (few ? 0.004 : 0.0035 * (1 + Math.sin(9 * a + 4 * u)) + 0.003 * (1 + Math.sin(5 * a - 7 * u + 1))), hung = on.map((l, k) => l.map((h, j) => shift(h[0], h[1], 0.005 + eased[k][j] + fold(by[k], about[j]) * smooth(1.05, 0.7, by[k] * (long > over1 ? 0.5 : 1))))), binds = on.map((l) => l.map((h) => h[2])), lets = on.map((l, k) => l.map((h, j) => [h, 0.004 + eased[k][j]]));
  const rest = long - over1, R = rest > 0.02 ? Math.ceil(rest / (few ? 0.12 : 0.045)) : 0; let last = on.at(-1); for (let r = 1; r <= R; r++) { const row = hung.at(-1).map((p, j) => { const i = last[j][2], arm = typeof i === "object" ? 0 : smooth(0.3, 0.7, C.armW[i]), d = [Math.sign(p[0]) * 0.6 * arm, mix(-1, -0.6, arm), 0], q = shift(p, v3.norm(d), (rest / R) * mix(1, 0.6, arm)), h = G(q), off = v3.dot(v3.sub(q, h[0]), h[1]), least = 0.007 + fold(1 + r * 0.1, about[j]); return { h, least, p: shift(q, h[1], off < least ? least - off : arm * 0.4 * (least - off)) }; }); overSewn(C, [row.map((q) => q.h)])[0].forEach((v, j) => { const q = row[j]; q.least += v; const off = v3.dot(v3.sub(q.p, q.h[0]), q.h[1]); if (v > 0 && off < q.least) q.p = shift(q.p, q.h[1], q.least - off); }); last = row.map((q) => q.h); lets.push(row.map((q) => [q.h, q.least])); hung.push(row.map((q) => q.p)); binds.push(last.map((h) => h[2])); }
  
  for (let it = 0; it < (few ? 3 : 12); it++) hung.forEach((l, k) => { const was = l.slice(), up = k ? hung[k - 1] : N, dn = hung[k + 1]; for (let j = 0; j < M; j++) { if (!shut && (j === 0 || j === M - 1)) continue; const a = was[j ? j - 1 : M - 2], b = was[j < M - 1 ? j + 1 : 1], m = v3.mix(a, b, 0.5), q = v3.mix(was[j], dn ? v3.mix(m, v3.mix(up[j], dn[j], 0.5), 0.4) : m, 0.5), [h, least] = lets[k][j], off = v3.dot(v3.sub(q, h[0]), h[1]); l[j] = off < least ? shift(q, h[1], least - off) : q; } });
  
  const rows = few ? [0, 0.3, 0.6, 1] : [0, 0.05, 0.12, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1];
  const over9 = rim.map((q, j) => {
    const F = shift(MID, v3.norm(way(q.p)), Math.max(v3.len(way(q.p)), q.p[1] > 1.485 ? surf(v3.norm(way(q.p))) : 0)), e9 = N[j], l = far(e9, F), k = 0.45 * l, B = [F, shift(F, [0, 0, -1], k), shift(e9, [0, 1, 0], k), e9], [len, on9] = overRound(MID, surf, B, 32, true);
    
    const O = v3.norm(way(F)), back = v3.norm(v3.sub(on9(0.02), F)); return [shift(shift(F, back, 0.012), O, -0.004), shift(F, O, -0.001), ...rows.slice(1).map((u) => { const p = on9(u * len[32]), d = v3.norm(way(p)), s = u * len[32]; return shift(p, d, 0.0022 * smooth(0, 0.01, s) * smooth(0.035, 0.015, s) + (few ? 0 : smooth(0.02, 0.08, s) * 0.0018 * (1 + Math.sin(j * 1.15 + 9 * s)) * smooth(0.25, 0.6, side(j) + (shut ? 0.6 * smooth(1.5, 1.46, p[1]) : 0)))); })];
  });
  const face = over9.map((l, j) => [...l, ...hung.map((r) => r[j])]), K9 = over9[0].length, rides = face.map((l, j) => l.map((p, k) => headed(C, binds[Math.max(0, k - K9)][j], p))), own9 = face.map((l) => l.map((p) => (C.onSkull ?? ((q) => q))(onOwnHead(C, p))));
  if (shut) { face[M - 1] = face[0]; own9[M - 1] = own9[0]; rides[M - 1] = rides[0]; } C.presses(face.flatMap((l) => l.slice(2, K9)).filter((p) => p[1] > 1.48).map((p) => shift(p, v3.norm(way(p)), -0.004)), low > 1.45);
  
  const ends = last.map((h, j) => { const p = own9[j].at(-1), n = h[1], d = v3.dot(v3.sub(p, h[0]), n); return d < 0.02 ? h : [shift(p, n, -0.004), n, h[2], []]; });
  return lies(S, own9, rides, ends, 0.004, { ...cloth, G: (p) => (p[1] > 1.46 ? [shift(p, [0, 1, 0], -1), [0, 1, 0]] : G(p)), ground: () => cloth.tone, raises: C.raises, few, shut, shade: (k) => [0.4, 0.8][k] ?? 1, also: lets.flatMap((l, k) => l.map(([h], j) => ({ on: h[3], by: clamp(v3.dot(v3.sub(hung[k][j], h[0]), h[1]) + 0.003, 0.005, 0.03) }))) }).filter((q) => q.row === K9 + hung.length - 1);
}

;$run.rule=2;$module("avatar/collars.js",$m,{});
