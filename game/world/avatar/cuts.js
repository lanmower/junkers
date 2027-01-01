import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./cuts.js";$run.rule=3;


"no things";
import { armhole } from "./armhole.js";
import { smin } from "./forms.js";
import { smooth, clamp, mix, PLATE } from "./person.js";

export const SKIN = 0.0018;


export const BELT = 0.026;
export function beltOn(wear, y, f, w, stands) { if (w?.at != null) return f(w.at);  const up = stands ? Math.max(0, (w?.wideBelt ?? 0) - BELT) : 0, j = wear.findLastIndex((x) => !x.under && (x.kind === "legs" || x.kind === "skirt")), b = wear[j];  return b && !wear.some((x, i) => x.kind === "top" && !x.under && (x.leg || (f(x.hem) < f(b.top) && (i > j || f(x.hem) < 0.88)))) ? Math.min(y + 0.08, f(b.top) - 0.03) + up : wear.some((x) => x.kind === "plate" && x.on === "chest") ? Math.min(y + up, f(PLATE.chest.y[0]) - 0.029) : y + up; }
function ball(x, y, z, w, d, R) { const fr = smooth(-0.05, 0.03, z), dy = y - 1.43; return Math.hypot(x / w, dy < 0 ? dy / mix(1, d, fr) : dy, (z + 0.006) * mix(1.05, 0.42, fr)) - R; }

const BALLS = { crew: [1, 0.7, 0.073], v: [1, 0.7, 0.071], plunge: [1, 0.7, 0.071], scoop: [1.06, 1.5, 0.081], wide: [1.75, 0.72, 0.075], boat: [1.85, 0.62, 0.074], low: [1.28, 2.6, 0.081], keyhole: [1, 0.66, 0.068], square: [1, 0.66, 0.066], halter: [1, 0.62, 0.06], cowl: [1.2, 1.9, 0.08] };

export const neckOut = (k, cut) => (k === "square" ?  (cut ? 0.082 : LINES.square[1]) : (BALLS[k] ?? BALLS.crew)[0] * (BALLS[k] ?? BALLS.crew)[2]);

const LINES = { hood: [1.346, 0.084, 1.411, 1.423, 1.6], crew: [1.384, 0.084, 1.411, 1.423, 1],  v: [1.303, 0.081, 1.411, 1.423, 1, 1], deep: [1.255, 0.081, 1.411, 1.423, 1, 1],  zipped: [1.255, 0.081, 1.411, 1.423, 1.8, 1], wrap: [1.225, 0.081, 1.411, 1.423, 1, 1],  deepWrap: [1.205, 0.086, 1.411, 1.423, 1, 1], vWrap: [1.25, 0.084, 1.411, 1.423, 1, 1], highWrap: [1.3, 0.084, 1.411, 1.423, 1, 1], plunge: [1.1, 0.084, 1.411, 1.423, 1, 1], scoop: [1.322, 0.09, 1.406, 1.416, 0.6], wide: [1.375, 0.114, 1.389, 1.384, 0.85, 2, 16], boat: [1.383, 0.107, 1.398, 1.389, 0.75, 2, 16], low: [1.244, 0.106, 1.396, 1.406, 0.55], racer: [1.229, 0.103, 1.388, 1.31, 0.291], keyhole: [1.388, 0.08, 1.412, 1.424, 1], square: [1.281, 0.113, 1.416, 1.366, 0.28, 6], halter: [1.394, 0.072, 1.428, 1.428, 1], band: [1.45, 0.072, 1.46, 1.46, 1] };


for (const L of Object.values(LINES)) { L[5] ??= 2; L[6] ??= 0; L[8] = L[3] > L[2] ? 1.47 - L[3] : 0; L[9] = L[8] > 0 ? L[3] - 0.026 : L[2]; L[7] = L[0] - 0.25 * Math.hypot(1, (Math.max(L[2], L[3]) - L[0]) / L[1] * L[5] * Math.max(1, L[4])); }
function lineIn(k, x, y, z, least = 0) {
  const L = LINES[k] ?? LINES.crew, low = Math.max(L[0], least); if (y < L[7]) return low - y; const W = L[1], over = L[6], f = smooth(-0.03, 0.03, z), side = mix(L[9], L[2], smooth(-0.05, -0.005, z)), drop = side - mix(L[3], low, f), e = mix(1, L[4], f), q = mix(2, L[5], f), ax = Math.abs(x), u = Math.min(ax / W, 0.98), u1 = q === 2 ? u : q === 1 ? 1 : u ** (q - 1), v = 1 - u * u1, v1 = e === 1 ? 1 : v ** (e - 1), s = (drop / W) * q * e * u1 * v1;
  const a = (side - drop * v * v1 - y) / Math.sqrt(1 + s * s), dz = z + 0.012,  b = (L[8] > 0 && dz < 0 ? W * Math.hypot(ax / W, dz / L[8]) : ax) - W + (over > 0 ? (over * dz * dz) / (1 + 900 * dz * dz) : 0);  return Math.max(a, b) + Math.max(0, 0.03 - Math.abs(a - b)) ** 2 / 0.12;
}

const lineFor = (g, k) => g.racer ? "racer" : (k === "v" && !g.wrap && (g.layered || g.open > 0 || ["notch", "peak", "shawl", "sailor"].includes(g.collar)) ? "deep" : g.wrap ? (g.fine ? { plunge: "deepWrap", v: "vWrap" }[g.neck] ?? "highWrap" : "wrap") : k === "v" && g.collar === "stand" && g.close === "zip" && g.least === undefined ? "zipped" : k);
 export const isVee = (g) => (LINES[lineFor(g, g.neck)] ?? LINES.crew)[5] === 1;
export const lapFrom = (g) => g.wrap && g.cup ? g.cup.dip : Math.max((LINES[lineFor(g, g.neck)] ?? LINES.crew)[0],  Math.min(g.least ?? 0, g.wrap ? LINES.v[0] : 9)), lapIn = (g, x, y) => {
  const low = lapFrom(g), u = g.wrap === "right" ? -x : x;
  if (g.cup) {
    
    
    const bend = u > 0 ? 2.8 : 0.32;
    return (low + u * (0.61 + bend * u) - y) / Math.hypot(1, 0.61 + 2 * bend * u);
  }
  const W = LINES[lineFor(g)], s = g.fine && y < low ? 0.78 : W[1] / (W[2] - low);
  return (u - (y - low) * s) / Math.hypot(1, s);
};

const wing = (x, y, cx, cy, rx, ry, c, s) => (1 - Math.hypot((c * (x - cx) + s * (y - cy)) / rx, (c * (y - cy) - s * (x - cx)) / ry)) * ry;
export const BARE = ["sweetheart", "off", "slid", "tube", "halter", "one", "triangle", "butterfly", "cami", "band"];

export const over1 = (g) => g.neck === "one" && g.strap > 0, strung = (g) => g.strap > 0 && BARE.includes(g.neck) && !over1(g);

const ROOT1 = 0.066; export const out1 = (g) => ROOT1 + (g.fine ? 0.01 : 0) + g.strap;



const LEG = {
  high: { rise: 1.008, front: 0.03, back: 0.045, inset: 0.028, joined: true },
  brief: { rise: 0.997, front: 0.028, back: 0.045, inset: 0.04, joined: true },
  boy: { rise: 0.8, front: 0.1, back: 0.12, inset: 0.085, low: 0.756, joined: false }
};
export const LEGS = Object.keys(LEG);
export const gusset = (k) => !!LEG[k]?.joined;
export const legBottom = (k, hip) => gusset(k) ? hip.join - SKIN : LEG[k].low;
export function legIn(k, x, y, z, hip, top, leg, waist = top, stitch = 0) {
  const { rise, front, back, inset: band, joined: fitted } = LEG[k], low = legBottom(k, hip), f = smooth(-0.065, 0.085, z);
  
  
  const high = k === "high", inset = fitted ? Math.max(band, 4 * stitch) : band;
  const w = fitted ? mix(high ? 0.018 : 0.025, 0.033, f) : hip.grown ? mix(0.088, 0.046, f) : mix(back, front, f);
  const side = Math.max(low, Math.min(rise, (fitted ? mix(top, waist, f) : top) - inset));
  const ax = Math.abs(x), span = hip.width * mix(0.98, fitted ? 0.843 : 0.83, smooth(0.8, 1, side));
  
  const run = ax - w, start = fitted ? -smin(-run, 0, 0.021) : run;
  const t = clamp(start / Math.max(0.02, span - w)), u = t * (1 - (1 - f) * (1 - t) * (fitted ? 0.07 : 0.3));
  const slope = fitted ? mix(high ? 1.7 : 1.13, 1.99, f) : 0.82 + 1.09 * f;
  const seat = mix(low, side, u * (u * (3 - 2 * u) - (fitted ? 0.31 * u * (1 - u) : 0) + slope * (1 - u) ** 2));
  if (!fitted) return (y - seat) * 0.72;
  
  
  const throat = hip.width * (high ? 0.06 : 0.072);
  
  const fold = SKIN * smooth(w, 0, Math.abs(y - low));
  const along = (ax - throat - Math.PI * fold) / hip.width;
  const climb = -(high ? 0.32 : 0.295) * smin(-along, 0, 0.022);
  const depth = Math.max(0, Math.min(rise, waist - inset) - low);
  const opening = low + smin(climb, depth, depth / 3);
  
  const turn = 2 * fold * smooth(0, 2 * SKIN, ax);
  const arc = (y - turn - mix(seat, opening, smooth(0.005, 0.082, z))) * 0.72;
  const riseAt = y - low, outer = smooth(0.044, 0.097, Math.max(ax, riseAt));
  const share = 0.58 + 0.236 * smooth(-0.006, 0.047, riseAt) + 0.16 * smooth(0.016, 0.049, ax);
  return smin(arc, 0.082 * (share + outer - leg), 0.019);
}

export const between = (k, x, y, z) => { const { front, back } = LEG[k]; return gusset(k) && Math.abs(x) < mix(back, front, smooth(-0.065, 0.085, z)) + 0.012 && y < 0.865; };

const PEAK = [0.07, 1.3075], DIP = 1.285, heartAt = (ax) => mix(DIP, PEAK[1], smooth(-PEAK[0], PEAK[0], 2 * ax - PEAK[0])),  fallen = (ax, z) => 0.045 * smooth(0.45, 1.45, Math.atan2(ax, z + 0.02));

const CAMI = [1.262, 0.9, 0.01], COWL = [1.234, 1.073, 0.048, 3.8], cowlAt = (ax, y) => { const s = Math.hypot(ax, COWL[2]) - COWL[2]; return (y - (COWL[1] - COWL[3] * COWL[0]) * s) / (1 + COWL[3] * s); };



export const neckOf = (g, cut) => (cut ? g.neck : g.neck === "cowl" || g.collar === "cowl" ? "crew" : g.hood && (g.neck === undefined || g.neck === "crew" || g.neck === "high" || g.neck === "mock") ? "hood" : g.neck === "crew" && (g.collar === "notch" || g.collar === "peak" || g.collar === "shawl") ? "v" : (g.neck === "high" || g.neck === "mock") && (g.collar === "shirt" || g.collar === "stand" || g.collar === "bow" || g.collar === "high" || g.collar === "flared") ? "crew" : g.neck);
export function stoodNeck(g, cut, k = neckOf(g, cut)) { return k === "high" || k === "mock" || (cut && ((g.collar === "shirt" && g.neck === "crew" && !(g.open > 0.3)) || (!(g.open > 0) && (g.collar === "stand" || g.collar === "bow") && (g.neck === "crew" || g.neck === "keyhole")))); }



const closely9 = (g) => (g.fine || g.cowl) && g.drape === "hip";
const HIP9 = [1.12, 1.05], hipBy = (x, y, z, fine, wrap, cowl) => { let a = HIP9[0] - Math.atan2(x, z); if (a > Math.PI) a -= 2 * Math.PI; const u = Math.abs(a) * 0.14, v = (fine ? 1.025 : HIP9[1]) - y, far = Math.hypot(u, v), way = Math.atan2(v, 0.32 * (u / 0.32) ** 0.8);  if (fine) {
    
    
    const across = smooth(0.535, 0.31, far) * smooth(1.55, 1.21, way);
    const down = smooth(wrap ? -0.8 : -0.57, 0.06, way) * smooth(cowl ? COWL_END : 1.15, cowl ? 1.025 : 1.06, y);
    const depth = Math.min(0.019, far * 0.084) * smooth(0.017, 0.078, far);
    return [way + 0.28 * u * a + (a < 0 ? 2 : 0), depth * across * down * (a < 0 ? 0.64 : 1), clamp(0.042 * far, 0.005, 0.014)];
  }
  return [way + (a < 0 ? 2 : 0), Math.min(0.018, 0.1 * far) * smooth(0.03, 0.08, far) * smooth(0.5, 0.26, far) * smooth(-0.35, 0, way) * smooth(1.5, 1.25, way) * (a < 0 ? 0.7 : 1), clamp(0.045 * far, 0.0045, 0.0115)]; },  crest9 = (n) => 1 - (0.5 - 0.5 * n) ** 2;

const A45 = Math.SQRT1_2, rollsAt = (g, x, y, z) => { const ax = Math.abs(x), a = (ax - 0.148 - y + 1.335) * A45, c = (ax - 0.148 + y - 1.335) * A45, arm = smooth(-0.105, -0.075, c) * smooth(0.03, 0.07, a), one = (t, round, deep) => { const s = Math.abs(Math.sin(Math.PI * t)),  full = (1.1 * s * s) / (s * s + 0.1); return deep * full * (0.92 + 0.08 * Math.sin(round * 5 + t * 2.1)) + 0.0012 * (1 - full) * Math.sin(round * 31); }; return (1 - arm) * one((y - (g.hem ?? 0) - 0.015) / 0.1, Math.atan2(x, z), 0.02) + arm * one((a - 0.02) / 0.1, Math.atan2(c, z + 0.004), 0.017); };

const PIN9 = [0.1, 1.42], pinBy = (x, y, z) => { const u = PIN9[0] - x, v = PIN9[1] - y, far = Math.hypot(u, v), way = Math.atan2(v, u); return [way + (z < 0 ? 2 : 0), Math.min(0.014, 0.085 * far) * smooth(0.06, 0.17, far) * smooth(0.48, 0.25, far) * smooth(0.15, 0.4, way) * smooth(1.95, 1.6, way) * mix(1, 0.5, smooth(1.12, 1.18, y) * smooth(1.34, 1.28, y) * smooth(0, 0.05, z)) *  smooth(1.1, 1.18, y), clamp(0.045 * far, 0.0045, 0.0115)]; },  tied = (g) => g.fine && g.line === "kerchief" && g.kind === "top", tiedBy = (x, y, z) => { if (z < 0) return [0, 0, 9]; const v = 1.46 - y, far = Math.hypot(x, v), ax = Math.abs(x); return y > 1.3 ? [Math.atan2(x, v), 0.006 * smooth(0.015, 0.04, far) * smooth(0.14, 0.06, far), clamp(0.06 * far, 0.004, 0.0115)] : [(0.36 * x) / (0.05 + 0.55 * Math.max(0, y - 1.03)), 0.007 * smooth(1.235, 1.14, y) * smooth(0.15, 0.09, ax), 0.0115]; },  cowlBy = (x, y, z) => {
    if (z < 0.02) return [0, 0, 9];
    const ax = Math.abs(x), t = COWL[0] - cowlAt(ax, y);
    return [(2 * Math.PI * (t - 0.009)) / (0.038 + 0.073 * Math.max(0, t)), 0.014 * smooth(-0.006, 0.008, t) * smooth(0.16, 0.04, t) * smooth(0.135, 0.059, ax) * smooth(COWL_END, 1.135, y), clamp(0.006 + 0.04 * t, 0.006, 0.012)];
  };


const COWL_END = 1.087, cowlArea = (g, y) => g.cowl && y >= COWL_END;
const drawnBy = (g, x, y, z) => {
  
  
  
  if (g.sleeveFold && Math.abs(x) > 0.175) {
    const { along, end, ease } = g.sleeveFold;
    const a = along(x, y), u = end - a, s = (Math.abs(x) + y - 1.483) * A45;
    if (u < 0 || a < 0.08 || u > 0.29) return [0, 0, 9];
    const t = Math.atan2(z + 0.004, s), side = x < 0 ? 1 : -1;
    const draw = smooth(0.08, 0.16, a) * smooth(0.29, 0.11, u) * smooth(0, 0.027, u) * smooth(0.175, 0.225, Math.abs(x));
    const bias = 0.014 * Math.sin(t + side * 0.4 + u * 19) + 0.005 * Math.cos(2 * t + side * 0.84);
    const phase = (2 * Math.PI * (u + bias)) / (0.049 + u * 0.058) + 0.88 * Math.sin(2 * t + u * 42);
    const depth = 0.016 * ease * draw * (0.82 + 0.18 * Math.cos(t * 2 + side * 0.93 + u * 25));
    return [phase, depth, 0.012];
  }
  if (g.waistFold) {
    const d = g.waistFold.at(x, z) - y;
    if (d < 0 || d > 0.119) return [0, 0, 9];
    const a = Math.atan2(x, z), count = 31, phase = count * a + (1.28 + 21 * d) * Math.sin(5 * a + 0.5) + 0.74 * Math.cos(9 * a + 21 * d);
    const depth = g.waistFold.depth * smooth(0.119, 0.03, d) * (0.68 + 0.32 * Math.sin(13 * a + 37 * d));
    return [phase, depth, 0.012];
  }
  
  
  
  if (g.stack) {
    const h = y - g.stack.at;
    if (h < 0 || h > 0.291) return [0, 0, 9];
    const side = Math.sign(x), a = Math.atan2(Math.abs(x) - g.stack.axis, z);
    const turn = h + 0.032 * Math.sin(a + side * 0.46) + 0.009 * Math.cos(3 * a + side * 0.61);
    const phase = 2 * Math.PI * turn / 0.126 + 1.22 * Math.sin(a - 25 * h + 0.8 * side);
    const slack = smooth(0, 0.042, h) * smooth(0.291, 0.09, h) * smooth(0.025, 0.089, Math.abs(x));
    const deep = g.stack.depth * slack * (1 - 0.27 * Math.cos(2 * a + h * 44 + side));
    return [phase, deep, 0.018];
  }
  
  
  if (g.cup && g.ruche > 0 && g.ruche <= 1) {
    const ax = Math.abs(x), front = g.ruche * smooth(0.025, 0.108, z);
    
    
    if (g.wrap) {
      const over = lapIn(g, x, y), under = lapIn(g, -x, y);
      const spacing = 0.029 + 0.08 * ax;
      const fold = (d) => smooth(-0.016, 0.014, d) * smooth(0.095, 0.033, d) * (0.5 + 0.5 * Math.cos(2 * Math.PI * d / spacing));
      const owns = smooth(-0.016, 0.005, over) * smooth(0.097, 0.046, over);
      const depth = 0.0078 * front * smooth(0.16, 0.071, ax);
      return [mix(fold(under), fold(over), owns), depth, spacing * 0.21];
    }
    
    
    if (g.cup.triangle) {
      const h = y - g.cup.dip, u = ax - g.cup.peak;
      const rise = Math.max(0, h + 0.018);
      const ray = (u - rise * 0.24) / (0.019 + 0.145 * rise);
      const length = 0.055 + 0.025 * Math.cos(2.3 * ray + 0.6 * Math.sign(x));
      const depth = 0.0028 * front * smooth(length, -0.01, h) * smooth(0.068, 0.03, Math.abs(u));
      return [2 * Math.PI * ray + 0.65 * Math.sin(2.2 * ray), depth, 0.004];
    }
    const ray = Math.atan2(y - g.cup.dip + 0.019, ax + 0.024);
    const depth = 0.0066 * front * smooth(0.154, 0.047, ax) * smooth(0.12, 0.058, y - g.cup.dip);
    return [ray * 17 + 0.44 * Math.sin(ray * 4), depth, clamp(0.057 * (ax + 0.036), 0.0038, 0.009)];
  }
  if (tied(g)) return tiedBy(x, y, z);
  if (cowlArea(g, y)) return cowlBy(x, y - g.cowl.lift, z);
  if (g.drape === "hip") return hipBy(x, y, z, closely9(g), g.wrap, g.cowl);
  if (g.drape === "shoulder") return pinBy(x, y, z);
  return [0, 0, 9];
};
export const downFolds = (g) => g.ruche > 1 || g.drape === "hip" || !!g.rolls, upFolds = (g) => downFolds(g) || g.drape === "shoulder" || g.cowl || (g.cup && g.ruche > 0) || tied(g), foldsAt = (g, x, y, z) => { const [, deep, long] = drawnBy(g, x, y, z); return Math.min(g.ruche > 1 ? 0.0085 : g.rolls ? 0.016 : 9, deep > 0 ? long : 9); }, heaped = (g, x, y, z) => {
  const [way, deep] = drawnBy(g, x, y, z);
  if (g.cup && g.ruche > 0 && g.ruche <= 1) return [deep * (g.wrap ? way : crest9(Math.cos(way))), deep];
  if (g.stack || g.sleeveFold || g.waistFold) return [deep * ((0.5 + 0.5 * Math.cos(way)) ** 1.35 - 0.24), deep];
  const  most = g.rolls ? 0.024 : g.ruche > 1 ? 0.0026 * g.ruche * mix(0.25, 1, smooth(1.26, 1.08, y) * smooth(0.16, 0.12, Math.abs(x) * (y > 0.95 ? 1 : 0))) : 0; return [(g.rolls ? rollsAt(g, x, y, z) : most > 0 ? most * (0.5 + 0.5 * Math.sin((y + 0.22 * x) * 180 + 2.4 * Math.sin(x * 23 + y * 17) + Math.sin(y * 37 - x * 13))) * (0.62 + 0.38 * Math.sin(x * 31 + y * 53 + 2 * Math.sin(y * 19))) : 0) + (deep > 0 ? deep * (cowlArea(g, y) ? crest9(Math.cos(way)) : (closely9(g) ? crest9(Math.cos(way * 22 + 0.87 * Math.sin(way * 5 + 1))) : crest9(Math.cos(way * 23 + 1.2 * Math.sin(way * 5 + 1)))) * (0.7 + 0.3 * Math.sin(way * 14 + 2))) : 0), most + deep];
}, standFolds = (g, [x, y, z], e) => {
  const [high, most] = heaped(g, x, y, z), close = closely9(g) && !cowlArea(g, y), height = close ? 0.55 * high : high;
  const  fine = g.fine && (g.cup || g.ruche > 1), shade = most > 0 ? 1 - (fine ? 0.95 : closely9(g) ? 0.89 : 0.6) * (1 - Math.min(1, high / ((fine ? 0.95 : 0.7) * most))) ** (fine ? 1.3 : 2) * smooth(0, fine ? 0.003 : 0.01, most) : 1;
  if (!e) return [height, shade];
  const at = close ? 0.95 * high : high, rise = (a, b, c) => (closely9(g) && !cowlArea(g, b) ? 0.95 : 1) * heaped(g, a, b, c)[0] - at;
  return [height, shade, rise(x + e, y, z), rise(x, y + e, z), rise(x, y, z + e)];
};




export function bodice(g, body, tip, swims) {
  const rise = !g.line && !g.leg && !g.open ? smooth(1.135, 1.164, g.hem) : 0;
  
  
  
  const strap = g.straps?.includes("halter") ? 2 * g.strapWide : g.strap;
  const single = over1(g);
  const wire = g.neck === "triangle" ? 1 : single ? smooth(0.049, 0.024, strap) : strap ? smooth(0.031, 0.017, strap) : 0;
  const high = rise * mix(0.18, 1, wire), limit = mix(1.138, 1.164, wire);
  
  
  const demi = !g.deep && strap > 0 ? rise * wire * (g.strap ? 1 : 0.5) : 0;
  const reach = 0.077 + 0.013 * body.bustWide, plunge = !!g.deep;
  const triangle = g.neck === "triangle";
  
  
  if (single) return { high, limit, reach };
  const peak = triangle ? tip[0] + 0.014 : plunge ? tip[0] + 0.021 : mix(Math.min(reach, tip[0] + 0.016), tip[0] + 0.036, demi);
  const dip = triangle ? 1.196 : Math.max(Math.min(limit, g.hem) + 0.008 + 0.045 * high, g.deep || mix(1.259, 1.218, body.cleavage) - 0.011 * demi);
  const radius = plunge ? 0.011 : 0.008, width = Math.hypot(peak, radius) - radius;
  const p = triangle ? -0.14 : plunge ? 0.50 : 0.75, landmark = tip[1] + tip[2];
  let crest = triangle ? Math.max(1.319, landmark + 0.01) : mix(Math.max(1.291 + 0.012 * body.bust, landmark + 0.009), 1.273, Math.max(demi, swims && g.ruche ? Math.min(1, g.ruche * 1.45) : 0));
  
  
  if (!swims) {
    const u = clamp((Math.hypot(tip[0], radius) - radius) / width);
    crest = Math.max(crest, dip + (landmark + 0.005 - dip) / riseAt(u, p));
  }
  return { high, limit, reach, peak, triangle, dip, crest, radius, width, p, wrap: !!g.wrap, wing: triangle ? 1.181 : g.seams === "corset" ? 1.262 : mix(1.218, 1.211, high) };
}
const riseAt = (u, p) => u * (1 + p * (1 - u));
function cupRim({ dip, peak, crest, wing, radius, width, p, triangle }, x, z, y, tie) {
  const r = Math.hypot(x, radius), u = clamp((r - radius) / width), lift = crest - dip;
  
  
  const h = dip + lift * riseAt(u, p), angle = Math.atan2(x, z + 0.014);
  const slope = u < 1 ? lift * (1 + p - 2 * p * u) * x / (r * width) : 0;
  if (triangle) {
    
    
    const t = Math.min(lift, crest - y), b = t / lift;
    const a = -0.09, half = 0.72 * tie;
    const inner = (x - (peak - half) * (1 - b) * (1 + b * a)) / Math.hypot(1, ((peak - half) / lift) * (1 + (2 * b - 1) * a));
    const arc = smooth(0.54, 1.68, angle) + Math.max(0, angle - Math.PI / 2) ** 2;
    
    
    const start = peak + half - x - 0.012 * arc + t * (0.68 + 0.95 * b);
    const v = clamp((crest - y) / (crest - wing));
    const side = z - (0.066 + 0.245 * v * (0.77 - v));
    const outer = Math.min(start, side) - Math.max(0, 0.060 - Math.abs(side - start)) ** 2 / 0.24;
    const tip = Math.min(crest - y, 0.5 * (inner + outer - Math.hypot(inner - outer, 0.002)));
    const cord = wing - y;
    return 0.5 * (tip + cord + Math.hypot(tip - cord, 0.012));
  }
  const front = smooth(1.51, 0.601, angle + Math.max(0, x - peak) * 2.3);
  return (mix(wing, h, front) - y) / Math.hypot(1, slope * front);
}
export function underCup({ high, reach, triangle, wrap, dip }, x, y, z, hem) {
  if (wrap) {
    const overlap = (dip - hem) * 0.4;
    return y - hem - smooth(-0.006, 0.11, z) * Math.max(0, overlap - (Math.hypot(x, 0.023) - 0.023) * 0.46);
  }
  
  if (triangle) return y - hem;
  const u = (Math.hypot(x, 0.012) - reach) / reach;
  const curve = 1 - Math.sqrt(Math.max(0, 1 - Math.min(1, u * u) * 0.97));
  const height = mix(0.020, 0.003 + (u < 0 ? 0.058 : 0.043) * curve, smooth(0.004, 0.084, z));
  return y - hem - high * height;
}
export function neckIn(g, nth, x, y, z, under, cut, nearer = 0) {
   if (g.turned) x = -x; const ax = Math.abs(x), n = 0.004 * nth, k = neckOf(g, cut), round = (k) => { if (!cut) return lineIn(lineFor(g, k), x, y, z, g.least); const B = BALLS[k] ?? BALLS.crew; return ball(x, y, z, B[0], B[1], B[2]); };
  if (k === "high") return under + 0.002 * nth;
  
  const side = nearer > 0 ? (z + 0.055 - 0.35 * clamp(y - 1.17, 0, 0.13)) * 0.94 : z > -0.01 ? 9 : -9;
  let t;
  if (stoodNeck(g, cut, k)) t = under + 0.002 * nth;
  else if (k === "off" && g.dips) t = mix(1.312, ax < PEAK[0] ? heartAt(ax) : PEAK[1] + 0.008 * smooth(PEAK[0], 0.14, ax), smooth(-0.03, 0.04, z)) + n - y;
  else if (k === "off") t = 1.327 + n - y - 0.02 * smooth(0.02, 0.16, ax);
  else if (k === "tube") t = (g.from ?? (g.fine ? mix(1.262, (g.strap > 0 ? 1.288 : 1.306) - (g.strap > 0 ? 1.3 * Math.max(0, ax - 0.106 - g.strap / 2) : fallen(ax - 0.026, z)), smooth(-0.03, 0.04, z)) : 1.288)) + n - y;
  
  else if (g.cup !== undefined) t = cupRim(g.cup, ax, z, y - n, g.strapWide);
  else if (k === "sweetheart" && g.fine) { t = mix(1.262, ax < PEAK[0] ? heartAt(ax) : PEAK[1] - fallen(ax, z), smooth(-0.03, 0.04, z)) + n - y; }
  else if (k === "sweetheart") t = Math.max(z > 0 ? 1.272 + 0.034 * Math.cos(clamp((ax - 0.072) / 0.075, -1, 1) * 1.57) + n - y : 1.262 + n - y, -9);
  
  else if (k === "cami" && (g.fine || g.cowl)) (() => {  const in9 = 0.5 * (ax + 0.097 - Math.hypot(ax - 0.097, 0.01)), [low, steep, r] = g.cowl ? COWL : CAMI, valley = g.cowl ? 1.212 : 1.262, up = low + (g.cowl?.lift ?? 0) - valley + steep * (Math.hypot(in9, r) - r) - (ax - in9) - fallen(ax, z); t = valley + 0.5 * (up + Math.hypot(up, 0.016)) * smooth(-0.03, 0.04, z) + n - y; })();
  else if (k === "cami") t = 1.315 + n - y - 0.014 * Math.cos(clamp((ax - 0.085) / 0.08, -1, 1) * 1.57) * (z > 0 ? -1 : 0.6);
  else if (k === "triangle" || k === "butterfly") (() => { const cup = z <= -0.02 ? -1 : k === "butterfly" ? Math.max(wing(ax, y, 0.08, 1.264, 0.094, 0.058, 0.82, 0.57), wing(ax, y, 0.056, 1.168, 0.066, 0.055, 0.94, -0.34), Math.min(0.022 - ax, 1.272 - y, y - 1.125)) : Math.min(y - 1.178, (ax + 0.028 - (y - 1.178) * 0.42) * 0.92, (0.168 - ax - (y - 1.178) * 0.5) * 0.89),  flank = g.fine ? Math.min(y - 1.178, ax - 0.1, (1.258 + 0.9 * Math.max(0, 0.148 - ax) - y) * 0.74, side) : -1, cord = 0.014, round = ax < 0.19 ? cord - Math.abs(y - 1.183) : -1,  tie = g.least === undefined ? -1 : z > -0.01 ? (y > 1.29 ? cord - Math.abs(ax - 0.078 + (y - 1.29) * 0.32) : -1) : Math.hypot(x, z + 0.006) < 0.1 ? cord - Math.abs(y - 1.415) : -1; t = Math.max(cup, flank, round, tie) + n; })();
   else if (over1(g)) (() => { const  root = g.fine ? 0.095 : ROOT1, u = clamp((x + 0.155) / (0.155 + root)); t = Math.min((1.266 + 0.13 * u + 0.05 * u * u - 0.02 * Math.sin(u * Math.PI) - (g.cradle ? g.strap * u * u * 0.5 + 0.012 * Math.sin(u * Math.PI) : 0) + 2 * Math.max(0, x - root) +  (g.both || g.fine ? 0 : 2.2) * Math.min(0, x + 0.155) - y) / 1.22, round("crew")) + n;  if (g.both && !g.fine) t = Math.max(t, (-x - mix(0.134, 0.088, smooth(1.27, 1.41, y))) * 0.95 + n); })();
  
  else if (k === "slid") t = Math.min((1.327 - 0.02 * smooth(0.02, 0.16, ax) + 1.25 * Math.max(0, 0.02 - x) - y) / (x < 0.02 ? 1.6 : 1), round("wide")) + n;
  else if (k === "one") t = Math.min((1.315 + 1.05 * x - y) / 1.45, round("crew")) + n;
  else t = (g.heart && z > 0 ? Math.min(round("crew"), Math.max(ax - 0.084, heartAt(Math.min(ax, PEAK[0])) - y)) : round(k)) + n;
  if (g.deep > 0 && g.cup === undefined) t = Math.min(t, Math.max((ax * 0.31 - (y - g.deep - n) * 0.085) / 0.321, -z));
  if (cut && k === "plunge") t = Math.min(t, Math.max((ax * 0.31 - (y - 1.1 - n) * 0.085) / 0.321, -z));
  if (cut && k === "v") t = Math.min(t, Math.max((ax * 0.107 - (y - 1.303 - n) * 0.076) / 0.1312, -z));
  if (cut && k === "square") t = Math.min(t, Math.max(ax - 0.082, 1.318 - y, -z));
  if (k === "keyhole") t = Math.min(t, Math.max((Math.hypot(ax / 0.02, (y - 1.34) / 0.036) - 1) * 0.02, -z));
  if (k === "halter") t = Math.min(t, side > -0.02 ? (g.fine ? (1.258 +  (g.strapWide < 0.012 ? 0.85 : 1.475) * Math.max(0, 0.148 - ax) * mix(1, smooth(-0.03, 0.04, z), smooth(0.09, 0.12, ax)) - y) / 1.7 : (1.43 - nearer - y - (ax - 0.05) * 1.35) / 1.68 + 0.02) : 9, Math.max(side, 1.17 - y,  g.fine ? -9 : 0.022 - Math.abs(y - 1.4)));
  
  if (k === "band") (() => { const u = Math.max(0, 1.44 - y) / 0.16; t = Math.min(t,  g.fine ? 1.421 + n - y : 9, side > -0.02 ? (0.054 + 0.1 * Math.min(u, 1) ** 1.7 + 0.18 * Math.max(0, u - 1) - ax) * 0.8 : 9, Math.max(side, 1.17 - y)); })();
  if (cut && g.wrap && !g.cup) { const low = Math.max(1.225, g.least ?? 0), up = 1.39 - low; t = Math.min(t, Math.max((ax * up - (y - low - n) * 0.07) / Math.hypot(up, 0.07), -z)); }
  
  if (g.back > 0) t = Math.min(t, Math.max((Math.hypot(x / (0.06 + 0.045 * g.back), (y - 1.43) / (0.03 + 0.36 * g.back)) - 1) * 0.07, z + 0.01));
  
  if (strung(g)) t = Math.max(t, y > 1.2 ? g.strap / 2 - Math.abs(ax - 0.088 + 0.1 * (1.4 - y) * (z > 0 ? 1 : 1.4)) : -1);
  return t;
}


export const frontAt = (g, y, half, cut) => Math.min(0.006 + (half / (g.fine && g.neck === "slid" ? 1.5 : 3)) * g.open, cut ? 0.07 + 0.16 * Math.max(0, 1.39 - y) : 0.026 + 0.5 * Math.max(0, 1.39 - y));

export const frontIn = (g, x, y, z, half, cut) => { const before = Math.max(Math.abs(x) - frontAt(g, y, half, cut), 0.8 * Math.abs(x) * smooth(1.36, 1.24, y) + 0.014 - z); return g.fine && g.neck === "off" ? Math.max(0.02 + 3 * Math.max(0, Math.abs(x) - 0.16) - z, before - 0.3 * smooth(0.67, 1, g.open)) : before; };

export const chapsIn = (x, y, z, top) => Math.max(y - top + 0.036, Math.abs(x) - 0.11 * mix(1.5, 0.5, smooth(-0.04, 0.04, z)) * smooth(0.67, 0.755, y));


export function collarIn(g, in_, hem, half, cut) {
  const k = g.collar, yg = 1.345, yb = Math.max(hem, g.open > 0 ? (g.close === "double" ? 1.1 : 1.13) : { v: 1.255, low: 1.2, plunge: 1.1 }[g.neck] ?? 1.335), fr = (x, y, z) => (z < 0.015 ? 9 : g.open > 0 ? Math.abs(x) - frontAt(g, y, half, cut) : 9), behind = (y, z) => (z < 0.015 ? y - 1.3 : 9), rise = (up) => (x, y, z) => up * smooth(0.03, -0.002, in_(x, y, z)) * smooth(yg - 0.02, yg + 0.02, y);
  
  const t = (y) => clamp((y - yb) / Math.max(0.05, yg - yb)), out = (x, y, z) => Math.min(fr(x, y, z), z < 0.015 ? 9 : in_(x, y, z)), gorge = (e) => yg - 0.15 * e + (k === "peak" ? 0.55 * Math.max(0, e - 0.045) : 0);
  if (k === "round") return [{ rise: rise(0.006), f: (x, y, z) => { const e = g.open > 0 ? fr(x, y, z) : z > 0 ? Math.abs(x) : 9, R = 0.045, c = e < R ? R - Math.sqrt(Math.max(0, R * R - (R - Math.max(0, e)) ** 2)) : 0; return Math.min(0.052 - c - in_(x, y, z), behind(y, z)); } }];
  if (k === "sailor") return [{ rise: rise(0.006), f: (x, y, z) => Math.min(mix(0.03, 0.15, smooth(0.02, -0.05, z)) - in_(x, y, z), 0.135 - Math.abs(x), z < 0.015 ? y - 1.2 : 9) }];
  if (k === "shirt") return [{ rise: rise(0.01), f: (x, y, z) => { const e = in_(x, y, z); return Math.min(0.05 - e, behind(y, z), z > 0 ? y - 1.345 + 0.6 * e : 9); } }];
  if (k === "shawl") return [{ rise: rise(0.01), f: (x, y, z) => { const a = t(y); return z < 0.015 ? Math.min(0.052 - in_(x, y, z), behind(y, z)) : Math.min(mix(0.072 * smooth(0, 0.35, a), 0.052, smooth(0.75, 1, a)) - out(x, y, z), y - yb); } }];
  
  const least = (fs) => ({ fs, f: (x, y, z) => Math.min(...fs.map((f) => f(x, y, z))) }), before = (f) => (x, y, z) => (z < 0.015 ? -1 : f(x, y, z));
  return k === "notch" || k === "peak" ? [{ rise: rise(0.01), ...least([(x, y, z) => 0.055 - in_(x, y, z), (x, y, z) => behind(y, z), (x, y, z) => { const e = out(x, y, z); return z < 0.015 ? 9 : y - gorge(e) - 0.45 * Math.max(0, e - 0.03); }]) }, least([(x, y, z) => 0.088 * smooth(0, 0.6, t(y)) - out(x, y, z), (x, y, z) => gorge(out(x, y, z)) - y, (x, y) => y - yb].map(before))] : [];
}



export const PIECES = { petals: 8, leaves: 9, strips: 18,  tongues: 11 };

export const THREADS = { petals: 16, leaves: 14, strips: 10, tongues: 10 }, pieceAt = (g, a) => { const u = (a / (2 * Math.PI)) * PIECES[g.shape] + (g.pieces?.round ?? 0.5), q = u - Math.floor(u); return g.shape === "tongues" ? (q < 0.3 ? 1 - q / 0.3 : (q - 0.3) / 0.7) : Math.abs(q * 2 - 1); };

export const pieceWay = (g, a) => { if (g.shape !== "strips") return a; const n = PIECES.strips, c = g.pieces?.round ?? 0.5, u = a * n + c, i = Math.floor(u), q = (u - i) * 2 - 1, f = Math.abs(q), e = f < 0.6 ? f * 1.3334 : f < 0.8 ? 0.8 + (f - 0.6) * 0.15 : 0.83 + (f - 0.8) * 0.85; return (i + 0.5 + (q < 0 ? -0.5 : 0.5) * e - c) / n; };
export function lineAt(g, a, size) {
  if (PIECES[g.shape]) {  const f = pieceAt(g, a), up = g.line ? lineAt({ ...g, shape: null }, a, size) : 0, l = size - up; return up + (g.shape === "petals" ? l * (0.2 * f + 0.25 * f ** 2 + 0.37 * f ** 12) : g.shape === "leaves" ? 0.7 * l * f ** 1.5 : g.shape === "tongues" ? Math.min(0.2, 0.3 * l) * (f ** 0.85 + 0.4 * (1 - f) * (0.5 + 0.5 * Math.sin(2.4 * Math.floor((a / (2 * Math.PI)) * PIECES.tongues + (g.pieces?.round ?? 0.5))))) : f > 0.815 ? 0.84 * l : 0.055 * f); }
  const s = clamp(size / 0.5, 0.15, 1), c = Math.cos(a);
  switch (g.line) {
    case "point": return g.fine && g.kind === "top" ? -0.09 * Math.max(0,  g.edge === "fringe" && g.tiers > 0 ? Math.abs(c) : c) ** 2 : -0.1 * s * Math.max(0, c) ** 3 + 0.02 * s;
     case "kerchief": return -0.13 * Math.max(0, 1 - Math.acos(clamp(c, -1, 1)) / 1.4);
    case "tail": return (g.fine ? 0.12 : 0.07) * s * Math.sin(a) ** 2 - 0.02;
    case "dip": return (g.lineDeep ?? 1) * 0.3 * s * smooth(-0.6, 1, c);
    case "slant": case "slant left": return (g.lineDeep ?? 1) * 0.22 * s * (0.5 + (g.line === "slant" ? 0.5 : -0.5) * Math.sin(a));
    case "zigzag": { const u = (a / (2 * Math.PI)) * (g.teeth ?? 18), f = u - Math.floor(u); return 0.05 * s * Math.abs(f - 0.5) * 2; }
    case "scallop": return 0.03 * s * (1 - Math.abs(Math.sin((a * (g.teeth ?? 18)) / 2)));
    case "petal": return 0.16 * s * (1 - Math.abs(Math.cos(a * 3)) ** 0.8);
    case "torn": { let v = 0; for (const [f, m, p] of [[7, 0.05, 1.3], [17, 0.035, 4.1], [37, 0.02, 0.7]]) { const u = (a / (2 * Math.PI)) * f + p, i = Math.floor(u), r = u - i, h = (q) => { const w = Math.sin(q * 127.1 + p * 31.7) * 43758.5; return w - Math.floor(w); }; v += m * (h(i % f) * (1 - Math.abs(2 * r - 1)) ); } return v * s; }
    default: return 0;
  }
}

export const lineTo = (wear, f, free) => Math.min(0.755, ...(free ? [] : wear.filter((x) => x.under && x.kind === "legs").map((x) => f(x.hem))));
export const cutLong = (g, a, len, top, to) => { const long = Math.min(len, top - to), deep = { petals: 0.82, leaves: 0.7, tongues: 0.3 }[g.shape] * len; return  len > long && deep > len - long ? Math.max(long, len - ((len - long) * (1 - Math.exp(-lineAt(g, a, len) / (len - long)))) / (1 - Math.exp(-deep / (len - long)))) : Math.max(len - lineAt(g, a, len), long); };


export const BANDS = { neck: { y: 1.437 }, chest: { y: 1.165 }, waist: { y: 1.03 }, thigh: { y: 0.665 }, knee: { y: 0.5 }, ankle: { y: 0.13 }, arm: { a: 0.13 }, wrist: { a: 0.43 } };

export const SLITS = { front: 0, left: 1.45, right: -1.45, back: Math.PI, sides: 1.45, leftThigh: 0.52, rightThigh: -0.52, thighs: 0.52, hips: 0.9 };

export const TWICE = ["sides", "thighs", "hips"],  PANELED = ["thighs", "hips"];

export function holesIn(holes, x, y, z, limb) {
  
  const oval = (a, b, ra, rb) => { const k0 = Math.hypot(a / ra, b / rb); return k0 < 1 ? (k0 - 1) * Math.min(ra, rb) : (k0 * (k0 - 1)) / Math.hypot(a / (ra * ra), b / (rb * rb)); }, slot = (a, b, l, r) => Math.hypot(Math.max(Math.abs(a) - Math.max(l - r, 0), 0), b) - r;
  let t = 9; for (const h of holes) { if (h.limb !== limb) continue; const dx = x - h.x, dy = y - h.y, dz = h.side * z, u = Math.abs(dx) / h.w, v = Math.abs(dy) / h.h, m = Math.min(h.w, h.h); let d;
    if (h.shape === "tear") { const e = dx + h.lean * dy, q = dy - h.lean * dx + 0.004 * Math.sin(x * 95) * Math.sin(x * 41 + 1.3); d = slot(e, q, h.w, h.h * (1 - 0.5 * Math.min(1, e * e / (h.w * h.w)))); } else if (h.shape === "rip") d = slot(dx, dy + 0.003 * Math.sin(x * 95) * Math.sin(x * 41 + 1.3), h.w, 0.8 * h.h); else if (h.shape === "diamond") d = (u + v - 1) / Math.hypot(1 / h.w, 1 / h.h); else if (h.shape === "drop") {  const s = dy / h.h, A = Math.max(0, 1 - s) / 1.018, k = A ** (4 / 3); d = s > 1 ? Math.hypot(dx, dy - h.h) : (u ** (4 / 3) - k * (1 + s)) / Math.max(1 / h.h, Math.hypot(((4 / 3) * Math.cbrt(u)) / h.w, ((4 / 3) * Math.cbrt(A) * (1 + s) / 1.018 - k) / h.h)); } else if (h.shape === "heart") { const q = (dy / h.h + 0.25) / 1.1, p = u; d = (Math.hypot(p, q - 0.7 * Math.sqrt(p)) - 0.82) * m * 0.8; } else if (h.shape === "slash") { const c = 0.8 * dx - 0.6 * dy, e = 0.6 * dx + 0.8 * dy; d = slot(c, e, h.w, h.h * 0.25); } else d = oval(dx, dy, h.w, h.h);
    d = Math.max(d, h.z - dz); t = Math.min(d, t, 0.5 * (d + t - 0.012)); } return t;
}

export function saidHoles(g, child) { return (g.holes ?? []).map((h) => (h.limb === 2 && !child ? { ...h, x: h.leg * 0.115 + h.x } : h)); }

export function ripsOf(g, child) {
  const n = g.torn > 0 ? Math.round(2 + 8 * g.torn) : 0, out = [],  said = saidHoles(g, child); let s = Math.round((g.hem ?? 0) * 977) + g.tone[0] * 7 + 3; const r = () => ((s = (s * 16807 + 11) % 2147483647) & 65535) / 65535;
  if (n > 0 && g.kind === "legs" && !child) { for (const s of [1, -1]) for (let j = 0; j < (g.torn > 0.5 ? 3 : 2); j++) { const y = j ? 0.505 + (j > 1 ? -s : s) * (0.065 + 0.015 * r()) : 0.5 + 0.01 * r(), w = j ? 0.02 + 0.008 * r() : 0.036, h = j ? 0.008 + 0.003 * r() : 0.016 + 0.01 * g.torn; out.push({ limb: 2, x: s * (0.12 - 0.015 * smooth(0.45, 0.6, y) + (0.039 - w) * (2 * r() - 1)), y, w, h, side: 1, z: 0.0, shape: "tear", lean: 0.5 * r() - 0.25 }); } return out.concat(said); }
  for (let i = 0; i < n; i++) { const leg = g.kind === "legs", w = (0.018 + 0.05 * r()) * (0.6 + 0.6 * g.torn), hgt = 0.008 + 0.013 * r() * (0.4 + g.torn), side = r() < 0.68 ? 1 : -1; out.push(leg ? { limb: 2, x: 0.11 + 0.05 * (r() - 0.5), y: i % 3 ? 0.2 + 0.42 * r() : 0.5 + 0.06 * (r() - 0.5), w, h: hgt, side, z: 0.0, shape: "rip", mirror: r() < 0.5 } : child ? { limb: 0, x: 0.2 * (r() - 0.5), y: 1.0 + 0.3 * r(), w, h: hgt, side, z: 0.0, shape: "round" } : { limb: 0, x: (0.1 - w) * (2 * r() - 1), y: 1.0 + (0.3 * (i + 0.3 + 0.4 * r())) / n, w, h: 0.8 * hgt, side: i % 3 === 2 ? -1 : 1, z: 0.0, shape: "tear", lean: (0.1 / (n * w)) * (2 * r() - 1) }); }
  return out.concat(out.filter((o) => o.mirror).map((o) => ({ ...o, x: -o.x, lean: -o.lean })), said);
}

export function slitIn(g, a, r, y, to) { const s = SLITS[g.slit.at] ?? 1.45, turn = (v) => Math.abs(Math.atan2(Math.sin(v), Math.cos(v))), dA = Math.min(turn(a - s), TWICE.includes(g.slit.at) ? turn(a + s) : 9); return Math.max((dA - 0.02 - 0.3 * Math.max(0, to - y)) * r, y - to); }


export function panelIn(at, s) {
  const ax = Math.abs(s.x), arm = s.arm > 0.5, leg = s.leg > 0.4;
  if (s.jacket && at === "sides") {
    
    const over = (ax + s.y - 1.483) * A45;
    return Math.min(ax - 0.06, over - 0.007 + 0.041 * smooth(0.188, 0.077, ax), 0.012 - Math.abs(s.z + 0.007));
  }
  if (s.jacket && at === "shoulders") {
    const span = 0.032 + 0.024 * smooth(-0.05, 0.05, s.a);
    return Math.min(0.091 - s.a, ax - 0.067, (ax + s.y - 1.483) * A45 + 0.004, span - Math.abs(s.z + 0.01));
  }
  if (at === "racing" && (s.suit || s.shorts)) {
    
    
    if (arm) return 0.21;
    if (s.y < s.waist) {
      const down = smooth(s.waist + 0.049, 0.77, s.y);
      const a = Math.atan2(s.z + mix(0.012, 0.002, down), ax);
      return 0.085 - 0.14 * a + 0.024 * down;
    }
    const y = s.y - s.waist;
    const front = Math.hypot(1.1 * (0.184 - ax), y) - 0.108;
    const back = y - 0.42 * ax;
    return mix(back, front, smooth(-0.058, 0.035, s.z));
  }
  if (s.shorts && at === "sides") {
    
    
    const hem = 0.018 + 0.007 * smooth(0.1, 0.2, ax) - legIn("boy", s.x, s.y, s.z, s.shorts, s.waist, s.leg);
    const side = Math.min(ax - 0.088, 0.01 - Math.abs(s.z + 0.009));
    const r = 0.086;
    return Math.max(hem, side) + (Math.max(0, r - Math.abs(hem - side)) ** 2) / (4 * r);
  }
  
  
  if ((s.hip || s.form) && (at === "front" || at === "sides")) {
    let half = 0;
    if (s.hip) {
      const u = clamp((s.y - s.hip.join) / (s.waist - s.hip.join));
      half = s.hip.width * (0.28 + 0.11 * u + 0.095 * u ** 3);
    }
    if (s.form) {
      const F = s.form, u = clamp((s.y - F.fold + 0.03) / (F.top - F.fold));
      const line = s.halter ? F.out + 0.025 * Math.sin(Math.PI * u) : F.out * 0.39 + F.wo * 0.82 * u;
      half = s.hip ? mix(half, line, smooth(s.waist, F.fold - 0.03, s.y)) : line;
    }
    if (at === "sides") return ax - half;
    const turn = s.hip ? smooth(s.hip.join + 0.08, s.hip.join, s.y) : 0;
    return Math.min(half - ax, s.z - 0.02 + 0.065 * turn);
  }
  switch (at) {
    
    case "sleeves": return s.held ? (s.seam ?? s.arm - 0.5) : Math.min(armhole(s.x, s.y), s.arm - 0.2);
    
    case "sides": { if (s.held) return 0.02 - Math.abs(s.z + (leg ? 0.01 : 0.012)) - (arm ? (ax + s.y > 1.483 ? 0 : 1) : leg ? (ax > 0.11 ? 0 : 1) : ax > 0.06 ? 0 : 1); if (s.round !== undefined) return 0.0625 - s.round; const T = Math.SQRT2 - 1, z = Math.abs(s.z + 0.012), over = (ax + s.y - 1.483) * Math.SQRT1_2; return arm && !s.bare ? (over - s.mid[0]) * T - Math.abs(s.z - s.mid[1]) : ((side, top) => (s.bare ? (s.part === 0 ? side : s.part === 1 ? top : Math.min(side, top)) : Math.max(Math.min(side, top), Math.min(0.02 - z, over))))((ax - s.mid[0]) * T - Math.abs(s.z - s.mid[1]), 1.235 - s.y); }
    
    case "yoke": { const h = s.y - (s.z > 0 ? 1.31 : 1.295) - 0.04 * (0.1 - ax); if (s.lapels) return Math.min(h, -s.z, -armhole(s.x, s.y)); return arm ? (s.held ? (s.a < 0.06 ? 0.01 : -0.01) : 0.06 - s.a) : h; }
    
    case "racing": { const a = ax - 0.104, b = 1.335 - s.y, R = 0.045, under = (arm ? s.mid[0] * smooth(0, 0.1, s.a) : 0) - (ax + s.y - 1.483) * Math.SQRT1_2, f = Math.min(under, Math.max(a < R && b < R ? R - Math.hypot(R - a, R - b) : Math.min(a, b), 3 * (ax - 0.148))); return s.piped ? f : Math.max(f, Math.min(0.024 - Math.abs(s.z - 0.003), s.y - 1.35, 0.06 - s.a)); }
    
    case "front": return Math.min((s.fine ? (s.round === undefined ? mix(mix(0.08, 0.095, smooth(1.0, 1.19, s.y)), 0.062, smooth(1.24, 1.38, s.y)) : 0.08) : 0.085) - ax, s.z - 0.02, 0.3 - s.arm);
    case "half": return s.x;
    case "hem": return 0.06 - s.hem;
    case "quarter": return s.x * (s.y - 1.2) * 8;
    case "knees": return s.leg > 0.3 && s.z > 0 ? 0.075 - Math.hypot(ax - 0.11, (s.y - 0.5) * 0.85) : -1;
    case "elbows": return s.arm > 0.6 && s.z < 0.01 ? 0.06 - Math.hypot(s.a - 0.25, (s.z + 0.03) * 1.2) : -1;
    case "chest": return s.arm > 0.45 ? -1 : 0.05 - Math.abs(s.y - 1.235);
    
    case "shoulders": return s.held ? (s.arm > 0.02 || s.y > 1.3 ? 0.1 - Math.abs(s.a - 0.02) : -1) : Math.min(0.12 - s.a, Math.max(s.a + 0.08, ax - 0.062, s.d < 0 ? 9 : -9), Math.max(s.y - 1.3, 0.12 * (s.seam ?? s.arm - 0.5) + 0.03));
    default: return -1;
  }
}

;$run.rule=2;$module("avatar/cuts.js",$m,{});
