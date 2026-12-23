import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./hold.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};




"no things";
import { HOLDS, alsoLike } from "./words.js";
import { figured, step } from "./hers.js";
import { brawnOf, builtOf, rowOf } from "./built.js";
import { formOf } from "./chestground.js";
import { PLATE, chestOf, clamp, heavyOf, held as guards, legSaid, mix, sculpts, trunkSays, waistSaid } from "./person.js";
import { FXSOLID } from "./fxs.js";
import { avatarDown, avatarEase, avatarEaseHand, avatarOut, avatarRests, avatarRound, avatarStands } from "./ease.js";
import { avatarLists, avatarOwnHand } from "./leans.js";
import { FOLDED, PUTS, avatarHerHangs, avatarHerLists, heroEase, heroHangs, heroLists, stoodAt, between, stoodBy, wayOf } from "./stances.js";
import { leantBy } from "./herleans.js";
import { BLADED } from "./bladed.js";
import { widely } from "./cutwide.js";
import { outs } from "./fall.js";
import { by, roomOf, thickOf, times, turnRows, twinOf } from "./forms.js";
import { KNUCKLE } from "./knuckle.js";
import { cutOf, fitHung } from "./trouserfit.js";
import { FATS, palmOf } from "./fingers.js";
const D = Math.PI / 180, about = (k, d) => turnRows([k === 0 ? d : 0, k === 1 ? d : 0, k === 2 ? d : 0]);

const cornersOf = (lo, hi) => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i & 1 ? hi[0] : lo[0], i & 2 ? hi[1] : lo[1], i & 4 ? hi[2] : lo[2]]);
const reach = (s, m) => { const { lo, hi } = roomOf(s); return m > 0 ? { lo, hi, s } : { lo: [-hi[0], lo[1], lo[2]], hi: [-lo[0], hi[1], hi[2]], s, m }; };
const AS_SAID = /\b(claws?|hook|nails?|rings?|gloves?|gauntlets?|cuffs?|watch|bracelets?|paws?|knuckles?|webs?|fins?|wristbands?|tattoo|flames?|aura|sparks?)\b/i, GUN = /\b(gun|pistol|blaster|rifle|revolver|ray ?gun|cannon|camera|drill|megaphone|flashlight|hose|hair ?dryer|crossbow)\b/i, HANGS = /\b(bag|purse|basket|bucket|pail|lantern|briefcase|suitcase|case|handbag|tote|satchel|kettle|yo-?yo|leash|chain|whip|rope|birdcage|cage|lunch ?box|watering can|pendulum|censer)\b/i;

const DROOP = 25, NONE = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], UP = about(0, 90), AS = about(0, DROOP), AHEAD = about(0, DROOP - 90), ALONG = about(1, -90);

const AHEADS = by(AS, [0, 0, 1]);

const roomAbout = (all) => { const lo = [0, 1, 2].map((k) => Math.min(...all.map((b) => b.lo[k]))), hi = [0, 1, 2].map((k) => Math.max(...all.map((b) => b.hi[k]))); return { lo, hi, d: lo.map((v, k) => hi[k] - v) }; };



export function gripOf(side, shapes, name, full = 0, ungrown = false, ks = 1) {
  const all = shapes.filter((s) => !s.carve).flatMap((s) => (s.mirror ? [reach(s, 1), reach(s, -1)] : [reach(s, 1)])); if (!all.length || AS_SAID.test(name ?? "")) return null;
  const { lo, hi, d } = roomAbout(all), big = Math.max(...d); if (big < 0.085) return null;
  
  const far = (b) => Math.hypot(...[0, 1, 2].map((k) => Math.max(b.lo[k], -b.hi[k], 0))), vol = (b) => [0, 1, 2].reduce((a, k) => a * (b.hi[k] - b.lo[k]), 1), near = all.reduce((a, b) => (far(b) < far(a) - 1e-4 || (Math.abs(far(b) - far(a)) < 1e-4 && vol(b) < vol(a)) ? b : a)), S = near.s;
  const atHand = () => { const d = [0, 1, 2].map((i) => S.to[i] - S.at[i]), q = clamp(-(d[0] * S.at[0] + d[1] * S.at[1] + d[2] * S.at[2]) / ((d[0] * d[0] + d[1] * d[1] + d[2] * d[2]) || 1)); return S.r[0] + (S.r[1] - S.r[0]) * q; };
  const r = S.to ? atHand() : S.shape === "ball" ? (Array.isArray(S.r) ? Math.min(...S.r) : S.r) : S.shape === "curve" ? S.r.reduce((a, v) => a + v, 0) / S.r.length : S.shape === "lathe" ? Math.min(...[0, 2].map((k) => (near.hi[k] - near.lo[k]) / 2)) : thickOf(S);
  const core = all.reduce((a, b) => (vol(b) > vol(a) ? b : a)), cm = [0, 1, 2].map((k) => (core.lo[k] + core.hi[k]) / 2), cr = Math.min(...[0, 1, 2].map((k) => (core.hi[k] - core.lo[k]) / 2)), limp = all.every((b) => b.s.shape === "curve"), handle = all.some((b) => b !== core && (b.s.shape === "ring" ? b.s.r < 0.07 : b.s.shape === "curve") && far(b) < 0.03 && b.lo[1] > -0.16), mid = hi.map((v, k) => (v + lo[k]) / 2), fat = [...d].sort((x, y) => x - y);
  
  const held = all.some((b) => b !== core && far(b) < 0.012 && vol(b) < 0.3 * vol(core) && b.lo.map((v, k) => b.hi[k] - v).sort((x, y) => x - y)[1] < 0.075);
  let kind = "as", R = NONE;
  
  if (GUN.test(name ?? "")) kind = !ungrown && lo[2] < -0.1 ? "as" : "up"; else if ((HANGS.test(name ?? "") || (limp && hi[1] < 0.06) || (handle && cm[1] < -0.07)) && cm[1] < -0.03 && hi[1] < 0.12) kind = "hangs";
  else if (!held && !handle && cr > 0.055 && d[1] > 0.08 && Math.hypot(cm[0], cm[2]) < 1.2 * Math.max(cr, 0.06) && Math.abs(cm[1]) < (core.hi[1] - core.lo[1]) * 0.4 && fat[0] > 0.4 * fat[2]) kind = d[1] < 0.8 * Math.min(d[0], d[2]) ? "tray" : "palm";
  else if (!held && !handle && Math.min(d[0], d[2]) > 0.14 && d[1] < 0.6 * Math.min(d[0], d[2]) && (ungrown || Math.max(d[0], d[2]) < 0.6)) kind = "tray";
  else if (d[0] > 1.3 * Math.max(d[1], d[2])) kind = "along"; else if (d[2] > 1.3 * Math.max(d[0], d[1]) && !handle) kind = "as";
  else if (hi[1] > -0.7 * lo[1] || d[1] < 0.12 || handle) kind = "up"; else kind = "ahead";
  R = kind === "up" || kind === "palm" || kind === "tray" ? UP : kind === "ahead" ? AHEAD : kind === "along" ? ALONG : kind === "as" && !ungrown ? AS : NONE;
  
  const z = (v) => v.map((x) => x * ks);
  return seated({ side, kind, R, way: !ungrown && (kind === "as" || kind === "ahead") ? AHEADS : null, r: r * ks, big: big * ks, d: z(d), mid: z(mid), told: [z(lo), z(hi)], near: [z(near.lo), z(near.hi)], shapes: all, fat: full, ...(ks === 1 ? null : { k: ks }) }, z(lo), z(hi), ungrown ? null : all.flatMap((b) => cornersOf(b.lo, b.hi)).map((p) => by(R, z(p))));
}


function gripWord(side, word, size = 1, off = [0, 0, 0], holds = null, fat = 0, ungrown = false, ks = 1) { const H = HOLDS[word] ?? holds?.[word]; return H ? gripAs(side, H, size, off, fat, ungrown, ks) : null; }

function gripAs(side, H, size, off, fat = 0, ungrown = false, ks = 1) {
  const  T = ungrown && H.was ? { ...H, ...H.was } : H, lo = T.lo.map((v, k) => (v * size + off[k]) * ks), hi = T.hi.map((v, k) => (v * size + off[k]) * ks), R = H.kind === "up" ? UP : H.kind === "out" && !ungrown ? times(about(2, -side * 15), side < 0 ? about(1, 180) : NONE) : H.kind === "out" && side < 0 ? about(1, 180) : H.across ? ALONG : H.roll ? times(about(0, H.roll[1]), times(about(2, H.roll[0]), about(0, H.said === undefined ? -H.roll[1] : 0))) : NONE;
  return seated({ told: [lo, hi], fat, side, c: T.c && ks !== 1 ? T.c.map((v) => v * ks) : T.c, kind: H.kind, way: !ungrown && H.kind === "as" ? AHEADS : null, own: H.said !== undefined, lean: H.kind === "out" && !ungrown, R, r: T.r * size * ks, big: Math.max(...hi.map((v, k) => v - lo[k])), d: hi.map((v, k) => v - lo[k]), mid: hi.map((v, k) => (v + lo[k]) / 2), word: H.said === undefined, wide: (H.wide ?? 0.04) * ks, heavy: !ungrown && !!H.heavy, tips: H.said !== undefined && (H.roll?.[1] ?? 0) > 0, two: H.two?.map((v) => v * ks) ?? null, ...(ks === 1 ? null : { k: ks }) }, lo, hi, !ungrown && H.hull ? H.hull.map((p) => by(R, p.map((v, k) => (v * size + off[k]) * ks))) : null);
}

const PALM = 0.07, ROOTS = KNUCKLE.Index[0] - PALM, WEB = PALM - KNUCKLE.Thumb2[0];

function seated(g, lo, hi, own = null) {
  const c = own ?? cornersOf(lo, hi).map((p) => by(g.R, p));
  const p = -g.side, palm = palmOf(g.fat), r = clamp(g.r, 0.008, 0.05), deep = palm + (g.kind === "hangs" ? 0.026 : r);
  
  const m = by(g.R, g.mid); g.at = g.kind === "palm" ? [p * (g.d[0] / 2 + palm) - m[0], -0.02 - m[1], 0.01 - m[2]] : g.kind === "tray" ? [p * 0.02 - m[0], -0.03 - m[1], 0.05 - lo[1]] : (() => { const c = g.c ? by(g.R, g.c) : [0, 0, 0];  return g.lean && g.kind === "out" ? [g.side * 0.015 - c[0], -0.002 - 0.4 * r - c[1], 0.004 - c[2]] : [p * deep - c[0], -0.002 - 0.4 * r - c[1], 0.004 - c[2]]; })();
  
  if (g.near && g.kind !== "palm" && g.kind !== "tray" && g.kind !== "hangs") { const y = []; for (const x of [0, 1]) for (const v of [0, 1]) for (const z of [0, 1]) y.push(by(g.R, [g.near[x][0], g.near[v][1], g.near[z][2]])[1] + g.at[1]); $z(g.at[1] += $adds(clamp(-ROOTS - Math.min(...y), 0, WEB))); }
  g.lo = [0, 1, 2].map((k) => Math.min(...c.map((v) => v[k])) + g.at[k]); g.hi = [0, 1, 2].map((k) => Math.max(...c.map((v) => v[k])) + g.at[k]); g.tall = [lo[1], hi[1]]; g.pts = c.map((p) => [p[0] + g.at[0], p[1] + g.at[1], p[2] + g.at[2]]); return g;
}

export const fatOf = (P) => sculpts(P).reduce((s, w, i) => s + w * FATS[i], 0);


export function heldBy(P, side, sk = null) {
  const hand = side > 0 ? "leftHand" : "rightHand", other = side > 0 ? "rightHand" : "leftHand", out = [],  ungrown = legSaid(P) === null,  ks = sk && !ungrown ? 1 / sk.S[side > 0 ? 8 : 11][0] : 1; if (P.hide.includes("hands") || P.hide.includes("arms")) return out;
  for (const a of P.also) { if (a.join === "skin" || !(a.on === hand || (a.mirror && a.on === other))) continue; const g = gripOf(side, a.on === hand ? a.shapes : a.shapes.map(twinOf), a.name, fatOf(P), ungrown, ks); if (g) out.push([a, g]); }
  for (const a of P.raw?.also ?? []) { if (!a || typeof a !== "object" || typeof a.like !== "string" || (a.on ?? "rightHand") !== hand) continue; const g = gripWord(side, alsoLike(a), a.size ?? 1, Array.isArray(a.at) ? a.at : undefined, P.holds, fatOf(P), ungrown, ks); if (g) out.push([a, g]); }
  for (const [s, H] of P.grips ?? []) if (s === side) out.push([H, gripAs(side, H, 1, [0, 0, 0], fatOf(P), ungrown, ks)]);
  return out.sort((x, y) => y[1].big - x[1].big);
}


export function gripped(P, side, a, sk) {
  const held = heldBy(P, side, sk), i = held.findIndex(([b]) => b === a); if (i < 0) return null;
  return i === 0 && sk ? planned(P, sk, wideAt(P, sk), side, held[0][1], heldBy(P, -side, sk)[0]?.[1]).g : held[i][1];
}

export function onFinger(shapes) {
  const all = shapes.filter((s) => !s.carve).flatMap((s) => [reach(s, 1)]); if (!all.length) return null; const { lo, hi, d } = roomAbout(all), m = lo.map((v, k) => (v + hi[k]) / 2);
  const ahead = (f) => (KNUCKLE[f][1] + KNUCKLE[f + "2"][1]) / 2, f = ["Index", "Middle", "Ring", "Little"].reduce((a, b) => (Math.abs(ahead(b) - m[2]) < Math.abs(ahead(a) - m[2]) ? b : a));
  return Math.max(...d) < 0.06 && m[1] < -0.03 && m[1] > -0.12 && Math.abs(m[0]) < 0.04 && Math.abs(m[2]) < 0.06 ? { bone: f, by: [0.008, -0.038 - m[1], ahead(f) - m[2]] } : null;
}
function armOf(sk, side) { const n = side > 0 ? 6 : 9, J = sk.J, d = (a, b) => Math.hypot(J[a][0] - J[b][0], J[a][1] - J[b][1], J[a][2] - J[b][2]); return { x: Math.abs(J[n][0]), y: J[n][1], l: d(n, n + 1) + d(n + 1, n + 2), hs: sk.S[n + 2][0] }; }

const PLAIN = [[0.5, 0.17, 0.11], [0.8, 0.155, 0.105], [0.93, 0.155, 0.1], [1.04, 0.13, 0.0886], [1.24, 0.135, 0.093], [1.36, 0.12, 0.075], [1.5, 0.05, 0.05]];
export function plainAt(y, dx, dz) { let i = 1; while (i < PLAIN.length - 1 && y > PLAIN[i][0]) i++; const a = PLAIN[i - 1], b = PLAIN[i], t = clamp((y - a[0]) / (b[0] - a[0])), w = a[1] + (b[1] - a[1]) * t, d = a[2] + (b[2] - a[2]) * t; return 1 / Math.sqrt((dx / w) ** 2 + (dz / d) ** 2); }

const DEEP_AT = [0.9, 0.985, 1.05, 1.1, 1.17, 1.24, 1.3, 1.37], DEEPS = [[0.107, 0.113, 0.113, 0.117, 0.129, 0.16, 0.15, 0.1], [0.112, 0.116, 0.121, 0.13, 0.145, 0.152, 0.13, 0.1], [0.215, 0.24, 0.242, 0.23, 0.203, 0.178, 0.15, 0.12], [0.115, 0.121, 0.126, 0.134, 0.16, 0.185, 0.175, 0.12], [0.108, 0.107, 0.102, 0.1, 0.105, 0.108, 0.101, 0.07], [0.111, 0.113, 0.107, 0.106, 0.11, 0.116, 0.108, 0.071], [0.121, 0.133, 0.133, 0.134, 0.142, 0.145, 0.144, 0.087], [0.136, 0.219, 0.245, 0.246, 0.217, 0.176, 0.123, 0.071]];
const STANDS = { tight: 0.006, slim: 0.013, loose: 0.03, baggy: 0.048, stiff: 0.034, quilted: 0.045 };

export const HANGINGS = [...Object.keys(STANDS), "puffer"]; 

export function hangOf(w, raw) { const f = w.fit, m = w.matter, said = raw?.hang === "puffer" ? "quilted" : raw?.hang; if (said && Object.hasOwn(STANDS, said)) return [said,  w.rolls ? 0.5 : 1]; if (w.kind === "plate" || w.leg?.cut) return ["tight", 0]; if (m === "leather" || m === "rubber" || m === "plastic" || m === "paper") return ["stiff", f < 0.15 ? 0.5 : 0.75 + 0.4 * Math.min(f, 1)]; if (m === "metal" || m === "glass" || m === "stone" || m === "bone" || m === "wood") return ["tight", 0.3]; const all = m === "denim" ? [[0, "slim", () => 1], [0.5, "loose", () => 0.85]] : m === "knit" || m === "fur" ? [[0, "tight", () => 1], [0.2, "slim", () => 0.9], [0.5, "baggy", (f) => 0.55 + 0.4 * Math.min(1, f)]] : [[0, "tight", () => 1], [0.14, "slim", () => 1], [0.45, "loose", (f) => 0.8 + 0.25 * f], [0.85, "baggy", (f) => 0.85 + 0.15 * Math.min(1.5, f)]]; let at = 0; for (let i = 1; i < all.length; i++) if (f >= all[i][0]) at = i; return [all[at][1], all[at][2](f)]; }


const LEGS = [[0.032, 0.031, 0.045, 0.041, 0.039, 0.04, 0.043, 0.051, 0.001], [0.059, 0.059, 0.08, 0.072, 0.072, 0.07, 0.073, 0.079, 0.002], [0.046, 0.047, 0.071, 0.041, 0.049, 0.052, 0.053, 0.069, 0.002], [0.052, 0.048, 0.078, 0.046, 0.06, 0.058, 0.059, 0.072, 0.003], [0.065, 0.067, 0.111, 0.067, 0.065, 0.066, 0.07, 0.08, 0.005], [0.07, 0.068, 0.116, 0.072, 0.057, 0.063, 0.067, 0.073, 0.012], [0.069, 0.064, 0.119, 0.069, 0.051, 0.06, 0.07, 0.08, 0.015], [0.066, 0.057, 0.122, 0.062, 0.042, 0.052, 0.067, 0.095, 0.018], [0.059, 0.049, 0.122, 0.05, 0.034, 0.042, 0.055, 0.1, 0.02]];
const TRUNK = [[0.985, 0.137, 0.141, 0.25, 0.141, 0.13, 0.134, 0.144, 0.218, 0.012, 0.019], [1.05, 0.114, 0.131, 0.245, 0.122, 0.122, 0.127, 0.137, 0.226, 0.003, 0.095], [1.1, 0.1, 0.126, 0.224, 0.111, 0.124, 0.129, 0.141, 0.223, 0, 0.137], [1.17, 0.116, 0.154, 0.192, 0.13, 0.137, 0.149, 0.166, 0.207, 0, 0.076], [1.24, 0.136, 0.127, 0.154, 0.151, 0.144, 0.156, 0.161, 0.177, 0, 0.013]];

const EYE = [0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((k) => +(i === k))), eightOf = (P, b) => (builtOf(P) ? [0, 0, 0, 0, ...rowOf(P, EYE, b)] : sculpts(P));
const EV = [1, 0]; function ahead(h, w4, S, says, own) { let i = 1; while (i < DEEP_AT.length - 1 && h > DEEP_AT[i]) i++; const t = clamp((h - DEEP_AT[i - 1]) / (DEEP_AT[i] - DEEP_AT[i - 1])); let s = 0; for (let k = 0; k < w4.length; k++) s += w4[k] * (DEEPS[k][i - 1] + (DEEPS[k][i] - DEEPS[k][i - 1]) * t); const d = (own?.whole && h < 1.12 ? own(1, step(h)) : s + (own && !own.whole ? own(1, step(h)) : 0)) * S[h > 1.1 ? 3 : 1][2]; return d + (says ? says(0.07, h, d, EV)[1] : 0); }

export function wideAt(P, sk, pressed = 1) {
  const J = sk.J, S = sk.S, B = P.body, hipS = S[1][0], hipY = J[1][1], legY = J[12][1], knee = J[13][1], foot = J[14][1], heavy = clamp(0.75 * B.belly + 0.6 * Math.max(0, B.bulk - 1)), limb = S[6][0] * (1 + 0.2 * (0.26 * Math.max(0, B.thighs - 0.3) + 0.23 * Math.max(0, B.hips - 0.3) + 0.2 * B.belly)), hid = (k) => P.hide.includes(k), up = S[1][1];
  
  const full = legSaid(P), H0 = 0.93, w4 = eightOf(P), high = (y) => (y >= H0 ? hipY + (y - H0) * up : hipY * Math.max(0, y) / H0), own = full === null ? null : figured(P.hers, heavyOf(P));
  let bare; if (full === null) bare = [[0, J[12][0] + 0.05 * limb], [foot, J[12][0] + 0.045 * limb], [knee, J[12][0] + 0.06 * limb], [legY, J[12][0] + 0.09 * limb], [hipY + 0.02, Math.max(0.168 * hipS * (1 + 0.16 * (B.hips - 0.3) + 0.3 * heavy), J[12][0] + 0.075 * limb)], [high(1.03), 0.14 * hipS * (1 + 0.6 * heavy) * (sk.r.middle + waistSaid(P))], [high(1.2), 0.155 * S[3][0] * (1 + 0.25 * heavy)], [high(1.36), 0.15 * S[3][0]]];
  else { const hips = B.hips - 0.3 + (sk.r.seat - 1) / 0.107, waist = waistSaid(P) + sk.r.middle - 1, of = (c) => w4.reduce((s, w, k) => s + w * c[k], 0), l = legY - knee, at = [foot + 0.06, foot + 0.7 * (knee - foot), knee, knee + 0.25 * l, knee + 0.5 * l, knee + 0.75 * l, high(0.84), high(0.88), high(0.92)]; bare = [[0, J[12][0] + of(LEGS[0]) * S[6][0]], ...LEGS.map((c, i) => [at[i], J[12][0] + of(c) * S[6][0] + c[8] * hips * hipS]), ...TRUNK.map(([y, ...c]) => [high(y), ((own?.whole ? 0 : of(c)) + c[8] * hips + c[9] * waist + (own ? own(0, step(y)) : 0)) * S[y < 1.1 ? 1 : 3][0]]), [high(1.36), 0.15 * S[3][0]]]; }
  const is = sk.out?.wide, bareAt = (y) => { let w = bare[bare.length - 1][1]; for (let i = 1; i < bare.length; i++) if (y <= bare[i][0]) { const a = bare[i - 1], b = bare[i]; w = a[1] + ((b[1] - a[1]) * (y - a[0])) / Math.max(1e-6, b[0] - a[0]); break; } return w; }, body = (y, q) => { if (is && y >= is[0][0] && y <= is[12][0]) { const t = ((y - is[0][0]) / Math.max(1e-6, is[12][0] - is[0][0])) * 12, k = Math.min(11, Math.floor(t)), i = q > 0 ? 1 : 2; return Math.max(is[k][i], is[k + 1][i]); } if (hid("legs") && y < legY) return 0; if (hid("trunk") && y >= legY) return 0; return bareAt(y); };
  const told = (w) => P.told[P.wear.indexOf(w)] ?? {}, hangs = (w) => pressed * STANDS[hangOf(w, told(w))[0]];
  
  const cuts = (w) => { const [a, b, c, d] = cutOf(fitHung(P, w)), at = [[foot, d], [knee, 1.35 * c + 0.005], [high(0.86), b], [high(0.96), a]]; return (y) => { let i = 1; while (i < 3 && y > at[i][0]) i++; const p = at[i - 1], q = at[i]; return pressed * (p[1] + (q[1] - p[1]) * clamp((y - p[0]) / (q[0] - p[0]))); }; };
  
  
  const gives = (w) => { const hang = hangOf(w, told(w))[0]; return hang === "loose" || hang === "baggy" ? STANDS.slim / STANDS[hang] : 1; };
  
  const men = full !== null && builtOf(P), clears = (w, y) => (men && y > high(w.hem) + 0.04 ? pressed * (w.fit >= 0.45 ? 0.02 : w.open > 0 ? 0.014 : 0) * hipS * clamp((high(1.18) - y) / (0.12 * up)) : 0);
  const bells = [], cloth = [];
  for (const w of P.wear) {
    if (w.under) continue; if (w.kind === "skirt" || (w.kind === "top" && w.hem < (guards(P) ? 0.86 : 0.8))) {  const y0 = 0.985, len = Math.max(0.05, y0 - w.hem), down = (y) => (y0 - (y >= hipY ? H0 + (y - hipY) / up : (y / hipY) * H0)) / len;
      if (full === null) { const flare = w.flare + (w.kind === "top" ? 0.1 : 0); bells.push((y) => { const t = down(y); return t < 0 || t > 1.02 ? 0 : (0.168 * (1 + 0.3 * heavy) * (1 + 0.06 * t) + 0.02 * Math.min(1, 3 * t) + flare * len * 0.36 * t + 0.035 * t * len + pressed * (0.008 + 0.062 * Math.min(1, t * 1.25)) * (0.58 + 0.75 * flare) * 0.8) * hipS; }); }
      
      else { const from = 1.211 * bareAt(high(0.88)) - 0.033 * hipS, top = w.kind === "top", out = ((top ? 0.323 : 0.224) * w.flare + 0.091 * w.fit) * len * hipS, shaped = { hoop: (t) => 1 + 0.06 * Math.min(1, 3 * t), bubble: (t) => 1 + 0.33 * Math.sin(Math.PI * Math.min(1, t)), tulip: (t) => 1 + 0.26 * Math.sin(Math.PI * Math.min(1, t)), pencil: (t) => 0.95 - 0.3 * t,  tutu: (t) => (w.short ? 1 + 0.3 * Math.sin(1.4 * t) : 1) }[w.shape] ?? (() => 1); if (w.shape === "tutu" && !w.short) bells.push((y) => { const t = (down(y) * len) / 0.13; return t < -0.3 || t > 1 ? 0 : (0.66 - 0.1 * Math.max(0, t)) * hipS * (1 + 0.3 * heavy); }); bells.push((y) => { const t = down(y); return t < 0 || t > 1.02 ? 0 : (from + out * t) * shaped(t) + (top ? clears(w, y) : 0); }); } }
    const wide = guards(P) ? 0 : widely(P, w, hangOf(w, told(w))[0]); if (wide > 0) cloth.push([high(w.hem), high(1.24), (y, q) => pressed * mix(STANDS.slim, STANDS.baggy, wide) + Math.min(1, wide) * Math.max(0, Math.max(body(high(1.17), q), body(high(1.24), q)) - body(y, q))], [high(1.24), 9, hangs(w), hangs(w) * gives(w)]); else if (w.kind === "top") cloth.push([high(w.hem), 9, hangs(w), hangs(w) * gives(w)]); else if (w.kind === "legs") cloth.push([high(w.hem), high(w.top), full === null ? hangs(w) : cuts(w)]); else if (w.kind === "plate") {  const at = guards(P) ? [0.1, 9] : PLATE[w.on].y; if (at) cloth.push([high(at[0]), high(at[1]), 0.02]); } else if (w.kind === "belt") cloth.push([high(w.at === undefined ? 0.98 : w.at - 0.045), high(w.at === undefined ? 1.07 : w.at + 0.045), 0.016]); else if (w.kind === "cape") cloth.push([high(w.hem), 9, 0.012]);
  }
  
  const sides = { 1: [], "-1": [] }; for (const a of P.also) {  if (!guards(P) && a.fx && !FXSOLID[a.fx]) continue; if (a.join === "skin" || !["hips", "belly", "leftShoulder", "rightShoulder", "leftLeg", "rightLeg"].includes(a.on)) continue; const o = a.on === "hips" ? [0, hipY] : a.on === "belly" ? [0, high(1.04)] : /Shoulder/.test(a.on) ? [(a.on[0] === "l" ? 0.17 : -0.17), high(1.37)] : [(a.on[0] === "l" ? J[12][0] : J[15][0]) / hipS, legY];
    for (const s of a.shapes) for (const m of s.mirror ? [1, -1] : [1]) { if (s.carve) continue; const b = reach(s, m); if (b.lo[2] > 0.14 || b.hi[2] < -0.12) continue; for (const q of [1, -1]) { const x = q > 0 ? b.hi[0] + o[0] : -(b.lo[0] + o[0]); if (x > 0.13) sides[q].push([o[1] + b.lo[1] * up, o[1] + b.hi[1] * up,  Math.min(0.14, (b.hi[0] - b.lo[0]) * 0.8, guards(P) ? 9 : Math.max(0, x - body(o[1] + ((b.lo[1] + b.hi[1]) / 2) * up, q) / hipS)) * hipS, x * hipS, b.hi[2] * hipS]); } } }
  if (guards(P)) for (const a of P.raw?.also ?? []) if (a?.like === "tool belt") for (const q of [1, -1]) sides[q].push([high(0.86), high(1.06), 0.06 * hipS]);
  const says = trunkSays(P, 0, 0, sk.r), tops = P.wear.filter((w) => w.kind === "top" && !w.under);
  
  const lies = P.move.stand === "thumbs in belt" ? (builtOf(P) ? 0.055 * armOf(sk, 1).l : 0) : full === null ? 0 : -0.07 * (P.hers?.much ?? 0) * heavyOf(P) * (tops.length ? Math.max(...tops.map(gives)) : 1);
  return Object.assign((y, q, under = false) => { let c = 0, c2 = 0, all = 0; for (const [a, b, o9, u9 = o9] of cloth) if (y > a - 0.02 && y < b + 0.02) { const o = typeof o9 === "function" ? o9(y, q) : under === true ? u9 : o9; all += o; if (o > c) { c2 = c; c = o; } else if (o > c2) c2 = o; }  if (full !== null) c += 0.8 * (all - c - c2); let w = body(y, q), deep = !is && y > hipY - 0.03 * up && w ? ahead(H0 + (y - hipY) / up, w4, S, says, own) : 0.74 * w; if (w) { w += c + Math.max(0, ...tops.map((t) => clears(t, y))); deep += c; } for (const f of bells) { const r = f(y); if (r > w) { w = r; deep = Math.max(deep, r); } } let more = 0; for (const [a, b, x] of sides[q]) if (y > a - 0.02 && y < b + 0.02 && x > more) more = x; return [w + pressed * more + (under === "behind" ? lies : 0), deep]; }, { sides });
}






export function carryOf(P, sk) { const wide = wideAt(P, sk), out = new Float32Array(16),  under9 = !guards(P); { const A = armOf(sk, 1), thick = 0.05 * sk.S[7][0], o = (f, k) => Math.max(0, ...[1, -1].map((q) => wide(A.y - f * A.l, q, under9)[0] + (k < 0 ? thick : Math.max(thick, thickArm(P, sk, 7, k))) - A.x)) / A.l; out[8] = o(0.35, 0); out[9] = Math.max(out[8], o(0.7, 1)); out[10] = Math.max(out[9] * 0.8, o(1, -1)); out[12] = thickArm(P, sk, 7, 3); out[11] = Math.max(...[0.1, 0.4, 0.8].map((f) => wide(A.y - f * A.l, 1)[1])) / A.l; } [1, -1].forEach((s, e) => { const w = planned(P, sk, wide, s, heldBy(P, s, sk)[0]?.[1], heldBy(P, -s, sk)[0]?.[1]); out.set(w.carry, 4 * e); if (w.two) out[14 - e] = -(1 + w.two.reduce((a, x, k) => a + clamp(Math.round((x + 0.64) * 200), 0, 255) * 256 ** k, 0)); if (w.g && legSaid(P) !== null) { const [lap, lay] = lapPack(w.g, -s, armOf(sk, s).hs); out[13 + e] = lap; out[15] += lay * (e ? 256 : 1); } });  if (legSaid(P) !== null && out[3] < 1 && out[7] < 1) out[10] = Math.max(out[10], out[0], out[4]); return out; }

function foldAhead(P, sk) {
  const C = chestOf(P), form = C && formOf(C), much = form ? Math.max(0, form.deep - 0.0445 - 0.0222 * Math.max(0, P.body.bust - 0.4)) : 0, { y, l } = armOf(sk, 1), wide = wideAt(P, sk), stands = (f) => wide(y - f * l, 1)[1] / l, most = Math.max(...[0.1, 0.4, 0.8].map(stands)), on = thickArm(P, sk, 7, 3) - 0.006, hangs = P.wear.some((w) => w.kind === "top" && hangOf(w, P.told[P.wear.indexOf(w)] ?? {})[0] !== "tight") ? 0.13 : 0.09, at = 0.93 + (y - 0.38 * l - sk.J[1][1]) / sk.S[1][1];
  return Math.max(much > 0 ? (sk.S[3][2] * much * clamp((at - form.fold + hangs) / (form.up - form.fold + hangs))) / (0.95 * l) : 0, ...FOLDED.map(([up, ahead], k) => (stands(-up) + (on + 0.015 * k) / l) / ahead - most));
}

const hungOff = (P) => Math.max(0, ...P.wear.map((w, i) => { const [h, much] = w.kind === "top" && outs(w) ? hangOf(w, P.told[i] ?? {}) : ["tight", 0]; return w.open > 0 || h === "loose" || h === "baggy" ? STANDS[h] * much + 0.026 * widely(P, w, h) : 0; }));

function collarAhead(P, sk) {
  const C = chestOf(P), form = C && formOf(C), { y, l } = armOf(sk, 1), hangs = P.wear.filter((w) => w.kind === "top" && !w.under && (!(w.hem >= 1.3) || w.matter === "fur")).map((w) => hangOf(w, P.told[P.wear.indexOf(w)] ?? {})), bare = wideAt(P, sk, 0)(y - 0.15 * l, 1)[1];
  const on = 0.33 * hangs.reduce((a, [h, much]) => a + STANDS[h] * much, 0) + (hangs.some(([h]) => h === "quilted") ? 0.021 : 0);
  return ((form ? bare + 0.15 * form.deep * sk.S[3][2] + 0.039 : 0.5 * bare + 0.203 - 0.05 * heavyOf(P)) + on) / l;
}

export function aheadOf(P, sk, carry, laid, deepOf = null) { const p = laid.map((l) => l?.place ?? 0), { y, l } = armOf(sk, 1), wide = wideAt(P, sk); return p.some((v) => v >= PUTS.behind && v < PUTS.chin) ? Math.max(wide(y - 0.66 * l, 1)[0] + hungOff(P) / 0.55, hungOff(P) > 0 ? (deepOf?.(P, sk)?.[1] ?? 0) / 0.55 : 0) / l : p.includes(PUTS.collar) ? collarAhead(P, sk) : p.includes(PUTS.chin) ? (wide(y - 0.1 * l, 1)[1] + wide(y - 0.22 * l, 1)[1]) / (2 * l) + 0.06 : carry[11] + (p.some((v) => v >= PUTS.under && v <= PUTS.across) ? foldAhead(P, sk) : 0); }



export function hangsOf(P, who) {
  const c = who.carry, J = who.sk.J, [style, grown, mine, arms] = stoodBy(P, who), own = (2 * mine) % 1, way = wayOf(style), stands = Math.abs(style), hers = way > 0 ? stoodAt(own, 1, style) : null, heavy = heavyOf(P), she = clamp(style), he = Math.max(-style, 0), side = mine < 0.5 ? 1 : -1, l = Math.hypot(J[7][0] - J[6][0], J[7][1] - J[6][1], J[7][2] - J[6][2]) + Math.hypot(J[8][0] - J[7][0], J[8][1] - J[7][1], J[8][2] - J[7][2]), a = Math.abs(J[6][0]) / l, s = avatarStands(1, heavy, 0, 0, she, he), e = heroEase(avatarEase(arms, heavy), way * arms, stands), bow = s[0] + s[1] + e[1] + e[2], lists = hers ? between(avatarLists(arms, heavy, she, he), leantBy(heroLists(avatarHerLists(arms, heavy, hers.turn), arms, stands), hers.leans, arms), way) : avatarLists(arms, heavy, she, he);
  
  const hand = (q, x, z, free) => { const on = q === side ? 1 : 0, h = avatarEaseHand(arms, heavy), o = avatarOwnHand(arms, heavy, on, own), b = hers ? heroHangs(avatarHerHangs(way * arms, on, hers.turn), way * arms, stands, on) : [0, 0, 0], x0 = 0.1 - 0.05 * arms + h[0] + o[0] + b[0], y0 = -0.94 + 0.035 * arms + h[1] + o[1] + b[1], z0 = 0.12 - 0.05 * arms + h[2] + o[2] + b[2], tips = free ? 0.9 * q * side * lists[0] * lists[2] : 0;
    if (!(grown > 0 && free)) { const x9 = Math.max(x, x0); return [x9 - tips, arms > 0 ? avatarDown(x0, y0, x9) : y0, z0]; }
    const [t, y, ahead] = way === 1 ? [0, y0, z0] : avatarRests(a, x, z, y0, z0, bow), x9 = avatarOut(x0, avatarRound(a, x, t)); return [x9 - tips, avatarDown(x0, y, x9), ahead]; };
  const from = (q, i) => (c[i + 3] < 3 ? hand(q, c[i], c[i + 2], c[i + 3] < 1) : [c[i], c[i + 1], c[i + 2]]);
  return { left: from(1, 0), right: from(-1, 4), bow: arms > 0 ? bow : 0 };
}

function laid(g) { const low = (h) => { const c = Math.cos((h * D) / 2), s = Math.sin((h * D) / 2), u = g.pts.map((p) => -((p[1] - PALM) * c + p[2] * s)), m = Math.max(...u), z = g.pts.filter((p, i) => u[i] > m - 0.005).map((p) => p[2]); return [m, Math.min(...z), Math.max(...z)]; }, mid = (g.lo[2] + g.hi[2]) / 2, u0 = low(0); let h = 0, [u, a, b] = u0; const way = a > mid ? 1 : -1; while (Math.abs(h) < 90 && a > mid === b > mid) { h += way; [u, a, b] = low(h); } return a > mid === b > mid || u0[0] - u <= 0.005 ? [0, u0[0]] : [h, u]; }

function lapPack(g, q, hs) { const level = g.kind === "up" || g.kind === "palm" || g.kind === "tray", stands = level || g.kind === "hangs" || g.kind === "out", [h, u] = level ? [0, -(g.tall[0] + (g.lift ?? 0))] : g.kind === "out" ? [0, -g.lo[1]] : stands ? [0, PALM - g.lo[1]] : laid(g); return [clamp(Math.round(Math.max(0, u) * hs * 200), 0, 255) + 256 * clamp(Math.round(Math.max(0.034, q > 0 ? g.hi[0] : -g.lo[0]) * hs * 400), 1, 255) + 65536 * (level ? clamp(Math.round(Math.max(0, g.hi[2]) * hs * 200), 0, 255) : 0), stands ? 0 : 128 + h]; }

export function gripsOf(P, sk) { return [1, -1].map((s) => { const held = heldBy(P, s, sk); return held.length === 0 ? null : planned(P, sk, wideAt(P, sk), s, held[0][1], heldBy(P, -s, sk)[0]?.[1]).g; }); }

const LEN = 0.96, MOST = 0.87, THICKS = [[0.034, 0.035, 0.031, 0.026], [0.047, 0.048, 0.042, 0.036], [0.085, 0.084, 0.071, 0.06], [0.055, 0.057, 0.05, 0.042], [0.055, 0.042, 0.035, 0.029], [0.054, 0.043, 0.036, 0.029], [0.065, 0.049, 0.042, 0.034], [0.067, 0.05, 0.042, 0.035]], OFF = 0.65, FREE = 42;
function thickArm(P, sk, n, k) { return (legSaid(P) === null ? 0 : OFF * (P.face?.kind === "woman" ? 0.72 : 1) * sk.S[n][0] * eightOf(P, brawnOf(P)).reduce((s, w, i) => s + w * THICKS[i][k], 0)); }



function both(sk, wide, side, g) {
  const A = armOf(sk, side), l = A.l, hs = A.hs, c = Math.cos(BLADED), s = Math.sin(BLADED), [up, most, back] = g.two.map((v) => v * hs), deep = Math.abs(g.at[0]) * hs, fist = PALM * hs, gap = 0.04 * hs, sum = (x) => x * x; let best = null, on = most;
  
  for (const part of [1, 0.85, 0.7]) { if (best !== null) break; on = part * most; for (const y of [0.28, 0.34, 0.4, 0.46]) { const h = A.y - y * l + up, [w, d] = wide(h, side); for (let x = 0.3 * A.x; x < A.x + 0.35 * l; x += 0.02) for (let z = 0; z < 0.55 * l; z += 0.02) {
    const near = Math.hypot(x - A.x * c, y * l, z + A.x * s) / l, o = x - deep, far = (Math.hypot(o + A.x * c, y * l - up, z + fist + on - A.x * s) - 0.05 * hs) / l; if (near < 0.4 || near > 0.92 || far > 0.94) continue;
    let clears = true; for (let k = 0; clears && k <= 6; k++) { const f = z + fist - back + ((back + on) * k) / 6; clears = sum((o * c - f * s) / (w + gap)) + sum((o * s + f * c) / (d + gap)) > 1; } if (!clears) continue;
    const bad = sum(near - 0.62) + sum(far - 0.8) + sum((x - A.x) / l) + 2 * sum(y - 0.36); if (best === null || bad < best[0]) best = [bad, [((x - A.x * c) * c - (z + A.x * s) * s) / l, -y, ((x - A.x * c) * s + (z + A.x * s) * c) / l, g.tips ? 4.8 : 4.9], on / hs];
  } } }
  if (best === null) return null; const t = by(g.R, [0, g.two[0], best[2]]).map((v, k) => (v + g.at[k]) * hs); return { carry: best[1], two: [t[0], t[1] - fist, t[2]], g };
}
export function foreOf(P, side) { const r = 0.02, fat = fatOf(P); return { side, kind: "as", R: NONE, r, fat, at: [-side * (palmOf(fat) + r), -0.002 - 0.4 * r, 0.004] }; }
function planned(P, sk, wide, side, top = null, other = null) {
  const A = armOf(sk, side), hs = A.hs, l = A.l, thick = 0.038 * sk.S[side > 0 ? 7 : 10][0], thicks = [0, 1, 2, 3].map((k) => Math.max(thick, thickArm(P, sk, side > 0 ? 7 : 10, k))), own = legSaid(P) !== null,  kept = guards(P), lain = (w) => (kept ? w : (y, q) => w(y, q, true)), lies = lain(wide);
  
   const beside = (inner, lo, hi, is = lies, gap = 0.012, along = 0, by = thicks) => { for (let d = 3; d < 60; d++) { const sn = Math.sin(d * D) * LEN * l, cs = Math.cos(d * D) * LEN * l; let ok = true; [0.5, 0.65, 0.8, 0.92].forEach((f, k) => { if (A.x + f * sn - by[k] < is(A.y - f * cs, side)[0]) ok = false; }); for (let k = 0; ok && k <= 8; k++) if (A.x + sn - (along * clamp((d - 12) / 18) * (lo + ((hi - lo) * k) / 8) * sn) / cs - inner - gap < is(A.y - cs + lo + ((hi - lo) * k) / 8, side)[0]) ok = false; if (ok) return d; } return 60; };
  const at = (d, z, how) => [Math.max(0.03, LEN * Math.sin(d * D)), -LEN * Math.cos(d * D), z, how];
  
  const free = beside(0.032 * hs, -0.15 * hs, 0.02); if (!top) { const  soft = kept ? lain(wideAt(P, sk, 0.4)) : lies,  falls = !kept && P.wear.some((w) => !w.under && w.kind === "top" && w.hem < 0.8 && w.open > 0), of = (by) => beside(0.02 * hs, (falls ? -0.16 : -0.11) * hs, 0.02, soft, falls ? 0.024 : 0.004, kept ? 0 : 1, by), d = of(thicks), d9 = own && d > FREE ? Math.max(FREE, of([thick, thick, thick, thick])) : d;
    
    if (kept) return { carry: at(d9, 0.06, 0), g: null };
    
    const y9 = A.y - LEN * l * Math.cos(d9 * D), x9 = A.x + LEN * l * Math.sin(d9 * D); let deep = wide(y9 - 0.05 * hs, side)[1] + 0.004; for (const [a, b, , x, z] of wide.sides[side]) if (z > 0 && a < y9 + 0.1 * hs && b > y9 - 0.11 * hs) deep = Math.max(deep, z / Math.sqrt(Math.max(0.1, 1 - ((x + 0.03 * hs) / x9) ** 2)));
    return { carry: at(d9, (deep + 0.02 * hs) / l, 0), g: null }; }
  if (top.two && !other && !kept && !sk.out) { const is = both(sk, wide, side, top); if (is !== null) return is; }
  let g = top, hung = false; const q = -side;   
  if (g.kind !== "up" && g.kind !== "palm" && g.kind !== "tray") {
    
    const inner = Math.max(0.034, g.word && !g.heavy ? g.wide : q > 0 ? g.hi[0] : -g.lo[0]) * hs, d = Math.max(free, beside(inner + 0.01, Math.min(-0.15, g.lo[1]) * hs, Math.max(0.02, Math.min(0.12, g.hi[1])) * hs));
    
    
    if (g.kind !== "hangs" || d <= 40) return { carry: at(d, g.kind === "hangs" ? 0.04 : 0.12, g.kind === "hangs" ? 2.8 : ((g.own && g.kind === "as" && !g.tips) || g.heavy ? 2 : 1) + (g.big > 0.3 ? 0.4 : 0.15)), g };
    
    hung = g.own === true; g = seated({ ...g, kind: "up", R: UP, word: g.word }, g.told[0], g.told[1]);
  }
  
  
  const half = (x) => (x.kind === "palm" ? x.d[0] / 2 : x.kind === "tray" ? Math.max(x.d[0], x.d[2]) / 2 : Math.min(0.2, Math.max(x.d[0], x.d[2]) / 2)) * hs;
  const pair = !!other && (other.kind === "up" || other.kind === "palm" || other.kind === "tray"), girth = half(g), low = 2 * girth + (pair ? 2 * half(other) : 0) > 2 * A.x && g.tall[1] - g.tall[0] > 0.12, inner = pair ? (Math.max(0.034, q > 0 ? g.hi[0] : -g.lo[0]) + 0.02) * hs : 0;
  const len = g.tall[1] - g.tall[0], chest = A.y - 0.5 * l, long = g.kind === "up" && len > 1.15 * (chest / hs) && g.tall[0] < -0.2, palm = 0.08 * hs, fits = (h) => Math.min(MOST, Math.sqrt(0.81 - clamp((A.y - h) / l, 0.5, 0.8) ** 2));
  const a = (low && !long ? 65 : g.kind === "palm" ? 12 : g.kind === "tray" ? 24 : long ? 48 : g.tall[0] < -0.3 ? 40 : 24) * D, sn = Math.sin(a), cs = Math.cos(a), reach = (y) => { const [w, d] = wide(y, side); return 1 / Math.sqrt((sn / Math.max(w, 0.02)) ** 2 + (cs / Math.max(d, 0.02)) ** 2); };
  const want = (lo, hi) => { let need = 0; for (let k = 0; k <= 12; k++) { const y = lo + ((hi - lo) * k) / 12; if (y >= 0) need = Math.max(need, reach(y)); } const R = need + (long ? Math.min(girth, 0.06 * hs) : girth) + 0.03 * hs; return [(Math.max(R * sn, A.x + 0.1 * l, inner) - A.x) / l, Math.max(R * cs - palm, (low && !long ? 0.12 : g.kind === "palm" ? 0.42 : 0.5) * l) / l]; };
  
  let high = chest; if (low && !long) for (let h = Math.min(chest, sk.J[1][1] + 0.04 * hs); h < chest; h += 0.02 * hs) { const [x, z] = want(Math.max(0, h + g.tall[0] * hs), Math.min(A.y, h + Math.max(0.05, g.tall[1]) * hs)); if (Math.hypot(x, z) <= fits(h)) { high = h; break; } }
  const drop = clamp((A.y - high) / l, 0.5, 0.8), most = high < chest ? fits(high) : MOST;
  const hi = Math.min(A.y, long ? high + 0.2 : high + Math.max(0.05, g.tall[1]) * hs); let foot = long ? 0.03 : high + g.tall[0] * hs, [ox, oz] = want(Math.max(0, foot), hi), far = Math.hypot(ox, oz);
  
  while (long && far > most && foot < high - 0.2 * hs) { foot += 0.04; [ox, oz] = want(foot, hi); far = Math.hypot(ox, oz); }
  
  if (far > most && (pair || low)) { ox = Math.min(ox, most); oz = Math.sqrt(Math.max(0, most * most - ox * ox)); }
  else if (far > most) { ox *= most / far; oz *= most / far; }
  const up = -Math.min(drop, Math.sqrt(Math.max(0.02, 0.9 * 0.9 - ox * ox - oz * oz)));
  if (long) { const lift = clamp((foot - (A.y + up * l)) / hs - g.tall[0], -(g.tall[1] - 0.16), -g.tall[0] - 0.1); g = { ...g, at: [g.at[0], g.at[1], g.at[2] + lift], ...(legSaid(P) === null ? null : { lift, lo: [g.lo[0], g.lo[1], g.lo[2] + lift], hi: [g.hi[0], g.hi[1], g.hi[2] + lift] }) }; }
  return { carry: [ox, up, oz, g.own ? (hung ? 4.6 : 4.9) : 3.9], g };
}

;$run.rule=2;$module("avatar/hold.js",$m,{});
