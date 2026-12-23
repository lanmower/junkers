import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./rests.js";$run.rule=3;
import { BI, BONES, NB, held, place as placed, standsAt } from "./person.js";
import { PUTS, foldsOf, stoodAt, rides, stoodBy, waistOf } from "./stances.js";
import { toeOf } from "./plans.js";
import * as folding from "./folding.js";
import { FOLDS, WINGS, wingsOf } from "./folding.js";
import { CHAINS, EACH, LOCKS, RIGGED, SOFTS, boxed, hangsOn, softBits, softJoint, softOf } from "./soft.js";
import { HALF } from "./halves.js";
import { armsOf, deepOf, hangsOf as hemsOf, jointsOf, lapOf, numbersOf, shutOf, sleevesOf } from "./hangs.js";
import * as rigged from "./rigged.js";
import { TOES, toesAt } from "./toes.js";
import { HUNGAT, swaysOf } from "./swaying.js";
import { closedOn } from "./grasp.js";
import { STANCE, bodyOf, posed } from "./drawn.js";
import { fatOf, gripsOf, hangsOf, wideAt } from "./hold.js";

import * as hold from "./hold.js";
import { beardLines, drawnOut, locksOn, wornLines } from "./locks.js";
import { hairWord } from "./words.js";
import * as words9 from "./words.js";
import { headWorn } from "./species.js";
import { wornOf } from "./worn.js";

const SWAYS = rigged.SWAYS ?? rigged.RIGGED;

function linesOf(P, sk) {
  const raw = P.raw ?? {}; if (P.hide.includes("head") || headWorn(raw)) return [];  const word = P.hair ? words9.braidOf?.(P, raw) ?? hairWord(P, raw) : null, made = word ? locksOn(P, word) : null;
  return [...(made ? wornLines(P, P.hair.long !== 1 ? drawnOut(made, P.hair.long, sk).out : made, word) : []), ...(beardLines(P) ?? [])];
}

export function chainRest(P, sk) {
  const all = linesOf(P, sk), out = [];
  for (let c = 0; c < LOCKS * EACH; c++) { const l = all[Math.floor(c / EACH)]; out.push(l ? placed(sk, BI.head, l[c % EACH].slice(0, 3), 1) : null);  }
  return out.concat(jointsOf(P, sk));
}

export function rests(P, who) {
  const at = new Float32Array(RIGGED * 3), J = who.joints, sk = who.sk; for (let i = 0; i < BONES.length; i++) boxed(J, i * 4, at, i * 3); SOFTS.forEach((s, i) => boxed(sk.stance ? toeOf(sk, i) : softJoint(sk, s), 0, at, (BONES.length + i) * 3)); HALF.forEach((h) => boxed(J, h.of * 4, at, h.bone * 3));
  if (TOES > 0) for (const e of [0, 1]) boxed(sk.stance ? sk.stance.J[BI.leftFoot + 3 * e] : toesAt((i) => J.subarray(i * 4, i * 4 + 3), e), 0, at, (TOES + e) * 3);
  if (rigged.THIGHS != null) for (const e of [0, 1]) boxed(rigged.thighAt((i) => J.subarray(i * 4, i * 4 + 3), e), 0, at, (rigged.THIGHS + e) * 3);
  chainRest(P, sk).forEach((p, i) => { if (p) boxed(standsAt(sk, hangsOn(CHAINS + i), p), 0, at, (CHAINS + i) * 3); else boxed(J, (i < LOCKS * EACH ? BI.head : BI.hips) * 4, at, (CHAINS + i) * 3); });
  
  const word = wings(P) ?? "bat wings", hinges = folding.hingesOf?.(P, word) ?? [FOLDS[word].at, FOLDS[word].to]; for (let b = 0; b < 4; b++) { const [x, y, z] = hinges[b % 2]; boxed(standsAt(sk, BI.chest, placed(sk, BI.chest, [b < 2 ? x : -x, y, z])), 0, at, (WINGS + b) * 3); }
  
  for (let b = WINGS + 4; b < SWAYS; b++) boxed(J, BI.hips * 4, at, b * 3);
  HUNGAT.forEach((p, i) => { const on = hangsOn(SWAYS + i); if (p) boxed(standsAt(sk, on, placed(sk, on, p)), 0, at, (SWAYS + i) * 3); else boxed(J, on * 4, at, (SWAYS + i) * 3); });
  return at;
}
const wings = (P) => (held(P) ? null : wingsOf(P, RIGGED)), WING = { "feather wings": 3, "bat wings": 5 };



export function hangs(P, who) {
  const { left, right, bow } = hangsOf(P, who), c = Math.cos(bow), s = Math.sin(bow), o = new Float32Array(who.sk.stance ? 6 : 6 + 7 * NB); [left, right].forEach(([x, y, z], k) => { const up = y * c - z * s, ahead = y * s + z * c, l = Math.hypot(x, up, ahead); o[k * 3] = x / l; o[k * 3 + 1] = up / l; o[k * 3 + 2] = -ahead / l; });
  if (!who.sk.stance) { const w = bodyOf(P, who), { P: at, Q } = posed(w, STANCE(w).v); for (let b = 0; b < NB; b++) { const i = 6 + 7 * b, [x, y, z, r] = Q[b]; boxed(at[b], 0, o, i); o[i + 3] = -x; o[i + 4] = y; o[i + 5] = -z; o[i + 6] = r; } }
  return o;
}

const together = (P) => { const on = held(P) ? [] : P.wear.filter((w) => w.kind === "legs" || w.leg || (w.kind === "socks" && w.top > 0.8)); return on.length > 0 && on.every((w) => w.swims || w.fabric === "swim" || (w.leg?.cut && w.leg.cut !== "boy")); };


const overThigh = (P) => { const { hem } = hemsOf(P); if (!hem || hem.vent === undefined || hem.y1 >= 0.8) return 0; const beside = (y) => hem.wide((hem.y0 - y) / (hem.y0 - hem.y1), Math.PI / 2); return Math.min(0.9, Math.max(0, 0.28 + (beside(0.8) - beside(0.95)) / 0.15)); };
export function moves(P, who) { const o = new Float32Array(64); o.set(stoodBy(P, who)); const inset = waistOf(who.sk, wideAt(P, who.sk, 0.4)), stands = Math.abs(o[0]) > 1,  laid = Math.abs(o[0]) > 3 ? stoodAt((2 * o[2]) % 1, foldsOf(P, who.carry, inset), o[0]).laid : []; if (stands) o[0] = rides(P, who.carry, inset, o[0]); o.set([(P.move.machine ? 4 : 0) + (who.sk.out ? 8 : 0) + softBits(softOf(P, who.sk)), who.hull[1], 0,  who.glance.bits + (laid.some((l) => l?.place === PUTS.thigh) ? overThigh(P) : stands || held(P) ? 0 : Math.min(0.99, Math.max(0, 0.5 + inset)))], 4); o.set(who.carry, 8); if (laid.some(Boolean) && hold.aheadOf) o[19] = hold.aheadOf(P, who.sk, who.carry, laid, deepOf);  gripsOf(P, who.sk).forEach((g, e) => { if (g === null && !(who.carry[13 + e] < 0)) return; const c = closedOn(g ?? hold.foreOf(P, 1 - 2 * e)); o.set(c, 38 + 9 * e); if (e === 0) o[6] = c[0]; }); o[56] = fatOf(P); o.set(numbersOf(P, who.sk), 20);  const worn = wornOf(P); if (worn > 0) o[31] = o[31] > 0 ? 1 + worn : -worn; o[32] = linesOf(P, who.sk).length === 0 ? 2 : 3; const arms = sleevesOf(P); o[33] = (arms ? 3 : 2) + 4 * swaysOf(P) + (arms?.lined ? 64 : 0) + (arms?.cloaked ? 128 : 0); o[58] = WING[wings(P)] ?? 2; o.set(lapOf(P, who.sk,  o[1] === 0 && !P.move.machine), 34); o[57] = shutOf(P) || -(o[0] > 0 && together(P)); o.set(armsOf(P, who.sk), 59); o[61] = who.carry[13] ?? 0; o[62] = who.carry[14] ?? 0; o[63] = who.carry[15] ?? 0; return o; }

;$run.rule=2;$module("avatar/rests.js",$m,{});
