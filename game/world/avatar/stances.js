import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./stances.js";$run.rule=3;avatarBroad.wgsl=`fn avatarBroad(place: f32, wide: f32) -> vec2f {
  let past: f32 = max(0.0, (wide - 0.32));
  let more: f32 = min(0.6, (past / 0.32));
  let off: f32 = (place - 6.5);
  return vec2f(select(select(select((1.0 + more), (1.0 + (past / 0.195)), ((place > 13.5) && (abs((place - 15.0)) > 0.5))), (1.0 + (past / 0.15)), (abs((place - 12.5)) < 1.0)), max(0.3, (1.0 - (past / 0.1))), (place < 1.5)), select(0.0, ((0.2 * off) * more), (abs(off) < 1.0)));
}`;avatarHerWay.wgsl=`fn avatarHerWay(own: f32) -> vec2f {
  let k: f32 = floor(((own * 127.5) + 0.25));
  let far: f32 = floor((k / 7.0));
  return vec2f((k - (7.0 * far)), ((far * 0.618) - floor((far * 0.618))));
}`;avatarHerStood.wgsl=`fn avatarHerWay_ye7sl2(own: f32) -> vec2f {
  let k: f32 = floor(((own * 127.5) + 0.25));
  let far: f32 = floor((k / 7.0));
  return vec2f((k - (7.0 * far)), ((far * 0.618) - floor((far * 0.618))));
}
fn avatarHerStood(is: f32, own: f32) -> vec3f {
  let n: f32 = floor(((is - 2.0) / 3.0));
  let w: vec2f = avatarHerWay_ye7sl2(own);
  return vec3f(select((6.0 + n), w[0], (n < 0.5)), select(w[1], 0.0, ((n > 0.5) && (n < 1.5))), ((is - (3.0 * n)) - 2.0));
}`;avatarHerLists.wgsl=`fn avatarHerLists(ease: f32, heft: f32, turn: f32) -> vec4f {
  return vec4f(((0.66 * ease) * (1.0 - (0.5 * heft))), 0.27, (-0.16), (turn * ease));
}`;avatarHerFoot.wgsl=`fn avatarHerFoot(ease: f32, bears: f32, turn: f32, out: f32, step_: f32) -> vec3f {
  let side: f32 = ((2.0 * bears) - 1.0);
  return vec3f((ease * out), (ease * (((step_ * (1.0 - bears)) - (0.02 * bears)) - ((0.15 * side) * sin(turn)))), (ease * ((0.28 - (0.08 * bears)) + ((0.7 * side) * turn))));
}`;avatarHerHangs.wgsl=`fn avatarHerHangs(ease: f32, bears: f32, turn: f32) -> vec3f {
  return vec3f((0.08 * ease), 0.0, (ease * (((-0.1) + (0.11 * bears)) + ((0.15 * turn) * ((2.0 * bears) - 1.0)))));
}`;


import * as person9 from "./person.js";
import { styleOf } from "./person.js";
import { roomOf } from "./forms.js";


export function standsBy(P, how) { const s = styleOf(P, how); if (s[0] === 1 && (P.hers?.much ?? 0) >= 0.5) { s[0] = 2; if (P.hers.figure) { s[0] = 3; s[2] = (Math.round(s[2] * 255) % 128) / 255; } } return s; }

export function stoodBy(P, who) { const s = styleOf(P, who.how), said = (person9.STANDS ?? []).indexOf(P.move.stand === "arm across" && wideOf(who.sk) > 0.36 ? "arms folded" : P.move.stand); if (said < 0 || (s[0] !== -1 && !(s[0] === 1 && (P.hers?.much ?? 0) >= 0.5))) return standsBy(P, who.how); s[0] *= 4 + said; return s; }

export const HIS = 0.35;
export const wayOf = (style) => (style > 1 ? 1 : style < -1 ? HIS : 0), between = (a, b, way) => a.map((v, i) => v * (1 - way) + b[i] * way);


export const HERO = { way: 7, ease: [0, 0.11, -0.25, 0.1], lists: [-0.42, -0.09, 0.145, 0], hangs: [0, 0, -0.14], fingers: [-0.024, -0.11, -0.15, -0.135] };

export const OVER = { ease: [0, 0, 0.2, -0.12], hangs: [[-0.042, 0, 0.12], [-0.054, 0.014, 0.1]] };
const more = (a, by, much) => a.map((v, i) => v + by[i] * much);

export const heroEase = (of, ease, style) => more(more(of, HERO.ease, style > 1 ? ease : 0), OVER.ease, style > 3 ? ease : 0), heroLists = (of, ease, style) => more(of, HERO.lists, style > 2 ? ease : 0), heroHangs = (of, ease, style, on = 0) => more(more(of, HERO.hangs, style > 1 ? ease : 0), OVER.hangs[1 - on], style > 3 ? ease : 0);




const WAYS = [
  
  [0.31, 0.2, -0.1, 0.03, -0.05, 0, 0.07, 0.08, 1, 3, 1, 1, ...avatarHerLeans(0)],
  
  [-0.3, -0.12, 0.09, 0.03, -0.04, -0.04, 0.06, 0.05, 1, 0, 1, 0, ...avatarHerLeans(1)],
  
  [-0.38, -0.18, 0.09, 0.04, -0.02, -0.12, 0.02, -0.1, 0, 1, 0, 1, ...avatarHerLeans(2)],
  
  [0.27, 0.17, 0.05, 0.05, 0.05, 0.08, 0.05, 0, 1, 1, 1, 1, ...avatarHerLeans(3)],
  
  [0.44, 0.14, 0.09, 0.05, -0.05, 0.05, 0.07, 0.07, 1, 0, 1, 0, ...avatarHerLeans(4)],
  
  [0.3, 0.14, -0.06, 0.05, -0.04, -0.03, 0.07, 0.06, 0, 2, 0, 2, ...avatarHerLeans(5)],
  
  [-0.22, -0.14, 0.08, 0.05, -0.05, -0.03, 0.07, 0.03, 4, 5, 1, 1, ...avatarHerLeans(6)],
  
  [0, 0, 0, 0, -0.01, 0.09, 0, 0.06, 0, 1, 0, 1, ...avatarHerLeans(7)],
  
  
  
  [0.17, 0.09, -0.065, 0.02, -0.015, 0.02, 0.035, 0.045, 1, 0, 1, 0, 0.41, 0.02, -0.09, 0.15],
  
  [0.14, 0.09, -0.055, -0.02, 0, 0.065, 0.04, 0.055, 1, 1, 1, 1, 0.35, 0.015, -0.07, 0.22],
  
  [-0.16, -0.1, 0, 0.02, -0.025, 0.025, 0.04, 0.075, 6, 7, 1, 1, 0.39, 0.03, -0.075, 0.24],
  
  [0.21, 0.12, -0.115, -0.02, -0.02, -0.015, 0.035, 0.055, 12, 13, 1, 1, 0.39, 0.03, -0.06, -0.27],
  
  [0.22, 0.1, -0.096, 0.02, -0.02, 0.03, 0.04, 0.06, 1, 15, 1, 0, 0.42, 0.036, -0.076, -0.24],
  
  [0.32, 0.12, -0.092, 0.02, -0.025, -0.035, 0.02, 0.082, 0, 0, 0, 0, 0.445, 0.035, -0.077, 0.15],
  
  [0.16, 0.12, 0.09, 0.03, -0.01, 0.055, 0.04, 0.06, 10, 10, 1, 1, 0.37, 0, -0.067, 0.32],
  
  [0.24, 0.12, -0.102, 0.03, -0.02, 0, 0.04, 0.065, 0, 16, 0, 0, 0.4, 0.03, -0.08, 0.22],
  
  [-0.2, -0.1, 0.065, 0.03, -0.025, 0, 0.03, 0.075, 17, 8, 1, 1, 0.4, 0.026, -0.048, -0.23],
  
  [0.19, 0.1, -0.105, 0.03, -0.02, 0.025, 0.04, 0.058, 14, 9, 1, 1, 0.39, 0.03, -0.08, 0.23],
  
  [-0.58, -0.14, 0.01, 0.02, -0.02, -0.05, 0.02, -0.06, 0, 1, 0, 1, 0.4, 0.02, -0.09, 0.05, 0.1],
  
  [0.25, 0.12, -0.1, 0.04, -0.02, 0.04, 0.04, 0.13, 1, 11, 1, 1, 0.4, 0.03, -0.09, 0.35],
];



export const PUTS = { waist: 1, under: 6, across: 9, belt: 10, thigh: 11, behind: 12, chin: 14, hair: 15, collar: 16 };
const PLACES = [
  
  [0.139, -0.592, 0, 1, -0.37, -0.4, 0.84, 0.94, -0.35, 0.73, -0.15, 0.13, 0.15, 0.22],
  
  [0.12, -0.6, 0.05, 1, -0.35, -0.72, 0.6, 0.8, -0.5, 0.35, 0.6, 0.25, 0.55, 0.6],
  
  [0.085, -0.8, 0.23, 1, -0.25, -0.95, 0.2, 0.4, 0, 0.2, 1, 0.1, 0.2, 0.25],
  
  [-0.44, -0.46, 0.76, 2, -0.94, 0.2, -0.1, 0.35, 0, 1, 0.2, 0.2, 0.3, 0.35],
  [-0.44, -0.38, 0.95, 2, -0.9, 0.1, -0.4, 0.35, 0.1, 1, 0, 0.15, 0.15, 0.2],
  
  [-0.38, -0.46, 0.76, 2, -0.94, 0.2, -0.1, 0.35, 0, 1, 0.2, 0.2, 0.45, 0.5],
  [-0.41, -0.39, 0.93, 2, -0.78, 0.15, -0.62, 0.35, 0.1, 1, 0, 0.2, 0.5, 0.6],
  
  [-0.62, -0.39, 0.66, 2, -0.76, 0.12, -0.62, 0.8, 0.15, 0.95, 0, 0.3, 0.58, 0.64],
  
  [-0.36, -0.47, 0.95, 2, -0.86, 0.2, -0.5, 0.35, 0, 1, 0.1, 0.2, 0.55, 0.62],
  
  [0.09, -0.51, 0, 1, -0.2, -0.74, 0.63, 0, -0.51, 0.41, 0.76, 0.75, 0.08, 0.02],
  
  [0.21, -0.78, 0.22, 1, 0.15, -0.85, 0.5, 0.6, -0.4, 0.4, 0.8, 0.4, 0.2, 0.22],
  
  [-0.16, -0.46, -0.55, 1, -0.88, -0.45, -0.1, -0.3, -0.35, 0.85, -0.2, 0.2, 0.12, 0.15],
  [-0.14, -0.43, -0.73, 1, -0.89, -0.43, -0.1, -0.3, -0.35, 0.85, -0.2, 0.2, 0.14, 0.17],
  
  [-0.19, -0.01, 0.98, 2, -0.35, 0.88, -0.32, 0.5, 0.3, 0.3, -0.9, 0.3, 0.25, 0.65],
  
  
  [0.005, 0.285, 0.175, 2, -0.49, 0.8, -0.36, 0.045, -0.55, -0.54, -0.69, 0.17, 0.12, 0.18],
  
  [-0.2, -0.06, 1, 2, -0.47, 0.47, -0.75, 0.5, 0.8, 0.42, -0.26, 0.18, 0.17, 0.1],
  
  [0.18, -0.95, 0.55, 1, 0.04, -0.97, 0.2, 0.2, -0.5, 0.3, 0.8, 0.3, 0.25, 0.35],
];

export const FOLDED = PLACES.filter((l) => l[3] === 2).slice(0, 2).map(([, up, ahead]) => [up, ahead]);

const picks = (name, table, from, n, as = `vec${n}f`) => `fn ${name}(i: f32) -> ${as} { var r = ${as}(${table[0].slice(from, from + n)}); ${table.slice(1).map((line, k) => `if (i > ${k + 0.5}) { r = ${as}(${line.slice(from, from + n)}); }`).join(" ")} return r; }`;

export function avatarHerWay(own) {
  const k = Math.floor(own * 127.5 + 0.25), far = Math.floor(k / 7);
  return [k - 7 * far, far * 0.618 - Math.floor(far * 0.618)];
}


export function avatarHerLeans(way) {
  return way < 0.5 ? [0.3, 0.04, -0.06, 0.45] : way < 1.5 ? [0.32, 0.06, -0.06, -0.5] : way < 2.5 ? [0.3, 0.04, -0.05, 0.05] : way < 3.5 ? [0.22, 0.02, -0.06, 0.2] : way < 4.5 ? [0.3, 0.04, -0.06, 0.3] : way < 5.5 ? [0.32, 0.06, -0.06, -0.5] : way < 6.5 ? [0.32, 0.05, -0.04, 0.45] : [0.34, 0.08, -0.09, 0.08];
}

export function avatarHerStood(is, own) {
  const n = Math.floor((is - 2) / 3), w = avatarHerWay(own);
  return [n < 0.5 ? w[0] : 6 + n, n > 0.5 && n < 1.5 ? 0 : w[1], is - 3 * n - 2];
}

export function avatarHerLists(ease, heft, turn) {
  return [0.66 * ease * (1 - 0.5 * heft), 0.27, -0.16, turn * ease];
}

export function avatarHerFoot(ease, bears, turn, out, step) {
  const side = 2 * bears - 1;
  return [ease * out, ease * (step * (1 - bears) - 0.02 * bears - 0.15 * side * Math.sin(turn)), ease * (0.28 - 0.08 * bears + 0.7 * side * turn)];
}

export function avatarHerHangs(ease, bears, turn) {
  return [0.08 * ease, 0, ease * (-0.1 + 0.11 * bears + 0.15 * turn * (2 * bears - 1))];
}
export const herstand = `${avatarBroad.wgsl}
${avatarHerWay.wgsl}
${avatarHerStood.wgsl}
${avatarHerLists.wgsl}
${avatarHerFoot.wgsl}
${avatarHerHangs.wgsl}
${picks("avatarHerTurns", WAYS, 0, 4)}
${picks("avatarHerFeet", WAYS, 4, 4)}
${picks("avatarHerHands", WAYS, 8, 4)}
${picks("avatarHerBears", WAYS, 12, 4)}
${picks("avatarHerBack", WAYS, 16, 1, "f32")}
${picks("avatarHerAt", PLACES, 0, 4)}
${picks("avatarHerFingers", PLACES, 4, 4)}
${picks("avatarHerThumb", PLACES, 8, 3)}
${picks("avatarHerGrip", PLACES, 11, 3)}`;

export function avatarBroad(place, wide) { const past = Math.max(0, wide - 0.32), more = Math.min(0.6, past / 0.32), off = place - 6.5; return [place < 1.5 ? Math.max(0.3, 1 - past / 0.1) : Math.abs(place - 12.5) < 1 ? 1 + past / 0.15 : place > 13.5 && Math.abs(place - 15) > 0.5 ? 1 + past / 0.195 : 1 + more, Math.abs(off) < 1 ? 0.2 * off * more : 0]; }
const armLong = (J) => Math.hypot(...J[7].map((v, i) => v - J[6][i])) + Math.hypot(...J[8].map((v, i) => v - J[7][i]));
const wideOf = (sk) => Math.abs(sk.J[6][0]) / armLong(sk.J);
export const broadOf = (place, sk) => avatarBroad(place, wideOf(sk));

export function waistOf(sk, wide) { const J = sk.J, l = armLong(J), y = J[6][1] - 0.56 * l; return (Math.abs(J[6][0]) - Math.max(wide(y, 1, "behind")[0], wide(y, -1, "behind")[0])) / l; }

export function foldsOf(P, carry, inset) {
  return P.wear.some((w) => w.kind === "cape" && w.front > 0.25) ? -1 : +(inset >= -0.06 && carry[3] < 1 && carry[7] < 1 && !P.wear.some((w) => !w.under && ((w.kind === "plate" && w.on === "chest") || (w.edge === "fur" && w.open > 0) || (w.kind === "scarf" && !w.thin && !w.kerchief && !(w.tails < 0.12)))) && !P.also.some((a) => !a.fx && (a.on === "chest" || a.on === "belly") && a.shapes.some((s) => { if (s.carve || s.points) return false; const { lo, hi } = roomOf(s); return hi[2] > 0.1 && hi[2] - lo[2] > 0.06 && hi[0] - lo[0] > 0.08; })));
}


export const rides = (P, carry, inset, stands = P.hers?.figure ? 3 : 2) => Math.sign(stands) * (3 * (Math.abs(stands) - 1) - foldsOf(P, carry, inset) + Math.min(0.99, Math.max(0, 0.5 + inset)));

export const CROSSES = [3.5, 9.5, 13.5, 14.5];
const handsOf = (way, arms) => { const h = WAYS[way].slice(8, 12); return arms >= 2 ? [0, 0, 0, 0] : h.map((p, i) => (i < 2 && arms >= 1 && ((p > CROSSES[0] && p < CROSSES[1]) || (p > CROSSES[2] && p < CROSSES[3])) ? PUTS.waist : p)); };

export function standsAside(P, who, inset) {
  if (!P.move.stand) return []; const [style, , mine] = stoodBy(P, who), is = Math.abs(style) - 4, c = who.carry, asks = handsOf(8 + is, 0).slice(0, 2), lays = asks.some((p) => p > 0), folds = foldsOf(P, c, inset), why = [];
  if (P.hide.includes("arms") || P.hide.includes("hands")) { if (lays) why.push("with arms or hands hidden there is no hand to lay"); }
  else if (folds < 0) { if (lays) why.push("under a cape that comes round over the arms (front over 0.25) both arms hang"); }
  else {
    if (folds < 1 && handsOf(8 + is, 1).some((p, i) => i < 2 && p !== asks[i])) why.push("arms cross where both hands are empty, nothing thick is before the chest (a plate, an open front edged in fur, a scarf's tails, a thing worn there) and the middle is not too broad for them: here the hands are at the waist instead");
    else if (person9.STANDS[is] !== P.move.stand) why.push("on shoulders this broad a hand does not reach round the other arm: both arms are folded instead");
    if (asks.some((p, i) => p > 0 && c[(i === 0) === mine < 0.5 ? 3 : 7] >= 1)) why.push("a hand that holds a thing keeps it as it hangs, and is not laid");
  }
  return why.map((w) => ["move.stand", w]);
}

export function stoodAt(own, folds, stands) {
  const [i, far, arms] = avatarHerStood(3 * (Math.abs(stands) - 1) - folds, own), [turn, more, tip, dip, on, off, wider, step] = WAYS[i];
  const laid = handsOf(i, arms).slice(0, 2).map((p) => { if (p < 1) return null; const l = PLACES[p - 1]; return { place: p, at: l.slice(0, 3), on: l[3], way: l.slice(4, 7), swing: l[7], thumb: l.slice(8, 11), grip: l.slice(11, 14) }; });
  return { turn: turn + more * far, tip, dip, feet: [on, off + wider * far].map((out) => [out, step]), leans: WAYS[i].slice(12, 16), back: WAYS[i][16] ?? 0, laid };
}

;$run.rule=2;$module("avatar/stances.js",$m,{});
