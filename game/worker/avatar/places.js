


import { BI, TALL, A45, HAND, LEVELS, ANCHORS, J0, LIMB, v3, place, handAt, faceBlock, hatLine, headOf, standsAt, FI } from "./person.js";
import { toeOf, turnsAt } from "./plans.js";
import { headLike } from "./words.js";
import { raised, FIT } from "./wears.js";
import { gripped } from "./hold.js";
import { by } from "./forms.js";
import { NECK, SKULL } from "./features.js";


const FIST = [HAND.fingers[1][0][0], 0, -HAND.r.palm[0]];

export const places = (who, plain, P, size, made, boned, word) => { const part = lies(who, P, size, made, boned, word), p = lies(plain, P, 1.7, made, boned, word, 1.7), scale = part.scale / p.scale; return { ...part, scale, whole: p.whole?.map((v) => v * scale), ...(part.rise ? { rise: part.rise / p.rise / scale } : {}) }; };

const PAW = 0.62, SNOUT = { bear: 0.155, wolf: 0.145, cat: 0.125, "big cat by name": 0.14, "cat by name": 0.125, "deer by name": 0.2, "rabbit by name": 0.136, "red panda by name": 0.139, "hyena by name": 0.166, "otter by name": 0.124, "raccoon by name": 0.12, "equine by name": 0.137, "elephant by name": 0.119, "squirrel by name": 0.104, "rhino by name": 0.182, "hippo by name": 0.186, "lizard by name": 0.171, frog: 0.12, rabbit: 0.09, owl: 0.13, dragon: 0.155, skull: 0.06, robot: 0.06, shark: 0.16, fox: 0.14, pumpkin: 0.1, "raven by name": 0.22, "hawk by name": 0.17, "parrot by name": 0.17, "horse by name": 0.22 }, snoutOf = (P, who) => { const z = headOf(who.sk)[2], own = who.things.filter((T) => T.b === BI.head && T.a.on !== "crown").map((T) => (T.box[1][2] - z) / who.headS); return Math.max(0.1, own.length ? 0.85 * Math.max(...own) : SNOUT[headLike(P.raw ?? {})] ?? 0.14); };
function lies(who, P, size, made, boned, word, asTall = P.body.tall) {
  const sk = who.sk, k = size / TALL, HS = who.headS, at = (p) => [-p[0] * k, p[1] * k - size / 2, -p[2] * k], way = (d) => [-d[0], d[1], -d[2]], S = (b) => sk.S[BI[b]], tall = asTall / TALL * k;
  
  const J = sk.stance?.J ?? sk.J, on = (b, p) => at(standsAt(sk, BI[b], place(sk, BI[b], p))), facing = (b, d) => way(sk.stance ? turnsAt(sk, BI[b], d) : d);
  const side = word.startsWith("left") ? 1 : -1, n = side > 0 ? "left" : "right", w = word.replace(/^(left|right)/, ""), UP = [0, 1, 0], AHEAD = [0, 0, 1], BEHIND = [0, 0, -1];
  
  const grown = who.things.filter((T) => T.a.join === "skin").map(({ b: bone, box: [l, h] }) => { const c = [0, 1, 2, 3, 4, 5, 6, 7].map((q) => at(standsAt(sk, bone, [0, 1, 2].map((i) => ((q >> i) & 1 ? h : l)[i])))); return [Math.min, Math.max].map((f) => [0, 1, 2].map((i) => f(...c.map((p) => p[i])))); });
  const box = (b, x, lo, hi, z0, z1) => { const s = S(b); return { lo: [-x * s[0] * k, lo * s[1] * k, z0 * s[2] * k], hi: [x * s[0] * k, hi * s[1] * k, z1 * s[2] * k] }; };
  
  const part = (wayOf, b, o, up, out, scale, more) => ({ way: wayOf, bone: boned ? BI[b] : 255, joint: boned ? at(J[BI[b]]) : [0, 0, 0], hides: P.hide.some((h) => LIMB[h].includes(b) && !(h === "head" && b === "neck")) || (b.endsWith("Hand") && P.hide.includes("arms")) || (b.endsWith("Foot") && P.hide.includes("legs")), o, up: facing(b, up), out: facing(b, out), scale, fine: 0.006 * k * S(b)[0], spare: grown, ...more });
  
  const F = faceBlock(P), y = (v) => (v + (made ? raised(v) : 0)) * HS, C = who.headC, hm = HS * k, up = (v) => [C[0], C[1] + v, C[2]];
  const eyes = P.face ? F[FI.eyeY] : -0.012, line = y(hatLine(P)), top = 0.115 * HS, chin = -0.11 * P.head.long * HS, half = 0.11 * HS * k;
  const head = (from, to, o) => ({ lo: [-0.3 * hm, from * k, -0.3 * hm], hi: [0.3 * hm, to * k, 0.3 * hm] });
  if (word === "head") return part("over", "head", at(up(line)), UP, AHEAD, hm, { ...head(chin - line, 0.5 * HS), skull: P.hide.includes("head") ? null : [(made ? SKULL[0] * FIT.narrow : SKULL[0]) * P.head.wide * hm, (made ? FIT.deep : SKULL[2]) * hm, (chin - line) * k, (top - line) * k] });
  if (word === "crown") return part("onto", "head", at(up(top)), UP, AHEAD, hm, { ...head(-top, 0.5 * HS), wide: 0.06 * hm });
  if (/^(face|nose|mouth)$/.test(word)) { const v = word === "face" ? y(eyes) : word === "nose" ? y(-0.03) : y(F[FI.mouthY] || -0.062), r = word === "face" ? 0.075 : 0.03; return part("against", "head", at(up(v)), UP, AHEAD, hm, { lo: [-half, (chin - v) * k, 0], hi: [half, (line - v) * k, 0.3 * hm], wide: r * hm, low: (chin - v) * k, high: (line - v) * k, skin: true, middle: true }); }
  const trunk = ((S("chest")[0] + S("chest")[1] + S("chest")[2]) / 3) * k, tops = (b, y0, l, h) => ({ low: (l - y0) * S(b)[1] * k, high: (h - y0) * S(b)[1] * k });
  
  const armed = [...grown, ...["left", "right"].flatMap((b) => { const [A, E, H] = ["UpperArm", "LowerArm", "Hand"].map((n) => J[BI[b + n]]), r = 0.09 * S(b + "UpperArm")[0] * k, N = H.map((v, i) => v + (v - E[i]) * 0.8); return [[A, E, 0.4], [E, H, 0], [H, N, 0]].flatMap(([a, z, from]) => [0, 0.25, 0.5, 0.75, 1].filter((q) => q >= from).map((q) => { const c = at(v3.mix(a, z, q)); return [c.map((v) => v - r), c.map((v) => v + r)]; })); })];
  if (word === "neck") return part("round", "neck", on("neck", [0, 1.41, 0]), UP, AHEAD, trunk, { ...box("neck", 0.09, -0.03, 0.05, -0.12, 0.12), wide: 0.05 * k, low: -0.05 * k, high: 0.02 * k, hangs: true, inner: [1.2 * NECK.ra * S("neck")[0] * k, 1.2 * NECK.ra * S("neck")[2] * k] });
  const high = { ...box("chest", 0.4, -0.44, 0.14, -0.5, 0.5), spare: armed, under: 0.04 * S("chest")[1] * k, hangs: true };
  if (word === "chest") return part("round", "chest", on("chest", ANCHORS.chest[1]), UP, AHEAD, trunk, { ...high, wide: 0.11 * S("chest")[0] * k, ...tops("chest", 1.24, 0.95, LEVELS.collar), rise: S("chest")[1] * k, whole: [0.16 * S("chest")[0] * k, 0.11 * S("chest")[2] * k] });
  if (word === "back") return part("round", "chest", on("chest", [0, 1.24, 0]), UP, BEHIND, trunk, { ...high, wide: 0.1 * S("chest")[0] * k, ...tops("chest", 1.24, LEVELS.hip, LEVELS.collar), leans: 0.16 * S("chest")[0] * k });
  if (word === "belly") return part("against", "spine", on("spine", [0, 1.04, 0]), UP, AHEAD, trunk, { ...box("spine", 0.14, -0.14, 0.14, 0, 0.5), wide: 0.1 * S("spine")[0] * k, ...tops("spine", 1.04, 0.9, 1.15) });
  if (word === "hips") return part("round", "hips", on("hips", [0, 0.97, 0]), UP, AHEAD, trunk, { ...box("hips", 0.22, -0.12, 0.1, -0.5, 0.5), wide: 0.1 * k, low: -0.1 * k, high: 0.05 * k, hangs: true, whole: [0.16 * S("hips")[0] * k, 0.11 * S("hips")[2] * k] });
  if (w === "Hip") return part("against", "hips", on("hips", [0, 0.9, 0]), UP, [side, 0, 0], trunk, { lo: [-0.1 * k, -0.12 * k, 0], hi: [0.1 * k, 0.1 * k, 0.4 * k], wide: 0.04 * k, low: -0.12 * k, high: 0.08 * k });
  if (word === "tail") return part("against", "tail", on("tail", ANCHORS.tail[1]), UP, BEHIND, trunk, { ...box("hips", 0.1, -0.1, 0.1, -0.05, 0.4), wide: 0.05 * k, low: -0.08 * k, high: 0.06 * k });
  if (w === "Shoulder") return part("onto", "chest", on("chest", v3.add(ANCHORS[word][1], [side * 0.02, 0, 0])), UP, AHEAD, trunk, { ...box("chest", 0.08, -0.12, 0.08, -0.12, 0.12), wide: 0.05 * k });
  
  const arm = [side * A45, -A45, 0], outer = [side * A45, A45, 0], near = (a, b, d, out, to = 0.4) => { const A = J[BI[n + a]], Z = J[BI[n + b]], l = Math.hypot(Z[0] - A[0], Z[1] - A[1], Z[2] - A[2]) * k, t = S(n + a)[0] * k; return part("round", n + a, at(A.map((v, i) => (v + Z[i]) / 2)), d.map((v) => -v), out, tall, { lo: [-0.1 * t, -to * l, -0.1 * t], hi: [0.1 * t, 0.4 * l, 0.1 * t], wide: 0.03 * t, low: -to * l, high: 0.4 * l, skin: d === arm, whole: [0.05 * t, 0.05 * t] }); };
  const DOWN = [0, -1, 0];
  if (w === "Arm") return near("UpperArm", "LowerArm", arm, outer);
  if (w === "Forearm") return near("LowerArm", "Hand", arm, outer, 1);
  if (w === "Leg") return near("UpperLeg", "LowerLeg", DOWN, AHEAD);
  if (w === "Shin") return near("LowerLeg", "Foot", DOWN, AHEAD);
  
  const paws = !!sk.stance?.spec.lies; if (w === "Foot") { const f = S(n + "Foot")[0] * k * (paws ? PAW : 1), toe = paws ? toeOf(sk, side > 0 ? 0 : 1) : J[BI[n + "Foot"]], o = at([toe[0], 0, toe[2] + (paws ? 0 : 0.04 * S(n + "Foot")[2])]); return { ...part("shod", n + "Foot", o, UP, AHEAD, f, { lo: [-0.08 * f, -0.02 * f, -0.2 * f], hi: [0.08 * f, 0.11 * f, 0.25 * f] }), up: way(UP), out: way(AHEAD) }; }
  
  if (paws) { const m = [C[0], C[1] - 0.06 * HS, C[2] + snoutOf(P, who) * HS]; return part("held", "head", at(m), [side, 0, 0.15], AHEAD, tall, { lo: [-1, -1, -1], hi: [-1, -1, -1], wide: 0.04 * hm, palm: side, hand: hm, tall: P.body.tall * k, fine: 0.004 * k }); }
  const h = S(n + "Hand")[0], b = BI[n + "Hand"];
  if (w === "Glove") return part("gloved", n + "Hand", at(standsAt(sk, b, place(sk, b, J0[b]))), AHEAD, arm, tall, { lo: [-1, -1, -1], hi: [-1, -1, -1], glove: h * k });
  return part("held", n + "Hand", at(standsAt(sk, b, place(sk, b, handAt(J0[b], side, ...FIST)))), AHEAD, arm, tall, { lo: [-1, -1, -1], hi: [-1, -1, -1], wide: 0.04 * h * k, palm: side, hand: h * k, tall: P.body.tall * k, fine: 0.004 * k });
}


export function heldAt(P, sk, side, H, size) {
  
  if (sk.stance?.spec.lies) return null; const g = gripped(P, side, H, sk); if (g === null) return null;
  const k = size / TALL, n = side > 0 ? "leftHand" : "rightHand", b = BI[n], org = ANCHORS[n][1], s = side * A45, c = A45, hand = (h) => [org[0] + c * h[0] - s * h[1], org[1] + s * h[0] + c * h[1], org[2] + h[2]];
  const body = (q) => { const p = standsAt(sk, b, q); return [-p[0] * k, p[1] * k - size / 2, -p[2] * k]; }, o = body(place(sk, b, hand(g.at))), axis = (e) => { const q = body(place(sk, b, hand(by(g.R, e).map((v, i) => v + g.at[i])))); return q.map((v, i) => v - o[i]); }, X = axis([1, 0, 0]), Y = axis([0, 1, 0]), Z = axis([0, 0, 1]), l = Math.hypot(...Y);
  return { turn: [0, 1, 2].map((i) => [X[i] / Math.hypot(...X), Y[i] / l, Z[i] / Math.hypot(...Z)]), at: o, scale: sk.S[b][0] * (g.k ?? 1) * k };
}
