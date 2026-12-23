import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./plans.js";$run.rule=3;


"no things";
import { A45, BI, BONES, HANGS, J0, KNUCKLE, NB, TALL, TIPS, clamp, handAt, mix, place, smooth } from "./person.js";
import { cross, dot, norm as unit, sub } from "../lib/vectors.mjs";
const D = Math.PI / 180;

const rx = (a) => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, c, -s, 0, s, c]; }, ry = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 1, 0, -s, 0, c]; }, rz = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, -s, 0, s, c, 0, 0, 0, 1]; };
function mul(A, B) { const o = new Array(9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o[i * 3 + j] = A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j]; return o; }
const go = (A, p) => [A[0] * p[0] + A[1] * p[1] + A[2] * p[2], A[3] * p[0] + A[4] * p[1] + A[5] * p[2], A[6] * p[0] + A[7] * p[1] + A[8] * p[2]], I = [1, 0, 0, 0, 1, 0, 0, 0, 1];








const CHAIN = ["leftUpperLeg", "leftLowerLeg", "leftFoot", "rightUpperLeg", "rightLowerLeg", "rightFoot"];

const LLAMA = {
  R: { torso: 1.6, legs: 0.98, arms: 1.46, neck: 2.6, wide: 0.95, bulk: 1, hands: 0.9, feet: 0.9, head: 0.95 }, neck: 40, head: 14, fore: [1.25, 0.85], hind: [1.3, 0.9], hoof: 1, limb: { UpperArm: 30, LowerArm: -3, Hand: 3, Fingers: -64, UpperLeg: -28, LowerLeg: 30, Foot: 64 },
  wide: [0.06, 0.115, 0.135, 0.13, 0.128, 0.136, 0.142, 0.136, 0.116, 0.09, 0.076, 0.068], back: [0.065, 0.112, 0.118, 0.104, 0.096, 0.096, 0.104, 0.116, 0.122, 0.122, 0.11, 0.086], belly: [0.04, 0.075, 0.11, 0.13, 0.15, 0.175, 0.2, 0.2, 0.175, 0.13, 0.1, 0.076],
};

function rowTail(name, k, curves, matter = "fur") { return ({ name, on: "tail", matter, blend: 0.02, shapes: curves.map(({ points, r, ...more }) => ({ shape: "curve", points: points.map((p) => p.map((v) => v * k)), r: r.map((x) => Math.max(0.002, x * k)), ...more })) }); }

function hairTail(k = 1, two) { return rowTail("hair tail", k, [{ points: [[0, 0.012, 0.02], [0, -0.012, -0.05], [0, -0.07, -0.09]], r: [0.036, 0.03] }, ...[-2, -1, 0, 1, 2].map((j) => { const e = Math.abs(j); return { points: [[0.008 * j, -0.04, -0.07], [0.016 * j, -0.15, -0.1], [0.024 * j, -0.28 + 0.02 * e, -0.105], [0.028 * j, -0.4 + 0.04 * e, -0.095]], r: [0.03 - 0.003 * e, 0.011], flat: 0.6, ...(j % 2 && two ? { tone: two } : {}) }; })]); }

function pathTail(name, P, tip, R) { return (k = 1, two, rings = 1, matter) => {
  const n = P.length - 1, lerp = (a, b, t) => a * (1 - t) + b * t, at = (q) => { const j = Math.min(n - 1, Math.floor(q)); return P[j].map((v, e) => lerp(v, P[j + 1][e], q - j)); }, wide = (q) => (q < tip ? lerp(R[0], R[1], q / tip) : lerp(R[1], R[2], (q - tip) / (n - tip)));
  const cuts = rings > 1 ? Array.from({ length: 2 * rings + 1 }, (_, j) => (j * n) / (2 * rings)) : [0, tip, n];
  return rowTail(name, k, cuts.slice(1).map((b, j) => { const a = cuts[j], inner = P.filter((_, i) => i > a && i < b); return { points: [at(a), ...(inner.length ? inner : [at((a + b) / 2)]), at(b)], r: [wide(a), wide(b)], ...(j % 2 && two ? { tone: two } : {}) }; }), matter);
}; }

const brushTail = pathTail("brush tail", [[0, 0.012, 0.02], [0, -0.03, -0.07], [0, -0.12, -0.14], [0, -0.22, -0.18], [0, -0.31, -0.2], [0, -0.4, -0.19]], 3, [0.034, 0.058, 0.014]);

const slimTail = pathTail("slim tail", [[0, 0.01, 0.015], [0, -0.02, -0.09], [0, -0.1, -0.2], [0, -0.2, -0.3], [0, -0.27, -0.41], [0, -0.27, -0.52], [0, -0.21, -0.6]], 5, [0.026, 0.022, 0.018]);

const bush = pathTail("bush tail", [[0, 0.012, 0.02], [0, -0.01, -0.1], [0, 0.07, -0.22], [0, 0.23, -0.3], [0, 0.42, -0.3], [0, 0.55, -0.24], [0, 0.6, -0.33]], 3, [0.05, 0.115, 0.05]), bushTail = (k, two, rings) => bush(k, two, rings);

const CAT = {
  R: { torso: 1.35, legs: 0.58, arms: 0.8, neck: 0.95, bulk: 1, hands: 1.1, feet: 0.9, head: 0.9 }, neck: 50, head: 4, fore: [1.1, 1.05], hind: [1.05, 1.05], ruff: 0.7,
  wide: [0.05, 0.095, 0.112, 0.108, 0.1, 0.106, 0.116, 0.116, 0.106, 0.094, 0.086, 0.08], back: [0.055, 0.095, 0.098, 0.09, 0.084, 0.084, 0.09, 0.096, 0.1, 0.1, 0.097, 0.092], belly: [0.035, 0.06, 0.078, 0.08, 0.088, 0.11, 0.14, 0.158, 0.146, 0.12, 0.1, 0.09],
};

function domeShell() { return ({ name: "shell", on: "spine", matter: "leather", blend: 0.02, shapes: [{ shape: "ball", at: [0, -0.03, -0.085], r: [0.145, 0.33, 0.07] }, { shape: "ball", at: [0, -0.03, -0.075], r: [0.16, 0.35, 0.022] }] }); }

const lizardTail = pathTail("lizard tail", [[0, 0.01, 0.03], [0, -0.02, -0.1], [0, -0.09, -0.26], [0, -0.17, -0.44], [0, -0.22, -0.64], [0, -0.24, -0.84]], 3, [0.078, 0.042, 0.007]);

const switchTail = pathTail("switch tail", [[0, 0.012, 0.02], [0, -0.02, -0.05], [0, -0.12, -0.075], [0, -0.24, -0.08], [0, -0.33, -0.078], [0, -0.42, -0.074]], 4, [0.024, 0.011, 0.03]);

const tuftTail = pathTail("tuft tail", [[0, 0.012, 0.02], [0, -0.015, -0.045], [0, -0.07, -0.062], [0, -0.13, -0.066], [0, -0.17, -0.066]], 3, [0.024, 0.011, 0.018]);

const stubTail = pathTail("stub tail", [[0, 0.012, 0.02], [0, -0.015, -0.045], [0, -0.06, -0.06], [0, -0.11, -0.064]], 2, [0.03, 0.022, 0.014]);

const ropeTail = pathTail("switch tail", [[0, 0.012, 0.02], [0, -0.02, -0.05], [0, -0.11, -0.07], [0, -0.21, -0.074], [0, -0.29, -0.072], [0, -0.36, -0.068]], 4, [0.042, 0.016, 0.026]);

const OX = {
  R: { torso: 1.2, legs: 0.6, arms: 0.78, neck: 1.25, wide: 1.1, bulk: 1.15, hands: 1, feet: 0.9, head: 0.84 }, neck: 66, head: 14, fore: [1.2, 0.95], hind: [1.2, 0.95], hoof: 1,
  wide: [0.07, 0.125, 0.142, 0.145, 0.148, 0.15, 0.15, 0.142, 0.126, 0.108, 0.098, 0.09], back: [0.065, 0.108, 0.108, 0.1, 0.096, 0.098, 0.106, 0.114, 0.12, 0.124, 0.12, 0.112], belly: [0.045, 0.085, 0.13, 0.16, 0.185, 0.205, 0.215, 0.21, 0.185, 0.16, 0.135, 0.11],
};

const LIZARD = {
  R: { torso: 1.4, legs: 0.44, arms: 0.62, neck: 1.1, bulk: 1.1, hands: 1.15, feet: 1, head: 0.84 }, neck: 62, head: 4, fore: [1.1, 1.05], hind: [1.05, 1.05],
  wide: [0.05, 0.09, 0.112, 0.118, 0.122, 0.126, 0.126, 0.12, 0.106, 0.094, 0.088, 0.084], back: [0.05, 0.08, 0.084, 0.08, 0.078, 0.08, 0.084, 0.088, 0.09, 0.09, 0.088, 0.086], belly: [0.035, 0.055, 0.07, 0.085, 0.1, 0.112, 0.12, 0.12, 0.112, 0.1, 0.092, 0.088],
};

const SPRAWL = { ...LIZARD, out: [76, 76], limb: { UpperArm: 36, LowerArm: -20, Hand: -58, Fingers: -70, UpperLeg: -37, LowerLeg: 45, Foot: 14 } };

const POSTS = {
  limb: { UpperArm: 8, LowerArm: -2, Hand: 3, Fingers: 3, UpperLeg: -6, LowerLeg: 7, Foot: 8 }, palm: 2.4, sole: [0.45, 0.65],
  foreleg: [[-0.15, 0.036, 0.054, 0.06], [-0.05, 0.053, 0.072, 0.08], [0.05, 0.06, 0.072, 0.078], [0.14, 0.06, 0.07, 0.076], [0.22, 0.06, 0.068, 0.074], [0.33, 0.06, 0.066, 0.07], [0.42, 0.06, 0.064, 0.068], [0.47, 0.06, 0.064, 0.068], [0.52, 0.08, 0.064, 0.068]],
  hindleg: [[-0.1, 0.044, 0.07, 0.066], [0, 0.06, 0.082, 0.084], [0.12, 0.06, 0.08, 0.082], [0.24, 0.06, 0.078, 0.08], [0.36, 0.06, 0.074, 0.078], [0.43, 0.06, 0.072, 0.076], [0.55, 0.06, 0.07, 0.074], [0.7, 0.058, 0.066, 0.07], [0.815, 0.058, 0.066, 0.07]],
};

const RHINO = {
  R: { torso: 1.7, legs: 0.53, arms: 0.6, neck: 0.9, wide: 1.62, bulk: 1.45, hands: 2.6, feet: 5.5, head: 1.05 }, neck: 84, head: 12, ...POSTS,
  wide: [0.092, 0.155, 0.178, 0.184, 0.186, 0.189, 0.189, 0.184, 0.175, 0.163, 0.152, 0.138], back: [0.075, 0.118, 0.126, 0.122, 0.12, 0.124, 0.134, 0.146, 0.154, 0.152, 0.14, 0.124], belly: [0.05, 0.093, 0.18, 0.226, 0.244, 0.248, 0.245, 0.236, 0.216, 0.188, 0.159, 0.134],
};
export const PLANS = {
  four: {
    lies: true, shoulder: [0.62, 0.085], hip: [0.82, 0.02], tail: [-0.085, 0.075], trunk: { hips: 75, spine: 88, chest: 97 }, limb: { UpperArm: 36, LowerArm: -10, Hand: 8, Fingers: -70, UpperLeg: -37, LowerLeg: 39, Foot: 68 },
    builds: {
      wolf: {
        of: /\b(?:wol(?:f|ves)|dogs?|pup(?:s|py|pies)?|hounds?|fox(?:es)?|coyotes?|jackals?|hyenas?|husk(?:y|ies)|raccoons?)\b/i, R: { torso: 1.25, legs: 0.6, arms: 0.88, neck: 1.55, bulk: 1.12, hands: 1.15, feet: 0.95, head: 0.78 }, neck: 54, head: 6, fore: [1.15, 1.1], hind: [1.1, 1.1], ruff: 1, grows: brushTail,
        wide: [0.05, 0.1, 0.122, 0.118, 0.106, 0.114, 0.13, 0.132, 0.12, 0.106, 0.097, 0.088], back: [0.06, 0.1, 0.106, 0.1, 0.094, 0.094, 0.102, 0.11, 0.118, 0.122, 0.118, 0.108], belly: [0.035, 0.06, 0.07, 0.068, 0.075, 0.12, 0.185, 0.218, 0.205, 0.162, 0.118, 0.085],
      },
      
      squirrel: { of: /\bsquirrels?\b/i, ...CAT, grows: bushTail, coat: 0.45, carried: 1, upright: 1, was: "cat" },
      cat: { of: /\b(?:cats?|kitt(?:y|ens?)|lion(?:s|ess)?|tigers?|leopards?|jaguars?|panthers?|cheetahs?|lynx|cougars?|pumas?|mouse|mice|rats?|weasels?|ferrets?|otters?|monkeys?)\b/i, ...CAT, grows: slimTail, coat: 0.45 },
      
      rabbit: {
        of: /\b(?:rabbits?|hares?|bunn(?:y|ies))\b/i, R: { torso: 1.05, legs: 0.32, arms: 0.5, neck: 0.6, bulk: 1.25, hands: 1, feet: 1.3, head: 1.15 }, neck: 62, head: 10, fore: [1, 0.9], hind: [1.6, 1.3], ruff: 0.5, tail: [-0.225, 0.04], limb: { UpperArm: 30, LowerArm: -8, Hand: 8, Fingers: -70, UpperLeg: -72, LowerLeg: 28, Foot: 8 }, was: "cat",
        wide: [0.055, 0.1, 0.126, 0.132, 0.13, 0.126, 0.12, 0.112, 0.1, 0.09, 0.082, 0.074], back: [0.058, 0.1, 0.128, 0.134, 0.128, 0.118, 0.108, 0.098, 0.092, 0.088, 0.084, 0.08], belly: [0.045, 0.075, 0.098, 0.112, 0.122, 0.13, 0.134, 0.13, 0.118, 0.102, 0.09, 0.08],
      },
      horse: {
        of: /\b(?:horses?|pon(?:y|ies)|stallions?|mares?|unicorns?|zebras?|donkeys?|mules?|pegas(?:us|i))\b/i, R: { torso: 1.6, legs: 0.74, arms: 1.1, neck: 2.65, bulk: 1.3, hands: 0.9, feet: 0.9, head: 1.1 }, neck: 38, head: 22, fore: [1.15, 0.65], hind: [1.25, 0.7], hoof: 1, limb: LLAMA.limb, grows: hairTail, dark: 0.4, coat: 0.3, crest: 1, guarded: LLAMA,
        wide: [0.07, 0.13, 0.15, 0.148, 0.146, 0.15, 0.152, 0.146, 0.13, 0.105, 0.082, 0.068], back: [0.075, 0.125, 0.132, 0.116, 0.106, 0.104, 0.11, 0.124, 0.136, 0.15, 0.165, 0.1], belly: [0.045, 0.085, 0.125, 0.15, 0.175, 0.2, 0.22, 0.225, 0.215, 0.19, 0.11, 0.075],
      },
      deer: { of: /\b(?:deer|stags?|elks?|moose|goats?|rams?|antelopes?|gazelles?|reindeer|kirin|qilin)\b/i, ...LLAMA, was: "horse" },
      llama: { of: /\b(?:llamas?|alpacas?|camels?|giraffes?)\b/i, ...LLAMA, was: "horse" },
      bear: {
        of: /\b(?:bears?|grizzly|pandas?|gorillas?|badgers?|wolverines?|sloths?|yetis?)\b/i, R: { torso: 1.15, legs: 0.58, arms: 0.72, neck: 1.1, wide: 1.1, bulk: 1.3, hands: 1.25, feet: 1.1, head: 0.86 }, neck: 62, head: 4, fore: [1.15, 1.15], hind: [1.1, 1.15], ruff: 0.9,
        wide: [0.07, 0.125, 0.142, 0.142, 0.14, 0.146, 0.152, 0.15, 0.138, 0.126, 0.118, 0.108], back: [0.07, 0.115, 0.12, 0.112, 0.108, 0.112, 0.126, 0.14, 0.144, 0.14, 0.132, 0.122], belly: [0.045, 0.08, 0.11, 0.13, 0.15, 0.175, 0.205, 0.22, 0.205, 0.175, 0.15, 0.125],
      },
      
      elephant: {
        of: /\b(?:mammoths?|elephants?)\b/i, R: { torso: 1.8, legs: 0.8, arms: 1.04, neck: 0.7, wide: 1.72, bulk: 1.5, hands: 2.65, feet: 5, head: 2 }, neck: 70, head: 4, ...POSTS, fore: [1, 1.05], hind: [1, 1.05], grows: ropeTail, was: "bear",
        wide: [0.116, 0.16, 0.18, 0.187, 0.188, 0.191, 0.191, 0.187, 0.175, 0.161, 0.147, 0.13], back: [0.08, 0.125, 0.14, 0.146, 0.148, 0.148, 0.146, 0.142, 0.136, 0.13, 0.122, 0.11], belly: [0.05, 0.097, 0.2, 0.258, 0.276, 0.28, 0.276, 0.273, 0.252, 0.218, 0.174, 0.135],
      },
      ox: { of: /\b(?:cows?|bulls?|ox(?:en)?|buffalo(?:es)?|bisons?)\b/i, ...OX, grows: switchTail, coat: 0.3 },
      
      pig: { of: /\b(?:pigs?|hogs?|boars?|sheep|lambs?)\b/i, ...OX, was: "ox" },
      
      rhino: { of: /\b(?:rhinos?|rhinoceros)\b/i, ...RHINO, fore: [1, 1.05], hind: [1, 1.05], grows: tuftTail, was: "ox" },
      hippo: {
        of: /\b(?:hippos?|hippopotamus)\b/i, ...RHINO, R: { ...RHINO.R, legs: 0.5, arms: 0.56, wide: 1.85, hands: 2.85, feet: 6.45, head: 1.6 }, grows: stubTail, was: "ox",
        wide: [0.14, 0.19, 0.202, 0.208, 0.211, 0.213, 0.213, 0.208, 0.198, 0.185, 0.172, 0.156], back: [0.09, ...RHINO.back.slice(1)], belly: [0.145, 0.2, 0.2, 0.256, 0.274, 0.279, 0.276, 0.267, 0.241, 0.206, 0.168, 0.138],
      },
      
      lizard: { of: /\b(?:lizards?|geckos?|iguanas?|salamanders?|newts?|crocodiles?|alligators?|komodo|chameleons?|axolotls?)\b/i, ...SPRAWL, grows: lizardTail, guarded: LIZARD },
      
      frog: {
        of: /\b(?:frogs?|toads?)\b/i, R: { torso: 0.8, legs: 0.36, arms: 0.7, neck: 0.65, wide: 1.25, bulk: 1.3, hands: 1.2, feet: 1.6, head: 1.25 }, neck: 70, head: 4, fore: [1, 0.9], hind: [1.2, 1], out: [28, 56], limb: { UpperArm: 14, LowerArm: -4, Hand: -50, Fingers: -70, UpperLeg: -58, LowerLeg: 40, Foot: 8 }, was: "lizard",
        wide: [0.07, 0.12, 0.145, 0.15, 0.15, 0.146, 0.14, 0.132, 0.122, 0.112, 0.104, 0.098], back: [0.05, 0.08, 0.09, 0.092, 0.09, 0.088, 0.086, 0.084, 0.082, 0.08, 0.078, 0.076], belly: [0.04, 0.07, 0.09, 0.1, 0.108, 0.112, 0.112, 0.108, 0.1, 0.092, 0.086, 0.082],
      },
      
      turtle: {
        of: /\b(?:turtles?|tortoises?)\b/i, ...LIZARD, R: { torso: 0.85, legs: 0.17, arms: 0.3, neck: 1, wide: 1.5, bulk: 1.15, hands: 0.6, feet: 0.5, head: 0.8 }, fore: [1.5, 1.4], hind: [1.5, 1.4], out: [82, 82], limb: { UpperArm: 20, LowerArm: -8, Hand: -58, Fingers: -70, UpperLeg: -20, LowerLeg: 20, Foot: 10 }, shell: domeShell, dark: 0.6, was: "lizard",
        wide: [0.07, 0.12, 0.14, 0.146, 0.148, 0.146, 0.142, 0.136, 0.126, 0.112, 0.1, 0.088], back: [0.035, 0.045, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.048, 0.046, 0.044], belly: [0.035, 0.05, 0.058, 0.062, 0.064, 0.066, 0.066, 0.064, 0.06, 0.056, 0.052, 0.048],
      },
      dragon: { of: /\b(?:dragons?|drakes?|wyverns?|dinosaurs?|raptors?)\b/i, ...LIZARD, grows: lizardTail, was: "lizard" },
    },
  },
  
  tail: {
    chain: CHAIN, pitch: [10, 40, 80, 92, 90, 88], yaw: [0, 0, 10, -9, 9, -7], trunk: { hips: 3, spine: 0, chest: -3 }, neck: 0, head: 0, arm: [-37, -14],
    builds: {
      naga: { of: /\b(?:nagas?|mermaids?|mermen|merm[ae]n|lamias?|sirens?)\b/i, R: { legs: 1.5 }, tail: [0.145, 0.138, 0.122, 0.1, 0.075, 0.046, 0.012] },
      snake: { of: /\b(?:snakes?|serpents?|cobras?|vipers?|pythons?|eels?|worms?|wyrms?|caterpillars?)\b/i, R: { legs: 1.9, torso: 0.8, sh: 0.5, neck: 1.2 }, tail: [0.12, 0.118, 0.11, 0.094, 0.07, 0.044, 0.01], round: [0.12, 0.115, 0.112, 0.105, 0.085] },
      slug: { of: /\b(?:slugs?|snails?|leech(?:es)?)\b/i, creeps: true, R: { legs: 1.1, torso: 0.8, sh: 0.5, neck: 1.1 }, tail: [0.15, 0.155, 0.15, 0.13, 0.1, 0.065, 0.014], round: [0.135, 0.132, 0.125, 0.11, 0.09] },
    },
  },
  float: {
    chain: CHAIN, over: 0.14, pitch: [2, 4, 8, 14, 24, 36], yaw: [0, 0, 0, 0, 0, 0], trunk: { hips: 0, spine: 0, chest: 0 }, neck: 0, head: 0, arm: [-30, -24],
    builds: {
      ghost: { of: /\b(?:ghosts?|spirits?|wisps?|jelly(?:fish)?|specters?|wraiths?)\b/i, R: { legs: 0.85 }, tail: [0.155, 0.158, 0.148, 0.124, 0.09, 0.05, 0.008], round: [0.15, 0.135, 0.12, 0.075, 0.055] },
      genie: { of: /\b(?:genies?|djinns?|jinns?)\b/i, R: { legs: 0.85 }, tail: [0.15, 0.15, 0.14, 0.118, 0.086, 0.05, 0.008] },
    },
  },
};

export function buildOf(plan, words, grown = false) { const B = PLANS[plan].builds; for (const w of words) for (const n in B) if (typeof w === "string" && B[n].of.test(w)) return grown ? n : B[n].was ?? n; return Object.keys(B)[0]; }

const STEPS = [0.78, 0.83, 0.88, 0.95, 1.03, 1.11, 1.2, 1.28, 1.35, 1.41, 1.46, 1.52];
export function specOf(plan, build, grown = false) { const { builds, ...p } = PLANS[plan], { of: _of, was: _was, grows: _grows, coat: _coat, shell: _shell, guarded, ...own } = builds[build] ?? Object.values(builds)[0], b = !grown && guarded ? guarded : own; if (p.chain) return { shoulder: [1, 0], hip: [1, 0], tail: [0, 0.09], ...p, ...b, parent: Object.fromEntries([...p.chain.slice(1), "tail"].map((n, k) => [n, p.chain[k]])) }; const thick = (T, m, x0, x1) => (m ? T.map(([t, ...w]) => [t, ...w.map((v) => v * mix(m[0], m[1], smooth(x0, x1, t)))]) : T); return { ...p, ...b, TRUNK: STEPS.map((t, i) => [t, b.wide[i], b.back[i], b.belly[i]]), FORE: thick(b.foreleg ?? FORE, b.fore, 0.05, 0.4), HIND: thick(b.hindleg ?? HIND, b.hind, 0.1, 0.5), grown }; }

export function stanceOf(p, J, S) {
  if (p.chain) return chainOf(p, J, S);
  const at = (tilt) => {
    const R = new Array(NB), P = new Array(NB);
    for (let b = 0; b < NB; b++) {
      const n = BONES[b], s = n.startsWith("left") ? 1 : n.startsWith("right") ? -1 : 0, w = n.replace(/^(left|right)/, "");
      if (p.trunk[n] !== undefined) R[b] = rx(p.trunk[n] * D + tilt); else if (n === "neck") R[b] = rx(p.neck * D); else if (n === "head") R[b] = rx(p.head * D);
      else if (w === "UpperArm" || w === "LowerArm") R[b] = mul(rx(p.limb[w] * D), mul(ry(w === "LowerArm" ? -s * 45 * D : 0), rz(-s * 45 * D)));
      else if (w === "Hand") R[b] = mul(rx(p.limb.Hand * D), mul(ry(-s * 90 * D), rz(-s * 45 * D)));
      else if (b >= 20) R[b] = mul(rx(p.limb.Fingers * D), mul(ry(-s * 90 * D), rz(-s * 45 * D)));
      else if (s) R[b] = rx(p.limb[w] * D); else R[b] = I;
      
      const out = p.out?.[w === "UpperArm" ? 0 : w === "UpperLeg" ? 1 : 2]; if (out) R[b] = mul(rz(s * out * D), R[b]);
      const h = HANGS[b]; if (h < 0) { P[b] = [0, 0, 0]; continue; } const v = go(R[h], [J[b][0] - J[h][0], J[b][1] - J[h][1], J[b][2] - J[h][2]]); P[b] = [P[h][0] + v[0], P[h][1] + v[1], P[h][2] + v[2]];
    }
    const low = (b, o) => { const s = S[b], v = go(R[b], [o[0] * s[0], o[1] * s[1], o[2] * s[2]]); return [P[b][1] + v[1], P[b][2] + v[2]]; };
    
    const hind = low(BI.leftFoot, ballOf(p)), fore = low(BI.leftHand, SOLE.fore); return { R, P, hind, fore };
  };
  let a = -0.7, b = 0.7; for (let k = 0; k < 24; k++) { const m = (a + b) / 2, t = at(m); if (t.fore[0] > t.hind[0]) a = m; else b = m; }
  const t = at((a + b) / 2), y = -t.hind[0], z = -(t.hind[1] + t.fore[1]) / 2; for (const q of t.P) { q[1] += y; q[2] += z; } t.P[0] = [0, 0, 0]; return { R: t.R, J: t.P, spec: p, tilt: (a + b) / 2 };
}

function chainOf(p, J, S) {
  const R = new Array(NB), P = new Array(NB), first = J[BI[p.chain[0]]], u = first[1] / 6, thick = (k) => p.tail[k] * S[BI[p.chain[0]]][0];
  for (let b = 0; b < NB; b++) {
    const n = BONES[b], s = n.startsWith("left") ? 1 : n.startsWith("right") ? -1 : 0, k = p.chain.indexOf(n), up = p.parent[n] !== undefined ? BI[p.parent[n]] : HANGS[b];
     const lain = p.over === undefined && k > 2 ? Math.PI / 2 - Math.asin(clamp((thick(k) - thick(k + 1)) / u)) : null; if (k >= 0) R[b] = mul(ry(p.yaw[k] * D), rx(lain ?? p.pitch[k] * D)); else if (p.trunk[n] !== undefined) R[b] = rx(p.trunk[n] * D); else if (n === "neck") R[b] = rx(p.neck * D); else if (n === "head") R[b] = rx(p.head * D);
    else if (/UpperArm$/.test(n)) R[b] = rz(s * p.arm[0] * D); else if (s) R[b] = mul(rx(p.arm[1] * D), rz(s * p.arm[0] * D)); else R[b] = I;
    
    if (n.startsWith("tail")) { R[b] = mul(R[BI[p.chain[5]]], rx(-90 * D)); if (n === "tail") { const v = go(R[up], [0, -u, 0]); P[b] = P[up].map((x, e) => x + v[e]); continue; } }
    if (up < 0) { P[b] = [0, 0, 0]; continue; } const v = go(R[up], [J[b][0] - J[up][0], J[b][1] - J[up][1], J[b][2] - J[up][2]]); P[b] = [P[up][0] + v[0], P[up][1] + v[1], P[up][2] + v[2]];
  }
  const b = BI[p.chain[5]], e = go(R[b], [0, -u, 0]), tip = P[b].map((v, i) => v + e[i]), y = (p.over ?? 0) * first[1] - Math.min(...curved([...p.chain.map((n) => P[BI[n]]), tip].map((q, k) => [...q, thick(k)])).map((q) => q[1] - q[3])); for (const q of [...P, tip]) q[1] += y; P[0] = [0, 0, 0];
  return { R, J: P, spec: p, tilt: 0, tip };
}

function curved(dots) {
  const n = dots.length - 1, far = dots.slice(1).map((b, i) => Math.hypot(...[0, 1, 2].map((e) => b[e] - dots[i][e])) || 1e-6), goes = dots.map((_, i) => [0, 1, 2, 3].map((e) => { const a = i ? (dots[i][e] - dots[i - 1][e]) / far[i - 1] : 0, b = i < n ? (dots[i + 1][e] - dots[i][e]) / far[i] : 0; return !i ? b : i === n ? a : (a * far[i] + b * far[i - 1]) / (far[i - 1] + far[i]); }));
  return dots.flatMap((p, i) => (i === n ? [p] : [0, 1 / 3, 2 / 3].map((t) => p.map((v, e) => { const d = dots[i + 1][e] - v, a = goes[i][e] * far[i], b = goes[i + 1][e] * far[i]; return v + t * (a + t * (3 * d - 2 * a - b + t * (a + b - 2 * d))); }))));
}
const SOLE = { hind: [0, -0.098, 0.125], fore: [0.068, -0.097, 0] };

const ballOf = (p) => (p.sole ? [0, -0.09, SOLE.hind[2] * p.sole[0]] : SOLE.hind);

export function posedAt(st, sk, b, p) { const j = sk.J[b], v = go(st.R[b], [p[0] - j[0], p[1] - j[1], p[2] - j[2]]), q = st.J[b]; return [q[0] + v[0], q[1] + v[1], q[2] + v[2]]; }

export const turnsAt = (sk, b, d) => go(sk.stance.R[b], d);

export function movesTo(st, sk, up) {
  const M = new Float64Array(st.R.length * 12); for (let b = 0; b < st.R.length; b++) { const R = st.R[b]; if (!R) continue; const j = sk.J[b] ?? sk.J[st.of[b]], q = st.J[b]; for (let r = 0; r < 3; r++) { for (let c = 0; c < 3; c++) M[b * 12 + r * 4 + c] = R[r * 3 + c]; M[b * 12 + r * 4 + 3] = q[r] - R[r * 3] * j[0] - R[r * 3 + 1] * j[1] - R[r * 3 + 2] * j[2]; } }
  const A = new Float64Array(12), at = (b) => 12 * (st.R[b] ? b : up(b)), blend = (bones, w, o) => {
    const t = w[o], u = w[o + 1], v = w[o + 2], x = w[o + 3], i = t > 0 ? at(bones[o]) : 0, j = u > 0 ? at(bones[o + 1]) : 0, k = v > 0 ? at(bones[o + 2]) : 0, l = x > 0 ? at(bones[o + 3]) : 0; let s = 0; if (t > 0) s += t; if (u > 0) s += u; if (v > 0) s += v; if (x > 0) s += x; const n = s > 0 && s !== 1;
    for (let e = 0; e < 12; e++) { let a = 0; if (t > 0) a += t * M[i + e]; if (u > 0) a += u * M[j + e]; if (v > 0) a += v * M[k + e]; if (x > 0) a += x * M[l + e]; A[e] = n ? a / s : a; } return A;
  };
  return { blend, put: (x, y, z, nx, ny, nz, bones, w, o, out) => {
    blend(bones, w, o);
    out[0] = A[0] * x + A[1] * y + A[2] * z + A[3]; out[1] = A[4] * x + A[5] * y + A[6] * z + A[7]; out[2] = A[8] * x + A[9] * y + A[10] * z + A[11];
    
    const c0 = A[5] * A[10] - A[6] * A[9], c1 = A[6] * A[8] - A[4] * A[10], c2 = A[4] * A[9] - A[5] * A[8], d0 = A[2] * A[9] - A[1] * A[10], d1 = A[0] * A[10] - A[2] * A[8], d2 = A[1] * A[8] - A[0] * A[9], e0 = A[1] * A[6] - A[2] * A[5], e1 = A[2] * A[4] - A[0] * A[6], e2 = A[0] * A[5] - A[1] * A[4];
    const a = c0 * nx + c1 * ny + c2 * nz, b = d0 * nx + d1 * ny + d2 * nz, c = e0 * nx + e1 * ny + e2 * nz, l = Math.sqrt(a * a + b * b + c * c) || 1; out[3] = a / l; out[4] = b / l; out[5] = c / l; return out;
  } };
}




const SPREAD = 1.2, ROLLED = 1, STRIDE = 0.8, LEFT9 = mul(rz(SPREAD), mul(rz(-45 * D), mul(rx(ROLLED), rz(45 * D)))), across9 = (M) => M.map((x, i) => (i === 1 || i === 2 || i === 3 || i === 6 ? -x : x)), RIGHT9 = across9(LEFT9), FOLDS = 2.4, BENT9 = mul(rz(-45 * D), mul(ry(-FOLDS), rz(45 * D)));

const shareOf = (R, f) => { const a = Math.acos(clamp((R[0] + R[4] + R[8] - 1) / 2, -1, 1)), k = 2 * Math.sin(a); if (!(k > 1e-6)) return I; const x = (R[7] - R[5]) / k, y = (R[2] - R[6]) / k, z = (R[3] - R[1]) / k, c = Math.cos(a * f), s = Math.sin(a * f), t = 1 - c; return [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c]; };
export function spreadOf(sk, halves = []) {
  const J = sk.J, R = [], P = [], of = [], own = [];
  for (let b = 0; b < NB; b++) { const h = HANGS[b], n = BONES[b], right = n.startsWith("right"); if (h < 0) { R[b] = I; P[b] = J[b]; continue; } own[b] = /UpperArm/.test(n) ? (right ? RIGHT9 : LEFT9) : /LowerArm/.test(n) ? (right ? across9(BENT9) : BENT9) : /UpperLeg/.test(n) ? rx(right ? -STRIDE : STRIDE / 2) : /LowerLeg/.test(n) ? rx(FOLDS) : null; R[b] = own[b] ? mul(R[h], own[b]) : R[h]; if (R[h] === I) { P[b] = J[b]; continue; } const v = go(R[h], [J[b][0] - J[h][0], J[b][1] - J[h][1], J[b][2] - J[h][2]]); P[b] = [P[h][0] + v[0], P[h][1] + v[1], P[h][2] + v[2]]; }
  for (const h of halves) { R[h.bone] = mul(R[HANGS[h.of]], shareOf(own[h.of], h.share)); P[h.bone] = P[h.of]; of[h.bone] = h.of; }
  return { R, J: P, of };
}

export function posing(sk, up, bi) { const { put } = movesTo(sk.stance, sk, up), b = [0, 0, 0, 0], w = [0, 0, 0, 0], q = [0, 0, 0, 0, 0, 0]; return (a, o) => { const j = o + bi; b[0] = a[j]; b[1] = a[j + 1]; b[2] = a[j + 2]; b[3] = a[j + 3]; w[0] = a[j + 4]; w[1] = a[j + 5]; w[2] = a[j + 6]; w[3] = a[j + 7]; put(-a[o] * TALL, (a[o + 1] + 0.5) * TALL, -a[o + 2] * TALL, -a[o + 3], a[o + 4], -a[o + 5], b, w, 0, q); a[o] = -q[0] / TALL; a[o + 1] = q[1] / TALL - 0.5; a[o + 2] = -q[2] / TALL; a[o + 3] = -q[3]; a[o + 4] = q[4]; a[o + 5] = -q[5]; }; }

export const stands = (d, n, W, sk, up, bi) => { if (!sk.stance) return; const f = posing(sk, up, bi); for (let i = 0; i < n; i++) f(d, i * W); };

export function stoodIn(m, sk, up, bi) {
  if (!sk.stance) return m;
  const f = posing(sk, up, bi), put = m.vertex, putR = put.r?.p ? put.r : null, putRp = putR ? putR.p : null;
  const v = (...a) => { f(a, 0); put(...a); };
  if (putR) { const r = new Float64Array(putR.length); r.p = (w) => { f(r, 0); for (let i = 0; i < w; i++) putR[i] = r[i]; putRp(w); }; v.r = r; }
  return { table: (k) => m.table(k), dye: (...a) => m.dye(...a), vertex: v };
}

const LAP = 0.15, LAPS = [0.5, 0.85, 1.04, 1.2], lapAt = (x, z) => (x > 0.26 || x < -0.26 ? 0 : LAP * smooth(-0.12, 0.06, z));
export function lapped(x, y, z) { const a = y > LAPS[0] && y < LAPS[3] ? lapAt(x, z) : 0; return a === 0 ? y : y - a * Math.min(1, (y - LAPS[0]) / (LAPS[1] - LAPS[0]), (LAPS[3] - y) / (LAPS[3] - LAPS[2])); }
export function unlapped(x, y, z) { const a = y > LAPS[0] && y < LAPS[3] ? lapAt(x, z) : 0; if (a === 0) return y; const [p, q, r, s] = LAPS; return y < q - a ? p + ((y - p) * (q - p)) / (q - p - a) : y > r - a ? s - ((s - y) * (s - r)) / (s - r + a) : y + a; }

function row(T, t, out) { let i = 1; while (i < T.length - 1 && t > T[i][0]) i++; const a = T[i - 1], b = T[i], k = clamp((t - a[0]) / (b[0] - a[0])), q = k * k * (3 - 2 * k); for (let e = 1; e < a.length; e++) out[e - 1] = mix(a[e], b[e], q); return out; }

const FORE = [[-0.15, 0.03, 0.045, 0.05], [-0.05, 0.044, 0.07, 0.085], [0.05, 0.05, 0.075, 0.09], [0.14, 0.045, 0.058, 0.07], [0.22, 0.036, 0.04, 0.05], [0.26, 0.033, 0.034, 0.046], [0.33, 0.034, 0.036, 0.037], [0.42, 0.026, 0.026, 0.027], [0.46, 0.027, 0.028, 0.029], [0.52, 0.03, 0.028, 0.03]];
const HIND = [[-0.1, 0.04, 0.07, 0.06], [0.0, 0.056, 0.12, 0.1], [0.12, 0.058, 0.13, 0.115], [0.24, 0.05, 0.1, 0.095], [0.36, 0.041, 0.06, 0.055], [0.43, 0.037, 0.044, 0.056], [0.55, 0.032, 0.034, 0.048], [0.7, 0.025, 0.026, 0.03], [0.815, 0.025, 0.026, 0.036]];
const oval = (c, s, w, f) => 1 / Math.sqrt((c / w) ** 2 + (s / f) ** 2 || 1e-9);

let groups = null; function groupOf() { return (groups ??= BONES.map((b) => (/Arm$|Hand$|Thumb|Index|Middle|Ring|Little/.test(b) ? 1 : /Leg$|Foot$/.test(b) ? 3 : -1)).map((g, i) => (g < 0 ? 0 : g + (BONES[i].startsWith("right") ? 1 : 0)))); }
const FINGER = ["Thumb", "Index", "Middle", "Ring", "Little"];

function naped(std, n, bones, bw, nape, faces, nf, told = null) {
  const ends = nape === 2, dome = !!faces, top = new Uint8Array(n), seen = new Map(); for (let f = 0; f < (dome ? nf * 4 : 0); f++) { const a = faces[f], b = faces[(f & ~3) | ((f + 1) & 3)], e = Math.min(a, b) * 65536 + Math.max(a, b); if (a !== b && std[a * 3 + 1] > 1.4 && std[b * 3 + 1] > 1.4) seen.set(e, !seen.has(e)); } for (const [e, open] of seen) if (open) top[e >>> 16] = top[e & 65535] = 1;
  
  let rim = new Float64Array(16); const way = (x, z) => ((Math.atan2(x, z + 0.01) / (2 * Math.PI) + 1) % 1) * 16; for (let i = 0; i < n; i++) { const x = std[i * 3], y = std[i * 3 + 1], z = std[i * 3 + 2]; if (y > 1.36 && Math.hypot(x, z) < 0.13) { const k = Math.floor(way(x, z)) % 16; rim[k] = Math.max(rim[k], y); } } for (let it = 0; it < 3; it++) rim = rim.map((v, k) => v || Math.max(rim[(k + 15) % 16], rim[(k + 1) % 16])); const rimAt = (x, z) => { const u = way(x, z) - 0.5, k = Math.floor(u), f = u - k; return Math.max(1.405, mix(rim[(k + 16) % 16], rim[(k + 17) % 16], f)); };
  return (i) => {
    const o = i * 3, x = std[o], y = std[o + 1], z = std[o + 2]; if (!(y > 1.36 && Math.hypot(x, z) < 0.13)) return;
    
    const Y = y > 1.395 ? 1.395 + ((y - 1.395) * 0.123) / (rimAt(x, z) - 1.395) : y, g = smooth(1.4, 1.45, y), l = Math.hypot(x, z + 0.01) || 1e-6, shut = top[i] ? 1 : smooth(1.488, 1.517, Y), r = mix(0.076, 0.058, smooth(1.42, 1.54, Y)) * (dome ? Math.sqrt(1 - shut * shut) : mix(1, 0.05, shut)), e = i * 4; std[o] = mix(x, (x / l) * r, g); std[o + 1] = top[i] ? 1.577 : dome ? Y + 0.06 * shut : Y; std[o + 2] = mix(z, ((z + 0.01) / l) * r - 0.01, g); if (told) told[i] = shut;
    const k = smooth(1.36, 1.42, Y), w = ends ? 0 : smooth(1.45, 1.51, Y), c = smooth(1.5, 1.36, Y) * (1 - w), by = new Map([[BI.head, k * w], [BI.chest, k * c], [BI.neck, k * (1 - w - c)]]); for (let q = e; q < e + 4; q++) if (bw[q] > 0) by.set(bones[q], (by.get(bones[q]) ?? 0) + bw[q] * (1 - k)); const four = [...by].sort((a, b) => b[1] - a[1]).slice(0, 4), sum = four.reduce((a, v) => a + v[1], 0) || 1; for (let q = 0; q < 4; q++) { bones[e + q] = four[q]?.[0] ?? BI.neck; bw[e + q] = (four[q]?.[1] ?? 0) / sum; }
  };
}


function joined(sk, std, n, bones, bw, faces, nf, nape, armless) {
  const { chain, tail } = sk.stance.spec, own = chain.map((b) => BI[b]), leg = new Set(own), inner = new Uint8Array(n), from = std.slice(), H = J0[own[0]][1], half = [0], neck = nape ? naped(std, n, bones, bw, nape, nape === 1 && faces, nf) : null, GROUP = groupOf();
  for (let i = 0; i < n; i++) {
    const o = i * 3, e = i * 4, x = std[o], y = std[o + 1], z = std[o + 2], s = x < 0 ? -1 : 1; neck?.(i); let L = 0, A = 0; for (let k = 0; k < 4; k++) { if (leg.has(bones[e + k])) L += bw[e + k]; const g = GROUP[bones[e + k]]; if (g === 1 || g === 2) A += bw[e + k]; }
    if (armless && A > 0.02) { const a = (x * s - 0.148) * A45 - (y - 1.335) * A45, k = 1 - smooth(-0.03, 0.06, a), cx = 0.148 + Math.max(0, a) * A45, cy = 1.335 - Math.max(0, a) * A45; std[o] = s * (0.14 + (x * s - cx) * k); std[o + 1] = 1.31 + (y - cy) * k + (k > 0 ? (cy - 1.31) * k : 0); std[o + 2] = z * k; for (let q = 0; q < 4; q++) { bones[e + q] = BI.chest; bw[e + q] = q ? 0 : 1; } continue; }
    if (y < 0.85 && Math.abs(x) < 0.07 && z > -0.05 && z < 0.06) inner[i] = 1; if (!(L > 0.02)) continue;
    
    let dz = z + 0.012, q = clamp((H - y) / H) * 6, tip = 0; const dx = x * s - 0.104; if (y < 0.15) { const down = 0.15 - y, ahead = z - 0.06, t = ahead < 0 ? Math.atan2(down, -ahead) / (Math.PI / 2) : 1, mid = ahead < 0 ? mix(0.072, 0.113, t) : mix(0.113, 0.125, clamp(ahead / 0.03)), far = (0.15 * t + Math.max(0, ahead)) / 0.18; dz = mid - (ahead < 0 ? Math.hypot(down, ahead) : down); dz *= mix(0.045, 0.06, t) / (ahead < 0 ? mix(0.045, 0.037, t) + (dz < 0 ? 0.24 * t * (1 - t) : 0) : 0.15 - mid); q = mix(((H - 0.15) / H) * 6, 6, clamp(far / 0.78)); tip = clamp((far - 0.78) / 0.22) * (Math.PI / 2); if (far > 1) inner[i] = 1; std[o + 1] = H * (1 - q / 6) - Math.sin(tip) * tail[6]; }
    const l = Math.hypot(dx, dz) || 1e-6, c = dx / l, r = row(tail.map((v, k) => [k, v]), q, half)[0] * Math.cos(tip), g = smooth(0.15, 0.75, L) * smooth(0.95, 0.8, y); if (c < 0 && (g > 0.5 || y < 0.85)) inner[i] = 1;
    std[o] = mix(x, s * Math.max(0, c) * r, g); std[o + 2] = mix(z, (dz / l) * r, g);
    
    const by = new Map(); for (let k = 0; k < 4; k++) { const b = bones[e + k], w = bw[e + k]; if (w > 0 && !leg.has(b)) by.set(b, (by.get(b) ?? 0) + w); } const at = clamp(q - 0.5, -0.5, 5), k0 = Math.max(0, Math.floor(at)), f = smooth(0.15, 0.85, at - k0), k1 = Math.min(5, k0 + 1); by.set(own[k0], (by.get(own[k0]) ?? 0) + L * (1 - f)); by.set(own[k1], (by.get(own[k1]) ?? 0) + L * f);
    const four = [...by].sort((a, b) => b[1] - a[1]).slice(0, 4), sum = four.reduce((a, v) => a + v[1], 0) || 1; for (let k = 0; k < 4; k++) { bones[e + k] = four[k]?.[0] ?? own[k0]; bw[e + k] = (four[k]?.[1] ?? 0) / sum; }
  }
  for (let f = 0; f < nf; f++) { const at = faces.subarray(f * 4, f * 4 + 4); if (at.some((v) => inner[v] === 0)) for (const v of at) if (inner[v] === 1) inner[v] = 2; }
  
  const wide = new Float64Array(n), turn = new Float64Array(n), thin = [], beside = []; for (let i = 0; i < n; i++) { const o = i * 3; wide[i] = Math.hypot(std[o], std[o + 2]); turn[i] = inner[i] === 2 ? (std[o + 2] < 0 ? -1 : 1) * (Math.PI / 2) : Math.atan2(std[o + 2], Math.abs(std[o])); if (inner[i] === 0 && std[o + 1] < 0.5) thin.push(i); } for (let f = 0; f < nf * 4; f++) { const a = faces[f], b = faces[(f & ~3) | ((f + 1) & 3)]; if (std[a * 3 + 1] < 0.55 && inner[a] !== 1 && inner[b] !== 1 && wide[a] > 1e-6 && wide[b] > 1e-6) beside.push(a, b); }
  for (let it = 0, s = new Float64Array(n), c = new Float64Array(n); it < 60; it++) { s.fill(0); c.fill(0); for (let k = 0; k < beside.length; k += 2) { const a = beside[k], b = beside[k + 1]; s[a] += turn[b]; s[b] += turn[a]; c[a]++; c[b]++; } for (const i of thin) if (c[i]) turn[i] = mix(turn[i], s[i] / c[i], 0.6 * (1 - smooth(0.25, 0.5, std[i * 3 + 1]))); }
  for (const i of thin) { const o = i * 3; std[o] = (from[o] < 0 ? -1 : 1) * Math.cos(turn[i]) * wide[i]; std[o + 2] = Math.sin(turn[i]) * wide[i]; }
  
  const left = []; inner.twin = []; for (let i = 0; i < n; i++) if (inner[i] === 2) { std[i * 3] = 0; if (from[i * 3] > 1e-4) left.push(i); }
  for (let i = 0; i < n; i++) { if (inner[i] !== 2 || from[i * 3] > -1e-4) continue; let k9 = -1, d9 = 2.5e-5; left.forEach((l, k) => { const d = l < 0 ? 1 : (from[i * 3] + from[l * 3]) ** 2 + (from[i * 3 + 1] - from[l * 3 + 1]) ** 2 + (from[i * 3 + 2] - from[l * 3 + 2]) ** 2; if (d < d9) { d9 = d; k9 = k; } }); if (k9 < 0) continue; const l = left[k9]; left[k9] = -1; inner.twin.push(i, l); for (let e = 1; e < 3; e++) std[i * 3 + e] = std[l * 3 + e]; for (let k = 0; k < 4; k++) { bones[i * 4 + k] = bones[l * 4 + k]; bw[i * 4 + k] = bw[l * 4 + k]; } }
  inner.nape = sk.stance.nape = nape; return inner;
}


export function planned(sk, std, n, bones, bw, faces, nf, nape, armless) {
  if (sk.stance.spec.chain) return joined(sk, std, n, bones, bw, faces, nf, nape, armless);  const neck = naped(std, n, bones, bw, nape, null, 0, (sk.stance.shut = sk.stance.spec.grown && nape === 2 ? new Float32Array(n) : null));
  const { limb, hoof, palm, sole } = sk.stance.spec, foot = new Set([BI.leftFoot, BI.rightFoot]), finger = BONES.map((b) => FINGER.findIndex((f) => b.includes(f))), leaves = new Map(), bend = limb.Foot * D, cb = Math.cos(bend), sb = Math.sin(bend);
  
  const upright = { ...sk, stance: null }, over = (i) => { const U = [0, 0, 0]; let y = 0; for (let k = 0; k < 4; k++) { const w = bw[i * 4 + k]; if (w > 0) { const p = place(upright, bones[i * 4 + k], [std[i * 3], std[i * 3 + 1], std[i * 3 + 2]]); for (let e = 0; e < 3; e++) U[e] += w * p[e]; } } for (let k = 0; k < 4; k++) { const w = bw[i * 4 + k]; if (w > 0) y += w * posedAt(sk.stance, sk, bones[i * 4 + k], U)[1]; } return y; };
  const down = (i, h) => { const up = [0, 0, 0], S = [0, 0, 0]; for (let k = 0; k < 4; k++) { const w = bw[i * 4 + k], b = bones[i * 4 + k]; if (w > 0) for (let e = 0; e < 3; e++) { up[e] += w * sk.stance.R[b][3 + e]; S[e] += w * sk.S[b][e]; } } const g = up.map((v, e) => v * S[e]), l = g[0] * g[0] + g[1] * g[1] + g[2] * g[2]; for (let e = 0; e < 3; e++) std[i * 3 + e] -= (h * g[e]) / l; }, floor = (SOLE.fore[0] - SOLE.fore[1]) * A45;
  
  for (const s of [1, -1]) FINGER.forEach((f, i) => { const w = J0[BI[(s > 0 ? "left" : "right") + "Hand"]], k = handAt(w, s, ...KNUCKLE[f]), t = handAt(w, s, ...TIPS[f]), d = [t[0] - k[0], t[1] - k[1], t[2] - k[2]], l = Math.hypot(...d), root = i ? 0.07 : 0.045; leaves.set(s * (i + 1), { k, d: d.map((v) => v / l), l, to: floor - root, at: handAt(w, s, root, [0.018, 0.03, 0.0105, -0.0105, -0.03][i] * (hoof ? 0.3 : 1)) }); });
  for (let i = 0; i < n; i++) {
    const o = i * 3, x = std[o], y = std[o + 1], z = std[o + 2], s = x < 0 ? -1 : 1; let ft = 0, fg = -1, fw = 0, top = 0, hw = 0; for (let k = 0; k < 4; k++) { const b = bones[i * 4 + k], w = bw[i * 4 + k]; if (foot.has(b)) ft += w; if (b === BI.leftHand || b === BI.rightHand) hw += w; if (finger[b] >= 0 && w > 0) { if (w > top) { top = w; fg = finger[b]; } fw += w; } }
    
    if (palm && hw > 0) { const W = J0[s > 0 ? BI.leftHand : BI.rightHand], a = ((x - W[0]) * s + y - W[1]) * 0.5 * (palm - 1) * hw; std[o] += s * a; std[o + 1] += a; }
    if (fg >= 0) { const F = leaves.get(s * (fg + 1)), v = [x - F.k[0], y - F.k[1], z - F.k[2]], al = v[0] * F.d[0] + v[1] * F.d[1] + v[2] * F.d[2], u = v.map((q, k) => q - F.d[k] * al), up = palm ? (u[0] * s + u[1]) * 0.5 * (palm - 1) : 0, du = [s * up, up, 0], thumb = fg === 0, ks = thumb ? 0.35 : hoof ? 2.6 : 1.75, kl = thumb ? 0 : hoof ? 0.3 : palm ? F.to / (0.6 * F.l) : 0.42, g = thumb ? smooth(0.02, 0.25, fw) : smooth(0.1, 0.6, fw), way = [s * A45, -A45, (F.at[2] - J0[BI.leftHand][2]) * 1.6], wl = Math.hypot(...way); for (let k = 0; k < 3; k++) std[o + k] = mix(std[o + k], F.at[k] + (way[k] / wl) * Math.max(al, -0.02) * kl + (u[k] + du[k]) * ks, g);
      if (palm) { const h = over(i); if (h < 0) down(i, h); } }
    else if (ft > 0.02) {
      const F = J0[BI[(s > 0 ? "left" : "right") + "Foot"]], fx = (x - F[0]) * s - 0.016, fy = y - F[1], ball = 0.1, by = -0.058, wide = mix(sole ? 0.85 : 0.54, 1.05, smooth(0.05, 0.13, z)), up = mix(sole ? 1 : 0.72, sole ? 0.8 : 0.6, smooth(-0.02, 0.05, z)), toe = Math.max(0, z - ball), T = toe * 0.55, h = (fy - by) * mix(up, 1.3, smooth(0.07, 0.13, z)), g = smooth(0.2, 0.9, ft);
      
      let nx = fx * wide, ny = toe > 0 ? by + h * cb + T * sb : by + h + (0.012 * smooth(0, 0.05, z) * smooth(0.1, 0.06, z) + 0.016 * smooth(-0.01, -0.04, z)) * smooth(0.06, 0, h), nz = toe > 0 ? ball + T * cb - h * sb : z < 0 ? -0.03 * (1 - Math.exp(z / 0.03)) : z;
      
      const r = smooth(0.07, 0.115, z); if (r > 0) { const vy = ny - (by + 0.006), vz = nz - (ball + 0.004), f = vy * sb + vz * cb - 0.006, e = vy * cb - vz * sb - 0.008, l = Math.sqrt((nx / 0.046) ** 2 + (f / 0.05) ** 2 + (e / 0.034) ** 2) || 1e-6, q = mix(1, 1 / l, (hoof ? 0.95 : 0.62) * r), F2 = f * q + 0.006, E2 = e * q + 0.008; nx *= q; ny = by + 0.006 + F2 * sb + E2 * cb; nz = ball + 0.004 + F2 * cb - E2 * sb; }
      
      std[o] = mix(x, F[0] + s * nx, g); std[o + 1] = mix(y, F[1] + ny, g); std[o + 2] = mix(z, sole ? (z < 0 ? z * sole[1] : nz * sole[0]) : nz, g);
    } else neck(i);
  }
  
  if (sole) for (const b of [BI.leftFoot, BI.rightFoot]) { const of = []; let gap = Infinity; for (let i = 0; i < n; i++) { let ft = 0; for (let k = 0; k < 4; k++) if (bones[i * 4 + k] === b) ft += bw[i * 4 + k]; if (ft > 0.02) { of.push(i, ft); if (ft > 0.9) gap = Math.min(gap, over(i)); } } if (gap < Infinity) for (let k = 0; k < of.length; k += 2) down(of[k], gap * smooth(0.2, 0.9, of[k + 1])); }
}

const along9 = (st, sk, b, t, up = 0) => { const s = sk.S[b], v = go(st.R[b], [0, up * s[1], 0]), j = st.J[b]; return { p: [j[0] + v[0], j[1] + v[1], j[2] + v[2]], t, back: go(st.R[b], [0, 0, -1]), s: [s[0], s[2]] }; };

export function backOf(P, sk) { const st = sk.stance, T = st?.spec.TRUNK, o = [0, 0, 0]; return T ? [[BI.hips, 0.8, -0.13], [BI.hips, J0[BI.hips][1]], [BI.spine, J0[BI.spine][1]], [BI.chest, J0[BI.chest][1]], [BI.chest, 1.36, 0.19]].map(([b, t, up]) => { const a = along9(st, sk, b, t, up); row(T, t, o); return [a.p[2] + a.back[2] * o[1] * a.s[1], a.p[1] + a.back[1] * o[1] * a.s[1], o[0] * (1 + 0.1 * (P.body.belly ?? 0)) * a.s[0]]; }) : null; }

function solidOf(P, sk) {
  if (sk.stance.spec.chain) return tailOf(P, sk);
  const st = sk.stance, { TRUNK, FORE, HIND } = st.spec, J = st.J, fat = P.body.belly ?? 0, S = sk.S, u = sk.u;
  
  const along = (T, pts, half) => {
    const n = pts.length - 1, G = new Float64Array(n * 20); for (let i = 0; i < n; i++) { const a = pts[i], b = pts[i + 1], d = [0, 1, 2].map((k) => b.p[k] - a.p[k]), l2 = d[0] * d[0] + d[1] * d[1] + d[2] * d[2], l = Math.sqrt(l2), bk = [a, b].map((e) => { const q = (e.back[0] * d[0] + e.back[1] * d[1] + e.back[2] * d[2]) / l2, v = e.back.map((x, k) => x - d[k] * q), m = Math.hypot(...v) || 1; return v.map((x) => x / m); }); G.set([...a.p, ...d, 1 / l2, a.t, b.t - a.t, ...bk[0], ...bk[1], a.s[0], b.s[0] - a.s[0], a.s[1], b.s[1] - a.s[1], l], i * 20); }
    
    const reach = Math.max(...T.map((r) => Math.max(...r.slice(1)))) * Math.max(...pts.flatMap((q) => q.s)) * 1.5, past = st.spec.grown ? reach : 0.3;
    
    const mid = [0, 1, 2].map((e) => (Math.min(...pts.map((q) => q.p[e])) + Math.max(...pts.map((q) => q.p[e]))) / 2), all = Math.max(...pts.map((q) => Math.hypot(...q.p.map((v, e) => v - mid[e])))) + reach;
    const o = [0, 0, 0]; return (x, y, z, w, most = 9) => {
      if (Math.sqrt((x - mid[0]) ** 2 + (y - mid[1]) ** 2 + (z - mid[2]) ** 2) - all > most) return 9;
      let best = 9; for (let i = 0, g = 0; i < n; i++, g += 20) {
        const vx = x - G[g], vy = y - G[g + 1], vz = z - G[g + 2]; let k = (vx * G[g + 3] + vy * G[g + 4] + vz * G[g + 5]) * G[g + 6]; k = k < 0 ? 0 : k > 1 ? 1 : k; const qx = vx - G[g + 3] * k, qy = vy - G[g + 4] * k, qz = vz - G[g + 5] * k, r = Math.sqrt(qx * qx + qy * qy + qz * qz); if (r > best + past) continue;
        const t = G[g + 7] + G[g + 8] * k; row(T, t, o); const j = 1 - k, be = r > 1e-6 ? (qx * (G[g + 9] * j + G[g + 12] * k) + qy * (G[g + 10] * j + G[g + 13] * k) + qz * (G[g + 11] * j + G[g + 14] * k)) / r : 0, e = r - half(o, be, Math.sqrt(Math.max(0, 1 - be * be)), G[g + 15] + G[g + 16] * k, G[g + 17] + G[g + 18] * k, t); if (e < best) { best = e; const m = r > 1e-6 ? 1 / r : 0; w[0] = qx * m; w[1] = qy * m; w[2] = qz * m; }
      }
      return best;
    };
  };
  const tp = (b, t, up) => along9(st, sk, b, t, up);
  
  const nape = [0, 2].map((e) => Math.min(S[BI.neck][e], 1.1 * S[BI.head][e])), trunk = along(TRUNK, [tp(BI.hips, 0.8, -0.13), tp(BI.hips, J0[BI.hips][1]), tp(BI.spine, J0[BI.spine][1]), tp(BI.chest, J0[BI.chest][1]), tp(BI.chest, 1.36, 0.19), { ...tp(BI.neck, 1.43), s: nape.map((v, e) => (v + S[BI.neck][e * 2]) / 2) }, { ...tp(BI.head, 1.515), s: nape, back: go(st.R[BI.neck], [0, 0, -1]) }], (o, be, si, s0, s1, t) => oval(si, be, o[0] * (1 + 0.1 * fat) * s0, (be > 0 ? o[1] : o[2] * (1 + 0.35 * fat * smooth(0.85, 1.0, t) * smooth(1.35, 1.2, t))) * s1));
  
  const limb = (o, be, si, s0) => oval(si, be, o[0] * s0, (be > 0 ? o[2] : o[1]) * s0), limbs = [1, -1].map((s) => { const n = s > 0 ? "left" : "right", at = (w, t, of) => ({ p: J[BI[n + w]], t, back: [0, 0, -1], s: [S[BI[n + of]][0], 0] }), up = (e, t, d) => ({ ...e, t, p: [e.p[0] - s * d[0] * u, e.p[1] + d[1] * u, e.p[2] + d[2] * u] }), sh = at("UpperArm", 0, "UpperArm"), hp = at("UpperLeg", 0, "UpperLeg"); return [along(FORE, [up(sh, -0.15, [0.03, 0.15, -0.03]), sh, at("LowerArm", 0.245, "UpperArm"), at("Hand", 0.46, "UpperArm"), ...(st.spec.palm && st.spec.grown ? [at("Middle", 0.52, "UpperArm")] : [])], limb), along(HIND, [up(hp, -0.1, [0.03, 0.06, -0.02]), hp, at("LowerLeg", 0.39, "UpperLeg"), at("Foot", 0.815, "UpperLeg")], limb)]; });
  const k = 0.085 * u, w1 = [0, 0, 0], w2 = [0, 0, 0], w3 = [0, 0, 0];
  return (x, y, z, o) => { const [f, h] = limbs[x > 0 ? 0 : 1], a = trunk(x, y, z, w1), c = f(x, y, z, w2, a + k), e = h(x, y, z, w3, Math.min(a + k, c)), b = Math.min(c, e), w = c < e ? w2 : w3, m = Math.max(0, k - Math.abs(a - b)) / k, q = a < b ? 1 - 0.5 * m : 0.5 * m; let X = w1[0] * q + w[0] * (1 - q), Y = w1[1] * q + w[1] * (1 - q), Z = w1[2] * q + w[2] * (1 - q); const l = Math.sqrt(X * X + Y * Y + Z * Z) || 1; o[0] = X / l; o[1] = Y / l; o[2] = Z / l; return Math.min(a, b) - m * m * k * 0.25; };
}

function tailOf(P, sk) {
  const st = sk.stance, { chain, tail, round } = st.spec, J = st.J, k9 = sk.S[BI.leftUpperLeg][0], dots = [], add = (p, r) => dots.push([...p, r * k9]);
  if (round) ["hips", "spine", "chest", "neck", "head"].forEach((b, i) => dots.unshift([...J[BI[b]],  Math.min(round[i] ?? round[0], (st.nape === 0 ? [9, 9, 9, 0.075, 0.055] : [9, 9, 9, 9, 0.062])[i]) * k9])); else add(J[BI.hips], tail[0]);
  chain.forEach((n, k) => { if (k) add(J[BI[n]], tail[k]); }); add(st.tip, tail[6]);
  
  const lined = (D) => {
    const G = new Float64Array((D.length - 1) * 11); for (let i = 0; i + 1 < D.length; i++) { const a = D[i], b = D[i + 1], d = [0, 1, 2].map((e) => b[e] - a[e]), l = Math.hypot(...d) || 1e-6, s = (a[3] - b[3]) / l; G.set([a[0], a[1], a[2], ...d, 1 / (l * l), s / Math.sqrt(Math.max(0.01, 1 - s * s)), a[3], b[3] - a[3], l + Math.max(a[3], b[3])], i * 11); }
    return (x, y, z, o) => { let best = 9; for (let g = 0; g < G.length; g += 11) { const vx = x - G[g], vy = y - G[g + 1], vz = z - G[g + 2], v2 = vx * vx + vy * vy + vz * vz, most = best + G[g + 10]; if (v2 > most * most) continue; const dx = G[g + 3], dy = G[g + 4], dz = G[g + 5], t = (vx * dx + vy * dy + vz * dz) * G[g + 6], k = clamp(t - Math.sqrt(Math.max(0, v2 * G[g + 6] - t * t)) * G[g + 7]), qx = vx - dx * k, qy = vy - dy * k, qz = vz - dz * k, r = Math.sqrt(qx * qx + qy * qy + qz * qz) || 1e-6, e = r - G[g + 8] - G[g + 9] * k; if (e < best) { best = e; o[0] = qx / r; o[1] = qy / r; o[2] = qz / r; } } return best; };
  };
  const line = lined(curved(dots)); if (!round || P.hide.includes("arms")) return line;
  
  const arms = lined(["left", "right"].map((s) => [...J[BI[s + "UpperArm"]], 0.058 * k9])), w = [0, 0, 0], K = 0.09 * k9; return (x, y, z, o) => { const a = line(x, y, z, o), b = arms(x, y, z, w), m = Math.max(0, K - Math.abs(a - b)) / K, q = a < b ? 1 - 0.5 * m : 0.5 * m, v = o.map((c, e) => c * q + w[e] * (1 - q)), l = Math.hypot(...v) || 1; for (let e = 0; e < 3; e++) o[e] = v[e] / l; return Math.min(a, b) - m * m * K * 0.25; };
}

const LAID = new Map(); function marked(lists) { let a = 2166136261, b = 5381; for (const l of lists) { const I = new Int32Array(l.buffer, l.byteOffset, l.byteLength >> 2); for (let i = 0; i < I.length; i++) { a = Math.imul(a ^ I[i], 16777619); b = (Math.imul(b, 33) + I[i]) | 0; } } return a + ":" + b; }

const STEP = 0.06;
export function unfolded(P, sk, std, n, bones, bw, q, nq, inner, grown = false) {
  const spec = sk.stance.spec, stance = movesTo(sk.stance, sk, null), up = { ...sk, stance: null },  shut9 = sk.stance.shut ?? null;
  
  const A = new Float64Array(NB * 12); for (let b = 0; b < NB; b++) { const o = place(up, b, [0, 0, 0]); for (let c = 0; c < 3; c++) { const e = [0, 0, 0]; e[c] = 1; const p = place(up, b, e); for (let r = 0; r < 3; r++) A[b * 12 + r * 4 + c] = p[r] - o[r]; } for (let r = 0; r < 3; r++) A[b * 12 + r * 4 + 3] = o[r]; }
  const GROUP = groupOf(), at = new Float64Array(n * 3), much = new Float32Array(n),  fold = new Float32Array(n), own = new Float32Array(n), C = new Float64Array(n * 12), U = new Float64Array(n * 12), B = new Float64Array(12),  size = new Float32Array(n), solid = solidOf(P, sk),  paws = new Set(BONES.map((b, i) => ((spec.palm && grown ? /Foot$|Thumb|Index|Middle|Ring|Little/ : /Hand$|Foot$|Thumb|Index|Middle|Ring|Little/).test(b) ? i : -1))),  toed = spec.palm && grown ? new Uint8Array(n) : null;
  for (let i = 0; i < n; i++) {
    B.fill(0); let most = 0, paw = 0, head = 0; const of = [0, 0, 0, 0, 0]; for (let k = 0; k < 4; k++) { const w = bw[i * 4 + k]; if (!(w > 0)) continue; const b = bones[i * 4 + k]; for (let e = 0; e < 12; e++) B[e] += w * A[b * 12 + e]; of[GROUP[b]] += w; if (paws.has(b)) { paw += w; if (toed && GROUP[b] < 3) toed[i] = 1; } if (b === BI.head) head += w; } for (const v of of) most = Math.max(most, v);
    size[i] = Math.cbrt(Math.abs(B[0] * (B[5] * B[10] - B[6] * B[9]) + B[1] * (B[6] * B[8] - B[4] * B[10]) + B[2] * (B[4] * B[9] - B[5] * B[8])));
    const M = stance.blend(bones, bw, i * 4); U.set(M, i * 12); for (let r = 0; r < 3; r++) { for (let c = 0; c < 4; c++) { let s = c === 3 ? M[r * 4 + 3] : 0; for (let k = 0; k < 3; k++) s += M[r * 4 + k] * B[k * 4 + c]; C[i * 12 + r * 4 + c] = s; } const o = i * 12 + r * 4; at[i * 3 + r] = C[o] * std[i * 3] + C[o + 1] * std[i * 3 + 1] + C[o + 2] * std[i * 3 + 2] + C[o + 3]; }
    { const y = std[i * 3 + 1]; fold[i] = spec.chain ? 0 : smooth(1.0, 0.75, most); much[i] = Math.max(smooth(1.0, 0.75, most), 0.8 * smooth(1.33, 1.38, y) * smooth(1.52, 1.46, y)); } own[i] = (1 - smooth(0.2, 0.6, paw)) * (1 - smooth(0.2, 0.8, head)); if (shut9) own[i] *= 1 - shut9[i];
    if (spec.chain) { const a = P.hide.includes("arms") ? 0 : of[1] + of[2]; own[i] = inner[i] === 1 ? 0 : (inner.nape ? 1 : 1 - smooth(0.2, 0.8, head)) * (spec.round ? (1 - smooth(0.2, 0.6, a)) * (inner.nape ? 1 : P.hide.includes("arms") ? smooth(1.47, 1.43, std[i * 3 + 1]) : smooth(1.41, 1.33, std[i * 3 + 1])) : smooth(J0[BI.spine][1], J0[BI.leftUpperLeg][1] * (5 / 6), std[i * 3 + 1]) * (1 - smooth(0.1, 0.3, a)));  much[i] = own[i] * Math.max(0.3, 0.8 * smooth(0.6, 0.8, std[i * 3 + 1]) * smooth(1.04, 0.97, std[i * 3 + 1]), P.hide.includes("arms") ? 0.7 * smooth(1.2, 1.28, std[i * 3 + 1]) : 0);  fold[i] = 0.6 * own[i] * (spec.round ? 1 : smooth(J0[BI.leftUpperLeg][1], J0[BI.leftUpperLeg][1] * (5 / 6), std[i * 3 + 1])); }
  }
  
  const trunk = !!spec.chain && !spec.round,  deep9 = !spec.chain && grown, key = marked([at, own, much, Float64Array.from([...sk.stance.J.flat(), ...sk.stance.R.flat(), ...sk.S.flat(), ...(spec.chain ? [...spec.tail, ...(spec.round ?? [])] : [...spec.TRUNK.flat(), ...spec.FORE.flat(), ...spec.HIND.flat()]), sk.u, P.body.belly ?? 0, +P.hide.includes("arms"), +P.hide.includes("trunk"), +deep9]), Int32Array.from(inner ?? [])]), known = LAID.get(key); if (known) { at.set(known.at); fold.set(known.fold); }
  if (!known) { const to = new Int32Array(n * 8).fill(-1), c = new Uint8Array(n), beside = (a, b) => {  if (inner && inner[b] === 1) return; for (let k = 0; k < c[a]; k++) if (to[a * 8 + k] === b) return; if (c[a] < 8) to[a * 8 + c[a]++] = b; }; for (let f = 0; f < nq; f++) for (let k = 0; k < 4; k++) { const a = q[f * 4 + k], b = q[f * 4 + ((k + 1) & 3)]; if (a !== b) { beside(a, b); beside(b, a); } }
  
  if (deep9) { const w0 = [0, 0, 0]; for (let i = 0; i < n; i++) if (own[i] > 0.01) much[i] = Math.max(much[i], smooth(0, STEP, -solid(at[i * 3], at[i * 3 + 1], at[i * 3 + 2], w0))); }
  
  { const m = new Float32Array(n); for (const a of [much, fold]) for (let it = 0; it < (a === much ? 6 : 3); it++) { m.set(a); for (let i = 0; i < n; i++) { let s = 0; for (let k = 0; k < c[i]; k++) { const v = m[to[i * 8 + k]]; if (v > s) s = v; } a[i] = Math.max(m[i], 0.85 * s); } } }  if (inner) for (let i = 0; i < n; i++) much[i] *= inner[i] === 1 ? 0 : smooth(0.25, 0.5, std[i * 3 + 1]) * smooth(1.54, 1.48, std[i * 3 + 1]);
  
  const at0 = trunk ? at.slice() : null, own9 = trunk ? own.map((v) => (v > 0.01 ? 1 : 0)) : own;
  const next = new Float64Array(n * 3), w = [0, 0, 0], lays = (i, k) => { const o = i * 3, d = solid(at[o], at[o + 1], at[o + 2], w), m = (d > STEP ? STEP : d < -STEP ? -STEP : d) * k; at[o] -= w[0] * m; at[o + 1] -= w[1] * m; at[o + 2] -= w[2] * m; }, soft = [], all = []; for (let i = 0; i < n; i++) if (own[i] > 0.01) { all.push(i); if (much[i] > 0.02 && c[i] > 2) soft.push(i); }
  for (let it = 0; it < 3; it++) for (const i of all) lays(i, own9[i]);
  
  for (let it = 0; it < 90; it++) {
    for (const i of soft) { const m = c[i]; for (let e = 0; e < 3; e++) { let s = 0; for (let k = 0; k < m; k++) s += at[to[i * 8 + k] * 3 + e]; next[i * 3 + e] = at[i * 3 + e] + 0.6 * much[i] * own9[i] * (s / m - at[i * 3 + e]); } } for (const i of soft) { at[i * 3] = inner && inner[i] === 2 ? 0 : next[i * 3]; at[i * 3 + 1] = next[i * 3 + 1]; at[i * 3 + 2] = next[i * 3 + 2]; }
    if (it % 2 === 1) for (const i of soft) lays(i, own9[i]);
  }
  for (const i of all) lays(i, own9[i]); if (at0) for (const i of all) for (let e = i * 3; e < i * 3 + 3; e++) at[e] = mix(at0[e], at[e], own[i]); if (inner?.twin) for (let k = 0; k < inner.twin.length; k += 2) for (let e = 0; e < 3; e++) at[inner.twin[k] * 3 + e] = at[inner.twin[k + 1] * 3 + e];
    
    if (toed) for (let i = 0; i < n; i++) if (toed[i]) { const o = i * 3, d = solid(at[o], at[o + 1], at[o + 2], w); if (d > 0) { at[o] -= w[0] * d; at[o + 1] -= w[1] * d; at[o + 2] -= w[2] * d; } }
    const laid = Float32Array.from(at); at.set(laid); LAID.set(key, { at: laid, fold }); if (LAID.size > 8) LAID.delete(LAID.keys().next().value); }
  
  const off9 = trunk ? new Float32Array(n) : null, o9 = [0, 0, 0]; if (off9) for (let i = 0; i < n; i++) if (own[i] > 0.01 && own[i] < 0.999) off9[i] = solid(at[i * 3], at[i * 3 + 1], at[i * 3 + 2], o9);
  for (let i = 0; i < n; i++) { const o = i * 12, a = C[o], b = C[o + 1], d = C[o + 2], e = C[o + 4], f = C[o + 5], g = C[o + 6], h = C[o + 8], j = C[o + 9], k = C[o + 10], x = at[i * 3] - C[o + 3], y = at[i * 3 + 1] - C[o + 7], z = at[i * 3 + 2] - C[o + 11], c0 = f * k - g * j, c1 = g * h - e * k, c2 = e * j - f * h, det = a * c0 + b * c1 + d * c2; if (Math.abs(det) < 0.02 * size[i] ** 3) continue;
    std[i * 3] = (c0 * x + (d * j - b * k) * y + (b * g - d * f) * z) / det; std[i * 3 + 1] = (c1 * x + (a * k - d * h) * y + (d * e - a * g) * z) / det; std[i * 3 + 2] = (c2 * x + (b * h - a * j) * y + (a * f - b * e) * z) / det; }
  
  if (spec.lies) for (let i = 0; i < n; i++) std[i * 3 + 1] = lapped(std[i * 3], std[i * 3 + 1], std[i * 3 + 2]);
  
  
  const sewn = (p) => { if (inner?.twin) { for (let i = 0; i < n; i++) if (inner[i] === 2) p[i * 3] = 0; for (let k = 0; k < inner.twin.length; k += 2) for (let e = 1; e < 3; e++) p[inner.twin[k] * 3 + e] = p[inner.twin[k + 1] * 3 + e]; } };
  const wraps = (p, h, on, by) => { sewn(p);
    const is = []; for (let i = 0; i < n; i++) if (fold[i] > 0.02 && own[i] > 0.01 && by.n[i] > 2 && on(i)) is.push(i); if (!is.length) return;
    const ws = [0, 0, 0], q = new Float64Array(p.length), m = new Float64Array(p.length), stand = (i) => { const o = i * 3, e = i * 12; for (let r = 0; r < 3; r++) q[o + r] = U[e + r * 4] * p[o] + U[e + r * 4 + 1] * p[o + 1] + U[e + r * 4 + 2] * p[o + 2] + U[e + r * 4 + 3]; }, told = new Uint8Array(n), near = (i) => { if (!told[i]) { told[i] = 1; stand(i); } };
    for (const i of is) { near(i); for (let k = by.from[i], e = k + by.n[i]; k < e; k++) if (on(by.to[k])) near(by.to[k]); }
    
    let out = Float32Array.from(h), was = Float32Array.from(h); for (let it = 0; it < 8; it++) { for (let idx = 0; idx < is.length; idx++) { const i = is[idx]; let s = 0, c = 0; for (let k = by.from[i], e = k + by.n[i]; k < e; k++) { const b = by.to[k]; if (on(b) && !(inner && inner[b] === 1)) { s += out[b]; c++; } } was[i] = c ? mix(out[i], s / c, 0.6 * Math.min(1, 1.5 * fold[i])) : out[i]; } const tmp = out; out = was; was = tmp; }
    for (let it = 0; it < 24; it++) {
      for (let idx = 0; idx < is.length; idx++) { const i = is[idx], o = i * 3; let c = by.n[i], x = 0, y = 0, z = 0, g = 0.6 * Math.min(1, 1.5 * fold[i]); for (let k = by.from[i], e = k + by.n[i]; k < e; k++) { const b = by.to[k]; if (inner && inner[b] === 1 && c > 1) { c--; continue; } if (!on(b)) { g = 0; break; } x += q[b * 3]; y += q[b * 3 + 1]; z += q[b * 3 + 2]; } m[o] = q[o] + g * (x / c - q[o]); m[o + 1] = q[o + 1] + g * (y / c - q[o + 1]); m[o + 2] = q[o + 2] + g * (z / c - q[o + 2]); }
      for (let idx = 0; idx < is.length; idx++) { const i = is[idx], o = i * 3; let x = m[o], y = m[o + 1], z = m[o + 2]; if (it % 3 === 2) { const d = solid(x, y, z, ws) - out[i] * size[i] - (off9 ? off9[i] : 0), e = (d > 0.05 ? 0.05 : d < -0.05 ? -0.05 : d) * own[i] * Math.min(1, 2 * fold[i]); x -= ws[0] * e; y -= ws[1] * e; z -= ws[2] * e; } q[o] = inner && inner[i] === 2 && std[o + 1] > 0.66 ? 0 : x; q[o + 1] = y; q[o + 2] = z; }
    }
    for (let idx = 0; idx < is.length; idx++) { const i = is[idx], o = i * 3; unposedAt(U, i * 12, q[o], q[o + 1], q[o + 2], p, o); }
  };
  
  
  const evens = (d, by) => { const was = new Float32Array(d.length); for (let it = 0; it < 6; it++) { was.set(d); for (let i = 0; i < n; i++) { const g = Math.min(1, 1.5 * fold[i]) * 0.6; if (!(g > 0.02) || !(was[i] > -1) || Math.abs(was[i]) > 0.09) continue; let s = 0, c = 0; for (let k = by.from[i], e = k + by.n[i]; k < e; k++) { const v = was[by.to[k]]; if (v > -1) { s += v; c++; } } if (c) d[i] = mix(was[i], s / c, g); } } };
  
  let outs = null;
  return {  at, fold, sewn, wraps, evens, ways: (p, of, facing) => { const out = of === "std", L = out ? C : U, q = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const x = p[i * 3], z = p[i * 3 + 2], y = out && spec.lies ? unlapped(x, p[i * 3 + 1], z) : p[i * 3 + 1]; for (let r = 0; r < 3; r++) { const o = i * 12 + r * 4; q[i * 3 + r] = L[o] * x + L[o + 1] * y + L[o + 2] * z + L[o + 3]; } }
    const N = facing(q); if (deep9) { if (outs === null) { outs = new Float32Array(n * 3); const w = [0, 0, 0]; for (let i = 0; i < n; i++) if (own[i] > 0.01) { solid(at[i * 3], at[i * 3 + 1], at[i * 3 + 2], w); outs.set(w, i * 3); } } for (let i = 0; i < n; i++) if (own[i] > 0.01) { const a = i * 3; if (N[a] * outs[a] + N[a + 1] * outs[a + 1] + N[a + 2] * outs[a + 2] < 0) { const l = Math.sqrt(N[a] * N[a] + N[a + 1] * N[a + 1] + N[a + 2] * N[a + 2]); N[a] = outs[a] * l; N[a + 1] = outs[a + 1] * l; N[a + 2] = outs[a + 2] * l; } } }
    for (let i = 0; i < n; i++) {
      const o = i * 12, x = N[i * 3], y = N[i * 3 + 1], z = N[i * 3 + 2], a = L[o], b = L[o + 1], d = L[o + 2], e = L[o + 4], f = L[o + 5], g = L[o + 6], h = L[o + 8], j = L[o + 9], k = L[o + 10], c0 = f * k - g * j, c1 = g * h - e * k, c2 = e * j - f * h, det = a * c0 + b * c1 + d * c2;
      let X = a * x + e * y + h * z, Y = b * x + f * y + j * z, Z = d * x + g * y + k * z, l = Math.sqrt(X * X + Y * Y + Z * Z) || 1; X /= l; Y /= l; Z /= l;
      if (out && Math.abs(det) > 0.02 * size[i] ** 3) { const s = size[i] / det; X = s * (c0 * x + (d * j - b * k) * y + (b * g - d * f) * z); Y = s * (c1 * x + (a * k - d * h) * y + (d * e - a * g) * z); Z = s * (c2 * x + (b * h - a * j) * y + (a * f - b * e) * z); l = Math.sqrt(X * X + Y * Y + Z * Z); if (l > 2) { X *= 2 / l; Y *= 2 / l; Z *= 2 / l; } }
      if (out && spec.lies) { const x0 = p[i * 3], z0 = p[i * 3 + 2], y0 = unlapped(x0, p[i * 3 + 1], z0), E = 1e-3; Y = (lapped(x0 + E * X, y0 + E * Y, z0 + E * Z) - lapped(x0, y0, z0)) / E; }
      N[i * 3] = X; N[i * 3 + 1] = Y; N[i * 3 + 2] = Z; } return N; } };
}


export function hungOver(P, sk, { at: at0, nx, ny, v, closed, held, b, w, hem, tail, grown }, idx, facing) {
  const st = movesTo(sk.stance, sk, (x) => x), solid = solidOf(P, sk), u = sk.u, n = at0.length / 3, pos = new Float64Array(n * 3), J = sk.stance.J, q = [0, 0, 0, 0, 0, 0], o = [0, 0, 0], cols = closed ? nx - 1 : nx, fits = grown && hem === null && sk.stance.spec.lies,  OFF = (sk.stance.spec.chain ? 0.016 : hem === null && !fits ? 0.045 : 0.034) * u +0.2 * Math.hypot(...[0, 1, 2].map((e) => at0[v(0, ny - 1) * 3 + e] - at0[v(0, held - 1) * 3 + e])) / (ny - held);
  
  const at = fits ? widened() : at0;
  function widened() { const c = [0, 1, 2].map((e) => (J[BI.chest][e] + J[BI.hips][e]) / 2), far = (e) => { let a = 0, m = 2 * u; for (let k = 0; k < 24; k++) { const d = (a + m) / 2, p = c.slice(); p[e] += d; if (solid(p[0], p[1], p[2], o) < 0) a = d; else m = d; } return a + OFF; }, quarter = (Math.PI / 2) * Math.hypot(far(0), far(1)) / Math.SQRT2; let half = 0; for (let k = 0; k < nx; k++) half = Math.max(half, Math.abs(at0[v(k, (held + ny) >> 1) * 3])); const by = Math.max(1, quarter / half), out = Float32Array.from(at0); for (let k = 0; k < nx; k++) for (let j = held; j < ny; j++) out[v(k, j) * 3] *= by; return out; }
  
  const plumb = hem !== null && sk.stance.spec.over !== undefined; for (let i = 0; i < n; i++) { st.put(at[i * 3], at[i * 3 + 1], at[i * 3 + 2], 0, 1, 0, plumb ? [BI.hips, 0, 0, 0] : b[i], plumb ? [1, 0, 0, 0] : w[i], 0, q); for (let e = 0; e < 3; e++) pos[i * 3 + e] = q[e]; }
  
  if (hem !== null && !plumb && sk.stance.spec.chain) { const [c0, c1] = sk.stance.spec.chain.map((c) => BI[c]), far = 0.8 * Math.hypot(...[0, 1, 2].map((e) => J[c0][e] - J[c1][e])), drop = (i) => at[v(0, 0) * 3 + 1] - at[i * 3 + 1]; while (held < ny - 2 && drop(v(0, held)) < far) held++; for (let k = 0; k < nx; k++) for (let j = 0; j < held; j++) { const i = v(k, j), f = smooth(0, 1.25 * far, drop(i)); b[i] = [BI.hips, c0, 0, 0]; w[i] = [1 - f, f, 0, 0]; st.put(at[i * 3], at[i * 3 + 1], at[i * 3 + 2], 0, 1, 0, b[i], w[i], 0, q); const out = Math.max(0, OFF - solid(q[0], q[1], q[2], o)) * smooth(0.3 * far, far, drop(i)); for (let e = 0; e < 3; e++) pos[i * 3 + e] = q[e] + o[e] * out; } }
  const was = new Float64Array(n * 3), apart = (a, c) => Math.hypot(at[a * 3] - at[c * 3], at[a * 3 + 1] - at[c * 3 + 1], at[a * 3 + 2] - at[c * 3 + 2]);
  
  const root = J[BI.tail], end9 = [0, -0.37 * u, -0.26 * u], out9 = (p) => { let d = solid(p[0], p[1], p[2], o);
    
    if (tail) { const x = p[0] - root[0], y = p[1] - root[1], z = p[2] - root[2], k = clamp((y * end9[1] + z * end9[2]) / (end9[1] ** 2 + end9[2] ** 2)), b = y - end9[1] * k, c = z - end9[2] * k, r = Math.hypot(x, b, c) || 1e-6, e = r - 0.08 * u; if (e < d) { d = e; o[0] = x / r; o[1] = b / r; o[2] = c / r; } }
    if (d < OFF) for (let e = 0; e < 3; e++) p[e] += o[e] * Math.min(0.05, OFF - d); return d < OFF; }, spot = [0, 0, 0], clear = (i) => { const p = i * 3; for (let e = 0; e < 3; e++) spot[e] = pos[p + e]; const on = out9(spot), dn = on ? (spot[0] - was[p]) * o[0] + (spot[1] - was[p + 1]) * o[1] + (spot[2] - was[p + 2]) * o[2] : 0; for (let e = 0; e < 3; e++) { pos[p + e] = spot[e]; if (on) { was[p + e] += o[e] * dn; pos[p + e] = was[p + e] + 0.15 * (spot[e] - was[p + e]); } } if (pos[p + 1] < 0.01) pos[p + 1] = 0.01; };
  
  const laid = (a, l, most, end) => { const d = sk.stance.spec.chain ? [0, -1, 0] : [0, -0.3, -1], p = [pos[a * 3], pos[a * 3 + 1], pos[a * 3 + 2]], way = [p.slice()]; while (way.length <= most && p[1] > end) { const m = Math.hypot(...d) || 1; d[0] = (d[0] / m) * 0.8; d[1] = (d[1] / m) * 0.8 - 0.6; d[2] = (d[2] / m) * 0.8; const r = Math.hypot(...d) || 1, f = p.slice(); for (let e = 0; e < 3; e++) p[e] += (d[e] / r) * l; for (let it = 0; it < 3; it++) out9(p); for (let e = 0; e < 3; e++) d[e] = p[e] - f[e]; way.push(p.slice()); } return way; };
  
  if (plumb) { const S = sk.stance.spec, line = curved([...S.chain.map((c) => J[BI[c]]), sk.stance.tip].map((p, k) => [...p, S.tail[k] * sk.S[BI[S.chain[0]]][0]])), ox = J[BI.hips][0], oz = J[BI.hips][2]; for (let k = 0; k < nx; k++) for (let j = held; j < ny; j++) { const p = v(k, j) * 3, x = pos[p] - ox, z = pos[p + 2] - oz, r = Math.hypot(x, z) || 1e-6; let i = 0; while (i < line.length - 2 && line[i + 1][1] > pos[p + 1]) i++; const a = line[i], c = line[i + 1], f = clamp((a[1] - pos[p + 1]) / ((a[1] - c[1]) || 1e-6)), far = (x * (mix(a[0], c[0], f) - ox) + z * (mix(a[2], c[2], f) - oz)) / r + mix(a[3], c[3], f) + OFF, to = r + Math.max(0, far - r) * smooth(0, 0.12 * u, pos[v(k, held - 1) * 3 + 1] - pos[p + 1]); pos[p] = ox + (x / r) * to; pos[p + 2] = oz + (z / r) * to; } }
  let long = new Array(cols).fill(1); if (!plumb && hem !== null) { let low = 9; for (let k = 0; k < nx; k++) for (let j = 0; j < held; j++) { const p = v(k, j) * 3; for (let e = 0; e < 3; e++) spot[e] = pos[p + e]; for (let it = 0; !sk.stance.spec.chain && it < 6; it++) { const d = solid(spot[0], spot[1], spot[2], o) - mix(0.02 * u, OFF, (j + 1) / held); for (let e = 0; e < 3; e++) spot[e] -= o[e] * d; } for (let e = 0; e < 3; e++) pos[p + e] = spot[e]; low = Math.min(low, spot[1]); }
  const hi = [[0, 0], [J0[BI.leftFoot][1], J[BI.leftFoot][1]], [J0[BI.leftLowerLeg][1], J[BI.leftLowerLeg][1]], [J0[BI.leftUpperLeg][1], J[BI.leftUpperLeg][1]]], end = Math.min(row(hi, hem, [0])[0], low - 0.04 * u); long = [];
  for (let k = 0; k < cols; k++) { let l = 0; for (let j = held; j < ny; j++) l += apart(v(k, j), v(k, j - 1)); const s = 0.02 * u, way = laid(v(k, held - 1), s, Math.ceil((2 * l) / s), end); const to = (way.length - 1) * s; long.push(l > 0 ? clamp(to / l, 0.06, 2) : 1); }
  for (let it = 0; it < 6; it++) long = long.map((x, k) => Math.min(x, (closed ? x * 2 + long[(k + 1) % cols] + long[(k + cols - 1) % cols] : x * 2 + long[Math.min(cols - 1, k + 1)] + long[Math.max(0, k - 1)]) / 4));
  for (let k = 0; k < cols; k++) { let f = 0, l = 0; for (let j = held; j < ny; j++) l += long[k] * apart(v(k, j), v(k, j - 1)); const s = 0.01 * u, way = laid(v(k, held - 1), s, Math.ceil(l / s), -9); for (let j = held; j < ny; j++) { f += (long[k] * apart(v(k, j), v(k, j - 1))) / s; const q0 = way[Math.min(way.length - 1, Math.round(f))]; for (let e = 0; e < 3; e++) pos[v(k, j) * 3 + e] = q0[e]; } } }
  
  else if (!plumb) for (let k = 0; k < cols; k++) { if (sk.stance.spec.round) for (let j = 0; j < held; j++) { const p = v(k, j) * 3; for (let e = 0; e < 3; e++) spot[e] = pos[p + e]; for (let it = 0; it < 6; it++) { const d = solid(spot[0], spot[1], spot[2], o) - OFF; for (let e = 0; e < 3; e++) spot[e] -= o[e] * d; } for (let e = 0; e < 3; e++) pos[p + e] = spot[e]; } long[k] = 1 - 0.3 * smooth(0.45, 1, Math.abs((2 * k) / (cols - 1) - 1)); if (fits) { let l = 0; for (let j = held; j < ny; j++) l += apart(v(k, j), v(k, j - 1)); const p = v(k, held - 1) * 3; long[k] = Math.min(long[k], Math.hypot(root[1] - pos[p + 1], root[2] - pos[p + 2]) / l); } for (let j = held; j < ny; j++) { const p = v(k, j) * 3; for (let e = 0; e < 3; e++) spot[e] = pos[p + e]; for (let it = 0; it < 4; it++) out9(spot); for (let e = 0; e < 3; e++) pos[p + e] = spot[e]; } }
  was.set(pos); const ties = [], L = [], tie = (a, c, both, k) => { ties.push(a, c, both); L.push(apart(a, c) * (both ? long[k] : 1.4)); }; for (let k = 0; k < cols; k++) for (let j = held; j < ny; j++) { const i = v(k, j), r = closed ? (k + 1) % cols : k + 1; tie(i, v(k, j - 1), 1, k); if (r < cols) tie(i, v(r, j), 0, k); if (j - 2 >= 0) tie(i, v(k, j - 2), 2, k); }
  const fixed = new Uint8Array(n); for (let k = 0; k < nx; k++) for (let j = 0; j < held; j++) fixed[v(k, j)] = 1;
  for (let it = plumb ? 70 : 0; it < 70; it++) {
    for (let k = 0; k < cols; k++) for (let j = held; j < ny; j++) { const p = v(k, j) * 3; for (let e = 0; e < 3; e++) { const x = pos[p + e]; pos[p + e] += 0.86 * (x - was[p + e]) - (e === 1 ? 0.0012 * u : 0); was[p + e] = x; } }
    
    for (let s = 0; s < 3; s++) for (let t = 0; t < L.length; t++) { const a = ties[t * 3], c = ties[t * 3 + 1], how = ties[t * 3 + 2], x = pos[c * 3] - pos[a * 3], y = pos[c * 3 + 1] - pos[a * 3 + 1], z = pos[c * 3 + 2] - pos[a * 3 + 2], d = Math.sqrt(x * x + y * y + z * z) || 1e-6, l = how === 2 ? 0.7 * L[t] : L[t]; if (how === 0 ? d <= l : how === 2 && d >= l) continue; const g = fixed[a] + fixed[c]; if (g === 2) continue; const m = ((d - l) / d) * (g ? 1 : 0.5) * (how === 1 ? 1 : 0.6), A = fixed[a] ? 0 : m, C = fixed[c] ? 0 : m; pos[a * 3] += x * A; pos[a * 3 + 1] += y * A; pos[a * 3 + 2] += z * A; pos[c * 3] -= x * C; pos[c * 3 + 1] -= y * C; pos[c * 3 + 2] -= z * C; }
    for (let k = 0; k < cols; k++) for (let j = held; j < ny; j++) clear(v(k, j));
  }
  for (let k = 0; k < cols; k++) for (let j = held; j < ny; j++) for (let it = 0; it < 4; it++) clear(v(k, j));
  if (closed) for (let j = 0; j < ny; j++) for (let e = 0; e < 3; e++) pos[v(nx - 1, j) * 3 + e] = pos[v(0, j) * 3 + e];
  const N = facing(idx, Float32Array.from(pos), n), out = new Float32Array(n * 3), B = [], W = [], zc = J[BI.chest][2], zs = J[BI.spine][2], zh = J[BI.hips][2], hy = J[BI.leftUpperLeg][1];
  for (let i = 0; i < n; i++) {
    const p = i * 3, x = pos[p], y = pos[p + 1], z = pos[p + 2], lies = sk.stance.spec.lies, yc = J[BI.chest][1], ys = J[BI.spine][1], yh = J[BI.hips][1], c = lies ? smooth(zs, zc, z) : smooth(ys, yc, y), h = (lies ? smooth(zs, zh, z) : smooth(ys, yh, y)) * (1 - c), leg = lies ? 0.4 * h * smooth(hy, hy - 0.3 * u, y) * smooth(0, 0.06 * u, Math.abs(x)) : 0.7 * h * smooth(hy, hy - 0.3 * u, y);
    const of = fixed[i] ? [Array.from(b[i]), Array.from(w[i])] : [[BI.chest, BI.spine, BI.hips, lies && x < 0 ? BI.rightUpperLeg : BI.leftUpperLeg], [c, 1 - c - h, h - leg, leg]], A = st.blend(of[0], of[1], 0); out.set(unposed(A, [x, y, z]), p); N.set(unturned(A, [N[p], N[p + 1], N[p + 2]]), p); B.push(of[0]); W.push(of[1]);
  }
  return { at: out, n: N, b: B, w: W };
}

function unposedAt(A, o, x, y, z, out, po) { const a0 = A[o], a1 = A[o + 1], a2 = A[o + 2], a4 = A[o + 4], a5 = A[o + 5], a6 = A[o + 6], a8 = A[o + 8], a9 = A[o + 9], a10 = A[o + 10], c0 = a5 * a10 - a6 * a9, c1 = a6 * a8 - a4 * a10, c2 = a4 * a9 - a5 * a8, det = a0 * c0 + a1 * c1 + a2 * c2 || 1, X = x - A[o + 3], Y = y - A[o + 7], Z = z - A[o + 11]; out[po] = (c0 * X + (a2 * a9 - a1 * a10) * Y + (a1 * a6 - a2 * a5) * Z) / det; out[po + 1] = (c1 * X + (a0 * a10 - a2 * a8) * Y + (a2 * a4 - a0 * a6) * Z) / det; out[po + 2] = (c2 * X + (a1 * a8 - a0 * a9) * Y + (a0 * a5 - a1 * a4) * Z) / det; return out; }
function unposed(A, p) { return unposedAt(A, 0, p[0], p[1], p[2], [0, 0, 0], 0); }
function unturned(A, [x, y, z]) { const ex = A[0] * x + A[4] * y + A[8] * z, ey = A[1] * x + A[5] * y + A[9] * z, ez = A[2] * x + A[6] * y + A[10] * z, l = Math.sqrt(ex * ex + ey * ey + ez * ez) || 1; return [ex / l, ey / l, ez / l]; }




export function throated(P, sk) { const solid = solidOf(P, sk), st = movesTo(sk.stance, sk, (x) => x), o = [0, 0, 0], on = new Map();
  const lay = (p, b, w, i, k, worn) => { const A = Float64Array.from(st.blend(b, w, i * 4)), q = [0, 4, 8].map((r) => A[r] * p[0] + A[r + 1] * p[1] + A[r + 2] * p[2] + A[r + 3]),  out = worn(q), far = () => solid(q[0], q[1], q[2], o) - mix(0.004, -0.002, smooth(0.9, 1, k)) * sk.u - out; for (let it = 0; it < 6; it++) { const d = far(); for (let e = 0; e < 3; e++) q[e] -= o[e] * d * k; } if (Math.abs(far()) < 0.001 * sk.u) on.set(i, [q[0], q[1], q[2], o[0], o[1], o[2]]); return unposed(A, q); };
  lay.backs = (a, b, c) => { const A = on.get(a), B = on.get(b), C = on.get(c); if (!A || !B || !C) return false; const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2]; return (uy * vz - uz * vy) * (A[3] + B[3] + C[3]) + (uz * vx - ux * vz) * (A[4] + B[4] + C[4]) + (ux * vy - uy * vx) * (A[5] + B[5] + C[5]) < 0; };
  lay.ways = (p, b, w, n, facing) => { const q = new Float32Array(n * 3), As = new Float64Array(n * 12); for (let i = 0; i < n; i++) { const A = st.blend(b, w, i * 4); As.set(A, i * 12); for (let r = 0; r < 3; r++) q[i * 3 + r] = A[r * 4] * p[i * 3] + A[r * 4 + 1] * p[i * 3 + 1] + A[r * 4 + 2] * p[i * 3 + 2] + A[r * 4 + 3]; } const N = facing(q); for (let i = 0; i < n; i++) N.set(unturned(As.subarray(i * 12, i * 12 + 12), [N[i * 3], N[i * 3 + 1], N[i * 3 + 2]]), i * 3); return N; };
  return lay; }

export function uprightOf(sk, bones, w) { const A = Float64Array.from(movesTo(sk.stance, sk, (x) => x).blend(bones, w, 0)); return { put: (p) => unposed(A, p), face: (n) => unturned(A, n) }; }

export function ruffed(P, sk, rnd) {
  const much = sk.stance.spec.ruff ?? 0, crest = sk.stance.spec.crest ?? 0, out = []; if (!much && !crest) return out; const solid = solidOf(P, sk), u = sk.u, J = sk.stance.J, o = [0, 0, 0], add = (a, b, k = 1) => a.map((v, e) => v + b[e] * k);
  const A = J[BI.head], B = J[BI.neck], C = J[BI.chest], E = add(B, sub(C, B), 0.5), rows = [[0.1, 20], [0.2, 22], [0.32, 24], [0.44, 26], [0.57, 28], [0.7, 30], [0.83, 32]];
  
  const band = (rows, C) => rows.forEach(([s, N], r) => {
    const m = C || much, c = s < 0.55 ? add(A, sub(B, A), s / 0.55) : add(B, sub(E, B), (s - 0.55) / 0.45), d = unit(s < 0.55 ? sub(B, A) : sub(E, B)), up = go(sk.stance.R[s < 0.55 ? BI.neck : BI.chest], [0, 0, -1]), D = unit(add(up, d, -dot(up, d))), X = cross(d, D);
    const b = s < 0.3 ? [BI.neck, BI.head, 0, 0] : [BI.neck, BI.chest, 0, 0], k = s < 0.3 ? 0.3 - s : smooth(0.4, 1, s) * 0.8, w = [1 - k, k, 0, 0], to = uprightOf(sk, b, w);
    for (let i = 0; i < N; i++) {
      
      const ends = C ? 0 : smooth(0.5, 0.85, s); if (rnd() < 0.5 * ends) continue;
      const a = C ? 0.2 * (rnd() - 0.5) : ((i + 0.5 * (r & 1) + 0.3 * (rnd() - 0.5)) / N) * 2 * Math.PI, way = add(D.map((v) => v * Math.cos(a)), X, Math.sin(a)); let h = 0.2 * u; for (let it = 0; it < 14; it++) { const q = add(c, way, h); h -= 0.8 * solid(q[0], q[1], q[2], o); if (!(h > 0)) h = 0.01 * u; }
      const at = add(c, way, h - 0.006 * u), n = o.slice(), t0 = unit(add(d, n, -dot(d, n))), side0 = cross(n, t0),  lean = 0.7 * (rnd() - 0.5),  face = C ? side0.map((v) => (r & 1 ? -v : v)) : n, t = unit(C ? add(add(n, t0, 0.55), side0, 0.3 * lean) : add(t0, side0, lean)), side = cross(face, t),  reach = (l) => { const q = add(at, t, l); return C > 0 || solid(q[0], q[1], q[2], [0, 0, 0]) < 0.075 * u; }, long9 = m * u * (C ? 0.09 : 0.125 + 0.016 * r) * (0.75 + 0.6 * rnd()) * (1 - ends * 0.6 * rnd()), long = [1, 0.8, 0.6, 0.4].map((f) => long9 * f).find(reach) ?? 0, wide = m * u * (C ? 0.03 : 0.0165 + 0.002 * r) * (0.8 + 0.5 * rnd()), bend = 0.28 * (rnd() - 0.5) * long, thick = 0.008 * (1 - 0.6 * ends) * u * m,  spot = (f) => { let q = add(add(at, t, long * f), side, bend * f * f); for (let it = C ? 3 : 0; it < 3; it++) { const e = solid(q[0], q[1], q[2], o); q = add(q, o, (0.004 + 0.02 * f * (1 - 0.9 * f)) * (1 - 0.6 * ends) * u * m - e); } return q; }, F = [0, 0.3, 0.66], W = [0.9, 1, 0.62], H = [0.4, 1, 0.8], L = F.map((f, j) => [add(spot(f), side, -wide * W[j]), add(spot(f), face, thick * H[j]), add(spot(f), side, wide * W[j])]), tip = spot(1), ns = [unit(add(face, side, -0.35)), face, unit(add(face, side, 0.35))], p = [], nn = [], ao = [], put = (q, m, s9) => { p.push(...to.put(q)); nn.push(...to.face(m)); ao.push(s9); }, shade = [0.8, 0.93, 1].map((v) => v * (0.9 + 0.1 * rnd()));
      if (!long || dot(unit(sub(L[2][1], at)), unit(sub(tip, L[2][1]))) < 0.6) continue;
      for (let j = 0; j < 2; j++) for (let e = 0; e < 2; e++) for (const [y, x] of [[j, e], [j + 1, e], [j + 1, e + 1], [j, e], [j + 1, e + 1], [j, e + 1]]) put(L[y][x], ns[x], shade[y]); for (let e = 0; e < 2; e++) { put(L[2][e], ns[e], shade[2]); put(tip, unit(add(face, t, 0.5)), 1); put(L[2][e + 1], ns[e + 1], shade[2]); }
      out.push({ at, tip: C ? at : tip, under: smooth(-0.35, -0.75, Math.cos(a)), far: s, b, w, p, n: nn, ao, crest: C > 0 });
    }
  });
  if (much) band(rows, 0); if (crest) band(Array.from({ length: 40 }, (_, r) => [0.02 + 0.0195 * r, 1]), crest);
  return out;
}


const HANG = 0.95;
export function tailHangs(P, sk, p) {
  const J = sk.J[BI.tail], u = sk.u, n = p.length / 3, at = (i) => [p[i * 3], p[i * 3 + 1], p[i * 3 + 2]], far = (a) => Math.hypot(a[0] - J[0], a[1] - J[1], a[2] - J[2]); let front = -9, long = 0; for (let i = 0; i < n; i++) { front = Math.max(front, p[i * 3 + 2]); long = Math.max(long, far(at(i))); } if (n < 4 || long < 0.1 * u) return null;
  const mean = (of) => { const s = [0, 0, 0]; let m = 0; for (let i = 0; i < n; i++) if (of(at(i))) { const a = at(i); for (let e = 0; e < 3; e++) s[e] += a[e]; m++; } return s.map((x) => x / (m || 1)); },  R = mean((a) => a[2] > front - 0.05 * u), T = mean((a) => far(a) > 0.92 * long), y = T[1] - R[1], z = T[2] - R[2], l = Math.hypot(y, z) || 1, up = Math.atan2(y, -z), turn = sk.stance.spec.carried ? 0 : up - Math.max(Math.min(up, -HANG), -Math.asin(clamp((sk.stance.J[BI.tail][1] - 0.06 * u) / l)));
  
  let wide = 0; for (let i = 0; i < n; i++) { const a = at(i); if (a[2] > front - 0.02 * u) wide = Math.max(wide, Math.abs(a[0] - R[0])); }
  const solid = solidOf(P, sk), j = sk.stance.J[BI.tail], o9 = [0, 0, 0]; let high = -0.06 * u; while (high < 0.25 * u && solid(0, j[1] + high, j[2] + 0.06 * u, o9) < 0) high += 0.004 * u;
  const over = Math.max(0, wide - 0.025 * u - high), slim = over > 0 ? Math.max(0.5, 1 - (over + 0.012 * u) / wide) : 1, H = [0, J[1] - 0.025 * u - Math.max(0, slim * wide - 0.025 * u - high), J[2] + 0.04 * u + Math.min(0.1 * u, 1.2 * over)];
  
  let more = 0; const go = (q0) => { const w9 = mix(slim, 1, smooth(0, 0.3 * long, Math.hypot(q0[0] - R[0], q0[1] - R[1], q0[2] - R[2]))), q = [q0[0] * w9, R[1] + (q0[1] - R[1]) * w9, q0[2]], b = q[1] - R[1], d = q[2] - R[2], a = (turn - more) * smooth(0, 0.4 * long, Math.hypot(q[0] - R[0], b, d)), c = Math.cos(a), s = Math.sin(a); return [q[0] - R[0], H[1] + b * c + d * s, H[2] + d * c - b * s]; }, least = J[1] - sk.stance.J[BI.tail][1] + 0.1 * u;
  for (; more < 1; more += 0.06) { let low = 9; for (let i = 0; i < n; i += 3) low = Math.min(low, go(at(i))[1]); if (low > least) break; } return go;
}

export function wingsStand(sk, root, p) {
  const R = sk.stance.R[BI.chest], S = sk.S[BI.chest], J = sk.stance.J, y0 = 0.5 * posedAt(sk.stance, sk, BI.chest, root)[1]; let far = 0; for (let i = 0; i < p.length; i += 3) far = Math.max(far, Math.hypot(p[i], p[i + 1] - root[1], p[i + 2] - root[2])); const big = Math.min(1, (1.3 * Math.hypot(...[0, 1, 2].map((e) => J[BI.neck][e] - J[BI.tail][e]))) / (far || 1)), k = big * Math.min(1, S[0] / S[1]);
  let a = 20 * D; for (; a < 75 * D; a += 5 * D) { const c = Math.cos(a), s = Math.sin(a); let low = 9; for (let i = 0; i < p.length; i += 3) low = Math.min(low, c * k * (p[i + 1] - root[1]) - s * big * (p[i + 2] - root[2])); if (low > -y0) break; }
  const T = mul([R[0], R[3], R[6], R[1], R[4], R[7], R[2], R[5], R[8]], rx(a)); return (q) => { const v = go(T, [big * q[0], k * (q[1] - root[1]), big * (q[2] - root[2])]); return [v[0], root[1] + v[1], root[2] + v[2]]; };
}

export function wingRoot(sk, p) { const u = sk.u; let front = -9; for (let i = 0; i < p.length; i += 3) if (Math.abs(p[i]) < 0.15 * u) front = Math.max(front, p[i + 2]); let n = 0, y = 0, z = 0; for (let i = 0; i < p.length; i += 3) if (Math.abs(p[i]) < 0.15 * u && p[i + 2] > front - 0.03 * u) { n++; y += p[i + 1]; z += p[i + 2]; } return [0, y / (n || 1), z / (n || 1)]; }

export function napedAt(y) { const k = smooth(1.36, 1.42, y), w = k * smooth(1.45, 1.51, y), c = k * smooth(1.5, 1.36, y) * (1 - w); return [[BI.head, BI.neck, BI.chest, 0], [w, k - w - c, 1 - k + c, 0]]; }

export function toeOf(sk, i) { if (!sk.stance.spec.lies) return sk.stance.J[BI.hips]; const b = [BI.leftFoot, BI.rightFoot][i]; if (b === undefined) return sk.stance.J[BI.hips]; const s = sk.S[b], o = ballOf(sk.stance.spec), v = go(sk.stance.R[b], [o[0] * s[0], o[1] * s[1], o[2] * s[2]]), j = sk.stance.J[b]; return [j[0] + v[0], j[1] + v[1], j[2] + v[2]]; }

;$run.rule=2;$module("avatar/plans.js",$m,{});
