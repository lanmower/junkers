import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./hangs.js";$run.rule=3;

import { ALONG, ANCHORS, BI, PICKS, SLIGHTLEG, TALL, clamp, fy, heavyOf, held, legSaid, madeWorn, manly, mix, mixedOf, noPerson, place, slightOf, smooth, surely, trunkSays, yf } from "./person.js";
import { fuller, hersAt } from "./legs.js";

import { WIDES, BACK, RINGS, ROUND } from "./soft.js";
import { HELD, bellCut, belled, capeCut, fall, flareOf, gapOf, goesOf, hung, leftShare, legShare, nearShare, orderOf, pressAt } from "./fall.js";
import { hangOf } from "./hold.js"; import { EASES } from "./lays.js"; import { lainUnder } from "./lain.js";
import { beltOn, cutLong, lineTo } from "./cuts.js";
import { cutOf, fitHung } from "./trouserfit.js";
import { wordAt } from "./words.js";
import { rearLess } from "./rear.js";
import { brawnOf, builtOf, rowOf } from "./built.js";
import { highOn } from "./heights.js";
import { ROOT, opened } from "./sleeves.js";
import { endsOf, halfOf } from "./forms.js";
export { ALONG, HELD, bellCut, fy, hung, yf };

const WEIGHS = { cloth: 0.25, leather: 0.9, knit: 0.4, metal: 6, plastic: 0.6, rubber: 0.8, fur: 0.9, paper: 0.12, satin: 0.14, velvet: 0.4, wool: 0.45, tweed: 0.5, lace: 0.1, tulle: 0.05, fishnet: 0.06, sequins: 0.5, vinyl: 0.6, mail: 8, scale: 3, corduroy: 0.4, canvas: 0.5, quilt: 0.6, holo: 0.2, cable: 0.6, brocade: 0.5, lame: 0.2, ribbed: 0.35, mesh: 0.1, bandage: 0.3 };

const airOf = (w) => 0.66 / (WEIGHS[w.fabric] ?? WEIGHS[w.matter] ?? 0.25);
export const SHOULDERS = 1.33;
const TAU = 2 * Math.PI;

export function hangsOf(P) {
  if (P.hide.includes("trunk")) return { hem: null, back: null };
  
  const kept = held(P), hangs9 = (w) => (hung(w) || (w.kind === "top" && !w.under && lowOf(P, w) < 0.88)) && openOf(P, w) !== undefined, hemAt = (w) => { const low = lowOf(P, w); return low === undefined ? fy(w.ends ?? w.hem) : Math.max(0.03, low); }, clad = !kept || P.wear.some((w) => w.kind === "skirt" || w.kind === "cape" || (hangs9(w) && !(openOf(P, w) > 0))) ? 9 : Math.min(9, ...P.wear.filter((w) => w.kind === "legs").map(hemAt));
   const order = orderOf(P), bells = P.hide.includes("legs") ? [] : P.wear.filter((w) => hangs9(w) && (!kept || (w.kind === "top" && openOf(P, w) > 0 && clad < hemAt(w) + 0.02))).sort((a, b) => (kept ? 0 : order[P.wear.indexOf(a)] - order[P.wear.indexOf(b)])), cape = P.wear.find((w) => w.kind === "cape"), long = bells.reduce((a, w) => (a === null || hemAt(w) < hemAt(a) ? w : a), null);
  
  const hem = long === null ? null : { y0: HELD, y1: Math.min(hemAt(long), HELD - 0.1),  gap: openOf(P, long) > 0 && !bells.some((w) => !(openOf(P, w) > 0) && (w.kind === "skirt" || endsIn(hemAt(w), hemAt(long)))) ? 0.035 + 0.1 * openOf(P, long) : 0, vent: !kept && bells.length === 1 && (long.kind === "top" && long.ends == null && long.open > 0 && !(long.flareSleeve > 0) && fy(long.hem) < 0.45) ? long : null, air: airOf(long), train: Math.max(0, ...bells.map((w) => w.train ?? 0)) };  if (hem !== null) hem.tabard = hem.gap > 0 && hem.vent === null && surely(P) && bells.some((w) => w.kind === "skirt" && w.open > 0 && w.tabard > 0);
  if (hem !== null) { const grownH9 = surely(P), lineShut9 = lineTo(P.wear, fy, false),  cut9 = (w) => (w.shape === "pencil" ? { ...w, flare: 0 } : w); hem.wide = (t, a) => (FELL.get(P) ?? FELL.set(P, fells(P, hem, bells.map((w) => [w.kind === "top" && (w.ends != null || lowOf(P, w) !== undefined) ? longCoat(w) : w, w.ends == null && lowOf(P, w) === undefined ? fy(w.hem) : hemAt(w), openOf(P, w) ?? 0, !grownH9 || w.open > 0.15 ? lineTo(P.wear, fy, true) : lineShut9, P.wear.indexOf(w), lowOf(P, w) === undefined ? undefined : wordAt(madeWorn(P, P.wear.indexOf(w))).off]))).get(P))(t, a); hem.falls = Math.max(...bells.map((w) => smooth(0.15, 0.25, cut9(w).flare + (w.kind === "top" ? 0.1 : 0)))); }
  if (kept) return { hem, back: null };
  
  const tie = hem === null && !P.hide.includes("legs") ? P.wear.find((w) => ENDS[w.tie] !== undefined && !w.under) : undefined, scarf = P.wear.find((w) => w.kind === "scarf" && !w.thin && !w.kerchief);
  if (tie !== undefined) {  const own9 = surely(P), by = beltOn(P.wear, tiedAt(P), fy, tie, own9 && !tie.chain), l = own9 ? tieEnds(tie.tie, by) : ENDS[tie.tie]; return { hem: { y0: HELD, y1: by - l, gap: 0, air: 0.66 / 0.2, falls: 1, train: 0, wide: () => 0.16 }, back: cape === undefined ? null : caped(P, cape, null) }; }
  return { hem, back: cape !== undefined ? caped(P, cape, hem) : scarf !== undefined ? { y0: 1.29, y1: 1.02 - 0.27 * (Math.max(0.4, scarf.tails / 0.25) - 1), front: true, air: 0.66 / 0.6 } : null };
}

const WAIST = 0.87,  FELL = new WeakMap();
 const endsIn = (a, b) => Math.abs(a - (HELD + b) / 2) < (HELD - b) / 6;
function fells(P, hem, bells) {
  const [fore, side, behind, close] = hipsOf(P), front = mix(close, fore, hem.falls), N = 64, downs9 = [1, 2, 3].map((j) => rowAt(hem, j)), over = downs9.map(() => new Float64Array(N)), least = over.map((r) => r.slice()), hips = Float64Array.from({ length: N }, (_, k) => { const a = (k / N) * TAU; return 1 / Math.hypot(Math.sin(a) / side, Math.cos(a) / (Math.cos(a) > 0 ? front : behind)); });
  let ease = 0, beside = 0; const eased = P.wear.map((w, i) => { if (w.kind === "top" && fy(w.hem) < HELD) { const [h, k] = hangOf(w, P.told?.[i]), e = EASES[h], s = lainUnder(P, i)?.[0](HELD) ?? 1; ease += e[0] * k * s + 0.002; beside += e[2] * k * s; } return [ease, beside]; });
   const inner = !held(P) && endsIn(bells[0][1], hem.y1), ended = [], ends9 = (y1) => { over.forEach((r, j) => r.forEach((v, q) => { if (!inner || least[j][q] === 0) least[j][q] = v; })); const j = downs9.findLastIndex((d) => d < HELD - y1 + 0.005); if (j >= 0 && j < 2) ended.push([HELD - y1, least[j].slice()]); };
  for (const [w, y1, open, to, i, off] of bells) {
    if (off) { downs9.forEach((d, j) => { const e = mix(off[0], off[1], clamp((1.5 * d) / (HELD - y1) - 0.5)); for (let q = 0; q < N; q++) over[j][q] = Math.max(over[j][q] && over[j][q] + 0.016, d < HELD - y1 + 0.005 ? hips[q] + e : 0); }); ends9(y1); continue; }
    const [hang, k] = hangOf(P.wear[i], P.told?.[i]), top9 = w.kind === "top", [e0, e1] = eased[i], y0 = top9 || w.top == null ? HELD : fy(w.top) - 0.02, len = y0 - y1, cloth = belled(w, y0, y1, flareOf(w, hang), P.hers, { k, stiff: hang === "stiff" }), pressed = cloth.pleats > 0, bins = pressed ? cloth.columns : N, gap = gapOf(w, open), way = (c) => gap + (1 - 2 * gap) * ((pressed ? pressAt(c) : c) / bins), long = (a) => cutLong(w, a * TAU, len, y0, to), lies = (a) => { const q = (((a % 1) + 1) % 1) * N, c = Math.floor(q), f = q - c; return [c % N, (c + 1) % N, f]; }, at9 = (r, a) => { const [c, d, f] = lies(a); return r[c] + (r[d] - r[c]) * f; }, under = (a, j) => (j ? 1 : WAIST) * at9(hips, a) + e0 + e1 * Math.abs(Math.sin(a * TAU)) + (j ? 0.01 : 0.002), topR = Array.from({ length: 16 }, (_, c) => under(c / 16, 0)).reduce((s, v) => s + v, 0) / 16, rows = [0, ...downs9.map((d) => d - HELD + y0).filter((d) => d < len + 0.005).map((d) => Math.min(1, d / len))], R = rows.length - 1; if (R < 1) continue;
    const { X } = fall({ bins, R, down: rows, way, y0, hull: (a, j) => (j ? Math.max(under(a, j), at9(over[j - 1], a) > 0 ? at9(over[j - 1], a) + 0.016 : 0) : under(a, 0)), cut: (j) => cloth.cut(rows[j], topR), long, folds: cloth.folds, stands: cloth.stands, pleats: cloth.pleats, stand: pressed ? (j, on) => cloth.stand(rows[j], on, topR) : null, sewn: cloth.sewn, seed: cloth.seed, floor: -1, lies: () => 0, cones: true, free: null, nears: 0.025, belly: top9 });
     const far = (j, c) => Math.hypot(X[(j * (bins + 1) + c) * 3], X[(j * (bins + 1) + c) * 3 + 2]); for (let j = 1; j <= R; j++) { const sum = new Float64Array(N), n = new Float64Array(N); for (let c = 0; c <= bins; c++) { const t = Math.min(1, (rows[j] * len) / long(way(c))), o = (j * (bins + 1) + c) * 3, q = Math.round((Math.atan2(X[o], X[o + 2]) / TAU + 1) * N) % N; let i = 1; while (i < R && rows[i] < t) i++; sum[q] += mix(far(i - 1, c), far(i, c), (t - rows[i - 1]) / (rows[i] - rows[i - 1])); n[q]++; } let last = 0; for (let c = 0; c < 2 * N; c++) { const q = c % N; if (n[q]) last = sum[q] / n[q]; else if (last && !gap) { sum[q] = last; n[q] = 1; } } for (let q = 0; q < N; q++) if (n[q]) over[j - 1][q] = Math.max(over[j - 1][q], sum[q] / n[q]); }
    ends9(y1);
  }
  
  for (const [d, r] of ended) downs9.forEach((e, j) => { const s = 1 - (e - d) / 0.3; if (e > d && s > 0) for (let q = 0; q < N; q++) if (least[j][q] > 0 && r[q] > least[j][q]) least[j][q] += (r[q] - least[j][q]) * s; });
  const mean = least.map((r) => Float64Array.from({ length: N }, (_, k) => { let s = 0, n = 0; for (let c = -4; c <= 4; c++) { const v = r[(k + c + N) % N]; if (v > 0) { s += v - hips[(k + c + N) % N]; n++; } } return n ? s / n - 0.03 + 0.008 * Math.cos((k / N) * TAU) : NaN; }));
  
  mean.forEach((r, j) => { if (r.every(Number.isNaN)) { if (j) r.set(mean[j - 1]); else r.fill(0); } for (let c = 0; c < 2 * N; c++) if (Number.isNaN(r[c % N])) r[c % N] = r[(c + N - 1) % N]; });
  return (t, a) => { const d = t * (hem.y0 - hem.y1), q = Math.round((a / TAU + 2) * N) % N, j = d < downs9[0] ? 0 : d < downs9[1] ? 1 : 2, [a0, b0, v0, v1] = j ? [downs9[j - 1], downs9[j], mean[j - 1][q], mean[j][q]] : [0, downs9[0], 0, mean[0][q]]; return 0.165 + mix(v0, v1, clamp((d - a0) / (b0 - a0))); };
}


export const tiedAt = (P) => (P.hers?.much > 0 ? 1.066 : TIED);
export const TIED = 1.03, ENDS = { ribbon: 0.42, knot: 0.2, bow: 0.2, obi: 0.3 };

export const tieEnds = (tie, y) => (tie === "obi" ? ENDS.obi : Math.max(0, Math.min(ENDS[tie] ?? ENDS.knot, y - TIED + ENDS.knot)));

const LIES = [[0.109], [0.133], [0.18], [0.102]], FULLLIES = [0.133], MENLIES = [[0.124], [0.128], [0.156], [0.14]];
function caped(P, w, hem) { const wrap = held(P) ? 0 : w.front ?? 0, cut9 = capeCut(w, wrap, held(P), undefined, P.told?.[P.wear.indexOf(w)]?.hang === "stiff"), lies = ofThem(P, LIES, FULLLIES, MENLIES, brawnOf(P))[0] * (1 + (builtOf(P) ? 0 : 0.09 * clamp(P.body.muscle))), y0 = SHOULDERS, y1 = Math.min(fy(w.hem), SHOULDERS - 0.3), len = y0 - y1, over = (y) => (hem && y < hem.y0 ? hem.wide(Math.min(1, (hem.y0 - y) / (hem.y0 - hem.y1)), Math.PI) + 0.03 : 0); return { y0, y1, lies, air: airOf(w),  wide: (t) => (0.2 + 0.1 * cut9.round) * cut9.cut(t, len), out: (t, at9 = 0) => mix(Math.max(lies, over(y0 - len * t)), 0.05, cut9.round * smooth(0.5, 1, Math.abs(at9))) + 0.03 * t * len }; }

function lowOf(P, w) { return ((w.kind === "skirt" || (w.kind === "top" && surely(P))) && w.ends == null ? wordAt(madeWorn(P, P.wear.indexOf(w)) ?? "")?.low : undefined); }

const openOf = (P, w) => ((w.kind === "top" && w.ends != null) || lowOf(P, w) !== undefined ? (wordAt(madeWorn(P, P.wear.indexOf(w)) ?? "")?.open ?? (w.kind === "skirt" ? 0 : undefined)) : w.open ?? 0);
export const longCoat = (w) => ({ ...w, kind: "skirt", flare: Math.max(0.3, w.flare ?? 0) });
export const VENT = 0.7;

function rowAt(hem, j) { const len = hem.y0 - hem.y1, top = hem.vent ? hem.y0 - fy(VENT) : len / ROUND[1]; return top + ((len - top) * (j - 1)) / (ROUND[1] - 1); }
export const downs = (hem, y) => { const d = hem.y0 - y, a = rowAt(hem, 1); return d < a ? d / a : 1 + (d - a) / (rowAt(hem, 2) - a); };

export function joined(hem, rides, y) { const b = hem.vent ? 0.5 * smooth(fy(VENT) - 0.1, fy(VENT), y) : 0; if (b <= 0) return rides; const [C, R] = ROUND; return rides.flatMap(([n, s]) => { const c = Math.floor((n - RINGS) / R), to = c === C / 2 - 1 ? n + R : c === C / 2 ? n - R : -1; return to < 0 || (n - RINGS) % R === 0 ? [[n, s]] : [[n, s * (1 - b)], [to, s * b]]; }); }

export function columnAt(hem, c) { return (hem.vent ? mix(...(c < ROUND[0] / 2 ? [hem.gap, 0.5] : [0.5, 1 - hem.gap]), (c % (ROUND[0] / 2)) / (ROUND[0] / 2 - 1)) : hem.gap > 0 ? hem.gap + (c / (ROUND[0] - 1)) * (1 - 2 * hem.gap) : c / ROUND[0]); }

export function sleeveOf(w, covered) { const long = w.sleeve < 0 ? -1 : w.sleeve * ALONG + 0.012, wide = w.flareSleeve > 0 && long > 0.2, off9 = covered || w.fine ? 0.24 : { off: 0.21, slid: 0.21, sweetheart: 0.27 }[w.neck] ?? 0.12, opens = wide || w.past === true; return { long, opens, end: !opens ? Math.min(0.5 * ALONG + 0.012, long) : !wide ? 0.4 : Math.min(long * 0.62, off9), wide: !wide ? 0 : (covered ? w.flareSleeve : opensBy(w.flareSleeve)) * (long - Math.min(long * 0.62, mix(0.24, off9, smooth(0.3, 0.9, w.flareSleeve))) + 0.02) }; }




export function sleevesOf(P) {
  const all = held(P) || P.hide.includes("arms") || P.hide.includes("trunk") ? [] : P.wear.filter((w) => w.kind === "top").map((w) => sleeveOf(w)).filter((w) => w.wide > 0); if (all.length === 0) return null;
  const a0 = Math.min(...all.map((w) => w.end)) + 0.02, a1 = Math.max(...all.map((w) => w.long)), wide = Math.max(...all.map((w) => w.wide)); return { a0, a1, lined: P.wear.some((w) => w.kind === "top" && !(sleeveOf(w).wide > 0) && sleeveOf(w).long > a0 + 0.15), cloaked: P.wear.some((w) => w.kind === "cape" && w.front > 0), out: (q) => 0.045 + BEHIND * wide * opened((mix(a0, a1, q) - ROOT) / (a1 - ROOT)) };
}

export const opensBy = (flare) => flare / (1 + 0.35 * flare);

export const SAG = 0.2, BEHIND = 0.76; export function opensRound(an, t, covered, leg) { return (covered ? 0.42 - 0.105 * Math.cos(an) : (0.6 + 0.4 * t) * (leg ? 0.28 - 0.2 * Math.max(0, -Math.cos(an)) : 0.14 + 0.16 * Math.max(0, Math.sin(an)) + (BEHIND - 0.14) * Math.max(0, -Math.sin(an)) ** 1.2 + 0.06 * Math.max(0, Math.cos(an)))); }

const ROUNDS = [[0.135, 0.161, 0.126, 0.129], [0.141, 0.17, 0.12, 0.115], [0.294, 0.27, 0.17, 0.226], [0.137, 0.174, 0.121, 0.131]], FULL = [0.2, 0.245, 0.165, 0.195], MEN = [[0.121, 0.157, 0.095, 0.109], [0.126, 0.166, 0.099, 0.114], [0.147, 0.18, 0.114, 0.133], [0.27, 0.214, 0.156, 0.245]];
function ofThem(P, all, full, men, b) { if (men && builtOf(P)) return rowOf(P, men, b); const { w, picks } = mixedOf(P); return full.map((f, k) => all.reduce((s, r, i) => s + r[k] * w[i], 0) + picks.reduce((s, [n, share]) => s + share * (n === 6 ? f : all[0][k]), 0)); } const hipsOf = (P) => { if (P.hers?.figure) return P.hers.figure.hips; const r = ofThem(P, ROUNDS, FULL, MEN); r[2] -= rearLess(P);  if (P.hers) r[1] = (r[1] + 0.014 * P.hers.much) * (trunkSays(P, 0, 0, { middle: 1, seat: 1 })?.(0, 0.92, 0, [1, 0])[0] ?? 1); return r; };

const LEGS = [[0.095, 0.067, 0.045], [0.086, 0.06, 0.05], [0.139, 0.112, 0.078], [0.095, 0.067, 0.045]], FULLLEG = [0.13, 0.09, 0.047];


export const GROWNLEG = [[1363, 733, 555], [1331, 715, 490], [1259, 691, 501], [1374, 683, 491], [1278, 692, 502], [1223, 723, 501], [1652, 776, 465], [1302, 720, 491], [1266, 719, 506], [1352, 696, 481], [1019, 624, 552], [1014, 709, 494], [1152, 720, 513], [1193, 714, 550], [1044, 671, 440]], STANDARD = GROWNLEG.length - 1;
export function grownLeg(P, sk, rows = GROWNLEG) { const { w, picks } = mixedOf(P), men = builtOf(P), of = men ?? [[STANDARD, w[1]], [0, w[3]], ...picks].filter(([, s]) => s > 0), by = (men ? 1 : 1 - SLIGHTLEG * slightOf(P)) / of.reduce((t, [, s]) => t + s, 0) / 1e4; return [0, 9, 16].map((j, k) => of.reduce((t, [i, s]) => t + s * rows[i][k], 0) * by * ((P.hers?.figure?.leg[k] ?? hersAt(P, j)) / hersAt({}, j)) * (1 + fuller(P, j, 0)) * (k ? 1 : (trunkSays(P, 0, 0, sk.r)?.(0, 0.8, 0, [1, 0])[0] ?? 1))); }

const OWED = LEGS[0].map((v, k) => (PICKS[0] * GROWNLEG[4][k] + PICKS[1] * GROWNLEG[7][k]) / 1e4 - v);

const ARMS = [[0.048, 0.039], [0.068, 0.046], [0.106, 0.079], [0.048, 0.039]], FULLARM = [0.06, 0.047], MENARMS = [[0.06, 0.048], [0.059, 0.048], [0.074, 0.054], [0.076, 0.057]];
export function armsOf(P, sk) { const limb = sk.S[BI.leftUpperArm][0] / TALL, m = builtOf(P) ? 0 : clamp(P.body.muscle), on = P.wear.reduce((s, w, i) => s + (w.under ? 0 : w.kind === "plate" ? (/arm/i.test([w.on].flat().join()) ? 0.012 : 0) : w.kind === "top" && sleeveOf(w).long > 0.2 ? 0.03 * Math.max(0, (w.fit ?? 0) - 0.12) + (w.open > 0 ? 0.004 : 0) + (madeWorn(P, i) ? 0.008 : 0) : 0), 0); return ofThem(P, ARMS, FULLARM, MENARMS, brawnOf(P)).map((r, k) => (r * (1 + (k ? 0.36 : 0.23) * m) + on * (k ? 1 : 0.6)) * limb); }

function hungAt(sk, x, y, z, near, goes) { const leg = legShare(y, near, goes, smooth(0, 0.06, z)), left = leftShare(x, Math.hypot(x, z), y, 0), p = [0, 0, 0]; for (const [b, s] of [[BI.hips, 1 - leg], [BI.leftUpperLeg, leg * left], [BI.rightUpperLeg, leg * (1 - left)]]) { const q = place(sk, b, [x, y, z]); for (let i = 0; i < 3; i++) p[i] += s * q[i]; } return p; }

export function jointsOf(P, sk) {
  const { hem, back } = hangsOf(P), out = [], high = (y) => highOn(sk, y);
  const hips = hipsOf(P), goes = hem && goesOf(hem.wide(1, 0)), fore = hem && mix(hips[3], hips[0], hem.falls);
  for (let c = 0; c < ROUND[0]; c++) for (let j = 1; j <= ROUND[1]; j++) { if (hem === null) { out.push(null); continue; } const d = rowAt(hem, j), a = columnAt(hem, c) * TAU, y = hem.y0 - d, e = hem.wide(d / (hem.y0 - hem.y1), a) - 0.165, r = 1 / Math.hypot(Math.sin(a) / (hips[1] + e), Math.cos(a) / ((Math.cos(a) > 0 ? fore : hips[2]) + e)), p = hungAt(sk, Math.sin(a) * r, y, Math.cos(a) * r, nearShare(e, y), goes); out.push([p[0], high(y), p[2]]); }
  for (let c = 0; c < BACK[0]; c++) for (let j = 1; j <= BACK[1]; j++) { if (back === null) { out.push(null); continue; } const t = j / BACK[1], p = place(sk, BI.chest, back.front ? [0.08 * (c - 2), 1.2, 0.15] : [back.wide(t) * (1 - (2 * c) / (BACK[0] - 1)), SHOULDERS, -back.out(t, 1 - (2 * c) / (BACK[0] - 1))]); out.push([p[0], high(back.y0 + (back.y1 - back.y0) * t), p[2]]); }
  
  const arms = sleevesOf(P); for (const s of [1, -1]) for (let j = 1; j <= WIDES[1]; j++) { const q = j / WIDES[1], a = arms && Math.SQRT1_2 * (arms.a0 + (arms.a1 - arms.a0) * q); out.push(arms && place(sk, s > 0 ? BI.leftLowerArm : BI.rightLowerArm, [s * (0.148 + a), 1.335 - a, -arms.out(q)])); }
  return out;
}

export function riding(first, cols, rows, u, v, shut) {
  if (v <= 0) return []; const c0 = shut ? Math.floor(u) % cols : Math.min(cols - 2, Math.max(0, Math.floor(u))), c1 = (c0 + 1) % cols, f = shut ? u - Math.floor(u) : clamp(u - c0), w = Math.min(v, rows - 1e-6), j = Math.floor(w), q = w - j, out = [];
  for (const [c, g] of [[c0, 1 - f], [c1, f]]) { if (j > 0) out.push([first + c * rows + j - 1, g * (1 - q)]); out.push([first + c * rows + j, g * q]); }
  return out;
}

export const hinged = (v) => (v > 0 && v < 1 ? 1 - (1 - v) ** 3 : v);

export function along(hem, a, tail = 0) { const q = a - Math.floor(a); if (hem.vent) { const m = ROUND[0] / 2, left = tail ? tail === 1 : q < 0.5; return (left ? 0 : m) + clamp((q - (left ? hem.gap : 0.5)) / (0.5 - hem.gap)) * (m - 1); } return hem.gap > 0 ? clamp((q - hem.gap) / (1 - 2 * hem.gap)) * (ROUND[0] - 1) : q * ROUND[0]; }



function pinned(P, { y0, y1, front }) {
  if (held(P) || front) return 0; let low = 9; for (const a of P.also) if (a.on === "back" && !a.fx && !a.clear) for (const s of a.shapes ?? []) { const ends = endsOf(s), half = (d) => Math.max(...ends.map((_, i) => halfOf(s, d, Math.min(i, 1)))), ys = ends.map((p) => p[1]); if (s.carve || Math.max(half([1, 0, 0]), half([0, 1, 0]), Math.hypot(...[0, 1, 2].map((e) => ends[0][e] - ends.at(-1)[e])) / 2) < 0.06) continue; low = Math.min(low, ANCHORS.back[1][1] + Math.min(...ys) - half([0, -1, 0])); }
  const row = (y0 - y1) / BACK[1]; let n = 0; while (n < BACK[1] && y0 - row * n - Math.max(low, 0.9) > row / 4) n++; return n;
}


const BLADES = [[0.09], [0.121], [0.1265], [0.131]], HOOD = 0.046, GIVES = 0.015;
export function deepOf(P, sk) {
  if (held(P)) return null; const hips = (TALL * numbersOf(P, sk)[17]) / 0.96 - GIVES; if (!builtOf(P) || P.wear.some((w) => w.kind === "cape")) return [hips, 0];
  return [hips, (rowOf(P, BLADES)[0] + P.wear.reduce((s, w, i) => { if (w.kind !== "top") return s; const [h, k] = hangOf(w, P.told?.[i]); return s + EASES[h][0] * k * (lainUnder(P, i)?.[0](1.3) ?? 1) + 0.002; }, 0)) * sk.S[BI.chest][2] + (P.wear.some((w) => w.hood === "down") ? HOOD : 0)];
}


export function easeOf(fit, room) {
  return (fit - 0.4) * (fit < 0.4 ? room : 0.024 + 0.32 * room);
}
function legRoom(P) {
  const room = [0,0,0];
  P.wear.forEach((w,i) => {
    if (w.kind !== "legs" && w.kind !== "socks" && w.kind !== "shoes") return;
    const W = wordAt(madeWorn(P,i) ?? "");
    if (W?.bag) for (let k=0; k<3; k++) {
      const r = W.bag[k];
      room[k] = Math.max(room[k], r + (w.kind === "legs" && !W.hard ? easeOf(w.fit, r) : 0));
    }
    if (w.kind === "legs") room[2] = Math.max(room[2],cutOf(fitHung(P,w))[3]);
  });
  return room;
}
export function numbersOf(P, sk) {
  const { hem, back } = hangsOf(P), o = [0, 0, 0, 0, 0, 0, 0, 0], at = (b, y) => place(sk, b, [0, y, 0])[1] / TALL - 0.5, limb = sk.S[BI.leftUpperLeg][0] / TALL;
  const [fore, side, behind] = hipsOf(P), out = (x, z) => Math.hypot(...[0, 2].map((i) => place(sk, BI.hips, [0.94 * x, HELD, 0.94 * z])[i])) / TALL;
   if (hem) { o[0] = hem.vent ? 3 : hem.tabard ? 4 : hem.gap > 0 ? 2 : 1; o[1] = at(BI.hips, hem.y0); o[2] = P.hers && !P.hers.figure ? -0.016 * limb * TALL : (0.94 * side) / (side + hem.wide(rowAt(hem, 1) / (hem.y0 - hem.y1), Math.PI / 2) - 0.165); o[3] = hem.air; }
  if (back) { o[4] = 2 + pinned(P, back) / 8; o[5] = at(BI.chest, back.y0); o[6] = back.front ? 1 : back.lies / back.out(1 / BACK[1]); o[7] = back.air; }
  
  const room = held(P) ? null : legRoom(P);
  return [...o, ...(held(P) ? [0.088, 0.058, 0.05] : (legSaid(P) === null ? ofThem(P, LEGS, FULLLEG) : grownLeg(P, sk).map((r, k) => r - OWED[k])).map((r, k) => r + room[k])).map((r) => r * limb), hem && back ? 1 : 0, 0, 0, 0, 0, out(0, fore), out(0, -behind), out(side, 0)];
}


export const shutOf = (P) => { const { hem } = hangsOf(P); return hem === null ? 0 : (hem.vent === null && hem.gap === 0 ? (hem.falls >= 0.5 ? 2 : 1) : 0) + (0.25 / TALL) * hem.train; };


const LAPS = [[0.141], [0.158], [0.166], [0.151]], lapAs = (P, wide) => rowOf(P, LAPS)[0] * (1 + fuller(P, 6, 0)) + (P.hers ? 0 : 0.055 * clamp(0.61 * wide - 1)),
  roomy = (P) => (1.35 / 0.72) * P.wear.reduce((most, w) => (w.kind === "legs" && w.hem < 0.68 ? Math.max(most, cutOf(fitHung(P, w))[1]) : most), 0);
const thighOf = (P) => { const T = legSaid(P) ?? 0, fat = heavyOf(P); return mix(0.133 + 0.0245 * T + 0.035 * fat, 0.118 + 0.029 * T + 0.083 * fat, manly(P)); };

export function foldOf(P, sk) { return (noPerson(P) ? 0.3 : legSaid(P) === null ? 0 : Math.max(0, (thighOf(P) * sk.S[BI.leftUpperLeg][0]) / sk.S[BI.hips][0] - mix(0.133, 0.118, manly(P)))); }
function overSeat(P, sk, T, man) { const fat = heavyOf(P), limb = sk.S[BI.leftUpperLeg][0] / TALL; return mix(0.0775 + 0.0064 * T + 0.0208 * fat + 0.0054 * P.body.muscle - 0.016 * (limb - 0.62), 0.0725 + 0.0119 * T + 0.0386 * fat + 0.0052 * P.body.muscle + 0.011 * (limb - 0.62), man) * limb; }
export function lapOf(P, sk, ease) { const T = legSaid(P), limb = sk.S[BI.leftUpperLeg][0] / TALL, { hem } = hangsOf(P), wide = Math.max(roomy(P), legRoom(P)[0]), over = Math.max(0, wide - (T === null ? 0.018 : 0.0075)); return [T === null && hem === null ? over && (0.088 + over) * limb : (builtOf(P) ? lapAs(P, sk.S[BI.leftUpperLeg][0]) + wide : thighOf(P) + over) * limb - (hem && shutOf(P) ? 0.017 : 0), T === null && (!ease || held(P)) ? 0 : overSeat(P, sk, T ?? 0, manly(P))]; }

;$run.rule=2;$module("avatar/hangs.js",$m,{});
