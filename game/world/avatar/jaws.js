import{WeakMap}from"../../../spawn/core/weak.mjs";import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./jaws.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};

"no things";
import { lined, mouthOf } from "./muzzle.js";
import * as spun from "./spun.js";
import { AT } from "./feels.js";
const MM = 0.001, U = 1 / 16000, MID = [0, 1.585, 0.006], TURN = 0.34, mix = (a, b, t) => a + (b - a) * t, mixed = (a, b, t) => a.map((v, k) => mix(v, b[k], t)), off = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

export const HIDE = 0, DARK = 1, FLESH = 2, TOOTH = 3, TONGUE = 4;

export const LIT = 15;


const HEADS = {
  bear: { points: 1302, hinge: [-5, 15], lips: [620, 1144, 598, 810, 214, 992, 674, 1110, 492, 963, 1240, 195, 295, 22], jaw: (x, y, z) => Math.abs(x - 6) < 48 && z > 88 && y > -105, still: (x, y, z) => y > -27 || z < 42 || y < -112 || Math.abs(x - 6) > 84,
    eyes: [{ rim: [[-68, 52, 42], [-63, 54, 28], [-58, 53, 23], [-53, 52, 22], [-48, 50, 21], [-43, 47, 22], [-37, 45, 23], [-32, 43, 24], [-27, 37, 35]], hide: [-48, 16] }, { rim: [[35, 38, 28], [40, 41, 24], [45, 44, 22], [50, 46, 21], [56, 49, 21], [61, 51, 22], [66, 53, 24], [71, 53, 27], [76, 51, 50]], hide: [55, 16] }] },
  dragon: { points: 1302, hinge: [-8, 8], lips: [216, 949, 1022, 169, 1165, 1000, 462, 50, 1014, 434, 721, 1208, 250], jaw: (x, y, z) => Math.abs(x) < 45 && z > 70 && y > -92, still: (x, y, z) => y > -19 || z < 22 || y < -100 || Math.abs(x) > 88,
    eyes: [{ rim: [[-69, 48, 46], [-64, 50, 21], [-59, 50, 16], [-53, 48, 14], [-48, 46, 14], [-43, 41, 14], [-38, 37, 14], [-33, 32, 14], [-27, 25, 21]], hide: [-48, 9] }, { rim: [[28, 29, 23], [33, 32, 14], [38, 36, 14], [44, 40, 14], [49, 44, 14], [54, 48, 15], [59, 50, 17], [64, 48, 21], [70, 47, 46]], hide: [49, 9] }] },
  frog: { points: 1302, hinge: [-40, -25], lips: [1145, 349, 23, 1236, 598, 864, 1239, 926, 981, 145, 1004, 71, 510, 521, 883, 1059, 832, 346, 462, 957, 337, 664, 974, 474, 983, 938, 150], jaw: (x, y, z) => Math.abs(x) < 85 && z > 25 && y > -100, still: (x, y, z) => y > -41 || z < -45 || y < -135, bare: true,
    eyes: [{ rim: [[-92, 9, -1], [-85, 26, -16], [-77, 32, -19], [-70, 29, -20], [-63, 26, -19], [-55, 20, -18], [-48, 14, -17], [-41, 6, -14], [-33, -4, -7]], hide: [-63, -24] }, { rim: [[33, -4, -8], [40, 6, -14], [48, 13, -17], [55, 19, -18], [63, 25, -19], [70, 28, -20], [77, 31, -20], [85, 27, -16], [92, 9, -5]], hide: [62, -24] }] },
  skull: { points: 1264, hinge: [-45, -55], cut: (z) => -95.5 + (4.5 * (60 - z)) / 60, ends: 48, deep: [[0, -95.5, 58], [16, -95.5, 55], [28, -95, 44], [37, -94, 31], [41, -93, 14], [44, -92, 0]], jaw: (x, y, z) => y < -97 && -z < 25 + 0.34 * (y + 118), still: (x, y, z) => -z > 42 + 0.34 * (y + 118) || y > -46 || (y > -90 && !(z < -8 && Math.abs(x) > 48)), bare: true, dry: true, eyes: [] },
  owl: { points: 1302, hinge: [-45, 12], lips: [334, 817, 981, 330, 599, 363, 1159], jaw: (x, y, z) => Math.abs(x) < 22 && y > -88, still: (x, y, z) => y > -45 || z < 40 || y < -125 || Math.abs(x) > 48, bare: true,
    eyes: [{ rim: [[-88, 15, 14], [-80, 17, -24], [-72, 15, -32], [-65, 14, -35], [-57, 10, -37], [-49, 8, -36], [-41, 4, -34], [-33, 0, -28], [-25, -7, -16]], hide: [-57, -42] }, { rim: [[22, -11, -15], [29, -2, -27], [37, 3, -33], [45, 9, -35], [52, 12, -36], [60, 13, -36], [68, 15, -31], [75, 16, -21], [83, 16, 11]], hide: [52, -40] }] },
  shark: { points: 1261, hinge: [-14, 12], seed: [0, -92, 125], jaw: (x, y, z) => z > 45 && y < -48 && y > -110, still: (x, y, z) => y > -32 || z < 5 || y < -126,
    eyes: [{ side: -1, rim: [[23, 48, 44], [27, 56, 35], [32, 59, 30], [36, 60, 28], [41, 61, 27], [45, 60, 26], [50, 58, 28], [54, 55, 30], [59, 49, 36]], hide: [41, 74] }, { side: 1, rim: [[-59, 44, 39], [-55, 54, 30], [-50, 57, 28], [-46, 60, 26], [-42, 61, 27], [-37, 61, 28], [-33, 59, 30], [-28, 56, 34], [-24, 44, 42]], hide: [-41, 74] }] },
  robot: { points: 1302, hinge: [-50, -5], cut: (z) => -47 - 0.28 * Math.max(0, 38 - z), ends: 90, deep: [[0, -47, 41], [26, -47, 40], [36, -47, 46], [54, -47, 48], [72, -47, 40], [87, -51, 24]], jaw: (x, y, z) => z > 18 && y < -47, still: (x, y, z) => z < 8 || y > -47 || y < -126, bare: true, dry: true,
    eyes: [{ rim: [[-69, 5, -19], [-64, 4, -27], [-57, 2, -32], [-50, 0, -34], [-44, -2, -35], [-37, -4, -34], [-31, -6, -31], [-26, -8, -27], [-21, -9, -19]], hide: [-40, 8] }, { rim: [[21, -10, -19], [26, -8, -27], [32, -6, -31], [38, -4, -34], [45, -2, -35], [51, 0, -34], [58, 3, -32], [65, 5, -27], [70, 6, -19]], hide: [44, 9] }] },
  pumpkin: { points: 1275, hinge: [-40, 0], seed: [3, -105, 90], jaw: (x, y, z) => z > 40 && y < -80 && Math.abs(x - 3) < 52, still: (x, y, z) => z < 8 || y < -135 || y > (Math.abs(x - 3) < 48 ? -71 : -71 + 1.15 * (Math.abs(x - 3) - 48)),
    eyes: [{ carved: true, rim: [[-71, 0, -4], [-66, 11, -4], [-60, 23, -4], [-54, 36, -4], [-47, 48, -4], [-41, 37, -4], [-36, 25, -4], [-31, 12, -4], [-27, 0, -4]], hide: [-48, -16] }, { carved: true, rim: [[32, 0, -4], [37, 13, -4], [42, 25, -4], [47, 37, -4], [51, 47, -4], [58, 37, -4], [65, 25, -4], [72, 12, -4], [79, 0, -4]], hide: [56, -16] }] },
};

export const STEP = 0.55 * MM, MARK = spun.SPIN_AT + (spun.LID ?? 8) + 1; const JAW = 0, LID = 1, SHUTTER = 4;

export function marked(b, w, o, head) { let h = 0; const l = [[0, 0], [0, 0]]; for (let k = o; k < o + 4; k++) if (b[k] === head) h += w[k]; else if (w[k] > 0) l.push([b[k], w[k]]); l.sort((x, y) => y[1] - x[1]); const s = h + l[0][1] + l[1][1]; b[o] = head; b[o + 1] = MARK; b[o + 2] = l[0][0]; b[o + 3] = l[1][0]; w[o] = h / s; w[o + 1] = 0; w[o + 2] = l[0][1] / s; w[o + 3] = l[1][1] / s; }

export const goesTo = (part, up, out) => (part < 2 || part === 4 ? [0, up, out] : [part === 2 ? -out : out, up, 0]);

export function wentAt(at, d, u, step, bn, m) {
  let to = at; for (let i = 0, o = bn; i < u; i++, o += step) if (d[o + 1] > MARK && d[o + 6] + d[o + 7] === 0) { if (to === at) to = at.slice(); const [x, y, z] = goesTo(d[o + 1] - MARK - 1, d[o + 2] - 128, d[o + 3] - 128); to[i * 3] -= x * STEP * m; to[i * 3 + 1] += y * STEP * m; to[i * 3 + 2] -= z * STEP * m; }
  return to;
}

export const gone = (F) => `fn avatarGone(bones: vec4u, weights: vec4f, k: Thing) -> vec3f {
  if (bones.y <= ${MARK}u || weights.z + weights.w > 0.0) { return vec3f(0.0); } let feels = headFeels(k); let w = (vec2f(bones.zw) - 128.0) * ${STEP}; let m = avatar_face(k, ${F.headS}) / avatarTall;
  if (bones.y == ${MARK + 1}u) { return vec3f(0.0, w.x, -w.y) * m * clamp(avatar_face(k, ${F.open}) + feels.jaw.x, 0.0, 1.2); }
  let t = max(avatarFaces[avatarFacesAt(k) + ${AT.own}u].w, clamp(max(feels.brow.w, 0.38 * feels.brow.z), 0.0, 1.0)); let l = length(w); let out = w.y * t + select(t * (1.0 - t) * l * (0.5 + 25.0 * l), 0.0, bones.y == ${MARK + 1 + SHUTTER}u); let aside = bones.y == ${MARK + 3}u || bones.y == ${MARK + 4}u;
  return vec3f(select(0.0, select(out, -out, bones.y == ${MARK + 4}u), aside), w.x * t, select(-out, 0.0, aside)) * m;
}`;
const done = new WeakMap();

export function jawed(word, g, of = g) {
  const H = Object.hasOwn(HEADS, word) ? HEADS[word] : null; if (H === null || g.n !== H.points) return g; const had = done.get(of); if (had !== undefined) return had;
  const n = g.n, C0 = g.C, at = (v) => [g.P[v * 3] * U - MID[0], g.P[v * 3 + 1] * U - MID[1], g.P[v * 3 + 2] * U - MID[2]], P = Array.from({ length: n }, (_, v) => at(v)), mm = (v) => P[v].map((x) => x * 1000), key = (a, b) => (a < b ? a * 65536 + b : b * 65536 + a);
  const by = new Map(); for (let c = 0; c < g.c; c++) { const k = key(C0[c], C0[c - (c % 3) + ((c + 1) % 3)]), l = by.get(k); if (l) l.push((c / 3) | 0); else by.set(k, [(c / 3) | 0]); }
  const face = (f) => [C0[f * 3], C0[f * 3 + 1], C0[f * 3 + 2]];
  
  const wall = new Set(), low = []; let ends = [], inner = [];
  if (H.lips) { const R = H.lips, sides = [[], []]; for (let i = 0; i + 1 < R.length; i++) { const k = key(R[i], R[i + 1]); wall.add(k); for (const f of by.get(k) ?? []) { const t = face(f), a = t.indexOf(R[i]); sides[t[(a + 1) % 3] === R[i + 1] ? 0 : 1].push(f); } } const [a, b] = sides.map((l) => l.reduce((s, f) => s + (face(f).reduce((s, v) => s + P[v][1], 0) / 3), 0) / l.length); low.push(...sides[a < b ? 0 : 1]); ends = [R[0], R.at(-1)]; inner = R.slice(1, -1); }
  else if (H.cut) { const under = (f) => { const m = [0, 1, 2].map((k) => face(f).reduce((s, v) => s + P[v][k], 0) / 0.003); return m[1] < H.cut(m[2]); }, near = (f) => face(f).some((v) => { const [x, y, z] = mm(v); return Math.abs(y - H.cut(z)) < 12 && Math.abs(x) < H.ends + 3 && z > -3; }), count = new Map(); for (const [k, l] of by) if (l.length === 2 && near(l[0]) && near(l[1]) && under(l[0]) !== under(l[1])) { wall.add(k); low.push(under(l[0]) ? l[0] : l[1]); for (const v of [Math.floor(k / 65536), k % 65536]) count.set(v, (count.get(v) ?? 0) + 1); } for (const [v, c] of count) (c === 1 ? ends : inner).push(v); }
  const twin = new Map(inner.map((v, i) => [v, n + i])), C = Array.from(C0), side = new Set(), q = low.slice(); while (q.length) { const f = q.pop(); if (side.has(f)) continue; side.add(f); const t = face(f); for (let k = 0; k < 3; k++) { const e = key(t[k], t[(k + 1) % 3]); if (!wall.has(e)) for (const o of by.get(e)) if (!side.has(o) && face(o).some((v) => twin.has(v))) q.push(o); } }
  for (const f of side) for (let k = 0; k < 3; k++) C[f * 3 + k] = twin.get(C[f * 3 + k]) ?? C[f * 3 + k]; 
  
  if (H.cut) { const on = new Set(inner), arc = H.deep.map((q) => [q[0] * MM, q[2] * MM]); for (let v = 0; v < n; v++) { const p = P[v], high9 = on.has(v) ? 0 : Math.abs(p[1] - H.cut(p[2] * 1000) * MM), x = Math.abs(p[0]); if (high9 > 12 * MM || p[2] < 0) continue; let best = null, far = 12 * MM; for (let i = 0; i + 1 < arc.length; i++) { const a = arc[i], b = arc[i + 1], d = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((x - a[0]) * d[0] + (p[2] - a[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]))), q = [a[0] + t * d[0], a[1] + t * d[1]], l = Math.hypot(x - q[0], p[2] - q[1]); if (l < far) { far = l; best = q; } }
    if (best && far > high9 && x * x + p[2] * p[2] < best[0] * best[0] + best[1] * best[1]) { const t = high9 / far; p[0] = Math.sign(p[0]) * mix(best[0], x, t); p[2] = mix(best[1], p[2], t); } if (on.has(v)) p[1] = H.cut(p[2] * 1000) * MM; } }
  for (const v of inner) P.push(P[v].slice());
  
  const N1 = P.length, beside = Array.from({ length: N1 }, () => new Map()); for (let c = 0; c < C.length; c++) { const a = C[c], b = C[c - (c % 3) + ((c + 1) % 3)], w = 1 / (off(P[a], P[b]) + 1e-4); beside[a].set(b, w); beside[b].set(a, w); }
  
  const reach = (from) => { const d = new Float32Array(N1).fill(9), q = [...from]; for (const v of q) d[v] = 0; for (let i = 0; i < q.length; i++) for (const b of beside[q[i]].keys()) { const t = d[q[i]] + off(P[q[i]], P[b]); if (t < d[b] - 1e-6) { d[b] = t; q.push(b); } } return d; }, over = reach(twin.keys()), under9 = reach(twin.values());
  const W = new Float32Array(N1), free = [], seen = new Set(), s = H.seed ? [P.reduce((b, p, v) => (off(p, H.seed.map((x) => x * MM)) < off(P[b], H.seed.map((x) => x * MM)) ? v : b), 0)] : [...twin.values()]; while (s.length) { const v = s.pop(); if (seen.has(v) || (twin.has(v) || ends.includes(v) || H.still(...mm(v)))) continue; seen.add(v); if ((H.seed || under9[v] < over[v]) && H.jaw(...mm(v))) W[v] = 1; else { W[v] = 0.5; free.push(v); } for (const b of beside[v].keys()) s.push(b); }
  for (let i = 0; i < 120; i++) for (const v of free) { let a = 0, b = 0; for (const [o, w] of beside[v]) { a += w * W[o]; b += w; } W[v] += 1.5 * (a / b - W[v]); } for (const v of free) W[v] = W[v] < 0.02 ? 0 : Math.min(1, W[v]);
  const [hy, hz] = H.hinge.map((v) => v * MM), hung = (p, w) => { const y = p[1] - hy, z = p[2] - hz, c = Math.cos(TURN * w), d = Math.sin(TURN * w); return [0, y * c - z * d - y, y * d + z * c - z]; };
  
  const is = new Array(N1).fill(HIDE), goes = []; for (let v = 0; v < N1; v++) goes.push([JAW, hung(P[v], W[v])]); const uv = Array.from(g.uv), met = new Map(), puts = (p, what, part, way, u = [0, 0]) => { const id = [what, ...p.map((v) => Math.round(v / U)), ...way.map((v) => Math.round(v / STEP))].join(); let v = met.get(id); if (v === undefined) { met.set(id, (v = P.length)); P.push(p); is.push(what); goes.push([part, way]); } C.push(v); uv.push(...u); };
  
  if (inner.length) { const N = 14, lower = inner.map((v) => twin.get(v)), near = (l, p) => l.reduce((b, v) => (off(P[v], p) < off(P[b], p) ? v : b)), R = H.lips, mid = R ? R.reduce((b, v, i) => (Math.abs(2 * P[v][0] - P[R[0]][0] - P[R.at(-1)][0]) < Math.abs(2 * P[R[b]][0] - P[R[0]][0] - P[R.at(-1)][0]) ? i : b), 0) : 0, edge = {}, on = {};
    for (const x of [1, -1]) { const V = R && (x > 0 ? R.slice(mid) : R.slice(0, mid + 1).reverse()), L = V ? V.map((v) => P[v]) : H.deep.map(([a, b, c]) => [x * a * MM, b * MM, c * MM]), far = L.slice(1).map((p, i) => off(p, L[i])), many = far.map(() => 1); for (let n9 = far.length; n9 < N; n9++) many[far.reduce((b, l, i) => (l / many[i] > far[b] / many[b] ? i : b), 0)]++; edge[x] = [L[0]]; on[x] = [V?.[0]]; many.forEach((m, i) => { for (let k = 1; k <= m; k++) { edge[x].push(mixed(L[i], L[i + 1], k / m)); on[x].push(V?.[2 * k < m ? i : i + 1]); } }); }
    
    const inn = lined((k, x) => edge[x][k], null).line, of = (k, x) => edge[x][k].slice(0, 3).map((v, e) => v + 1.5 * MM * inn[x].I[k][e]), L = lined(of, (k, j) => { const a = of(k, 1), b = of(k, -1), p = mixed(a, b, j / 4); p[1] += 0.16 * Math.abs(a[0] - b[0]) * Math.sin((Math.PI * j) / 4); return p; }), rim = (low, x, k) => { const u = on[x][k], v = u === undefined ? near(low ? lower : inner, edge[x][k]) : low ? twin.get(u) ?? u : u; return { p: P[v], w: low ? W[v] : 0 }; }, sunk = (k) => (rim(1, 1, k).w + rim(1, -1, k).w) / 2;
    mouthOf((c) => { if (!c.tongue || !H.dry) puts(c.p, c.tooth ? TOOTH : c.tongue ? TONGUE : c.deep > 0 && !H.dry && c.n[1] > 0.5 ? FLESH : DARK, JAW, c.w ? hung(c.p, c.w) : [0, 0, 0], [Math.round(LIT * (c.tooth ? 1 - 0.5 * (c.deep ?? 0) : c.tongue ? 1 - 0.75 * c.deep : 0.8 * (1 - 0.85 * (c.deep ?? 0)))), 0]); }, L, { hung: (k) => mix(sunk(Math.floor(k)), sunk(Math.min(N, Math.floor(k) + 1)), k % 1), cheek: (low, x, k = N) => rim(low, x, k) }, H.bare ? "bare" : word, null, 0);
    
    if (!R) for (const low of [false, true]) { const of9 = (v) => { const x = P[v][0] < 0 ? -1 : 1; let k = 0; for (let i = 1; i <= N; i++) if (off(L.line[x].P[i], P[v]) < off(L.line[x].P[k], P[v])) k = i; return [x, k]; }, lip = (v) => { const u = low ? twin.get(v) ?? v : v; return [P[u].slice(), low ? W[u] : 0]; }, in9 = ([x, k]) => { const [p, i] = [L.line[x].P[k], L.line[x].I[k]], a = low ? 0.3 : 0.8, y = low ? -0.8 : -0.2; return [[p[0] + i[0] * a * MM, p[1] + y * MM, p[2] + i[2] * a * MM], low ? sunk(k) : 0]; };
      for (const e of wall) { const u = Math.floor(e / 65536), w = e % 65536, a = of9(u), b = of9(w); for (const t of [[lip(u), lip(w), in9(a)], [lip(w), in9(b), in9(a)]]) for (const l of [t, t.slice().reverse()]) for (const [p, j] of l) puts(p, DARK, JAW, j ? hung(p, j) : [0, 0, 0], [LIT >> 1, 0]); } } }
  
  const B = 5;
  for (const { rim, hide, side = 0, carved } of H.eyes) {
    const seen9 = side ? (p) => [-side * p[2], p[1], side * p[0]] : (p) => p, back9 = side ? (p) => [side * p[2], p[1], -side * p[0]] : (p) => p, E = P.slice(0, n).map(seen9);
    const R = rim.map(([x, hi, lo], i) => [x + (i ? i === rim.length - 1 : -1) * 2.4, hi, lo].map((v) => v * MM)), box = [R[0][0], R.at(-1)[0]], low9 = Math.min(hide[1] * MM, ...R.map((r) => r[2])), high9 = Math.max(hide[1] * MM, ...R.map((r) => r[1])), F = []; for (let f = 0; f < g.c; f += 3) { const t = [E[C0[f]], E[C0[f + 1]], E[C0[f + 2]]], past = (e, lo, hi) => Math.max(t[0][e], t[1][e], t[2][e]) < lo || Math.min(t[0][e], t[1][e], t[2][e]) > hi; if (!past(0, box[0], box[1]) && !past(1, low9 - 12 * MM, high9 + 9 * MM)) F.push(f); }
     const front = (x, y) => { let z = -9, o = null; for (const f of F) { const [a, b, c] = [E[C0[f]], E[C0[f + 1]], E[C0[f + 2]]], d = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); if (d <= 1e-12) continue; const u = ((x - a[0]) * (c[1] - a[1]) - (y - a[1]) * (c[0] - a[0])) / d, v = ((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) / d; if (u < 0 || v < 0 || u + v > 1) continue; const h = a[2] + u * (b[2] - a[2]) + v * (c[2] - a[2]); if (h > z) { z = h; o = (x1, y1) => { const u1 = ((x1 - a[0]) * (c[1] - a[1]) - (y1 - a[1]) * (c[0] - a[0])) / d, v1 = ((b[0] - a[0]) * (y1 - a[1]) - (b[1] - a[1]) * (x1 - a[0])) / d; return [0, 1].map((k) => Math.round((1 - u1 - v1) * g.uv[f * 2 + k] + u1 * g.uv[f * 2 + 2 + k] + v1 * g.uv[f * 2 + 4 + k])); }; } } return { z, uv: o }; };
    const A = R.length - 1, skin9 = front(hide[0] * MM, hide[1] * MM).uv, tone = (i, j) => skin9((hide[0] + 0.5 * (i - A / 2)) * MM, (hide[1] - 0.5 * (j - B / 2)) * MM);
    
    const round = () => { const rows = [-0.03, 0.22, 0.47, 0.72, 0.95, 1.07], G = R.map(([x, hi, lo], i) => rows.map((t) => { const y = mix(hi, lo, t), z = front(Math.min(box[1] - 1.8 * MM, Math.max(box[0] + 1.8 * MM, x)), mix(hi, lo, Math.min(0.96, Math.max(0.05, t)))).z + 0.8 * MM;  return { x, y, z: i && i < A ? z : Math.max(z - 12 * MM, Math.min(z, front(x, y).z + 0.2 * MM)) }; }));
    
    for (let n9 = 0; n9 < 6; n9++) for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) for (let k = 0; k < 9; k++) { const u = ((k % 3) + 0.5) / 3, t = (((k / 3) | 0) + 0.5) / 3, q = [G[i][j], G[i][j + 1], G[i + 1][j], G[i + 1][j + 1]], by = [(1 - u) * (1 - t), (1 - u) * t, u * (1 - t), u * t], [x, y, z] = ["x", "y", "z"].map((e) => q.reduce((s, c, m) => s + by[m] * c[e], 0)), r = mix(rows[j], rows[j + 1], t); if (r < 0.05 || r > 0.96 || x < box[0] + 1.8 * MM || x > box[1] - 1.8 * MM) continue; const more = front(x, y).z + 1.1 * MM - z; if (more > 0) q.forEach((c, m) => { $z(c.z += $adds((more * by[m]) / Math.max(...by))); }); }
    
    for (let n9 = 0; n9 < 24; n9++) for (let i = 1; i < A; i++) for (let j = 0; j <= B; j++) G[i][j].z = Math.max(G[i][j].z, (G[i - 1][j].z + G[i + 1][j].z) / 2, j && j < B ? (G[i][j - 1].z + G[i][j + 1].z) / 2 : -9);
    return G.map((col, i) => { const [x, hi, lo] = R[i], top = front(Math.min(box[1] - 1.8 * MM, Math.max(box[0] + 1.8 * MM, x)), mix(hi, lo, 0.05)).z - 1 * MM; return col.map((c, j) => { const o = [x, hi + (1 - 0.3 * j) * MM, top]; return { p: back9(o), way: [0, c.y - o[1], c.z - o[2]], u: tone(i, j) }; }); }); };
    
    const flat = () => R.map(([x, hi, lo], i) => { const z = [front(x, hi + 8 * MM).z, front(x, lo - 5 * MM).z].map((v) => v - 4 * MM), [y0, y1, y2] = [hi + 3 * MM, lo + 1.5 * MM, lo - 2 * MM], at = (j) => { const y = j < B ? mix(y0, y1, j / (B - 1)) : y2; return [y, mix(...z, (y0 - y) / (y0 - y2))]; }; return Array.from({ length: B + 1 }, (_, j) => { const [y, z9] = at(j), o = [x, y0 + 0.3 * (B - j) * MM, z[0] - 1 * MM]; return { p: back9(o), way: [0, y - o[1], z9 - o[2]], u: tone(i, j) }; }); }), laid = carved ? flat() : round();
    for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) for (const c of [laid[i][j], laid[i][j + 1], laid[i + 1][j + 1], laid[i][j], laid[i + 1][j + 1], laid[i + 1][j]]) puts(c.p, j === B - 1 ? DARK : HIDE, side ? LID + (side < 0 ? 1 : 2) : carved ? SHUTTER : LID, c.way, j === B - 1 ? [LIT, 0] : c.u);
  }
  const N2 = P.length, out = { ...g, n: N2, c: C.length, P: new Int16Array(N2 * 3), C: Uint16Array.from(C), uv: Uint16Array.from(uv), is9: Uint8Array.from(is), goes: new Uint8Array(N2 * 3) };
  P.forEach((p, v) => { for (let k = 0; k < 3; k++) out.P[v * 3 + k] = Math.round((p[k] + MID[k]) / U); const [part, way] = goes[v], b = (x) => Math.max(0, Math.min(255, Math.round(x / STEP) + 128)); out.goes.set([part, b(way[1]), b(way[2])], v * 3); });
  done.set(of, out); return out;
}

;$run.rule=2;$module("avatar/jaws.js",$m,{});
