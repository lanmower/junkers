import{drop as $drop,module as $module}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./drawn.js";$run.rule=3;

"no things";
import { C, HAND, FOOT, NH, NF, HL, HR, FL, FR, NC, PLACES, WAVED, SHAPES } from "./says.js";
import * as hold9 from "./hold.js";
import { fatOf, gripsOf, hangsOf, wideAt } from "./hold.js";
import { HANGS, clamp, heavyOf, mix, smooth, v3 } from "./person.js";
import { avatarEase } from "./ease.js";
import { avatarFoot, avatarLists } from "./leans.js";
import { PUTS, HERO, broadOf, avatarHerFoot, avatarHerLists, between, foldsOf, heroEase, heroLists, stoodAt, stoodBy, waistOf, wayOf } from "./stances.js";
import { avatarHerHeel, leantBy } from "./herleans.js";
import { BLADED } from "./bladed.js";
import { hung } from "./fall.js";
import { deepOf, hangsOf as fallsOf } from "./hangs.js";
import { lifted, stands, steps } from "./steps.js";
import { RESTS, restsOf } from "./hung.js";
import { avatarLolls } from "./lolls.js";
import { avatarLifts } from "./lifts.js";
import { avatarLevel } from "./leveled.js";
import { FINGERS, boneOf, turnsOf } from "./hand.js";
import { handElbow, handHang, handTurn } from "../hands/arm.js";
import { about as qax, qmul, qrot, quat } from "../lib/turn.mjs";
const HIPS = 1, SPINE = 2, CHEST = 3, NECK = 4, HEAD = 5, TAU = Math.PI * 2, A45 = Math.SQRT1_2, D = Math.PI / 180;

const { add, sub, mul, dot, len, norm, cross } = v3, mixv = v3.mix, across = (v, n) => sub(v, mul(n, dot(v, n)));
const hill = (a, b, c, x) => smooth(a, b, x) * (1 - smooth(b, c, x));
export { qax, qmul, qrot };
export const qinv = (q) => [-q[0], -q[1], -q[2], q[3]], X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1];
const turned = (x, y, z) => qmul(qmul(qax(Y, y), qax(Z, z)), qax(X, x)), twisted = (x, y, z) => qmul(qmul(qax(X, x), qax(Z, z)), qax(Y, y));

const limbQ = (s, way, thumb) => { const t = norm(across(thumb, way)), c = cross(way, t), d = [s * A45, -A45, 0], e = [-A45, -s * A45, 0]; 
  return quat(way.map((w, r) => d.map((v, k) => w * v + t[r] * Z[k] + c[r] * e[k]))); };
const aimedQ = (d, f) => { const y = mul(d, -1), z = norm(across(f, d)); return quat(cross(y, z).map((x, r) => [x, y[r], z[r]])); };

const legLong = (J) => len(sub(J[12], J[13])) + len(sub(J[13], J[14]));

export function sized(J, o) {
  const d = (a, b) => len(sub(J[a], J[b])), a1 = d(6, 7), a2 = d(7, 8);
  return { ...o, J, leg: legLong(J), a1, a2, arm: a1 + a2, hipY: J[1][1], torso: (J[4][1] - J[1][1]) / 0.49 };
}

const nodOf = (v) => { const least = -0.6 - Math.min(0, v[C.bow] + v[C.hpitch]), d = v[C.nod] - least - 0.15; return d > 0 ? v[C.nod] : least + 0.15 * Math.exp(d / 0.15); };

const shrugs = (w, v, s) => mul([-0.012 * s, 0.045, 0.012], v[C.shrug] * w.torso);

function trunk(w, v) {
  const J = w.J, L = w.leg, q0 = turned(v[C.pitch], v[C.yaw], v[C.roll]), tall = 1 + v[C.tall], fat = 1 / Math.sqrt(tall);
  const pelvis = J[HIPS], P = {}, Q = {}, off = (a, b) => { const o = sub(J[b], J[a]); return [o[0] * fat, o[1] * tall, o[2] * fat]; };
  
  const bends = w.solid ? 0 : 1, whole = w.solid ? 0.7 : 0;
  Q[HIPS] = qmul(q0, turned(v[C.hpitch] + whole * v[C.bow], v[C.hyaw] + whole * v[C.twist], v[C.hroll] + whole * v[C.side])); 
  P[HIPS] = add(add(pelvis, mul([v[C.rx], v[C.ry], v[C.rz]], L)), qrot(q0, add(mul([v[C.hx], v[C.hy] * tall, v[C.hz]], L), [0, v[C.tall] * w.leg, 0])));
  Q[SPINE] = qmul(Q[HIPS], twisted(0.45 * bends * v[C.bow], 0.45 * bends * v[C.twist], 0.45 * bends * v[C.side])); P[SPINE] = add(P[HIPS], qrot(Q[HIPS], off(HIPS, SPINE)));
  Q[CHEST] = qmul(Q[SPINE], twisted(0.55 * bends * v[C.bow], 0.55 * bends * v[C.twist], 0.55 * bends * v[C.side])); P[CHEST] = add(P[SPINE], qrot(Q[SPINE], off(SPINE, CHEST)));
  const nod = nodOf(v); Q[NECK] = qmul(Q[CHEST], turned(0.4 * nod, 0.4 * v[C.turn], 0.4 * v[C.tip])); P[NECK] = add(P[CHEST], qrot(Q[CHEST], off(CHEST, NECK)));
  Q[HEAD] = qmul(Q[NECK], turned(0.6 * nod, 0.6 * v[C.turn], 0.6 * v[C.tip])); P[HEAD] = add(P[NECK], qrot(Q[NECK], off(NECK, HEAD)));
  const sh = (s, b) => add(P[CHEST], qrot(Q[CHEST], add(off(CHEST, b), shrugs(w, v, s))));
  P[6] = sh(1, 6); P[9] = sh(-1, 9);
  return { P, Q, q0, root: (p) => add(add(pelvis, mul([v[C.rx], v[C.ry], v[C.rz]], L)), qrot(q0, sub(p, pelvis))) };
}

const HEADS = { chin: [0.012, -0.03, 0.118], cheek: [0.09, 0.012, 0.072], mouth: [0.0, 0.0, 0.132], nose: [0.0, 0.05, 0.138], eyes: [0.035, 0.068, 0.13], brow: [0.075, 0.125, 0.11], temple: [0.112, 0.095, 0.05], ear: [0.122, 0.07, 0.0], crown: [0.035, 0.21, 0.0], nape: [0.025, -0.01, -0.105] };
function placeOn(w, T, kind, s, v) {
  const J = w.J, H = w.HS, at = (b, p) => add(T.P[b], qrot(T.Q[b], sub(p, J[b]))), wide = (y) => w.wide(y, s), round = (h, x, out) => { const [bw, bd] = wide(h), q = s * Math.min(0.75 * bw, x + 0.8 * Math.max(0, bw - 0.185)); return [q, h, bd * Math.cbrt(1 - Math.abs(q && q / bw) ** 3) + out];  }, y = (std) => (std >= 0.93 ? J[HIPS][1] + (std - 0.93) * w.torso : (J[HIPS][1] * std) / 0.93), skin = Math.max(0.018, w.thick);
  if (HEADS[kind]) { const p = HEADS[kind]; return add(T.P[HEAD], qrot(T.Q[HEAD], [s * p[0] * H, p[1] * H, p[2] * H])); }
  if (kind === "neck") return at(NECK, [s * 0.03, J[NECK][1] + 0.02, 0.07]);
  if (kind === "hip") { const h = y(0.985);  return at(HIPS, [s * (w.presses(h, s)[0] + 0.008 + 0.05 * Math.max(0, w.fat - 0.2)), h, 0.01]); }
  
  if (kind === "hers") { const { on, at: [out, up, ahead] } = w.laid[s > 0 ? 0 : 1]; return at(on > 1 ? CHEST : HIPS, [s * (Math.abs(J[6][0]) + out * w.arm), J[6][1] + up * w.arm, J[6][2] + ahead * w.arm]); }
  if (kind === "armpit") { const h = y(1.23); return at(CHEST, round(h, 0.11, 0.025)); }
  if (kind === "belly") { const h = y(1.05); return at(SPINE, round(h, 0.05, skin)); }
  
  if (kind === "clasped") { const h = y(s > 0 ? 1.0 : 1.008); return at(SPINE, round(h, 0.014, s > 0 ? 0.03 : 0.03 + 0.032 * w.hs)); }
  if (kind === "chest") { const h = y(1.24); return at(CHEST, round(h, 0.06, skin)); }
  if (kind === "heart") { const h = y(1.25); return at(CHEST, [0.045, h, wide(h)[1] + skin]); }
  if (kind === "pray") { const h = y(1.24); return at(CHEST, [s * 0.016, h, wide(h)[1] + 0.12]); }
  
  if (kind === "met") { const h = y(s > 0 ? 1.17 : 1.185); return at(CHEST, [s * 0.012, h, wide(h)[1] + 0.2]); }
  
  if (kind === "crossed") { const h = y(s > 0 ? 1.15 : 1.2), t = Math.max(0.028, w.thick), x = Math.abs(J[6][0]); return at(CHEST, [-s * (s > 0 ? 0.5 : 0.62) * x, h, Math.max(wide(h)[1], wide(h - w.thick)[1]) + (s > 0 ? 0.55 : 2.5) * t]); }
  if (kind === "hug") { const h = y(1.3); return at(CHEST, [-s * (Math.abs(J[6][0]) + 0.0), h - (s > 0 ? 0.0 : 0.05), 0.085 + (s > 0 ? 0.03 : 0)]); }
  if (kind === "shoulder") return at(CHEST, [-s * Math.abs(J[6][0]) * 0.95, J[6][1] + 0.045, 0.05]);
  if (kind === "elbow") { const h = J[6][1] - w.a1 * 0.86; return at(CHEST, [-s * (Math.abs(J[6][0]) - 0.01), h, Math.max(0.075, wide(h)[1] + (s > 0 ? 0.06 : 0.02))]); }
  if (kind === "behind") { const h = y(1.04); return at(SPINE, [s * 0.02, h, 0.04 - wide(h)[1]]); }
  if (kind === "back") { const h = y(1.02); return at(SPINE, [s * 0.06, h, -wide(h)[1] - skin]); }
  const knee = legAt(w, T, v, s).K, hip = legAt(w, T, v, s).H, fw = qrot(T.q0, [0, 0, 1]);
  if (kind === "thigh") return add(mixv(hip, knee, 0.45), add(mul(fw, 0.05), qrot(T.q0, [s * 0.055, 0, 0])));
  if (kind === "knee") return add(knee, mul(fw, 0.06));
  return T.root([s * 0.14, 0.03, 0.34]);
}

function legAt(w, T, v, s) {
  const J = w.J, f = s > 0 ? FL : FR, hb = s > 0 ? 12 : 15, o = mul(sub(J[hb], J[HIPS]), 1), H = add(T.P[HIPS], qrot(T.Q[HIPS], o)), r = J[hb + 2];
  const A = T.root([r[0] + s * v[f + FOOT.out] * w.leg, r[1] + v[f + FOOT.up] * w.leg, r[2] + v[f + FOOT.ahead] * w.leg]);
  const tall = 1 + v[C.tall], l1 = len(sub(J[hb + 1], J[hb])) * tall, l2 = len(sub(J[hb + 2], J[hb + 1])) * tall, d = sub(A, H), l = clamp(len(d), Math.abs(l1 - l2) + 0.02, (l1 + l2) * 0.999), ax = norm(d), aa = (l1 * l1 - l2 * l2 + l * l) / (2 * l), hh = Math.sqrt(Math.max(l1 * l1 - aa * aa, 0));
  const yaw = v[f + FOOT.yaw] * 0.8, fw = qrot(qmul(T.q0, qax(Y, yaw)), [0, 0, 1]), pole = norm(across(add(fw, mul(qrot(T.q0, [s, 0, 0]), 0.08)), ax));
  return { H, K: add(add(H, mul(ax, aa)), mul(pole, hh)), A: add(H, mul(ax, l)), to: A, pole, f };
}


const skirted = (P) => { const { hem } = fallsOf(P); return hem !== null ? hem.vent === null && hem.gap === 0 : P.wear.some((w) => hung(w) && !(w.open > 0)); };


export function bodyOf(P, who) { const S = who.sk.S, c = who.carry, style = stoodBy(P, who), own = (2 * style[2]) % 1, presses = wideAt(P, who.sk, 0.4), way = wayOf(style[0]), stands = Math.abs(style[0]), inset = way > 0 ? waistOf(who.sk, presses) : 0, hers = way > 0 ? stoodAt(own, foldsOf(P, c, inset), style[0]) : null, leans = hers?.leans, ahead9 = !hers ? 0 :  hold9.aheadOf ? hold9.aheadOf(P, who.sk, c, hers.laid, deepOf) : c[11], grown = style[1], heavy = heavyOf(P), arms = style[3], she = clamp(style[0]), he = Math.max(-style[0], 0),  { left, right } = hangsOf(P, who);
  const grips = gripsOf(P, who.sk); return sized(who.sk.J, { eases: hers ? heroEase(avatarEase(arms, heavy), way * arms, stands).map((v, i) => v + way * arms * [0, -hers.back, hers.back, hers.dip][i]) : avatarEase(arms, heavy), tips: hers ? way * arms * hers.tip : 0,  laid: [1, -1].map((s) => { const l = c[s > 0 ? 3 : 7] < 1 ? hers?.laid[(s > 0) === style[2] < 0.5 ? 0 : 1] : null, [broad, over] = broadOf(l?.place ?? 0, who.sk); return l ? { ...l, ...(l.place === PUTS.waist ? { way: [broad * l.way[0], l.way[1], l.way[2]], thumb: [broad * l.thumb[0], l.thumb[1], l.thumb[2]] } : null), at: l.place < 3 || l.place === PUTS.belt ? [l.at[0] - inset, l.at[1], l.at[2]] : l.place < PUTS.under ? [l.at[0] + c[9], l.at[1], l.at[2] * ahead9] : l.place !== PUTS.hair ? [l.at[0] * (l.at[0] < 0 ? broad : 1), l.at[1], l.at[2] * ahead9 + over] : l.at } : null; }), side: style[2] < 0.5 ? 1 : -1, sways: 0.15 + 0.6 * she, skirt: skirted(P), steps: [1, 0].map((on) => (hers ? between(avatarFoot(arms, on, she, he, own), avatarHerFoot(arms, on, hers.turn, ...hers.feet[1 - on]).map((x, i) => x + (i === 2 ? arms * (1 - on) * leans[3] : 0)), way) : avatarFoot(arms, on, she, he, own))), heel: hers ? arms * avatarHerHeel(way * leans[3]) : 0, apart: 0.027 * arms,  reach: 1 - 0.004 * arms, lists: hers ? between(avatarLists(arms, heavy, she, he), leantBy(heroLists(avatarHerLists(arms, heavy, hers.turn), arms, stands), leans, arms), way) : avatarLists(arms, heavy, she, he), wads: Math.max(smooth(0.24, 0.42, (who.sk.J[12][0] - who.sk.J[15][0]) / legLong(who.sk.J)), 0.6 * heavy), rests: [1, 0].map((on) => restsOf(arms * (1 - 0.5 * heavy), style[0] > 2 ? HERO.fingers : avatarLolls((2 * style[2]) % 1, on, she, he))), lolls: arms, soon: 1 - 0.2 * arms, hs: S[8][0], HS: S[5][0], wide: wideAt(P, who.sk), presses, holds: [c[3] >= 1, c[7] >= 1],  level: [c[3], c[7]].map(avatarLevel),  frees: grown > 0,  big: grips.map((g, e) => (c[13 + e] < 0 ? 2 : g !== null && Math.max(-g.lo[0], g.hi[0], -g.lo[1], g.hi[1], -g.lo[2]) > 0.3)),  bars: grips.map((g) => g !== null && (g.kind === "as" || g.hi[1] > 0.3)),  fore: [0, 8, 16].map((b) => ((-1 - Math.min(c[13], c[14])) >> b & 255) * 0.005 - 0.64), brim: who.brim, fat: fatOf(P), solid: !!who.sk.out, bulk: who.sk.out ? 1 : grown * smooth(0.2, 0.32, c[9]), thick: grown * (c[12] ?? 0), clears: [c[8], c[9], c[10], c[11]], hang: { left, right } }); }
function drawn(w, beats, stance) {
  const out = []; let state = { v: stance.v.slice(), hands: { ...stance.hands }, grips: { ...stance.grips } };
  for (const b of beats) {
    const v = b.rest ? stance.v.slice() : state.v.slice(), hands = b.rest ? { ...stance.hands } : { ...state.hands }, grips = b.rest ? { ...stance.grips } : { ...state.grips };
    const legs = b.leap || b.flip || b.go || b.spin || ["hy", "yaw", "ry", "bow"].some((k) => b.set[k] !== undefined) || Object.keys(b.feet.left).length || Object.keys(b.feet.right).length;
    if (legs && !b.fall) { v[C.pitch] = 0; v[C.roll] = 0; if (v[C.ry] < 0) v[C.ry] = 0; }
    if (b.set.hy !== undefined || b.leap || b.go) { for (const f of [FL, FR]) for (let i = 0; i < NF; i++) v[f + i] = stance.v[f + i]; if (b.set.hy === undefined) v[C.hy] = stance.v[C.hy]; }
    for (const k in b.set) if (C[k] !== undefined) v[C[k]] = b.set[k]; if (b.set.twist !== undefined) v[C.twist] += bladeOf(w); if (b.set.turn !== undefined) v[C.turn] -= bladeOf(w);
    
    if (b.settle) { const a = w.side * b.settle * Math.min(1, 3 * (1 - w.lists[0])), off = w.side > 0 ? FR : FL; v[C.hx] = stance.v[C.hx] + 0.05 * a; v[C.hroll] = stance.v[C.hroll] + 0.06 * a; v[C.side] = (b.set.side ?? stance.v[C.side]) - 0.1 * a; v[off + FOOT.toes] = Math.max(v[off + FOOT.toes], 0.4 * Math.abs(a)); }
    
    if (b.sink !== undefined && b.set.hy === undefined && v[C.hy] > -0.3) v[C.hy] = stance.v[C.hy] + b.sink;
    for (const [s, f] of [["left", FL], ["right", FR]]) for (const k in b.feet[s]) v[f + FOOT[k]] = b.feet[s][k];
    if (b.go) { v[C.rx] = clamp(v[C.rx] + b.go.x * b.go.steps, -1.1, 1.1); v[C.rz] = clamp(v[C.rz] + b.go.z * b.go.steps, -1.1, 1.1); }
    if (b.fall) { const a = Math.abs(b.fall) === 1; v[C.pitch] = a ? b.fall * 1.5 : 0; v[C.roll] = a ? 0 : -Math.sign(b.fall) * 1.5; v[C.ry] = -(w.hipY - 0.13) / w.leg; v[C.hy] = 0; v[C.bow] = 0; for (const s of ["left", "right"]) if (!b.hands[s]) b.hands[s] = { place: "wide", amt: 0.9 }; }
    for (const s of ["left", "right"]) { if (b.hands[s]) { hands[s] = { ...b.hands[s], waves: hands[s].waves && hands[s].place === b.hands[s].place }; $drop(grips, s); } if (b.grips[s]) grips[s] = b.grips[s]; }
    const low = (s) => ["knee", "floor", "thigh"].includes(hands[s].place) ? hands[s].place : null, l = low("left") ?? low("right");
    if (l && b.set.bow === undefined && v[C.hy] > -0.6) { if (l === "knee") { v[C.bow] = Math.max(v[C.bow], 0.75); v[C.hy] = Math.min(v[C.hy], -0.14); } if (l === "floor") { v[C.bow] = Math.max(v[C.bow], 1.25); v[C.hy] = Math.min(v[C.hy], -0.36); v[C.hz] = -0.12; } }
    
    for (const o of b.osc) if (o.kind === "wave" || o.kind === "clap") for (const s of o.hands) hands[s] = { ...hands[s], [o.kind + "s"]: true };
    lays(w, v, hands, grips); joins(w, v);
    out.push({ v, b, waves: [!!hands.left.waves, !!hands.right.waves] }); state = { v, hands, grips };
  }
  return out;
}



const bladeOf = (w) => BLADED * [0, -1, 1][1 + w.big.indexOf(2)], bladed = ([o, y, z]) => { const c = Math.cos(BLADED), t = Math.sin(BLADED); return [o * c - z * t, y, o * t + z * c]; };

function joins(w, v) {
  const o = w.big.indexOf(2), [s, b, h] = o ? [1, 6, HL] : [-1, 9, HR], [x, y, z] = w.fore, a = s * A45; if (o < 0) return;
  for (let k = 0; k < 4; k++) {
    const { P, Q } = posed(w, v, 24), d = sub(add(P[b + 2], qrot(Q[b + 2], [A45 * x - a * y, a * x + A45 * y, z])), P[15 - b]), past = len(d) - 0.94 * w.arm - 0.05 * w.hs; if (past < 0) return;
    const l = qrot(qinv(Q[CHEST]), mul(d, past / len(d) / w.arm)); v[h] -= s * l[0]; v[h + 1] -= l[1]; v[h + 2] -= l[2];
  }
}
function lays(w, v, hands, grips) {
  const T = trunk(w, v);
  for (const [name, s, h] of [["left", 1, HL], ["right", -1, HR]]) {
    const said = hands[name] ?? { place: "down", amt: 1 }, P = said.laid ?? PLACES[said.place], up = said.waves && P.on === undefined ? WAVED[said.place] ?? WAVED.wide : null, of = grips[name], g = up !== null && (of === undefined || of === SHAPES.open || of === SHAPES.spread) ? SHAPES.loose : of ?? P.grip ?? (P.at || P.on ? RESTS : w.rests[s === w.side ? 0 : 1]), e = s > 0 ? 0 : 1, two = !P.on && w.big[1 - e] === 2,  ahead = said.place === "ahead" && w.holds[e]; const faces = two ? bladed([-1, 0, 0]) : ahead ? [-1, 0, 0] : g === SHAPES.thumb ? SHAPES.side : up !== null ? SHAPES.ahead : (said.claps ? SHAPES.side : P.faces) ?? [-1, 0, 0], level = P.at || P.on ? -1 : w.level[e]; let at, pole;
    if (P.on) {
      const c = placeOn(w, T, P.on[0], s, v), S = T.P[s > 0 ? 6 : 9], iq = qinv(T.Q[CHEST]); let wrist = c;
      pole = P.pole;
      for (let k = 0; k < 16; k++) { const l = qrot(iq, sub(wrist, S)), dir = norm([s * l[0], l[1], l[2]]); if (k === 8 && pole && w.thick > 0) pole = outside(w, [s * l[0], l[1], l[2]], pole); const E = elbow(w, [s * l[0], l[1], l[2]], pole ?? handHang(...dir, 1))[0], Ew = add(S, qrot(T.Q[CHEST], [s * E[0], E[1], E[2]])); const F = norm(sub(wrist, Ew)), n = norm(qrot(T.Q[CHEST], [s * faces[0], faces[1], faces[2]])), b = clamp((P.flex ?? 0) * D + handTurn(...F, ...across(Y, F), ...n, s, 0)[1], -1.3, 1.3), to = norm(across(n, F)); wrist = mixv(wrist, sub(c, mul(add(mul(F, Math.cos(b)), mul(to, Math.sin(b))), (P.tip ?? 0.06) * w.hs)), 0.4); }
      const l = mul(qrot(iq, sub(wrist, S)), 1 / w.arm); at = [s * l[0], l[1], l[2]];
    } else if (up !== null) { at = up.at; pole = up.pole; }
    else { const hung = w.hang[name]; at = P.at ?? hung; pole = P.pole; if (P.at && two) { const a = Math.abs(w.J[6][0]) / w.arm; at = sub(bladed([0.3 * (a + at[0]), 0.8 * at[1], clamp(at[2], 0.5, 0.7)]), [a, 0, 0]); } if (P.at && said.amt !== 1 && said.place !== "stop" && said.place !== "offer") at = mixv(hung, at, clamp(said.amt, 0.45, 1.15)); if (said.claps) at = [0.03 - Math.abs(w.J[6][0]) / w.arm, at[1], at[2]]; }
    
    const L = mul(at, w.arm), falls = handHang(...norm(at), 1), pn = norm(pole ?? (P.on || (!P.at && level < 0) ? falls : elbow(w, L, falls, faces)[1])), F = norm(sub(L, elbow(w, L, pn)[0])), to = g === SHAPES.point && !P.on ? norm(across(faces, F)) : faces;
     if (!P.on) at = add(at, avatarLifts(...at, ...pn)); v[h] = at[0]; v[h + 1] = at[1]; v[h + 2] = at[2]; v[h + 3] = pn[0]; v[h + 4] = pn[1]; v[h + 5] = pn[2]; (g.length < 6 ? [g[0], g[1], g[2], g[2], g[2], 0] : g).forEach((x, i) => { v[h + HAND.thumb + i] = x; }); v[h + HAND.flex] = (P.flex ?? 0) * D;  v[h + HAND.wag] = ahead && w.bars[e] ? 0.9 : level < 0 ? 0 : level + Math.asin(qrot(T.Q[CHEST], [s * F[0], F[1], F[2]])[1]); v[h + HAND.fx] = to[0]; v[h + HAND.fy] = to[1]; v[h + HAND.fz] = to[2];
  }
}

function outside(w, l, pole) {
  const [x0, y0, z0] = w.J[6], ax = norm(l), top = Math.max(l[1], elbow(w, l, pole)[0][1]), within = (p) => { const E = elbow(w, l, p)[0]; if (E[1] > top + 1e-6) return 9; let in9 = 0; for (const q of [mul(E, 0.75), E, mixv(E, l, 0.4)]) { const [a, b] = w.wide(y0 + q[1], 1); in9 += Math.max(0, 1 - Math.hypot((Math.abs(x0) + q[0]) / a, (z0 + q[2]) / b)); } return in9; };
  let best = pole, least = within(pole); for (let d = 5; least > 0 && d <= 90; d += 5) for (const a of [d, -d]) { const p = qrot(qax(ax, a * D), pole), is = within(p); if (is < least - 1e-3) { least = is; best = p; } } return best;
}

function elbow(w, l, falls, n = null) {
  const l0 = len(l), d = clamp(l0, 0.14 * w.arm, 0.995 * w.arm), ax = mul(l, 1 / (l0 || 1)), aa = (w.a1 * w.a1 - w.a2 * w.a2 + d * d) / (2 * d), hh = Math.sqrt(Math.max(w.a1 * w.a1 - aa * aa, 0)), h = norm(across(falls, ax));
  const pole = n ? qrot(qax(ax, handElbow(...ax, ...h, aa, hh, d - aa, ...norm(n))), h) : h; return [add(mul(ax, aa), mul(pole, hh)), pole];
}


const PARTS = { root: [3.0, 0.8, 0.6, 0], hips: [3.0, 0.62, 0.4, 0], trunk: [3.1, 0.55, 0.2, 0.03], head: [3.4, 0.5, 0.1, 0.07], hand: [4.2, 0.55, 0.3, 0.05], grip: [6, 0.8, 0.5, 0.06], feet: [5, 0.9, 1, 0] };
const partOf = new Array(NC); for (let i = 0; i < NC; i++) partOf[i] = i <= C.roll ? "root" : i <= C.hroll ? "hips" : i <= C.side ? "trunk" : i <= C.tip ? "head" : i < HL ? "trunk" : i < FL ? ((i - HL) % NH < 6 ? "hand" : "grip") : "feet";


export const STANCE = (w, level = false) => {
  const v = new Float64Array(NC), q = w.side, [on, off] = w.steps, [much, hips, shoulders, turn] = w.lists; [C.hz, C.hpitch, C.bow, C.nod].forEach((c, i) => { v[c] = w.eases[i]; });
  for (const [s, f] of [[1, FL], [-1, FR]]) { const g = s === q ? on : off; v[f + FOOT.out] = w.apart + g[0]; v[f + FOOT.ahead] = g[1]; v[f + FOOT.yaw] = s * g[2]; v[f + FOOT.toes] = s === q ? 0 : w.heel; v[f + FOOT.up] = 0.14 * Math.sin(v[f + FOOT.toes]); }
  v[C.hx] = q * Math.min(0.14, much * (1 - 0.4 * w.wads) * (Math.abs(w.J[14][0]) / w.leg + w.apart + on[0])); v[C.hroll] = q * much * hips; v[C.side] = q * much * (shoulders - hips); v[C.tip] = q * (much * (0.04 - shoulders) + w.tips); v[C.hyaw] = q * turn; v[C.twist] = -0.45 * q * turn; v[C.turn] = -0.55 * q * turn; if (level) for (const c of [C.hpitch, C.hroll, C.hyaw, C.side, C.tip, C.twist, C.turn]) v[c] = 0; v[C.twist] += bladeOf(w); v[C.turn] -= bladeOf(w);
  const T = trunk(w, v); let low = 0; for (const s of [1, -1]) { const { H, to } = legAt(w, T, v, s); low = Math.max(low, H[1] - to[1] - Math.sqrt(Math.max((w.reach * w.leg) ** 2 - (H[0] - to[0]) ** 2 - (H[2] - to[2]) ** 2, 0))); } v[C.hy] = -low / w.leg;
  const  rests = (l) => ({ place: "down", amt: 1, ...(l && { laid: { on: ["hers"], tip: 0, pole: [1, 0.2 - 0.3 * (l.on - 1), -0.1], faces: norm(cross(l.way, l.thumb)), grip: l.grip } }) }), st = { v, hands: { left: rests(w.laid[0]), right: rests(w.laid[1]) }, grips: {} }; lays(w, v, st.hands, st.grips); return st;
};

function arc(A, B, u, folds, falls) {
  const ra = len(A), rb = len(B), a = norm(A), b = norm(B), c = dot(a, b), sl = (p, q, t) => { const k = clamp(dot(p, q), -1, 1), th = Math.acos(k); if (th < 1e-3) return p; const s = Math.sin(th); return s < 1e-3 ? norm(mixv(p, q, t)) : add(mul(p, Math.sin((1 - t) * th) / s), mul(q, Math.sin(t * th) / s)); };
  const far = smooth(0.2, -0.7, c), d0 = sl(a, b, u); let d = d0; if (far > 0) { const M = norm([0.62, 0.0, 0.78]), q = norm(sl(sl(a, M, u), sl(M, b, u), u)); d = norm(mixv(d0, q, far)); }
  
  const p = mul(d, mix(ra, rb, u) * (1 - folds * Math.sin(Math.PI * u))); if (falls) p[0] = Math.max(p[0], mix(A[0], 0.3, smooth(0, 0.45, u)) * (1 - smooth(0.6, 1, u)) + B[0] * smooth(0.6, 1, u));
  
  else if (A[1] < -0.6 && B[1] > A[1] + 0.25 && B[0] < A[0]) p[0] = Math.max(p[0], A[0] + 0.12 * Math.sin(Math.PI * u) + (B[0] - A[0]) * smooth(0.45, 1, u)); return p;
}


export const KEYS = 96, keysIn = (seconds) => Math.max(KEYS, Math.round(20 * seconds));

export const ENDS = 0.85;
const TICKS = { f: 5, z: 1, r: 1, late: 0, go: 0.35, tick: 1 };
export function takes(act, w, machine, stance, o = {}) {
  const W = machine ? TICKS : {}, beats = act.beats, ds = drawn(w, beats, stance);
  const T = [0]; for (const d of ds) T.push(T[T.length - 1] + d.b.s); const total = T[T.length - 1] + ENDS, keys = keysIn(total), n = keys + 1, sub = Math.max(2, Math.ceil(total / keys / (1 / 90))), dt = total / keys / sub;
  const restV = stance.v, seq = [{ v: restV, t: -9, b: null }, ...ds.map((d, i) => ({ ...d, t: T[i] })), { v: restV, t: T[T.length - 1], b: { s: ENDS, osc: [], quick: 0 } }];
  const y = Float64Array.from(restV), yd = new Float64Array(NC), xp = Float64Array.from(restV), shown = new Float64Array(NC), all = new Float64Array(NC * n), asked = new Float64Array(NC);
  
  const goOf = (k) => { const b = seq[k].b; if (!b) return 0.2; let g = clamp(0.5 * b.s, 0.07, 0.3) * (W.go ?? 1); if (b.slow) g = 0.85 * b.s; if (b.quick) g = 0.06; if (b.fall) g = 0.42; if (k === seq.length - 1) g = 0.7; if (seq[k - 1]?.waves?.includes(true) && !seq[k].waves?.includes(true)) g = Math.max(g, 0.48); return Math.min(g, b.s); };
  const at = (t, i0, i1, late, put) => { let k = 0; while (k + 1 < seq.length && seq[k + 1].t <= t - late) k++; if (k === 0) { for (let i = i0; i < i1; i++) put[i] = seq[0].v[i]; return; } const s = clamp((t - late - seq[k].t) / goOf(k)), u = W.tick ? s : smooth(0, 1, seq[k].b?.slow ? s ** w.soon : s), A = seq[k - 1].v, B = seq[k].v; for (let i = i0; i < i1; i++) put[i] = mix(A[i], B[i], u);
    for (const h of [HL, HR]) if (i0 <= h && i1 > h && u > 0 && u < 1) { const of = (S) => [S[h], S[h + 1], S[h + 2]], q = h === HL ? 0 : 1, falls = k === seq.length - 1 && B[h + 1] < -0.6, p = arc(of(A), of(B), u, !!seq[k].waves?.[q] !== !!seq[k - 1].waves?.[q] || (falls && A[h + 1] - B[h + 1] > 0.35) ? 0.35 : 0, falls); put[h] = p[0]; put[h + 1] = p[1]; put[h + 2] = p[2]; } };
  const L = W.late ?? 1, groups = [[0, C.hx, PARTS.root], [C.hx, C.bow, PARTS.hips], [C.bow, C.nod, PARTS.trunk], [C.nod, C.wide, PARTS.head], [C.wide, HL, PARTS.trunk], [HL, HL + 6, PARTS.hand], [HL + 6, HR, PARTS.grip], [HR, HR + 6, PARTS.hand], [HR + 6, FL, PARTS.grip], [FL, FR, PARTS.feet, w.side > 0], [FR, NC, PARTS.feet, w.side < 0]].filter(([i0]) => i0 < HL || (o.keys ?? 31) & (i0 < HR ? 8 : i0 < FL ? 16 : 1)).map(([i0, i1, p, bears]) => {
    const f = p[0] * (W.f ?? 1), z = p === PARTS.root || p === PARTS.feet ? p[1] : p[1] * (W.z ?? 1), r = p === PARTS.hand || p === PARTS.trunk || p === PARTS.hips ? (W.r !== undefined ? W.r : p[2]) : p[2], k1 = z / (Math.PI * f), k2 = 1 / (TAU * f) ** 2;  return [i0, i1, (bears ? 0.15 : p[3]) * L, k1, Math.max(k2, (dt * dt) / 2 + (dt * k1) / 2, dt * k1), (r * z) / (TAU * f)]; });
  let key = 0, step = 0;
  
  const J = w.J, was = [null, null], each = total / keys, footing = (v, t, slips) => {
    let k = 0; while (k + 1 < seq.length && seq[k + 1].t <= t) k++; const A = seq[Math.max(0, k - 1)].v, B = seq[k], b = B.b, along = !b || b.leap || b.flip || b.fall || b.go?.slide || Math.abs(v[C.pitch]) + Math.abs(v[C.roll]) > 0.3, yaw = y[C.yaw], L = w.leg;
    [[1, FL, 14], [-1, FR, 17]].forEach(([s, f, j], i) => {
      const rx = J[j][0] - J[HIPS][0], rz = J[j][2] - J[HIPS][2]; let px = rx + s * v[f + FOOT.out] * L, pz = rz + v[f + FOOT.ahead] * L;
      if (!along) { const [x, z, a] = stands(A, B.v, t - B.t, b.s, s), c = Math.cos(a - yaw), n = Math.sin(a - yaw), dx = (x - v[C.rx]) * L, dz = (z - v[C.rz]) * L, cy = Math.cos(yaw), sy = Math.sin(yaw); [px, pz] = [c * px + n * pz + cy * dx - sy * dz, c * pz - n * px + sy * dx + cy * dz]; v[f + FOOT.out] = (s * (px - rx)) / L; v[f + FOOT.ahead] = (pz - rz) / L; v[f + FOOT.yaw] += a - yaw; }
      const c = Math.cos(v[C.yaw]), n = Math.sin(v[C.yaw]), at = [v[C.rx] + (c * px + n * pz) / L, v[C.rz] + (c * pz - n * px) / L], had = was[i]; was[i] = at; if (along || had === null || slips[i] || v[C.hy] < -0.45) return;
      const up = lifted(Math.hypot(at[0] - had[0], at[1] - had[1]) / each); v[f + FOOT.up] = Math.max(v[f + FOOT.up], up); v[f + FOOT.toes] = Math.max(v[f + FOOT.toes], 3 * up);
    });
  };
  return {
    seconds: total, first: ds.length ? goOf(1) : 0, keys, n, all, way: W,
    run(some) {
      for (const to = Math.min(n, key + some); key < to; step++) {
        const t = step * dt;
        for (const [i0, i1, late, k1, k2s, k3] of groups) { at(t, i0, i1, late, asked); for (let i = i0; i < i1; i++) { const x = asked[i], xd = (x - xp[i]) / dt; xp[i] = x; y[i] += dt * yd[i]; yd[i] += (dt * (x + k3 * xd - y[i] - k1 * yd[i])) / k2s; } }
        if (step % sub === 0) { shown.set(y); footing(shown, t, adds(w, shown, t, seq, W, total, act.groove)); all.set(shown, key * NC); key++; }
      }
      return key >= n;
    },
    v: (k) => all.subarray(k * NC, (k + 1) * NC),
  };
}

function adds(w, v, t, seq, W, total, groove) {
  let slips = [false, false]; const trods = (way, e) => { if (e > 0) slips = steps(v, way, W.tick ? Math.floor(t * 8) / 8 : t, e, w); };
  let k = 0; while (k + 1 < seq.length && seq[k + 1].t <= t) k++;
  
  if (!W.tick) { const e = smooth(0, 0.3, t) * (1 - smooth(total - 0.4, total, t)), b = Math.sin(TAU * 0.45 * t), c = Math.sin(TAU * 0.31 * t + 1); v[C.shrug] += 0.06 * e * b; v[C.bow] -= 0.012 * e * b; v[C.nod] += 0.015 * e * Math.sin(TAU * 0.45 * t - 0.9); v[C.hx] += 0.012 * e * c; v[C.tip] += 0.02 * e * c; for (const h of [HL, HR]) { v[h + 1] += 0.012 * e * b; v[h + 2] += 0.008 * e * c; } }
  const wSpeed = W.f !== undefined && W.f < 1 ? mix(1, W.f, 0.6) : W.f > 1 && W.f < 3 ? mix(1, W.f, 0.35) : 1;
  
  if (groove && k > 0 && k < seq.length - 1 && !seq[k].b.osc.some((o) => o.kind === "steps") && !seq[k].b.spin && !seq[k].b.leap) trods("beat", smooth(0, 0.25, t - seq[k].t) * (1 - smooth(seq[k].b.s - 0.15, seq[k].b.s, t - seq[k].t)));
  for (let j = Math.max(1, k - 1); j <= k; j++) {
    const B = seq[j], b = B.b; if (!b) continue; const u = t - B.t, S = b.s;
    for (const o of b.osc ?? []) {
      const a = o.amt ?? 1; let rate = (o.rate ?? 2) * (b.quick ? 1.35 : b.slow ? 0.6 : 1) * wSpeed; if (!isNaN(o.count) && o.count > 0) rate = clamp(o.count / Math.max(0.2, S - 0.1), 0.4, 7); else rate = Math.max(1, Math.round(rate * S)) / S;
      const soft = o.kind === "wave", env = smooth(0, Math.min(soft ? 0.4 : 0.14, 0.3 * S), u) * (1 - smooth(S - (soft ? 0.25 : 0.08), S + 0.1, u)); if (env <= 0) continue;
      const ph = TAU * rate * u, sn = W.tick ? Math.sign(Math.sin(ph)) * Math.min(1, Math.abs(Math.sin(ph)) * 3) : Math.sin(ph), cs = Math.cos(ph), e = env * a;
      const hs = (f) => (o.hands ?? []).forEach((s, i) => f(s === "left" ? HL : HR, s === "left" ? 1 : -1, o.turns && i === 1 ? Math.sin(ph + Math.PI) : sn, o.turns && i === 1 ? Math.cos(ph + Math.PI) : cs));
      
      if (o.kind === "steps") { const on = (i) => seq[i]?.b?.osc.some((p) => p.kind === "steps" && p.way === o.way); trods(o.way, (on(j - 1) ? 1 : smooth(0, 0.22, u)) * (on(j + 1) ? +(u < S) : 1 - smooth(S - 0.02, S + 0.2, u))); continue; }
      
      if (o.kind === "wave") hs((h, s, q, c) => { const m = o.small ?? 1, L = [v[h] * w.arm, v[h + 1] * w.arm, v[h + 2] * w.arm], [E] = elbow(w, L, [v[h + 3], v[h + 4], v[h + 5]]), f = qrot(qax(Z, -0.44 * m * e * q), sub(L, E)), pn = norm(E); for (let i = 0; i < 3; i++) { v[h + i] = (E[i] + f[i]) / w.arm; v[h + 3 + i] = pn[i]; } if (!W.tick) v[h + HAND.wag] -= 0.14 * m * e * c; v[C.twist] -= s * 0.05 * m * e; v[C.side] -= s * 0.02 * m * e * Math.sin(ph - 0.7); v[C.tip] += s * 0.02 * m * e * Math.sin(ph - 1.2); });
      
      else if (o.kind === "clap") hs((h, s) => { const p = e * Math.abs(Math.sin(ph / 2)); v[h] += (s > 0 ? 0.13 : 0.22) * p; if (s < 0) v[h + 1] += 0.05 * p; });
      else if (o.kind === "pump") hs((h, s, q, c) => { v[h + 1] += 0.17 * e * q; v[h + 2] += 0.05 * e * c; v[C.hy] -= 0.02 * e * Math.max(q, 0); v[C.bow] += 0.04 * e * -q; });
      else if (o.kind === "punch") hs((h, s, q) => { const p = Math.max(q, 0); v[h + 2] += 0.45 * e * p; v[h] += -0.08 * e * p; v[C.twist] += -s * 0.25 * e * p; });
      else if (o.kind === "tap") hs((h, s, q) => { const p = Math.max(0, q); v[h + 2] += 0.16 * e * p; v[h] += 0.05 * e * p; v[h + 1] += 0.06 * e * p; });
      else if (o.kind === "rub") hs((h, s, q, c) => { v[h] += 0.045 * e * q; v[h + 1] += 0.05 * e * c; });
      else if (o.kind === "flap") hs((h, s, q) => { v[h] += 0.16 * e * q; v[h + 1] += 0.2 * e * q; v[C.hy] -= 0.015 * e * q; });
      else if (o.kind === "circle") hs((h, s, q, c) => { v[h + 1] += 0.16 * e * q; v[h + 2] += 0.14 * e * c; });
      else if (o.kind === "wiggle") hs((h, s, q, c) => { v[h + HAND.fx] += 0.5 * e * q; for (let i = 0; i < 4; i++) v[h + HAND.index + i] += 0.35 * e * (0.5 + 0.5 * Math.cos(ph - 0.9 * i)); });
      else if (o.kind === "swing") hs((h, s, q) => { v[h + 2] += 0.4 * e * q; v[h + 1] += 0.08 * e * q * q; });
      else if (o.kind === "nod") { const m = o.big ?? 1; v[C.nod] += 0.24 * m * e * sn; v[C.bow] += 0.1 * (m - 1) * e * Math.sin(ph - 0.5) + 0.12 * (m - 1) * e; }
      else if (o.kind === "no") { v[C.turn] += 0.5 * e * sn; v[C.twist] += 0.06 * e * Math.sin(ph - 0.6); }
      else if (o.kind === "headroll") { v[C.nod] += 0.3 * e * cs; v[C.tip] += 0.35 * e * sn; }
      else if (o.kind === "shimmy") { v[C.twist] += 0.2 * e * sn; v[C.hyaw] -= 0.1 * e * sn; v[C.side] += 0.05 * e * cs; }
      else if (o.kind === "shrugs") v[C.shrug] += e * (0.5 + 0.5 * sn);
      else if (o.kind === "heave") { const p = 0.5 + 0.5 * sn; v[C.shrug] += 0.4 * e * p; v[C.bow] += 0.08 * e * sn; v[C.nod] -= 0.1 * e * Math.sin(ph - 0.8); v[C.hy] += 0.012 * e * sn; }
      else if (o.kind === "tremble") { const q = Math.sin(t * TAU * 8.3), p = Math.sin(t * TAU * 9.7 + 1); v[C.hx] += 0.012 * e * q; v[C.twist] += 0.035 * e * p; v[C.tip] += 0.03 * e * q; for (const h of [HL, HR]) { v[h] += 0.03 * e * p; v[h + 1] += 0.03 * e * q; } }
      else if (o.kind === "wobble") { v[C.hroll] += 0.12 * e * sn; v[C.side] -= 0.2 * e * Math.sin(ph - 0.7); v[C.tip] += 0.22 * e * Math.sin(ph - 1.4); v[C.hx] += 0.05 * e * cs; v[C.tall] += 0.03 * e * Math.sin(2 * ph); }
      else if (o.kind === "sway") { if (o.fore) { v[C.hz] += 0.06 * e * sn; v[C.bow] += 0.1 * e * Math.sin(ph - 0.5); } else { v[C.hx] += 0.08 * e * sn; v[C.side] -= 0.1 * e * Math.sin(ph - 0.4); v[C.tip] += 0.12 * e * Math.sin(ph - 0.9); for (const h of [HL, HR]) v[h + 2] += 0.02 * e * cs; } }
      else if (o.kind === "bounce") { v[C.hy] -= 0.07 * e * (0.5 - 0.5 * cs); v[C.nod] += 0.06 * e * Math.sin(ph - 1); for (const h of [HL, HR]) v[h + 1] += 0.04 * e * Math.sin(ph - 0.9); }
      else if (o.kind === "hips") { v[C.hx] += 0.11 * e * sn; v[C.hroll] += 0.18 * e * sn; v[C.side] += 0.2 * e * Math.sin(ph - 0.25); v[C.hy] -= 0.03 * e * cs * cs; v[C.tip] -= 0.1 * e * Math.sin(ph - 0.7); }
      else if (o.kind === "hipcircle") { v[C.hx] += 0.1 * e * sn; v[C.hz] += 0.09 * e * cs; v[C.side] += 0.12 * e * sn; v[C.bow] += 0.14 * e * cs; v[C.hy] -= 0.04 * e; }
      else if (o.kind === "thrust") { v[C.hz] += 0.1 * e * Math.max(sn, -0.6); v[C.hpitch] -= 0.22 * e * sn; v[C.bow] += 0.12 * e * sn; v[C.hy] -= 0.05 * e; }
      else if (o.kind === "stomp") { const fs = o.feet, two = fs.length === 2; fs.forEach((s, i) => { const f = s === "left" ? FL : FR, q = Math.sin((two ? 0.5 : 1) * ph * 2 * (two ? 1 : 0.5) + (two ? i * Math.PI : 0)), p = Math.max(q, 0); v[f + FOOT.up] += 0.2 * e * p; v[f + FOOT.ahead] += 0.06 * e * p; v[f + FOOT.toes] += 0.25 * e * p; v[C.hx] += (s === "left" ? -1 : 1) * 0.05 * e * p; v[C.hy] -= 0.03 * e * (1 - p) * 0.6; }); }
      else if (o.kind === "waddle") { v[C.hroll] += 0.14 * e * sn; v[C.roll] += 0.1 * e * sn; v[C.hx] += 0.05 * e * sn; v[FL + FOOT.up] += 0.07 * e * Math.max(-sn, 0); v[FR + FOOT.up] += 0.07 * e * Math.max(sn, 0); }
      else if (o.kind === "foottap") { const f = o.feet[0] === "left" ? FL : FR; v[f + FOOT.toes] -= 0.45 * e * Math.max(sn, 0); v[f + FOOT.ahead] += 0.1 * e; }
      else if (o.kind === "knees") { const q = Math.sin(t * TAU * 6); v[FL + FOOT.yaw] -= 0.5 * e * (0.6 + 0.4 * q); v[FR + FOOT.yaw] += 0.5 * e * (0.6 + 0.4 * q); v[C.hy] -= 0.1 * e; }
      else if (o.kind === "kick") { const f = o.foot === "left" ? FL : FR, s = o.foot === "left" ? 1 : -1, x = u / S, p = hill(0.12, 0.42, 0.85, x), c = hill(0, 0.14, 0.35, x); v[f + FOOT.up] += (o.back ? 0.3 : 0.45) * a * p + 0.08 * c; v[f + FOOT.ahead] += (o.back ? -0.5 : o.out ? 0.05 : 0.62) * a * p - (o.back ? -0.1 : 0.16) * c; v[f + FOOT.out] += o.out ? 0.55 * a * p : 0; v[f + FOOT.toes] += (o.back ? 0.9 : -0.2) * p; v[C.hx] -= s * 0.08 * Math.max(p, c); v[C.bow] += (o.back ? 0.3 : -0.16) * p; }
    }
    
    if (b.leap > 0 && u < S + 0.5) {
      const times = Math.max(1, Math.round(b.leaps ?? 1)), one = S / times, i = Math.min(times - 1, Math.floor(u / one)), x = u - i * one, h = b.leap, air = Math.min(2 * Math.sqrt((2 * h * w.leg) / 9.8) * 1.05, 0.62 * one), off = Math.min(0.24, one - air) * (times > 1 ? 0.5 : 1), y = (x - off) / air, down = (g, c) => Math.exp(-c * g) * Math.sin(g * 11);
      const fl = y > 0 && y < 1 ? 4 * y * (1 - y) : 0;
      v[C.hy] -= (0.14 + 0.16 * h) * (x < off ? smooth(0, 0.75 * off, x) : 1 - smooth(0, 0.14, y)) * (x < off || y < 0.2 ? 1 : 0);
      v[C.bow] += 0.28 * (x < off ? smooth(0, off, x) : Math.max(0, 1 - 5 * y)); v[C.ry] += h * fl;
      if (fl > 0) { const e = Math.min(1, fl * 2); for (const [f, s] of [[FL, 1], [FR, -1]]) { v[f + FOOT.toes] += 0.6 * e * (b.star ? 0.3 : 1); if (b.star) v[f + FOOT.out] += 0.34 * e; else if (b.tuck) { v[f + FOOT.up] += 0.3 * e; v[f + FOOT.ahead] += 0.1 * e; } else { v[f + FOOT.up] += 0.05 * e * (s > 0 ? 1.6 : 0.6); v[f + FOOT.ahead] -= 0.08 * e * s; } } v[C.bow] -= 0.1 * e; }
      const g = x - off - air; if (g > 0) { v[C.hy] -= (0.09 + 0.14 * h) * down(g, 6); v[C.bow] += 0.12 * down(g, 6); v[C.nod] += 0.15 * down(Math.max(0, g - 0.05), 6); for (const hh of [HL, HR]) v[hh + 1] -= 0.1 * down(Math.max(0, g - 0.04), 6); }
      if (b.flip && y > 0) v[C.pitch] += b.flip * TAU * smooth(0.02, 0.98, y) - (y >= 1 ? b.flip * TAU : 0);
    }
    
    if (b.spin && u < S) {
      const q = Math.sign(b.spin), [on, off] = q > 0 ? [FL, FR] : [FR, FL], w0 = 0.2 * Math.min(S, 1), g = clamp((u - w0) / (S - w0)), wind = hill(0, w0, w0 + 0.14, u), round = smooth(w0 * 0.7, w0 + 0.14, u) * (1 - smooth(S - 0.24, S - 0.04, u)), under = -Math.abs(w.J[14][0]) / w.leg; slips = [true, true];
      v[C.yaw] += TAU * b.spin * (1 - (1 - g) ** 2.1 * (1 + 1.1 * g)); v[C.twist] -= 0.55 * q * wind; v[C.hyaw] -= 0.3 * q * wind; v[C.hy] += 0.05 * round - 0.13 * wind; v[C.hx] *= 1 - round; v[C.hroll] *= 1 - round; v[C.side] *= 1 - round; v[C.turn] += 0.5 * q * hill(0, 0.3, 0.9, g);
      for (const [f, to] of [[on, [under, 0, 0.04, 0.45, 0]], [off, [under + 0.12, 0.14, 0.26, 0.75, 0.4]]]) [FOOT.out, FOOT.ahead, FOOT.up, FOOT.toes].forEach((c, i) => { v[f + c] = mix(v[f + c], to[i], round); });
      const draws = 1 - 0.42 * hill(w0 * 0.8, w0 + 0.3 * (S - w0), S * 0.9, u); for (const h of [HL, HR]) { for (let i = 0; i < 3; i++) v[h + i] *= draws; v[h] += 0.22 * wind; }
    }
  }
  
  if (Math.abs(v[C.pitch] % TAU) < 0.6 && Math.abs(v[C.roll]) < 0.6) for (const f of [FL, FR]) if (v[f + FOOT.up] < 0) v[f + FOOT.up] = 0;
  for (const f of [FL, FR]) { const up = v[f + FOOT.up], toes = v[f + FOOT.toes]; if (toes > 0) v[f + FOOT.up] = Math.max(up, 0.14 * Math.sin(Math.min(toes, 1.3))); }
  return slips;
}


function kept(w, h) {
  
  if (w.brim && h[1] > 0) {
    const r = Math.hypot(h[0], h[1]), s = w.brim;
    const k = smooth(0.18, 0.64, h[1]) * smooth(-0.32, 0, h[0]);
    if (h[0] < s*r) h = [mix(h[0], s*r, k), mix(h[1], Math.sqrt(1-s*s)*r, k), h[2]];
  }
  if (!(w.bulk > 0)) return h; const c = w.clears, y = clamp(-h[1]), out = Math.max(c[0] * Math.min(y / 0.35, 1), c[1] * smooth(0.35, 0.7, y), c[2] * smooth(0.7, 1, y), 0.1), past = smooth(c[3] - 0.08, c[3] + 0.06, Math.abs(h[2]));
  return [mix(h[0], mix(Math.max(h[0], out), h[0], past), w.bulk), h[1], h[2]];
}

export function posed(w, v, keys = 63) {
  if (!(keys & 1) && v[C.hpitch]) { v = v.slice(); v[C.bow] += v[C.hpitch]; v[C.hpitch] = 0; }
  const J = w.J, T = trunk(w, v), P = [], Q = [], R = [], M = { 6: shrugs(w, v, 1), 9: shrugs(w, v, -1) }, one = [0, 0, 0, 1]; P[0] = [0, 0, 0]; Q[0] = one; for (const b of [HIPS, SPINE, CHEST, NECK, HEAD]) { P[b] = T.P[b]; Q[b] = T.Q[b]; }
  for (const [s, b, h] of [[1, 6, HL], [-1, 9, HR]]) if (keys & (s > 0 ? 8 : 16)) {
    const qc = T.Q[CHEST], pole = [v[h + 3], v[h + 4], v[h + 5]], at = kept(w, [v[h], v[h + 1], v[h + 2]]), g = avatarLifts(...at, ...pole), go = mul([s * g[0], g[1], g[2]], w.arm), S = add(T.P[b], qrot(qc, go)), l = mul(sub(at, g), w.arm), raw = len(l), keep = Math.min(Math.max(raw, 0.14 * w.arm), 0.992 * w.arm), L = mul(l, keep / (raw || 1)), E = elbow(w, L, pole)[0], W = (p) => add(S, qrot(qc, [s * p[0], p[1], p[2]])), Ew = W(E), Ww = W(L), U = norm(sub(Ew, S)), F = norm(sub(Ww, Ew)), pw = qrot(qc, [s * pole[0], pole[1], pole[2]]);
    const th = norm(sub(across(sub(S, Ew), F), mul(pw, 0.03 * w.a1))), [palm, lies] = handTurn(...F, ...th, ...qrot(qc, [s * v[h + HAND.fx], v[h + HAND.fy], v[h + HAND.fz]]), s, smooth(0.8, 0.98, dot(U, F)));
    Q[b] = limbQ(s, U, norm(sub(across(F, U), mul(pw, 0.03)))); P[b] = S;
    const qf = limbQ(s, F, th); Q[b + 1] = qf; P[b + 1] = Ew; M[b] = add(M[b], go);   
    const tf = qrot(qax(F, palm), th), pn = mul(cross(F, tf), s), ax = norm(cross(F, pn)); Q[b + 2] = qmul(qax(pn, -s * v[h + HAND.wag]), qmul(qax(ax, clamp(v[h + HAND.flex] + lies, -1.3, 1.3)), qmul(qax(F, palm), qf))); P[b + 2] = Ww;
    const k = s > 0 ? 0 : 1;
    if (keys > 31 || !w.holds[k]) { const F = turnsOf(s, FINGERS.map((_, f) => clamp(v[h + HAND.thumb + f], -0.12, 1.1)), v[h + HAND.spread], w.fat, w.lolls); for (let f = 0; f < 5; f++) for (let j = 0; j < 3; j++) { const n = boneOf(k, f, j), par = HANGS[n], r = F[f][j]; R[n] = r; if (keys > 31) { Q[n] = qmul(Q[par], r); P[n] = add(P[par], qrot(Q[par], sub(J[n], J[par]))); } } }
  }
  if (keys & 1) for (const [s, b] of [[1, 12], [-1, 15]]) { const l = legAt(w, T, v, s), f = l.f; P[b] = l.H; P[b + 1] = l.K; P[b + 2] = l.A; Q[b] = aimedQ(norm(sub(l.K, l.H)), l.pole); Q[b + 1] = aimedQ(norm(sub(l.A, l.K)), l.pole); Q[b + 2] = qmul(qmul(T.q0, qax(Y, v[f + FOOT.yaw])), qax(X, v[f + FOOT.toes])); }
  for (const b of [18, 19]) { const p = b === 18 ? HIPS : 18; Q[b] = Q[p]; P[b] = add(P[p], qrot(Q[p], sub(J[b], J[p]))); }
  return { P, Q, R, M };
}


;$run.rule=2;$module("avatar/drawn.js",$m,{});
