import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./halves.js";$run.rule=3;avatarCapedGoes.wgsl=`fn avatarCapedGoes(b: vec3f, back: f32) -> f32 {
  let t: f32 = min(1.0, max(0.0, (((-b[1]) + (0.5 * max(0.0, (b[2] * back)))) / 0.45)));
  return ((t * t) * (3.0 - (2.0 * t)));
}`;avatarCapedTurn.wgsl=`fn avatarCapedTurn(a: vec3f, b: vec3f, back: f32, goes: f32) -> vec4f {
  let side: i32 = select(1, (-1), (a[0] < 0.0));
  let hx: f32 = (0.2 * f32(side));
  let hz: f32 = (0.12 * back);
  let tx: f32 = (hx + (((max((b[0] * f32(side)), 0.2) * f32(side)) - hx) * goes));
  let ty: f32 = ((-0.97) + ((b[1] - (-0.97)) * goes));
  let tz: f32 = (hz + (((max((b[2] * back), 0.12) * back) - hz) * goes));
  let l: f32 = length(vec3f(tx, ty, tz));
  let x: f32 = (tx / l);
  let y: f32 = (ty / l);
  let z: f32 = (tz / l);
  let qx: f32 = ((a[1] * z) - (a[2] * y));
  let qy: f32 = ((a[2] * x) - (a[0] * z));
  let qz: f32 = ((a[0] * y) - (a[1] * x));
  let qw: f32 = (((1.0 + (a[0] * x)) + (a[1] * y)) + (a[2] * z));
  let m: f32 = length(vec4f(qx, qy, qz, qw));
  return vec4f((qx / m), (qy / m), (qz / m), (qw / m));
}`;

import { BI, J0, HANGS, NB, TALL, smooth } from "./person.js";
import * as rigged from "./rigged.js";
import { BACKS, CHAINS, PEGS, RINGS, ROUND, SLEEVES, SOFTS, WIDES } from "./rigged.js";
import { footOf } from "./toes.js";

const RIGGED = rigged.RIGGED;
const SHOULDERS = rigged.SHOULDERS ?? RIGGED; export const HINGES = rigged.HINGES ?? RIGGED; const SWAYS = rigged.SWAYS ?? RIGGED, CAPED = rigged.CAPED ?? RIGGED, THIGHS = rigged.THIGHS ?? RIGGED;

export const HALF = [[BI.leftUpperArm, SHOULDERS, 0.15], [BI.rightUpperArm, SHOULDERS + 1, 0.15], [BI.leftLowerArm, HINGES, 0.5], [BI.rightLowerArm, HINGES + 1, 0.5], [BI.leftLowerLeg, HINGES + 2, 0.5], [BI.rightLowerLeg, HINGES + 3, 0.5], [BI.leftUpperArm, CAPED, 0], [BI.rightUpperArm, CAPED + 1, 0], [BI.leftUpperArm, rigged.PLATED, 1], [BI.rightUpperArm, rigged.PLATED + 1, 1]].map(([of, bone, share]) => ({ of, bone, share })).filter((h) => h.bone < RIGGED);


const OUT = 0.2, DOWN = -0.97, BACK = 0.12, LETS = 0.45;

export function avatarCapedGoes(b, back) { const t = Math.min(1, Math.max(0, (-b[1] + 0.5 * Math.max(0, b[2] * back)) / LETS)); return t * t * (3 - 2 * t); }

export function avatarCapedTurn(a, b, back, goes) {
  const side = a[0] < 0 ? -1 : 1, hx = OUT * side, hz = BACK * back, tx = hx + (Math.max(b[0] * side, OUT) * side - hx) * goes, ty = DOWN + (b[1] - DOWN) * goes, tz = hz + (Math.max(b[2] * back, BACK) * back - hz) * goes, l = Math.hypot(tx, ty, tz), x = tx / l, y = ty / l, z = tz / l;
  const qx = a[1] * z - a[2] * y, qy = a[2] * x - a[0] * z, qz = a[0] * y - a[1] * x, qw = 1 + a[0] * x + a[1] * y + a[2] * z, m = Math.hypot(qx, qy, qz, qw); return [qx / m, qy / m, qz / m, qw / m];
}

export function hangsOn(b) { return (footOf(b) < b ? footOf(b) : b < CHAINS ? SOFTS[b - NB].on : b < RINGS ? BI.head : b < BACKS ? (b - RINGS < (ROUND[0] * ROUND[1]) / 2 ? BI.leftUpperLeg : BI.rightUpperLeg) : b < SLEEVES ? BI.chest : b < SLEEVES + WIDES[1] ? BI.leftLowerArm : b < PEGS - 4 ? BI.rightLowerArm : b < PEGS ? BI.chest : b < SWAYS ? BI.hips : b < HINGES ? [BI.chest, BI.hips, BI.hips, BI.tail2][b - SWAYS] : b >= THIGHS ? BI.leftUpperLeg + 3 * (b - THIGHS) : HANGS[HALF.find((h) => h.bone === b).of]); }




const MID_THIGH = (J0[BI.leftUpperLeg][1] + J0[BI.leftLowerLeg][1]) / 2;
let armed = null, ofs = null;
export function halved(d, u, says, bi, sk) {
  const across = sk ? TALL / sk.S[BI.hips][0] : 0, up = sk ? TALL / sk.S[BI.hips][1] : 0;
  const base = sk ? J0[BI.hips][1] + (0.5 * TALL - sk.J[BI.hips][1]) / sk.S[BI.hips][1] : 0;
  const ARMED = armed ??= Uint8Array.from({ length: RIGGED }, (_, b) => { if ((b >= SHOULDERS && b < THIGHS) || (b >= BACKS && b < SLEEVES)) return 1; for (let a = b < NB ? b : hangsOn(b); a > 0; a = HANGS[a]) if (a === BI.leftUpperArm || a === BI.rightUpperArm) return 1; return 0; }), OF = (ofs ??= Int8Array.from({ length: RIGGED }, (_, b) => HALF.findIndex((h) => h.of === b)));
  for (let r = 0, o = bi; r < u; r++, o += says) {
    let part = -1, e = -1, rest = -1, c = 0; for (let k = o; k < o + 4; k++) if (d[k + 4] > 0 && OF[d[k]] > e) { part = k; e = OF[d[k]]; }
    
    
    
    
    if (part < 0) {
      if (!sk) continue;
      const x = Math.abs(d[o - bi]) * across;
      if (x >= 0.092) continue;
      const y = base + d[o - bi + 1] * up;
      if (y <= MID_THIGH || y >= 0.961) continue;
      for (let k = o; k < o + 4; k++) if (d[k] === BI.hips && d[k + 4] > 0) { rest = k; break; }
      if (rest < 0) continue;
      const anchor = 0.923 * smooth(0.092, 0.006, x) * smooth(MID_THIGH, 0.843, y) * smooth(0.961, 0.91, y);
      for (let k = o; k < o + 4; k++) if (d[k] === BI.leftUpperLeg || d[k] === BI.rightUpperLeg || d[k] >= THIGHS && d[k] < RIGGED) {
        const toHip = d[k + 4] * anchor;
        d[k + 4] -= toHip;
        d[rest + 4] += toHip;
      }
      continue;
    }
    const { of, bone } = HALF[e], arm = of === BI.leftUpperArm || of === BI.rightUpperArm, carries = HANGS[of]; for (let k = o; k < o + 4; k++) if (d[k + 4] > 0 && (arm ? ARMED[d[k]] === 0 : d[k] === carries)) { rest = k; c += d[k + 4]; }
    if (rest < 0) continue;
    const a = d[part + 4], most = Math.min(a, c), f = 1 - most / c;
    for (let k = o; k < o + 4; k++) if (k !== part && d[k + 4] > 0 && (arm ? ARMED[d[k]] === 0 : d[k] === carries)) d[k + 4] *= f;
    d[part + 4] = a - most; const at = a > most ? rest : part; d[at] = bone; d[at + 4] = 2 * most;
  }
}


const WITHIN = 0.09; let fores = null;
export function elbowEased(d, u, says, bi, at, bend) {
  const ON = (fores ??= Float32Array.from({ length: RIGGED }, (_, b) => { if (b === HINGES || b === HINGES + 1) return 0.5; for (let a = b < NB ? b : hangsOn(b); a > 0; a = HANGS[a]) if (a === BI.leftLowerArm || a === BI.rightLowerArm) return 1; return 0; })), E = at(BI.leftLowerArm), y0 = E[1] / TALL - 0.5, x0 = E[0] / TALL;
  for (let r = 0, o = 0; r < u; r++, o += says) {
    const s = d[o] < 0 ? 1 : -1, l = ((-d[o] * s - x0 - d[o + 1] + y0) * Math.SQRT1_2 * TALL) / WITHIN; if (l <= -1 || l >= 1) continue; let on = 0, arm = 0; for (let k = o + bi; k < o + bi + 4; k++) if (d[k + 4] > 0) { on += d[k + 4] * ON[d[k]]; if (ON[d[k]] > 0 || d[k] === BI.leftUpperArm || d[k] === BI.rightUpperArm) arm += d[k + 4]; } if (arm < 0.9) continue;
    const b = bend[s > 0 ? 0 : 1], h = ((-d[o + 2] * TALL - E[2]) * b) / WITHIN, a = b * (smooth(0, 1, (l + 1 - h * on) / (2 - h)) - on), c = Math.cos(a), e = Math.sin(a), n = (-d[o + 3] * s - d[o + 4]) * Math.SQRT1_2, z = -d[o + 5], by = (n * c - z * e - n) * Math.SQRT1_2; d[o + 3] -= by * s; d[o + 4] -= by; d[o + 5] = -(z * c + n * e);
  }
}

;$run.rule=2;$module("avatar/halves.js",$m,{});
