import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./faces.js";$run.rule=3;headLipTint.wgsl=`const SWATCHES_t7c347: array<vec3f, 7> = array<vec3f, 7>(vec3f(0.8870393069088351, 0.5712904298340349, 0.42217841672115475), vec3f(0.6569503892716733, 0.3287195270396566, 0.2053051844855087), vec3f(0.8669802235820069, 0.5789706923126718, 0.4372085465775815), vec3f(0.8070530557412385, 0.46004379649447, 0.29194729827376054), vec3f(0.8469586768211401, 0.4981814641520255, 0.30660118746377013), vec3f(0.6608497825050462, 0.350959530247623, 0.2053051844855087), vec3f(0.8709613204485918, 0.5789706923126718, 0.4070120936275305));
const LIPS_1iw0olq: array<vec3f, 7> = array<vec3f, 7>(vec3f(0.96, 0.42, 0.37), vec3f(0.62, 0.46, 0.54), vec3f(0.84, 0.56, 0.56), vec3f(0.7, 0.37, 0.33), vec3f(0.92, 0.71, 0.69), vec3f(0.94, 0.7, 0.78), vec3f(0.92, 0.6, 0.66));
fn headLipTint(tone: vec3f) -> vec3f {
  var at: i32 = 0;
  var best: f32 = 9.0;
  {
    var i: i32 = 0;
    loop {
      if !(i < 7) { break; }
      let c: vec3f = SWATCHES_t7c347[i];
      let r: f32 = (tone[0] - c[0]);
      let g: f32 = (tone[1] - c[1]);
      let b: f32 = (tone[2] - c[2]);
      let d: f32 = (((r * r) + (g * g)) + (b * b));
      if (d < best) {
        best = d;
        at = i;
      }
      continuing {
        i = i + 1;
      }
    }
  }
  let tint: vec3f = LIPS_1iw0olq[at];
  return vec3f(tint[0], tint[1], tint[2]);
}`;
import { young } from "./necks.js";
import { jawOf } from "./features.js";
import { jawHalf, faceOf, headOf } from "./headnet.js";

import { clamp, hashOf, plainlyGrown, PLAIN, selfOf, TALL } from "./person.js";
import { FORMED, FIRST } from "./bins.js";
import { HEADS } from "./hers.js";

export { skullFrom } from "./skull.js";
export { lipped } from "./teeth.js";
const TONES = [0.7682, 0.2918, 0.15, 0.3968, 0.0865, 0.03071, 0.7305, 0.3005, 0.162, 0.624, 0.1812, 0.06663, 0.6939, 0.2159, 0.07421, 0.402, 0.0999, 0.03071, 0.7379, 0.3005, 0.1384];
const byte = (c, k) => parseInt(c.slice(1 + 2 * k, 3 + 2 * k), 16);
export function toneOf(f, k, heads) { if (f >= FIRST) return byte(heads.list[f - FIRST].skin, k); const n = f < FORMED ? f : f < HERSELF ? (f - FORMED) % 9 : HEADS[f - HERSELF].blood; return n > 8 ? 128 : TONES[n * 3 + k] ** (1 / 2.2) * 255; }

export const LIPS = [[0.96, 0.42, 0.37], [0.62, 0.46, 0.54], [0.84, 0.56, 0.56], [0.7, 0.37, 0.33], [0.92, 0.71, 0.69], [0.94, 0.7, 0.78], [0.92, 0.6, 0.66]];
const SWATCHES = LIPS.map((_, f) => [0, 1, 2].map(k => toneOf(f, k) / 255));
const SWATCH_COUNT = LIPS.length;
export function headLipTint(tone) {
  let at = 0, best = 9;
  for (let i = 0; i < SWATCH_COUNT; i++) {
    const c = SWATCHES[i], r = tone[0] - c[0], g = tone[1] - c[1], b = tone[2] - c[2];
    const d = r * r + g * g + b * b;
    if (d < best) { best = d; at = i; }
  }
  const tint = LIPS[at];
  return [tint[0], tint[1], tint[2]];
}

const OLD = [7, 8], GROUP = [[0, 1, 2, 3], [4, 5, 6]];

const CHILD = FORMED + 9, HERSELF = CHILD + 7, YEARS = [[5, 0], [8, 0.2], [12, 0.5], [17, 0.84], [20, 1]];
export function grownFace(P) {
  if (!P.child || FIRST < CHILD + 7 || plainlyGrown(P.raw ?? {})) return 1; const y = P.face?.age > 0 ? P.face.age : 5 + ((P.body.tall ?? TALL) - 1.1) / 0.056; let i = 1; while (i < YEARS.length - 1 && y > YEARS[i][0]) i++;
  const [a, b] = [YEARS[i - 1], YEARS[i]]; return a[1] + (b[1] - a[1]) * clamp((y - a[0]) / (b[0] - a[0]));
}

const apart = (a, b) => { let d = 0; for (let k = 0; k < 3; k++) d += Math.abs(Math.log((a[k] + 12) / (b[k] + 12))); return d; }, bytes = (c) => [0, 1, 2].map((k) => byte(c, k));

const shareOf = (P) => 0.2 + 0.3 * (((hashOf(selfOf(P)) >>> 8) & 255) / 255);
export function facesOf(P, W, heads) {
  if (W.own >= 0) return W.halves;
  if (heads && !young(P) && !(P.face.age > 50)) {
    const of = heads.list.map((h, i) => [h.man === W.man ? 2 * apart(bytes(h.skin), P.skin.tone) + 0.35 * apart(bytes(h.iris), P.face.eyes.iris) + (P.hair ? 0.3 * apart(bytes(h.hair), P.hair.tone) : 0) : Infinity, i]).sort((a, b) => a[0] - b[0]).filter((q, k, all) => q[0] < all[0][0] + 0.12), f = FIRST + of[(W.hash >>> 5) % of.length][1];
    return [f, f, 0];
  }
  const old = W.child || P.face.age < 48 ? 0 : Math.min(0.85, 0.1 + 0.0215 * (P.face.age - 48)), own = hashOf(selfOf(P));
  
  if (P.face.own) return [HERSELF + P.face.own - 1, HERSELF + P.face.own - 1, 0];
  const man = W.man ? 1 : 0, off = (i) => { let d = 0; for (let k = 0; k < 3; k++) d += Math.abs(Math.log((toneOf(i, k) + 8) / (P.skin.tone[k] + 8))); return d; };
  const fa = GROUP[man].reduce((x, i) => (off(i) < off(x) ? i : x)), rest = GROUP[man].filter((i) => i !== fa);
  
  
  const grown = old ? 1 : grownFace(P); return grown < 1 ? [CHILD + fa, FORMED + rest[(own >>> 3) % rest.length], grown] : old ? [FORMED + fa, FORMED + OLD[man], old] : [FORMED + fa, FORMED + rest[(own >>> 3) % rest.length], shareOf(P)];
}

export const jawWide = (P, two, A, B) => { const s = two[0] < CHILD ? two[2] : shareOf(P); return ((1 - s) * jawHalf(A) + s * jawHalf(B)) * P.head.wide * (0.85 + 0.15 * (jawOf(P.head) / jawOf(PLAIN.head))); };


export function netsOf(P, W, table, heads) { const two = facesOf(P, W, heads), [a, b] = [two[0], two[1]].map((f) => table("avatar/face/" + (f + 1))), net = two[0] < FIRST ? table("avatar/head") : a; if (!net || !a || !b) return null; const H = headOf(net), of = (t) => H.own ?? faceOf(t, H.nv); return { two, net, H, a: of(a), b: of(b) }; }
export function jawFrom(P, ...who) { const n = netsOf(P, ...who); return n && jawWide(P, n.two, n.a, n.b); }

;$run.rule=2;$module("avatar/faces.js",$m,{});
