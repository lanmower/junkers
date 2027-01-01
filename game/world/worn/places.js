import{WeakMap}from"../../../spawn/core/weak.mjs";import{module as $module,on}from"../../../spawn/core/world.mjs";import{caught as $caught,held as $held,run as $run,woke as $woke}from"../../../spawn/core/run.mjs";import*as $m from"./places.js";$run.rule=3;

import { bodies } from "../lib/bodies.mjs";



let had = new WeakMap(), nth = 0; const goes = () => on("end", () => { had = new WeakMap(); }); goes(boned);
export async function placed(by, word) {const $r=$run.rule,$t=$run.thing;try{
  
  if (word === "bothHands") { const is = $woke($held(),await $caught( placed(by, "rightHand"),$r,$t)); return is?.part ? { ...is, part: { ...is.part, both: true } } : is; }
  if (by.avatar !== undefined) { $woke($held(),await $caught( bodies.here,$r,$t)); return bodies.person(by, word); }
  const S = [by.size.x, by.size.y, by.size.z], r = by.motion?.body === undefined || bodies.rest === null ? null : bodies.rest(by);
  if (r === null && by.motion?.body !== undefined && bodies.waits?.(by)) return null;
  if (r === null) return { tall: false, part: boxed(S, word) };
  const T = r.tall ? [S[1], S[1], S[1]] : S, at = T.join(); let m = had.get(r); if (m === undefined) had.set(r, (m = { n: ++nth, at, parts: new Map() })); if (m.at !== at) { m.at = at; m.parts.clear(); }
  let is = m.parts.get(word); if (is === undefined) m.parts.set(word, (is = { tall: r.tall, part: boned(r, T, word), name: `rig${m.n} ${word} ${at}` })); return is;
}finally{$run.rule=$r;$run.thing=$t}}
const UP = [0, 1, 0], AHEAD = [0, 0, -1], BEHIND = [0, 0, 1], DOWN = [0, -1, 0];


const MAN = { head: 0.225, trunk: 0.3, limb: 0.51, leg: 0.735, tall: 1.7 };

function boxed(S, word) {
  const h = S.map((x) => x / 2), at = (x, y, z) => [x * S[0], y * S[1], z * S[2]], k = S[1] / MAN.tall, near = Math.min(S[0], S[1], S[2]) / 2, side = word.startsWith("left") ? -1 : 1, w = word.replace(/^(left|right)/, "");
  const part = (way, o, up, out, more) => ({ way, bone: null, o, up, out, scale: k, fine: near / 24, lo: [-h[0], -S[1], -h[2]], hi: h.map((x, i) => (i === 1 ? S[1] : x)), wide: near / 2, low: -near, high: near, palm: -side, tall: S[1], ...more });
  if (word === "head") return part("over", at(0, 0.5 - 0.12, 0), UP, AHEAD, { lo: [-h[0], -0.12 * S[1], -h[2]], scale: S[0] / 0.18 });
  if (word === "crown") return part("onto", at(0, 0.5, 0), UP, AHEAD);
  if (/^(face|nose|mouth)$/.test(word)) return part("against", at(0, 0.38, 0), UP, AHEAD, { skin: true, middle: true });
  if (word === "tail" || word === "back") return part("against", at(0, word === "tail" ? -0.1 : 0.15, 0), UP, BEHIND, { leans: word === "back" ? h[0] : 0 });
  if (word === "neck" || word === "hips") return part("round", at(0, word === "neck" ? 0.3 : 0, 0), UP, AHEAD, { hangs: word === "neck" });
  if (w === "Shoulder") return part("onto", at(side * 0.4, 0.25, 0), UP, AHEAD);
  if (w === "Foot") return part("shod", at(side * 0.25, -0.5, 0), UP, AHEAD, { lo: [-h[0] / 2, 0, -h[2]], hi: [h[0] / 2, S[1] * 0.1, h[2]] });
  if (w === "Hand") return part("held", at(side * 0.5, 0, -0.1), UP, AHEAD, {});
  if (w === "Glove") return part("gloved", at(side * 0.5, 0, -0.1), UP, AHEAD, { glove: k });
  if (word === "chest" || word === "belly") return part("against", at(0, word === "chest" ? 0.15 : 0, 0), UP, AHEAD);
  return part("against", at(0, w === "Leg" ? -0.2 : w === "Shin" ? -0.35 : 0, 0), UP, [side, 0, 0]);
}

const HAND = /hand([._ ]?(l|r|left|right))?$/i;
const len = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

function bonesOf(r, S) {
  const n = r.names.length, at = (b) => r.place(b).map((v, i) => v * S[i]), J = r.names.map((_, b) => at(b)), kids = r.names.map(() => []), named = (re) => r.names.findIndex((x) => re.test(x));
  r.names.forEach((_, b) => { if (r.parent(b) >= 0) kids[r.parent(b)].push(b); });
  const below = (b) => [b, ...kids[b].flatMap(below)];
  
  const limbsOf = (kind, unsaid) => { const said = r.limbs.filter((l) => l.kind === kind), mid = unsaid.reduce((s, l) => s + J[l[2]][0], 0) / unsaid.length; return said.length ? said : unsaid.map((bones) => ({ kind, side: J[bones[2]][0] < mid ? -1 : 1, bones })); };
  const legs = limbsOf(1, r.holds ?? []), arms = limbsOf(0, r.names.flatMap((x, b) => (HAND.test(x) && r.parent(b) >= 0 && r.parent(r.parent(b)) >= 0 ? [[r.parent(r.parent(b)), r.parent(b), b]] : []))), wings = r.limbs.filter((l) => l.kind === 2);
  const chainOf = (re) => r.chains.find((c) => c.some((b) => re.test(r.names[b])));
  const headed = named(/head|skull/i), neckC = chainOf(/neck/i), head = headed >= 0 ? headed : neckC ? neckC[neckC.length - 1] : J.reduce((best, p, b) => (legs.some((l) => l.bones.includes(b)) || arms.some((l) => l.bones.includes(b)) || wings.some((l) => l.bones.includes(b)) ? best : best < 0 || p[1] - p[2] > J[best][1] - J[best][2] ? b : best), -1);
  return { n, J, kids, named, below, legs, arms, wings, chainOf, head, neckB: named(/neck/i) };
}
export function headOf(r, S) { const { head, neckB, below, arms } = bonesOf(r, S), neck = neckB > 0 ? neckB : head; return { head, neck, hangs: neck < 1 ? [] : below(neck), arms, below }; }
function boned(r, S, word) {
  const { n, J, kids, named, below, legs, arms, wings, chainOf, head, neckB } = bonesOf(r, S), left = word.startsWith("left") ? -1 : 1, w = word.replace(/^(left|right)/, "");
  
  const segs = new Float32Array(n * 6); for (let b = 0; b < n; b++) { const p = r.parent(b), to = kids[b].length ? J[kids[b][0]] : p >= 0 ? J[b].map((v, i) => 2 * v - J[p][i]) : J[b]; segs.set(J[b], b * 6); segs.set(to, b * 6 + 3); }
  const upright = arms.length !== 0 || (legs.length !== 0 && legs.length <= 2 && Math.abs(J[head][1] - J[legs[0].bones[0]][1]) > Math.abs(J[head][2] - J[legs[0].bones[0]][2]));
  
  const over = (b) => (b < 0 ? [-1] : [b, ...over(r.parent(b))]), joins = (a, b) => over(a).find((x) => over(b).includes(x));
  const hangs = (list) => (list.length ? list.map((l) => r.parent(l.bones[0])).reduce(joins) : -1), back = legs.slice().sort((a, b) => J[b.bones[0]][2] - J[a.bones[0]][2]), limbed = new Set([...legs, ...arms, ...wings].flatMap((l) => below(l.bones[0]))), tailC = chainOf(/tail/i), tailB = tailC ? tailC[0] : named(/tail/i), off = new Set([...limbed, ...below(Math.max(0, head)).filter((b) => b !== 0), ...(tailB >= 0 ? below(tailB) : []), ...(neckB > 0 ? below(neckB) : [])]);
  const whole = r.names.map((_, b) => b).filter((b) => !off.has(b)), chest = Math.max(0, hangs(arms) >= 0 ? hangs(arms) : hangs(wings) >= 0 ? hangs(wings) : neckB > 0 ? r.parent(neckB) : head > 0 && r.parent(head) >= 0 ? r.parent(head) : 0), hips = Math.max(0, back.length ? hangs([back[0]]) : whole[0] ?? 0);
  
  const top = joins(hips, chest), trunk = whole.filter((b) => over(b).includes(top));
  const part = (way, b, o, up, out, mine, scale, more) => ({ way, bone: b, joint: J[b], o, up, out, segs, mine, scale, fine: 0.006 * scale, ...more });
  const span = (list) => { const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const b of list) for (const e of [0, 3]) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], segs[b * 6 + e + i]); hi[i] = Math.max(hi[i], segs[b * 6 + e + i]); } return [lo, hi]; };
  const mineHead = below(head), T = span(trunk), mid = [0, 1, 2].map((i) => (T[0][i] + T[1][i]) / 2), high = S[1] / MAN.tall;
  
  const onHead = (way, more) => part(way, head, J[head], UP, AHEAD, mineHead, high, { sized: MAN.head, ...more }), toward = (a, b) => { const l = len(a, b) || 1; return a.map((v, i) => (b[i] - v) / l); }, square = (v, d) => { const m = v[0] * d[0] + v[1] * d[1] + v[2] * d[2], f = v.map((x, i) => x - m * d[i]), l = Math.hypot(...f) || 1; return f.map((x) => x / l); };
  const limb = (x, y, out, k) => { const d = toward(J[y], J[x]), l = 0.4 * len(J[x], J[y]); return part("round", x, J[x].map((v, i) => (v + J[y][i]) / 2), d, square(out, d), [x], k, { wide: 0.03 * k, low: -l, high: l }); };
  if (word === "head") return onHead("over");
  if (word === "crown") return onHead("onto");
  if (/^(face|nose|mouth)$/.test(word)) return onHead("against", { skin: true, middle: true });
  const arm = arms.find((l) => l.side === left) ?? arms[0], rear = back.filter((l) => l.side === left)[0] ?? back[0], fore = back.filter((l) => l.side === left).at(-1) ?? back[0];
  if (w === "Hand" || w === "Glove" || w === "Arm" || w === "Forearm") {
    const l = arm ?? fore;
    
    if (w === "Hand" && arm === undefined) { const tip = [0, 1, 2].map((i) => (segs[head * 6 + i] + 2 * segs[head * 6 + 3 + i]) / 3); return part("held", head, tip, [left, 0, 0], AHEAD, mineHead, high, { wide: 0.04 * high, palm: left, tall: S[1] }); }
    if (l === undefined) return boned(r, S, "face");
    const [a, b, c] = l.bones, k = len(J[a], J[c]) / (arm ? MAN.limb : MAN.leg);
    if (w === "Hand" || w === "Glove") { const d = toward(J[b], J[c]), up = square(Math.abs(d[2]) < 0.9 ? AHEAD : UP, d); if (w === "Glove") return part("gloved", c, J[c], up, d, below(c), k, { glove: k }); return part("held", c, J[c].map((v, i) => v + d[i] * 0.07 * k), up, d, [c], k, { wide: 0.04 * k, palm: -left * (d[1] < 0 ? 1 : -1), tall: S[1] }); }
    return w === "Arm" ? limb(a, b, [left, 0, 0], k) : limb(b, c, [left, 0, 0], k);
  }
  if (w === "Leg" || w === "Shin" || w === "Foot") {
    const l = rear; if (l !== undefined) {
      const [a, b, c] = l.bones, k = len(J[a], J[c]) / MAN.leg; if (w === "Foot") return part("shod", c, J[c], UP, AHEAD, below(c), k);
      return w === "Leg" ? limb(a, b, AHEAD, k) : limb(b, c, AHEAD, k);
    }
  }
  if (word === "tail") { const b = tailB >= 0 ? tailB : hips; return part("against", b, tailB >= 0 ? J[b] : [0, mid[1], Math.max(J[hips][2], T[1][2])], UP, BEHIND, tailB >= 0 ? [tailB, hips] : trunk, high, { wide: 0.05 * high, low: -0.1 * high, high: 0.1 * high }); }
  if (word === "neck") { const b = neckB >= 0 ? neckB : head; return part("round", b, J[b].map((v, i) => (neckB >= 0 ? (v + segs[b * 6 + 3 + i]) / 2 : v)), UP, AHEAD, neckB >= 0 ? [neckB] : mineHead, high, { wide: 0.05 * high, low: -0.1 * high, high: 0.05 * high, hangs: true }); }
  
  if (word === "hips" && !upright) { const b = trunk[trunk.length >> 1] ?? chest, far = (T[1][2] - T[0][2]) / 6; return part("round", b, [0, mid[1], mid[2]], AHEAD, DOWN, trunk, high, { wide: 0.1 * high, low: -far, high: far }); }
  if (word === "back" && !upright) return part("onto", trunk[trunk.length >> 1] ?? chest, [0, mid[1], mid[2]], UP, AHEAD, trunk, high, { sized: MAN.trunk, by: "wide" });
  if (word === "belly" && !upright) return part("against", trunk[trunk.length >> 1] ?? chest, [0, mid[1], mid[2]], AHEAD, DOWN, trunk, high, { sized: MAN.trunk, by: "wide", wide: 0.1 * high, low: -0.2 * high, high: 0.2 * high });
  if (w === "Shoulder") { const l = arm ?? fore, b = chest; return part("onto", b, l ? J[l.bones[0]] : J[b], UP, AHEAD, [...trunk, ...(l ? [l.bones[0]] : [])], high, { wide: 0.06 * high }); }
  const b = word === "hips" || w === "Hip" || word === "belly" ? hips : chest, o = word === "back" || word === "chest" ? J[b] : [0, J[b][1], J[b][2]];
  
  return part(word === "hips" || word === "chest" ? "round" : "against", b, o, UP, word === "back" ? BEHIND : w === "Hip" ? [left, 0, 0] : AHEAD, word === "chest" ? trunk.filter((x) => over(x).includes(b)) : trunk, high, { ...(word === "chest" || word === "back" ? { sized: MAN.trunk, by: "wide" } : {}), whole: [0.16 * high, 0.11 * high], under: word === "chest", leans: word === "back" ? 0.16 * high : 0, hangs: true, wide: 0.1 * high, low: -0.25 * high, high: 0.2 * high });
}

;$run.rule=2;$module("worn/places.js",$m,{});
