import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./grown.js";$run.rule=3;

import { ANCHORS, KNUCKLE, SKINS, TIPS, rgb8 } from "./person.js";
import { earsOn } from "./ears.js";
import { nailOf } from "./nails.js";

export { TEETH, toothed } from "./teeth.js";
export const GROWN = ["cat ears", "fox ears", "wolf ears", "bear ears", "mouse ears", "rabbit ears", "dog ears", "cow ears", "pig ears", "devil horns", "demon horns", "bull horns", "ram horns", "goat horns", "unicorn horn", "antlers", "fangs", "tusks", "claws", "nails", "spines", "tongue", "forked tongue", "teeth", "buck teeth", "sharp teeth", "tiger ears", "round ears", "pointed ears", "floppy ears", "ringed tail", "tapering tail", "short tail", "long tail", "cobra hood", "talons", "feather tail"];

const TONES = [[null, "#e8a0a0"], [null, "#f2e2d0"], [null, "#d8ccc0"], [null, "#e8b8a0"], [null, "#e8a8a8"], [null, "#f0b0b0"], [null, "#d8a090"], [null, "#e8a8a0"], ["#e8a0a0", "#d88080"], ["#8a1414", "#2a0808"], ["#2c2426", "#14100f"], ["#d8c8a8", "#6a5a44"], ["#8a7558", "#4a3c2c"], ["#5a4a3a", "#2c241c"], ["#f4ead8", "#e0c070"], ["#8a6a4a", "#d8c4a0"], ["#f6f2e6", "#f6f2e6"], ["#f2e8d0", "#d8c8a0"], ["#2a2624", "#2a2624"], ["#c81e3c", "#c81e3c"], ["#4a5a3a", "#2a3424"], ["#d8566c", "#b8405a"], ["#b04078", "#7a2854"], ["#f6f2e6", "#f6f2e6"], ["#f6f2e6", "#f6f2e6"], ["#f6f2e6", "#f6f2e6"], [null, "#2a1a14"], [null, "#e8b8a0"], [null, "#e8a8a8"], [null, "#d8a090"], [null, "#2a2624"], [null, "#d8ccc0"], [null, "#f2ebe0"], [null, "#2a2624"], [null, "#d8c48a"], ["#c8962e", "#2a2420"], [null, null]];


export const BALL = [0.112, 0.114, 0.112];   
export function creature(t, B) {
  const num = (v, d, a, b) => (typeof v === "number" && Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d), W = num(t.head?.wide, 1, 0.6, 1.6), L = num(t.head?.long, 1, 0.6, 1.6), E = t.face?.eyes ?? {}, k = num(E.size, 1.1, 0.8, 1.4), x = 0.044 * W * num(E.apart, 1, 0.85, 1.2), y = 0.012 * num(E.high, 0, -1, 1) - 0.004;
  const bright = (c) => 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2], iris = rgb8(E.iris, "#141216"), tone = bright(rgb8(t.skin?.tone, SKINS[4])) < 90 && bright(iris) < 90 ? [224, 168, 58] : iris, z = (x, y) => -0.002 + BALL[2] * Math.sqrt(Math.max(0, 1 - (x / (BALL[0] * W)) ** 2 - ((y - 0.01) / (BALL[1] * L)) ** 2)), hex = "#" + tone.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
  const to = (p) => p.map((v, e) => v + ANCHORS.head[1][e] - ANCHORS.face[1][e]), ball = (at, r, tone, o) => ({ shape: "ball", at: to(at), r, tone, ...o }), up = z(x, y), two = { mirror: true }, smile = [-0.034, -0.017, 0, 0.017, 0.034].map((v) => [v, -0.062 + 9 * v * v, z(v, -0.062 + 9 * v * v) - 0.0005]);
  return [{ name: "a plain face", on: "face", matter: "plastic", blend: 0, shapes: [ball([x, y, up - 0.004], [0.02 * k, 0.023 * k, 0.011], hex, two), ...(bright(tone) < 60 ? [] : [ball([x, y, up + 0.0025], [0.0115 * k, 0.0155 * k, 0.0065], "#141216", two)]), ...[1, -1].map((s) => ball([s * x + 0.0055 * k, y + 0.0085 * k, up + 0.006], [0.005 * k, 0.005 * k, 0.0035], "#ffffff")), ...(B.mouthed ? [] : [{ shape: "curve", points: smile.map(to), r: [0.0035, 0.0035], tone: "#1a1416" }])] }];
}

export const BIRDS = ["talons", "feather tail"];

export const GROWS = 6;

export const EARFORM = { "cat ears": [0.085, 1, 0, 0.35], "fox ears": [0.12, 1, 0, 0.35], "wolf ears": [0.115, 1, 0, 0.35], "pointed ears": [0.115, 1, 0, 0.35], "bear ears": [0.06, 1.15, 0, 1], "tiger ears": [0.06, 1.15, 0, 1], "round ears": [0.06, 1.15, 0, 1], "mouse ears": [0.085, 1.45, 0, 1], "rabbit ears": [0.25, 0.9, 0, 0.7], "dog ears": [0.12, 1, 130, 0.7], "floppy ears": [0.13, 1, 130, 0.7], "cow ears": [0.11, 0.9, 80, 0.7], "pig ears": [0.075, 1.05, 40, 0.35] };

export function grow(g, hair, armless, shod, animal, plain) {
  if (animal && / ears$/.test(g.kind)) return earsOn(g.kind, g.size, g.tone ?? hair, g.tone2 ?? TONES[GROWN.indexOf(g.kind)][1]);
  const i = GROWN.indexOf(g.kind), k = g.size, tone = g.tone ?? TONES[i][0] ?? hair, tone2 = g.tone2 ?? TONES[i][1];
  
  
  const from = (o) => (p) => [0, 1, 2].map((e) => o[e] + (p[e] - o[e]) * k), r = (...v) => v.map((x) => Math.max(0.002, x * k)), up = (p) => p && [p[0], p[1] + 0.115, p[2] - 0.006], on = (where, matter, shapes) => [{ name: g.kind, on: where === "crown" ? "head" : where, matter, tone, shapes: where === "crown" ? shapes.map((s) => ({ ...s, at: up(s.at), ...(s.to ? { to: up(s.to) } : {}), ...(s.points ? { points: s.points.map(up), at: undefined } : {}) })) : shapes }], two = { mirror: true };
  const cup = (root, tip, wide, inner) => { const at = from(root); return [{ shape: "cone", at: root, to: at(tip), r: r(wide, 0.005), ...two }, { shape: "cone", at: at([root[0], root[1] + 0.004, root[2] + wide * 0.5]), to: at([tip[0] * 0.94 + root[0] * 0.06, root[1] + (tip[1] - root[1]) * 0.78, tip[2] + wide * 0.3]), r: r(wide * 0.62, 0.004), tone: inner, ...two }]; };
  if (g.kind === "pointed ears" || g.kind === "cat ears") return on("crown", "fur", cup([0.058, -0.022, 0], [0.086, 0.075, -0.004], 0.04, tone2));
  if (g.kind === "fox ears" || g.kind === "wolf ears") return on("crown", "fur", [...cup([0.058, -0.022, 0], [0.094, 0.115, -0.008], 0.044, tone2), ...(g.kind === "wolf ears" ? [] : [{ shape: "cone", at: from([0.058, -0.022, 0])([0.086, 0.078, -0.006]), to: from([0.058, -0.022, 0])([0.096, 0.121, -0.009]), r: r(0.017, 0.004), tone: "#1c1614", ...two }])]);
  if (g.kind === "round ears" || g.kind === "bear ears" || g.kind === "tiger ears" || g.kind === "mouse ears") { const R = g.kind === "mouse ears" ? 0.062 : 0.036, o = [0.07, -0.02, 0], c = from(o)([0.07 + R * 0.35, -0.02 + R * 0.75, 0]); return on("crown", "fur", [{ shape: "ball", at: c, r: r(R, R, R * 0.42), ...two }, { shape: "ball", at: [c[0], c[1], c[2] + R * 0.26 * k], r: r(R * 0.64, R * 0.64, R * 0.26), tone: tone2, ...two }]); }
  if (g.kind === "rabbit ears") { const a = from([0.04, -0.02, 0]); return on("crown", "fur", [{ shape: "ball", at: a([0.052, 0.1, -0.012]), r: r(0.027, 0.125, 0.016), turn: [-8, 0, -8], ...two }, { shape: "ball", at: a([0.052, 0.1, -0.001]), r: r(0.015, 0.098, 0.009), turn: [-8, 0, -8], tone: tone2, ...two }]); }
  if (g.kind === "floppy ears" || g.kind === "dog ears") { const a = from([0.066, -0.02, 0]); return on("crown", "fur", [{ shape: "curve", points: [[0.06, -0.015, 0], a([0.098, -0.02, 0.006]), a([0.116, -0.075, 0.012]), a([0.112, -0.13, 0.018])], r: r(0.022, 0.03), ...two }]); }
  if (g.kind === "cow ears" || g.kind === "pig ears") { const a = from([0.08, -0.055, 0]), pig = g.kind === "pig ears"; return on("crown", pig ? "skin" : "fur", pig ? cup([0.06, -0.03, 0.01], [0.098, 0.045, 0.05], 0.036, tone2) : [{ shape: "ball", at: a([0.126, -0.06, 0]), r: r(0.052, 0.024, 0.014), turn: [0, 0, -14], ...two }, { shape: "ball", at: a([0.128, -0.061, 0.008]), r: r(0.036, 0.014, 0.01), turn: [0, 0, -14], tone: tone2, ...two }]); }
  
  if (/ tail$/.test(g.kind)) {
    const way = g.kind === "long tail" ? [[0, 0, 0], [0, -0.03, -0.12], [0, -0.14, -0.27], [0, -0.29, -0.37], [0, -0.4, -0.5], [0, -0.42, -0.66]] : g.kind === "tapering tail" ? [[0, 0.01, 0.01], [0, -0.06, -0.12], [0, -0.17, -0.27], [0, -0.3, -0.42], [0, -0.42, -0.58]] : [[0, 0, 0], [0, 0, -0.11], [0, -0.06, -0.24], [0, -0.17, -0.36], [0, -0.29, -0.43], [0, -0.39, -0.43]];
    const P = way.map(from([0, 0, 0])), fur = (shapes) => [{ name: g.kind, on: "tail", matter: "fur", tone, blend: 0.02, shapes }];
    
    if (g.kind === "feather tail") return [{ name: g.kind, on: "tail", matter: "leather", tone, shapes: [-3, -2, -1, 0, 1, 2, 3].map((j) => { const a = j * 0.23, l = (0.44 - 0.018 * j * j) * k, q = (f, down) => [Math.sin(a) * l * f, -l * down, -0.02 - Math.cos(a) * l * 0.82 * f - 0.003 * Math.abs(j)]; return { shape: "curve", points: [q(0, 0), q(0.5, 0.42), q(1, 0.8)], r: r(0.02, 0.044, 0.03), flat: 0.2, ...(j % 2 && tone2 ? { tone: tone2 } : {}) }; }) }];
    if (g.kind === "short tail") return fur([{ shape: "ball", at: [0, 0.012 * k, -0.045 * k], r: r(0.036, 0.05, 0.05) }, { shape: "ball", at: [0, -0.012 * k, -0.052 * k], r: r(0.03, 0.036, 0.04), tone: tone2 }]);
    if (g.kind === "long tail") return fur([{ shape: "curve", points: P, r: r(0.024, 0.014) }, { shape: "ball", at: P[P.length - 1], r: r(0.03, 0.026, 0.044), tone: tone2 }]);
    if (g.kind === "tapering tail") return fur([{ shape: "curve", points: P, r: r(0.07, 0.016) }]);
    const N = 9, at = (f) => { const q = f * (P.length - 1), j = Math.min(P.length - 2, Math.floor(q)); return [0, 1, 2].map((e) => P[j][e] + (P[j + 1][e] - P[j][e]) * (q - j)); }, wide = (f) => 0.03 + 0.03 * Math.sin(Math.PI * Math.min(1, 0.12 + 0.86 * f));
    return fur(Array.from({ length: N }, (_, j) => { const a = j / N, b = Math.min(1, (j + 1.25) / N); return { shape: "curve", points: [at(a), at((a + b) / 2), at(b)], r: r(wide(a), wide(b)), ...(j % 2 ? { tone: tone2 } : {}) }; }).concat([{ shape: "ball", at: at(1), r: r(0.026, 0.026, 0.03), tone: tone2 }]));
  }
  
  
  const horn = (points, a0, a1, tip) => { const a = from(points[0]), P = points.map(a), n = P.length - 1, [o, b, c] = P.slice(n - 2), bend = (t) => [0, 1, 2].map((e) => b[e] + 0.5 * t * (c[e] - o[e] + t * (2 * o[e] - 5 * b[e] + 3 * c[e] + t * (3 * b[e] - o[e] - 2 * c[e])))), swell = plain ? 0 : 0.3, wide = (u) => (a0 + (a1 - a0) * (u / n)) * (1 + swell * Math.max(0, 1 - (u * 8) / n) ** 2);
    return [{ shape: "curve", points: [...P.slice(0, n), bend(1 / 6)], r: r(...points.map((_, i) => (i < n ? wide(i) : 0.3 * wide(n - 1)))), ...two }, { shape: "curve", points: [0, 1 / 3, 2 / 3, 1].map(bend), r: r(1.08 * wide(n - 1) + 0.0004, a1), tone: tip, ...two }, { shape: "ball", at: points[0], r: plain ? r(a0 * 1.12, a0 * 0.6, a0 * 1.12) : r(a0 * 1.42, a0 * 0.9, a0 * 1.42), tone: plain ? tip : "#" + (rgb8(tone) ?? [40, 34, 34]).map((v) => Math.round(v * 0.55).toString(16).padStart(2, "0")).join(""), ...two }]; };
  if (g.kind === "devil horns") return on("crown", "bone", horn([[0.05, -0.028, 0.055], [0.062, 0.016, 0.062], [0.056, 0.05, 0.052]], 0.017, 0.002, tone2));
  if (g.kind === "demon horns") return on("crown", "bone", horn([[0.056, -0.03, 0.045], [0.098, 0.03, 0.05], [0.105, 0.1, 0.02], [0.08, 0.165, 0]], 0.025, 0.003, tone2));
  if (g.kind === "bull horns") return on("crown", "bone", horn([[0.066, -0.035, 0.015], [0.13, -0.03, 0.025], [0.175, 0.01, 0.04], [0.172, 0.075, 0.05]], 0.028, 0.003, tone2));
  if (g.kind === "goat horns") return on("crown", "bone", horn([[0.042, -0.022, 0.045], [0.05, 0.06, 0.03], [0.062, 0.115, -0.04], [0.078, 0.11, -0.13]], 0.022, 0.003, tone2));
  if (g.kind === "ram horns") return on("crown", "bone", horn([[0.06, -0.026, 0.03], [0.115, 0.03, 0], [0.155, 0.015, -0.055], [0.168, -0.06, -0.07], [0.172, -0.115, -0.02], [0.182, -0.105, 0.045], [0.19, -0.055, 0.055]], 0.034, 0.006, tone2));
  if (g.kind === "unicorn horn") { const a = from([0, -0.06, 0.088]); return on("crown", "bone", [{ shape: "cone", at: [0, -0.06, 0.088], to: a([0, 0.12, 0.15]), r: r(0.019, 0.002) }, ...[0.2, 0.4, 0.6, 0.78].map((q) => ({ shape: "ring", at: a([0, -0.06 + 0.18 * q, 0.088 + 0.062 * q]), r: Math.max(0.005, 0.0165 * k * (1 - q)), thick: 0.0034 * k, turn: [19, 0, 8], tone: tone2 }))]); }
  if (g.kind === "antlers") { const a = from([0.045, -0.025, 0.01]), c = (p, r0, r1) => ({ shape: "curve", points: p.map(a), r: r(r0, r1), ...two }); return on("crown", "bone", [c([[0.045, -0.025, 0.01], [0.085, 0.06, -0.02], [0.155, 0.13, -0.03], [0.165, 0.235, 0]], 0.016, 0.005), c([[0.07, 0.03, -0.01], [0.085, 0.07, 0.05], [0.082, 0.11, 0.075]], 0.011, 0.003), c([[0.125, 0.1, -0.025], [0.115, 0.16, 0], [0.105, 0.2, 0.01]], 0.01, 0.003), c([[0.16, 0.155, -0.025], [0.205, 0.19, -0.02], [0.215, 0.235, -0.01]], 0.01, 0.003)]); }
  if (g.kind === "fangs") return on("face", "bone", [{ shape: "cone", at: [0.016, -0.045, -0.006], to: [0.0155, -0.045 - 0.018 * k, -0.004], r: r(0.0045, 0.001), ...two }]);
  if (g.kind === "tusks") return on("face", "bone", [{ shape: "curve", points: [[0.02, -0.066, -0.018], [0.0235, -0.061, -0.002], [0.0255, -0.06 + 0.018 * k, -0.002]], r: r(0.0055, 0.0012), ...two }]);
  if (g.kind === "claws" || g.kind === "nails" || g.kind === "talons") {
    const bird = g.kind === "talons", long = (g.kind === "nails" ? 0.016 : 0.036) * k, thick = g.kind === "nails" ? 0.0046 : 0.0062;
    
    const toe = (x, spread, len, s) => { const p = (f, y) => [s * (x + Math.sin(spread) * len * f), y, 0.01 + Math.cos(spread) * len * f]; return [{ shape: "curve", points: [p(0, 0.052), p(0.3, 0.032), p(0.62, 0.022), p(0.9, 0.018)], r: r(0.02, 0.016, 0.0185, 0.0135) }, { shape: "curve", points: [p(0.88, 0.02), p(1.06, 0.026), p(1.2, 0.012)], r: r(0.0135, 0.009, 0.0022), tone: tone2 }]; }, foot = (s) => [...toe(0, 0, 0.155 * k, s), ...toe(0.006, 0.48, 0.145 * k, s), ...toe(-0.006, -0.48, 0.145 * k, s), ...toe(0, Math.PI, 0.1 * k, s), { shape: "ball", at: [0, 0.066, -0.008], r: r(0.034, 0.036, 0.042) }, { shape: "cone", at: [0, 0.07, -0.016], to: [0, 0.15, -0.03], r: [0.034, 0.035] }], feet = bird && !shod ? [["left", 1], ["right", -1]].map(([n, s]) => ({ name: g.kind, on: n + "Foot", matter: "bone", blend: 0.018, tone, shapes: foot(s) })) : [];
    return [...feet, ...["left", "right"].flatMap((n) => Object.keys(TIPS).map((f) => {
      if (!bird && !plain) return { name: g.kind, on: n + f + "3", matter: g.kind === "nails" ? "plastic" : "bone", tone, shapes: [nailOf(f, n === "left" ? 1 : -1, g.kind, k)] };
      const [a, z, up] = TIPS[f].map((v, i) => v - KNUCKLE[f + "3"][i]), l = Math.hypot(a, z, up), at = (m) => [(n === "left" ? 1 : -1) * ((up / l) * m + 0.002), (-a / l) * m, (z / l) * m];
      return { name: g.kind, on: n + f + "3", matter: "bone", tone: bird ? tone2 : tone, shapes: [{ shape: "cone", at: at(l - 0.009), to: at(l + long), r: [thick, 0.002] }] };
    }))];
  }
  
  if (g.kind === "tongue" || g.kind === "forked tongue") { const s = g.kind === "tongue" ? 1 : 0.6, tip = [0, -0.05 - 0.03 * k, 0.018]; return on("face", "skin", [{ shape: "curve", points: [[0, -0.05, -0.014], [0, -0.051, 0.006], [0, -0.058 - 0.012 * k, 0.016], tip], r: [0.012 * k * s, 0.0125 * k * s, 0.011 * k * s, 0.007 * k * s], flat: 0.5 }, ...(g.kind === "tongue" ? [{ shape: "curve", points: [[0, -0.056, 0.0145], [0, -0.06 - 0.018 * k, 0.0195]], r: [0.002, 0.002], tone: tone2 }] : [0.007, -0.007].map((x) => ({ shape: "curve", points: [tip, [x * k, tip[1] - 0.014 * k, tip[2] + 0.004]], r: [0.0035 * k, 0.002] })))]); }
  if (g.kind === "teeth" || g.kind === "buck teeth" || g.kind === "sharp teeth") { const y = -0.0485, z = 0.0035, big = g.kind === "buck teeth"; return on("face", "bone", (big ? [[0.0034, 1.3, 1.55]] : [[0.0033, 1.1, 1.15], [0.0093, 1.05, 1.05], [0.0152, 0.95, 0.85]]).map(([x, w, h]) => ({ ...(g.kind === "sharp teeth" ? { shape: "cone", at: [x, y, z], to: [x, y - 0.0105 * h * k, z + 0.001], r: r(0.0029 * w, 0.0012) } : { shape: "box", at: [x, y - 0.0044 * h * k, z], size: [0.0029 * w, 0.0044 * h * k, 0.002], round: 0.002 }), ...two }))); }
  
  if (g.kind === "cobra hood") { const [y, z, w, h, out, back] = armless ? [-0.1, -0.03, 0.22, 0.52, "M0 3 C26 2 62 8 84 26 C104 42 100 58 78 72 C52 86 22 95 0 100 Z", [0.08, 0.25, 0.034]] : [-0.02, -0.06, 0.26, 0.37, "M0 2 C34 0 62 8 78 30 C92 50 100 74 92 98 L0 100 Z", [0.08, 0.15, 0.03]], at = (x, up, ahead) => [x * k, (y + up) * k - (armless ? 0 : 0.17 * (1 - k)), z + ahead], half = (wide, high, x, up, ahead, thick, o) => ({ shape: "slab", at: at(x, up, ahead), d: out, size: [wide * k, high * k], thick, puff: 0.7, round: 0.004, turn: [0, -22, 0], ...two, ...o }); return [{ name: g.kind, on: armless ? "neck" : "head", matter: "skin", tone, blend: 0.035, shapes: [half(w, h, 0.46 * w, 0, 0, 0.022), { shape: "ball", at: at(0, 0, -0.035), r: r(...back) }, half(0.8 * w, 0.84 * h, 0.42 * w, 0.02 * h, armless ? 0.011 : 0.024, 0.016, { tone: tone2 })] }]; }
  
  return [{ name: "spines", on: "back", matter: "bone", tone, shapes: [0, 1, 2, 3, 4].map((j) => ({ shape: "cone", at: [0, 0.14 - 0.075 * j, 0.012], to: [0, 0.14 - 0.075 * j - 0.012, 0.012 - 0.085 * k * (1 - 0.09 * j)], r: r(0.022, 0.002), ...(j % 2 ? { tone: tone2 } : {}) })) }];
}

;$run.rule=2;$module("avatar/grown.js",$m,{});
