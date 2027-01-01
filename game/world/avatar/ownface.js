import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./ownface.js";$run.rule=3;

import { young } from "./necks.js";
import { heavyOf, hashOf, selfOf, PLAIN, FI as F } from "./person.js";
const mm = (...v) => v.map((x) => x / 1000), CORNER = [mm(62, -70, 2), mm(34, 34, 48)], FLESH = [mm(52, -62, 54), mm(36, 54, 48)], CHEEK = [mm(54, -40, 58), mm(34, 30, 42)], BONE = [mm(52, -20, 74), mm(30, 25, 38)], JOWL = [mm(44, -90, 50), mm(34, 24, 44)], SIDES = [mm(22, -106, 84), mm(22, 20, 26)], CHINS = [mm(34, -86, 80), mm(26, 34, 34)], TIP = [mm(0, -110, 88), mm(34, 24, 28)], UNDER = [mm(0, -112, 44), mm(48, 22, 46)], WINGS = [mm(13, -39, 108), mm(13, 15, 20)], NOSE = [mm(0, -37, 120), mm(18, 20, 24)], BRIDGE = [mm(0, -8, 108), mm(11, 17, 20)], RIDGE = [mm(24, 25, 102), mm(40, 13, 26)], TEMPLE = [mm(66, 42, 40), mm(30, 34, 50)], WALLS = [mm(8, -14, 104), mm(9, 20, 22)], MOUTH = [mm(0, -67, 92), mm(40, 19, 60)];

const HEAVY = [[FLESH, mm(11, -4, 4)], [JOWL, mm(3, -5, 2)], [CHINS, mm(6, -1, 5)], [CORNER, mm(4, 0, 0)], [SIDES, mm(4, -1, 1)], [UNDER, mm(0, -14, 9)], [WINGS, mm(2, 0, 0)], [NOSE, mm(0, 0, 1.5)]], THIN = [[CHEEK, mm(-4.5, 0, -2)], [JOWL, mm(-2.5, 0, 0)], [CORNER, mm(-1.5, 0, 0)], [BONE, mm(0.8, 0, 0.8)]];

const OWN = [[CORNER, mm(5, 0, 0), "jaw"], [CORNER, mm(0, 3, 0), "jaw"], [SIDES, mm(4.5, 0, 0), "chin"], [TIP, mm(0, -2.5, 2), "chin"], [BONE, mm(3, 0, 1.5), "cheeks"], [CHEEK, mm(3, 0, 1.5), "cheeks"], [WINGS, mm(3.6, 0, 0), "nose"], [NOSE, mm(0, -3.5, 0.4), "nose"], [NOSE, mm(0, 0.8, 4.5), "nose"], [BRIDGE, mm(0, 0, 4), "nose"], [RIDGE, mm(0, -1.5, 3.5), "brow"], [TEMPLE, mm(2, 0, 0), "wide"], [WALLS, mm(2.2, 0, 0), "nose"], [MOUTH, mm(0, 2.5, 0), "long"]];

const nth = (hash, i) => { let h = Math.imul(hash ^ Math.imul(i + 1, 0x9e3779b1), 0x85ebca6b); h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35); const v = (((h ^ (h >>> 16)) >>> 0) / 0xffffffff) * 2 - 1; return (v < 0 ? -0.4 : 0.4) + 0.6 * v; };

const far = (P, W) => (young(P) ? 0.4 : W.man ? 1 : 0.6);
export function movesOf(P, W) {
  const hash = hashOf(selfOf(P)), heavy = heavyOf(P), thin = Math.min(1, Math.max(0, 0.95 - (P.body.bulk ?? 1)) / 0.2) * (1 - heavy), of = (list, by) => (by > 0 ? list.map(([[at, r], to]) => [at, r, to.map((v) => v * by)]) : []);
  return [...of(HEAVY, heavy * (young(P) ? 0.5 : 1)), ...of(THIN, thin), ...OWN.flatMap(([[at, r], to, word], i) => { const by = P.head[word] === PLAIN.head[word] ? nth(hash, i) * far(P, W) : 0; return by ? [[at, r, to.map((v) => v * by)]] : []; })];
}

const RESTS = [["eyes", "apart", F.eyeX, 0.04, 0], ["eyes", "wide", F.eyeWide, 0.07, 0], ["eyes", "tilt", F.eyeTilt, 0, 0.06], ["mouth", "wide", F.mouthWide, 0.1, 0], ["mouth", "curve", F.curve, 0, 0.11]];
export function rested(P, f, W) {
  if (W.own >= 0 || P.face.own) return f;
  const o = Float32Array.from(f), hash = hashOf(selfOf(P));
  if (P.raw?.face?.mouth?.curve === undefined) o[F.curve] *= 0.28;
  RESTS.forEach(([part, word, i, times, plus], k) => { if (P.raw?.face?.[part]?.[word] !== undefined) return; const by = nth(hash, OWN.length + k) * far(P, W); o[i] = o[i] * (1 + times * by) + plus * by; });
  return o;
}

export function moved(q, n, moves) {
  for (const [[cx, cy, cz], [rx, ry, rz], [dx, dy, dz]] of moves) for (let o = 0; o < n * 3; o += 3) {
    const y = (q[o + 1] - cy) / ry, z = (q[o + 2] - cz) / rz; let d = y * y + z * z; if (d >= 1) continue;
    const x = q[o], out = Math.abs(x) - cx, e = cx > 0.03 && out > 0 ? 0 : out / rx; d += e * e; if (d >= 1) continue;
    const w = (1 - d) * (1 - d); q[o] = x + (x < 0 ? -dx : dx) * w * (dx && cx > 0 ? Math.min(1, Math.abs(x) / 0.008) : 1); q[o + 1] += dy * w; q[o + 2] += dz * w; }
}

;$run.rule=2;$module("avatar/ownface.js",$m,{});
