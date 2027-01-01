import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./hers.js";$run.rule=3;headBrowBy.wgsl=`const AT_1t4fm1l: array<f32, 9> = array<f32, 9>((-28.0), (-23.0), (-16.0), (-9.0), (-2.0), 5.0, 11.0, 17.0, 22.0);
fn headBrowBy(x: f32) -> vec4f {
  var i: i32 = 1;
  while ((i < 8) && (x >= AT_1t4fm1l[i])) {
    i = i + 1;
  }
  return vec4f(f32((max(i, 2) - 2)), f32((i - 1)), f32(i), f32(min((i + 1), 8)));
}`;headBrowAt.wgsl=`fn jsInt(v: f32) -> i32 { let t = trunc(v); if (abs(t) < 2147483648.0) { return i32(t); } return bitcast<i32>(u32(t - floor(t / 4294967296.0) * 4294967296.0)); }
const AT_1t4fm1l: array<f32, 9> = array<f32, 9>((-28.0), (-23.0), (-16.0), (-9.0), (-2.0), 5.0, 11.0, 17.0, 22.0);
fn headBrowSaid_oirgzg(q: i32) -> vec3f {
  let w: i32 = q;
  return vec3f((f32((w & 511)) / 20.0), (f32(((w >> 9u) & 63)) / 20.0), (f32((w >> 15u)) / 63.0));
}
fn headBrowAt(x: f32, by: vec4f, said: vec4f) -> vec3f {
  let from_: f32 = AT_1t4fm1l[i32(by[1])];
  let to: f32 = AT_1t4fm1l[i32(by[2])];
  let w: f32 = (to - from_);
  let t: f32 = min(1.0, max(0.0, ((x - from_) / w)));
  let u: f32 = (t * t);
  let v: f32 = (u * t);
  let p: f32 = ((((v - (2.0 * u)) + t) * w) / (to - AT_1t4fm1l[i32(by[0])]));
  let n: f32 = (((v - u) * w) / (AT_1t4fm1l[i32(by[3])] - from_));
  let a: f32 = ((((2.0 * v) - (3.0 * u)) + 1.0) - n);
  let b: f32 = (((3.0 * u) - (2.0 * v)) + p);
  let P: vec3f = headBrowSaid_oirgzg(jsInt(said[0]));
  let A: vec3f = headBrowSaid_oirgzg(jsInt(said[1]));
  let B: vec3f = headBrowSaid_oirgzg(jsInt(said[2]));
  let N: vec3f = headBrowSaid_oirgzg(jsInt(said[3]));
  return vec3f(((((a * A[0]) + (b * B[0])) - (p * P[0])) + (n * N[0])), ((((a * A[1]) + (b * B[1])) - (p * P[1])) + (n * N[1])), ((((a * A[2]) + (b * B[2])) - (p * P[2])) + (n * N[2])));
}`;

import { mix, smooth } from "./forms.js";

export const YOUNGLY = /\b(?:young\w*|youth\w*|child\w*|kids?|kiddo|bab(?:y|ies)\w*|toddler\w*|infant\w*|teen\w*|pre-?teen\w*|adolescen\w*|minors?|juvenile\w*|junior|jr|little|small\w*|tiny|wee|mini\w*|petite|smol|short(?:ie|y)|school\w*|student\w*|pupils?|class\w*|academy|college|freshm[ae]n|sophomore|scouts?|chibi\w*|loli\w*|kawaii|cute\w*|adorable|dolls?|dollie|dolly|toys?|plush\w*|kittens?|bunn(?:y|ies)|cubs?|orphans?|nieces?|granddaughters?|apprentice\w*|\w*girl\w*|\w*gurl\w*|e?grls?|gyals?|gals?|chicks?|tomboy\w*|damsels?|maidens?|lil|shorty|barely|legal|virgin\w*|innocent|nymph\w*|waifus?|uwu|gen ?z|barbies?|doll\w*|flat[- ]?chest\w*|chic[ao]s?|much?ach[ao]s?|nen[ae]s?|joven\w*|jovem|novinhas?|fille\w*|jeune\w*|demoiselles?|ragazz\w*|giovan\w*|signorin\w*|jung\w*|m(?:a|ae)dchen|fr(?:au|aeu)lein|meisjes?|tjej\w*|flick(?:a|or)|jente\w*|piger?|gadis|cewek|kiz|dziewczyn\w*|devushk\w*|lass\w*|maid\w*|miss(?:y|es)?|daughters?|sis|sisters?|princess\w*|fair(?:y|ies)|pix(?:ie|ies)|idols?|cheer\w*|ballerinas?|anime|cartoon\w*)\b/i;
const OLDLY = /\b(?:old|older|elder\w*|aged|aging|ancient|wrinkl\w*|crones?|hags?|grand(?:mothers?|mas?)|grann(?:y|ies)|nanas?)\b/i, PLAINLY = /\b(?:plain|homely|ugly|hideous|haggard|gaunt|zombie\w*|undead|corpse\w*|skelet\w*|monst\w*|demonic|rott\w*)\b/i;

const PEOPLE = "(?:(?:(?:south-?)?east[- ])?asian|japanese|korean|chinese|taiwanese|vietnamese|mongolian)(?:[- ]american)?", EAST = new RegExp(`(?:^|[^a-z-])(?:${PEOPLE}(?:\\s+[a-z-]+){0,2}\\s+(?:wom[ae]n|lady|female|mother|heritage|descent|ancestry)\\b(?!['\u2019]s)|(?:is|she's|i'm|am|half)[- ]${PEOPLE}\\b)|(?:^|[,;(.])\\s*${PEOPLE}\\s*(?:$|[,;).])`, "i");
const some = (v) => v !== undefined && v !== null && v !== "", num = (v, d) => (some(v) && Number.isFinite(Number(v)) ? Number(v) : d);

export function hersOf(t, said) {
  const f = t.face ?? {}, b = t.body ?? {}, age = num(f.age, 0);
  if (f.kind !== "woman" || (age && age < 20) || (t.sure !== true && YOUNGLY.test(said)) || num(b.tall, 1.7) < 1.5 || num(b.head, 1) > 1.1 || (some(b.plan) && b.plan !== "two")) return null;
  
  const prime = Math.min(1 - smooth(45, 68, age), OLDLY.test(said) ? 0.2 : 1) * (PLAINLY.test(said) ? 0.2 : 1);
  
  const light = (1 - smooth(0.15, 0.7, num(b.belly, 0))) * mix(0.5, 1, prime), frame = {}; for (const k in FRAME) frame[k] = mix(1, FRAME[k][0], light * near(num(b[k], 1), FRAME[k][1], FRAME[k][2]));
  const figure = b.figure === "heroine" ? HEROINE : undefined;
  return { much: prime, frame: figure?.frame ?? frame, ...(figure && { figure }), own: !PLAINLY.test(said), old: OLDLY.test(said), east: EAST.test(String(said).replace(/\b(?:south|central|west|north)(?:ern)?[- ]asian\b/gi, "")) };
}

const FRAME = { wide: [0.86, 0.78, 1.3], bulk: [0.86, 0.78, 1.3], legs: [1.12, 0.85, 1.15], hands: [0.94, 0.85, 1.2] }, near = (v, lo, hi) => (v <= lo || v >= hi ? 0 : v < 1 ? (v - lo) / (1 - lo) : (hi - v) / (hi - 1));
export function framed(M, hers) { if (hers) for (const k in hers.frame) M[k] = (M[k] ?? 1) * hers.frame[k]; return M; }


export const FIGURE = {
  trunk: [[[0, 1, 3, 5, 3, 17, 17, 8, 9, 12, 10, 5, 0, 0], [0, 0, 0, 0, 0, 1, 4, 2, 0, 0, 0, 0, 0, 0], [0, 4, 6, 8, 9, 6, 14, 28, 39, 40, 31, 19, 6, 3]], [[0, -1, -6, -23, -50, -55, -25, -5, 0, 2, 2, 0, 0, 0], [0, 0, 0, -5, -12, -18, -14, -5, 0, 0, 0, 0, 0, 0], [0, 2, 3, -2, -13, -20, -14, -4, 1, -2, -6, -5, 0, 0]]],
  round: [1, 0.995, 0.96, 0.919, 0.856, 0.786, 0.705, 0.635, 0.585, 0.561, 0.586, 0.619, 0.58, 0.47, 0.37, 0.308, 0.288],
  sides: [[1, 1.01, 1.03, 1.04, 1.04, 1.04, 1.03, 1.02, 1.02, 0.98, 0.92, 0.88, 0.88, 0.93, 0.97, 0.97, 1], [1, 0.98, 0.98, 0.98, 0.98, 0.97, 0.95, 0.93, 0.9, 0.94, 1.06, 1.13, 1.11, 1.02, 0.95, 0.95, 1], [1, 1.01, 1.02, 1.02, 1.02, 1, 0.99, 0.98, 0.98, 0.99, 1.02, 1.03, 1, 0.98, 0.98, 1, 1], [1, 1, 1, 1, 1.01, 1.02, 1.02, 1.01, 0.99, 0.98, 1, 1.03, 1.04, 1, 0.98, 1, 1]],
  wide: [1.26, 1.25, 1.145, 1.015, 0.89, 0.835, 0.93, 0.95, 0.83, 0.67, 0.575, 0.55], thick: [1.34, 1.27, 1.15, 1.02, 0.9, 0.83, 0.9, 0.9, 0.79, 0.67, 0.585, 0.55], seat: 0.88, falls: 0.35, neck: [0.6, 0.56],
};

export const YS = [1.36, 1.3, 1.24, 1.18, 1.12, 1.06, 1, 0.94, 0.88, 0.82, 0.76, 0.7, 0.62, 0.54];
export const step = (y) => { let i = 1; while (i < YS.length - 1 && y < YS[i]) i++; return [i, Math.min(1, Math.max(0, (YS[i - 1] - y) / (YS[i - 1] - YS[i])))]; };
export const row = (r, [i, f]) => { const a = r[i - 1], b = r[i], l = YS[i - 1] - YS[i], d = (j) => (j < 1 || j > YS.length - 2 ? 0 : (r[j + 1] - r[j - 1]) / (YS[j - 1] - YS[j + 1])), u = f * f, v = u * f; return (2 * v - 3 * u + 1) * a + (v - 2 * u + f) * l * d(i - 1) + (3 * u - 2 * v) * b + (v - u) * l * d(i); };

export const figured = (hers, fat) => { const much = (hers?.much ?? 0) / 1000; if (!(much > 0)) return null;  if (hers.figure) return Object.assign((k, s) => (row(hers.figure.is[k], s) * lacesOf(hers, k, s)) / 1000, { whole: true }); const rows = FIGURE.trunk[0].map((a, k) => a.map((v, j) => much * mix(v, FIGURE.trunk[1][k][j], fat))); return (k, s) => row(rows[k], s); };

const LACED = [[1, 1, 1, 0.97, 0.91, 0.9, 0.965, 1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 0.97, 0.94, 0.97, 1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 0.98, 0.98, 1, 1, 1, 1, 1, 1, 1, 1]];
export const lacesOf = (hers, k, s) => (hers?.laced ? row(LACED[k], s) : 1), laces = (wear) => wear.some((w) => !w.under && ((w.kind === "top" && (w.seams === "corset" || w.seams === "cups") && w.fit < 0.1) || (w.kind === "belt" && w.wideBelt > 0.045)));


export const HEROINE = {
  frame: { wide: 1.05, sh: 1.245, bulk: 1.08, legs: 1.497, shin: 1.045, torso: 1.275, hands: 1.33, head: 1.226, neck: 0.786, arms: 1.45, feet: 1.856 }, picks: [1, 5],
  is: [[0, 151, 166, 145, 135, 135, 155, 188, 216, 228, 228, 214, 185, 165], [0, 0, 0, 0, 155, 155, 151, 145, 137, 132, 125, 115, 102, 85], [66, 84, 106, 101, 97, 94, 101, 120, 143, 156, 146, 128, 112, 82]], hips: [0.128, 0.222, 0.165, 0.128], leg: [1, 0.639, 0.393],
  wide: [1.73, 1.61, 1.523, 1.425, 1.311, 1.256, 1.319, 1.297, 1.167, 1.02, 0.882, 0.817], thick: [1.64, 1.45, 1.47, 1.4, 1.209, 1.153, 1.205, 1.204, 1.135, 1.015, 0.89, 0.813], falls: 0.307,  tip: [0.08, 1.226, 0.045], neck: [0.62, 0.55], pockets: [0.102, 0.002], navel: 1.041,
};

const SHORTS = 0.66, CLOSES = 0.725, HANGS = 0.675, SLITS = 0.7;

export function seated(wear, say) {
  const legs = (w) => w.kind === "legs", own = wear.some((w) => legs(w) && !w.under && !w.leg?.cut && w.hem <= CLOSES), hangs = (w) => w.kind === "skirt" || (w.kind === "top" && !w.leg && w.hem < 0.8), to = (i, g, k, most, word = k) => { if (g?.[k] > most) { say(i, word, g[k], most); g[k] = most; } }, ends = (w, i, most) => { to(i, w, "hem", most); to(i, w, "ends", most); };
  wear.forEach((w, i) => {
    
    
    if (w.leg?.cut && !w.under && (w.leg.cut === "boy" || !wear.some(hangs))) return;
    if (w.leg?.cut) { say(i, "leg", w.leg.cut, SHORTS); w.leg = { to: SHORTS }; } else to(i, w.leg, "to", SHORTS, "leg");
    if (w.kind === "skirt" || (hangs(w) && !own)) { ends(w, i, w.short ? CLOSES - 0.02 : HANGS); if (!own) to(i, w.slit, "to", SLITS, "slit.to"); }
  });
  
  const low = Math.min(...wear.filter(hangs).map((w) => w.hem)), inside = low > CLOSES - 0.02 ? 0 : Math.min(low + 0.02, CLOSES);
  wear.forEach((w, i) => { if (legs(w)) ends(w, i, w.under ? CLOSES : Math.max(SHORTS, inside)); }); const under = wear.find((w) => legs(w) && w.under); if (under && inside > 0) under.hem = Math.max(Math.min(under.hem, Math.max(0.67, ...wear.filter(hangs).map((w) => w.slit?.to ?? 0))), inside);
}

export const figureOf = (P) => P.hers?.figure ?? FIGURE;




export const HEADS = [
  { words: ["rosy", "fierce"], skin: [248, 203, 179], blood: 0, lid: 0.16, lash: 0.3, brow: [[10.62, 1.46, 0.14], [11.11, 1.46, 0.49], [11.85, 1.71, 0.8], [12.84, 1.83, 0.89], [13.6, 1.8, 0.93], [13.66, 1.61, 1], [12.78, 1.34, 0.97], [10.74, 0.97, 0.57], [8.9, 0.71, 0.04]] },
  { words: ["classic", "sultry", "glamorous"], skin: [245, 220, 214], blood: 2, lid: 0.16, lash: 1, brow: [[10.81, 1.59, 0.38], [11.43, 1.64, 0.61], [12.45, 1.72, 0.78], [13.46, 1.72, 0.86], [14.13, 1.63, 0.88], [14.14, 1.46, 1], [13.39, 1.24, 0.85], [11.71, 0.96, 0.54], [9.48, 0.69, 0.13]] },
  { words: ["elegant", "fine"], skin: [242, 216, 199], blood: 3, lid: 0.14, lash: 0.05, brow: [[10.01, 1.54, 0.18], [10.62, 1.59, 0.59], [11.67, 1.74, 0.81], [12.87, 1.79, 0.92], [13.81, 1.72, 1], [14.11, 1.54, 0.97], [13.54, 1.31, 0.96], [11.95, 1, 0.72], [9.93, 0.73, 0.14]] },
  { words: ["bright", "round"], skin: [229, 172, 141], blood: 2, lid: 0.06, lash: 0, brow: [[11.08, 1.87, 0.25], [11.53, 1.88, 0.56], [12.25, 1.94, 0.75], [13.05, 1.97, 0.98], [13.62, 1.93, 0.89], [13.67, 1.78, 0.98], [13.09, 1.54, 0.98], [11.74, 1.17, 0.87], [9.89, 0.74, 0.37]] },
  { words: ["full", "smooth", "warm"], skin: [177, 126, 98], blood: 3, lid: 0.13, lash: 0, brow: [[8.87, 1.54, 0.12], [9.38, 1.54, 0.44], [10.13, 1.6, 0.67], [11.21, 1.69, 0.97], [12.24, 1.73, 0.83], [12.76, 1.65, 0.99], [12.46, 1.45, 0.97], [11.18, 1.09, 0.74], [9.16, 0.63, 0.17]] },
  { words: ["oval", "proud", "regal"], skin: [173, 126, 100], blood: 3, lid: 0.15, lash: 0, brow: [[9.28, 1.52, 0.24], [9.74, 1.52, 0.51], [10.4, 1.58, 0.72], [11.28, 1.64, 0.96], [12.08, 1.64, 0.97], [12.39, 1.53, 0.98], [11.97, 1.33, 0.93], [10.64, 0.99, 0.77], [8.89, 0.64, 0.11]] },
  { words: ["open", "broad", "slim", "noble"], skin: [171, 122, 98], blood: 3, lid: 0.1, lash: 0.9, brow: [[11.37, 1.67, 0.07], [11.68, 1.67, 0.31], [12.1, 1.67, 0.57], [12.61, 1.76, 0.96], [13.42, 1.77, 0.85], [13.87, 1.68, 1], [13.46, 1.52, 0.96], [11.86, 1.28, 0.76], [9.32, 1.01, 0.26]] },
  { words: ["strong", "glowing", "diamond", "square"], opening: 0.82, skin: [135, 88, 72], blood: 1, lid: 0.13, lash: 0.7, brow: [[10.49, 1.75, 0.3], [11.28, 1.75, 0.55], [12.38, 1.75, 0.8], [13.49, 1.64, 0.83], [14.45, 1.55, 0.89], [14.65, 1.42, 0.99], [13.75, 1.24, 0.9], [11.45, 0.95, 0.51], [9.98, 0.78, 0.02]] },
  { words: ["calm", "radiant", "keen"], skin: [213, 160, 131], blood: 0, lid: 0.14, lash: 0, brow: [[10.74, 1.54, 0.07], [11.13, 1.54, 0.44], [11.72, 1.59, 0.78], [12.49, 1.58, 0.89], [13.09, 1.5, 1], [13.14, 1.35, 0.94], [12.44, 1.16, 0.88], [10.81, 0.91, 0.32], [10.23, 0.84, 0.01]] },
  { words: ["cool", "sharp"], skin: [238, 216, 212], blood: 2, lid: 0.16, lash: 0, brow: [[11.11, 1.72, 0.3], [11.67, 1.76, 0.65], [12.77, 1.82, 0.84], [14.03, 1.78, 0.91], [14.95, 1.67, 0.91], [15.04, 1.47, 1], [14.08, 1.23, 0.83], [11.84, 0.94, 0.49], [10.46, 0.8, 0.02]] },
  { words: ["long", "bold"], skin: [238, 187, 163], blood: 0, lid: 0.16, lash: 0.7, brow: [[10.53, 1.64, 0.36], [10.99, 1.69, 0.7], [11.88, 1.74, 0.97], [12.88, 1.71, 1], [13.6, 1.61, 0.95], [13.69, 1.44, 0.95], [12.99, 1.25, 0.83], [11.33, 1.02, 0.64], [9.31, 0.83, 0.11]] },
  { words: ["sleek"], skin: [240, 196, 176], blood: 2, kind: "east", lid: 0.07, lash: 0.6, brow: [[10.89, 1.76, 0.15], [11.26, 1.76, 0.43], [11.83, 1.67, 0.8], [12.72, 1.65, 0.97], [13.53, 1.65, 0.95], [13.77, 1.56, 1], [13.16, 1.33, 0.93], [11.5, 0.88, 0.48], [10.18, 0.56, 0.03]] },
  { words: ["silken", "heart", "lively"], skin: [246, 202, 181], blood: 0, lid: 0.02, lash: 0.75, brow: [[10.97, 1.54, 0.04], [11.41, 1.54, 0.36], [12.03, 1.5, 0.7], [12.8, 1.44, 0.92], [13.51, 1.41, 0.97], [13.8, 1.34, 0.91], [13.45, 1.24, 0.8], [12.3, 1.06, 0.72], [10.59, 0.84, 0.27]] },
  { words: ["dreamy"], skin: [236, 193, 173], blood: 2, lid: 0.12, lash: 0, brow: [[8.83, 1.22, 0.17], [9.31, 1.22, 0.53], [10.07, 1.32, 0.76], [11.07, 1.41, 0.92], [11.89, 1.45, 0.92], [12.08, 1.38, 0.94], [11.41, 1.21, 0.98], [9.68, 0.9, 0.82], [7.8, 0.61, 0.09]] },
  { words: ["sunny"], skin: [239, 195, 174], blood: 0, kind: "full", lid: 0.16, lash: 0, brow: [[11.81, 1.79, 0.04], [12.43, 1.79, 0.4], [13.29, 1.89, 0.78], [14.27, 1.89, 0.97], [15.01, 1.73, 1], [15.08, 1.47, 0.96], [14.27, 1.2, 0.87], [12.35, 0.94, 0.55], [10.89, 0.82, 0.03]] },
  { words: ["mellow"], skin: [171, 122, 98], blood: 5, kind: "full", lid: 0.12, lash: 0.1, brow: [[11.14, 1.92, 0.07], [11.62, 1.92, 0.4], [12.29, 1.92, 0.62], [12.96, 1.91, 0.67], [13.58, 1.84, 0.96], [13.64, 1.67, 1], [12.78, 1.43, 0.97], [10.68, 1.09, 0.69], [8.72, 0.83, 0.05]] },
  { words: ["gracious"], skin: [217, 176, 153], blood: 2, kind: "old", lid: -0.07, lash: 0.9, line: [0.55, 0.14], brow: [[9.19, 1.55, 0.08], [9.53, 1.55, 0.34], [9.99, 1.47, 0.76], [10.88, 1.42, 1], [11.92, 1.43, 0.85], [12.5, 1.4, 0.98], [12.15, 1.27, 0.96], [10.6, 0.96, 0.59], [8.71, 0.63, 0.09]] },
  { words: ["wise"], skin: [135, 88, 72], blood: 5, kind: "old", lid: -0.04, lash: 0.6, line: [0.65, 0.2], brow: [[8.47, 1.79, 0.18], [9.39, 1.79, 0.39], [10.66, 1.69, 0.68], [12.09, 1.44, 0.9], [13.43, 1.41, 0.77], [14.01, 1.43, 1], [13.4, 1.33, 0.94], [11.33, 1.02, 0.6], [9.62, 0.75, 0.02]] },
  { words: ["weathered"], skin: [217, 176, 153], blood: 2, kind: "oldest", lid: -0.34, lash: 0.5, line: [0.55, 0.14], brow: [[10.78, 1.38, 0.04], [11.41, 1.38, 0.22], [12.3, 1.38, 0.49], [13.25, 1.44, 0.97], [14.41, 1.43, 0.92], [15.1, 1.34, 0.97], [14.75, 1.21, 0.84], [13.05, 1.04, 0.7], [10.27, 0.88, 0.16]] }
];

export const SMILES = 0.15, FACE_SHAPES = HEADS.flatMap((h) => h.words), AT = [-28, -23, -16, -9, -2, 5, 11, 17, 22];

export function whichHead(word, { skin, full, age, old, east, number }) {
  const said = HEADS.find((h) => h.words.includes(word)), years = age || (old ? 70 : 0), kind = years >= 65 ? "oldest" : years >= 50 ? "old" : full > 0.5 ? "full" : undefined, any = said ? said.skin : skin;
  if (said && (said.kind === kind || (!kind && said.kind === "east"))) return HEADS.indexOf(said) + 1;
  const fits = (k) => HEADS.filter((h) => h.kind === k), of = !kind && east ? fits("east") : fits(kind), by = of.map((h) => [h.skin.reduce((d, c, k) => d + Math.abs(Math.log((c + 8) / (any[k] + 8))), 0), h]).sort((a, b) => a[0] - b[0]), near = kind ? by.slice(0, 1) : by.filter((q, i) => i < 3 || q[0] < by[0][0] + 0.45);
  return HEADS.indexOf(near[number % near.length][1]) + 1;
}

export const browsOf = (own, said) => HEADS[own - 1].brow.map(([mid, half, covers], i) => { const x = AT[i], to = mid + 2.5 * (said.arch - BROWED.arch) * Math.exp(-((x - 4) ** 2) / 120) + 0.14 * (said.tilt - BROWED.tilt) * (x + 4) + 4 * (said.high - BROWED.high); return Math.round(20 * Math.min(25, Math.max(0, to))) + 512 * Math.round(20 * Math.min(3, half * (0.5 + 1.3 * said.thick) / (0.5 + 1.3 * BROWED.thick))) + 32768 * Math.round(63 * Math.min(1, covers)); });

export function headBrowBy(x) { let i = 1; while (i < 8 && x >= AT[i]) i++; return [Math.max(i, 2) - 2, i - 1, i, Math.min(i + 1, 8)]; }
function headBrowSaid(q) { const w = q | 0; return [(w & 511) / 20, ((w >> 9) & 63) / 20, (w >> 15) / 63]; }
export function headBrowAt(x, by, said) {
  const from = AT[by[1]], to = AT[by[2]], w = to - from, t = Math.min(1, Math.max(0, (x - from) / w)), u = t * t, v = u * t, p = ((v - 2 * u + t) * w) / (to - AT[by[0]]), n = ((v - u) * w) / (AT[by[3]] - from), a = 2 * v - 3 * u + 1 - n, b = 3 * u - 2 * v + p;
  const P = headBrowSaid(said[0]), A = headBrowSaid(said[1]), B = headBrowSaid(said[2]), N = headBrowSaid(said[3]); return [a * A[0] + b * B[0] - p * P[0] + n * N[0], a * A[1] + b * B[1] - p * P[1] + n * N[1], a * A[2] + b * B[2] - p * P[2] + n * N[2]];
}

export const browRead = (nine, x) => { const by = headBrowBy(x); return headBrowAt(x, by, by.map((i) => nine[i])); };

export const headOfHers = (P) => (P?.face?.own > 0 ? HEADS[P.face.own - 1].words[0] : null);

export const adorned = (hers) => (hers?.much > 0 ? { liner: mix(0.19, 0.75, hers.much), wing: mix(0.045, 0.34, hers.much), shade: 0 } : null);

export const rosy = (hers, c) => (hers?.much > 0 ? { lips: 0.25 + 0.25 * hers.much, tone: [0.685 * c[0] + 32, 0.42 * c[1] + 21, 0.45 * c[2] + 27].map(Math.round) } : null);


export const BROWED = { thick: 0.6, arch: 0.6, tilt: -0.2, high: 0 }, lidOf = (hers) => (hers?.own ? 0.16 : 0.06);

export const hersIn = (i) => (i === undefined ? "0.0" : `avatar_face(k, ${i})`);

;$run.rule=2;$module("avatar/hers.js",$m,{"step":"each"});
