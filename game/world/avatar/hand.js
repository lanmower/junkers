import{gpu}from"../../../spawn/draw/gpu.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./hand.js";$run.rule=3;

import { KNUCKLE } from "./knuckle.js";
import { FINGERS } from "./fingers.js";
import { LIES, looseBend, loosePast } from "./loose.js";
import { BENDS, BESIDE } from "./lolls.js";
import { handAside, handEnd, handRoad } from "../hands/law.js";
import { qmul } from "../lib/turn.mjs";
export { FINGERS };
export const JOINTS = 3;

export const boneOf = (k, f, j) => (j === 0 ? 20 + 5 * k + f : 29 + 10 * k + 2 * f + j);


const SPLAYS = FINGERS.slice(1).map((f) => Math.atan2(KNUCKLE[f + "2"][1] - KNUCKLE[f][1], KNUCKLE[f + "2"][0] - KNUCKLE[f][0]));



const GATHER = 0.6, CLOSER = [0.6, 0.55, 0.45, 0.45], FIST = 4, FAN = 21, THUMB = 23, LAIN = 47, EASED = LAIN + 16, ROWS = EASED + 6, A45 = Math.SQRT1_2;
export const HAND = lain();
function n4(x) { return x.toFixed(5); }
function lies(s, [a, b, z]) { return [A45 * (a + b), s * A45 * (b - a), s * z]; }

function lain() { const o = new Float32Array(ROWS * 4), way = ([a, b, z], r) => o.set([-A45 * (a + b), A45 * (b - a), -z], r * 4); for (let k = 0; k < 24; k++) way(LIES[Math.min(1, k & 3)][(k >> 2) % 3], THUMB + k); BESIDE.forEach((v, k) => way(v, EASED + k)); FINGERS.slice(1).forEach((f, i) => { ["", "2", "3"].forEach((j, m) => { const [a, z, up] = KNUCKLE[f + j]; o.set([-A45 * (a + up), -A45 * (a - up), -z].map((v) => +n4(v)), (LAIN + 4 * i + m) * 4); }); const [x, y, z] = lies(1, [Math.sin(SPLAYS[i]), 0, -Math.cos(SPLAYS[i])]); o.set([-x, y, -z].map((v) => +n4(v)), (LAIN + 4 * i + 3) * 4); }); return o; }
export const buffers = { avatarHand: HAND };
export function takesHand(rows) { let same = true; for (let i = 0; i < rows.length; i++) if (HAND[i] !== rows[i]) { HAND[i] = rows[i]; same = false; } if (!same) gpu.writeBuffer(HAND); }
const mix = (a, b, k) => a + (b - a) * k, at = (r, c) => HAND[r * 4 + c], THREE = [0, 1, 2];
const by = (x, y, z) => { const l = Math.hypot(x, y, z), k = l < 1e-9 ? 0 : Math.sin(l / 2) / l; return [x * k, y * k, z * k, Math.cos(l / 2)]; };


export function turnsOf(s, g, spread = 0, fat = 0, lolls = 0) {
  const read = HAND[4] !== 0 || HAND[5] !== 0 || HAND[6] !== 0, w = handRoad(g[0]), lain = at(0, 3);
  return FINGERS.map((_, f) => {
    if (f === 0) return THREE.map((j) => { let x = 0, y = 0, z = 0; const lays = (k, o, o1) => { if (k === 0) return; x += k * mix(-at(o, 0), -at(o1, 0), fat); y += k * mix(s * at(o, 1), s * at(o1, 1), fat); z += k * mix(-s * at(o, 2), -s * at(o1, 2), fat); }; for (let m = 0; m < 4; m++) lays(w[m], THUMB + 4 * j + m, THUMB + 12 + 4 * j + m); lays(w[1] * lolls, EASED + j, EASED + 3 + j); return by(x, y, z); });
    const k = read ? loosePast(g[f]) : 0, i = f - 1, r = 1 + 5 * i, sp = Math.sin(SPLAYS[i]), cp = -Math.cos(SPLAYS[i]), of = (c) => mix(at(r + FIST - 1, c), at(r + FIST, c), fat), a = Math.min(1, lain + (1 - lain) * g[f]);
    return THREE.map((j) => {
      const b = looseBend(j, g[f]) + lolls * BENDS[j] * g[f], o = r + j, to = (j === 0 ? a * of(0) : j === 1 ? a * of(1) : handEnd(a, a, of(1), of(2))) - at(o, 3), u = sp * b;
      const q = by(mix(A45 * (u + 0), -at(o, 0) * to, k), mix(s * A45 * (0 - u), s * at(o, 1) * to, k), mix(s * (cp * b), -s * at(o, 2) * to, k)), aside = j ? 0 : handAside(a, mix(at(FAN, i), at(FAN + 1, i), fat) * (spread - GATHER * (1 + CLOSER[i] * lolls) * (1 - spread)), k * of(3)); return aside === 0 ? q : qmul(by(-at(0, 0) * aside, s * at(0, 1) * aside, -s * at(0, 2) * aside), q);
    });
  });
}
const place = ([a, z, up]) => `vec3f(s * ${n4(-A45 * (a + up))}, ${n4(-A45 * (a - up))}, ${n4(-z)})`;

export const shader = `
${looseBend.wgsl}
${loosePast.wgsl}
${handEnd.wgsl}
${handAside.wgsl}
${handRoad.wgsl}
var<uniform> avatarHand: array<vec4f, ${ROWS}>;
var<private> gLooseL: vec4f; var<private> gLooseR: vec4f; var<private> gKnucklesL: vec4f; var<private> gKnucklesR: vec4f; var<private> gFingersL: vec4f; var<private> gFingersR: vec4f; var<private> gTakesL: vec4f; var<private> gTakesR: vec4f; var<private> gThumbs: vec2f; var<private> gThumbHeld: vec2f; var<private> gThumbTakes: vec2f; var<private> gOne: u32 = 5u; var<private> gLolls: f32;
// (a hand as it is laid: its turn, its place, its size; its own place at rest from the body's, meters; k: its bones' measure, meters; plain: each of its fingers in one piece; fat: how full it is)
struct GripHand { A: vec4f, at: vec3f, w: f32, v: vec3f, k: f32, rows: u32, said: u32, S: f32, plain: bool, fat: f32 }
fn gripRow(H: GripHand, b: u32, at: vec3f, A: vec4f, r: vec3f) { skeletons[H.rows + b * 2u] = vec4f(at - H.w * motionTurns(A, H.v + r), H.w); skeletons[H.rows + b * 2u + 1u] = A; }
// (a finger's three bones, b0 and then b1 and the next of it: each on the one before it, from where p says it rests and by the turn q says; or, where rows is nought, said so)
fn gripLays(H: GripHand, b0: u32, b1: u32, p0: vec3f, p1: vec3f, p2: vec3f, q0: vec4f, q1: vec4f, q2: vec4f) {
  let r0 = H.k * p0; let r1 = H.k * p1; let r2 = H.k * p2;
  if (H.rows == 0u) {
    let a = H.said + b0 * 2u; let b = H.said + b1 * 2u; motionSaid[a] = vec4f(r0 / H.S, 1.0); motionSaid[a + 1u] = q0;
    motionSaid[b] = vec4f((r1 - r0) / H.S, 1.0); motionSaid[b + 1u] = q1; motionSaid[b + 2u] = vec4f((r2 - r1) / H.S, 1.0); motionSaid[b + 3u] = q2; return;
  }
  let A0 = motionMul(H.A, q0); let a0 = H.at + H.w * motionTurns(H.A, r0); var A1 = A0; var A2 = A0; var a1 = a0; var a2 = a0; var s1 = r0; var s2 = r0;
  if (!H.plain) { A1 = motionMul(A0, q1); A2 = motionMul(A1, q2); a1 = a0 + H.w * motionTurns(A0, r1 - r0); a2 = a1 + H.w * motionTurns(A1, r2 - r1); s1 = r1; s2 = r2; }
  gripRow(H, b0, a0, A0, r0); gripRow(H, b1, a1, A1, s1); gripRow(H, b1 + 1u, a2, A2, s2);
}
// (a turn by a vector)
fn gripTurn(v: vec3f) -> vec4f { let a = max(length(v), 1e-6); return vec4f(v * (sin(0.5 * a) / a), cos(0.5 * a)); }
// gripHand: hand k's bones. c, x: how closed its four fingers and its thumb are by themselves; a, b, hx: its knuckles, the rest of its fingers and its thumb on what it holds; t, tx: how far each has taken it
fn gripHand(H: GripHand, k: u32, c: vec4f, x: f32, a: vec4f, b: vec4f, hx: f32, t: vec4f, tx: f32) {
  let s = select(-1.0, 1.0, k == 0u); let b0 = 20u + 5u * k; let b1 = 30u + 10u * k; let known = select(0.0, 1.0, dot(avatarHand[1].xyz, avatarHand[1].xyz) > 0.0); let w = mix(handRoad(x), handRoad(hx), known * tx); let took = known * t;
  // (its thumb, by one walk of its road's four places, or a finger: as closed as by itself, its knuckle as a and its rest as b round what it holds, as far as t. From one place: a compiler lays a finger again at each place that lays one)
  let m = vec3f(1.0, s, s);
  for (var j = 0u; j < 5u; j++) { if (j < 1u || gOne > 4u) { let f = (gOne + j) % 5u;
    var p0: vec3f; var p1: vec3f; var p2: vec3f; var v0 = vec3f(0.0); var v1 = v0; var v2 = v0; var aside = 0.0;
    if (f == 0u) { p0 = ${place(KNUCKLE.Thumb)}; p1 = ${place(KNUCKLE.Thumb2)}; p2 = ${place(KNUCKLE.Thumb3)};
      for (var n = 0u; n < 4u; n++) { let part = nth(w, n); if (part != 0.0) { let o = ${THUMB}u + n; v0 += part * mix(avatarHand[o].xyz, avatarHand[o + 12u].xyz, H.fat); v1 += part * mix(avatarHand[o + 4u].xyz, avatarHand[o + 16u].xyz, H.fat); v2 += part * mix(avatarHand[o + 8u].xyz, avatarHand[o + 20u].xyz, H.fat); } }
      let eased = w.y * gLolls; v0 += eased * mix(avatarHand[${EASED}].xyz, avatarHand[${EASED + 3}].xyz, H.fat); v1 += eased * mix(avatarHand[${EASED + 1}].xyz, avatarHand[${EASED + 4}].xyz, H.fat); v2 += eased * mix(avatarHand[${EASED + 2}].xyz, avatarHand[${EASED + 5}].xyz, H.fat); v0 *= m; v1 *= m; v2 *= m;
    } else {
      let i = f - 1u; let l = ${LAIN}u + 4u * i; let side = vec3f(s, 1.0, 1.0); p0 = avatarHand[l].xyz * side; p1 = avatarHand[l + 1u].xyz * side; p2 = avatarHand[l + 2u].xyz * side; let ring = avatarHand[l + 3u].xyz * m;
      let ci = nth(c, i); let ti = nth(took, i);
      let k9 = known * loosePast(ci); let own = vec3f(looseBend(0.0, ci) + select(0.0, 0.9 * ci, H.plain), looseBend(1.0, ci), looseBend(2.0, ci)) + gLolls * ci * vec3f(${BENDS}); v0 = ring * own.x; v1 = ring * own.y; v2 = ring * own.z;
      let rests = avatarHand[0].w; let n = min(rests + (1.0 - rests) * ci, 1.0); let fan = -${GATHER} * (1.0 + nth(vec4f(${CLOSER}), i) * gLolls) * known * mix(nth(avatarHand[${FAN}], i), nth(avatarHand[${FAN + 1}], i), H.fat); aside = 0.5 * handAside(n, fan, 0.0);
      if (k9 + ti > 0.0) {
        let ai = nth(a, i); let bi = nth(b, i); let r = 1u + 5u * i; let fist = mix(avatarHand[r + 3u], avatarHand[r + 4u], H.fat); let bent = vec3f(avatarHand[r].w, avatarHand[r + 1u].w, avatarHand[r + 2u].w); let whole = select(0.0, 0.55 * fist.y, H.plain);
        let closed = vec3f(n * (fist.x + whole), n * fist.y, handEnd(n, n, fist.y, fist.z)) - bent; let held = vec3f(ai * fist.x + bi * whole, bi * fist.y, handEnd(ai, bi, fist.y, fist.z)) - bent;
        let h0 = avatarHand[r].xyz * m; let h1 = avatarHand[r + 1u].xyz * m; let h2 = avatarHand[r + 2u].xyz * m; aside = 0.5 * mix(handAside(n, fan, k9 * fist.w), fist.w, ti);
        v0 = mix(mix(v0, h0 * closed.x, k9), h0 * held.x, ti); v1 = mix(mix(v1, h1 * closed.y, k9), h1 * held.y, ti); v2 = mix(mix(v2, h2 * closed.z, k9), h2 * held.z, ti);
      }
    }
    var q0 = gripTurn(v0); if (aside != 0.0) { q0 = motionMul(vec4f(avatarHand[0].xyz * m * sin(aside), cos(aside)), q0); }
    gripLays(H, b0 + f, b1 + 2u * f, p0, p1, p2, q0, gripTurn(v1), gripTurn(v2));
  } }
}
`;

;$run.rule=2;$module("avatar/hand.js",$m,{});
