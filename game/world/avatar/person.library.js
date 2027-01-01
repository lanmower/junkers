import{WeakMap,WeakSet}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./person.library.js";$run.rule=3;


















































































































































































































































































"no things";
export { mix, smooth };
export const num = (x, d, a = -Infinity, b = Infinity) => (Number.isFinite(x) ? clamp(x, a, b) : d);

const bound = (v, d, a, b) => (typeof v === 'number' ? clamp(v, a, b) : d);

export const v3 = Object.freeze({ add, sub, mul, dot, cross, len, norm, mix: blend });
export { dice } from "./throws.js";
export const hashStr = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
export function hash3(x, y, z) { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 2147483647); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }

export const rgb8 = (t, d) => tone8(t) ?? (d ? rgb8(d) : [200, 200, 200]);
export const shade8 = (c, k) => [clamp(c[0] * k, 0, 255), clamp(c[1] * k, 0, 255), clamp(c[2] * k, 0, 255)];
export const mix8 = v3.mix;
export const pack8 = (c) => (c[0] | 0) + (c[1] | 0) * 256 + (c[2] | 0) * 65536;   
export const unpack8 = (t) => [t & 255, (t >> 8) & 255, (t >> 16) & 255];        


export const LID = 0.12, BLUSH = 0.3;

import { hersOf, framed, adorned, BROWED, browsOf, FACE_SHAPES, HEADS, lidOf, rosy, laces, seated, SMILES, whichHead, YOUNGLY } from "./hers.js";
import { MATTERS, MATTER } from "../matter/matter.js";
import { oklab } from "../light/oklab.mjs";
import { APART, SHORT, lab8, toneGap } from "./aside.js";
import { lettered, textRoom } from "./font.js";
import { asMany } from "./letterwide.js";
import { KNUCKLE } from "./knuckle.js";
import { add, blend, cross, dot, len, mul, norm, sub } from "../lib/vectors.mjs";
import { TIPS } from "./fingers.js";
import { FXRISES, FXS, FXSOLID, FXWHOLE, fxOf } from "./fxs.js";
import { BIRDS, GROWN, GROWS, creature, grow } from "./grown.js";
import { toothed } from "./teeth.js";
import { tiaras } from "./tiara.js";
import { earsOn } from "./ears.js";
import { COVERS, COVERSIZE, COVERTWO, COVERTONE, COVERMARK, PLACES, PAINTS, LOOKTONES, OVERS, LOOKN } from "./covers.js";
import { gripped, carryOf, hangOf, onFinger, plainAt, wideAt, HANGINGS } from "./hold.js";
import { closeOf } from "./fall.js";
import { onNeck } from "./rings.js";
import { armourOf, packOf, stethoscopeOf, thingOf, toolsOf } from "./things.js";
import { tailOf } from "./fur.js";
import { womanOf, young } from "./necks.js";
import { builtAs } from "./builds.js";
import { stands } from "./built.js";

export { neckMan, neckSlim, neckWide, young } from "./necks.js";
import { WORDS } from "./rows.js"; 
import { BEARDS, STUFF, WORN_AT, asAnimal, facedOf, beast, beardSaid, called, cutSaid, hairSaid, thingSaid, drapedOf, garmentOf, headLike, wordAt, wordOf, alsoLike, modest, shoeNamed, shoeWord, wordsWorn, wornBack, PIECE } from "./words.js";
import * as words9 from "./words.js";
import { CLOTHTONE, HAIRTONE, LEVELS, PRINTS, SKINTONE, SLEEVES, UNSAID, capes } from "./glimpse.js";
import { TALL } from "./outline.js";
export { LEVELS, PRINTS, TALL };
import { printFar } from "./prints.js";
import { asCalled, WEARS } from "./names.js";
import { skinDrawn } from "./skintone.js";
import { agesIn, ashore, aThing, bigHead, BIGHEAD, bodied, BODYCLOTH, childish, clamp, COUNTS, COVERING, empty, given, grownSaid, HE, held, HERSELF, hex, hidesHead, hips, inSkin, keptOf, knows, leftOf, listOf, mayBeChild, NETS, ownTone, plainly, PLAINNECK, READ, reworn, rgbOf, saidIn, saidOf, SHE, shortBody, skinCurved, SKINS, some, spelled, sentenceChild, suited, taken, tone8, unseen, WORN, youngIn } from "./guard.js";
export { childish, clamp, held, hex, leftOf, mayBeChild, nearTone, sentenceChild, SKINS, tone8, WORN } from "./guard.js";
import { OWNEARS, SPECIES, speciesOf } from "./species.js";
import { own as OWN } from "./own.js";
import { SPINS } from "./spins.js";
import { SAVI, noOne, isText } from "./savi.js";
import { PLANS, buildOf, lapped, posedAt, specOf, stanceOf, unlapped } from "./plans.js";
import { BARE, bodice, lapFrom, neckIn, over1, ripsOf, SLITS, strung } from "./cuts.js";
import { broughtOut, by, endsOf, formOf, halfOf, joined, mix, openFeet, outOf, repeated, roomOf, smooth, thickOf, turned, turnRows, twinOf } from "./forms.js";

export const FABRICS = ['none', 'satin', 'velvet', 'wool', 'tweed', 'lace', 'tulle', 'fishnet', 'sequins', 'vinyl', 'mail', 'scale', 'corduroy', 'canvas', 'quilt', 'holo', 'cable', 'brocade', 'lame', 'ribbed', 'mesh', 'bandage'];

const FABMAT = { wool: 'knit', tweed: 'knit', cable: 'knit', ribbed: 'knit', sequins: 'metal', mail: 'metal', lame: 'metal', vinyl: 'rubber', holo: 'plastic' };

export const WEAVES = { satin: [0.72, 0.55, 2, false], velvet: [0.38, 2.66, 1.3, true] };



const facing = Math.sqrt(1 - 0.5 ** 2);
const FABTONE = Object.fromEntries(Object.entries(WEAVES).map(([f, [a, b, p, away]]) =>
  [f, a + b * (away ? 1 - facing : facing) ** p]));


const TIED = /sash|rope|cord|obi|\btie|ribbon|band\b|wrap|scarf|cloth|fabric|woven|\bweb|canvas|corset|cummer|karate|\bgi\b|silk|satin/i, STRETCHES = /sweat|jump|knit|pullover|cardigan|varsity|letterman|\bsock|\bglove|\bmitt|scarf|beanie/i, STITCHED = /sweater|jumper|pullover|cardigan|knit|crochet|\bwool|beanie|mitten/i;

const INSUEDE = /\bin (?:[\w-]+ ){0,3}(?:suede|nubuck)\s*(?:$|[,.;]|and\b|with\b)/i;
function asMade(g, w, says, nets) {
  const name = `${g.kind} ${g.name ?? ''} ${typeof w.like === 'string' ? w.like : ''}`, plain = w.matter === undefined && w.fabric === undefined;
  if (g.kind === 'belt' && plain && !['knot', 'bow', 'obi', 'ribbon'].includes(w.tie) && !TIED.test(name)) g.matter = /chain/i.test(name) ? 'metal' : 'leather';
  if ((g.fabric === 'wool' || g.fabric === 'tweed') && g.matter === 'knit' && w.matter !== 'knit' && !STRETCHES.test(name)) g.matter = 'cloth';
  if (nets && w.fabric === undefined && (g.matter === 'cloth' || g.matter === 'knit') && ['legs', 'socks'].includes(g.kind) && /fish-?net/i.test(name)) g.fabric = 'fishnet';
  if (g.matter === 'knit' && g.fabric === 'none' && STITCHED.test(name)) g.fabric = 'wool'; else if (g.matter === 'knit' && g.fabric === 'wool' && /jacket|coat|varsity|letterman/i.test(name)) g.fabric = 'none';
  if (g.matter === 'leather' && g.fabric === 'none' && (/suede|nubuck/i.test(name) || (['top', 'legs', 'skirt'].includes(g.kind) && INSUEDE.test(says)))) g.fabric = 'velvet';
}
const numbered = (words) => Object.fromEntries(words.map((w, i) => [w, i]));
export const FABRIC = numbered(FABRICS);
export const PRINT = numbered(PRINTS);


export const CORNER = { cut: 10000, psize: 500, coils: 7, whiskers: 9, trim: 22, skin: 1, body: 8, texel: 32, clear: 6 };
export const TRIM = 0.014;   


const SIDES = [[1, 'left'], [-1, 'right']], SIDED = ['left', 'right'];



export const BONES = ['root', 'hips', 'spine', 'chest', 'neck', 'head', 'leftUpperArm', 'leftLowerArm', 'leftHand', 'rightUpperArm', 'rightLowerArm', 'rightHand', 'leftUpperLeg', 'leftLowerLeg', 'leftFoot', 'rightUpperLeg', 'rightLowerLeg', 'rightFoot', 'tail', 'tail2',
  ...[[''], ['2', '3']].flatMap((joints) => SIDED.flatMap((s) => ['Thumb', 'Index', 'Middle', 'Ring', 'Little'].flatMap((f) => joints.map((j) => s + f + j))))];
export const PARTS = 30, HANDS = 20, NB = BONES.length, BI = numbered(BONES);

export const HANGS = [-1, 0, 1, 2, 3, 4, 3, 6, 7, 3, 9, 10, 1, 12, 13, 1, 15, 16, 1, 18, 8, 8, 8, 8, 8, 11, 11, 11, 11, 11, ...Array.from({ length: NB - PARTS }, (_, k) => (k % 2 ? PARTS + k - 1 : 20 + k / 2))];
export const partOf = (b) => (b < PARTS ? b : 20 + ((b - PARTS) >> 1));
export const A45 = Math.SQRT1_2;

const SAID = [-1, 0, 0.11, 0.5, 0.66, 0.8, 0.9, 1.02, 1.12, 1.24, 1.375, 1.41, 1.7, 3], MADE = [-1, 0, 0.1, 0.515, 0.69, 0.855, 0.93, 1.06, 1.15, 1.25, 1.388, 1.425, 1.7, 3];
function between(X, Y) { return (y) => { for (let i = 1; i < X.length; i++) if (y <= X[i]) return Y[i - 1] + ((Y[i] - Y[i - 1]) * (y - X[i - 1])) / (X[i] - X[i - 1]); return y; }; }
export const fy = between(SAID, MADE), yf = between(MADE, SAID);
export const ALONG = 0.46 / 0.51;

export const STD = { upperArm: 0.245, lowerArm: 0.215, hand: 0.17, upperLeg: 0.39, leg: 0.815, ankle: 0.09, head: 0.185, headCentre: [0, 1.585, 0.006] };

export const handAt = (wr, s, along, z, up = 0) => [wr[0] + s * A45 * (along + up), wr[1] - A45 * (along - up), wr[2] + z];

export const HAND = { palm: [-0.017, 0.015].map((z) => [[0.02, z * 0.7], [0.072, z]]), fingers: [-0.0275, -0.0092, 0.0092, 0.0275].map((z, i) => [[0.07, z * 0.95], [0.128 - 0.012 * Math.abs(i - 1.4), z * 1.12, -0.006]]), thumb: [[0.028, 0.03], [0.078, 0.052, -0.004]], r: { palm: [0.021, 0.019], fingers: [0.0088, 0.0074], thumb: [0.0105, 0.0085] } };
export { KNUCKLE, TIPS, MATTERS, MATTER, SAVI };

export function wornHat(a, shapes) { return (a.on === "crown" || (a.on === "head" && shapes.some((s) => !s.carve && s.at[1] > 0.025))) && shapes.some((s) => !s.carve && (halfOf(s, [1, 0, 0]) > 0.095 || halfOf(s, [0, 0, 1]) > 0.095)); }

export const saidAs = (a, W) => [rgb8(a.tone, '#8a8a8a'), MATTER[a.matter] ?? MATTER[W.matter] ?? MATTER.cloth];

export const RATIOS = { sh: 1, hx: 1, ank: 1, tall: 1, head: 1, wide: 1, bulk: 1, legs: 1, arms: 1, torso: 1, hands: 1, feet: 1, neck: 1, nape: 1, middle: 1, seat: 1, folds: 1 };


export function skeleton(R) {
  const r = { ...RATIOS, big: 1, ...R }; 
  const foot = Math.sqrt(r.feet), ank = STD.ankle * foot * r.ank, legY = ank + STD.leg * r.legs, rest = r.rest ?? 0, hip = legY + 0.025 - rest, tor = 0.49 * r.torso, neckL = 0.095 * r.torso * r.neck + (r.above ?? 0), drop = neckL * (1 - (r.sunk ?? 1)), headH = STD.head * r.head;
  const p = r.plan, u = r.unit ?? r.tall * TALL / (hip + rest + tor + neckL - drop + headH);        
  const J = new Array(NB), S = new Array(NB), each = (k) => [k, k, k];
  const set = (n, p, s) => { J[BI[n]] = [p[0] * u, p[1] * u, p[2] * u]; S[BI[n]] = [s[0] * u, s[1] * u, s[2] * u]; };
  const deep = (0.5 + 0.5 * r.wide) * (0.6 + 0.4 * r.bulk), trunk = [r.wide, r.torso, deep];
  set('root', [0, 0, 0], each(1));
  set('hips', [0, hip, 0], trunk); set('spine', [0, hip + 0.1 * r.torso, 0], trunk); set('chest', [0, hip + 0.24 * r.torso, 0], trunk);
  set('neck', [0, hip + tor - drop, 0], [r.bulk * r.nape, r.torso * r.neck + (r.above ?? 0) / 0.095, r.bulk * r.nape]); set('head', r.out?.top ? [r.out.top[0], r.out.top[1] - headH, r.out.top[2]] : [0, hip + tor + neckL - drop, 0], each(r.head * r.big));
  { const ty = hip + (p ? p.tail[0] * r.torso : 0), tz = -(p ? p.tail[1] : 0.09) * deep; {  const tb = r.bulk / (r.fuller ?? 1); set('tail', [0, ty, tz], each(tb)); set('tail2', [0, ty + (r.rises ? 0.13 : -0.13) * tb, tz - 0.17 * tb], each(tb)); } }
  
  const hx = 0.107 * r.hx * (0.4 + 0.6 * r.wide), limb = r.limb ?? r.bulk, arm = [limb, r.arms, limb], leg = [r.leg ?? limb, r.legs, r.leg ?? limb], hand = each(r.hands);
  
  
  const shin = r.shin ? [leg[0], r.legs * r.shin, leg[2]] : leg;
  leg[1] -= (shin[1] - r.legs) * (STD.leg - STD.upperLeg) / STD.upperLeg;
  for (const [s, n] of SIDES) {
    
    const o = r.out?.[s], sh = o?.arm ?? [s * 0.148 * r.sh * r.wide * (p ? p.shoulder[0] : 1), hip + 0.405 * r.torso - (r.low ?? 0), p ? p.shoulder[1] * deep : 0], d = [s * A45, -A45, 0], lx = o?.leg?.[0] ?? s * hx * (p ? p.hip[0] : 1), lz = o?.leg?.[1] ?? (p ? p.hip[1] * deep : 0);
    
    const wrist = v3.add(sh, v3.mul(d, (STD.upperArm + STD.lowerArm) * r.arms));
    set(n + 'UpperArm', sh, arm); set(n + 'LowerArm', v3.add(sh, v3.mul(d, STD.upperArm * r.arms)), arm); set(n + 'Hand', wrist, hand);
    for (const f in KNUCKLE) set(n + f, v3.add(wrist, v3.mul(handAt([0, 0, 0], s, ...KNUCKLE[f]), r.hands)), hand);
    set(n + 'UpperLeg', [lx, legY, lz], leg); set(n + 'LowerLeg', [lx, legY - STD.upperLeg * leg[1], lz], shin); set(n + 'Foot', [lx, ank, lz], each(foot));
  }
  
  const base = p?.chain ? {} : null, tall = base ? J0[BI.leftUpperLeg][1] : 0; if (base) p.chain.forEach((n, k) => { set(n, [0, legY * (1 - k / 6), 0], [limb, legY / tall, limb]); base[BI[n]] = [0, tall * (1 - k / 6), 0]; });
  return { J, S, u, r, base, out: r.out || null, stance: p && r.unit ? stanceOf(p, J, S) : null, sure: r.sure }; 
}


const LEVEL = 0.06;
function planned(plan, R) { const r = { ...R, plan, hands: R.hands * R.bulk, feet: R.feet * R.bulk * R.bulk }; for (const k in plan.R) r[k] = (r[k] ?? 1) * plan.R[k]; r.unit = 1; let one = skeleton(r);
  
  for (let it = 0; it < 4 && Math.abs(one.stance.tilt) > LEVEL; it++) { r.arms = Math.max(0.2, r.arms + 0.94 * r.torso * (one.stance.tilt - Math.sign(one.stance.tilt) * LEVEL)); one = skeleton(r); } return skeleton({ ...r, unit: (r.tall * TALL) / (one.stance.J[BI.head][1] + STD.head * one.r.head) }); }
export const J0 = skeleton().J;

const KIN = 1.28;
export const LIMB = { head: ['head', 'neck'], neck: ['neck'], trunk: ['hips', 'spine', 'chest', 'neck'], arms: ['leftUpperArm', 'leftLowerArm', 'rightUpperArm', 'rightLowerArm'], hands: ['leftHand', 'rightHand'], legs: ['leftUpperLeg', 'leftLowerLeg', 'rightUpperLeg', 'rightLowerLeg'], feet: ['leftFoot', 'rightFoot'], leftHand: ['leftHand'], rightHand: ['rightHand'] };

const MEASURES = { legs: [1.04, 1, 0.809, 1.036], torso: [0.9, 1.063, 1.124, 0.95], arms: [0.94, 0.95, 0.976, 0.968], head: [1, 0.9, 0.98, 0.95], neck: [0.6, 0.86, 0.9, 0.72], nape: [0.84, 1, 1, 0.94], sh: [1.12, 1.226, 1.347, 1.15], hx: [0.91, 0.983, 1.412, 1.107], hands: [0.98, 1.35, 1.45, 1.2], ank: [1.06, 1.063, 1.22, 1.167] };

const CHILD = { head: 1.15, neck: 0.9, nape: 0.9, legs: 0.96, wide: 0.9, bulk: 0.88, hands: 0.97, feet: 0.97 };

const SURELY = { body: { head: 0.86, hands: 1.15, bulk: 1.06 }, belly: [0.9, 1.5] }, sureOf = (t, isHeld) => (!isHeld && plainlyGrown(t) && t.body?.plan !== 'four' && (t.face?.kind ? t.face.kind === 'woman' : t.body?.bust > 0.1) ? SURELY : null), ownWeight = (g, bulk, belly) => clamp((1.25 - bulk) / 0.15) * clamp((g.belly[1] - belly) / (g.belly[1] - g.belly[0])), fullerOf = (g, bulk, belly) => 1 + ((g.body.bulk ?? 1) - 1) * clamp(1 - 4 * clamp(0.75 * belly + 0.6 * Math.max(0, bulk - 1))) * ownWeight(g, bulk, belly), stoutHead = (bulk, wide) => 1 + 0.16 * Math.max(0, bulk - 1) + 0.1 * Math.max(0, wide - 1);


const GROWNFORM = ['bust', 'bra', 'bustLow', 'bustWide', 'hips', 'waist', 'butt', 'thighs', 'muscle', 'cleavage'];


function heldBy(t) {
  const frees = (more) => !mayBeChild({ ...t, ...more }), less = (of, word) => (typeof of === 'string' ? of.replace(word, ' ') : of), word = saidIn(t).match(/[^\s,.;:!?()"]+/g)?.find((w) => frees({ says: less(t.says, w), name: less(t.name, w) }));
  return word ? ` (by "${word}" in what they say or are named)` : frees({ says: undefined, name: undefined }) ? ' (by what they say or are named)' : frees({ body: { ...t.body, tall: undefined } }) ? ' (by their height)' : frees({ body: { ...t.body, head: undefined }, head: { ...t.head, wide: undefined, long: undefined } }) ? ' (by the size of their head)' : frees({ face: { ...t.face, age: undefined } }) ? ' (by their age)' : '';
}
function formTold(t, say, why) {
  for (const k of GROWNFORM) if (t.body?.[k] !== undefined && Number(t.body[k]) !== (PLAIN.body[k] ?? 0)) say(`body.${k}`, why);
  if (t.body?.build !== undefined && (!Array.isArray(t.body.build) || t.body.build.length)) say('body.build', why);
}

export const MAW = [63, 26, 29];
function childTold(t, say) {
  const f = t.face; if (!f) return; if (f.makeup) say('face.makeup', 'not made: a child wears none'); if (f.eyes?.lash > 0) say('face.eyes.lash', 'not made: a child wears none');
  for (const k of ['lips', 'tone']) if (k === 'lips' ? f.mouth?.lips > 0.2 : f.mouth?.tone !== undefined) say('face.mouth.' + k, 'not made: a child has no painted mouth');
}
function plainChild(P, kin) {
  const F = P.face; if (F) { F.makeup = { liner: 0, wing: 0, shade: 0, tone: null }; F.eyes.lash = 0; F.mouth.lips = Math.min(F.mouth.lips, 0.1); if (!kin) F.mouth.tone = null; }
}

function unfaced(P) {
  P.beard = null; Object.assign(P.head, { nose: 0, ears: 0, point: 0, brow: 0 }); if (P.face) { Object.assign(P.face, { brows: null, blush: 0, freckles: 0, makeup: { liner: 0, wing: 0, shade: 0, tone: null } }); P.face.mouth.lips = 0; }
}

export const fullOf = (P, mx = mixedOf(P)) => mx.picks.reduce((t, [n, k]) => t + (n === 6 ? k : 0), 0);

export function trunkDip(at, n) { const f = new Float32Array(14).fill(-9), y0 = 1.4; for (let i = 0; i < n; i++) { const x = at(i * 3), y = at(i * 3 + 1), z = at(i * 3 + 2), k = Math.round((y0 - y) / 0.05) + 0; if (k >= 0 && k < 14 && Math.abs(y0 - k * 0.05 - y) < 0.014 && Math.abs(x) < 0.22 && Math.abs(z) < 0.3 && z > f[k]) f[k] = z; } let b = 2, c = 7; for (let k = 3; k < 5; k++) if (f[k] > f[b]) b = k; for (let k = 8; k < 10; k++) if (f[k] > f[c]) c = k; let d = 0; for (let k = b + 1; k < c; k++) d = Math.max(d, f[b] + ((f[c] - f[b]) * (k - b)) / (c - b) - f[k]); return d; }

export function waistSaid(P, dip = 0, dip6 = 0) { const w = PLAIN.body.waist - P.body.waist; return w > 0 ? Math.max(dip6 > 0 ? w * (0.36 + 1.2 * fullOf(P)) * clamp(dip / dip6) : 0, held(P) ? 0 : 0.6 * (w - 0.2)) : w * 0.36; }

export function trunkSays(P, dip, dip6, { middle, seat }, chest = null) { const B = P.body, g = chest ? 0 : Math.max(0, B.bust - 0.4), hp = B.hips - PLAIN.body.hips, w = waistSaid(P, dip, dip6) + (middle - 1); if (!(g || hp || B.butt > 0 || w || seat !== 1)) return null; const man = P.face?.kind === 'man'; return (x, y, z, o) => { const a = Math.abs(x), f = 1 - smooth(0.24, 0.32, a), e = w * Math.exp(-0.5 * ((y - 1.1) / 0.06) ** 2) * f; o[0] = 1 + e + (0.107 * hp + (seat - 1)) * Math.exp(-40 * (y - 0.92) ** 2) * f;  const u = y - (man ? 0.82 : 0.89); o[1] = e * (z > 0 ? 0.9 : 1.8) * z + (z > 0.02 ? 0.0222 * g * Math.exp(-115.6 * (a - 0.07) ** 2 - 84.4 * (y - 1.23) ** 2) : 0) - (z < -0.02 ? (man ? 0.0231 : 0.0178) * Math.max(0, B.butt) * Math.exp(-88.9 * (a - 0.06) ** 2 - (man ? (u < 0 ? 200 : 90) : 71.1) * u * u) : 0); return o; }; }



export const BRAS = ['none', 'soft', 'tshirt', 'lifted', 'sports'];
const supported = (P, how) => !P.beast && !P.move?.machine && !P.hide.includes('trunk') && !laidTrunk(P.body) && !childDrawn(how) && womanOf(P);
export function chestOf(P, how) {
  if (!surely(P) || !supported(P, how)) return null;
  const said = P.raw?.body ?? {}, age = Number(P.raw?.face?.age ?? 34);
  
  let bra = P.body.bra;
  if (said.bra === undefined) for (const w of P.wear ?? []) {
    if (w.kind !== 'top') continue;
    if (w.patches) bra = 'none';
    else if (w.neck === 'triangle') bra = 'soft';
    else if (w.dips || ['low', 'plunge', 'sweetheart', 'square'].includes(w.neck)) bra = 'lifted';
    else continue;
    break;
  }
  return { size: typeof said.bust === "number" ? P.body.bust : 0.5, bra, sculpt: !!P.hers?.figure, low: bound(said.bustLow, clamp((age - 24) / 48, 0.08, 0.85), 0, 1), wide: P.body.bustWide, cleavage: bra === 'lifted' && said.cleavage === undefined ? 0.68 : P.body.cleavage };
}

export const ownLegs = (P) => held(P) || P.beast || P.hide.includes('trunk') || P.hide.includes('legs');

export const legSaid = (P) => (ownLegs(P) ? null : surely(P) ? (P.body.thighs - PLAIN.body.thighs) * (1 - heavyOf(P)) : 0);

export const NECKZ = -0.0045;

export function neckAxis(sk, shares, goes = shares) { const own = [BI.chest, BI.neck, BI.head], p = [0, 0, 0], yOf = (w, sy) => { let y = 0; for (let k = 0; k < 3; k++) y += w[k] * placeIn(sk, own[k], 0, sy, NECKZ, p)[1]; return y; }, mix3 = (sy) => { const w = shares(sy), q = [0, 0, 0, 0]; for (let k = 0; k < 3; k++) { const b = own[k]; placeIn(sk, b, 0, sy, NECKZ, p); q[3] += w[k] * p[1]; q[0] += w[k] * p[2]; q[1] += w[k] * sk.S[b][0]; q[2] += w[k] * sk.S[b][2]; } return [q[3], sy, q[0], q[1], q[2], ...goes(sy)]; }, Q = []; for (let i = 0; i <= 36; i++) Q.push(mix3(1.3 + i * 0.01)); let h = 1; const rises = Q.every((q, i) => i === 0 || q[0] >= Q[i - 1][0]); return { y: (sy) => yOf(shares(sy), sy), at: (y, r = []) => { let i = rises ? h : 1; while (i > 1 && !(y > Q[i - 1][0])) i--; while (i < Q.length - 1 && y > Q[i][0]) i++; h = i; const a = Q[i - 1], b = Q[i], t = clamp((y - a[0]) / Math.max(1e-6, b[0] - a[0])); for (let k = 0; k < 8; k++) r[k] = a[k] + (b[k] - a[k]) * t; r[8] = Math.max(0.2, (b[0] - a[0]) / 0.01); return r; } }; }


export const heft = (P) => clamp(Math.max(heavyOf(P), ((P.body.bulk ?? 1) - 1) / 0.25));
export const manly = (P) => Math.min(1, sculpts(P)[1] + (P.face?.kind === "man" ? heavyOf(P) : 0)), heavyOf = (P) => sculpts(P)[2];


const laidTrunk = (B) => { const p = B.plan && PLANS[B.plan]; return p && (p.lies || (p.builds[B.animal] ?? Object.values(p.builds)[0]).round); };

const byBelly = (B) => 0.75 * B.belly, byBulk = (B) => 0.6 * Math.max(0, B.bulk - 1), MUSCLED = 0.2;

export function sculpts(P) {
  if (laidTrunk(P.body)) return [0, 1, 0, 0]; const B = P.body, f = held(P) ? 0 : +womanOf(P), m = clamp(B.muscle), h = clamp(byBelly(B) + byBulk(B) - (f || held(P) ? 0 : m * Math.min(byBulk(B), 0.6 * MUSCLED)));
  return [(1 - h) * f * (1 - m), (1 - h) * (1 - f), h, (1 - h) * f * m];
}

export const slightOf = (P) => mixedOf(P).w[1] * 0.24 * (childish(P) ? 2.2 : 1) * (1 - clamp(P.body.muscle)), SLIGHTLEG = 0.4;

export const hashOf = hashStr;
export const selfOf = (P) => P.self || JSON.stringify([P.face?.shape ?? '', P.skin.said ?? P.skin.tone, P.body.tall, P.body.wide, P.body.bust, P.face?.kind]);


const BUST9 = [0.9, 0.8, 0.15, 0.4, 0.85, 0.8, 0.5, 0.55, 0.5], OWNS = ['legs', 'torso', 'arms', 'sh', 'hx', 'hands', 'ank'];
const OWN9 = [[0.922, 0.986, 0.954, 0.992, 1.074, 1.112, 0.865], [0.972, 1.006, 0.97, 1.012, 1.043, 1.121, 0.958], [0.905, 1, 0.99, 1.033, 0.907, 0.917, 0.773], [0.954, 0.989, 0.997, 0.993, 0.968, 0.977, 0.804], [0.996, 0.992, 1.026, 1.009, 1.113, 0.912, 0.87], [0.864, 1.084, 0.867, 1.082, 1.141, 0.962, 1.004], [0.968, 0.986, 1.045, 0.994, 1.017, 1, 0.943], [0.996, 0.941, 0.985, 0.968, 1.06, 0.827, 0.928], [0.895, 1.001, 1, 1.001, 1.04, 0.903, 0.852]];

export const PICKS = [0.65, 0.35];

export function mixedOf(P) {
  const s = sculpts(P); if (!womanOf(P) || held(P) || laidTrunk(P.body)) return { w: s, picks: [] }; const own9 = P.hers?.figure?.picks; if (own9) return { w: [0, 0, 0, s[3]], picks: own9.map((n, i) => [n, PICKS[i] * (1 - s[3])]) };
  const a = s[0], full = s[2], said = P.raw?.body?.bust, hash = hashOf(selfOf(P)), all = [0, 1, 2, 3, 4, 6, 7, 8], near = typeof said === 'number' ? all.filter((k) => Math.abs(BUST9[k] - said) <= 0.3) : [], pool = near.length ? near : all;
  const one = pool[hash % pool.length], rest = pool.filter((k) => k !== one), two = rest.length ? rest[(hash >>> 5) % rest.length] : one, picks = [];
  if (a > 0.02) picks.push([one + 1, PICKS[0] * a], [two + 1, PICKS[1] * a]); if (full > 0.02) picks.push([6, full]);
  const total = picks.reduce((t, x) => t + x[1], 0); return { w: [1 - s[3] - total, 0, 0, s[3]], picks };
}

const byPart9 = (P, of) => { const b = byBelly(P.body); return b > 0 ? (of * b) / (b + byBulk(P.body)) : 0; };

export const ownBelly = (P) => (!surely(P) || !womanOf(P) || laidTrunk(P.body) ? 0 : byPart9(P, sculpts(P)[2]));
export const bellyPart = (P) => (!surely(P) || laidTrunk(P.body) ? 0 : byPart9(P, 1));

export function measured(P) { if (laidTrunk(P.body)) return {}; const { w, picks } = mixedOf(P), M = {}; for (const k in MEASURES) { const own = OWNS.indexOf(k), base = MEASURES[k][0]; M[k] = MEASURES[k].reduce((t, v, i) => t + v * w[i], 0) + picks.reduce((t, [n, share]) => t + share * (own < 0 ? base : (base + OWN9[n - 1][own]) / 2), 0); }  if (!held(P)) M.hands -= 0.17 * w[2] + (0.16 - 0.06 * clamp(P.body.muscle ?? 0)) * w[1];  if (!held(P) && P.face?.kind === 'man' && speciesOf(P.raw ?? {}) < 0) M.head += 0.06 * w[1]; if (surely(P)) { M.hx += w[2] * (1 - MEASURES.hx[2]); M.legs += w[2] * (1 - MEASURES.legs[2]); } if (childish(P)) for (const k in CHILD) M[k] = (M[k] ?? 1) * CHILD[k]; if (!young(P) && P.face?.kind === "man") M.sunk = 1 - 0.07 * manly(P); const build = framed(stands(P, M), P.hers);
  
  
  
  if (surely(P) && !P.beast) build.neck = Math.max(build.neck, 0.78 * build.head / build.torso);
  return build;
}
const outer = (k) => (w) => w.kind === k && !w.under;

export function soleOf(P) { const s = P.hide.includes('feet') || P.hide.includes('legs') ? undefined : P.wear.find(outer('shoes')); return s !== undefined && s.sole > 0.03 ? s.sole - 0.022 : 0; }

export function bodyOf(P, G = {}) {
  const B = P.body, R = {}, M = measured(P);
  G = builtAs(G, P);
  for (const k in G) if (G[k] !== undefined && !(k in RATIOS && G[k] > 0 && G[k] < Infinity)) throw new Error(k in RATIOS ? `lib/avatar: body.${k} is ${G[k]}: a proportion is a number over 0` : `lib/avatar: body.${k} is no proportion: ${Object.keys(RATIOS).join(", ")}`);
  for (const k in RATIOS) R[k] = (k === "tall" ? B.tall / TALL : B[k] ?? 1) * (G[k] ?? 1) * (M[k] ?? 1) * (k === "head" ? stoutHead(B.bulk, B.wide) : 1);
  
  if (R.head > 1 && !P.beast && !young(P)) R.above = 0.06 * (R.head - 1);
  if (M.shin) R.shin = M.shin;
  R.sunk = M.sunk ?? 1;  { const mx = B.bulk > 1 && surely(P) ? mixedOf(P) : null, of = mx ? mx.w[2] : 0, hv = mx ? of || ownBelly(P) : 0; if (hv > 0) { R.limb = (R.bulk / B.bulk) * mix(B.bulk, 0.6 + 0.4 * B.bulk, hv); R.leg = of > 0 ? (R.bulk / B.bulk) * mix(B.bulk, 1, of) : R.bulk; } if (!(of > 0) && mx && mx.w[1] === 0) { const d = 0.6 + 0.4 * B.bulk, g = Math.max(B.wide, Math.min(1, B.wide) * d) / B.wide; if (g > 1) { const t = mx.w[3], u = Math.min(1, (g - 1) / (d - 1)), full = fullOf(P, mx); R.wide *= g * (1 - t) + t; R.leg = R.bulk * t + (R.bulk / B.bulk) * (B.bulk * (1 - u) + mix(d, 0.4 + 0.6 * d, full) * u) * (1 - t); } } } { const g = sureOf(P.raw ?? {}, held(P)), kin = speciesOf(P.raw ?? {}) >= 0; if (g) {  let was = B.bulk; if (g.body.bulk) for (let i = 0; i < 16; i++) was = B.bulk / fullerOf(g, was, B.belly ?? 0); const share = 1 + (g.body.head - 1) * ownWeight(g, was, B.belly ?? 0); if (was !== B.bulk) R.fuller = B.bulk / was; if (kin) R.big = KIN / share; else if (share < 1) R.sure = share * stoutHead(B.bulk, B.wide) / stoutHead(was, B.wide); } else if (kin) R.big = KIN; } R.low = M.low; {  const his = !held(P) && !womanOf(P) && !laidTrunk(B), own = his ? Math.min(byBulk(B), 0.6 * MUSCLED) * clamp(B.muscle) * mixedOf(P).w[1] : 0; if (own > 0) { R.wide *= 1 + own / 3; R.limb = (R.limb ?? R.bulk) * (1 + own / 3); }  const arms = his && !surely(P) ? 0.25 * mixedOf(P).w[2] * smooth(1.1, 1.4, B.bulk) : 0; if (arms > 0) { R.leg ??= R.limb ?? R.bulk; R.limb = (R.limb ?? R.bulk) * (1 + arms); } } if (P.hers) R.fuller = (R.fuller ?? 1) * P.hers.frame.bulk;
  
  
  R.ank += soleOf(P) / (STD.ankle * (held(P) ? Math.sqrt(R.feet) : 1));
  if (B.plan) return planned(specOf(B.plan, B.animal, surely(P)), R);
  
  R.rises = P.also.some((a) => a.on === 'tail' && a.shapes.some((s) => { if (s.carve) return false; const { lo, hi } = roomOf(s); return hi[1] > Math.max(0.15, hi[0] - lo[0]); })); const sk = skeleton(R); if (!P.hide.includes('trunk') || P.within?.includes('trunk')) return sk; const its = { ...P, also: P.also.filter(trunked) }, things = carries(its, sk), out = comesOut(P, sk, things); let made = out ? skeleton({ ...R, out }) : sk, rest = 0;
  
  if (!out && !borne(P) && things.length) made = skeleton({ ...R, rest: (rest = lowest(things) / sk.u) });
  if (!P.hide.includes('head')) return made;
  
  const top = Math.max(0, ...(out ? carries(its, made) : things).map((t) => t.box[1][1])) + (out && !borne(P) ? out.drop * made.u : 0); if (top < 0.1) return made; const k = clamp((R.tall * TALL) / top, 0.3, 5); if (out) for (const w of out.wide) for (let i = 0; i < 3; i++) w[i] *= k; return skeleton({ ...R, tall: R.tall * k, rest, ...(out && { out }) });
}




const spare = (a) => 0.01 + 0.25 * a.blend;
const lowest = (things) => Math.min(...things.map((t) => t.box[0][1] + spare(t.a)));

const footed = (sk, things) => things.some((t) => /Leg$|Foot$/.test(BONES[t.b]) && t.a.join !== 'skin' && t.box[0][1] + spare(t.a) < 0.5 * sk.J[BI.leftFoot][1]);

const borne = (P) => !P.hide.includes('legs') || P.also.some((a) => { const b = ANCHORS[a.on]?.[0] ?? a.on; return b === 'root' || /Leg$|Foot$/.test(b); });
const trunked = (a) => { const b = ANCHORS[a.on]?.[0] ?? a.on; return a.join !== 'skin' && (!a.fx || FXSOLID[a.fx]) && (b === 'root' || LIMB.trunk.includes(b)); };
function comesOut(P, sk, things) {
  const u = sk.u;
  const F = things.map((t) => ({ b: t.b, k: least(sk, t.b), box: t.box, on: t.shapes.filter((s) => !s.carve && sizeOf(s) > 0.1).map((s) => { const f = formOf(s); return { d: f.d, room: roomOf(s, f) }; }) })), lo = Math.min(...F.map((f) => f.box[0][1])), hi = Math.max(...F.map((f) => f.box[1][1])), far = Math.max(...F.map((f) => Math.max(f.box[1][0], -f.box[0][0]))); if (hi - lo < 0.3 * u || hi < sk.J[BI.spine][1]) return null;
  const at = (x, y, z) => { let d = 1e9; for (const f of F) { if (x < f.box[0][0] || x > f.box[1][0] || y < f.box[0][1] || y > f.box[1][1] || z < f.box[0][2] || z > f.box[1][2]) continue; const p = unplace(sk, f.b, [x, y, z]); let e = 1e9; for (const s of f.on) if (outOf(s.room, p) <= Math.max(0, e)) e = Math.min(e, s.d(p)); d = Math.min(d, e * f.k); } return d; };
  
  const mid = (y) => { let best = [0, 0, 0]; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const x = i * 0.07 * u, z = j * 0.08 * u, d = at(x, y, z) + 0.02 * Math.abs(x) + 0.01 * Math.abs(z); if (d < best[2]) best = [x, z, d]; } return best[2] < -0.015 * u ? best : null; }, side = (y, m, s) => { let x = m[0]; let st = 0.032 * u; while (s * x < far + 0.02 && at(x, y, m[1]) < 0) x += s * st; for (let k = 0; k < 3; k++) { st /= 2; x += (at(x - s * st, y, m[1]) < 0 ? 0 : -s * st); } return x; };
  const legX = sk.J[BI.leftUpperLeg][0], limb = sk.S[BI.leftUpperArm][0], thigh = sk.S[BI.leftUpperLeg][0], hipY = sk.J[BI.leftUpperLeg][1] + 0.03 * u; const legs = !P.hide.includes('legs'); let drop = 0;
  
  const deepAt = (x, y, z0) => { let best = z0, d = at(x, y, z0) - 0.004; for (let j = -6; j <= 6; j++) { const e = at(x, y, j * 0.04 * u); if (e < d) { d = e; best = j * 0.04 * u; } } return best; }, legAt = (y, m, s) => s * clamp(s * side(y, m, s) - 0.085 * thigh, 0.05 * thigh, Math.max(0.052 * thigh, legX)), takes = (y) => { const m = mid(y); return m && mid(y + 0.05 * u) && [1, -1].every((s) => { const x = legAt(y, m, s); return at(x, y, m[1]) < 0 && at(x, y + 0.05 * u, m[1]) < 0; }); };
  while (legs && drop < u && !takes(hipY + drop)) drop += 0.02 * u; if (drop >= u) drop = 0; if (!borne(P)) drop = lowest(things);
  
  let lm = mid(hipY + drop); if (lm && drop === 0 && legs && [1, -1].some((s) => { const x = legAt(hipY, lm, s), z = deepAt(x, hipY, lm[1]), fore = at(x, hipY, z + 0.085 * thigh); return Math.min(fore, at(x, hipY, z - 0.085 * thigh)) > -0.002 || fore > 0.004; })) { const x = legAt(hipY, lm, 1), z = deepAt(x, hipY, lm[1]); let y = hipY; while (y > hipY - 0.4 * u && at(x, y - 0.02 * u, z) < 0) y -= 0.02 * u; drop = -Math.max(0, hipY - 0.07 * u - y); lm = mid(hipY + drop) ?? lm; }
  
  const top = sk.J[BI.leftUpperArm][1], row = (y) => { const m = mid(y); if (!m || !mid(y + 0.05 * u)) return null; const a = side(y, m, 1), b = side(y, m, -1); return [m, a - b, a, b]; }, rows = []; for (let ay = 0; ay < 0.45 * u || top + drop - ay > lo; ay += 0.03 * u) rows.push([ay, row(top + drop - ay)]); const widths = rows.filter(([, r]) => r).map(([, r]) => r[1]).sort((x, y) => x - y), usual = widths[widths.length >> 1], near = rows.filter(([y, r]) => y < 0.45 * u && r && r[1] > 0.85 * usual && r[1] < 1.6 * usual), pick = near.find(([, r], i) => near.every(([, o], j) => j <= i || (r[2] >= o[2] && r[3] <= o[3]))) ?? rows.find(([y, r]) => y < 0.45 * u && r), ay = pick ? pick[0] : 0, am = pick?.[1][0]; if (!am && !lm) return null;
  
  const out = { drop: drop / u, wide: [] }; if (P.hide.includes('head')) { let y = hi; while (y > lo && !mid(y)) y -= 0.02 * u; const m = mid(y); if (m) out.top = [m[0] / u, (y + 0.015 * u - drop) / u, m[1] / u]; } for (let k = 0; k <= 12; k++) { const y = mix(Math.max(0, lo), hi, k / 12), m = mid(y); out.wide.push([y - drop, m ? Math.max(0, side(y, m, 1)) : 0, m ? Math.max(0, -side(y, m, -1)) : 0]); }
  for (const s of [1, -1]) { out[s] = {}; if (am) { const x = side(top + drop - ay, am, s); out[s].arm = [s * Math.max(0.03 * u, s * x - 0.042 * limb) / u, (top - ay) / u, deepAt(x - s * 0.05 * limb, top + drop - ay, am[1]) / u]; } if (lm) { const x = legAt(hipY + drop, lm, s); out[s].leg = [x / u, clamp(deepAt(x, hipY + drop + 0.02 * u, lm[1]), -0.2 * u, 0.2 * u) / u]; } }
  return out;
}

export const AXIS = BONES.map((b) => (/Arm$/.test(b) ? [(b.startsWith('left') ? 1 : -1) * A45, -A45, 0] : [0, 1, 0]));



const beyond = (sk, x, y, z, hangs) => { const top = STD.headCentre[1] - 0.115 + 0.055 * (1 - clamp((z - STD.headCentre[2]) / 0.05)) * (1 - clamp((Math.abs(x) - 0.045) / 0.025)); return (1 / sk.sure - 1) * (hangs === 2 ? 1 : smooth(top, top - 0.04, y)); };
export function place(sk, b, p, hangs = 0) { return placeIn(sk, b, p[0], p[1], p[2], [0, 0, 0], hangs); }
export function placeIn(sk, b, x, y, z, o, hangs = 0) {
  const j0 = sk.base?.[b] ?? J0[b], j = sk.J[b], s = sk.S[b], a = AXIS[b], q0 = x - j0[0], q1 = (sk.stance?.spec.lies ? unlapped(x, y, z) : y) - j0[1], q2 = z - j0[2];
  if (a[1] === 1) { const k = hangs && b === BI.head && sk.sure ? 1 + beyond(sk, x, y, z, hangs) : 1; o[0] = j[0] + q0 * s[0] * k; o[1] = j[1] + q1 * s[1] * k; o[2] = j[2] + q2 * s[2] * k; return o; }
  const al = q0 * a[0] + q1 * a[1] + q2 * a[2], k = s[1] - s[0];   
  o[0] = j[0] + q0 * s[0] + a[0] * al * k; o[1] = j[1] + q1 * s[0] + a[1] * al * k; o[2] = j[2] + q2 * s[0] + a[2] * al * k; return o;
}

export function unplace(sk, b, p, hangs = 0) {
  const j0 = sk.base?.[b] ?? J0[b], j = sk.J[b], s = sk.S[b], a = AXIS[b]; const q = [p[0] - j[0], p[1] - j[1], p[2] - j[2]], to = (x, y, z) => [x, sk.stance?.spec.lies ? lapped(x, y, z) : y, z];
  if (a[1] === 1) { let k = 1; if (hangs && b === BI.head && sk.sure) for (let i = 0; i < (hangs === 2 ? 1 : 8); i++) k = 1 + beyond(sk, j0[0] + q[0] / (s[0] * k), j0[1] + q[1] / (s[1] * k), j0[2] + q[2] / (s[2] * k), hangs); return to(j0[0] + q[0] / (s[0] * k), j0[1] + q[1] / (s[1] * k), j0[2] + q[2] / (s[2] * k)); }
  const al = q[0] * a[0] + q[1] * a[1] + q[2] * a[2], k = 1 / s[1] - 1 / s[0];
  return to(j0[0] + q[0] / s[0] + a[0] * al * k, j0[1] + q[1] / s[0] + a[1] * al * k, j0[2] + q[2] / s[0] + a[2] * al * k);
}
export const least = (sk, b) => { const s = sk.S[b]; return AXIS[b][1] === 1 ? Math.min(s[0], s[1], s[2]) : Math.min(s[0], s[1]); };


const GIRT = Object.fromEntries(Object.entries(LEVELS).filter(([, y]) => y > 0.87 && y < 1.3));
const ARMPLACES = { shoulder: 0.06, arm: 0.12, elbow: 0.2, forearm: 0.32, wrist: 0.45 };


const TAILFORM = new Map(); function tailForm(kind) { if (!TAILFORM.size) { for (const k of GROWN) if (/ tail$/.test(k)) { const shapes = grow({ kind: k, size: 1 }, '#000000', false, false, false).flatMap((a) => a.shapes ?? []), own = shapes.filter((s) => s.tone); TAILFORM.set(k, { reach: Math.max(0, ...shapes.flatMap((s) => [...(s.points ?? []), s.at, s.to]).filter(Boolean).map(v3.len)), rings: own.length, two: own[0]?.tone }); } const most = Math.max(...[...TAILFORM.values()].map((f) => f.reach)) || 1; for (const f of TAILFORM.values()) f.reach /= most; } return TAILFORM.get(kind); }
const TAILED = (s) => /\btails?\b/i.test(s) && !/\b(?:pony|pig|coat|shirt|rat)[ -]tails?\b|\btail ?coat/i.test(s);
export const ANCHORS = {
  head: ['head', STD.headCentre], face: ['head', [0, 1.57, 0.11]], crown: ['head', [0, TALL, 0]], neck: ['neck', [0, 1.42, 0]], chest: ['chest', [0, 1.24, 0]], back: ['chest', [0, 1.24, -0.0962]], belly: ['spine', [0, 1.04, 0.0886]], hips: ['hips', J0[BI.hips]], tail: ['tail', J0[BI.tail]], root: ['root', J0[BI.root]],
  leftShoulder: ['chest', [0.17, 1.37, 0]], rightShoulder: ['chest', [-0.17, 1.37, 0]],
};
const LIMBS = [['Arm', 'UpperArm', 'LowerArm'], ['Forearm', 'LowerArm', 'Hand'], ['Leg', 'UpperLeg', 'LowerLeg'], ['Shin', 'LowerLeg', 'Foot']];
for (const [s, n] of SIDES) {
  const j = (b) => J0[BI[n + b]];
  ANCHORS[n + 'Hand'] = [n + 'Hand', handAt(j('Hand'), s, 0.07, 0)]; for (const [k, b] of LIMBS) ANCHORS[n + k] = [n + b, j(b)];
  ANCHORS[n + 'Foot'] = [n + 'Foot', [j('Foot')[0], 0, 0.04]];
}
const SHAPES = ['ball', 'cone', 'tube', 'box', 'ring', 'curve', 'coil', 'lathe', 'slab'];

const HIDES = Object.keys(LIMB).filter((h) => !h.endsWith('Hand'));

const likes = (...kinds) => Object.keys(WORDS).filter((w) => kinds.includes(WORDS[w].kind)), THING = /^(hat|neck|back|tail|shoulder|waist|held)$/;
const PLAINEYES = { size: 1, apart: 1, wide: 1, high: 0, tilt: 0.22 };
const EYE_SHAPES = ['round', 'almond', 'sleepy', 'dot'], HAIR_KINDS = ['straight', 'wavy', 'curly', 'coily', 'spiky'], NECKS = ['crew', 'v', 'scoop', 'high', 'wide', 'low', 'square', 'sweetheart', 'halter', 'keyhole', 'boat', 'cowl', 'mock', 'off', 'slid', 'one', 'tube', 'triangle', 'butterfly', 'cami', 'plunge', 'band'], SEWN = { shape: ['straight', 'fishtail', 'hoop', 'bubble', 'tulip', 'bustle', 'tutu', 'pencil'], pieces: ['petals', 'leaves', 'strips', 'tongues'], studs: ['shirt', 'round', 'sailor', 'shawl', 'notch', 'peak', 'fur'], leg: ['thong', 'high', 'brief', 'boy'], on: ['neck', 'arm', 'wrist', 'thigh', 'knee', 'ankle', 'waist', 'chest'] }, POCKETS = ['patch', 'chest', 'flap', 'cargo', 'slant', 'back', 'kangaroo', 'pouch', 'knee', 'cartridges', 'rig'], STRAPS = ['suspenders', 'harness', 'overall', 'cross', 'sling', 'bandolier', 'sash', 'thigh', 'garter', 'chain', 'buckled', 'halter', 'crossed halter', 'loops', 'ruffled'], HOLES = ['round', 'diamond', 'heart', 'slash', 'drop', 'rip'], HOODS = ['up', 'down'];

export const PLATE = { chest: { y: [1.0, 1.395] }, hips: { y: [0.85, 1.03] }, arms: { limb: 'UpperArm', a: [0.045, 0.225] }, forearms: { limb: 'LowerArm', a: [0.285, 0.475] }, thighs: { limb: 'UpperLeg', leg: true, y: [0.56, 0.79] }, shins: { limb: 'LowerLeg', leg: true, y: [0.135, 0.47] }, feet: { limb: 'Foot', leg: true, y: [-1, 0.125] },  knees: { limb: 'LowerLeg', leg: true, y: [0.45, 0.59] }, shoulders: { limb: 'UpperArm', a: [-0.05, 0.13] },  pauldrons: { limb: 'UpperArm', a: [-0.075, 0.165] }, wraps: { limb: 'LowerArm', a: [0.285, 0.495] } };
const PLATES = Object.keys(PLATE).slice(0, 7);


export const LONGEST = 8192;

const clearOf = (c) => (c < 0.05 ? 0 : c < 0.45 ? 1 : c < 0.7 ? 2 : 3), noneOf = (words) => ' is none of ' + words.join(', '), show = (x) => JSON.stringify(x) ?? String(x);

const WHENCE = Symbol('whence'), whence = (x, d) => x?.[WHENCE] ?? d;


function reader(tabled) {
  const unread = [], seen = new Map(), say = (at, why) => { unread.push(at + ': ' + why); };
  const num = (x, at, d, a, b) => (x == null ? d : !Number.isFinite(x) ? (say(at, show(x) + ' is no number'), d) : x < a || x > b ? (say(at, `${x} is held to ${a} to ${b}`), clamp(x, a, b)) : x);
  const nums = (x, at, n, d, a, b) => Array.from({ length: n }, (_, i) => num(x[i], `${at}[${i}]`, d, a, b));
  const pt = (x, at, d = [0, 0, 0]) => (Array.isArray(x) && x.length >= 3 ? nums(x, at, 3, 0, -3, 3) : (x == null || say(at, show(x) + ' is no place: [x, y, z]'), d.slice()));
  const of = (o, at) => {
    const keys = (seen.get(o) ?? seen.set(o, [at, new Set()]).get(o))[1], p = (k) => (at ? at + '.' : '') + k, got = (k) => (keys?.add(k), o[k] ?? undefined), bad = (k, x, is, d) => (say(p(k), show(x) + is), d), tables = (k, x) => (tabled?.add(p(k)), x);
    const list = (k) => { const x = got(k); return x === undefined ? [] : Array.isArray(x) ? x : bad(k, x, ' is no list', []); };
    const thing = (k) => { const x = got(k); return x === undefined || x === false ? null : aThing(x) ? x : bad(k, x, ' is no {}', null); };
    const row = (k, r, d) => (r === !!r ? R.flag(k, d) : r.length > 2 ? R.num(k, d, r[1], r[2]) : r.length > 1 ? R.word(k, r[1], d) : R.tone(k, d)), R = {
      got, list, thing, bad, tables, none: (k) => (keys?.add(k), o[k] === null || o[k] === false), in: (k) => of(thing(k) ?? {}, p(k)),
      each: (k, fn) => list(k).forEach((x, i) => { const at = whence(x, `${p(k)}[${i}]`); aThing(x) ? fn(of(x, at), x, at) : say(at, show(x) + ' is no {}'); }),
      num: (k, d, a, b) => num(got(k), p(k), d, a, b), nums: (k, n, d, a, b) => nums(list(k), p(k), n, d, a, b), pt: (k, d) => pt(got(k), p(k), d), pts: (k) => list(k).map((x, i) => pt(x, `${p(k)}[${i}]`)),
      word: (k, words, d) => { const x = got(k); return x === undefined ? d : words.includes(x) ? tables(k, x) : bad(k, x, noneOf(words), d); },
      named: (k, map, d, a, b) => { const x = got(k); return typeof x !== 'string' ? num(x, p(k), d, a, b) : Object.hasOwn(map, x) ? tables(k, map[x]) : bad(k, x, noneOf(Object.keys(map)), d); },
      tone: (k, d) => { const x = got(k), is = x === undefined || x === '' || x === false ? null : tone8(x); return is ? tables(k, is) : x === undefined || x === '' || x === false ? d : bad(k, x, ' is no color', d); },
      flag: (k, d = false) => { const x = got(k); return x === undefined ? d : typeof x === 'boolean' ? x : typeof x === 'number' ? x > 0 : bad(k, x, ' is not true or false', d); },
      said: (k, d) => { const x = got(k); return x === undefined || x === '' ? d : typeof x === 'string' ? x : bad(k, x, ' is no text', String(x)); },
      clear: (d = 0) => clearOf(num(got('clear'), p('clear'), d, 0, 1)),
      some: (k, words) => { const x = got(k); return (Array.isArray(x) ? x : typeof x === 'string' ? [x] : []).filter((q, i) => (words.includes(q) && (tabled?.add(Array.isArray(x) ? `${p(k)}[${i}]` : p(k)), true)) || bad(k, q, noneOf(words))); },
      
      all: (T, own) => {
        const out = { ...T.blank, ...own };
        for (const k in o) { const r = T.rows[k]; if (r === !!r || Array.isArray(r)) out[k] = row(k, r, out[k]); }
        for (const k of T.asks) out[k] = T.rows[k](R, o);
        return out;
      },
    };
    return R;
  };
  const drop = (o, at, why) => { seen.set(o, [at, null]); say(at, why); };
  
  const ours = (o, at) => { seen.set(o, [at, null]); return of(o, at); };
  const rest = () => { for (const [o, [at, keys]] of seen) if (keys) for (const k in o) if (!keys.has(k)) say((at ? at + '.' : '') + k, "no word of a person's text here"); return [...new Set(unread)]; };
  return { say, num, of, ours, drop, rest };
}
const has = (R, k) => R.got(k) !== undefined, within = (R, k) => R.thing(k) && R.in(k), stuff = (R, d) => { const x = R.got('matter'), m = STUFF[x] ?? x; return MATTERS.includes(m) ? R.tables('matter', m) : FABRICS.includes(m) && m !== 'none' ? R.tables('matter', FABMAT[m] ?? 'cloth') : R.word('matter', MATTERS, d); };
function readPrint(R) {
  const Q = within(R, 'print'), p = Q && Q.all(ROWS.print, { tone: [255, 255, 255] });
  return p && { ...p,  ...(p.kind === 'web' ? { size: 0.5 } : null), from: has(Q, 'from') ? Q.num('from', 0.9, 0, 1.8) : null };
}

function spinOf(S, at) {
  const x = S.got('spin'); if (x === undefined) return x; if (x === 'go') return { go: 1, turns: 0, at };
  if (x !== false && typeof x !== 'number') return S.bad('spin', x, ' is no spin: go, or turns a second', null);
  const turns = x === false ? 0 : S.num('spin', 0, -10, 10); return turns ? { go: 0, turns, at } : null;
}

function readShape(S, base, say, at) {
  
  const tone = S.tone('tone', base.tone), black = base.matter === 'metal' && Math.max(...tone) < 48 && Math.max(...base.tone) > 96;
  const o = { shape: S.word('shape', SHAPES, 'ball'), at: S.pt('at'), tone, matter: stuff(S, black ? 'cloth' : base.matter), print: readPrint(S) || base.print, carve: (S.got('clear'), S.flag('carve')), mirror: S.flag('mirror'), eye: S.flag('eye'), mouth: S.flag('mouth'), turn: S.nums('turn', 3, 0, -360, 360), round: S.num('round', 0.004, 0, 0.3) };
  if (o.carve && has(S, 'tone')) o.wall = true;
  const many = (k) => Array.isArray(S.got(k)), each = (k, n, d, a, b) => (many(k) ? S.nums(k, n, d, a, b) : [0, 0, 0].slice(0, n).fill(S.num(k, d, a, b)));
  if (o.shape === 'ball') o.r = many('r') ? S.nums('r', 3, 0.05, 0.002, 2) : S.num('r', 0.05, 0.002, 2);
  else if (o.shape === 'box') o.size = each('size', 3, 0.05, 0.002, 2);
  else if (o.shape === 'ring') { o.r = S.num('r', 0.08, 0.005, 2); o.thick = S.num('thick', 0.012, 0.002, 0.5); }
  else if (o.shape === 'curve' || o.shape === 'coil') {
    if (o.shape === 'curve') { o.points = S.pts('points');  if (!o.points.some((p) => p.some((v, k) => v !== o.points[0][k]))) o.points = [o.at, v3.add(o.at, [0, 0.1, 0])]; }
    
    else { const turns = S.num('turns', 2, -8, 8), out = each('out', 2, 0.1, 0, 2), up = S.num('up', 0, -3, 3), n = clamp(Math.ceil(Math.abs(turns) * 8), 4, 40), R = turnRows(o.turn); o.shape = 'curve'; o.points = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, a = turns * t * 2 * Math.PI, q = mix(out[0], out[1], t); return v3.add(o.at, by(R, [Math.sin(a) * q, up * t, Math.cos(a) * q])); }); o.turn = [0, 0, 0]; }
    o.r = many('r') && S.got('r').length > 2 ? S.nums('r', Math.min(40, S.got('r').length), 0.02, 0.001, 1) : each('r', 2, 0.02, 0.001, 1); o.ends = S.word('ends', ['round', 'flat'], 'round');
  }
  
  else if (o.shape === 'lathe') { const K = S.list('profile').slice(0, 60).map((p) => (Array.isArray(p) ? [clamp(+p[0] || 0, 0, 2), clamp(+p[1] || 0, -3, 3)] : [0, 0])); o.profile = K.length > 1 && K.some((p) => p[0] > 0.002) ? K : (say(at + '.profile', 'a lathe says its profile: [[out, up], ...]'), [[0, 0], [0.05, 0], [0.05, 0], [0.05, 0.1], [0.05, 0.1], [0, 0.1]]); }
  
  else if (o.shape === 'slab') { const d = S.got('d'), s = each('size', 2, 0.1, 0.004, 3), R = (typeof d === 'string' ? pathRuns(S.tables('d', d), at + '.d', say) : []).filter((r) => r.p.length >= 6); if (!R.length) say(at + '.d', 'a slab says its outline, a path in a square of 100: d');
    o.runs = (R.length ? R : [{ p: [0, 0, 100, 0, 100, 100, 0, 100] }]).map((r) => r.p.map((v, i) => (i % 2 ? (50 - v) * 0.01 * s[1] : (v - 50) * 0.01 * s[0]))); o.thick = S.num('thick', 0.03, 0.002, 2); const puff = S.num('puff', 0, 0, 1); if (puff) o.puff = puff; }
  else { o.to = S.pt('to', v3.add(o.at, [0, 0.1, 0])); o.r = each('r', 2, 0.03, 0.002, 2); }
  
  const turns = ['ball', 'cone', 'tube', 'ring', 'lathe'].includes(o.shape), sweeps = o.shape === 'curve';
  if (turns || sweeps) { const sides = S.num('sides', 0, 0, 24); if (sides >= 3) o.sides = Math.round(sides); if (o.shape === 'lathe' && S.flag('hard')) o.hard = true; }
  if ((sweeps || o.shape === 'lathe') && has(S, 'flat')) o.flat = S.num('flat', 1, 0.05, 6);
  const g = (turns || sweeps) && within(S, 'ridges'); if (g) o.ridges = { n: Math.round(g.num('n', has(g, 'rows') ? 0 : 10, 0, 60)), deep: g.num('deep', 0.012, 0.001, 0.2), rows: g.num('rows', 0, 0, 30), sharp: g.flag('sharp') };
  if (has(S, 'twist')) o.twist = S.num('twist', 0, -1440, 1440); if (!sweeps && has(S, 'taper')) o.taper = S.num('taper', 1, 0.02, 5); if (!sweeps && has(S, 'bend')) o.bend = many('bend') ? S.nums('bend', 2, 0, -340, 340) : [S.num('bend', 0, -340, 340), 0];
  
  const own = o.carve || o.eye || o.mouth ? null : spinOf(S, at), turning = own === undefined ? base.spin : own, rep = S.thing('repeat'), XYZ = ['x', 'y', 'z'];
  if (turning) { o.spin = { go: turning.go, turns: turning.turns }; o.spinAt = turning.at; if (!rep && has(S, 'about')) o.spin.about = XYZ.indexOf(S.word('about', XYZ, 'x')); } if (!rep) return [o]; const Q = S.in('repeat'), round = Q.word('about', XYZ, has(Q, 'step') ? null : 'y');
  if (o.spin && round) o.spin.line = { p: Q.pt('middle'), d: XYZ.map((w) => +(w === round)) };
  return repeated(o, { n: Math.round(Q.num('n', 6, 1, 48)), about: round, span: Q.num('span', 360, -360, 360), by: Q.num('by', 0, -360, 360), step: Q.pt('step'), grow: Q.num('grow', 1, 0.05, 5), middle: Q.pt('middle') });
}




const unsaid = () => ({ carve: false, mirror: false, eye: false, mouth: false, turn: [0, 0, 0], round: 0.004 });
const thing = (name, on, base, shapes, more) => ({ name, on, join: null, blend: 0.002, mirror: false, clear: 0, fine: 0, shapes, ...base, ...more });
function glassesOf(P) {
  const g = P.face.glasses, [ex, ey] = eyesAt(P), C = STD.headCentre, A = ANCHORS.face[1], a = (ex ? 0.68 * ex : 0.03) * g.size, sq = g.shape === 'square', b = sq ? 0.72 * a : a, R = 0.0035, y = ey + C[1] - A[1], z = 0.01, up = y + 0.3 * b;
  const rim = { tone: g.tone, matter: g.matter, print: null }, glass = { tone: g.lens, matter: 'glass', print: null }, rims = [], lenses = [];
  const of = (base, o) => ({ ...unsaid(), ...base, ...o });
  for (const s of ex ? [1, -1] : [1]) {
    const at = [s * ex, y, z];
    if (sq) rims.push(of(rim, { shape: 'box', at, size: [a + R, b + R, R], round: 0.008 }), of(rim, { shape: 'box', at, size: [a - R, b - R, 2 * R], carve: true }));
    else rims.push(of(rim, { shape: 'ring', at, r: a, thick: R, turn: [90, 0, 0] }));
    lenses.push(of(glass, sq ? { shape: 'box', at, size: [a, b, 0.7 * R] } : { shape: 'tube', at: [s * ex, y, z - 0.7 * R], to: [s * ex, y, z + 0.7 * R], r: [a, a] }));
  }
  for (const s of [1, -1]) rims.push(of(rim, { shape: 'cone', at: [s * (ex + a), up, z], to: [s * 0.092 * P.head.wide, EAR_Y + 0.015 + C[1] - A[1], C[2] - 0.01 - A[2]], r: [R, R] }));
  if (ex) rims.push(of(rim, { shape: 'cone', at: [a - ex, up, z], to: [ex - a, up, z], r: [R, R] }));
  return [thing('glasses', 'face', rim, rims, { rest: rims }), thing('lenses', 'face', glass, lenses, { rest: rims, clear: g.clear })];
}



const before = (x, y, out) => [x, y, 0.112 * Math.sqrt(Math.max(0.04, 1 - (x / 0.112) ** 2 - ((y - 0.015) / 0.16) ** 2)) + out];
const LOCKS = [[-0.036, 0.092, -0.004, 0.016, 0.013], [-0.014, 0.1, 0.012, -0.032, 0.019], [0.01, 0.102, 0.03, -0.068, 0.021], [0.034, 0.098, 0.052, -0.046, 0.021], [0.056, 0.088, 0.066, -0.084, 0.02], [0.076, 0.07, 0.09, -0.05, 0.016]];
function fringeOf(P) {
  const h = P.hair, s = h.over === 'left' ? 1 : -1, it = { tone: h.tone, matter: 'hair', print: null };
  const shapes = LOCKS.map(([x0, y0, x1, y1, r], lock) => ({ shape: 'curve', lock, at: [0, 0, 0], points: [0, 0.25, 0.5, 0.75, 1].map((t) => before(s * mix(x0, x1, t ** 1.4), mix(y0, y1, t), [-0.014, 0.004, 0.008, 0.008, 0.002][4 * t])), r: [0.75 * r, 1.05 * r, r, 0.7 * r, 0.0015], ends: 'round', ...unsaid(), ...it }));
  return thing('fringe', 'head', it, shapes, { fx: null, whole: false, much: 0.6, tone2: null, plain: false, blend: 0, clear: h.clear, hair: true });
}

function cyclops(P) {
  const f = faceBlock(P), of = (k) => f[FI[k]], y = of('eyeY'), r = 1.5 * of('eyeSize'), it = { ...unsaid(), at: [0, 0, 0], ends: 'round', matter: 'plastic', print: null };
  const balls = [[of('ball') < 0 ? 0xeaeef0 : of('ball'), 1, -0.4], [of('iris'), 0.62, 0.05], [0, 0.35, 0.35]].map(([tone, size, out]) => ({ ...it, shape: 'ball', at: before(0, y, out * r), r: size * r, tone: unpack8(tone) }));
  const lines = [['mouthTone', of('mouthY'), of('mouthWide'), 0.012 * of('curve'), 0.0045], ['browTone', y + of('browHigh') + 0.5 * r, 1.1 * r, -0.006, of('browThick')]].map(([tone, y, wide, up, r]) => ({ ...it, shape: 'curve', points: [-1, 0, 1].map((k) => before(k * wide, y + up * k * k, 0)), r: [r, r], tone: unpack8(of(tone)) }));
  return thing('cyclops', 'head', it, balls.concat(lines.filter((s) => s.r[0])));
}
export const spectacled = (P, bare) => { const own = [...(P.face?.glasses ? glassesOf(P) : []), ...(bare && P.face?.eyes.count < 2 && !P.beast && !P.hide.includes('head') ? [cyclops(P)] : [])]; return own.length ? { ...P, also: [...own, ...P.also] } : P; };



const asSaid = (text) => { try { const { put: _put, ...t } = JSON.parse(text.slice(1)); return JSON.stringify(t); } catch { return text.slice(1); } };

export function textOf(a, nobody, roll) { return (noOne(a.person, a.shown) ? "" : isText(a.person) ? (a.person[0] === MADE_OF ? asSaid(a.person) : a.person) : a.shown?.[0] === "~" ? JSON.stringify(roll(+a.shown.slice(1))) : a.shown === "?" ? "" : a.shown || (a.person === "" ? nobody : "")); }


function bodyTold(P) { let sk = null, wide = null; const at = (y) => { sk ??= bodyOf(P); wide ??= wideAt(P, sk); const b = y > 1.38 ? BI.neck : y > 1.1 ? BI.chest : BI.hips, Y = y < 0.87 ? (sk.J[BI.leftUpperLeg][1] * y) / 0.87 : place(sk, b, [0, y, 0])[1], s = sk.S[b], w = [1, -1].map((q) => wide(Y, q)); return y > 1.4 ? { wide: 0.056, deep: 0.056 } : { wide: Math.max(w[0][0], w[1][0]) / s[0], deep: Math.min(w[0][1], w[1][1]) / s[2] }; };
  return { tall: P.body.tall, at: (on) => [...(ANCHORS[on]?.[1] ?? J0[BI[on]] ?? [0, 0, 0])], bone: (n) => [...(J0[BI[n]] ?? [0, 0, 0])], girth: at, skin: (y, deg) => { const a = (deg * Math.PI) / 180, on = (b) => { const e = [Math.sin(b), 0, Math.cos(b)], r = plainAt(y, e[0], e[2]); return [e[0] * r, y, e[2] * r]; }, p = on(a - 0.05), q = on(a + 0.05); return { at: on(a), out: v3.norm([p[2] - q[2], 0, q[0] - p[0]]) }; } }; }
function pieced(t, say) {
  const is = (a) => aThing(a) && typeof a.like === 'string' && Object.hasOwn(OWN ?? {}, a.like), all = [...listOf(t.also), ...listOf(t.wear)].filter(is); if (!all.length) return t;
  const also = listOf(t.also).filter((a) => !is(a)), wear = listOf(t.wear).filter((a) => !is(a)), left = () => leftOf(t.wear, wear), B = bodyTold(read({ ...t, also, wear: left(), marks: [] }));
  for (const a of all) { let made = []; try { made = [...(OWN[a.like](B, a) ?? [])]; } catch (x) { say(show(a.like), `its function in avatar/own.js threw: ${x?.message ?? x}`); } for (const o of made) { const own = { name: a.like, ...(a.tone !== undefined && { tone: a.tone }), ...(a.matter !== undefined && { matter: a.matter }), ...o }; if (typeof o?.cut === 'function') wear.push({ ...own, kind: 'own' }); else also.push(own); } }
  return { ...t, also, wear: left() };
}

function booted(t) {
  const is = (w) => w?.kind === 'plate' && w.on === 'feet', plate = listOf(t.wear).findLast(is); if (!plate) return t; const { on, gap, ...as } = plate, shod = listOf(t.wear).findLast((w) => w?.kind === 'shoes') ?? plate, boot = { matter: 'metal', tone2: shod.tone2, trim: shod.trim, ...as, kind: 'shoes', like: 'armored boot' };
  return { ...t, wear: listOf(t.wear).flatMap((w) => (w === shod ? [boot] : is(w) || w?.kind === 'shoes' ? [] : [w])) };
}

const FALLS = { 'swept pixie': 0.27, 'wild mane': 0.65, 'waved bob': 0.27, 'long bob': 0.36, 'choppy bob': 0.27, 'shoulder waves': 0.32, 'shoulder braid': 0.65, 'parted shoulder braid': 0.65, 'swept low bun': 0.2, 'braided bun': 0.2, 'parted top knot': 0.2, 'bun with tendrils': 0.2, 'wavy ponytail': 0.6, 'layered bob': 0.27, 'fringe bob': 0.27, 'rolled bob': 0.27, 'victory rolls': 0.27, 'long straight': 0.7, 'long waves': 0.65, 'high tail': 0.6, 'two braids': 0.65, 'box braids': 0.6, 'thin braids': 0.8, cornrows: 0.5, locs: 0.55, bob: 0.27, 'big curls': 0.45, 'low tail': 0.6, 'star tails': 0.7, 'rose hair': 0.7, 'witch hair': 0.65, 'elf hair': 0.7, 'island hair': 0.6, 'relay hair': 0.45, 'courier hair': 0.35, afro: 0.2, curls: 0.16, spikes: 0.12, mohawk: 0.14, bun: 0.2 };

function painted(f, Rd) {
  const g = f.got('paint'), out = [], many = Array.isArray(g);
  for (const [i, x] of [].concat(g ?? []).entries()) {
    const at = 'face.paint' + (many ? `[${i}]` : ''), o = typeof x === 'string' ? { look: x } : x; if (!aThing(o)) { Rd.say(at, show(x) + ' is no painted face'); continue; }
    const L = Rd.of(o, at), kind = PAINTS.indexOf(L.word('look', PAINTS.slice(1))); if (kind < 1 || out.length >= LOOKN) { Rd.drop(o, at, kind < 1 ? 'its look' + noneOf(PAINTS.slice(1)) : 'no more than ' + LOOKN + ' lie on one face'); continue; }
    const tone = (k, j) => pack8(L.tone(k, rgb8(LOOKTONES[kind][j]))); out.push({ kind, tone: tone('tone', 0), tone2: tone('tone2', 1), tone3: tone('tone3', 2), much: L.num('much', 1, 0.1, 1), glow: L.flag('glow', PAINTS[kind] === 'neon') ? 0.9 : 0, side: { left: 1, right: -1 }[L.word('on', SIDED)] ?? 0 });
  }
  return out;
}


const SMALLWHY = 'drawn plain, for this art draws everybody small', GROWNWHY = 'it is for grown people', CAPEWHY = "on a cape flames or a fade cover it whole: it is drawn plain, in the print's tone. panel at hem is a hem in another tone";
const childDrawn = (how) => !!how && (2 * (how.head ?? 1)) / ((how.legs ?? 1) + (how.torso ?? 1)) > BIGHEAD, TOLD = 0.25, COOL = 12;
export { toneGap } from "./aside.js";

const offTone = (d, s) => { const [l, a, b] = lab8(d), [L, A, B] = lab8(s); return Math.hypot(a / l - A / L, b / l - B / L); };
const wide = () => Math.max(...SKINS.flatMap((p) => SKINS.map((q) => offTone(tone8(p), tone8(q)))));

const noSkins = (c, ...more) => { const most = wide(); return [...SKINS.map(tone8), ...more].every((s) => offTone(c, s) > most); };




const UNSKIN = [[65, 80, 107], [223, 227, 232]], LIGHTS = 0.05, told = (q, skin) => toneGap(q, skin) >= TOLD && q[0] - q[2] < COOL;

const unskinned = (c) => c[0] - c[2] < COOL || noSkins(c);

function own8(l, a, b) { if (l < lab8(UNSKIN[0])[0] || l > lab8(UNSKIN[1])[0]) return null; const q = oklab(l, a, b); return q.every((v) => v >= -0.004 && v <= 1.004) && q.map((v) => Math.round(255 * clamp(v) ** (1 / 2.2))); }
function apart(c, skin) {
  if (toneGap(c, skin) >= APART) return c; const [l, a, b] = lab8(c), up = l >= lab8(skin)[0] ? 1 : -1;
  if (c[0] - c[2] < COOL) for (let k = 1; k <= 12; k++) for (const s of [up, -up]) { const q = own8(l + s * k * LIGHTS, a, b); if (q && told(q, skin)) return q; }
  for (const to of UNSKIN) for (let k = 0.2; k <= 1.001; k += 0.1) { const q = mix8(c, to, k).map(Math.round); if (told(q, skin)) return q; } return c;
}

const NEAR = 0.07;
function offSkin(c, skin) {
  const [l, a, b] = lab8(c), [, A, B] = lab8(skin), as = (k) => oklab(l, a * k, b * k); let k = Math.hypot(a, b) < Math.hypot(A, B) ? 1 / 3 : 1.5; while (k > 1 && !as(k).every((v) => v >= 0 && v <= 1)) k -= 0.02;
  const q = as(k).map((v) => Math.round(255 * clamp(v) ** (1 / 2.2))); return q.every((v, i) => v === c[i]) ? c : q;
}
export const apartOf = (c, skin, isHeld) => { if (isHeld) return apart(c, skin); const gap = toneGap(c, skin), q = gap < APART ? darkened(c, skin) : c; return q === c && gap < NEAR ? offSkin(c, skin) : q; };

export function woven(P) { return (!P.wear.some((w) => FABTONE[w.fabric]) ? P : { ...P, wear: P.wear.map((w) => { const k = FABTONE[w.fabric] ** (1 / 2.2), lies = (tone) => { if (!Array.isArray(tone)) return tone; const is = tone.map((v) => Math.min(255, Math.round(v * k))); return toneGap(is, P.skin.tone) < APART ? tone : is; }; return k ? { ...w, tone: lies(w.tone), trim: lies(w.trim), print: w.print && { ...w.print, tone: lies(w.print.tone) } } : w; }) }); }

const CLOSE = 0.25, DARKER = 0.28, CLOSEWHY = "cut close in their own skin's color it reads as bare skin: drawn darker in its own hue. a tone that is no skin's, or a looser fit, is drawn as said", closeCut = (w, wear) => w.fit < CLOSE && w.matter !== 'leather' && (w.kind === 'top' ? !(w.open > 0.15) && wear.find((x) => x.kind === 'top') === w && !wear.some((x) => x.under && x.kind === 'top') : w.kind === 'legs' && !wear.some((x) => (x.kind === 'skirt' || x.kind === 'top') && x.hem <= w.hem));
function darkened(c, skin) {
  const [l, a, b] = lab8(c), [L, A, B] = lab8(skin), h = Math.hypot(a, b), H = Math.hypot(A, B), s = (h * L) / (l * H);
  if (!(s >= 0.5 && s <= 1.4) || a * A + b * B < 0.94 * h * H || toneGap(c, skin) >= (l < L ? 0.2 : DARKER)) return c;
  let k = 0; for (let m = 0.5; m > 1e-4; m /= 2) { const q = c.map((v) => v * (k + m)); if (lab8(q)[0] < L && toneGap(q, skin) >= DARKER) k += m; } return c.map((v) => Math.floor(v * k));
}

function apartText(t, isHeld, moves = () => {}) {
  const skin = tone8(ownTone(t));
  return !skin ? t : reworn(t, (g, i) => { if (!aThing(g) || !COVERING.includes(g.kind)) return g; const c = tone8(g.tone ?? CLOTHTONE), q = c && apartOf(c, skin, isHeld); if (!c || q === c) return g; if (g.tone !== undefined) moves(i); return { ...g, tone: hex(q) }; });
}

export function artText(t, how) {
  if (!childDrawn(how) || !inSkin(t)) return t; if (mayBeChild(t)) return apartText(t, true); const never = new WeakSet(), p = plainly(t, () => {}, never, true);
  return apartText(keptOf(p, never), false);
}


function asKinds(t) {
  if (!aThing(t)) return t; const say = (k, as) => { if (aThing(t[k]) || typeof t[k] === 'string') t = { ...t, [k]: as(t[k]) }; };
  if (aThing(t.face) && Object.hasOwn(t.face, 'beard')) { const { beard, ...face } = t.face; t = { ...t, face, beard: t.beard ?? beard }; } say('hair', (h) => hairSaid(h, HAIR_KINDS)); say('beard', beardSaid);
  
  const cap = aThing(t.hair) && thingSaid({ kind: t.hair.like }); if (cap && cap.on === 'head') { const { like, ...hair } = t.hair; t = { ...t, hair, also: [...listOf(t.also), { ...cap, ...(hair.tone === undefined ? {} : { tone: hair.tone }) }] }; }
  if (!Array.isArray(t.wear)) return t;
  const also = [], wear = t.wear.filter((w) => { const thing = aThing(w) && !WEARS.includes(w.kind) && thingSaid(w); if (thing) also.push({ ...thing, [WHENCE]: w[WHENCE] }); return !thing; }).map((w) => {
    if (!aThing(w)) return w; let by = WEARS.includes(w.kind) ? null : called(w.kind), name = w.kind; if (!by && garmentOf(w) === null) { const is = called(w.like); if (is && is.kind !== 'shoes' && (w.kind === undefined || is.kind === w.kind)) { by = is; name = w.like; } }
    const { like, ...rest } = w, cut = cutSaid(by && name === like ? rest : w, FABRICS, MATTERS); if (!by && cut === w) return w; const g = by ? asCalled(w, by, name, cut) : cut; given.set(g, w); return g;
  });
  return also.length ? { ...t, wear: leftOf(t.wear, wear), also: [...listOf(t.also), ...also] } : { ...t, wear };
}



const WOMANWORD = new RegExp(`\\b(?:${SHE}|females?|girls?|gals?|princess(?:es)?|duchess(?:es)?|empress(?:es)?|goddess(?:es)?|priestess(?:es)?|sorceress(?:es)?|enchantress(?:es)?|heroines?|actress(?:es)?|witch(?:es)?|mermaids?|she|her)(?!\\w)`, 'i'), BREAST = [0.07, 1.23, 0.03],  TIP = [0.06, 1.258, 0.045];

const grownOf = new WeakMap(); function grownBy(t) { let is = grownOf.get(t); if (is === undefined || is[0] !== t.says || is[1] !== t.name) grownOf.set(t, (is = [t.says, t.name, grownSaid(saidOf(t))])); return is[2]; }

export const plainlyGrown = (t) => { const age = Number(t?.face?.age ?? 0); return age >= 20 || (!(age > 0) && t?.sure === true) || grownBy(t); };

export const surely = (P) => !held(P) && plainlyGrown(P.raw ?? {});


const WOMANSAID = new RegExp(`\\b(?:${HERSELF}|adults?|grown(?:-?ups?)?)(?![\\w'\\u2019]|\\s?(?:bugs?|birds?|bees?)\\b)`, 'i'), UNREADABLE = /[^\P{L}\p{Script=Latin}]/u,  FEWYEARS = new RegExp(`\\b(?:1\\d|${COUNTS.slice(10).join('|')})\\b|\\b(?:[2-9]|${COUNTS.slice(2, 10).join('|')})\\b(?=\\s*(?:$|[,.;:!?)]))`, 'i');
export const noneYoung = (words) => typeof words === 'string' && !UNREADABLE.test(words) && !FEWYEARS.test(words) && !sentenceChild(words) && !spelled(words).some((s) => YOUNGLY.test(s) || agesIn(s).some((a) => a < 20));

const GROWNGIRL = /(?<![\w-])(?:e-?)?(?:girls?|girlies?|girlfriend|girlboss|gals?|gurls?|grls?|chicks?|babes?|badd(?:ie|y)s?|hotties?|bombshells?|divas?|waifus?|milfs?|mommy|mommies|moms?|mothers?|(?:house)?wife|(?:godd|princ|sorcer|seductr|temptr|enchantr)ess(?:es)?|witch(?:es)?)(?![\w'\u2019])/i;
export const clearly = (words, adult = false) => typeof words === 'string' && (WOMANSAID.test(words) || (adult && GROWNGIRL.test(words)) || agesIn(words).some((a) => a >= 20)) && (adult ? !UNREADABLE.test(words) && !sentenceChild(words, 22) : noneYoung(words));

export function madeWorn(P, i) { const made = garmentOf(P.told?.[i]), row = wordAt(made); return made && !held(P) && (P.small ? !row.bares && !(row.low > SHORT) : !row.bares || plainlyGrown(P.raw ?? P)) ? made : null; }

const SMALLWORD = /\b(?:young(?:er|est)?|bab(?:y|ies)|cubs?|pups?|pupp(?:y|ies)|kittens?|kits?|hatchlings?|fledglings?|juveniles?|child(?:ren)?|kids?|little|small|tiny|wee|mini|chibi|infants?|toddlers?|teens?|teenage[a-z]*)\b/i;
export function noPerson(P, how) { const t = P.raw ?? {}; return !held(P) && !plainlyGrown(t) && !P.move?.machine && !inSkin(t) && !childish(t) && !shortBody(t) && !bigHead(t) && !SMALLWORD.test(saidOf(t)) && !childDrawn(how); }


export const STYLES = ['neutral', 'feminine', 'masculine'];

export const STANDS = ['hand on hip', 'hands on hips', 'arms folded', 'hands behind back', 'hand at hair', 'arms loose', 'thumbs in belt', 'hand at collar', 'arm across', 'hand at chin', 'over shoulder', 'hand on thigh'];

export const ARTS = [];
const MANWORD = new RegExp(`\\b(?:${HE}|males?|guys?|princes?|dukes?|emperors?|gods?|priests?|wizards?|sorcerers?|he|him|his)(?!\\w)`, 'i');
export function styleOf(P, how) {
  let style = 0; if (!noPerson(P, how)) { if (held(P) || P.move.machine) return [0, 0, 0, 0]; if (!surely(P)) return [0, 0, ownOf(P), 1];
  const kind = P.face?.kind, s = saidOf(P.raw ?? {}), she = kind ? kind === 'woman' : !P.beard && (WOMANWORD.test(s) || (!MANWORD.test(s) && P.body.bust > 0.1)), he = kind ? kind === 'man' : P.beard || MANWORD.test(s); style = [0, 1, -1][STYLES.indexOf(P.move.style)] ?? (she ? 1 : he ? -1 : 0); }
  return [style, 1, ownOf(P), 1];
}


const ownOf = (P) => (hashOf(selfOf(P.move.stand ? { ...P, body: { ...P.body, bust: 0 } } : P)) >>> 16 & 255) / 255;

export { GROWNFORM, aThing, asKinds, childTold, formTold, keptOf, plainly, saidIn, show, youngIn };




const MADE_OF = '=', list = (x) => listOf(x).filter((y) => y && typeof y === 'object'), kindOf = (a) => (typeof a.like === 'string' ? WORDS[wordOf(a.like)]?.kind : undefined);

const ON = { hat: 'crown', neck: 'neck', back: 'back', tail: 'tail', waist: 'hips', shoulder: 'leftShoulder' }, placeOf = (a) => ON[kindOf(a)] ?? a.on ?? (kindOf(a) === 'held' ? 'rightHand' : 'hips');

const STANDS_FOR = Object.fromEntries(HIDES.map((h) => [h, Object.keys(ANCHORS).filter((k) => LIMB[h].includes(ANCHORS[k][0]) || k === { neck: 'head', legs: 'hips' }[h])])), HEADED = STANDS_FOR.head, forHidden = (t, a) => listOf(t.hide).some((h) => STANDS_FOR[h]?.includes(placeOf(a)));

const AWAY = [[['crown', 'head'], []], [['face'], []], [['neck'], ['scarf']], [['back'], ['cape']], [['leftHand'], []], [['rightHand'], []]];


const BODY_SAYS = /\b(?:wings?|shell|hump|fins?|spikes?|spines?|quills?|crest|mane|fur|tuft|legs?)\b/i;
const kinded = (a) => kindOf(a) ?? (a.shapes === undefined && wordAt(alsoLike(a))?.kind);
const WORN_SAYS = /\b(?:hats?|caps?|beanie|beret|fedora|boater|bowler|fez|sombrero|bonnet|hard ?hat|helmets?|helms?|hood|crowns?|tiara|diadem|circlet|halo|headband|headdress|turban|bandanna?|kerchief|wreath|garland|flowers?|bow|ribbons?|visor|goggles|glasses|spectacles|monocle|masks?|eye ?patch|veil|headphones|ear ?muffs|scarf|necklace|collar|choker|pendant|tie|bow ?tie|medal|ear ?rings?|wig)\b/i;
const PART_SAYS = /\b(?:ears?|horns?|antlers?|antennae?|eyes?|eye ?stalks?|stalks?|muzzle|snout|nose|beak|bill|trunk|tusks?|teeth|fangs?|tongue|whiskers?|mane|comb|crest|fins?|gills?|tentacles?|head|skull|face|cheeks?|jaw|mouth|bell|fur|tuft|spikes?|quills?)\b/i;

function spanOf(a) { let lo = 9, hi = -9, wide = 0; const y0 = a.shapes !== undefined && Array.isArray(a.at) ? +a.at[1] || 0 : 0; for (const s of a.shapes === undefined ? [a] : list(a.shapes)) if (!s.carve) for (const p of [Array.isArray(s.points) ? null : s.at ?? [0, 0, 0], s.to, ...listOf(s.points)]) if (Array.isArray(p)) { const n = (v) => num(v, 0), many = Array.isArray(s.r), one = (i, d) => (s.r !== undefined ? n(s.r) : Array.isArray(s.size) ? n(s.size[i]) : d), r = many ? (s.r.length === 3 && s.shape === 'ball' ? n(s.r[1]) : Math.max(0, ...s.r.map(n))) : one(1, 0.02); lo = Math.min(lo, y0 + n(p[1]) - r); hi = Math.max(hi, y0 + n(p[1]) + r); wide = Math.max(wide, many ? (s.r.length !== 3 ? r : n(s.r[0])) : one(0, 0)); } return [lo, hi, wide]; }
function ownPart(t, a) { const at = placeOf(a), k = kinded(a), n = a.name ?? ''; if (!HEADED.includes(at)) return !!t.body?.plan && t.body.plan !== 'two' && !WORN_SAYS.test(n) && (at === 'tail' || BODY_SAYS.test(n)); if (k) return k === 'head'; if (WORN_SAYS.test(n)) return false; return PART_SAYS.test(n) || (hidesHead(t) && (at === 'face' || at === 'neck' || spanOf(a)[0] < (at === 'head' ? -0.02 : -0.2) || spanOf(a)[2] < 0.085)); }

function standsFor(a) { const at = placeOf(a), k = kinded(a), [lo, hi] = spanOf(a); if (k) return k === 'head' || WORDS[wordOf(a.like)]?.shut === true; if (HEADED.includes(at)) return !WORN_SAYS.test(a.name ?? '') ? at !== 'crown' || PART_SAYS.test(a.name ?? '') || lo < -0.2 : at !== 'crown' && lo < 0 && hi > 0 && hi - lo > STD.head / 2; const y = (ANCHORS[at]?.[1] ?? J0[BI[at]])?.[1]; return typeof y === 'number' && y + hi > 1.5; }
function headless(t) { return hidesHead(t) && !t.hide.includes('trunk') && !/\b(?:headless|beheaded|decapitated|no head|without (?:a|any|his|her|their|its) head)\b/i.test(`${t.says ?? ''} ${t.name ?? ''}`) && !list(t.also).some(standsFor); }

Object.assign(knows, { headless: (t) => headless(t), placeOf: (a) => placeOf(a), modest: (like) => modest(like), shoe: (g) => { const s = wordAt(garmentOf(g)); return s && { tone: s.own?.[0] ?? s.mean, like: s.bed ? 'heel' : shoeNamed(g) }; } });

function limbsAlone(t) { const hid = listOf(t.hide); return hid.includes('trunk') && !(hid.includes('arms') && hid.includes('legs')) && !list(t.also).length && !list(t.wear).length; }
function topOff(t) { return ['head', 'neck', 'trunk'].every((h) => listOf(t.hide).includes(h)) && !list(t.also).some((a) => (kinded(a) || HEADED.includes(placeOf(a))) && standsFor(a)); } const hatted = (a) => !Array.isArray(a.at) && (kinded(a) === 'hat' || (HEADED.includes(placeOf(a)) && WORN_SAYS.test(a.name ?? '')));

const WINGED = /\bwings?\b/i, grows = (a) => placeOf(a) === 'tail' || WINGED.test(`${a.like ?? ''} ${a.name ?? ''}`);

function over(t, o) {
  const wear = list(o.wear), also = list(o.also), has = (k) => wear.some((w) => w.kind === k), whole = o.whole === true || (has('top') && (has('legs') || has('skirt'))), glasses = o.face?.glasses, open = (w) => w.kind === 'top' && (w.open === true || w.open > 0.15);
  const keeps = (w) => !whole && !wear.some((x) => x.kind === w.kind && !open(x) && (x.kind !== 'plate' || (x.on ?? 'chest') === (w.on ?? 'chest'))) && !(w.kind === 'legs' && has('skirt')) && !(w.kind === 'skirt' && has('legs'));
  return { ...t, wear: leftOf(t.wear, [...list(t.wear).filter(keeps), ...wear].slice(-WORN)), also: [...list(t.also).filter((a) => a.join === 'skin' || (ownPart(t, a) && !(kinded(a) === 'head' && also.some((x) => kinded(x) === 'head'))) || (whole && forHidden(t, a)) || ((!whole || grows(a)) && !also.some((x) => placeOf(x) === placeOf(a)))), ...also], marks: [...list(t.marks).filter((m) => !whole || !m.of), ...list(o.marks)], ...(glasses && t.face && { face: { ...t.face, glasses } }), ...(o.hair && (Object.keys(o.hair).length ? { hair: { tone: t.hair?.tone, tone2: t.hair?.tone2, ...o.hair } } : t.hair && { hair: {} })), ...(o.beard === null && { beard: undefined }), ...(listOf(o.hide).length && { within: o.hide.filter((h) => !listOf(t.hide).includes(h)), hide: [...new Set([...listOf(t.hide), ...o.hide])] }) };
}

export const inline = (s) => isText(s) || s.length > LONGEST; export function unworn(text) { return (text[0] === MADE_OF ? 'whom someone is drawn as (avatar.drawn) is no outfit' : bytesOf(text) > LONGEST ? `an outfit of more than ${LONGEST} bytes of text is not worn` : ''); }

export function overOf(text) { let o; try { o = JSON.parse(text); } catch {} return !aThing(o) ? null : asKinds(o.wear || o.also || o.marks || o.face || o.hair ? o : o.kind || garmentOf(o) !== null ? { wear: [o] } : { also: [o] }); }
export function dressed(text, overs, worn = [], grips = null, dry = false) {
  if (!text || (!overs.length && !worn.length && !grips && !dry)) return text;
  let t = null, cap = 0; try { t = asKinds(JSON.parse(text) ?? {}); } catch { return text; } const theirs = dry === 'put' ? hips(t) : [];
  for (const x of overs) { const o = overOf(x); if (o) t = over(t, o); }
  if (dry) { const was = t; t = ashore(t, dry === 'put' ? theirs : []); if (t === was && !overs.length && !worn.length && !grips) return text; }
  const on = []; for (let i = 0; i < worn.length; i += 2) { cap = Math.max(cap, worn[i + 1]); const row = worn[i] === 'head' && worn[i + 1] === 0 ? null : AWAY.find(([places]) => places.includes(worn[i])); if (row) on.push(row); }
  const above = (a) => a.on !== 'head' || kindOf(a) || list(a.shapes).some((s) => !s.carve && (s.at ?? [0, 0, 0])[1] > 0.025);
  if (on.length) t = { ...t, also: list(t.also).filter((a) => a.join || ownPart(t, a) || (forHidden(t, a) && !HEADED.includes(placeOf(a))) || !on.some(([places]) => places.includes(placeOf(a)) && above(a))), wear: leftOf(t.wear, list(t.wear).filter((w) => !on.some(([, kinds]) => kinds.includes(w.kind)))), ...(on.includes(AWAY[1]) && t.face && { face: { ...t.face, glasses: undefined } }) };
  
  const gloves = SIDED.filter((s) => worn.includes(s + 'Glove')).map((s) => s + 'Hand'); return MADE_OF + JSON.stringify({ ...t, put: { cap, grips, ...(gloves.length && { gloves }) } });
}



const KNEED = 0.53;
const TAILSKINS = ['scales', 'fur', 'feathers', 'bark', 'stone', 'slime', 'plates', 'crystal', 'galaxy', 'ice', 'lava', 'moss', 'metal', 'rust', 'hologram', 'shadow'];

const ownPiece = (name, on, clear, it) => ({ fx: null, over: null, whole: false, much: 0.6, tone2: null, name, on, join: null, plain: false, blend: 0, mirror: false, clear, fine: 0, ...it, print: null });
function plannedOf(t, say) {
  const w = t.body?.plan; if (!Object.hasOwn(PLANS, w)) return t; const hid = listOf(t.hide), why = w === 'four' ? (inSkin(t) ? 'for one who is not in human skin' : null) : inSkin(t) && mayBeChild(t) ? 'for grown people and creatures' : null, trunk = w === 'four' && ['trunk', 'legs', 'arms'].some((h) => hid.includes(h)) ? 'for one whose trunk and limbs are not hidden' : w === 'tail' && hid.includes('trunk') ? 'for one whose trunk is not hidden' : null;
  if (why === null && trunk === null) { const bare = hid.includes('trunk'); return PLANS[w].chain && (bare ? !hid.includes('legs') : hid.includes('legs') || hid.includes('feet')) ? { ...t, hide: bare ? [...hid, 'legs'] : hid.filter((x) => x !== 'legs' && x !== 'feet') } : t; }
  say('body.plan', `${show(w)} is ${why ?? trunk}`); const { plan: _p, ...body } = t.body; return { ...t, body };
}

export const PUPILS = ['round', 'slit', 'bar', 'star', 'heart', 'ring', 'cross', 'spiral', 'none'];

const PB = { belly: 0, bust: 0, hips: 0.3, waist: 0.5, butt: 0, thighs: 0.3, muscle: 0 }, ROWS = {
  print: { kind: ['stripes', PRINTS], size: [0.04, 0.004, 0.5], tone: [null], way: ['h', ['h', 'v']] },
  body: { tall: [TALL, 0.5, 2.6], head: [1, 0.5, 2.2], wide: [1, 0.6, 2], bulk: [1, 0.5, 2.2], legs: [1, 0.3, 1.5], arms: [1, 0.4, 1.6], torso: [1, 0.5, 1.6], neck: [1, 0.2, 3], hands: [1, 0.5, 2.5], feet: [1, 0.5, 2.5], belly: [PB.belly, 0, 1.5], bust: [PB.bust, 0, 1.5], bra: ['tshirt', BRAS], bustLow: [0, 0, 1], bustWide: [0, -1, 1], hips: [PB.hips, -0.3, 1.5], waist: [PB.waist, 0, 1], butt: [PB.butt, -1, 1.5], thighs: [PB.thighs, -0.3, 1.5], muscle: [PB.muscle, 0, 1], cleavage: [0.4, 0, 1] },
  move: { jiggle: [null, 0, 1], machine: false, style: [null, STYLES], stand: [null, STANDS], sit: [null, 0.2, 0.8] },
  head: { wide: [1, 0.6, 1.6], long: [1, 0.6, 1.6], jaw: [0.5, 0, 1], chin: [0.5, 0, 1], cheeks: [0.5, 0, 1], ears: [0.5, 0, 2], point: [0, 0, 1], nose: [0.5, 0, 2.5], brow: [0.3, 0, 1] },
  eyes: { size: [1, 0.3, 2.5], apart: [1, 0.5, 1.8], high: [0, -1, 1], tilt: [0, -1, 1], wide: [1, 0.5, 2], shape: ['round', EYE_SHAPES], iris: [null], white: true, lid: [LID, 0, 0.9], lash: [0.3, 0, 1], glow: false, slit: false, pupil: [null, PUPILS], inner: [null], other: [null], ball: [null], count: [2, 1, 2] },
  makeup: { liner: [0.06, 0, 1], wing: [0, 0, 1], shade: [0, 0, 1], tone: [null] },
  brows: { thick: [0.5, 0, 1.5], tilt: [-0.4, -1, 1], high: [0, -1, 1], arch: [0.4, 0, 1], tone: [null] },
  mouth: { wide: [0.5, 0.1, 1.5], curve: [0.4, -1, 1], open: [0, 0, 1], lips: [0.25, 0, 1], teeth: false, tone: [null], inside: [null] },
  face: { blush: [BLUSH, 0, 1], freckles: [0, 0, 1], age: [0, 0, 120], kind: [null, ['man', 'woman']], shape: [null, FACE_SHAPES] },
  glasses: { shape: ['round', ['round', 'square', 'aviator', 'cat']], size: [1, 0.6, 1.6], tone: [null], matter: ['plastic', MATTERS], lens: [null] },
  hair: { tone: [null], tone2: [null], roots: [null], falls: (a) => (typeof a.got('like') === 'string' && Object.hasOwn(FALLS, a.got('like')) ? FALLS[a.got('like')] : a.num('length', 0.1, 0, 1.4)), ends: (a) => a.tone('ends', typeof a.got('like') === 'string' ? null : a.tone('tone2', null)), streaks: [null], kind: ['straight', HAIR_KINDS], length: [0.1, 0, 1.4], top: [0.03, 0.004, 0.3], sides: [0.5, 0, 1.5], part: ['left', [...SIDED, 'middle', 'none', 'back']], fringe: [0.4, 0, 1], tie: ['none', ['none', 'tail', 'tails', 'bun', 'buns', 'braid', 'braids', 'knot']], long: [1, 0.1, 4], bangs: [1, 0.2, 2], line: [0.5, 0, 1], matter: ['hair', MATTERS], clear: (a) => a.clear() },
   beard: { tone: [null], length: (a) => a.num('length', { 'full beard': 0.0425, 'long beard': 0.45, 'braided beard': 0.46, goatee: 0.0375 }[a.got('like')] ?? 0.05, 0.004, 0.9), wide: [0.5, 0, 1], moustache: [0.5, 0, 1], kind: ['wavy', HAIR_KINDS] },
  wear: { tone: [null], tone2: [null], trim: [null], matter: (W, w) => W.word('matter', FABRICS.includes(w.matter) ? MATTERS.concat(FABRICS) : MATTERS, FABMAT[W.got('fabric')] ?? FABMAT[w.matter] ?? (w.kind === 'shoes' ? 'leather' : w.kind === 'plate' ? 'metal' : 'cloth')), fit: [0.4, 0, 1.5], print: readPrint, flare: [0, 0, 1.5], clear: (W) => W.clear(), fabric: ['none', FABRICS], line: [null, ['straight', 'point', 'tail', 'dip', 'slant', 'slant left', 'zigzag', 'scallop', 'petal', 'kerchief', 'torn']], lineDeep: [1, 0.3, 2], wrap: [null, SIDED], back: [0, 0, 1], strap: [0, 0, 0.12], flareSleeve: [0, 0, 1.5], cuff: [null, ['none', 'band', 'turned', 'rib', 'fur', 'ruffle', 'lace']], collar: [null, ['none', 'shirt', 'stand', 'high', 'flared', 'round', 'sailor', 'shawl', 'notch', 'peak', 'ruff', 'cowl', 'fur', 'bow']], collarTone: [null], close: [null, ['none', 'buttons', 'double', 'zip', 'laces', 'snaps', 'toggles', 'hooks', 'buckles', 'frogs']], closeTone: [null], closeWide: [1, 0.4, 1.5], edge: [null, ['band', 'piping', 'rib', 'fur', 'ruffle', 'lace', 'fringe', 'studs', 'turned', 'coins', 'cord', 'pearls', 'lit', 'embroidered', 'hem', 'crystals']], edgeTone: [null], edgeWide: [1, 0.3, 3], edgeAt: [null, ['collar']], seams: [null, ['darts', 'corset', 'yoke', 'princess', 'cups', 'knees']], seamTone: [null], pockets: (W) => W.some('pockets', POCKETS), pocketTone: [null], straps: (W) => W.some('straps', STRAPS), fringe: (W) => W.some('fringe', ['sleeves', 'yoke', 'legs']), strapTone: [null], strapWide: [0.014, 0.004, 0.06], pleats: [0, 0, 1], tiers: (W) => Math.round(W.num('tiers', 0, 0, 6)), peplum: [0, 0, 0.3], crease: false, torn: [0, 0, 1], dirt: [0, 0, 1], wet: [0, 0, 1], burnt: [0, 0, 1], tie: [null, ['buckle', 'knot', 'bow', 'obi', 'ribbon', 'none']], shape: (W, w) => (w.kind === 'skirt' || w.kind === 'top' ? W.word('shape', w.kind === 'skirt' ? SEWN.shape.concat(SEWN.pieces) : SEWN.shape, null) : null), train: [0, 0, 1.5], ruche: [0, 0, 2], drape: [null, ['sari', 'toga', 'stole', 'shawl', 'hip', 'shoulder']], drapeTone: [null], lining: [null], chain: (W) => (W.got('chain') === 'broad' ? 'broad' : W.flag('chain')), fingerless: false, wideBelt: (W, w) => (w.kind !== 'belt' || !has(W, 'wide') ? null : W.num('wide', 0.05, 0.016, 0.24) / 2), buckle: [1, 0.4, 2.4] },
  panel: { at: ['sides', ['sleeves', 'sides', 'yoke', 'front', 'half', 'hem', 'quarter', 'knees', 'elbows', 'chest', 'shoulders', 'racing']], tone: [null], edgeTone: [null] },
};
for (const k in ROWS) { const rows = ROWS[k], keys = Object.keys(rows); ROWS[k] = { rows, asks: keys.filter((w) => typeof rows[w] === 'function'), blank: Object.fromEntries(keys.map((w) => [w, rows[w] === !!rows[w] ? rows[w] : rows[w][0]])) }; }

const FIGURED = Object.fromEntries(['head', 'wide', 'bulk', 'legs', 'arms', 'torso', 'neck', 'hands', 'feet', 'belly'].map((k) => [k, ROWS.body.blank[k]]));

const further = (b) => { for (const k of ['hips', 'butt', 'thighs']) { const d = b[k] - PB[k]; b[k] += 1.5 * Math.sign(d) * Math.max(0, Math.abs(d) - 0.2); } return b; };

export const PLAIN = { body: PB, head: ROWS.head.blank };

export const notOne = (text) => `the text is not one JSON object: it begins ${JSON.stringify(text)?.slice(0, 60)}`;
export function read(text, how, tabled = null) {
  const Rd = reader(tabled), say = Rd.say, made = typeof text === 'string' && text[0] === MADE_OF; let t = made ? text.slice(1) : text, whole = true, put = null;
  if (typeof t === 'string') {
    if (!t.trim()) t = {};   
    else if (!made && bytesOf(t) > LONGEST) { say('a person', `${bytesOf(t)} bytes of text: the longest is ${LONGEST}`); t = {}; }
    else try { t = JSON.parse(t); } catch { whole = false; try { t = JSON.parse(/\{[\s\S]*\}/.exec(t)?.[0]); } catch {} }
  }
  
  else if (typeof t === 'object') try { t = JSON.parse(JSON.stringify(t)); } catch { t = null; }
  if (!aThing(t)) { whole = false; t = {}; }
  if (!whole) say('a person', notOne(text));
  if (made) { put = t.put; delete t.put; }
  for (const k of ['wear', 'also']) listOf(t[k]).forEach((x, i) => { if (aThing(x)) x[WHENCE] = `${k}[${i}]`; });
  t = asKinds(t);
  
  const own = limbsAlone(t) ? ['trunk'] : []; if (own.length) say(`hide[${t.hide.indexOf('trunk')}]`, 'not hidden, their own body is drawn: they have no thing and wear nothing, and arms or legs with no body are nobody');
  
  if (headless(own.length ? { ...t, hide: t.hide.filter((h) => h !== 'trunk') } : t)) { for (const part of ['head', 'neck']) { const k = t.hide.indexOf(part); if (k >= 0) say(`hide[${k}]`, 'not hidden, their own head is drawn: nothing of theirs stands for it, as a thing on head or face that is no hat does'); } if (t.face === null) say('face', 'null: their own head is drawn'); own.push('head', 'neck'); t = { ...t, face: t.face ?? undefined }; }
  if (own.length) t = { ...t, hide: t.hide.filter((h) => !own.includes(h)) };
  if (topOff(t)) { const kept = (key, off, why) => { if (Array.isArray(t[key])) t = { ...t, [key]: t[key].filter((a, i) => !(aThing(a) && off(a)) || say(whence(a, `${key}[${i}]`), why)) }; }; kept('also', hatted, 'is not laid: they hide their head and nothing of theirs is one'); kept('wear', (w) => w.kind === 'cape', 'is not laid: they hide their head, neck and trunk, and have no shoulders it hangs from'); }
  
  t = plannedOf(t, say); const kinly = typeof t.head?.like === 'string' && [t.head.like, t.head.half].some((w) => Object.hasOwn(SPECIES, w + ' by name')), beastly = !Object.hasOwn(WORDS, t.head?.like) && beast(t), as = (beastly?.near || kinly) && !mayBeChild(t) ? asAnimal : (q) => q, plainFace = new WeakSet(), inMouth = new WeakMap(), gains = (things) => { t = { ...t, also: [...listOf(t.also), ...things] }; }; if (beastly && !beastly.near) { const own = creature(t, beastly); for (const a of own) plainFace.add(a); gains(own); }
  
  
  
  let ownTail = null, ownOf = '';
  const four = t.body?.plan === 'four';
  if ((four || t.body?.plan == null) && !mayBeChild(t) && plainlyGrown(t)) {
    const kin9 = buildOf('four', [t.name, t.says, t.head?.like], true), row = PLANS.four.builds[kin9], hide = rgbOf(t.head?.tone) ?? rgbOf(t.skin?.tone), over = listOf(t.skin?.over), dark = hide && hex(shade8(hide, row.dark ?? 1));
    if (row.grows && (four || row.upright)) { ownOf = kin9; ownTail = (g) => { const f = g && tailForm(g.kind), tone = g?.tone ?? dark; return { ...row.grows(g ? g.size * f.reach : 1, g?.tone2 ?? (f?.rings > 1 ? f.two : undefined), f?.rings, MATTERS.includes(t.skin?.matter) ? t.skin.matter : undefined), ...(tone && { tone }) }; }; }
    const known = (thing, on, says) => { const has = listOf(t.also); if (thing && (t.also == null || Array.isArray(t.also)) && has.reduce((n, a) => n + listOf(a?.shapes).length, 0) + thing.shapes.length <= 400 && !has.some((a) => a?.on === on || says(`${a?.name ?? ''} ${a?.like ?? ''}`))) gains([thing]); };
    known(!listOf(t.grown).some((g) => / tail$/.test(g?.kind)) && ownTail?.(null), 'tail', TAILED);
    
    const shell = four && row.shell?.(); known(shell && { ...shell, ...(dark && { tone: dark }) }, 'back', (s) => /\b(?:shell|carapace)\b/i.test(s));
    if (four && row.coat && t.skin?.matter === 'fur' && rgbOf(t.skin.tone) && over.length < 4 && !over.some((o) => o?.kind === 'fur')) t = { ...t, skin: { ...t.skin, over: [{ kind: 'fur', on: 'all', tone: t.skin.tone, tone2: hex(shade8(rgbOf(t.skin.tone), 0.86)), size: row.coat }, ...over] } };
  }
  
  const polish = listOf(t.also).find((a) => /Hand$/.test(a?.on) && /\bnail (?:polish|varnish|lacquer)\b|\bpainted nails\b/i.test(a.name)); if (polish) t = { ...t, also: t.also.filter((a) => a !== polish), grown: [...listOf(t.grown), { kind: 'nails', tone: polish.tone, size: 0.3 }] };
  if (t.grown != null) {
     const may = mayBeChild(t), kinds = may ? GROWN.filter((x) => !BIRDS.includes(x)) : GROWN, hairy = typeof t.hair?.tone === 'string' ? t.hair.tone : HAIRTONE, hexOf = (c) => c && hex(c), grows = []; let paired = false;
    Rd.of({ grown: t.grown }).each('grown', (G, g, at) => {
      const kind = G.word('kind', kinds, null); if (kind === null || grows.length >= GROWS) return Rd.drop(g, at, kind === null ? 'its kind' + noneOf(kinds) : 'no more than ' + GROWS + ' grow from one');
      const g1 = { kind, tone: hexOf(G.tone('tone', null)), tone2: hexOf(G.tone('tone2', null)), size: G.num('size', 1, 0.3, 2.5) };  const reach = ownTail && / tail$/.test(kind) ? tailForm(kind).reach : 1; if (reach < 1) say(at + '.kind', `one built as ${/^[aeiou]/.test(ownOf) ? 'an' : 'a'} ${ownOf} has a tail of its own: ${show(kind)} is that tail, ${reach.toFixed(2)} as long as its "long tail", in the tones said, and the word's own form is not drawn`); if (/ ears$/.test(kind) && (OWNEARS[headLike(as(t))]?.includes(kind) || ownEars(t, as(t)))) { if (paired) Rd.drop(g, at, 'one pair of ears is their head\'s own'); paired = true; } else if (!(beastly?.near && / ears$/.test(kind) && may)) grows.push(g1);
    });
    const shod = listOf(t.wear).some((w) => w?.kind === 'shoes'), bird = grows.some((g) => g.kind === 'talons'), beak = (beastly?.near ? asAnimal(t) : t).head?.tone3, hid = listOf(t.hide);
    if (bird && !shod && !hid.includes('feet') && !hid.includes('legs')) t = { ...t, hide: [...hid, 'feet'] }; gains(grows.flatMap((g) => ownTail && / tail$/.test(g.kind) ? [ownTail(g)] : toothed(inMouth, g, grow(g.kind === 'talons' && !g.tone && typeof beak === 'string' ? { ...g, tone: beak } : g, / (?:ears|tail)$/.test(g.kind) && headLike(as(t)) && !may ? t.head?.tone ?? t.skin?.tone ?? hairy : g.kind === 'cobra hood' ? t.skin?.tone ?? hairy : hairy, hid.includes('arms'), shod || hid.includes('legs'), speciesOf(t) >= 0, may || !!t.body?.plan))));
  }
  if (!mayBeChild(t)) t = tiaras(t, Rd); t = pieced(t, say); const never = new WeakSet(); const isHeld = mayBeChild(t),  grownHead = isHeld && plainlyGrown(t) && !mayBeChild(t, '', false), arts = !isHeld && childDrawn(how) && inSkin(t), loose = isHeld || arts, unfit = arts ? SMALLWHY : GROWNWHY; if (isHeld) t = plainly(t, (at) => say(at, GROWNWHY), never); else if (arts) t = plainly(t, (at) => say(at, SMALLWHY), never, true); else if (!plainlyGrown(t)) t = reworn(t, (w, i) => { if (!aThing(w) || !BODYCLOTH.includes(w.kind)) return w; const g = { ...w }; unseen(g, taken(g, i, say, 'one whose name or face age says grown')); return g; }); if (childDrawn(how) && inSkin(t)) t = apartText(t, isHeld, (i) => say(`${whence(t.wear[i], `wear[${i}]`)}.tone`, SMALLWHY)); if (!isHeld) t = booted(t);
  
  const listed9 = listOf(t.grown).length; if (!isHeld && (beastly?.near || kinly)) t = asAnimal(t);
  
  const  toBe = !isHeld && plainlyGrown(t) ? hersOf(t, saidOf(t)) : null, hers = t.sure === true || clearly(t.says) ? toBe : null;
  const its9 = aThing(t.body) ? t.body : {}; 
  { const g = sureOf(t, isHeld), b = its9, of = (k) => (some(b[k]) ? Number(b[k]) : k === 'belly' ? 0 : 1), w = g ? ownWeight(g, of('bulk'), of('belly')) : 0; if (w > 0) { const body = { ...b }; for (const k in g.body) body[k] = of(k) * (k === 'bulk' ? fullerOf(g, of('bulk'), of('belly')) : 1 + (g.body[k] - 1) * w); t = { ...t, body }; } }
  
  const eared = speciesOf(t) >= 0 && listOf(t.grown).slice(listed9).find((g) => / ears$/.test(g?.kind) && !OWNEARS[headLike(t)].includes(g.kind)); if (eared) gains(earsOn(eared.kind, eared.size ?? 1, t.head?.tone ?? t.skin?.tone, t.head?.tone2 ?? '#f2e2d0'));
  const T = Rd.of(t), b = T.in('body'), sk = T.in('skin'), h = T.in('head'), mv = T.in('move'), grown9 = plainlyGrown(t), grownUp = !isHeld && grown9, level = (W, k, d) => W.named(k, LEVELS, d, 0, TALL); const toned = (R, ks = ['tone', 'tone2', 'tone3']) => { for (const k of ks) { const x = R.got(k); if (typeof x === 'string' && tone8(x)) R.tables(k); } }; toned(h);  T.flag('sure');
  
  const named = (R, on) => { const like = R.got('like'); if (like !== undefined && wordOf(like, on) === null) R.bad('like', like, ' names no ' + on); };
  if (h.got('like') !== 'human') named(h, 'head');
  const skin = { tone: sk.tone('tone', rgb8(SKINTONE)), matter: stuff(sk, 'skin'), print: readPrint(sk), clear: sk.clear(), over: [] };
  
  if (skinCurved(t)) { const drawn = skinDrawn(skin.tone); if (drawn !== skin.tone) { skin.said = skin.tone; skin.tone = drawn; } }
  
  sk.each('over', (O, o, at) => {
    const kind = COVERS.indexOf(O.word('kind', COVERS.slice(1))), on = O.got('on'), said = [].concat(on ?? 'all').filter((w) => Object.hasOwn(PLACES, w) || O.bad('on', w, noneOf(Object.keys(PLACES))));
    if (COVERS[kind] === 'flesh' && (isHeld || (inSkin(t) && !grown9))) return Rd.drop(o, at, 'flesh is for grown people');
    if (kind < 1 || !said.length || skin.over.length >= OVERS) return Rd.drop(o, at, kind < 1 ? 'its kind' + noneOf(COVERS.slice(1)) : !said.length ? 'it lies nowhere' : 'no more than ' + OVERS + ' lie on one skin');
    let bits = 0; for (const w of said) bits |= PLACES[w]; const tone = O.tone('tone', rgb8(COVERTONE[kind])), two = COVERTWO[kind], second = O.tone('tone2', typeof two === 'string' ? rgb8(two) : two > 0 ? mix8(tone, [255, 255, 255], two) : shade8(tone, 1 + two)), ground = !!COVERMARK[COVERS[kind]] && typeof o.tone === 'string' && typeof o.tone2 === 'string';
    skin.over.push({ kind, bits, ground, tone: pack8(ground ? second : tone), tone2: pack8(ground ? tone : second), much: O.num('much', 1, 0.05, 1), size: COVERSIZE[kind] * O.num('size', 1, 0.2, 5), soft: O.num('soft', 0.3, 0, 1), onto: O.flag('worn') });
  });
  const P = {
    by: READ, says: T.said('says', ''), name: T.said('name', ''), self: T.said('self', ''),
    body: { ...(grownUp ? further(b.all(ROWS.body)) : b.all(ROWS.body)), ...(b.word('figure', ['heroine'], null) && (hers?.figure ? (Object.keys(FIGURED).forEach((k) => !some(its9[k]) || Number(its9[k]) === FIGURED[k] || say('body.' + k, 'body.figure says it for her')), FIGURED) : say('body.figure', 'it is for a woman whose own sentence says she is grown, with no word of youth or of a small body in it or in her name: her figure is the plain one'))), ...((w) => (w === 'two' ? { plan: null } : { plan: w, animal: buildOf(w, [t.name, t.says, t.head?.like], grownUp) }))(b.word('plan', ['two', ...Object.keys(PLANS)], 'two')) },
    skin, hide: T.list('hide').filter((x, i) => HIDES.includes(x) || say(`hide[${i}]`, show(x) + noneOf(HIDES))),  within: T.list('within').filter((x) => HIDES.includes(x)),
    
    move: { gait: 'walk', bounce: 0.5, swing: 0.5, sway: 0.5, mood: 0.5, ...mv.all(ROWS.move) }, way: 'plain', stand: [], acts: [],
    plain: T.flag('plain'),
    head: h.all(ROWS.head),
    ...(hers && !beastly && { hers }), beast: beastly ? (beastly.near ? 2 : 1) : 0, face: null, hair: null, beard: null, wear: [], also: [], marks: [],
  };
  const kin = speciesOf(t) >= 0 && facedOf(headLike(t));
  if (!T.none('face') || kin) {
    const f = T.in('face'), e = f.in('eyes'), m = f.in('mouth'), up = f.in('makeup'), she = f.got('kind') === 'woman', soft = she && grownUp, br = f.none('brows') ? null : f.in('brows'), eyes = e.all(ROWS.eyes, { iris: rgb8('#5a3d2a'), ...(soft && { size: 1.06, tilt: 0, lid: lidOf(P.hers) }) });   
    P.face = {
      eyes,
      paint: painted(f, Rd),
      makeup: up.all(ROWS.makeup, she && { liner: 0.1 + 0.3 * eyes.lash, wing: 0.15 * eyes.lash, shade: 0.1, ...adorned(P.hers) }),
      brows: br && br.all(ROWS.brows, soft && ((tilt) => (P.hers?.own ? BROWED : { thick: 0.3, arch: 0.6, tilt: -0.2, high: (Number.isFinite(tilt) ? Math.max(0, tilt + 0.2) : 0) - 0.45 }))(br.got('tilt'))),
      mouth: { ...m.all(ROWS.mouth, some(m.got('lips')) ? null :  f.got('kind') === 'man' && !isHeld && !P.beast && !P.move.machine && m.got('tone') === undefined ? { lips: 0.1 } : rosy(P.hers, skin.tone)), ...(m.word('shape', ['plain', 'cat']) === 'cat' && { shape: 'cat' }) },
      ...f.all(ROWS.face),
    };
    
    
    if (toBe?.own && !beastly && !kin && eyes.count > 1) {
      P.face.own = whichHead(P.face.shape, { skin: P.skin.tone, full: heavyOf(P), age: P.face.age, old: toBe.old, east: toBe.east, number: hashOf(P.face.shape ?? '') >>> 3 });
      const own = HEADS[P.face.own - 1];
      for (const k in PLAINEYES) if (e.got(k) === undefined) eyes[k] = PLAINEYES[k];
      eyes.lash = own.lash * (e.got('lash') !== undefined ? eyes.lash : 1);
      if (e.got('lid') === undefined) eyes.lid = own.lid;
      own.line?.forEach((v, i) => { const k = ['liner', 'wing'][i]; if (up.got(k) === undefined) P.face.makeup[k] = v; });
      if (m.got('curve') === undefined) P.face.mouth.curve = SMILES;
    }
    else if (P.face.shape) say('face.shape', 'that sculpt needs an adult human woman with two eyes'); delete P.face.shape;   
    
    if (!isHeld && !kin && !P.face.paint.length) { const said = Math.max(0, ...skin.over.filter((o) => COVERS[o.kind] === 'wrinkles' && o.bits & (PLACES.head | PLACES.face)).map((o) => 1 + 1.5 * o.much)), lined = Math.max(said, grownUp ? Math.min((P.face.age - 40) / 10, (P.face.age - 30) / 20) : 0); if (lined > 0) P.face.lined = lined; }
    const G = within(f, 'glasses'); if (G) { const clear = G.clear(0.8); P.face.glasses = { ...G.all(ROWS.glasses, { tone: rgb8('#1b1b1f'), lens: rgb8(clear === 1 ? '#5a5d62' : '#cfe3ee') }), clear }; }
  }
  
  const unsaid9 = greyed(rgb8(HAIRTONE), grownUp && P.face ? P.face.age : 0, 1);
  const haired = Object.keys(T.thing('hair') ?? {}).length; if (haired) {   
    const a = T.in('hair');
    named(a, 'hair'); P.hair = a.all(ROWS.hair, { tone: unsaid9 });
    const over = a.word('over', ['none', ...SIDED, 'brow'], 'none'); if (over !== 'none') P.hair.over = over; for (const k of ['other', 'front']) { const c = a.tone(k, null); if (c) P.hair[k] = c; }
  }
  const bd = within(T, 'beard'); if (bd) { bd.word('like', BEARDS); P.beard = bd.all(ROWS.beard, { tone: P.hair?.tone ?? unsaid9 }); }
  
  if (P.beast) { unfaced(P); if (P.face && !(P.beast === 2 && !isHeld)) P.face.paint = []; if (skin.matter !== 'slime' && !(kin && !isHeld)) P.hair = null; }
  
  for (const k of ['kinOf', 'kinHalf']) if (t.head?.[k] instanceof Set) h.got(k);
  if (kin) { const half = h.got('half'), share = h.got('share'); if (half === undefined) { if (share !== undefined) h.bad('share', share, ' is the share of a half, and no half is said'); } else if (speciesOf({ head: { like: half } }) < 0 && !(t.head?.kinHalf instanceof Set)) h.bad('half', half, noneOf(Object.keys(SPECIES).filter((k) => !isHeld || !/ by name$/.test(k)).map((k) => k.replace(' by name', '')))); else h.num('share', 0.45, 0.1, 0.6); unfaced(P); if (isHeld) P.face.paint = []; Object.assign(P.face.eyes, { iris: rgbOf(t.face?.eyes?.iris) ?? rgb8(kin.iris), count: 2, ...(isHeld && { lash: 0 }), ...(t.face?.eyes?.lid === undefined && kin.lid !== undefined && { lid: kin.lid }) }); P.face.mouth.tone = rgbOf(t.head?.tone3) ?? rgb8('#26201e');
    
    const ears = listOf(t.grown).filter((g) => / ears$/.test(g?.kind)), its = OWNEARS[headLike(t)]; P.kinBrow = kin.brow; P.bib = rgbOf(t.head?.tone2); P.fell = rgbOf(t.head?.tone); const fur = P.fell ?? skin.tone; if (kin.hangs) P.hangsAt = kin.hangs; if (kin.bare) P.bareNeck = true; if (kin.mane) P.mane = v3.mul(fur, kin.mane); if (kin.muzzle) P.muzzle = P.bib ?? mix8(fur, [255, 238, 216], kin.muzzle); P.ears = ears.every((g) => its.includes(g.kind)) && t.head?.ears !== 0 ? { tone: rgbOf(ears[0]?.tone), tone2: rgbOf(ears[0]?.tone2) ?? P.bib ?? (kin.inner ? v3.mul(fur, kin.inner) : mix8(fur, [232, 190, 176], 0.5)), size: bound(ears[0]?.size, 1, 0.5, 2) } : null; }
   const sized9 = (R, o) => { if (o.size !== undefined && !Number.isFinite(o.size)) o.size = R.num('size', 1); }, worn = [], uncovered = [], caped = [],  tops = [], wears = (W, w, at, under) => { sized9(W, w);
    const k = W.got('kind');
    if (!WEARS.includes(k)) return Rd.drop(w, at, `${k === undefined ? 'a garment says its kind' : 'kind ' + show(k) + ' is none'}: ${WEARS.filter((x) => x !== 'own').join(', ')}. a hat, a bag: also. glasses: face.glasses`);
    if (never.has(w)) return Rd.drop(w, at, unfit);
    if (P.wear.length >= WORN && !under) return Rd.drop(w, at, `more than ${WORN} garments: this one is not worn`);
    
    
    const patches = k === 'top' && grownUp && supported(P, how) &&
      [w.like, w.name].some(s => /^(?:nipple )?past(?:y|ies)$/i.test(s));
    if (patches) {
      W.got('name');
      W.got('like');
      w = { kind: k, name: 'pasties', neck: 'tube', sleeve: 'none', fit: 0,
        hem: 1.1, top: 1.335, tone: hex(apart(W.tone('tone', rgb8(CLOTHTONE)), skin.tone)) };
      W = Rd.ours(w, at);
    }
    const triangle = grownUp && k === 'top' && w.neck === 'triangle';
    const made = garmentOf(w), row = made && wordAt(made), cut9 = drapedOf(w), ended = (so) => { const ends = grownUp && so ? level(W, 'ends', null) : null; if (ends !== null) g.ends = ends; };
    if (k === 'shoes') named(W, 'shoe'); else { const l = W.got('like'); if (l !== undefined && !made && !cut9 && !THING.test(WORDS[l]?.kind)) { const has = String(l).toLowerCase().split(/[^a-z]+/), of = (m) => m.split(' ').filter((x) => has.includes(x)).length, all = likes('wear'), most = Math.max(1, ...all.map(of)), near = all.filter((m) => of(m) === most); W.bad('like', l, ' is no made garment' + (near.length ? ': ' + near.join(', ') : '')); } } W.word('hang', HANGINGS); toned(W, ['tone3']); W.got('lapels');  const skirt9 = toBe?.much > 0 && k === 'top' && aThing(w.skirt) ? W.in('skirt') : null, opens9 = skirt9 ? skirt9.num('flare', 0, 0, 1.5) : 0, g = { kind: k, name: W.said('name', k), ...W.all(ROWS.wear, { tone: rgb8(CLOTHTONE), fit: k === 'legs' ? 0.25 : triangle ? 0 : 0.4, flare: k === 'skirt' ? 0.5 : hers ? opens9 : 0, fabric: FABRICS.includes(w.matter) ? w.matter : 'none', ...(cut9 && !isHeld && { collar: cut9.draped.collar, close: cut9.draped.close }) }) };  if (skirt9 && hers) g.gowned = 1;  if (k === 'top' && hers?.figure) g.fine = true;
    if (patches) g.patches = true;
    if (k === 'gloves' && W.flag('mitten', /\bmitt(?:en)?s?\b/i.test(g.name))) g.mitten = true;
    if (W.thing('panel')) g.panel = W.in('panel').all(ROWS.panel, { tone: rgb8('#ffffff') });
    const Q = within(W, 'slit'); if (Q) g.slit = { at: Q.word('at', Object.keys(SLITS), 'left'), to: level(Q, 'to', 0.6) };
    
    if (!MATTERS.includes(g.matter)) g.matter = FABMAT[g.matter] ?? 'cloth';
    if (!isHeld) asMade(g, w, typeof t.says === 'string' ? t.says : '', !loose && plainlyGrown(t)); if (!isHeld && w.hang === 'puffer') g.rolls = true;
    
    if (g.matter === 'skin' && (COVERING.includes(k) || k === 'band') && (inSkin(t) || bodied(t))) { const near = (c) => c && toneGap(c, skin.tone) < APART; g.matter = FABMAT[w.fabric] ?? (k === 'plate' ? 'metal' : 'cloth'); say(at + '.matter', 'skin is no cloth: it is plain ' + g.matter); if (w.tone !== undefined && near(g.tone)) { g.tone = apart(g.tone, skin.tone); say(at + '.tone', `${w.tone} is held to ${hex(g.tone)}`); } for (const e of ['tone2', 'trim', 'print', 'panel']) if (near(g[e]?.tone ?? g[e])) { g[e] = null; say(at + '.' + e, 'it is of the tone of their skin'); } }
    g.holes = []; W.each('holes', (H) => { const p = H.nums('at', 2, 0, -0.4, 1.7), s = H.num('size', 0.04, 0.008, 0.2), sh = H.word('shape', HOLES, 'round'), wh = H.num('wide', 1, 0.2, 5), one = { limb: k === 'legs' ? 2 : 0, leg: 1, x: p[0], y: p[1] + (k === 'legs' ? 0.5 : 1.24), w: s * wh, h: s, side: H.word('side', ['front', 'back']) === 'back' ? -1 : 1, z: -0.02, shape: sh }; g.holes.push(one); if (H.flag('mirror')) g.holes.push({ ...one, leg: -1, x: -one.x }); });
    if (k === 'top') { if (w.closeTo !== undefined) g.closeTo = level(W, 'closeTo', 0); const open = W.got('open'),  as = (cut9 ? { ...cut9.as, ...(!isHeld && cut9.draped) } : loose && row?.as) || {}; g.sleeve = W.named('sleeve', SLEEVES, as.sleeve ?? (triangle ? SLEEVES.none : UNSAID.sleeve), -0.03, 0.62); if (g.sleeve > 0.5 && !isHeld) g.past = true; g.hem = level(W, 'hem', as.hem ?? (W.got('neck') === 'triangle' ? 1.17  : UNSAID.top)); g.neck = W.word('neck', NECKS, as.neck ?? 'crew'); if (g.neck === 'one' || g.neck === 'slid') { if (W.word('side', SIDED) === 'right') g.turned = true; if (g.neck === 'one' && W.flag('both')) g.both = true; } if (g.neck === 'tube' && w.top !== undefined) g.from = level(W, 'top', 1.288);  if (!isHeld && W.got('hem') === 'hip' && suited(g)) g.hem = LEVELS.crotch; g.open = open === true ? 0.5 : open === false ? 0 : W.num('open', as.open ?? 0, 0, isHeld ? 1 : 1.5); g.hood = W.word('hood', HOODS, null);  if (hers?.much > 0 && g.open > 0.3 && g.neck === 'high' && !g.collar && !g.hood) g.collar = 'stand'; if (loose || !row) tops.push(g); g.puff = W.num('puff', 0, 0, 1);  if (isHeld && g.collar === 'flared') g.collar = 'high';  ended(row?.on === 'coat'); }
    { const l = W.got('leg'); g.leg = l === undefined ? null : SEWN.leg.includes(l) ? { cut: l === 'thong' ? 'brief' : l } : { to: level(W, 'leg', 0.1) }; }
     if (g.seams === 'cups' && (k !== 'top' || closeOf({ hers }, g, hangOf(g, w)[0]) <= 0.5)) { g.seams = null; say(at + '.seams', 'cups are sewn into a close top, fit under 0.1, of one whose body.figure is heroine'); }
     if (SEWN.pieces.includes(g.shape) && !grownUp) { g.shape = null; say(at + '.shape', GROWNWHY); }
     if (g.edge === 'cord' && (k !== 'belt' || !grownUp)) { g.edge = null; say(at + '.edge', k === 'belt' ? GROWNWHY : 'cord is the edge of a belt'); }
     if (g.edge === 'crystals') { g.edge = 'fringe'; g.beaded = true; g.edgeTone ??= [226, 230, 240]; }
     if (g.edgeAt && (isHeld || row || g.edge !== 'studs' || !SEWN.studs.includes(g.collar))) { g.edgeAt = null; say(at + '.edgeAt', isHeld ? GROWNWHY : 'it is of edge studs on a collar that lies down: ' + SEWN.studs.join(' ')); }
     if (k === 'legs' && g.close === 'laces' && !grownUp) { g.close = null; say(at + '.close', GROWNWHY); }
     if ((k === 'top' || k === 'skirt') && W.flag('short')) { if (grownUp) g.short = true; else say(at + '.short', GROWNWHY); }
    if (k === 'band') { g.on = W.word('on', SEWN.on, 'neck'); g.wideBand = W.num('wide', 0.02, 0.004, g.on === 'ankle' && !isHeld ? 0.36 : 0.2); }
    if (k === 'legs') { g.top = level(W, 'top', 1.0); g.hem = level(W, 'hem', UNSAID.legs);  if (W.word('open', ['seat'])) g.chaps = true;  ended(row?.on === 'leg'); }
    if (k === 'skirt') { g.top = level(W, 'top', 1.0);  { const hem = level(W, 'hem', clamp((arts && row?.low) || UNSAID.skirt, 0, UNSAID.skirt)), most = g.top - 0.05; if (hem > most) say(at + '.hem', `${hem} is held to ${+most.toFixed(3)}, 5 cm under its top`); g.hem = Math.min(hem, most); } g.open = W.num('open', 0, 0, 1); g.tabard = W.num('tabard', 0, 0, 1);  ended(row); }
    if (k === 'shoes' || k === 'socks') { g.top = level(W, 'top', k === 'socks' ? UNSAID.socks : 0.12); g.sole = W.num('sole', k === 'socks' ? 0 : 0.022, 0, 0.15);  if (!loose && row?.lift !== undefined) g.sole = 0.022 + row.lift;  else if (k === 'shoes') { const lift = wordAt(shoeWord(w, (x) => PIECE.test(x), isHeld))?.lift ?? 0; g.sole = lift > 0.06 && g.sole > 0.03 ? g.sole + lift + 0.015 : Math.max(g.sole, 0.022 + lift); }  const shod = k === 'shoes', liked = w.like !== undefined, ends = shod && (liked || w.top === undefined) ? level(W, 'ends', null) : null, its = shod && (ends !== null ? liked : w.top !== undefined) ? wordAt(made ?? shoeWord(w, undefined, isHeld)) : undefined;  const mid = (LEVELS.ankle + LEVELS.calf) / 2, bootAt = (said, y) => ((grownUp || its?.shaft) && said === 'ankle' && its?.top > mid ? mid : y); if (ends !== null) g[liked ? 'ends' : 'top'] = liked ? bootAt(w.ends, ends) : ends; else if (its) {  const own = Object.keys(LEVELS).reduce((a, b) => (Math.abs(LEVELS[b] - its.top) < Math.abs(LEVELS[a] - its.top) ? b : a));  if (w.top !== own && (g.top < its.top ? (grownUp || liked || its.shaft) && !its.last && !its.bed : (grownUp || its.shaft) && g.top > its.top)) g.ends = bootAt(w.top, g.top); } if (ends !== null && its && (its.last || its.bed) && ends < its.top) W.bad('ends', w.like, ` is cut no lower than it is made: ${its.top} m`); if (k === 'socks') ended(row?.on === 'leg'); }
    
    if (k === 'shoes' && g.cuff && g.cuff !== 'none') { const tall = g.ends > (LEVELS.ankle + LEVELS.calf) / 2; if (!grownUp || !tall) { g.cuff = null; say(at + '.cuff', grownUp ? 'a boot that says it ends at the calf or higher has one' : GROWNWHY); } else if (g.cuff !== 'turned') { say(at + '.cuff', `a boot has no ${g.cuff}: it is turned`); g.cuff = 'turned'; } }
    if (k === 'gloves') { g.top = W.named('top', ARMPLACES, 0.47, 0.04, 0.6);   const laid = !isHeld && row, ends = laid || w.top === undefined ? W.named('ends', ARMPLACES, null, 0.04, 0.6) : null; if (ends !== null) g[laid ? 'ends' : 'top'] = ends; g.cuffs = W.flag('cuffs'); g.puff = W.num('puff', 0, 0, 1); }
    if (k === 'band' || k === 'gloves') g.side = W.word('side', ['both', ...SIDED], 'both');
    if (k === 'cape') g.hood = W.word('hood', HOODS, null); if (k === 'veil' || k === 'cape') { g.hem = level(W, 'hem', k === 'veil' ? 1.2 : UNSAID.cape); g.front = W.num('front', 0, 0, 1);  if (k === 'cape' && capes(g.print?.kind)) { g.tone = g.print.tone; g.print = null; caped.push(at + '.print'); } }
     if (k === 'legs' && !isHeld && g.matter === 'denim' && w.pockets === undefined && w.like === undefined && !g.leg && !g.chaps) g.pockets = ['back'];
    if (k === 'scarf') {  if (W.flag('thin')) { if (isHeld) say(at + '.thin', GROWNWHY); else if (grownUp) g.thin = true; else g.kerchief = true; } g.tails = W.num('tails', g.thin || g.kerchief ? 0.15 : 0.25, 0, 0.8); }
     if (k === 'belt') { const at = isHeld && under !== 'alone' ? null : W.named('at', GIRT, null, 0.87, 1.3); if (at !== null) g.at = at; }
    if (k === 'own') { if (typeof w.cut !== 'function') return Rd.drop(w, at, "a game's own garment is worn by its name: like"); W.got('cut'); W.got('thick'); g.cut = w.cut; g.out = W.num('out', 0, 0, 0.1); }
    if (k === 'plate') { g.on = W.word('on', PLATES, 'chest'); g.gap = W.num('gap', 0.012, 0.003, 0.08); }
     const wound = k === 'gloves' && !P.held && !made && !under && g.top < 0.4 && /\b(?:wrap(?:s|ped|pings?)?|bandag(?:es?|ed))\b/i.test(g.name); if (wound) g.top = 0.452;
    if (k === 'shoes' && !isHeld && P.wear.some((x) => x.kind === k)) say(at, 'not worn: nobody stands in two pairs, and the first is on them');
    P.wear.push(Object.defineProperty(under ? { ...g, [under]: true } : g, WHENCE, { value: at })); if (!under) worn.push(w);
    if (wound) { const x = { kind: 'plate', name: g.name, tone: hex(g.tone), matter: g.matter, gap: 0.004, trim: hex(g.trim ?? g.tone.map((v) => v * 0.8)) }; wears(Rd.ours(x, g.name), x, at, 'alone'); worn.push(x);  Object.assign(P.wear.at(-1), { on: 'wraps', side: g.side }); }
  }; T.each('wear', wears);
  
  if (!isHeld) P.wear.map((w, i) => [w, i]).reverse().forEach(([w, i]) => { if (w.kind === 'top' && (w.open > 0 ?  P.wear.some((x, j) => j > i && x.tucked) : ['belt', 'top'].every((k) => P.wear.some((x, j) => j > i && x.kind === k)))) w.tucked = true; });
  
  
  
  
  
  { P.held = isHeld; P.grownHead = grownHead; P.shaped = true; P.small = arts; const sheer = (w) => NETS.includes(w.fabric) || w.clear > 0, thin = (w) => sheer(w) || w.torn > 0.5, told = (d, s) => toneGap(d, s) >= APART, noSkin = (c) => noSkins(c, skin.tone), deep = (c, shades, skins, ...plain) => hex([...(c ? [shades].flat().map((k) => v3.mul(c, k)) : []).filter((d) => skins.every((s) => told(d, tone8(s)))), ...plain].find((d) => told(d, skin.tone)) ?? apart(plain[0], skin.tone)), DARK = [[38, 40, 45], [52, 72, 128]], GRAY = [[109, 112, 120], [180, 183, 190]], lay = (g, as = 'under') => wears(Rd.ours(g, g.name), g, g.name, as);
    const woman = P.face?.kind === 'woman' || P.body.bust > 0.1 || (P.face?.kind !== 'man' && WOMANWORD.test(saidOf(t))), fleshed = inSkin(t) || (woman && bodied(t));
    
    const tailed = !isHeld && fleshed && P.body.plan === 'tail', TAIL = PLACES.hips | PLACES.legs | PLACES.feet, lain = skin.over.filter((o) => TAILSKINS.includes(COVERS[o.kind]) && o.much > 0.9 && o.bits & TAIL), unsaid = TAIL & ~lain.reduce((x, o) => x | o.bits, 0), room9 = unsaid === 0 || skin.over.length < OVERS, scaled = tailed && room9 && grown9 && !arts, kind9 = COVERS.indexOf('scales'), last9 = lain.at(-1), tail9 = tailed && rgb8(deep(last9 && unpack8(last9.tone), 1, [], rgb8(COVERTONE[kind9]), [38, 96, 120]));
    
    if (scaled) skin.tail = { tone: tail9, bits: TAIL };
    if (tailed && room9 && unsaid !== 0) skin.over.unshift({ ...(last9 ?? { kind: kind9, ground: false, tone: pack8(tail9), tone2: pack8(shade8(tail9, 1 + COVERTWO[kind9])), size: COVERSIZE[kind9], soft: 0.3 }), bits: unsaid, much: 1, onto: false });
    if (!loose && fleshed && !P.hide.includes('trunk') && !P.hide.includes('legs') && !P.wear.some((w) => COVERING.includes(w.kind))) { if (Array.isArray(t.wear)) uncovered.push('wear'); if (!empty(t.wear)) for (const [name, tones] of [['legs', DARK], ['top', [GRAY[1], GRAY[0]]]].slice(+scaled)) {  lay({ kind: name, name, tone: deep(null, 1, [], ...tones) }, 'plain'); if (tailed && name === 'legs') P.wear.at(-1).tone = tail9; } }
     P.wear.forEach((x, i) => { if (x.kind === 'top' && x.neck === 'v' && P.wear.some((o, k) => o.kind === 'top' && (k < i || (k > i && !(o.open > 0))))) x.layered = true; });
    const rowOf = (x) => wordAt(garmentOf(worn[P.wear.indexOf(x)])),  opens = (x) => { const row = rowOf(x); return x.open > 0.15 || (row && (!row.bares || grown9) && (row.on === 'top' ? row.open > 0.15 : !(row.open <= 0.15))); },
      
      pair = P.wear.some((w) => w.kind === 'skirt' || (w.kind === 'top' && !w.leg && w.hem < 0.8 && !opens(w))) && P.wear.find((w) => w.kind === 'legs' && w.fit <= 0.3 && w.hem > 0.6 && !thin(w)),
      hip = P.wear.filter((w) => w === pair ? false : w.kind === 'skirt' || w.kind === 'legs' || (w.kind === 'top' && (w.leg || w.hem < 0.88))),  holed = (w) => w.chaps || w.holes?.some((h) => { const r = 1.2 * Math.max(h.w, h.h); return h.y + r > 0.62 && h.y - r < 1.06; }), swims = hip.some((w) => !thin(w) && !holed(w) && w.leg && (w.leg.cut || w.kind === 'top')),  kneed = isHeld && hip.some((x) => x.kind === 'skirt' || (x.kind === 'top' && !x.leg)) && !P.wear.some((x) => x.kind === 'legs' && !thin(x) && !holed(x) && x.hem <= KNEED), closed = !kneed && (swims || hip.some((w) => !thin(w) && !holed(w) && w.kind === 'legs' && (w.hem <= LEVELS.thigh || w.fit <= 0.3))),  w = (isHeld ? null : hip.findLast((x) => !(x.kind === 'top' && opens(x)))) ?? hip.at(-1), hung = w && w.kind !== 'top' ? w.top - 0.004 :  !w && !isHeld && P.face?.kind === 'man' ? 0.97 : 1.04, tops = P.wear.filter((x) => x.kind === 'top'),  tip9 = P.hers?.figure?.tip ?? TIP, tailored = !isHeld && supported(P, how), bare = (x) => opens(x) || x.fit > 0.8 || ( (grown9 && (BARE.includes(x.neck)) || P.hers?.figure || (tailored && grown9 && x.fit < 0.2 && !rowOf(x) && (x.neck === 'v' || x.neck === 'scoop'))) ? [-1, 1].some((s) => neckIn(x, 0, s * tip9[0], tip9[1] + tip9[2], 1, 1) <= 0) : !PLAINNECK.includes(x.neck) ||  (x.neck === 'v' && (isHeld || rowOf(x) || lapFrom(x) < TIP[1] + TIP[2])) || x.neck === 'scoop'), over = ([px, py, r]) => (h) => h.side > 0 && Math.hypot(Math.max(0, Math.abs(Math.abs(h.x) - px) - r) / h.w, Math.max(0, Math.abs(h.y - py) - r) / h.h) < 1,  bored = (x) => x.torn > 0.5 || x.holes.some(over(BREAST)) || ripsOf(x, isHeld).some((h) => !x.holes.includes(h) && over(tip9)(h)), covers = (x) => !thin(x) && !bored(x) && !(swims ? opens(x) : bare(x));
    
    if (tailored) {
      
      
      for (const w of P.wear) if (w.kind === 'top' && !(w.sleeve > 0) && (grown9 || w.neck === 'triangle')) {
        
        
        if (w.neck === 'cowl' && w.strap > 0) {
          w.neck = 'cami';
          w.cowl = { lift: 0 };
          w.cowl.lift = Math.max(0, 0.005 - neckIn({ ...w, strap: 0 }, 0, tip9[0], tip9[1] + tip9[2], 1, 1));
        }
        if ((w.neck === 'plunge' || w.neck === 'v') && (w.strap > 0 || w.straps?.includes('halter'))) {
          w.deep = w.neck === 'v' ? 1.222 : 1.148;
          w.neck = 'cami';
        }
        if (w.deep || w.neck === 'sweetheart' || w.neck === 'triangle') w.cup = bodice(w, P.body, tip9, swims);
        else if (over1(w) && !w.open && !w.leg && !w.line && w.hem > 1.135) w.cradle = bodice(w, P.body, tip9, swims);
        if (w.neck === 'low' && !w.back && !w.open && w.fit < 0.1 && !w.collar && w.hem > 1.04) w.racer = true;
        if (strung(w) && w.straps?.includes('cross')) {
          w.crossBack = true;
          w.straps = w.straps.filter((k) => k !== 'cross');
        }
      }
    }
    
    
    const breeches = P.hide.includes('legs') && !P.hide.includes('trunk') && !hip.length && fleshed && ['leftLeg', 'rightLeg'].map((on) => listOf(t.also).find((a) => aThing(a) && Array.isArray(a.shapes) && (a.on === on || (a.mirror === true && /Leg$/.test(a.on))) && ['cloth', 'leather', 'knit', 'denim'].includes(a.matter))); if (breeches && breeches.every(Boolean)) lay({ kind: 'legs', name: 'breeches', tone: breeches[0].tone, matter: breeches[0].matter, fit: 0.3, edge: 'raw', hem: 0.6 }, 'plain');
    
    const toneOf = (x) => { const g = x && worn[P.wear.indexOf(x)], row = g && g.tone === undefined ? wordAt(garmentOf(g)) : null; return row?.mean ? rgb8(row.own?.[0] ?? row.mean) : x?.tone; }, own9 = toneOf(w);
    const short9 = hip.some((x) => x.short), seen9 = !loose && hip.length && hip.every((x) => x.kind !== 'legs' && opens(x)); if (!closed && (!P.hide.includes('legs') || (w && sheer(w))) && !P.hide.includes('trunk') && (w || fleshed)) { lay({ kind: 'legs', name: 'shorts', tone: kneed ? deep(toneOf(hip.find((x) => x.kind === 'skirt') ?? w), [0.42, 0.3, 0.55], [], ...DARK) :  pair && (!isHeld || noSkin(toneOf(pair))) ? hex(toneOf(pair)) : w && sheer(w) ? deep(w.tone, 1, SKINS, ...GRAY) : seen9 && !thin(w) && own9 && noSkin(own9) ? hex(own9) :  w?.short && !thin(w) && own9 && unskinned(own9) ? hex(v3.mul(own9, 0.8)) : deep(w && !thin(w) && own9, seen9 ? [1, 0.42] : 0.42, seen9 ? SKINS : [], w && thin(w) ? [18, 19, 22] : DARK[0], DARK[1]), fit: loose ? 0.3 : 0, top: loose ? 1 : Math.min(hip.some((x) => x.short && x.holes.length) ? 0.95 : 1.04, hung), hem: kneed ? KNEED : loose ? 0.58 : w && ((thin(w) && !short9) || w.chaps) ?  (isHeld || w.chaps ? 0.6 : clamp(w.hem + 0.045, 0.6, 0.67)) : seen9 && !short9 ? (pair ? 0.67 : Math.min(0.67, 0.03 + Math.min(...hip.map((x) => x.hem)))) :  short9 || (!isHeld && hip.length && hip.every((x) => x.kind === 'legs')) ? clamp(0.045 + Math.min(...hip.map((x) => Math.max(x.hem, x.slit?.to ?? 0))), 0.67, 0.77) : 0.67 }); if (tailed) { const g = P.wear.at(-1); if (scaled) g.fin = true; else g.tone = tail9; } }
    
    
    const cut = tops.find((x) => !opens(x) && !bored(x)), net = tops.find(sheer), ripped = cut || isHeld ? undefined : tops.find((x) => x.torn > 0 && !opens(x));
    if (!loose && !P.hide.includes('trunk') && (tops.length ? !tops.some(covers) && (woman || net) : woman && fleshed)) lay({ kind: 'top', name: 'top', tone: net ? deep(net.tone, 1, SKINS, ...GRAY) : ripped ? deep(toneOf(ripped), 0.66, [], v3.mix(toneOf(ripped), [255, 242, 220], 0.4), ...GRAY) : deep(toneOf(cut ?? tops[0]), cut ? [1, 0.66, 0.45, 0.3] : 0.66, SKINS, ...GRAY), fit: 0, sleeve: 'none', neck: 'tube', hem: tops.reduce((m, x) => (opens(x) ? m : Math.max(m, x.hem + 0.01)),  P.hers?.figure && cut && !net ? 1.13 : 0.98) });
    
    const halter = P.wear.find((x) => x.kind === 'top' && x.neck === 'band'); if (halter &&  !(hers?.figure && P.wear.some((x) => x.kind === 'band' && x.on === 'neck'))) lay({ kind: 'band', on: 'neck', name: 'neck band', tone: hex(halter.tone), matter: halter.matter, fabric: halter.fabric ?? 'none',  wide: hers?.figure ? 0.042 : 0.06 }, null); }
  
  if (!isHeld) P.wear.forEach((w, i) => { if (w.kind === 'top' && w.hem === LEVELS.hip && worn[i]?.hem === 'hip') w.hem = 0.86; });
  
  if (!isHeld) for (const w of P.wear) if (w.kind === 'top' && w.neck === 'one' && !(w.sleeve > 0) && !(w.strap > 0)) w.strap = 0.06;
  
  if (hers?.figure) for (const w of P.wear) if (w.kind === 'top' && w.neck === 'sweetheart' && w.sleeve > 0) Object.assign(w, w.strap > 0 ? { neck: 'square', heart: true, strap: 0 } : { neck: 'off', dips: true });
  
  if (!isHeld) for (const w of P.wear) if (w.kind === 'top' && (w.neck === 'triangle' || w.neck === 'butterfly') && !strung(w) && !w.straps?.some((s) => s === 'halter' || s === 'crossed halter')) Object.assign(w, { straps: [...(w.straps ?? []), 'halter'], strapWide: w.cup || hers?.figure ? 0.006 : 0.014, strapTone: w.strapTone ?? w.edgeTone });
  if (hers?.figure && laces(P.wear)) hers.laced = true;
  if (hers?.figure) seated(P.wear, (i, word, was, now) => { if (!P.wear[i].under) say(`wear[${t.wear.indexOf(worn[i])}].${word}`, `${was} is held to ${now}: what she wears covers her seat`); });
  
  if (P.wear.some((w) => w.kind === 'veil' && w.front > 0.4)) P.hair = null;
  
  let told = 0; const drawn = [];
  
  const strapped = (slung) => { const w = slung && P.wear.find((w) => listOf(w.straps).includes('sling')); if (w) { w.straps = w.straps.filter((s) => s !== 'sling'); return w.strapTone ?? null; } return P.wear.some((w) => listOf(w.straps).some((s) => /sling|cross|bandolier/.test(s))) || listOf(t.also).some((x) => /\b(?:strap|sling|baldric|bandolier)s?\b/i.test(x?.name)); }, metalWorn = () => { const b = P.wear.findLast((x) => x.kind === 'belt' && x.closeTone), m = listOf(t.also).find((x) => x?.matter === 'metal' && typeof x.tone === 'string'); return b ? b.closeTone : m ? rgb8(m.tone) : [196, 158, 92]; }, clothWorn = () => P.wear.findLast((x) => x.kind === 'top' && !x.under)?.tone ?? [240, 240, 238];
  const inShapes = (a) => (words9.wornLike ? words9.wornLike(P, a) === null : !P.held);
  
  const shifts = (shapes, d) => { for (const x of shapes) { if (x.at) x.at = v3.add(x.at, d); if (x.to) x.to = v3.add(x.to, d); if (x.points) x.points = x.points.map((p) => v3.add(p, d)); if (x.spin?.line) x.spin = { ...x.spin, line: { ...x.spin.line, p: v3.add(x.spin.line.p, d) } }; } }, moved = (A, a) => { if (a.at === undefined) return; const o = P.also.at(-1); shifts((o.shapes = o.shapes.map((x) => ({ ...x }))), A.pt('at')); };
  T.each('also', (A, a, at) => {
    if (never.has(a)) return Rd.drop(a, at, unfit);
    const worded = typeof A.got('like') === 'string', like = worded ? alsoLike(a) : null, shaped = a.shapes !== undefined || a.shape !== undefined;
    if (worded && like === null) A.bad('like', a.like, garmentOf(a) !== null ? ' is a made garment: wear says it, with its kind' : ' on ' + show(a.on ?? 'hips') + ' is no word of the library, and a piece is worn on ' + WORN_AT.join(', '));
    
    const both = worded && shaped && PIECE.test(like ?? '');
    
    if (like === 'hood down') { const tone = A.tone('tone', null), lining = A.tone('tone2', null), g = tops.findLast((w) => w.hood === 'down') ?? tops.findLast((w) => tone && toneGap(w.tone, tone) < 3) ?? tops.at(-1); if (g && g.hood !== 'up') { g.hooded = { tone: tone ?? g.tone, lining,  corded: g.hood === 'down' }; if (!g.collar && g.neck === 'crew') g.hood = 'down'; toned(A); for (const k of ['on', 'name', 'matter', 'size']) A.got(k); return; } }
    
    if (like === 'backpack' && inShapes(a)) { sized9(A, a); A.got('on'); const tone = A.tone('tone', [138, 138, 138]), matter = stuff(A, 'cloth'), pack = packOf(clamp(A.got('size') ?? 1, 0.5, 2), tone, A.tone('tone2', tone.map((v) => v * 0.72)), A.tone('tone3', tone), matter); P.also.push(ownPiece(A.said('name', 'backpack'), 'back', A.clear(), { ...pack, tone, matter })); moved(A, a); return; }
    
    if (like === 'pauldron' && inShapes(a)) { sized9(A, a); const size = clamp(a.size ?? 1, 0.5, 2), on = A.got('on'); A.got('size'); toned(A, ['tone3']); const tone = A.tone('tone', [150, 154, 160]), name = A.said('name', 'pauldron'), clear = A.clear(), g = { kind: 'plate', name, tone: hex(tone), matter: stuff(A, 'metal'), gap: 0.006, trim: hex(A.tone('tone2', tone)), ...(clear && { clear }) }; wears(Rd.ours(g, name), g, at, 'alone'); Object.assign(P.wear.at(-1), { on: 'pauldrons', size, side: /^left/.test(on) ? 'left' : /^right/.test(on) ? 'right' : 'both' }); return; }
    
    if (like === 'stethoscope' && inShapes(a)) { for (const k of ['on', 'size']) A.got(k); toned(A, ['tone3']); const tone = A.tone('tone', [34, 37, 43]), matter = stuff(A, 'rubber'); P.also.push(ownPiece(A.said('name', 'stethoscope'), 'chest', A.clear(), { ...stethoscopeOf(tone, A.tone('tone2', [184, 190, 198]), matter, ANCHORS.chest[1]), tone, matter })); moved(A, a); return; }
    
    if (like === 'tool belt' && inShapes(a)) { sized9(A, a); for (const k of ['on', 'size']) A.got(k); const tone = A.tone('tone', [92, 70, 48]), tone2 = A.tone('tone2', [150, 154, 160]), matter = stuff(A, 'leather'), name = A.said('name', 'tool belt'), low = 0.945, g = { kind: 'belt', name, tone: hex(tone), matter, at: low, wide: 0.05, tie: 'buckle', closeTone: hex(tone2) }; for (const w of P.wear) if (w.kind === 'belt' && w.pockets) w.pockets = w.pockets.filter((p) => p !== 'pouch'); wears(Rd.ours(g, name), g, at, 'alone');
      P.also.push(ownPiece(name, 'hips', A.clear(), { ...toolsOf(clamp(a.size ?? 1, 0.5, 2), tone, tone2, A.tone('tone3', tone2), matter, ANCHORS.hips[1], low, P.held), tone, matter })); return; }
    
    if (like === 'fox tail' && inShapes(a)) { sized9(A, a); const size = a.size ?? 1; for (const k of ['on', 'size']) A.got(k); toned(A, ['tone3']); const tone = A.tone('tone', [196, 106, 46]), matter = stuff(A, 'fur'); P.also.push(ownPiece(A.said('name', 'fox tail'), 'tail', A.clear(), { shapes: tailOf(tone, A.tone('tone2', [240, 234, 224]), matter === 'hair' ? 'hair' : 'fur').map((s) => ({ ...s, points: s.points.map((p) => p.map((v) => v * size)), r: s.r.map((v) => v * size) })), tone, matter })); moved(A, a); return; }
    if (worded && (like !== null || !shaped)) { sized9(A, a);  if (wordAt(like)?.kind === 'held' && a.at !== undefined) a.at = A.pt('at'); toned(A); for (const k of ['clear', 'name', 'on', 'matter', 'size']) A.got(k); if (!both) return; }
    
    const on = A.got('on'), placed = Object.hasOwn(ANCHORS, on) || Object.hasOwn(BI, on), join = A.word('join', ['skin'], null), shapes = [];
    if (on !== undefined && !placed) A.bad('on', on, noneOf(Object.keys(ANCHORS)) + ', or a bone');
    const base = { tone: A.tone('tone', join ? skin.tone : rgb8(CLOTHTONE)), matter: stuff(A, join ? skin.matter : 'plastic'), print: readPrint(A) };
    const spun = { ...base, spin: spinOf(A, at) }, put = (S, sat) => { for (const s of readShape(S, spun, say, sat)) if (++told <= 400) shapes.push(s); else if (told === 401) say(sat, 'a person has no more than 400 shapes'); };
    const fxSaid = A.word('fx', FXS);
    if (fxSaid && !shaped) A.got('size'), shapes.push({ shape: 'ball', at: A.pt('at'), r: a.size === undefined && !placed ? [0.36, 0.78, 0.32] : [0, 1, 2].map((i) => num(Array.isArray(a.size) ? a.size[i] : a.size, 0.15, 0.005, 2) / 2), tone: base.tone, matter: base.matter, print: null, ...unsaid() });
    else if (!has(A, 'shapes')) put(A, at); else A.each('shapes', (S, s, sat) => put(S, sat));
    if (a.shapes !== undefined) shifts(shapes, A.pt('at'));
    if (!shapes.length) return Rd.drop(a, at, 'a thing of no shape is nothing');
    if (shapes.every((s) => s.carve)) say(at, 'every shape of it is carved away: nothing is made');
    let where = placed ? on : 'hips'; const name = A.said('name', 'thing'), clear = A.clear(), twin = A.flag('mirror'), mirror = twin && /^(?:left|right)/.test(where), blend = A.num('blend', 0.006, 0, 0.12);
    
    if (twin && !mirror) for (const s of shapes) { const r = roomOf(s); if (Math.abs(r.lo[0] + r.hi[0]) > 0.002) s.mirror = true; }
    
    if (['back', 'chest', 'spine'].includes(where) && TAILED(name)) where = 'tail';
    const goes = (to) => { shifts(shapes, v3.sub(ANCHORS[where][1], ANCHORS[to][1])); where = to; };
    
    if (where === 'neck' && P.hide.includes('head') && !onNeck(name)) { let lo = 1e9, hi = -1e9; for (const x of shapes) if (!x.carve) { const r = roomOf(x); lo = Math.min(lo, r.lo[1]); hi = Math.max(hi, r.hi[1]); }
      if (hi - lo > STD.head || lo > 0.1) goes('head'); }
    
    const girds = (s) => s.shape === 'ring' && s.r > 0.05;
    if (where === 'neck' && !P.held && shapes.some((x) => x.shape === 'curve') && !shapes.some(girds) && shapes.some((x) => !x.carve && roomOf(x).lo[1] < (ANCHORS.chest[1][1] - ANCHORS.neck[1][1]) / 2)) goes('chest');
    
    const MO = MARK_ON[where], faces = MO && MO[1] === ANCHORS[where][1] && (MO[2][1] === 1 || where === 'crown') ? shapes.filter((x) => !x.carve && (x.eye || x.mouth)) : []; if (faces.length && !both) drawn.push([P.also.length, faces]);
    const seen = clear || listOf(a.shapes).some((s) => s?.clear > 0.04), fx = fxSaid ?? ( where === 'neck' && onNeck(name) && shapes.every((s) => s.shape === 'ring') ? null : fxOf(name, shapes.every((s) => s.matter === 'glow') ? 'glow' : base.matter, !!seen)),  over = placed && shaped && (fx === 'glow' || (!fxSaid && fx && !FXSOLID[fx] && !(seen && FXRISES[fx]))) ? fx : null;
    
    const made9 = fx || over || join || both || !ANCHORS[where] || (P.held && where !== 'hips' &&  !(where === 'neck' && onNeck(name) && !/choker/i.test(name) && shapes.some((s) => girds(s) && !s.turn?.[0] && !s.turn?.[2]))) ? null : thingOf({ name, on: where, shapes, mirror }, { at: ANCHORS[where][1], held: P.held, belted: P.wear.some((w) => w.kind === 'belt' && !w.under), strapped, metal: metalWorn, cloth: clothWorn, trousers: () => Math.min(9, ...P.wear.filter((w) => w.kind === 'legs').map((w) => w.hem)), hooded: () => P.wear.findLast((w) => w.hood && w.kind === "top") }),  is = P.held && (made9?.straps?.some((s) => s.to || s.way) || shapes.some((s) => s.shape === 'curve')) ? null : made9;
      const plate9 = is || fx || over || join || both || P.held ? null : armourOf(name, where, shapes, mirror), plate = plate9 && limbless(PLATE[plate9.on], P.hide) ? null : plate9; if (plate) { const { on, side, rest, tone, matter, trim, print } = plate, g = { kind: 'plate', name, tone: hex(tone), matter, gap: 0.006, ...(trim && { trim: hex(trim) }), ...(clear && { clear }), ...(print && { print: { ...print, tone: hex(print.tone), from: print.from ?? undefined } }) }; wears(Rd.ours(g, name), g, at, 'alone'); Object.assign(P.wear.at(-1), { on, side }); shapes.length = 0; shapes.push(...rest); if (!rest.length) return; }
    P.also.push({ fx: over ? (seen ? 'gel' : null) : fx, over, plated: !!plate, whole: !!fx && !placed && !!FXWHOLE[fx], much: fx ? A.num('much', 0.6, 0, 1) : 0.6, tone2: fx ? A.tone('tone2', null) : null, name, on: where, join, plain: plainFace.has(a), tooth: inMouth.get(a) ?? null, blend, mirror, clear, fine: 0, shapes, ...base, ...(is && { ...is, blend: 0 }), ...(both && { like }) });
    if (!over && fx && !FXSOLID[fx]) for (const s of shapes) if (s.spin) { say(s.spinAt + '.spin', `${fx} is an effect: no part of it turns`); delete s.spin; }
  });
  
  for (const c of P.wear) if (c.kind === 'cape' && c.hood) { const g = P.wear.findLast((x) => x.kind === 'top' && (x.plain || tops.includes(x))); if (!g) say(c[WHENCE] + '.hood', 'a hood is sewn to the neck of a top, and they wear none that takes one'); else if (g.hood !== 'up') { g.hooded = { tone: c.tone, lining: c.trim, corded: false, matter: c.matter, fabric: c.fabric, edge: c.edge, edgeTone: c.edgeTone, edgeWide: c.edgeWide, line: c.line, torn: c.torn }; if (c.hood === 'up' && !isHeld) g.hood = 'up'; else if (!g.collar && g.neck === 'crew') g.hood = 'down'; } }
  
  { const rest = P.also.map((a, i) => { const f = drawn.find((d) => d[0] === i); return f ? a.shapes.filter((x) => !f[1].includes(x)) : a.shapes; }), hard = (x) => !x.carve;
    for (const [i, faces] of drawn) {
      const a = P.also[i], on = P.also.map((o, k) => k).filter((k) => P.also[k].on === a.on && P.also[k].like === undefined && rest[k].some(hard)); if (!on.length) continue; a.shapes = rest[i];
      for (const x of faces) { const E = endsOf(x), c = E.length > 2 ? E[E.length >> 1] : E[0]; let best = on[0], near = 1e9; for (const k of on) for (const s of rest[k]) if (hard(s)) for (const q of s.mirror ? [1, -1] : [1]) { const d = formOf(q > 0 ? s : twinOf(s)).d(c) + (k === i ? -0.01 : 0) + (bears(s, x) ? 0 : 1); if (d < near) { near = d; best = k; } } const o = P.also[best], w = thickOf(x); o.fine = o.fine ? Math.min(o.fine, w) : w; for (const m of x.mirror ? [1, -1] : [1]) P.marks.push(drawnOn(x, m, rest[best].filter(hard), o.on, o.name, o.clear)); }
    }
    P.also = P.also.filter((a) => a.shapes.length || a.straps || a.rings); }
  
  for (const a of P.also) { if (a.shapes.length > 1 && !a.clear && a.join !== 'skin' && !a.fx && !GROWN.includes(a.name)) a.shapes = broughtOut(a.shapes); if (!P.hide.includes('head') && !P.wear.some((w) => w.hood === 'up') && wornHat(a, a.shapes)) a.shapes = openFeet(a.shapes, ANCHORS[a.on][1][1] - STD.headCentre[1]); }
  if (P.hair?.over && P.hair.over !== 'brow' && !P.hide.includes('head')) P.also.push(fringeOf(P));
  T.each('marks', (M, m, at) => {
    const on9 = M.word('on', [...Object.keys(MARK_ON), 'hem'], 'chest'), of = M.said('of', null), hung9 = on9 === 'hem' ? P.wear.findLast((w) => typeof w.hem === 'number' && ['skirt', 'top', 'cape'].includes(w.kind) && (of === null || w.name === of)) : undefined,  on = on9 === 'hem' ? 'hips' : on9, size = M.num('size', 0.12, 0.01, 0.9), turn = (M.num('turn', 0, -360, 360) * Math.PI) / 180, ct = Math.cos(turn), st = Math.sin(turn), tone = M.tone('tone', rgb8('#1b1b1f')), matter = stuff(M, null), shapes = [], tx = M.got('text'), letters = typeof tx === 'string' || typeof tx === 'number' ? lettered(tx) : null, bold = M.flag('bold'), round = M.flag('round'); if (letters?.[2].length) say(at + '.text', letters[2].join('') + ' is no letter drawn here'); else if (tx !== undefined && !letters) M.bad('text', tx, ' has no letter drawn here');
    const shape = (S, s, sat) => {
      const said = letters !== null && s === m, d = said ? (S.got('d'), letters[0]) : S.got('d'), dash = S.list('dash');
      if (typeof d !== 'string') return Rd.drop(s === m ? [] : s, sat, d === undefined ? 'a shape of a mark says its path: d' : show(d) + ' is no path');
      
      if (!said) S.tables('d'); const runs = pathRuns(d, sat + '.d', say).map((r) => { const p = []; for (let i = 0; i < r.p.length; i += 2) { const x = ((r.p[i] - 50) / 100) * size, y = ((50 - r.p[i + 1]) / 100) * size; p.push(x * ct + y * st, y * ct - x * st); } return { p, closed: r.closed }; }).filter((r) => r.p.length >= 4);
      if (!runs.length) return Rd.drop(s === m ? [] : s, sat, 'its path draws nothing');
      const line = said ? tone : S.got('line') === 'none' ? null : S.tone('line', null), fill = said || S.got('fill') === 'none' ? null : S.tone('fill', line ? null : tone);
      shapes.push({ runs, fill, line, width: (said ? letters[1] * (bold ? 1.5 : 1) : S.num('width', 2, 0.4, 30)) / 100 * size, dash: dash.length < 2 ? null : [Rd.num(dash[0], sat + '.dash[0]', 4, 0.5, 100), Rd.num(dash[1], sat + '.dash[1]', 3, 0.5, 100)].map((v) => (v / 100) * size), matter: stuff(S, matter) });
    };
    if (!has(M, 'shapes')) shape(M, m, at); else M.each('shapes', shape);
    if (!shapes.length) return Rd.drop(m, at, 'a mark of no shape is nothing');
     const rounds = hung9 ? !has(M, 'side') : round && /^(hips|spine|chest|neck)$|(Leg|Arm)$/.test(MARK_ON[on][0]); if (round && !rounds) say(at + '.round', hung9 ? 'a mark over a hem goes round it where no side is said: it lies on the side that is' : 'a mark goes round a leg, an arm or the trunk, and not round this: it lies flat here');
    const said = letters ? String(tx).toUpperCase().replace(/[^A-Z0-9]/g, '') : '';
    P.marks.push({ name: M.said('name', 'mark'), on, side: M.word('side', Object.keys(MARK_SIDES), MARK_ON[on][3]), at: M.nums('at', 2, 0, -1, 1).map((v, k) => v * MARK_SPAN[on][k] + (hung9 && k ? hung9.hem + size / 2 - ANCHORS.hips[1][1] : 0)), size, ...(hung9 && { low: true }), ...(rounds && { round: true }), of, clear: M.clear(), shapes, ...(said && { letters: { chars: said, size, tone }, path: at, own: { at: m.at !== undefined, size: m.size !== undefined, dash: m.dash !== undefined } }) });
  });
  lettersLaid(P);
  
  const builds = (a, side, end) => a.like === undefined && (a.mirror ? /^(?:left|right)/.test(a.on) : a.on.startsWith(side)) && (a.on.endsWith(end) || (end === 'Foot' && /(?:Leg|Shin)$/.test(a.on) && a.shapes.some((s) => ANCHORS[a.on][1][1] + roomOf(s).lo[1] < 0.08)));
  for (const [limb, end, place, last] of [['legs', 'feet', /(Leg|Shin|Foot)$/, 'Foot'], ['arms', 'hands', /(Arm|Forearm|Hand)$/, 'Hand']]) if (P.hide.includes(limb) && !P.hide.includes(end) && (['left', 'right'].every((side) => P.also.some((a) => builds(a, side, last))) || !P.also.some((a) => a.like === undefined && place.test(a.on))) && !/\bfloat/i.test(P.says)) P.hide.push(end);
  const { chain: tailed, lies: paws } = PLANS[t.body?.plan] ?? {}; for (const [end, kinds] of [['feet', ['shoes', 'socks']], ['legs', ['legs']], ['hands', ['gloves']]]) if (P.hide.includes(end) || (tailed && end !== 'hands')) listOf(t.wear).forEach((w, i) => { if (kinds.includes(w?.kind)) say(whence(w, `wear[${i}]`), `not made: they have no ${end}`); });
  
  if (paws || (P.hide.includes('hands') && !P.also.some((a) => a.like === undefined && /(Arm|Forearm|Hand)$/.test(a.on)))) t = { ...t, also: list(t.also).filter((a, i) => kinded(a) !== 'held' || say(whence(a, `also[${i}]`), `not made: ${paws ? 'one on four legs has' : 'they have'} no hand that holds it`)) };
  
  if (P.hide.includes('head')) { for (const k of ['face', 'hair', 'beard', 'head']) if (t[k] != null && t[k] !== false) for (const at of t[k].age === undefined ? [k] : Object.keys(t[k]).filter((w) => w !== 'age').map((w) => k + '.' + w)) say(at, 'not made: they hide their head'); P.face = P.hair = P.beard = null; P.head = { ...PLAIN.head }; }
  P.child = childish(t);
  if (isHeld) { const who = P.child ? 'a child' : 'one who may be a child'; let by; formTold(t, (at) => say(at, `not made: ${who} has a plain body${(by ??= heldBy(t))}`)); if (t.face?.mouth?.inside !== undefined) say('face.mouth.inside', `not made: ${who} has the mouth their art draws`); Object.assign(P.body, PLAIN.body, { belly: P.body.belly, cleavage: 0 }); }
  if (P.child) { childTold(t, say); plainChild(P, kin); } else if (isHeld && kin && t.face?.eyes?.lash > 0) say('face.eyes.lash', "not made: their animal's head has none");
  const past = ['way', 'stand', 'acts'].filter((k) => has(T, k)).concat(['gait', 'bounce', 'swing', 'sway', 'mood'].filter((k) => has(mv, k)).map((k) => 'move.' + k)), tied = haired && has(T.in('hair'), 'tieLength') ? ['hair.tieLength'] : [];
  
  if (P.move.stand) { const s = styleOf({ ...P, raw: t })[0]; if (s === 0 || PLANS[P.body.plan] || (s > 0 && !((P.hers?.much ?? 0) >= 0.5))) { say('move.stand', 'it is for a grown man, or a grown woman to her middle fifties, whose own sentence says so, who stands on two legs, is no machine and goes neither as neutral nor, of a man, as feminine: this one stands as without it'); P.move.stand = null; } } if (!P.move.stand) delete P.move.stand;
  T.got('build'); T.got('grown'); if (t.is === 'savi') T.got('is');  P.unread = Rd.rest();
  
  const close = []; if (inSkin(t)) P.wear.forEach((w, k) => { const q = closeCut(w, P.wear) && Array.isArray(w.tone) ? darkened(w.tone, P.skin.tone) : w.tone; if (q === w.tone || unskinned(P.skin.tone)) return; w.tone = q; const i = Array.isArray(t.wear) ? t.wear.indexOf(worn[k]) : -1; if (i >= 0 && worn[k].tone !== undefined) close.push(`${whence(worn[k], `wear[${i}]`)}.tone`); });
  
  { const took = (why) => P.unread.filter((w) => w.endsWith(': ' + why)).map((w) => w.slice(0, -2 - why.length)); P.aside = [[past, 'no word of a text says how they stand or move but move.style and move.stand'], [tied, "no word of a text says a tail's length but hair.long"], [took(SMALLWHY), SMALLWHY], [took(GROWNWHY), GROWNWHY], [close, CLOSEWHY], [caped, CAPEWHY], [uncovered, "[] is no clothes: the close shorts under all clothes, a woman's close top too. a list that covers nothing lies over a plain shirt and trousers"], [P.over, "a jersey's letters stand where a jersey's do and as large: their own at, size and dash are laid over"], [beastly?.by ? [beastly.by] : [], `makes them a creature and no person: their head is ${beastly?.near ? "the library's " + beastly.near : "a plain creature's"}, with no hair, beard, nose, ears or brows of a person's. head.like says another head, and "human" keeps their own`]].filter(([at]) => at.length).map(([at, why]) => [at.join(', '), why]); }
  
  
  P.told = worn; P.raw = { ...t, wear: list(t.wear), also: list(t.also) }; P.cap = put?.cap ?? 0; P.grips = put?.grips ?? null; if (put?.gloves) P.hide.push(...put.gloves); if (P.also.some((a) => a.like !== undefined)) { P.both = P.also; P.also = P.also.filter((a) => a.like === undefined); } return P;
}





export const MARK_SIDES = { front: [0, 0, 1], back: [0, 0, -1], left: [1, 0, 0], right: [-1, 0, 0], top: [0, 1, 0] };

export const MARK_SPAN = { head: [0.07, 0.1], face: [0.055, 0.08], neck: [0.05, 0.05], chest: [0.13, 0.12], back: [0.14, 0.14], belly: [0.12, 0.1], hips: [0.14, 0.08], leftShoulder: [0.06, 0.06], rightShoulder: [0.06, 0.06], crown: [0.08, 0.08] };
export const MARK_ON = {};
for (const k in MARK_SPAN) MARK_ON[k] = [...ANCHORS[k], [0, 1, 0], k === 'back' ? 'back' : 'front'];
MARK_ON.crown = [...ANCHORS.crown, [0, 0, -1], 'top'];
for (const [s, n] of SIDES) {
  const j = (b) => J0[BI[n + b]], mid = (a, b) => v3.mix(j(a), j(b), 0.5), up = [-s * A45, A45, 0];
  for (const [k, a, b] of LIMBS.slice(0, 2)) MARK_ON[n + k] = [n + a, mid(a, b), up, n]; MARK_ON[n + 'Hand'] = [n + 'Hand', ANCHORS[n + 'Hand'][1], up, n];
  for (const [k, a, b] of LIMBS.slice(2)) MARK_ON[n + k] = [n + a, mid(a, b), [0, 1, 0], 'front']; MARK_ON[n + 'Foot'] = [n + 'Foot', [j('Foot')[0], 0.05, 0.07], [0, 0, -1], 'top'];
  for (const [k, span] of [['Arm', [0.045, 0.12]], ['Forearm', [0.04, 0.11]], ['Hand', [0.035, 0.05]], ['Leg', [0.07, 0.18]], ['Shin', [0.05, 0.18]], ['Foot', [0.04, 0.1]]]) MARK_SPAN[n + k] = span;
}




const lumaOf = (c) => (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255;
export const toneOn = (tone, on) => (Math.abs(lumaOf(tone) - lumaOf(on)) >= 0.25 ? tone : lumaOf(on) > 0.5 ? [17, 17, 17] : [255, 255, 255]);

function lettersLaid(P) {
  P.over = [];
  const cloth = P.wear.findLast(outer('top'))?.tone ?? [200, 200, 200];
  for (const side of ['back', 'front']) {
    const digits = (m) => /^[0-9]{1,3}$/.test(m.letters.chars), here = P.marks.filter((m) => m.letters && (m.on === 'back' || m.on === 'chest') && m.side === side && m.letters.size >= (side === 'back' ? 0.1 : digits(m) ? 0.06 : 0.14));
    const most = (f) => here.filter(f).reduce((a, m) => (a === null || m.letters.size > a.letters.size ? m : a), null);
    const number = most(digits), word = most((m) => /^(?=.*[A-Z]).{2,14}$/.test(m.letters.chars));
    
    const both = number !== null && word !== null, lays = side === 'back' ? [[word, 0.06, 0.32, both ? 0.065 : 0.045], [number, both ? 0.19 : 0.23, 0.3, both ? -0.12 : -0.05]] : [[word, both ? 0.05 : 0.06, 0.28, both ? 0.01 : -0.01], [number, both ? 0.12 : 0.14, 0.21, both ? -0.085 : -0.065]];
    for (const [m, tall, wide, up] of lays) {
      if (m === null) continue;
      const [w1, t1] = textRoom(asMany(m.letters.chars)), size = Math.min(tall / t1, wide / w1), k = size / m.letters.size;
      if (m.own.at && Math.hypot(m.at[0], m.at[1] - up) > 0.03) P.over.push(m.path + '.at');
      if (m.own.size && (k > 1.3 || k < 0.77)) P.over.push(m.path + '.size');
      if (m.own.dash) P.over.push(m.path + '.dash');
      m.on = side === 'back' ? 'back' : 'chest'; m.at = [0, up]; m.letters.size = size;
      const off = (e) => Math.min(Math.abs(lumaOf(e) - lumaOf(m.letters.tone)), Math.abs(lumaOf(e) - lumaOf(cloth))), edge = [[255, 255, 255], [17, 17, 17]].reduce((a, e) => (off(e) > off(a) ? e : a));
      
      const high = size * t1, rim = clamp(0.1 * high, 0.005, 0.014);
      m.shapes = m.shapes.flatMap((S) => { const s = { ...S, runs: S.runs.map((r) => ({ closed: r.closed, p: r.p.map((v) => v * k) })), width: Math.min(S.width * k, 0.2 * high), dash: null }; return S.line ? [{ ...s, rim: true, fill: null, line: edge, width: s.width + 2 * rim }, s] : [s]; });
    }
  }
}

const sizeOf = (s) => { const r = roomOf(s); return Math.max(r.hi[0] - r.lo[0], r.hi[1] - r.lo[1], r.hi[2] - r.lo[2]); }, bears = (y, x) => sizeOf(y) > 1.3 * sizeOf(x) && 2 * thickOf(y) > 0.4 * sizeOf(x);


function drawnOn(x, m, solids, on, of, clear) {
  const twin = (p) => [m * p[0], p[1], p[2]], own = endsOf(x), c = twin(x.shape === 'curve' ? own[own.length >> 1] : x.to ? v3.mix(x.at, x.to, 0.5) : own[0]);
  
  let f = null, near = 1e9; for (const y of solids) for (const q of y.mirror ? [1, -1] : [1]) { const F = formOf(q > 0 ? y : twinOf(y)), e = F.d(c) + (bears(y, x) ? 0 : 1); if (e < near) { near = e; f = F; } } const e = 0.03, g = [0, 1, 2].map((i) => f.d(c.map((v, k) => v + (k === i ? e : 0))) - f.d(c.map((v, k) => v - (k === i ? e : 0)))), gl = Math.hypot(...g) || 1, R = roomOf(f.s, f), d = [0, 1, 2].map((i) => g[i] / gl + (c[i] - (R.lo[i] + R.hi[i]) / 2) / Math.max(0.02, (R.hi[i] - R.lo[i]) / 2)), ax = Math.abs(d[0]), ay = Math.abs(d[1]), az = Math.abs(d[2]);
  const most = Math.max(ax, ay), side = (d[2] > 0 ? d[2] >= 0.4 * most : d[2] > -0.6 && most < 0.6) ? 'front' : az >= 0.4 * most ? 'back' : ax >= ay ? (d[0] > 0 ? 'left' : 'right') : d[1] > 0 ? 'top' : 'front';
  const seen = (p) => ({ front: [p[0], p[1]], back: [-p[0], p[1]], left: [-p[2], p[1]], right: [p[2], p[1]], top: [p[0], -p[2]] })[side], at = seen(c);
  const a = ((({ front: 1, back: -1 }[side] ?? 0) * m * x.turn[2]) * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a), turned = (u, v) => [u * ca - v * sa, u * sa + v * ca], p = []; let line = null, width = 0, closed = true;
  const put = (u, v) => { const n = p.length; if (!n || Math.hypot(p[n - 2] - u, p[n - 1] - v) > 1e-6) p.push(u, v); };
  const round = (hu, hv, r, n) => { for (let q = 0; q < 4; q++) for (let j = 0; j <= n; j++) { const t = ((q + j / n) * Math.PI) / 2, su = q === 0 || q === 3 ? 1 : -1, sv = q < 2 ? 1 : -1; put(...turned(su * (hu - r) + r * Math.cos(t), sv * (hv - r) + r * Math.sin(t))); } if (Math.hypot(p[0] - p.at(-2), p[1] - p.at(-1)) < 1e-6) p.length -= 2; };
  const oval = (half) => { const h = seen(half).map(Math.abs); round(h[0], h[1], Math.min(h[0], h[1]), 5); };
  if (x.shape === 'ball') oval(typeof x.r === 'number' ? [x.r, x.r, x.r] : x.r);
  else if (x.shape === 'box') { const h = seen(x.size).map(Math.abs); round(h[0], h[1], Math.min(Math.max(x.round, 0.001), h[0], h[1]), 3); }
  else if (x.shape === 'ring') { round(x.r, x.r, x.r, 5); line = x.tone; width = 2 * x.thick; }
  else if (x.shape === 'slab') for (const r of x.runs.slice(0, 1)) for (let i = 0; i < r.length; i += 2) put(...turned(m * r[i], r[i + 1]));
  else if (x.shape === 'lathe') { const r = roomOf(x); oval([0, 1, 2].map((i) => (r.hi[i] - r.lo[i]) / 2)); }
  else { for (const q of own) { const u = seen(twin(q)); p.push(u[0] - at[0], u[1] - at[1]); } line = x.tone; width = x.r.reduce((a, v) => a + 2 * v, 0) / x.r.length; closed = false; }
  return { face: true, eye: x.eye, name: of + (x.eye ? ' eye' : ' mouth'), on, side, at: [clamp(at[0], -1, 1), clamp(at[1], -1, 1)], of, clear, shapes: [{ runs: [{ p, closed }], fill: line ? null : x.tone, line, width, dash: null, matter: x.matter }] };
}

function pathRuns(d, at, say) {
  const WORD = /[MmLlHhVvCcSsQqTtAaZz]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g, tk = d.match(WORD) || [], runs = [], isC = (t) => isNaN(t), left = d.replace(WORD, '').replace(/[\s,]+/g, '');
  if (left) say(at, show(left) + ' of the path is not read');
  let i = 0, c = '', last = '', x = 0, y = 0, sx = 0, sy = 0, px = 0, py = 0, run = null, held = false;
  
  const hold = (v) => { if (v < -400 || v > 500) held = true; return clamp(v, -400, 500); }, nu = () => { const v = i < tk.length && !isC(tk[i]) ? +tk[i++] : 0; return Number.isFinite(v) ? hold(v) : 0; };
  const to = (X, Y) => { if (!run) { run = { p: [x, y], closed: false }; runs.push(run); } x = hold(X); y = hold(Y); run.p.push(x, y); };
  
  const flag = () => { if (i >= tk.length || isC(tk[i])) return false; const t = tk[i]; if (/^[01]/.test(t) && t.length > 1 && !/^[01][.eE]/.test(t)) { tk[i] = t.slice(1); return t[0] === '1'; } i++; return +t !== 0; };
  const lead = (own, kin, ox, oy) => (own ? [nu() + ox, nu() + oy] : kin ? [hold(2 * x - px), hold(2 * y - py)] : [x, y]);
  
  const bez = (f, len) => { const k = Math.max(3, Math.ceil(len / 7)), x0 = x, y0 = y; for (let j = 1; j <= k; j++) { const q = f(j / k, x0, y0); to(q[0], q[1]); } };
  while (i < tk.length) {
    if (isC(tk[i])) c = tk[i++]; else if (!c) { i++; continue; }
    const C = c.toUpperCase(), rel = c !== C, ox = rel ? x : 0, oy = rel ? y : 0;
    if (C === 'Z') { if (run) { run.closed = true; x = sx; y = sy; run = null; } c = ''; last = 'Z'; continue; }
    if (i >= tk.length || isC(tk[i])) continue;   
    if (C === 'M') { x = sx = hold(nu() + ox); y = sy = hold(nu() + oy); run = null; c = rel ? 'l' : 'L'; }   
    else if (C === 'L') to(nu() + ox, nu() + oy);
    else if (C === 'H') to(nu() + ox, y);
    else if (C === 'V') to(x, nu() + oy);
    else if (C === 'C' || C === 'S') {
      const [x1, y1] = lead(C === 'C', last === 'C' || last === 'S', ox, oy), x2 = nu() + ox, y2 = nu() + oy, X = nu() + ox, Y = nu() + oy;
      bez((t, x0, y0) => { const u = 1 - t; return [u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * X, u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * Y]; }, Math.hypot(x1 - x, y1 - y) + Math.hypot(x2 - x1, y2 - y1) + Math.hypot(X - x2, Y - y2));
      px = x2; py = y2;
    } else if (C === 'Q' || C === 'T') {
      const [x1, y1] = lead(C === 'Q', last === 'Q' || last === 'T', ox, oy), X = nu() + ox, Y = nu() + oy;
      bez((t, x0, y0) => { const u = 1 - t; return [u * u * x0 + 2 * u * t * x1 + t * t * X, u * u * y0 + 2 * u * t * y1 + t * t * Y]; }, Math.hypot(x1 - x, y1 - y) + Math.hypot(X - x1, Y - y1));
      px = x1; py = y1;
    } else {
      let rx = Math.abs(nu()), ry = Math.abs(nu()); const phi = (nu() * Math.PI) / 180, fa = flag(), fs = flag(), X = nu() + ox, Y = nu() + oy, x0 = x, y0 = y;
      if (rx < 1e-6 || ry < 1e-6 || (x0 === X && y0 === Y)) to(X, Y);
      else {   
        const cp = Math.cos(phi), sp = Math.sin(phi), dx = (x0 - X) / 2, dy = (y0 - Y) / 2, xa = cp * dx + sp * dy, ya = -sp * dx + cp * dy, lam = (xa * xa) / (rx * rx) + (ya * ya) / (ry * ry);
        if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
        const sq = Math.sqrt(Math.max(0, rx * rx * ry * ry - rx * rx * ya * ya - ry * ry * xa * xa) / (rx * rx * ya * ya + ry * ry * xa * xa || 1e-12)) * (fa === fs ? -1 : 1);
        const cxa = (sq * rx * ya) / ry, cya = (-sq * ry * xa) / rx, cx = cp * cxa - sp * cya + (x0 + X) / 2, cy = sp * cxa + cp * cya + (y0 + Y) / 2, a0 = Math.atan2((ya - cya) / ry, (xa - cxa) / rx);
        let da = Math.atan2((-ya - cya) / ry, (-xa - cxa) / rx) - a0; if (fs && da < 0) da += 2 * Math.PI; if (!fs && da > 0) da -= 2 * Math.PI;
        const k = Math.max(Math.ceil((Math.abs(da) * Math.min(900, Math.max(rx, ry))) / 7), Math.ceil(Math.abs(da) / 0.5));   
        for (let j = 1; j <= k; j++) { const a = a0 + (da * j) / k, ex = rx * Math.cos(a), ey = ry * Math.sin(a); if (j === k) to(X, Y); else to(cx + cp * ex - sp * ey, cy + sp * ex + cp * ey); }
      }
    }
    last = C;
  }
  if (held) say(at, 'a number or a point of the path is held to -400 to 500');
  return runs;
}

const fallOf = (sk, bone) => (sk.out?.drop && (bone === 'root' || LIMB.trunk.includes(bone)) ? (sk.out.drop * sk.u) / sk.S[BI[bone]][1] : 0);

export function marksOf(P, sk) { return (sk.out?.drop || sk.sits ? P.marks.map((m) => { const b = MARK_ON[m.on][0], dy = !m.of || m.side === 'top' ? 0 : b === 'head' ? -(sk.sits ?? 0) : fallOf(sk, b); return dy ? { ...m, at: [m.at[0], m.at[1] - dy] } : m; }) : P.marks); }

function spinLine(s, fl) {
  const q = s.spin, mid = s.points ? s.points[s.points.length >> 1] : s.at, ax = (i) => [+(i === 0), +(i === 1), +(i === 2)];
  const p = q.line ? q.line.p : s.to && q.about === undefined ? v3.mix(s.at, s.to, 0.5) : mid, d0 = q.line ? q.line.d : q.about !== undefined ? ax(q.about) : s.to ? v3.sub(s.to, s.at) : s.shape === 'ring' ? by(turnRows(s.turn), [0, 1, 0]) : ax(0), P = fl(p), Q = fl(v3.add(p, d0)), d = v3.norm(v3.sub(Q, P)), lead = [0, 1, 2].find((i) => Math.abs(d[i]) > 0.3), u = d[lead] < 0 ? v3.mul(d, -1) : d, foot = v3.sub(P, v3.mul(u, v3.dot(P, u)));
  return { go: q.go, turns: q.turns, p: foot, d: u, key: [...foot.map((v) => Math.round(v * 400)), ...u.map((v) => Math.round(v * 40)), q.go, q.turns].join(' ') };
}


function sizedBy(s, k) { const z = (v) => (Array.isArray(v) ? v.map(z) : v * k), o = { ...s }; for (const w of ['at', 'round', 'to', 'points', 'r', 'size', 'thick', 'profile', 'runs']) if (s[w] !== undefined) o[w] = z(s[w]); if (s.ridges) o.ridges = { ...s.ridges, deep: s.ridges.deep * k }; if (s.print?.size !== undefined) o.print = { ...s.print, size: s.print.size * k }; return o; }

export const asStored = (P, lacks) => (P.both ? { ...P, also: P.both.filter((a) => a.like === undefined || lacks(a.like)) } : P);
export function carries(P, sk, loose = false) {
  const things = [], flipName = (n) => n.replace(/^(?:left|right)/, (s) => (s === 'left' ? 'right' : 'left'));
  for (const a of P.also) {
    
    if (loose ? !a.fx && !a.over : a.fx && !FXSOLID[a.fx]) continue;
    let [bone, origin] = ANCHORS[a.on] || [a.on, J0[BI[a.on]]]; const dy = a.join === 'skin' ? 0 : fallOf(sk, bone); if (dy) origin = [origin[0], origin[1] - dy, origin[2]];
    const build = (b, org, flip) => {
      const shapes = [], n = BONES[b], side = n[0] === 'l' ? 1 : -1, k = /^(left|right)/.test(n) && !/Leg$|Foot$/.test(n) ? side * A45 : 0, c = k ? A45 : 1, hand = /Hand$/.test(n), g = hand && gripped(P, side, a, sk), sz = g?.k ?? 1, f = hand && !g && onFinger(a.shapes); if (f) b = BI[n.slice(0, -4) + f.bone];
      for (const s of sz === 1 ? a.shapes : a.shapes.map((x) => sizedBy(x, sz))) for (const m of s.mirror && !flip ? [1, -1] : [flip ? -1 : 1]) {
        const fl = (p0) => { const q = [m * p0[0], p0[1], p0[2]], p = g ? v3.add(by(g.R, q), g.at) : f ? [q[0] + side * f.by[0], q[1] + f.by[1], q[2] + f.by[2]] : q; return [org[0] + c * p[0] - k * p[1], org[1] + k * p[0] + c * p[1], org[2] + p[2]]; }, t0 = [s.turn[0], m * s.turn[1], m * s.turn[2]], t1 = g ? turned(g.R, t0) : t0, turn = [t1[0], t1[1], t1[2] + Math.sign(k) * 45];
        const is = { ...s, m, turn, ...(s.shape === 'curve' ? { points: s.points.map(fl) } : { at: fl(s.at), ...(s.to && { to: fl(s.to) }) }) }; if (s.spin) is.spin = spinLine(s, fl); shapes.push(is);
      }
      
      const turning = shapes.filter((s) => s.spin), parts = new Map([[null, shapes.filter((s) => !s.spin)]]); for (const s of turning) { const at = s.spin.key; parts.has(at) ? parts.get(at).push(s) : parts.set(at, [s]); }
      for (const [spin, shapes] of parts) { if (a.blend >= 0.03 && shapes.length > 1) joined(shapes, a.blend);
      const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
      (() => { for (const s of shapes) { if (s.carve) continue; const r = roomOf(s), e = spare(a); for (let q = 0; q < 8; q++) { const w = place(sk, b, [0, 1, 2].map((i) => (q >> i & 1 ? r.hi : r.lo)[i])); for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], w[i] - e); hi[i] = Math.max(hi[i], w[i] + e); } } } })();
      
      if (!shapes.length) for (const q of [...(a.straps ?? []).flatMap((s) => s.way ?? [s.from, [s.over * 0.1, 1.48, -0.1]]), ...(a.rings ?? []).flatMap((s) => (s.line ? s.line.map((p) => p ?? s.from) : [org]))]) { const w = place(sk, b, q); for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], w[i]); hi[i] = Math.max(hi[i], w[i]); } }
      if (hi[0] >= lo[0]) things.push({ a: flip ? { ...a, on: flipName(a.on) } : a, b, shapes, org, box: [lo, hi], name: a.name + (flip ? ' (right)' : ''), ...(g && { fist: true }), ...(spin !== null && { spin: shapes[0].spin }) }); }
    };
    build(BI[bone], origin);
    if (a.mirror && /^(left|right)/.test(a.on)) { const ob = flipName(bone), org = (ANCHORS[flipName(a.on)] || [0, J0[BI[ob]]])[1]; build(BI[ob], org, true); }
  }
  
  const lines = []; for (const t of things) if (t.spin) { if (!lines.includes(t.spin.key)) lines.push(t.spin.key); t.spin.slot = lines.indexOf(t.spin.key); }
  return things;
}


export function stoodFor(P, sk, things) { return (['trunk', 'arms', 'legs', 'head'].every((h) => P.hide.includes(h) && !P.within?.includes(h)) ? [] : things.filter((t) => t.shapes.length > 0 && t.a.join !== 'skin' && P.hide.some((h) => !P.within?.includes(h) && LIMB[h].some((b) => BI[b] === t.b) && Math.max(t.box[1][0] - t.box[0][0], t.box[1][1] - t.box[0][1]) > (h === 'trunk' ? 0.25 : h === 'head' ? STD.head / 2 : 0.05) * sk.u))); }

const limbless = (PART, hide) => !!PART.limb && (hide.includes(PART.leg ? 'legs' : 'arms') || (PART.limb === 'Foot' && hide.includes('feet')));

export function unplated(P, w, stands) {
  const PART = PLATE[w.on], hide = P.hide;
  if (PART.leg && P.wear.slice(0, P.wear.indexOf(w)).some((g) => (g.kind === 'skirt' || (g.kind === 'top' && g.hem < 0.86)) && g.hem < PART.y[1] - 0.04)) return "a skirt or a long top worn before it hangs over that part";
  const has = PART.limb ? !limbless(PART, hide) : !hide.includes('trunk') || stands.some((t) => LIMB.trunk.includes(BONES[t.b]));
  return has ? null : "they have not that part";
}
export function bytesOf(text) { const t = typeof text === 'string' ? text : JSON.stringify(text); let n = 0; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); n += c < 128 ? 1 : c < 2048 ? 2 : c >= 0xd800 && c < 0xdc00 ? (i++, 4) : 3; } return n; }

const GIVES = { metal: [0, 0], stone: [0, 0], glass: [0, 0], wood: [1, 0], plastic: [1, 1], bone: [1, 3], leather: [3, 2], denim: [3, 2], skin: [4, 2], fur: [4, 2], hair: [4, 2], knit: [5, 3], cloth: [5, 3], paper: [5, 2], moss: [5, 2], rubber: [6, 2], glow: [6, 3], slime: [7, 3] };
export function giveBits(P) { const g = GIVES[P.skin?.matter] || GIVES.skin, B = P.body || {}, top = clamp(Math.round(((+B.head || 1) / (+B.torso || 1) - 0.7) / 0.13), 0, 7), thin = clamp(Math.round(3 * clamp(((+B.legs || 1) / (+B.bulk || 1) - 1.15) / 0.55)), 0, 3); return (g[0] << 7) | (g[1] << 10) | (top << 12) | (thin << 15); }


export const FACE = ['eyeX', 'eyeY', 'eyeSize', 'eyeWide', 'eyeTilt', 'lid', 'eyeShape', 'lash', 'iris', 'browHigh', 'browTilt', 'browThick', 'mouthY', 'mouthWide', 'curve', 'open', 'blush', 'lips', 'browTone', 'bits', 'freckles', 'mouthTone', 'skinTone', 'nose', 'browArch', 'liner', 'wing', 'shade', 'shadeTone', 'pupil', 'inner', 'other', 'ball', 'inside', 'hairTone', 'beardTone', 'lined', 'hers', 'worn0', 'worn1', 'worn2', 'worn3', 'over', 'lens', 'own', 'brow0', 'brow1', 'brow2', 'brow3', 'brow4', 'brow5', 'brow6', 'brow7', 'brow8', 'headX', 'headY', 'headZ', 'headS', 'elbow', 'knee', 'bloom'];

export const FACEROW = `f32[${FACE.length}]`;

export const FI = numbered(FACE), FACE_WORN = FI.worn0, FACE_BIT = { white: 1, glow: 2, slit: 4, teeth: 8, face: 16, grown: 32, cat: 64 }, EYE = numbered(EYE_SHAPES);

export const noseOf = (H) => 0.6 + 0.5 * H.nose, EAR_Y = -0.012;   

export const hatLine = (P) => (P.face ? eyesAt(P)[1] : EAR_Y) + 0.045;
export const eyesAt = (P) => [0.044 * P.face.eyes.apart * P.head.wide * (P.face.eyes.count < 2 ? 0 : 1), -0.012 + 0.012 * P.face.eyes.high];


export function mouthOf(P) {
  const m = P.face.mouth, c = P.skin.tone, y = Math.max(...c) / 255, f = 0.62 + 0.28 * y;
  return m.tone ?? (m.lips > 0.4 ? mix8(c, [186, 92, 84], 0.4) : y < 0.22 ? [1.4 * c[0] + 8, 1.34 * c[1] + 8, 1.28 * c[2] + 8] : [f * c[0], 0.85 * f * c[1], 0.83 * f * c[2]]);
}
export const mouthAt = (P) => [-0.062 * P.head.long, 0.012 + 0.022 * (P.face?.mouth.wide ?? 0.5)];

const HELDS = new WeakMap(); headLike.held = (raw) => HELDS.get(raw) ?? HELDS.set(raw, mayBeChild(raw)).get(raw); Object.defineProperty(headLike, 'kins', { get: () => SPECIES, set(value) { Object.defineProperty(headLike, 'kins', { value, writable: true }); }, configurable: true });
export function headMarked(P) { if (held(P) || !(P.face?.paint.length || P.skin.over.some((c) => COVERMARK[COVERS[c.kind]] && c.bits & 262145))) return null; const w = headLike(P.raw ?? {}); return (speciesOf(P.raw ?? {}) >= 0 && facedOf(w).at) || (w && Object.hasOwn(WORDS, w) && WORDS[w].eyes) || null; }

const ownEars = (t, as) => { const w = !mayBeChild(t) && headLike(as); return w && Object.hasOwn(WORDS, w) && WORDS[w].ear; };

function greyed(base, age, part) { return age > 36 ? mix8(base, [176, 174, 170], part * Math.min(0.9, (age - 36) / 28)).map(Math.round) : base; }

function headRow(put, L, o, far) { const [x, y] = o.at, [w, h] = o.eye, [wide, my, up] = o.mouth ?? [0, far, 0]; put({ eyeY: y * L, eyeWide: clamp(w / h, 0.8, 1.5), mouthY: my * L, curve: clamp(up / 0.014) }); return [x, 0.75 * (w + h), Math.min(0.06, wide)]; }

const herBrow = (c) => { const lo = Math.min(...c), grey = lo / Math.max(...c, 1), k = 0.45 + (0.35 * lo * grey) / 255, g = k * (1 - 0.16 * (1 - grey)); return [c[0] * k, c[1] * g, c[2] * g].map(Math.round); };

export const tintedLens = (P) => P.face?.glasses?.clear === 1 && !P.beast && (P.skin.matter === 'skin' || P.skin.matter === 'bone');

export function faceBlock(P) {
  const F = P.face, H = P.head, face = new Float32Array(FI.headX), B = FACE_BIT, hid = P.hide.includes('head'), faced = !hid && facedOf(headLike(P.raw ?? P)), kin = faced && speciesOf(P.raw ?? P) >= 0 ? faced : null, own = !kin && faced, put = (o) => { for (const k in o) face[FI[k]] = o[k]; }, L = H.long;
  
  if (own) {
    const e = bound(P.raw?.face?.eyes?.size, 1, 0.3, 2.5) - 1, grown = 1 + (e > 0 ? e / (1 + 0.55 * e) : e), across = bound(P.raw?.head?.wide, 1, 0.6, 1.6);
    const [x, size, wide] = headRow(put, L, own, 9), iris = pack8(rgb8(own.iris, '#141216'));
    put({ eyeX: x * L * across, eyeSize: size * L * grown, eyeShape: own.hollow ? EYE.dot : EYE.round, iris, browHigh: -1, mouthWide: wide * L, browTone: pack8(shade8(P.skin.tone, 0.4)), bits: (own.hollow ? 0 : B.white) + B.grown + B.face, mouthTone: pack8([44, 30, 32]), skinTone: pack8(P.skin.tone), shadeTone: pack8(P.skin.tone), inner: -1, other: -1, ball: own.hollow ? iris : -1, inside: -1 });
  } else if (F && (P.beast !== 2 || kin) && !hid) {
    const e = F.eyes,  rests = (k, bit, far) => (held(P) || P.raw?.face?.brows?.[k] !== undefined ? 0 : far * (((hashOf(selfOf(P)) >>> bit) & 31) / 15.5 - 1)),
      hairTone = P.hair?.tone ?? shade8(P.skin.tone, 0.4),  bt = F.brows?.tone || (surely(P) && F.kind === 'woman' && !P.hers?.own ? herBrow : (c) => shade8(c, 0.85 - (P.hers?.own ? 0.4 * P.hers.much : 0)))(surely(P) && !kin && !(P.hair && P.raw?.hair?.tone !== undefined) ? greyed(P.hair ? rgb8(HAIRTONE) : hairTone, F.age, 0.75) : hairTone), [eyeX, eyeY] = eyesAt(P);
    put({ eyeX, eyeY, eyeSize: 0.0165 * e.size, eyeWide: e.wide, eyeTilt: e.tilt * 0.3, lid: e.lid, eyeShape: EYE[e.shape], lash: e.lash,
      iris: pack8(e.iris), browHigh: F.brows ? 0.026 + 0.008 * F.brows.high + 0.0165 * (e.size - 1) + 0.003 * +young(P) : -1,  browTilt: F.brows ? (F.brows.tilt + rests('tilt', 16, 0.15)) * 0.35 - 0.08 * +young(P) : 0, browThick: F.brows ? 0.0032 + 0.0034 * (F.brows.thick + rests('thick', 22, 0.12)) : 0,
      mouthY: mouthAt(P)[0], mouthWide: mouthAt(P)[1], curve: F.mouth.curve, open: F.mouth.open,
      blush: F.blush, lips: F.mouth.lips, browTone: pack8(young(P) ? mix8(bt, P.skin.tone, 0.14) : bt),  bits: (e.white ? B.white : 0) + (e.glow ? B.glow : 0) + (e.slit || e.pupil === 'slit' ? B.slit : 0) + (F.mouth.teeth ? B.teeth : 0) + (F.mouth.shape ? B.cat : 0) + B.grown + B.face + 128 * (MATTER[P.skin.matter] ?? 0),
      freckles: F.freckles, mouthTone: pack8(mouthOf(P)), skinTone: pack8(P.skin.tone), nose: H.nose > 0.02 ? noseOf(H) : 0,
      browArch: F.brows ? F.brows.arch + rests('arch', 27, 0.3) : 0, liner: F.makeup.liner, wing: F.makeup.wing, shade: F.makeup.shade, shadeTone: pack8(F.makeup.tone || shade8(mix8(P.skin.tone, [96, 48, 40], 0.5), 0.75)),
      pupil: e.pupil ? PUPILS.indexOf(e.pupil) : e.slit ? 1 : 0, inner: e.inner ? pack8(e.inner) : -1, other: e.other ? pack8(e.other) : -1, lined: F.lined ?? 0, hers: P.hers?.much ?? 0, ball: e.ball ? pack8(e.ball) : !e.white && surely(P) ? pack8(e.iris) : -1, inside: held(P) ? -2 : F.mouth.inside ? pack8(F.mouth.inside) : -1,  lens: tintedLens(P) ? pack8(F.glasses.lens) || 1 : 0 });
    if (F.own) { put({ own: F.own }); if (F.brows) browsOf(F.own, F.brows).forEach((v, i) => { face[FI.brow0 + i] = v; }); }
  }
  if (kin && F) { const [x, size, wide] = headRow(put, L, kin, -9); put({ eyeX: x * H.wide, eyeSize: size * F.eyes.size, mouthWide: wide, ...(P.fell && { skinTone: pack8(P.fell) }) }); }
  
  { const hair = P.hair?.tone ?? P.beard?.tone ?? [0, 0, 0], other = P.hair?.other,  scalp = other && other[0] + other[1] + other[2] < hair[0] + hair[1] + hair[2] ? other : hair,  W9 = P.hair && !held(P) ? wordAt(words9.hairWord(P, P.raw ?? {})) : null, thin = W9 && !W9.fade && !W9.mean ? mix8(scalp, Array(3).fill(0.3 * scalp[0] + 0.59 * scalp[1] + 0.11 * scalp[2]), 0.5).map(Math.round) : scalp; put({ hairTone: pack8(thin), beardTone: pack8(P.beard?.tone ?? hair) }); }
  const eyes9 = headMarked(P); if (eyes9 && !kin) { face[FI.eyeX] = eyes9[0]; face[FI.eyeY] = eyes9[1]; }
  return face;
}


function inHand(a) { if (!aThing(a)) return false; const on = a.on ?? (wordAt(a.like)?.kind === "held" && "rightHand"); if (on !== "leftHand" && on !== "rightHand") return false; if (typeof a.like === "string") return true; let far = 0; for (const s of a.shapes ?? [a]) for (const q of [s.at, s.to, ...(s.points ?? [])]) if (Array.isArray(q)) { const r = Math.max(0, ...[].concat(s.r ?? 0, s.size ?? 0).map(Number).filter((x) => x > 0)); far = Math.max(far, Math.hypot(...q.map(Number)) + r); } return far > 0.075; }
export function emptyHanded(text) { if (text[0] !== "{" || !/(left|right)Hand|"like"/.test(text)) return text; try { const t = JSON.parse(text); if (!Array.isArray(t.also) || listOf(t.hide).includes("hands")) return text; const also = t.also.filter((a) => !inHand(a)); return also.length === t.also.length ? text : JSON.stringify({ ...t, also }); } catch { return text; } }

const SHARES = [0.12, 0.08, 0.3, 0.12, 0.1, 0.2, 0.04, 0.04];
export function shares(t, of = SHARES.map((w, i) => i)) { const sum = of.reduce((a, i) => a + SHARES[i], 0); return [0, 1, 2].map((k) => of.reduce((a, i) => a + (SHARES[i] / sum) * (t[i][k] / 255) ** 2.2, 0)); }

const FARS = new WeakMap();
export function farTone(P, w, panel = false) { let t = FARS.get(w); if (t === undefined) { const told = P.told?.[P.wear.indexOf(w)], made = told && told.tone === undefined && !held(P) && wordAt(garmentOf(told)), base = made?.mean ? rgb8(made.mean) : w.tone, kind = w.print ? PRINT[w.print.kind] : 0, k = kind > 0 ? printFar(kind) : 0; const far = (b) => (k > 0 ? b.map((v, e) => 255 * ((1 - k) * (v / 255) ** 2.2 + k * (w.print.tone[e] / 255) ** 2.2) ** (1 / 2.2)) : b); t = [far(base), w.panel && far(w.panel.tone)]; FARS.set(w, t); } return (panel && t[1]) || t[0]; }

export const GLANCE = { long: 1, skirt: 2, hat: 4, legs: 8, arms: 16, head: 32, footless: 64 };

export const headOf = (sk) => place(sk, BI.head, STD.headCentre), standsAt = (sk, b, p) => (sk.stance ? posedAt(sk.stance, sk, b, p) : p);

export const asDressed = (who) => (who.sk.stance ? { ...who, headC: headOf(who.sk) } : who);
export function jointRows(sk) { const J = sk.stance?.J ?? sk.J, rows = new Float32Array(NB * 4); for (let b = 0; b < NB; b++) { rows[b * 4] = J[b][0]; rows[b * 4 + 1] = J[b][1]; rows[b * 4 + 2] = J[b][2]; rows[b * 4 + 3] = 1; } return rows; }

export const LEG = { UpperLeg: 0.079, LowerLeg: 0.05, Foot: 0.042 };



const stoodTone = (stands) => { let most = 0, tone = null; for (const t of stands) if (BONES[t.b] === 'head') for (const x of t.shapes) { const big = x.carve ? 0 : sizeOf(x); if (big > most) { most = big; tone = x.tone; } } return tone; };
export function figure(P, G) {
  const B = P.body, sk = bodyOf(P, G), things = carries(P, sk), stands = stoodFor(P, sk, things);
  const still = (so, why) => [...new Set(things.filter(so).map((t) => t.shapes[0].spinAt))].map((at) => `${at}.spin: ${why}`);
  const unread = P.unread.concat(P.wear.flatMap((w, i) => { const why = w.kind === 'plate' && unplated(P, w, stands); return why ? `${whence(w, `wear[${i}]`)}: the plate on ${w.on} is not laid: ${why}` : []; }), still((t) => t.spin?.slot >= SPINS, 'a person has no more than eight lines that turn: this one stands still'), still((t) => t.spin?.slot < SPINS && (t.a.clear > 0 || t.shapes.some((s) => s.clear > 0.04)), 'what is seen through stands as it is: no part of it turns'));
  const joints = jointRows(sk);
  
  
  const th = B.thighs - PLAIN.body.thighs, thick = { UpperLeg: 1 + 0.5 * th + 0.12 * B.muscle, LowerLeg: 1 + 0.18 * th, Foot: 1 }; for (const n of SIDED) for (const b in LEG) joints[BI[n + b] * 4 + 3] = LEG[b] * thick[b] * sk.S[BI[n + b]][0];
  const headC = standsAt(sk, BI.head, headOf(sk));
  const s = P.skin.tone,  t9 = P.skin.tail?.tone, PLATE_AS = { chest: 'top', thighs: 'legs', feet: 'shoes' }, wear = (k) => P.wear.findLast((w) => (w.kind === k && !w.under) || (w.kind === 'plate' && PLATE_AS[w.on] === k)), lain = (k) => P.wear.find((w) => w.kind === k && w.under), top = wear('top') ?? lain('top'), skirt = wear('skirt'), shoes = wear('shoes'), gloves = wear('gloves');
  
  const tops = P.wear.filter(outer('top')), last = (so) => tops.findLast(so) ?? (top && so(top) ? top : undefined), to = (w) => w?.ends ?? w?.hem, gown = last((w) => to(w) < 0.8), suit = last((w) => w.leg), low = last((w) => to(w) < 0.3 || w.leg?.to < 0.42), arms = last((w) => w.sleeve > 0), pants = P.wear.findLast(outer('legs'));
  const  said = wordsWorn(P).find(([, w]) => wordAt(w)?.far), as = said && saidAs(said[0], wordAt(said[1])), hat = said ? { tone: as[0] } : P.also.find((a) => wornHat(a, a.shapes)), legs = wear('legs') ?? (skirt || gown || suit ? undefined : lain('legs')), is = P.hide.includes('trunk') && stands.find((t) => LIMB.trunk.includes(BONES[t.b])), own = is ? is.shapes.find((x) => !x.carve).tone : s, hair = P.hair && !P.hide.includes('head') ? P.hair.tone : hat?.tone ?? s;
  const far = (w) => w && farTone(P, w), bottom = far(skirt ?? legs ?? gown ?? suit) ?? t9 ?? own, leg = to(pants) < 0.42 ? far(pants) : to(legs) < 0.42 ? far(legs) : far(low ?? wear('socks')) ?? t9 ?? s;
  const glance = { hand: far(gloves) ?? null, tones: [s, hair, far(top) ?? own, far(arms ?? gloves) ?? s, bottom, leg, far(shoes) ?? t9 ?? s, hat?.tone ?? hair],
    bits: (P.hair?.falls > 0.3 && P.hair.tie === 'none' ? GLANCE.long : 0) | (skirt || gown ? GLANCE.skirt : 0) | (hat ? GLANCE.hat : 0) | (P.hide.includes('legs') ? 0 : GLANCE.legs) | (P.hide.includes('arms') ? 0 : GLANCE.arms) | (P.hide.includes('head') && !hat ? 0 : GLANCE.head) | (P.hide.includes('feet') && !P.hide.includes('legs') && !footed(sk, things) ? GLANCE.footless : 0) | giveBits(P),  mask: P.hide.includes('head') && !hat ? stoodTone(stands) : null,  worn: said ? { far: wornBack(said[0]) && headLike(P.raw ?? P) === null ? wordAt(said[1]).far.map((v, i, l) => (i < 2 || (i - 2) % 4 < 2 ? v : 2.5 - l[i % 4 ? i - 1 : i + 1])) : wordAt(said[1]).far, size: said[0].size ?? 1, matter: as[1] } : null };
  const hull0 = sk.S[BI.leftUpperArm][0] * (1 + (0.02 * Math.max(0, B.hips - PLAIN.body.hips) + 0.022 * Math.max(0, th) + 0.018 * B.belly + 0.008 * B.muscle) / 0.086);
  
  const girth = sk.out ? Math.max(...sk.out.wide.map((w) => (w[1] + w[2]) / 2)) / (0.17 * sk.u) : 0, hull1 = sk.out ? Math.max(hull0, clamp(1 + 2 * (girth - 1), hull0, 3.4)) : hull0;
  
  
  let brim = 0;
  if (!sk.stance) for (const { b, box } of things) if (b === BI.head && box[0][1] > sk.J[BI.leftUpperArm][1]) {
    const extra = Math.max(-box[0][0], box[1][0]) - Math.abs(sk.J[BI.leftUpperArm][0]);
    if (extra > 0) {
      const x = extra + 0.04 * sk.u;
      brim = Math.max(brim, x / Math.hypot(x, box[0][1] - sk.J[BI.leftUpperArm][1]));
    }
  }
  return { sk, how: G, brim, things, stands, joints, headC, headS: sk.S[BI.head][0], face: faceBlock(P), glance, unread, u: sk.u, carry: carryOf(P, sk), hull: [0, hull1, sk.S[BI.chest][2], 0] };   
}

;$run.rule=2;$module("avatar/person.library.js",$m,{});
