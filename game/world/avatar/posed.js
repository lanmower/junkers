import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./posed.js";$run.rule=3;
import { BI, MATTER, TALL, bodyOf, place, shares, v3 } from "./person.js";
import { glimpse } from "./glimpse.js";
import { TOPS, formed } from "./outline.js";
const bytes = (n) => [(n >> 16) & 255, (n >> 8) & 255, n & 255], half = (a, b, k) => [[a, 1 - k], [b, k]];

const trunk = (t) => half("hips", "chest", Math.min(1, Math.max(0, (t - 0.93) / 0.2))), head = () => [["head", 1]], SIDED = { 1: "left", [-1]: "right" };
const limb = (up, at, bone, down, to) => (t, n) => (t <= at ? half(n + up, n + bone, up === bone ? 1 : 0.5) : t >= down ? half(n + bone, n + to, to === bone ? 0 : 0.5) : [[n + bone, 1]]);

const fork = (t) => Math.min(1, Math.max(0, (t - 0.74) / 0.13)), hips = (t, n, x) => { const l = Math.min(1, Math.max(0, 0.5 + 8 * x)), k = 1 - fork(t); return [["hips", 1 - k], ["leftUpperLeg", k * l], ["rightUpperLeg", k * (1 - l)]]; }, shank = limb("LowerLeg", 0.51, "UpperLeg", 9, "UpperLeg");
const ON = [head, (t) => half("chest", "head", (t - 1.36) / 0.14), head, head, head, head, trunk, trunk, hips, limb("UpperArm", -1, "UpperArm", 0.25, "LowerArm"), limb("UpperArm", 0.25, "LowerArm", 0.45, "Hand"), limb("LowerArm", 0.45, "Hand", 9, "Hand"), (t, n) => (t > 0.51 ? half(n + "UpperLeg", "hips", fork(t)) : shank(t, n)), limb("Foot", 0.07, "LowerLeg", 0.51, "UpperLeg"), (t, n) => [[n + "Foot", 1]],
  (t, n, x, long) => { const legs = Math.min(1, 1.5 * t), l = Math.min(1, Math.max(0, 0.5 + 2.5 * x)), low = t * long > 0.45; return [["hips", 1 - 0.8 * legs], [low ? "leftLowerLeg" : "leftUpperLeg", 0.8 * legs * l], [low ? "rightLowerLeg" : "rightUpperLeg", 0.8 * legs * (1 - l)]]; }, (t) => half("chest", "hips", 0.6 * t), head];

export function onBones(m, P, text, ratios) {
  const sk = bodyOf(P, ratios), { tones, long } = glimpse(text), skin = tones[1]; m.dye(...shares([0, 2, 6, 9, 8, 13, 14, 0].map((k) => bytes(Math.max(tones[k], 0)))));
  
  const hem = tones[15] < 0 ? 9 : TOPS[0] - long[0] + 0.08;
  formed(Math.PI / 4, (part, s, t, at, n) => {
    const tone = tones[part]; if (tone < 0) return () => {}; m.part?.(part); const own = tone === skin, [r, g, b] = (own ? P.skin.tone : bytes(tone)).map((v) => v / 255), mat = (own ? MATTER.skin : MATTER.cloth) / 255;
    if (part > 14) at[1] -= t * long[part - 15]; else if (part === 12 || part === 13) at[1] = t = Math.min(t, hem); const on = (part === 8 && hem < 9 ? trunk : ON[part])(t, SIDED[s], at[0], long[0]).filter((w) => w[1] > 0), p = on.reduce((q, [bone, w]) => v3.add(q, v3.mul(place(sk, BI[bone], at), w)), [0, 0, 0]), B = [0, 1, 2, 3].map((k) => (on[k] ? BI[on[k][0]] : 0)), W = [0, 1, 2, 3].map((k) => on[k]?.[1] ?? 0);
    const row = [-p[0] / TALL, p[1] / TALL - 0.5, -p[2] / TALL, -n[0], n[1], -n[2], 1, r, g, b, mat, r, g, b, 0, 0, 0, ...B, ...W, 0, 0, 200, 20, 0, B[0], own ? 1 : 0], lays = () => m.vertex(...row); lays(); return lays;
  });
}

;$run.rule=2;$module("avatar/posed.js",$m,{});
