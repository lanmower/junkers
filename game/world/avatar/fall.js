import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./fall.js";$run.rule=3;


import { ALONG, clamp, fy, held, legSaid, mix, smooth, surely } from "./person.js";
import { gusset } from "./cuts.js";
import { avatarHash } from "./prints.js";
import { garmentOf, wordAt } from "./words.js";

const WAYS = { cloth: [9, 0.3], leather: [5, 0.75], knit: [8, 0.3], metal: [7, 0.4], plastic: [5, 0.75], satin: [8, 0.16], velvet: [7, 0.28], wool: [7, 0.4], tweed: [6, 0.55], lace: [14, 0.32], tulle: [24, 0.62], fishnet: [16, 0.25], sequins: [7, 0.2], vinyl: [5, 0.78], mail: [9, 0.08], scale: [6, 0.5], corduroy: [6, 0.6], canvas: [5, 0.8], quilt: [4, 0.9], holo: [7, 0.45], cable: [6, 0.4], brocade: [6, 0.6], lame: [9, 0.18], ribbed: [10, 0.2], mesh: [15, 0.2], bandage: [6, 0.9] };
export const fallsAs = (fabric, matter) => WAYS[fabric] ?? WAYS[matter] ?? WAYS.cloth;

export const HELD = 0.985, TUTU = 0.16;
export const hung = (w) => !w.under && ((w.kind === "skirt" && w.shape !== "tutu") || (w.kind === "top" && !w.leg && fy(w.ends ?? w.hem) < 0.88));


export const outs = (w) => w.kind === "top" && !w.leg && (fy(w.hem) < 0.88 || (!w.tucked && (w.fit >= 0.3 || w.open > 0) && fy(w.hem) < 0.98));
export function orderOf(P) {
  
  const grown = legSaid(P) !== null, sockTop = (w, wi) => fy(w.ends ?? (grown ? wordAt(garmentOf(P.told?.[wi]) ?? "")?.top : undefined) ?? w.top), hangs = P.wear.findIndex((w) => !w.under && (outs(w) || (grown && w.kind === "skirt"))), sure = surely(P), made9 = (w, wi) => { const m = sure && w.kind === "top" ? wordAt(garmentOf(P.told?.[wi]) ?? "") : undefined; return m !== undefined && (m.on === "coat" || m.open > 0.15); }, coat = P.wear.findIndex((w, wi) => !w.under && ((outs(w) && w.open > 0.15) || made9(w, wi)));
   const lies = (wi) => (P.wear[wi].kind === "skirt" && coat >= 0 && wi > coat ? coat - 0.5 : wi), over = grown && hangs >= 0 ? Math.min(...P.wear.map((w, wi) => (!w.under && (wi === hangs || w.kind === "skirt") ? lies(wi) : Infinity))) : hangs;
  const at = P.wear.map((w, wi) => (w.under ? -1 : w.kind === "cape" ? 900 : w.kind === "skirt" ? lies(wi) : w.kind === "belt" ? Math.max(wi, ...P.wear.map((x, j) => (!x.under && (x.kind === "legs" || x.kind === "skirt" || (x.plain && x.kind === "top")) ? j + 0.5 : 0))) : (w.kind === "legs" ? w.top <= 1.1 : grown && (w.kind === "shoes" || (w.kind === "band" && ["thigh", "knee", "calf", "ankle"].includes(w.on)) || (w.kind === "socks" && sockTop(w, wi) > 0.5))) && hangs >= 0 && wi > over ? over - (grown ? 0.4 : 0.5) : wi));
   P.wear.forEach((w, wi) => { if (w.kind === "shoes") P.wear.forEach((x, j) => { if ((x.kind === "legs" || (x.kind === "top" && x.leg && !x.leg.cut)) && !x.under) at[wi] = Math.max(at[wi], at[j] + 0.02); }); }); P.wear.forEach((w, wi) => { if (w.kind === "socks" && !w.under && w.matter !== "metal" && P.told[wi]?.fit === undefined) P.wear.forEach((x, j) => { if (x.kind === "legs" && !x.under && x.fit >= 0.1 && fy(x.hem) <= (grown ? sockTop(w, wi) +  0.05 : fy(w.top))) at[wi] = Math.min(at[wi], at[j] - 0.01); }); });
   if (!held(P) && P.wear.some((w) => w.kind === "cape")) P.wear.forEach((w, wi) => { if (w.kind === "plate" && (w.on === "shoulders" || w.on === "pauldrons")) at[wi] = 901; });
   if (!held(P)) P.wear.forEach((w, wi) => { if (w.kind !== "plate" || !/^(?:thighs|knees|shins)$/.test(w.on)) return; const on = Math.max(-1, ...P.wear.map((x, j) => ((x.kind === "legs" || x.kind === "shoes") && !x.under ? at[j] : -1))); at[wi] = Math.max(on + 0.03, hangs >= 0 && wi > over ? over - 0.3 : wi); });
  P.wear.forEach((w, wi) => { if (w.chaps) P.wear.forEach((x, j) => { if (x.kind === "legs" && !x.under && !x.chaps) at[wi] = Math.max(at[wi], at[j] + 0.01); }); });
   if (!held(P)) P.wear.forEach((w, wi) => { if (w.kind === "veil" && w.front >= 0.25) at[wi] = Math.max(at[wi], ...P.wear.map((x, j) => (x.kind === "top" || x.kind === "plate" ? at[j] + 0.3 : 0))); });
   if (!held(P)) P.wear.forEach((w, wi) => { if (w.kind === "gloves" && !(w.flareSleeve > 0)) P.wear.forEach((x, j) => { if (x.kind === "top" && !x.under && x.flareSleeve > 0 && x.sleeve * ALONG > 0.188) at[wi] = Math.min(at[wi], at[j] - 0.01); }); });
  return at;
}



export const goesOf = (far) => mix(0.84, 0.45, smooth(0.235, 0.42, far)), nearShare = (e, y) => clamp(1 - e / mix(0.45, 0.2, smooth(0.15, 0.6, y)));
export const legShare = (y, near, goes, fore = 0, fold = 0) => mix(smooth(0.98, 0.82, y), smooth(0.87 + fold, 0.73 + fold, y), fore) * mix(goes, 1, near), leftShare = (x, far, y, near, gap = mix(0.115, 0.06, smooth(0.35, 0.6, y))) => clamp(0.5 + (0.5 * x) / mix(Math.max(0.115, 0.95 * far - 0.09), gap, near * near)), lowShare = (y, near) => smooth(0.7, 0.15, y) * mix(0.6, 1, near);
export function hungShares(leg, s, low) { const l = low * smooth(0.5, 0.95, s), r = low * smooth(0.5, 0.95, 1 - s); return [1 - leg, leg * s * (1 - l), leg * (1 - s) * (1 - r), leg * s * l, leg * (1 - s) * r]; }

export const underOf = (q) => 0.165 + 0.01 * q;

export const bellCut = (r, flare, long, t, prof = t, loose = 0.033) => r * (1 + 0.06 * t) + 0.36 * flare * long * prof + loose * t * long;

export const SHAPED = { pencil: () => 0, fishtail: (t) => 1.25 * smooth(0.42, 1.05, t) ** 1.3, hoop: (t) => 1.0 * Math.sin(Math.min(1, t * 1.1) * 1.5708) ** 0.85, bubble: (t) => 1.5 * Math.sin(Math.PI * Math.min(1, t * 0.97)) ** 0.7, tulip: (t) => 1.1 * Math.sin(Math.PI * t * 0.78) }, HOLDS = { hoop: 0.97, bubble: 0.8, bustle: 0.45, tulip: 0.75, petals: 1, leaves: 1, strips: 1 };


export function capeCut(w, wrap, kept, k = +(wrap !== 0), stiff = false) { const far = smooth(0, 0.7, wrap); return ({ wide: 1.35 + 1.2 * wrap, round: kept ? +(wrap !== 0) : k, held: kept ? (wrap ? 0.32 : 0.17) : k >= 1 ? 0.32 : 0.17 + 0.15 * k, cut: (t, len) => 1 + (kept ? (wrap ? 0.1 : 0.3 + w.flare) : (0.28 + 0.6 * w.flare) * (1 - (stiff ? 0 : 0.7) * far)) * t * len }); }


export const flareOf = (w, hang, near = 1) => (w.kind === "top" ? w.flare + (hang === "loose" ? 0.12 : 0.05) * near : w.shape === "pencil" ? 0 : w.flare), gapOf = (w, open) => (open > 0 ? 0.035 + (w.kind === "skirt" && !w.coat ? 0.22 : 0.1) * open : 0), seedOf = (w, y1) => avatarHash([w.tone[0] * 0.37 + y1, w.tone[1] * 0.11]);

export const calmOf = (w, hers, len, pleats = w.pleats) => (hers?.figure && !pleats && !(w.tiers > 0) && (!w.shape || w.shape === "straight") ? smooth(0.5, 0.75, len) : 0);
export function belled(w, y0, y1, flare, hers, { own = drapes(w, hers), k = 0.6, stiff = false, few = false, pleats = w.pleats > 0 ? pressedIn(w, hers) : 0 } = {}) {
  const len = y0 - y1, [folds, of] = fallsAs(w.fabric, w.matter), gather = hers?.figure && w.shape === "bubble", prof = gather ? (t) => SHAPED.bubble(t ** 1.57) : SHAPED[w.shape] ?? (own ? (t) => cutBy(t, len, w.gowned) : (t) => t), wide = own ? Math.max(DRAPED.flare, flare) : flare, loose = ({ fishtail: 0.25, pencil: 0.12 }[w.shape] ?? 1) * (0.015 + 0.03 * k), hers9 = !!hers?.figure, sewn = Math.max(0.06, y0 - fy(0.91)), calm = calmOf(w, hers, len, pleats);
  const many = (much) => Math.max(3, Math.min(few ? 8 : 26, Math.round(folds * (0.75 + 0.5 * flare) * much)));
  return { pleats, gather, folds: many(1), stands: gather ? 0.28 : HOLDS[w.shape] ?? Math.max(of * (own ? DRAPED.stands(len, w.gowned) : 1), stiff ? 0.75 : 0), cut: (t, r) => TAU * (bellCut(r, wide, len, t, prof(t), loose) + (pleats ? 0.1 * r * smooth(0.05, 0.2, t) : 0)), calm: gather ? Object.assign((t) => [0.36 * smooth(0, 0.41, t) * (1 - 0.46 * smooth(0.81, 1, t)), 0.44], { folds: many(1.19) }) : calm > 0 ? Object.assign((t) => [0.49 * calm * clamp((t * len - sewn) / (len - sewn)) ** 0.58, 0.5 * smooth(0.45, 0.65, y0 - t * len)], { folds: many(mix(1, w.fabric === "satin" ? 0.75 : 1.3, calm)) }) : null, columns: PRESS.length * 2 * Math.ceil(pleats / 2), stand: (t, on, r) => (hers9 ? on + bellOut({ ...w, flare }, t, len, hers, 0, 0, sewn) - underOf(t) : r + bellOut(w, t, len, hers, prof(t)) - bellOut(w, 0, len, hers, 0)),  sewn: hers9 ? mix(sewn, 0.06, raysOf(w, hers)) : undefined, seed: seedOf(w, y1) };
}


export const PRESS = [[0, 0], [0.77, 1], [0.77, 1], [1, 0]],  raysOf = (w, hers) => (hers?.figure ? smooth(0.45, 0.7, w.flare) : 0), pressedIn = (w, hers) => Math.round(12 + (10 + 8 * raysOf(w, hers)) * w.pleats);


const gownOf = (long, gowned = 0) => gowned * smooth(0.75, 1, long);
export const DRAPED = { flare: 0.16, stands: (long, gowned) => mix(0.95, 0.4, gownOf(long, gowned)), inward: (long, gowned) => 0.08 * gownOf(long, gowned) }, drapes = (w, hers) => hers?.much > 0 && !(w.open > 0) && !(w.pleats > 0) && !(w.tiers > 0) && (w.gowned > 0 || !(w.slit || w.wrap)) && w.tutu === undefined && (!w.shape || w.shape === "straight"), cutBy = (t, long, gowned) => { const gown = gownOf(long, gowned), s = t * long, hip = 0.47 * long; return gown > 0 ? mix(t, (0.08 * s + 0.92 * Math.max(0, s - hip) * smooth(hip, hip + 0.35 * long, s)) / (0.08 * long + 0.92 * (long - hip)), gown) : t; };
export const pressAt = (k) => { const n = PRESS.length, i = Math.floor(k), q = i % n, a = PRESS[q][0], b = q + 1 < n ? PRESS[q + 1][0] : 1; return i - q + n * (a + (b - a) * (k - i)); };

export function bellOut(w, q, long, hers, prof = drapes(w, hers) ? cutBy(q, long, w.gowned) : q, holds, sewn = HELD - fy(0.91)) {
  const own = drapes(w, hers), f = Math.max(own ? DRAPED.flare : 0, w.flare + (w.kind === "top" ? 0.1 : 0)), [folds0, of] = fallsAs(w.fabric, w.matter), folds = folds0, stands = holds ?? of * (own ? DRAPED.stands(long, w.gowned) : 1), under = underOf(q), cut = bellCut(0.15, f, long, q, prof), pressed = w.pleats > 0 ? 14 + 34 * w.pleats : 0, n = pressed || folds * (0.75 + 0.5 * f);
  if (pressed && hers?.figure) return under + 0.36 * w.flare * Math.max(0, long * q - sewn); if (cut <= under) return under; if (pressed) return Math.sqrt(Math.max(under * under, cut * cut - ((1.86 * n * (0.016 + 0.012 * q)) / (2 * Math.PI)) ** 2)) + 0.005;
  const r = Math.max(under + stands * (cut - under), cut / 1.53); return r + (0.3 * Math.sqrt(Math.max(0, cut * cut - r * r)) * (2 * Math.PI)) / (1.86 * n);
}


export function closeOf(P, w, hang) {
  if (w.open > 0) return 0;
  
  if (gusset(w.leg?.cut)) return 1;
  if (!P.hers?.figure && (w.under || (!w.cup?.triangle && !surely(P)))) return 0;
  if (w.kind === "socks") return !w.cuff && hang === "tight" ? 1 : 0;
  if (w.kind === "skirt") return w.shape === "pencil" ? 1 : 0;
  if (w.kind !== "legs" && w.kind !== "top") return 0;
  if (w.line === "kerchief") return 1;
  if (hang === "loose" || hang === "baggy") return 0;
  if (w.kind === "legs") return smooth(0.2, 0.12, w.fit);
  return hang === "tight" || hang === "slim" ? smooth(0.2, 0.04, w.fit) : hang === "stiff" ? smooth(0.1, 0.02, w.fit) : 0;
}

const STIFF = ["denim", "leather", "wool", "tweed", "corduroy", "canvas", "quilt", "brocade"];
export const comesIn = (w) => (STIFF.includes(Object.hasOwn(WAYS, w.fabric) ? w.fabric : w.matter) ? 0.1 : 0.2);

const TAU = 2 * Math.PI; function reach(k, j, X, K, y0, dy, env) { const o = (j * K + k) * 3, p = o + K * 3, u0 = (y0 - X[o + 1]) / dy, u1 = (y0 - X[p + 1]) / dy, l0 = Math.hypot(X[o], X[o + 2]), l1 = Math.hypot(X[p], X[p + 2]), q = ((Math.floor((Math.atan2(X[o], X[o + 2]) / TAU) * 72) % 72) + 72) % 72; for (let h = Math.round(u0); h <= Math.round(u1); h++) { const l = l0 + (l1 - l0) * Math.max(0, Math.min(1, (h - u0) / Math.max(1e-6, u1 - u0))); for (const e of [q, (q + 1) % 72, (q + 71) % 72]) if (l > env[h * 72 + e]) env[h * 72 + e] = l; } }
export function taut(ring) {
  const m = ring.length; if (WAYS9.sin.length !== m) WAYS9 = waysOf(m);
  
  const { sin, cos, x: px, z: pz, on } = WAYS9, out = new Float32Array(m), s = WAYS9.was; let first = 0, n = 0; for (let k = 0; k < m; k++) { const r = ring[k]; out[k] = r; px[k] = sin[k] * r; pz[k] = cos[k] * r; if (r > ring[first]) first = k; }
  for (let c = 0; c <= m; c++) { const i = (first + c) % m; while (n > 1) { const o = on[n - 2], a = on[n - 1]; if ((px[a] - px[o]) * (pz[i] - pz[o]) - (pz[a] - pz[o]) * (px[i] - px[o]) >= 0) n--; else break; } on[n++] = i; }
  for (let e = 0; e + 1 < n; e++) { const p = on[e], q = on[e + 1], ex = px[q] - px[p], ez = pz[q] - pz[p], d0 = px[p] * ez - pz[p] * ex; for (let k = (p + 1) % m; k !== q; k = (k + 1) % m) { const d = sin[k] * ez - cos[k] * ex; if (Math.abs(d) > 1e-9) out[k] = Math.max(out[k], d0 / d); } }
  
  for (let it = 0; it < 8; it++) { s.set(out); for (let k = 0; k < m; k++) out[k] = Math.max(ring[k], 0.5 * s[k] + 0.25 * (s[k ? k - 1 : m - 1] + s[k + 1 < m ? k + 1 : 0])); }
  return out;
}

const waysOf = (m) => ({ sin: Float64Array.from({ length: m }, (_, k) => Math.sin(((k + 0.5) / m) * TAU)), cos: Float64Array.from({ length: m }, (_, k) => Math.cos(((k + 0.5) / m) * TAU)), x: new Float64Array(m), z: new Float64Array(m), on: new Int32Array(m + 2), was: new Float32Array(m) }); let WAYS9 = waysOf(0);
function foldAt(ends, N, a) { let u = a + 0.5; u -= Math.floor(u); const e0 = ends[0]; if (u < e0) u += 1; let i = Math.min(N - 1, Math.floor(u * N)); while (i > 0 && ends[i] > u) i--; while (i < N - 1 && ends[i + 1] <= u) i++; const end = i === N - 1 ? 1 + e0 : ends[i + 1]; return [i, Math.max(0, Math.min(1, (u - ends[i]) / (end - ends[i])))]; }
function strung(D, down, rad, K, R, y0, floor, k, L) { let much = L; for (let it = 0; it < 5; it++) { for (let j = 1; j <= R; j++) { const step = much * (down[j] - down[j - 1]), e = rad[j * K + k] - rad[(j - 1) * K + k], dy = Math.sqrt(Math.max(step * step - e * e, 0.04 * step * step)), y = y0 - D[j - 1]; D[j] = D[j - 1] + (y - dy < floor && y > floor ? y - floor + step * (1 - (y - floor) / dy) : y <= floor ? step : dy); } much *= L / Math.max(0.4 * L, D[R]); } }




export function fall({ bins, R, down, way, y0, hull, cut, long, folds, stands, gather, pleats, seed, floor, lies, free, calm, crisp, threads, cones, stand, nears, belly, off, thread, snug, sewn = 0.045 }) {
  const K = bins + 1, N = pleats || folds, X = new Float32Array(K * (R + 1) * 3),  flat = off ? new Float32Array(K * (R + 1) * 3) : null, fold = new Float32Array(K * (R + 1)), open = new Float32Array(K * (R + 1)), crest = new Float64Array(K), rad = new Float64Array(K * (R + 1)), base = new Float64Array(K * (R + 1)), h = (i, q) => avatarHash([i * 1.31 + seed, q * 2.17 + seed * 0.37]);
  
  const ends = Float64Array.from({ length: N + 1 }, (_, i) => (i + (pleats ? 0 : 0.5 * (h(i % N, 1) - 0.5))) / N), deep = Float64Array.from({ length: N }, (_, i) => (pleats ? 1 : 0.65 + 0.6 * h(i, 2))), from = Float64Array.from({ length: N }, (_, i) => (pleats ? 0 : 0.28 * h(i, 3)));
  const lobe = new Float64Array(K), which = new Int32Array(K), angs = new Float64Array(K * (R + 1)), r = new Float64Array(K), f = new Float64Array(K),  xs = off ? new Float64Array(K) : null, zs = off ? new Float64Array(K) : null, sn = off ? new Float64Array(K) : null, cs = off ? new Float64Array(K) : null, plain = off ? new Float64Array(K * (R + 1)) : null;
  for (let j = 0; j <= R; j++) for (let k = 0; k < K; k++) base[j * K + k] = hull(way(k, j), j, k);
  
  const farthest = (k) => { let far = 0; for (let j = 1; j <= R; j++) if (base[j * K + k] > base[far * K + k] + 1e-4) far = j; return far; };
  const tight = (k, from, to) => { const on = [from]; for (let j = from + 1; j <= to; j++) { while (on.length > 1) { const a = on[on.length - 2], b = on[on.length - 1]; if ((base[b * K + k] - base[a * K + k]) * (down[j] - down[a]) <= (base[j * K + k] - base[a * K + k]) * (down[b] - down[a])) on.pop(); else break; } on.push(j); } return on; };
  
  for (let k = 0; k < K; k++) { const on = tight(k, 0, farthest(k)); for (let e = 0; e + 1 < on.length; e++) for (let j = on[e] + 1; j < on[e + 1]; j++) { const o = j * K + k, line = base[on[e] * K + k] + ((base[on[e + 1] * K + k] - base[on[e] * K + k]) * (down[j] - down[on[e]])) / (down[on[e + 1]] - down[on[e]]); base[o] = snug ? line + (base[o] - line) * snug : line; } }
  
  if (nears) for (let k = 0; k < K; k++) { const on = tight(k, farthest(k), R); for (let e = 0; e + 1 < on.length; e++) { const a = on[e], b = on[e + 1], s = (1 - (snug ?? 0)) * (1 - smooth(0, nears, base[a * K + k] - base[b * K + k])); for (let j = a + 1; s > 0 && j < b; j++) { const o = j * K + k; base[o] += s * Math.max(0, base[a * K + k] + ((base[b * K + k] - base[a * K + k]) * (down[j] - down[a])) / (down[b] - down[a]) - base[o]); } } }
  
  if (belly) for (let k = 0; k < K; k++) { const f = smooth(0.1, 0.5, Math.cos(way(k, 0) * TAU)); for (let j = 1; f > 0 && j <= R; j++) base[j * K + k] = Math.max(base[j * K + k], base[(j - 1) * K + k] - (0.14 + 2 * (1 - f)) * long(way(k, j)) * (down[j] - down[j - 1])); }
  
  for (let j = R; j-- > 1; ) for (let k = 0; k < K; k++) base[j * K + k] = Math.max(base[j * K + k], base[(j + 1) * K + k] - ((2.2 - 1.8 * smooth(0.75, 0.4, y0 - long(way(k, j)) * down[j])) * long(way(k, j))) * (down[j + 1] - down[j]));
  
  const ease = new Float64Array(K).fill(1); let held = 0; const round = off ? (g, A) => { let s = 0, px = 0, pz = 0;  for (let k = 0; k < K; k++) { r[k] = base[g + k] + held; xs[k] = sn[k] * r[k]; zs[k] = cs[k] * r[k]; } for (let k = 0; k < K; k++) { const a = Math.max(0, k - 1), b = Math.min(bins, k + 1), d = A * f[k] * ease[k]; let nx = zs[b] - zs[a], nz = xs[a] - xs[b]; const l = (nx * xs[k] + nz * zs[k] < 0 ? -1 : 1) * (Math.hypot(nx, nz) || 1), x = xs[k] + (nx / l) * d, z = zs[k] + (nz / l) * d; if (k) s += Math.hypot(x - px, z - pz); px = x; pz = z; r[k] += d; } return s; } : (g, A) => { const ang = angs.subarray(g, g + K); let s = 0; for (let k = 0; k < K; k++) r[k] = base[g + k] + (held + A * f[k]) * ease[k]; for (let k = 0; k < bins; k++) { const q = ang[k + 1] - ang[k], c = Math.cos(q), x = r[k], y = r[k + 1]; s += Math.sqrt(Math.max(0, x * x + y * y - 2 * x * y * c)); } return s; };
  for (let j = 0; j <= R; j++) { const g = j * K, ang = angs.subarray(g, g + K); let mean = 0; for (let k = 0; k < K; k++) { const a = way(k, j), [i, u] = stand ? [0, 0] : foldAt(ends, N, thread ? thread(k) : a); ang[k] = a * TAU; if (sn) { sn[k] = Math.sin(ang[k]); cs[k] = Math.cos(ang[k]); } if (free) ease[k] = free(a, j); which[k] = i; lobe[k] = stand ? PRESS[k % PRESS.length][1] : pleats ? (u < 0.72 ? u / 0.72 : 1 - (u - 0.72) / 0.28) : Math.pow(0.5 - 0.5 * Math.cos(TAU * u), 0.75); mean += base[g + k] / K; }
    const part = Math.abs(ang[bins] - ang[0]) / TAU; held = 0; f.fill(0); const bare = round(g, 0), wide = Math.max(bare, cut(j) * part), more = wide / bare - 1, x = Math.min(1, more * 1.8); for (let k = 0; k < K; k++) { crest[k] = pleats ? smooth(sewn, sewn < 0.1 ? 0.13 : sewn + 0.2, long(way(k, j)) * down[j]) : cones ? deep[which[k]] * down[j] : deep[which[k]] * smooth(from[which[k]], from[which[k]] + 0.35, x + 0.02); f[k] = crest[k] * lobe[k]; }
  
    held = stand ? Math.max(0, stand(j, mean) - mean) : pleats ? 0 : (stands * (wide - bare)) / (TAU * part); const most = pleats ? Math.min((0.6 * TAU * mean) / N, 0.016 + 0.012 * down[j]) : 0.62 * ((TAU * (mean + held)) / N); let A = 0; if (stand) A = most; else if (pleats || round(g, most) < wide) { A = most; let lo = held, hi = held + (wide - bare) / (TAU * part); for (let q = 0; q < 12; q++) { held = (lo + hi) / 2; if (round(g, A) < wide) lo = held; else hi = held; } } else { let lo = 0, hi = most; for (let q = 0; q < 12; q++) { A = (lo + hi) / 2; if (round(g, A) < wide) lo = A; else hi = A; } }
    round(g, A); if (calm) { const [deep9, in9] = calm(j), B = (deep9 * TAU * (mean + held)) / N; for (let k = 0; k < K; k++) { const c = deep[which[k]]; r[k] = Math.max(base[g + k], base[g + k] + (held + 0.5 * A * crest[k]) * ease[k] + B * c * (lobe[k] - in9) * (crisp ? crisp(angs[g + k] / TAU, j) : 1)); crest[k] = c; f[k] = c * lobe[k]; } A = B; }
    for (let k = 0; k < K; k++) { rad[g + k] = j ? Math.min(r[k], Math.max(base[g + k], rad[g - K + k] + 0.8 * long(way(k, j)) * (down[j] - down[j - 1]))) : r[k]; if (plain) plain[g + k] = Math.min(rad[g + k], base[g + k] + held); const a = A > 1e-4 ? A / Math.max(A, 0.02) : 0; fold[g + k] = a * f[k]; open[g + k] = 1 - a * (crest[k] - f[k]); } }
  
  const D = new Float64Array(R + 1);
  let low = y0 - 1e-3; for (let k = 0; k < K; k++) { const L = long(way(k, R)); if (threads) strung(D, down, rad, K, R, y0, floor, k, L); for (let j = 0; j <= R; j++) { const d = threads ? D[j] : L * down[j], out = Math.max(0, d - (y0 - floor)), o = (j * K + k) * 3, a = angs[j * K + k], rr = rad[j * K + k], b = out > 0 ? lies(a / TAU) : 0; X[o] = Math.sin(a) * (rr + out * (1 - 0.65 * b)); X[o + 1] = y0 - d + out + (out > 0 ? Math.min(1, out * 8) * (1 + fold[j * K + k]) * (threads ? 0.005 : 0.003 +  0.03 * Math.exp(-out / 0.6)) : 0); if (gather) X[o + 1] += 0.022 * smooth(0.5, 1, down[j]) * (0.56 - fold[j * K + k]); X[o + 2] = Math.cos(a) * (rr + out); if (plain) { const g = j * K, a0 = g + Math.max(0, k - 1), b0 = g + Math.min(bins, k + 1), fd = rr - plain[g + k]; let nx = Math.cos(angs[b0]) * plain[b0] - Math.cos(angs[a0]) * plain[a0], nz = Math.sin(angs[a0]) * plain[a0] - Math.sin(angs[b0]) * plain[b0]; const l = (nx * Math.sin(a) + nz * Math.cos(a) < 0 ? -1 : 1) * (Math.hypot(nx, nz) || 1); X[o] += (nx / l - Math.sin(a)) * fd; X[o + 2] += (nz / l - Math.cos(a)) * fd; flat[o] = X[o] - (nx / l) * fd; flat[o + 1] = X[o + 1]; flat[o + 2] = X[o + 2] - (nz / l) * fd; } if (X[o + 1] < low) low = X[o + 1]; } }
  
  const H = 48, dy = (y0 - low) / H, env = new Float32Array(72 * (H + 1)); for (let k = 0; k < K; k++) for (let j = 0; j < R; j++) reach(k, j, X, K, y0, dy, env);
  return { X, flat, open, out: (y, a) => { const u = Math.max(0, Math.min(H, (y0 - y) / dy)), h = Math.min(H - 1, Math.floor(u)), q = ((Math.floor((a / TAU) * 72) % 72) + 72) % 72, a0 = env[h * 72 + q], a1 = env[(h + 1) * 72 + q]; return a0 && a1 ? a0 + (a1 - a0) * (u - h) : a0 || a1; } };
}

export function crisp(N, K, to, closed, by) {
  const n = closed ? K - 1 : K, x = new Float32Array(K), z = new Float32Array(K), ux = new Float32Array(n), uz = new Float32Array(n);
  for (let j = 0; j <= to; j++) { const much = by(j), o = j * K * 3; if (!(much > 0)) continue; let sx = 0, sz = 0, wx = 0, wz = 0; const at = (k) => o + (closed ? (k + n) % n : Math.min(n - 1, Math.max(0, k))) * 3; for (let k = -4; k <= 4; k++) { sx += N[at(k)]; sz += N[at(k) + 2]; } for (let k = -9; k <= 9; k++) { wx += N[at(k)]; wz += N[at(k) + 2]; }
    for (let k = 0; k < n; k++) { x[k] = N[o + k * 3] - sx / 9; z[k] = N[o + k * 3 + 2] - sz / 9; sx += N[at(k + 5)] - N[at(k - 4)]; sz += N[at(k + 5) + 2] - N[at(k - 4) + 2]; }
    for (let k = 0; k < n; k++) { ux[k] = wx / 19; uz[k] = wz / 19; wx += N[at(k + 10)] - N[at(k - 9)]; wz += N[at(k + 10) + 2] - N[at(k - 9) + 2]; }
    for (let k = 0; k < K; k++) { const v = o + k * 3, X = x[k % n], Z = z[k % n], m = much / (1 + 14 * (X * X + Z * Z)), a = N[v] + m * X, b = N[v + 1], c = N[v + 2] + m * Z, l = Math.sqrt(a * a + b * b + c * c) || 1, ox = ux[k % n], oz = uz[k % n], r = Math.sqrt(ox * ox + oz * oz) || 1, f = 5 * Math.max(0, 0.93 - (a * ox + c * oz) / (l * r)); const A = a / l + (f * ox) / r, B = b / l, C = c / l + (f * oz) / r, q = Math.sqrt(A * A + B * B + C * C) || 1; N[v] = A / q; N[v + 1] = B / q; N[v + 2] = C / q; } }
}

;$run.rule=2;$module("avatar/fall.js",$m,{});
