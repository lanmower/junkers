import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./reads.mjs";$run.rule=3;




import { P, NOUGHT, WORDS, TURN, Z_AUTO, MEDIA, CURRENT, HOLE, SPAN, AGAIN, SHADOWS_MOST, LAYERS_MOST, SHAPE } from "./form.mjs";
import { cuts } from "./cuts.mjs";
import { oklab as light, oklabOf } from "../light/oklab.mjs";

export { MEDIA, CURRENT, HOLE, SPAN };
export const WIDE = { __proto__: null, inherit: "inherit", initial: "initial", unset: "unset", revert: "unset", "revert-layer": "unset" };


export function parts(v, by = " ") {
  const out = []; let deep = 0, from = 0, q = "";
  if (typeof v !== "string") return out;
  for (let i = 0; i <= v.length; i++) {
    const c = v[i];
    if (q) { if (c === q) q = ""; else if (c === "\\") i++; if (i < v.length) continue; }
    if (c === '"' || c === "'") q = c; else if (c === "(" || c === "[" || c === "{") deep++; else if (c === ")" || c === "]" || c === "}") deep--;
    else if (i === v.length || (deep === 0 && (by === " " ? c <= " " : c === by))) { const s = v.slice(from, i).trim(); if (s || by !== " ") out.push(s); from = i + 1; }
  }
  
  if (by !== " " && out.length && out[out.length - 1] === "") out.pop();
  return out;
}
const fn = (v) => { const m = /^([a-z][a-z0-9-]*)\((.*)\)$/is.exec(v); return m ? [m[1].toLowerCase(), m[2].trim()] : null; };
const NUM = /^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/i;


function number(s) {
  
  if (!s) return null;
  if (s[0] === HOLE) return [[HOLE, (s.charCodeAt(1) - 48) & 31], s.slice(2).toLowerCase()];
  const m = NUM.exec(s); return m ? [+m[0], s.slice(m[0].length).toLowerCase()] : null;
}
const held = (n) => typeof n !== "number";   
const scaled = (n, k) => (held(n) ? ["*", n, ["n", k]] : n * k);

const PX = { __proto__: null, px: 1, pt: 4 / 3, pc: 16, in: 96, cm: 96 / 2.54, mm: 96 / 25.4, q: 96 / 101.6 }, UNIT = { __proto__: null, "%": "%", em: "em", rem: "rem", vw: "vw", vh: "vh", ch: "ch", ex: "ex", lh: "lh", cap: "cap", ic: "ic", rch: "rch", rex: "rex", rlh: "rlh", rcap: "rcap", ric: "ric" };
for (const p of ["v", "sv", "lv", "dv", "cq"]) for (const k of ["w", "h", "i", "b", "min", "max"]) UNIT[p + k] = "v" + (k === "i" ? "w" : k === "b" ? "h" : k);
const SIDE = { top: 0, right: 1, bottom: 2, left: 3 };

let calcs = 0;
function sum(s) { if (calcs >= 32) return null; calcs++; try { return summed(s); } finally { calcs--; } }
function summed(s) {
  
  const t = []; let deep = 0, from = 0;
  for (let i = 0; i <= s.length; i++) {
    const c = s[i];
    if (c === "(") deep++; else if (c === ")") deep--;
    else if (deep === 0 && (i === s.length || c <= " " || c === "*" || c === "/")) { if (i > from) t.push(s.slice(from, i)); if (c === "*" || c === "/") t.push(c); from = i + 1; }
  }
  let at = 0;
  const unit = () => { const w = t[at++]; if (w === undefined) return null; const f = fn(w); if (w[0] === "(" && w.endsWith(")")) return sum(w.slice(1, -1)); if (f && f[0] === "calc") return sum(f[1]); const l = length(w, true); return l; };
  const product = () => { let a = unit(); while (a !== null && (t[at] === "*" || t[at] === "/")) { const op = t[at++], b = unit(); if (b === null) return null; a = [op, a, b]; } return a; };
  let a = product();
  while (a !== null && at < t.length) { const op = t[at++]; if (op !== "+" && op !== "-") return null; const b = product(); if (b === null) return null; a = [op, a, b]; }
  return a;
}

export function length(s, inCalc = false) {
  const f = fn(s);
  if (f) {
    const [name, inner] = f;
    if (name === "calc") return sum(inner);
    if (name === "min" || name === "max" || name === "clamp") { const a = parts(inner, ",").map(sum); return a.length && a.every((x) => x !== null) && (name !== "clamp" || a.length === 3) ? [name, ...a] : null; }
    if (name === "env") { const a = parts(inner, ","), side = /^safe-area-inset-(top|right|bottom|left)$/.exec((a[0] ?? "").toLowerCase()), back = a.length > 1 ? length(a.slice(1).join(","), inCalc) : 0; return side && back !== null ? ["env", SIDE[side[1]], back] : a.length > 1 ? back : null; }
    return null;
  }
  const n = number(s); if (!n) return null;
  const [v, u] = n;
  if (u === "") return inCalc ? ["n", v] : v === 0 ? 0 : null;
  if (PX[u]) return scaled(v, PX[u]);
  return UNIT[u] ? [UNIT[u], v] : null;
}
const word = (s, ...ok) => { const i = WORDS.indexOf(s); return i > 0 && ok.includes(s) ? s : null; };
const lengthOr = (...ok) => (s) => word(s.toLowerCase(), ...ok) ?? length(s);

const NAMED = "aliceblue f0f8ff antiquewhite faebd7 aqua 0ff aquamarine 7fffd4 azure f0ffff beige f5f5dc bisque ffe4c4 black 000 blanchedalmond ffebcd blue 00f blueviolet 8a2be2 brown a52a2a burlywood deb887 cadetblue 5f9ea0 chartreuse 7fff00 chocolate d2691e coral ff7f50 cornflowerblue 6495ed cornsilk fff8dc crimson dc143c cyan 0ff darkblue 00008b darkcyan 008b8b darkgoldenrod b8860b darkgray a9a9a9 darkgreen 006400 darkgrey a9a9a9 darkkhaki bdb76b darkmagenta 8b008b darkolivegreen 556b2f darkorange ff8c00 darkorchid 9932cc darkred 8b0000 darksalmon e9967a darkseagreen 8fbc8f darkslateblue 483d8b darkslategray 2f4f4f darkslategrey 2f4f4f darkturquoise 00ced1 darkviolet 9400d3 deeppink ff1493 deepskyblue 00bfff dimgray 696969 dimgrey 696969 dodgerblue 1e90ff firebrick b22222 floralwhite fffaf0 forestgreen 228b22 fuchsia f0f gainsboro dcdcdc ghostwhite f8f8ff gold ffd700 goldenrod daa520 gray 808080 green 008000 greenyellow adff2f grey 808080 honeydew f0fff0 hotpink ff69b4 indianred cd5c5c indigo 4b0082 ivory fffff0 khaki f0e68c lavender e6e6fa lavenderblush fff0f5 lawngreen 7cfc00 lemonchiffon fffacd lightblue add8e6 lightcoral f08080 lightcyan e0ffff lightgoldenrodyellow fafad2 lightgray d3d3d3 lightgreen 90ee90 lightgrey d3d3d3 lightpink ffb6c1 lightsalmon ffa07a lightseagreen 20b2aa lightskyblue 87cefa lightslategray 789 lightslategrey 789 lightsteelblue b0c4de lightyellow ffffe0 lime 0f0 limegreen 32cd32 linen faf0e6 magenta f0f maroon 800000 mediumaquamarine 66cdaa mediumblue 0000cd mediumorchid ba55d3 mediumpurple 9370db mediumseagreen 3cb371 mediumslateblue 7b68ee mediumspringgreen 00fa9a mediumturquoise 48d1cc mediumvioletred c71585 midnightblue 191970 mintcream f5fffa mistyrose ffe4e1 moccasin ffe4b5 navajowhite ffdead navy 000080 oldlace fdf5e6 olive 808000 olivedrab 6b8e23 orange ffa500 orangered ff4500 orchid da70d6 palegoldenrod eee8aa palegreen 98fb98 paleturquoise afeeee palevioletred db7093 papayawhip ffefd5 peachpuff ffdab9 peru cd853f pink ffc0cb plum dda0dd powderblue b0e0e6 purple 800080 rebeccapurple 639 red f00 rosybrown bc8f8f royalblue 4169e1 saddlebrown 8b4513 salmon fa8072 sandybrown f4a460 seagreen 2e8b57 seashell fff5ee sienna a0522d silver c0c0c0 skyblue 87ceeb slateblue 6a5acd slategray 708090 slategrey 708090 snow fffafa springgreen 00ff7f steelblue 4682b4 tan d2b48c teal 008080 thistle d8bfd8 tomato ff6347 turquoise 40e0d0 violet ee82ee wheat f5deb3 white fff whitesmoke f5f5f5 yellow ff0 yellowgreen 9acd32".split(" ");
const NAMES = new Map(); for (let i = 0; i < NAMED.length; i += 2) NAMES.set(NAMED[i], NAMED[i + 1]);
const byte = (v) => (v !== v ? 0 : v <= 0 ? 0 : v >= 1 ? 255 : Math.round(v * 255));

export const rgba = (r, g, b, a = 1) => (byte(r) | (byte(g) << 8) | (byte(b) << 16) | (byte(a) << 24)) >>> 0;
function hex(h, first = 0) {
  const n = h.length - first;
  if (n !== 3 && n !== 4 && n !== 6 && n !== 8) return null;
  let rgba = n === 3 || n === 6 ? 0xff000000 : 0;
  for (let i = 0; i < n; i++) {
    const c = h.charCodeAt(first + i), letter = (c | 32) - 97;
    const digit = c >= 48 && c <= 57 ? c - 48 : letter >= 0 && letter < 6 ? letter + 10 : -1;
    if (digit < 0) return null;
    
    rgba |= n < 6 ? digit * 17 << (8 * i) : digit << (4 * (i ^ 1));
  }
  return rgba >>> 0;
}
const unlin = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055), lin = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
const TURN_OF = { __proto__: null, deg: Math.PI / 180, rad: 1, grad: Math.PI / 200, turn: 2 * Math.PI };

export function angle(s) { const n = number(s); if (!n || held(n[0])) return n && TURN_OF[n[1]] ? scaled(n[0], TURN_OF[n[1]]) : NaN; return TURN_OF[n[1]] ? n[0] * TURN_OF[n[1]] : n[1] === "" && n[0] === 0 ? 0 : NaN; }
const hsl = (h, s, l) => { const f = (k) => { k = (k + h / 30) % 12; if (k < 0) k += 12; return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }; return [f(0), f(8), f(4)]; };
const oklab = (L, a, b) => light(L, a, b).map(unlin);

const toOklab = (r, g, b) => oklabOf(lin(r), lin(g), lin(b));
const toLab = (r, g, b) => { const R = lin(r), G = lin(g), B = lin(b), f = (t) => (t > 216 / 24389 ? Math.cbrt(t) : ((24389 / 27) * t + 16) / 116), fx = f((0.4360747 * R + 0.3850649 * G + 0.1430804 * B) / 0.9642956764295677), fy = f(0.2225045 * R + 0.7168786 * G + 0.0606169 * B), fz = f((0.0139322 * R + 0.0971045 * G + 0.7141733 * B) / 0.8251046025104602); return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)]; };
const lab = (L, a, b) => { const fy = (L + 16) / 116, fx = fy + a / 500, fz = fy - b / 200, g = (t) => (t ** 3 > 216 / 24389 ? t ** 3 : (116 * t - 16) / (24389 / 27)), x = g(fx) * 0.9642956764295677, y = g(fy), z = g(fz) * 0.8251046025104602; return [3.1341359569958707 * x - 1.6173863321612538 * y - 0.4906619460083532 * z, -0.978795502912089 * x + 1.916254567259524 * y + 0.03344273116131949 * z, 0.07195537988411677 * x - 0.2289768264158322 * y + 1.405386058324125 * z].map(unlin); };
const P3 = (r, g, b) => { const [x, y, z] = [r, g, b].map(lin); return [1.2249401762805598 * x - 0.22494017628055996 * y, -0.042056954709688163 * x + 1.0420569547096881 * y, -0.019637554590334432 * x - 0.078636045550631889 * y + 1.0982736001409663 * z].map(unlin); };

const channel = (s, whole, part = whole) => { if (s === "none") return 0; const n = number(s); return !n || held(n[0]) ? NaN : n[1] === "%" ? (n[0] / 100) * part : n[1] === "" ? n[0] / whole : NaN; };



let owned = false;
function mixed(space, x, y, p, q, part, hue) {
  const ax = ch(x, 3), ay = ch(y, 3), am = ax * p + ay * q, whole = am * part, round = ROUND[space], S = round ?? FLAT[space] ?? FLAT.srgb;
  if (am === 0) return 0;
  const u = S[0](ch(x, 0), ch(x, 1), ch(x, 2)), v = S[0](ch(y, 0), ch(y, 1), ch(y, 2)), mix = (i) => (u[i] * ax * p + v[i] * ay * q) / am;
  if (!round) return rgba(...S[1](mix(0), mix(1), mix(2)), whole);
  const [h, d] = turned(u[0], v[0], hue); return rgba(...S[1](h + d * q, mix(1), mix(2)), whole);
}


const TAU = 2 * Math.PI, ch = (col, i) => ((col >>> (8 * i)) & 255) / 255, same = (r, g, b) => [r, g, b], lit = [(r, g, b) => [lin(r), lin(g), lin(b)], (r, g, b) => [unlin(r), unlin(g), unlin(b)]];
const FLAT = { __proto__: null, srgb: [same, same], "srgb-linear": lit, xyz: lit, "xyz-d50": lit, "xyz-d65": lit, oklab: [toOklab, oklab], lab: [toLab, lab] };
const hueOf = (r, g, b) => { const hi = Math.max(r, g, b), d = hi - Math.min(r, g, b); return d === 0 ? NaN : (((hi === r ? (g - b) / d : hi === g ? (b - r) / d + 2 : (r - g) / d + 4) * Math.PI) / 3 + TAU) % TAU; };
const about = (there, back, grey) => [(r, g, b) => { const [L, a, k] = there(r, g, b), C = Math.hypot(a, k); return [C < grey ? NaN : (Math.atan2(k, a) + TAU) % TAU, L, C]; }, (h, L, C) => back(L, C * Math.cos(h), C * Math.sin(h))];
const whited = (h, w, b) => { const k = w + b > 1 ? 1 / (w + b) : 1; return hsl((h * 180) / Math.PI, 1, 0.5).map((v) => v * (1 - w * k - b * k) + w * k); };
const ROUND = { __proto__: null, oklch: about(toOklab, oklab, 1e-4), lch: about(toLab, lab, 1e-2),
  hsl: [(r, g, b) => { const hi = Math.max(r, g, b), lo = Math.min(r, g, b), l = (hi + lo) / 2; return [hueOf(r, g, b), hi === lo ? 0 : (hi - lo) / (1 - Math.abs(2 * l - 1)), l]; }, (h, s, l) => hsl((h * 180) / Math.PI, s, l)],
  hwb: [(r, g, b) => [hueOf(r, g, b), Math.min(r, g, b), 1 - Math.max(r, g, b)], whited] };
const SPACE = /^(srgb|srgb-linear|display-p3|a98-rgb|prophoto-rgb|rec2020|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch)$/, HUES = /^(shorter|longer|increasing|decreasing)$/;

const turned = (a, b, how) => {
  if (a !== a) a = b; if (b !== b) b = a; if (a !== a) return [0, 0]; let d = b - a;
  if (how === "longer") { if (d > 0 && d < Math.PI) d -= TAU; else if (d > -Math.PI && d <= 0) d += TAU; } else if (how === "increasing") { if (d < 0) d += TAU; } else if (how === "decreasing") { if (d > 0) d -= TAU; } else if (d > Math.PI) d -= TAU; else if (d < -Math.PI) d += TAU;
  return [a, d];
};

const mixing = (w, i) => { const space = w[i + 1], round = w[i + 3] === "hue" && HUES.test(w[i + 2] ?? ""); return w[i] === "in" && SPACE.test(space ?? "") && (!round || ROUND[space]) ? [space, round ? w[i + 2] : "", round ? 4 : 2] : null; };

const mixes = (m, own) => mixed(m[1], m[2] === CURRENT ? own : m[2], m[3] === CURRENT ? own : m[3], m[4], m[5], m[6], m[7]);



function ramp(space, hue, x, y) {
  const out = [], round = ROUND[space], at = (f) => mixed(space, x, y, 1 - f, f, 1, hue), cuts = [[0, x]];
  const pre = (c) => { const a = (c >>> 24) / 255; return [(c & 255) * a, ((c >>> 8) & 255) * a, ((c >>> 16) & 255) * a, 255 * a]; };
  const strays = (f0, a, f1, b) => { for (let k = 1; k < 4; k++) { const m = pre(at(f0 + ((f1 - f0) * k) / 4)); for (let i = 0; i < 4; i++) if (Math.abs(m[i] - a[i] - ((b[i] - a[i]) * k) / 4) > 2) return true; } return false; };
  const halves = (f0, c0, f1, c1) => { if (f1 - f0 < 1 / 128 || !strays(f0, pre(c0), f1, pre(c1))) return; const f = (f0 + f1) / 2, c = at(f); halves(f0, c0, f, c); out.push([f, c]); halves(f, c, f1, c1); };
  if (round) {
    const [h, d] = turned(round[0](ch(x, 0), ch(x, 1), ch(x, 2))[0], round[0](ch(y, 0), ch(y, 1), ch(y, 2))[0], hue), G = Math.PI / 3, up = d > 0 ? 1 : -1;
    for (let k = up > 0 ? Math.floor(h / G) + 1 : Math.ceil(h / G) - 1; up * (k * G - h - d) < 0; k += up) { const f = (k * G - h) / d; if (f > 1 / 256 && f < 1 - 1 / 256) cuts.push([f, at(f)]); }
  }
  cuts.push([1, y]);
  for (let k = 1; k < cuts.length; k++) { halves(cuts[k - 1][0], cuts[k - 1][1], cuts[k][0], cuts[k][1]); if (k < cuts.length - 1) out.push(cuts[k]); }
  return out;
}

export function color(s) {
  if (!s) return null;
  if (s[0] === "#") return hex(s, 1);
  s = s.toLowerCase();
  if (s === "transparent") return 0; if (s === "currentcolor") return CURRENT;
  const named = NAMES.get(s); if (named) return hex(named);
  const f = fn(s); if (!f) return null;
  const [name, inner] = f, slash = parts(inner, "/"), s0 = slash[0] ?? "", a = s0.includes(",") ? parts(s0, ",") : parts(s0), at = slash[1] ?? (s0.includes(",") ? a[3] : undefined), al = at === undefined ? 1 : channel(at, 1);
  let c = null;
  if (name === "rgb" || name === "rgba") c = [channel(a[0], 255, 1), channel(a[1], 255, 1), channel(a[2], 255, 1)];
  else if (name === "hsl" || name === "hsla") { const h = angle(a[0]); c = hsl(((h === h ? h : +a[0] * TURN_OF.deg) * 180) / Math.PI, channel(a[1], 100, 1), channel(a[2], 100, 1)); }
  else if (name === "hwb") { const h = angle(a[0]); c = whited(h === h ? h : +a[0] * TURN_OF.deg, channel(a[1], 100, 1), channel(a[2], 100, 1)); }
  else if (name === "oklab") c = oklab(channel(a[0], 1), channel(a[1], 1, 0.4), channel(a[2], 1, 0.4));
  else if (name === "oklch") { const h = angle(a[2]), C = channel(a[1], 1, 0.4), r = h === h ? h : (+a[2] || 0) * TURN_OF.deg; c = oklab(channel(a[0], 1), C * Math.cos(r), C * Math.sin(r)); }
  else if (name === "lab") c = lab(channel(a[0], 1, 100), channel(a[1], 1, 125), channel(a[2], 1, 125));
  else if (name === "lch") { const h = angle(a[2]), C = channel(a[1], 1, 150), r = h === h ? h : (+a[2] || 0) * TURN_OF.deg; c = lab(channel(a[0], 1, 100), C * Math.cos(r), C * Math.sin(r)); }
  else if (name === "color") { const v = [channel(a[1], 1), channel(a[2], 1), channel(a[3], 1)]; c = a[0] === "srgb" ? v : a[0] === "srgb-linear" ? v.map(unlin) : a[0] === "display-p3" ? P3(...v) : null; }
  else if (name === "color-mix") {
    const m = parts(inner, ","); if (m.length !== 3) return null;
    const side = (t) => { const w = parts(t), p = w.find((x) => x.endsWith("%")), col = color(w.filter((x) => x !== p).join(" ")); return col === null || typeof col === "object" ? null : [col, p ? parseFloat(p) / 100 : NaN]; }, x = side(m[1]), y = side(m[2]); if (!x || !y) return null;
    let p = x[1], q = y[1]; if (p !== p && q !== q) p = q = 0.5; else if (p !== p) p = 1 - q; else if (q !== q) q = 1 - p; const t = p + q || 1; p /= t; q /= t;
    const way = mixing(parts(m[0]), 0), part = Math.min(1, x[1] + y[1] || 1); if (!way || parts(m[0]).length !== way[2]) return null;
    
    if (x[0] === CURRENT || y[0] === CURRENT) { owned = true; return ["mix", way[0], x[0], y[0], p, q, part, way[1]]; }
    return mixed(way[0], x[0], y[0], p, q, part, way[1]);
  }
  return !c || !c.every((v) => v === v) ? null : al === al ? rgba(c[0], c[1], c[2], al) : at[0] === HOLE && at.length === 2 ? [rgba(c[0], c[1], c[2], 0), number(at)[0]] : null;
}


export const url = (s) => { const m = /^url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)$/is.exec(s); return m ? (m[1] ?? m[2] ?? m[3]).trim() : null; };

export function place(w) {
  const X = { __proto__: null, left: 0, center: 50, right: 100 }, Y = { __proto__: NOUGHT, top: 0, center: 50, bottom: 100 }, pc = (n) => ["%", n];
  w = w.map((s) => s.toLowerCase());
  if (w.length === 1) { if (w[0] in X) return [pc(X[w[0]]), pc(50)]; if (w[0] in Y) return [pc(50), pc(Y[w[0]])]; const l = length(w[0]); return l === null ? null : [l, pc(50)]; }
  if (w.length === 2) {
    let [a, b] = w; if ((a in Y && !(a in X)) || (b in X && !(b in Y))) [a, b] = [b, a];
    const x = a in X ? pc(X[a]) : length(a), y = b in Y ? pc(Y[b]) : length(b); return x === null || y === null ? null : [x, y];
  }
  
  if (w.length === 3 || w.length === 4) {
    let x = pc(50), y = pc(50);
    for (let i = 0; i < w.length; i++) {
      const k = w[i], next = w[i + 1], off = next !== undefined && !(next in X) && !(next in Y) ? length(next) : null; if (off !== null) i++;
      if (k in X && k !== "center") x = k === "left" ? off ?? pc(0) : off === null ? pc(100) : ["-", pc(100), off];
      else if (k in Y && k !== "center") y = k === "top" ? off ?? pc(0) : off === null ? pc(100) : ["-", pc(100), off];
      else if (k !== "center") return null;
    }
    return [x, y];
  }
  return null;
}




export function gradient(s) {
  const f = fn(s); if (!f) return null;
  const m = /^(repeating-)?(linear|radial|conic)-gradient$/.exec(f[0]); if (!m || (m[2] === "conic" && f[1].includes(HOLE))) return null;
  const a = parts(f[1], ","), g = { kind: m[2], repeats: !!m[1], to: Math.PI, form: "ellipse", reach: "farthest-corner", spot: [["%", 50], ["%", 50]], from: 0, stops: [] };
  let first = (a[0] ?? "").toLowerCase(), took = false, way = null, modern = false;
  { const w = parts(first), i = w.indexOf("in"); if (i >= 0) { way = mixing(w, i); if (way === null) return null; w.splice(i, way[2]); first = w.join(" "); took = true; } }
  if (g.kind === "linear") {
    const r = angle(first);
    if (r === r) { g.to = r; took = true; } else if (first.startsWith("to ")) { const w = parts(first).slice(1), x = w.includes("left") ? -1 : w.includes("right") ? 1 : 0, y = w.includes("top") ? -1 : w.includes("bottom") ? 1 : 0; if (!x && !y) return null; g.to = x && y ? [x, y] : Math.atan2(x, -y); took = true; } else if (way !== null && first !== "") return null;
  } else {
    const w = parts(first), at = w.indexOf("at"), head = at < 0 ? w : w.slice(0, at), sizes = [];
    if (at >= 0) { const p = place(w.slice(at + 1)); if (!p) return null; g.spot = p; took = true; }
    for (const k of head) {
      if (k === "circle" || k === "ellipse") { g.form = k; took = true; } else if (/^(closest|farthest)-(side|corner)$/.test(k)) { g.reach = k; took = true; }
      else if (k === "from" && g.kind === "conic") took = true;
      else { const r = g.kind === "conic" ? angle(k) : NaN, l = r === r ? null : length(k); if (r === r) { g.from = r; took = true; } else if (l !== null && color(k) === null) { sizes.push(l); took = true; } else if (at < 0 && way === null) { took = false; break; } else return null; }
    }
    if (sizes.length) { g.reach = sizes; if (sizes.length === 1) g.form = "circle"; }
  }
  for (const stop of took ? a.slice(1) : a) {
    const w = parts(stop), c = color(w[0]);
    if (c === null) { const hint = w.length === 1 ? (g.kind === "conic" ? angle(w[0]) : length(w[0])) : null; if (hint === null || hint !== hint) return null; g.stops.push([null, hint]); continue; }
    if (/^(oklch|oklab|lab|lch|color|color-mix)\(/i.test(w[0])) modern = true;
    const where = (k) => (g.kind === "conic" ? (/%$/.test(k) ? ["%", parseFloat(k)] : ["%", (angle(k) / (2 * Math.PI)) * 100]) : length(k));
    if (w.length === 1) g.stops.push([c, null]); else for (const k of w.slice(1)) { const l = where(k); if (l === null) return null; g.stops.push([c, l]); }
  }
  const shown = g.stops.filter((x) => x[0] !== null), space = way?.[0] ?? (modern ? "oklab" : "srgb"), hue = way?.[1] ?? "";
  
  
  const known = (c) => typeof c === "number" && c !== CURRENT;
  if (ROUND[space] || (FLAT[space] && FLAT[space] !== FLAT.srgb)) for (let k = 0; k + 1 < shown.length; k++) {
    const x = shown[k][0], y = shown[k + 1][0];
    if (!known(x) || !known(y)) { shown[k][2] = [space, hue]; owned = true; } else if (x !== y || hue === "longer") { const between = ramp(space, hue, x, y); if (between.length) shown[k][2] = between; }
  }
  return shown.length >= 1 ? g : null;
}
const image = (s) => (s.toLowerCase() === "none" ? "none" : url(s) !== null ? { url: url(s) } : gradient(s));



const AMOUNT = /^(brightness|contrast|grayscale|invert|opacity|saturate|sepia)$/, ONE_AT_MOST = /^(grayscale|invert|opacity|sepia)$/;
function hued(name, text) {
  if (name === "hue-rotate") return text === "" ? 0 : angle(text);
  const n = text === "" ? [1, ""] : number(text), k = !n || held(n[0]) ? NaN : n[1] === "%" ? n[0] / 100 : n[1] === "" ? n[0] : NaN; return !(k >= 0) ? NaN : ONE_AT_MOST.test(name) ? Math.min(1, k) : k;
}

function hue(f) { if (!AMOUNT.test(f[0]) && f[0] !== "hue-rotate") return undefined; const k = hued(f[0], f[1].trim()); return typeof k !== "number" || k !== k ? null : [f[0], k]; }
function filters(v) {
  const out = [], rest = []; let casts = 0; if (v.toLowerCase() === "none") return out;
  for (const one of parts(v)) {
    const f = fn(one), is = f && hue(f); if (is === null) return null; if (is) { out.push(is); continue; }
    if (f[0] !== "drop-shadow") { if (!/^(blur|url)$/.test(f[0])) return null; rest.push(one); continue; }
    const s = shadows(f[1]); if (s === null || s.length !== 1 || s[0][5] === 1 || s[0][3] !== 0) return null; if (++casts > SHADOWS_MOST) rest.push(one); else out.push(s[0]);
  }
  out.rest = rest; return out;
}

function backdrops(v) {
  const out = { blur: [], hues: [], rest: [] }; if (v.toLowerCase() === "none") return out;
  for (const one of parts(v)) {
    const f = fn(one), is = f && hue(f); if (is === null) return null; if (is) { out.hues.push(is); continue; }
    if (f[0] === "blur") { if (f[1] === "") continue; const l = length(f[1]); if (l === null || /%|^-/.test(f[1])) return null; out.blur.push(l); continue; }
    if (!/^(drop-shadow|url)$/.test(f[0])) return null; out.rest.push(one);
  }
  return out;
}

function content(v) {
  if (/^(none|normal)$/i.test(v)) return 0; let out = "";
  for (const w of parts(v)) { const m = /^(["'])([^]*)\1$/.exec(w); if (!m) return null; out += m[2].replace(/\\([0-9a-f]{1,6})\s?|\\([^])/gi, (all, hex, c) => (hex !== undefined ? String.fromCodePoint(Math.min(parseInt(hex, 16), 0x10ffff)) : c)); }
  return out;
}


const bends = (l, in_ = false) => Array.isArray(l) && (l[0] === "%" ? in_ : l.slice(1).some((x) => bends(x, in_ || l[0] === "min" || l[0] === "max" || l[0] === "clamp")));
function shape(v) {
  if (v.toLowerCase() === "none") return "none";
  const w = parts(v), f = fn(w.length === 2 && w[1].toLowerCase() === "border-box" ? w[0] : v); if (!f) return null;
  const all = (list) => (list.length && list.every((l) => l !== null) ? list : null), of = (kind, list) => (list === null || list.some((l) => bends(l)) ? null : { kind, v: list });
  if (f[0] === "polygon") {
    const a = parts(f[1], ","), rule = /^(nonzero|evenodd)$/i.test(a[0] ?? "") ? a.shift().toLowerCase() : "", at = a.map((p) => parts(p).map((s) => length(s)));
    return at.length > 2 && at.every((p) => p.length === 2) ? of(rule === "evenodd" ? SHAPE.evenodd : SHAPE.polygon, all(at.flat())) : null;
  }
  const a = parts(f[1]), k = a.findIndex((s) => s.toLowerCase() === (f[0] === "inset" ? "round" : "at")), head = k < 0 ? a : a.slice(0, k), tail = k < 0 ? [] : a.slice(k + 1);
  if (f[0] === "inset") return head.length < 1 || head.length > 4 || tail.length > 4 || k === a.length - 1 ? null : of(SHAPE.inset, all([...four(head), ...four(tail.length ? tail : ["0"])].map((s) => length(s))));
  if (f[0] !== "circle" && f[0] !== "ellipse") return null;
  const mid = k < 0 ? [["%", 50], ["%", 50]] : place(tail), r = head.map((s) => length(s)); if (mid === null) return null;
  if (f[0] === "circle") return head.length === 0 || (head.length === 1 && head[0].toLowerCase() === "closest-side") ? of(SHAPE.circle, ["auto", 0, ...mid]) : of(SHAPE.circle, head.length === 1 && r[0] !== null ? [r[0], 0, ...mid] : null);
  return of(SHAPE.ellipse, head.length === 2 ? all([...r, ...mid]) : head.length === 0 && k < 0 ? [["%", 50], ["%", 50], ...mid] : null);
}

export function shadows(v, text = false) {
  if (v.toLowerCase() === "none") return [];
  const out = [];
  for (const one of parts(v, ",")) {
    const n = []; let c = CURRENT, inset = 0;
    for (const w of parts(one)) { const l = length(w); if (l !== null) n.push(l); else if (w.toLowerCase() === "inset" && !text) inset = 1; else { const k = color(w); if (k === null) return null; c = k; } }
    if (n.length < 2 || n.length > (text ? 3 : 4)) return null;
    out.push([n[0], n[1], n[2] ?? 0, n[3] ?? 0, c, inset]);
  }
  return out;
}


export function turns(v) {
  if (v.toLowerCase() === "none") return [];
  const out = [];
  for (const one of parts(v)) {
    const f = fn(one); if (!f) return null;
    const name = f[0], a = parts(f[1], ","), n = a.length, L = (i, d = 0) => (i < n ? length(a[i]) ?? (number(a[i])?.[1] === "" ? number(a[i])[0] : null) : d), N = (i, d) => { if (i >= n) return d; const x = number(a[i]); return x && (x[1] === "" || x[1] === "%") ? (x[1] === "%" ? scaled(x[0], 0.01) : x[0]) : null; }, A = (i, d = 0) => { if (i >= n) return d; const r = angle(a[i]); return r === r ? r : null; };
    let t = null;
    if (name === "translate") t = [TURN.translate, L(0), L(1)];
    
    else if (name === "translate3d") { t = [TURN.translate, L(0), L(1)]; if (n > 2 && L(2) !== null && L(2) !== 0) { if (t.some((x) => x === null || x !== x)) return null; out.push(t); t = [TURN.translatez, L(2)]; } }
    else if (name === "translatex") t = [TURN.translate, L(0), 0]; else if (name === "translatey") t = [TURN.translate, 0, L(0)]; else if (name === "translatez") t = [TURN.translatez, L(0)];
    else if (name === "rotate" || name === "rotatez") t = [TURN.rotate, A(0)];
    
    else if (name === "rotate3d") t = +a[0] && !+a[1] && !+a[2] ? [TURN.rotatex, A(3)] : !+a[0] && +a[1] && !+a[2] ? [TURN.rotatey, A(3)] : [TURN.rotate, +a[2] ? A(3) : 0];
    else if (name === "rotatex") t = [TURN.rotatex, A(0)]; else if (name === "rotatey") t = [TURN.rotatey, A(0)];
    else if (name === "scale" || name === "scale3d") { const x = N(0, 1); t = [TURN.scale, x, N(1, x)]; }
    else if (name === "scalex") t = [TURN.scale, N(0, 1), 1]; else if (name === "scaley") t = [TURN.scale, 1, N(0, 1)]; else if (name === "scalez") t = [TURN.scale, 1, 1];
    
    else if (name === "perspective") t = a[0]?.toLowerCase() === "none" ? [TURN.scale, 1, 1] : [TURN.perspective, L(0)];
    else if (name === "skew") t = [TURN.skew, A(0), A(1)]; else if (name === "skewx") t = [TURN.skew, A(0), 0]; else if (name === "skewy") t = [TURN.skew, 0, A(0)];
    else if (name === "matrix" && n === 6) t = [TURN.matrix, ...a.map((_, i) => N(i))];
    else if (name === "matrix3d" && n === 16) { const m = a.map(Number); t = [TURN.matrix, m[0], m[1], m[4], m[5], m[12], m[13]]; }
    if (!t || t.some((x) => x === null || x !== x)) return null;
    out.push(t);
  }
  return out;
}

const EASE = { __proto__: null, linear: [0, 0, 1, 1], ease: [0.25, 0.1, 0.25, 1], "ease-in": [0.42, 0, 1, 1], "ease-out": [0, 0, 0.58, 1], "ease-in-out": [0.42, 0, 0.58, 1], "step-start": ["steps", 1, 1, 0], "step-end": ["steps", 1, 0, 0] };
export function easing(s) {
  s = s.toLowerCase(); if (EASE[s]) return EASE[s];
  const f = fn(s); if (!f) return null; const a = parts(f[1], ",");
  if (f[0] === "cubic-bezier" && a.length === 4 && a.every((x) => x !== "" && !isNaN(+x)) && +a[0] >= 0 && +a[0] <= 1 && +a[2] >= 0 && +a[2] <= 1) return a.map(Number);
  const jump = a[1] ?? "end", none = jump === "jump-none", both = jump === "jump-both";
  if (f[0] === "steps" && +a[0] >= 1 + none && /^(start|end|jump-(start|end|none|both))$/.test(jump)) return ["steps", +a[0], +/start|both/.test(jump), both - none];
  if (f[0] === "linear") return EASE.linear;
  return null;
}
const seconds = (s) => { const n = number(s); return n && !held(n[0]) && (n[1] === "s" || n[1] === "ms") ? (n[1] === "ms" ? n[0] / 1000 : n[0]) : NaN; };


export function tracks(v) {
  if (v.toLowerCase() === "none") return [];
  const one = (w) => {
    const f = fn(w), lw = w.toLowerCase();
    if (lw[0] === "[") return undefined;
    if (!f) { const n = number(lw); if (n && n[1] === "fr") return ["fr", n[0]]; return word(lw, "auto", "min-content", "max-content") ?? length(w); }
    if (f[0] === "minmax") { const a = parts(f[1], ",").map(one); return a.length === 2 && a.every((x) => x !== null && x !== undefined) ? ["minmax", a[0], a[1]] : null; }
    if (f[0] === "fit-content") { const l = length(f[1]); return l === null ? null : ["fit", l]; }
    if (f[0] === "repeat") { const at = f[1].indexOf(","), n = f[1].slice(0, at).trim().toLowerCase(), list = tracks(f[1].slice(at + 1).trim()); return at > 0 && list && list.length && (n === "auto-fill" || n === "auto-fit" || +n >= 1) ? ["repeat", +n >= 1 ? +n : n, list] : null; }
    return length(w);
  };
  const out = []; for (const w of parts(v)) { const t = one(w); if (t === null) return null; if (t !== undefined) out.push(t); }
  return out;
}

const line = (v) => { v = v.toLowerCase(); if (v === "auto") return 0; const m = /^(?:(span)\s+)?(-?\d+)$|^(span)$/.exec(v); return !m ? null : m[3] ? SPAN + 1 : m[1] ? (+m[2] >= 1 ? SPAN + +m[2] : null) : +m[2] || null; };



const SIZES = { __proto__: null, "xx-small": 9, "x-small": 10, small: 13, medium: 16, large: 18, "x-large": 24, "xx-large": 32, "xxx-large": 48 };
const LINES = { __proto__: null, underline: 1, overline: 2, "line-through": 4 }, REPEATS = { __proto__: null, repeat: [AGAIN.repeat, AGAIN.repeat], "no-repeat": [0, 0], "repeat-x": [AGAIN.repeat, 0], "repeat-y": [0, AGAIN.repeat], space: [AGAIN.space, AGAIN.space], round: [AGAIN.round, AGAIN.round] };
const list = (one) => (v) => { const out = parts(v, ",").map(one); return out.length && out.every((x) => x !== null && x === x) ? out : null; };
const num = (lo = -Infinity, hi = Infinity, whole = false) => (v) => { const n = number(v); return n && n[1] === "" && (held(n[0]) || (n[0] >= lo && n[0] <= hi && (!whole || Number.isInteger(n[0])))) ? n[0] : null; };
const sizeOf = (v) => { const w = parts(v.toLowerCase()); if (w.length === 1 && (w[0] === "cover" || w[0] === "contain")) return w[0]; const a = w.map((k) => (k === "auto" ? "auto" : length(k))); return a.length >= 1 && a.length <= 2 && a.every((x) => x !== null) ? [a[0], a[1] ?? "auto"] : null; };
export const VALUE = {
  __proto__: NOUGHT,
  top: lengthOr("auto"), right: lengthOr("auto"), bottom: lengthOr("auto"), left: lengthOr("auto"),
  "margin-top": lengthOr("auto"), "margin-right": lengthOr("auto"), "margin-bottom": lengthOr("auto"), "margin-left": lengthOr("auto"),
  width: lengthOr("auto", "min-content", "max-content", "fit-content"), height: lengthOr("auto", "min-content", "max-content", "fit-content"),
  "min-width": lengthOr("auto", "min-content", "max-content", "fit-content"), "min-height": lengthOr("auto", "min-content", "max-content", "fit-content"),
  "max-width": lengthOr("none", "min-content", "max-content", "fit-content"), "max-height": lengthOr("none", "min-content", "max-content", "fit-content"),
  "row-gap": lengthOr("normal"), "column-gap": lengthOr("normal"), "flex-basis": lengthOr("auto", "content", "min-content", "max-content", "fit-content"),
  "z-index": (v) => (v.toLowerCase() === "auto" ? Z_AUTO : num(-0x7fffffff, 0x7fffffff, true)(v)), order: num(-0x7fffffff, 0x7fffffff, true),
  "flex-grow": num(0), "flex-shrink": num(0), opacity: (v) => { const n = number(v), k = !n ? null : n[1] === "%" ? scaled(n[0], 0.01) : n[1] === "" ? n[0] : null; return typeof k === "number" ? Math.max(0, Math.min(1, k)) : k && ["clamp", 0, k, 1]; },
  "aspect-ratio": (v) => { if (v.toLowerCase() === "auto") return 0; const a = parts(v.replace(/\bauto\b/i, "").trim(), "/").map(Number); return a.length <= 2 && a.every((x) => x > 0 && x < Infinity) ? a[0] / (a[1] ?? 1) : null; },
  "font-size": (v) => { const k = v.toLowerCase(); return SIZES[k] ?? (k === "smaller" ? ["em", 1 / 1.2] : k === "larger" ? ["em", 1.2] : length(v)); },
  "font-weight": (v) => { const k = v.toLowerCase(); return k === "normal" ? 400 : k === "bold" ? 700 : k === "bolder" || k === "lighter" ? k : num(1, 1000)(v); },
  
  "font-family": (v) => { const out = parts(v, ",").map((s) => (/^(?!blob:)[^"']*[:(]/i.test(s) ? "?" : s.replace(/^["']|["']$/g, "").trim())).filter(Boolean); return out.length ? out : null; },
  "line-height": (v) => { if (v.toLowerCase() === "normal") return "normal"; const n = number(v); return n && n[1] === "" ? ["em", n[0]] : n && n[1] === "%" ? ["em", scaled(n[0], 0.01)] : length(v); },
  "letter-spacing": (v) => (v.toLowerCase() === "normal" ? 0 : length(v)), "word-spacing": (v) => (v.toLowerCase() === "normal" ? 0 : length(v)),
  "grid-template-columns": tracks, "grid-template-rows": tracks, "grid-auto-columns": tracks, "grid-auto-rows": tracks,
  "grid-column-start": line, "grid-column-end": line, "grid-row-start": line, "grid-row-end": line,
  "background-image": list(image), "background-position-x": list((s) => place(parts(s))?.[0] ?? null), "background-position-y": list((s) => ({ top: ["%", 0], center: ["%", 50], bottom: ["%", 100] })[s.toLowerCase()] ?? length(s)),
  "background-position": list((s) => place(parts(s))), "background-size": list(sizeOf), "background-repeat": list((s) => { const w = parts(s.toLowerCase()); return w.length === 1 ? REPEATS[w[0]] ?? null : w.length === 2 && REPEATS[w[0]] && REPEATS[w[1]] ? [REPEATS[w[0]][0], REPEATS[w[1]][1]] : null; }),
  "border-image-source": (v) => { const i = image(v); return i === "none" ? "none" : i && i.url !== undefined ? i : null; },
  
  "border-image-repeat": (v) => { const a = parts(v.toLowerCase()).map((k) => ["stretch", "repeat", "round", "space"].indexOf(k)); return a.length >= 1 && a.length <= 2 && a.every((x) => x >= 0) ? [a[0], a[1] ?? a[0]] : null; },
  
  "border-image-slice": (v) => { const w = parts(v.toLowerCase()), fill = w.includes("fill") ? 1 : 0, a = w.filter((k) => k !== "fill").map((k) => { const n = number(k); return n && (n[1] === "" || n[1] === "%") ? (n[1] === "%" ? ["%", n[0]] : n[0]) : null; }); return a.length >= 1 && a.length <= 4 && a.every((x) => x !== null) ? [a[0], a[1] ?? a[0], a[2] ?? a[0], a[3] ?? a[1] ?? a[0], fill] : null; },
  "box-shadow": (v) => shadows(v), "text-shadow": (v) => shadows(v, true), "clip-path": shape, filter: filters, "backdrop-filter": backdrops, content,
  "text-decoration-line": (v) => { let bits = 0; for (const w of parts(v.toLowerCase())) { if (w === "none") continue; if (!LINES[w]) return null; bits |= LINES[w]; } return bits; },
  
  cursor: (v) => { const a = parts(v, ",").map((s) => s.trim()), w = a.pop().toLowerCase(); return /^[a-z-]+$/.test(w) && a.every((s) => /^url\(/i.test(s)) ? [...a, w].join(", ") : null; },
  "transform-origin": (v) => place(parts(v).slice(0, 2)) , translate: (v) => { if (v.toLowerCase() === "none") return [0, 0]; const a = parts(v).map((s) => length(s)); return a.length >= 1 && a.length <= 3 && a.every((x) => x !== null) ? [a[0], a[1] ?? 0] : null; },
  rotate: (v) => { if (v.toLowerCase() === "none") return 0; const r = angle(parts(v).pop()); return r === r ? r : null; },
  scale: (v) => { if (v.toLowerCase() === "none") return [1, 1]; const a = parts(v).map((s) => { const n = number(s); return n && (n[1] === "" || n[1] === "%") ? (n[1] === "%" ? scaled(n[0], 0.01) : n[0]) : null; }); return a.length >= 1 && a.length <= 3 && a.every((x) => x !== null) ? [a[0], a[1] ?? a[0]] : null; },
  transform: turns,
  "transition-property": list((s) => (/^-?[a-z][a-z0-9-]*$/i.test(s) ? s.toLowerCase() : null)), "transition-duration": list(seconds), "transition-delay": list(seconds), "transition-timing-function": list(easing),
  "animation-name": list((s) => (/^-?[_a-z][\w-]*$/i.test(s) ? s : null)), "animation-duration": list(seconds), "animation-delay": list(seconds), "animation-timing-function": list(easing),
  "animation-iteration-count": list((s) => (s.toLowerCase() === "infinite" ? Infinity : s.includes(HOLE) ? null : num(0)(s))), "animation-direction": list((s) => { const i = ["normal", "reverse", "alternate", "alternate-reverse"].indexOf(s.toLowerCase()); return i < 0 ? null : i; }),
  "animation-fill-mode": list((s) => { const i = ["none", "forwards", "backwards", "both"].indexOf(s.toLowerCase()); return i < 0 ? null : i; }), "animation-play-state": list((s) => (s.toLowerCase() === "running" ? 0 : null)),
  "will-change": (v) => (/(^|[\s,])(transform|rotate|scale|translate|perspective)($|[\s,])/i.test(v) ? 1 : 0), "text-decoration-style": (v) => (/^(solid|double|dotted|dashed|wavy)$/i.test(v) ? v : null), "text-decoration-thickness": (v) => (/^(auto|from-font)$/i.test(v) ? v : length(v)),
  "-webkit-text-stroke-width": (v) => ({ thin: 1, medium: 3, thick: 5 })[v.toLowerCase()] ?? length(v), "-webkit-text-stroke-color": color,
  "paint-order": (v) => { const w = parts(v.toLowerCase()), s_ = w.indexOf("stroke"), f_ = w.indexOf("fill"); if (!w.every((k) => /^(normal|fill|stroke|markers)$/.test(k))) return null; return s_ >= 0 && (f_ < 0 || s_ < f_) ? 1 : 0; },
};
const HOW = {
  K: (p) => (v) => { const i = p.words.indexOf(v.toLowerCase()); return i < 0 ? null : i; },
  N: () => (v) => length(v), I: () => num(-0x7fffffff, 0x7fffffff, true), C: () => color, L: () => length, S: () => () => null, T: () => turns, Z: () => () => null,
};
for (const name in P) if (P[name].starts !== null) VALUE[name] ??= HOW[P[name].how](P[name]);

for (const c of ["top-left", "top-right", "bottom-right", "bottom-left"]) VALUE[`border-${c}-radius`] = (v) => { const a = parts(v).map((s) => length(s)); return a.length >= 1 && a.length <= 2 && a.every((x) => x !== null) ? [a[0], a[1] ?? a[0]] : null; };
for (const s of ["top", "right", "bottom", "left"]) VALUE[`border-${s}-width`] = (v) => ({ thin: 1, medium: 3, thick: 5 })[v.toLowerCase()] ?? length(v);

const LOOSE = /^(text-decoration-(style|thickness)|animation-play-state|background-attachment)$/;

VALUE["background-attachment"] = (v) => { const a = parts(v.toLowerCase(), ",").map((w) => w.trim()); return a.every((w) => /^(scroll|fixed|local)$/.test(w)) ? a.join(", ") : null; };


const ORIGINS = ["padding-box", "border-box", "content-box"], CLIPS = ["border-box", "padding-box", "content-box", "text"], boxes = (words) => (v) => { const a = parts(v.toLowerCase(), ",").map((w) => words.indexOf(w.trim())); return a.length && a.every((i) => i >= 0) ? a : null; };
VALUE["background-origin"] = boxes(ORIGINS); VALUE["background-clip"] = boxes(CLIPS);

const idle = (v) => v === 0 || (Array.isArray(v) && v.every((x) => x === 0));


const SIDES = ["top", "right", "bottom", "left"], four = (a) => [a[0], a[1] ?? a[0], a[2] ?? a[0], a[3] ?? a[1] ?? a[0]];
const sided = (name) => (o, v) => { const p = parts(v); if (p.length < 1 || p.length > 4) return false; four(p).forEach((x, i) => (o[name.replace("*", SIDES[i])] = x)); };
const both = (a, b) => (o, v) => { const p = parts(v); if (p.length < 1 || p.length > 2) return false; o[a] = p[0]; o[b] = p[1] ?? p[0]; };
const isWidth = (w) => /^(thin|medium|thick)$/i.test(w) || length(w) !== null;

const border = (sides) => (o, v) => {
  let wide = "medium", how = "none", col = "currentcolor";
  for (const w of parts(v)) { if (P["border-top-style"].words.includes(w.toLowerCase())) how = w; else if (isWidth(w)) wide = w; else if (color(w) !== null) col = w; else return false; }
  for (const s of sides) { o[`border-${s}-width`] = wide; o[`border-${s}-style`] = how; o[`border-${s}-color`] = col; }
};
const timesOf = (names, pre, defaults, order) => (o, v) => {
  const out = Object.fromEntries(names.map((n) => [n, []]));
  for (const one of parts(v, ",")) {
    const got = {}; let times = 0;
    for (const w of parts(one)) {
      const lw = w.toLowerCase();
      if (seconds(w) === seconds(w)) { got[times++ ? "delay" : "duration"] = w; continue; }
      let took = false;
      for (const n of order) if (got[n] === undefined && VALUE[pre + n](w) !== null && !(n === "name" && (lw === "none" || EASE[lw])) ) { got[n] = w; took = true; break; }
      if (!took) return false;
    }
    for (const n of names) out[n].push(got[n] ?? defaults[n]);
  }
  for (const n of names) o[pre + n] = out[n].join(", ");
};
export const WAY = {
  __proto__: null,
  margin: sided("margin-*"), padding: sided("padding-*"), inset: sided("*"), "border-width": sided("border-*-width"), "border-style": sided("border-*-style"), "border-color": sided("border-*-color"),
  gap: both("row-gap", "column-gap"), overflow: both("overflow-x", "overflow-y"), "place-items": both("align-items", "justify-items"), "place-content": both("align-content", "justify-content"), "place-self": both("align-self", "justify-self"),
  "grid-gap": both("row-gap", "column-gap"), "grid-row-gap": (o, v) => { o["row-gap"] = v; }, "grid-column-gap": (o, v) => { o["column-gap"] = v; },
  border: border(SIDES), "border-top": border(["top"]), "border-right": border(["right"]), "border-bottom": border(["bottom"]), "border-left": border(["left"]),
  "border-radius": (o, v) => { const [h, w] = parts(v, "/").map((s) => four(parts(s))); if (!h || !h[0]) return false; ["top-left", "top-right", "bottom-right", "bottom-left"].forEach((c, i) => (o[`border-${c}-radius`] = w ? `${h[i]} ${w[i]}` : h[i])); },
  flex: (o, v) => {
    const lv = v.toLowerCase(); if (lv === "none") { o["flex-grow"] = "0"; o["flex-shrink"] = "0"; o["flex-basis"] = "auto"; return; } if (lv === "auto") { o["flex-grow"] = "1"; o["flex-shrink"] = "1"; o["flex-basis"] = "auto"; return; } if (lv === "initial") { o["flex-grow"] = "0"; o["flex-shrink"] = "1"; o["flex-basis"] = "auto"; return; }
    const w = parts(v), nums = w.filter((x) => /^[\d.]+$/.test(x)), rest = w.filter((x) => !/^[\d.]+$/.test(x)); if (!w.length || w.length > 3 || rest.length > 1 || nums.length > 2 + (rest.length ? 0 : 1)) return false;
    
    o["flex-grow"] = nums[0] ?? "1"; o["flex-shrink"] = nums[1] ?? "1"; o["flex-basis"] = rest[0] ?? (nums.length === 3 ? nums[2] : "0%");
  },
  "flex-flow": (o, v) => { for (const w of parts(v)) { if (VALUE["flex-direction"](w) !== null) o["flex-direction"] = w; else if (VALUE["flex-wrap"](w) !== null) o["flex-wrap"] = w; else return false; } },
  "grid-column": (o, v) => { const p = parts(v, "/"); if (p.length < 1 || p.length > 2) return false; o["grid-column-start"] = p[0]; o["grid-column-end"] = p[1] ?? "auto"; },
  "grid-row": (o, v) => { const p = parts(v, "/"); if (p.length < 1 || p.length > 2) return false; o["grid-row-start"] = p[0]; o["grid-row-end"] = p[1] ?? "auto"; },
  "grid-area": (o, v) => { const p = parts(v, "/"); if (p.length < 1 || p.length > 4) return false; o["grid-row-start"] = p[0]; o["grid-column-start"] = p[1] ?? "auto"; o["grid-row-end"] = p[2] ?? "auto"; o["grid-column-end"] = p[3] ?? "auto"; },
  "grid-template": (o, v) => { const p = parts(v, "/"); if (p.length !== 2) return false; o["grid-template-rows"] = p[0]; o["grid-template-columns"] = p[1]; },
  "text-decoration": (o, v) => {
    const lines = []; o["text-decoration-color"] = "currentcolor";
    for (const w of parts(v)) { const lw = w.toLowerCase(); if (LINES[lw]) lines.push(lw); else if (VALUE["text-decoration-style"](w) !== null) o["text-decoration-style"] = w; else if (lw === "none") continue; else if (color(w) !== null) o["text-decoration-color"] = w; else if (VALUE["text-decoration-thickness"](w) !== null) o["text-decoration-thickness"] = w; else return false; }
    o["text-decoration-line"] = lines.join(" ") || "none";
  },
  font: (o, v) => {
    
    const a = parts(v), at = a.findIndex((p) => { const size = p.split("/")[0]; return VALUE["font-size"](size) !== null && !/^[\d.]+$/.test(size); });
    if (at < 0 || at === a.length - 1) return false; const [size, lh] = a[at].split("/");
    o["font-style"] = "normal"; o["font-weight"] = "400"; o["font-size"] = size; o["line-height"] = lh ?? "normal"; o["font-family"] = a.slice(at + 1).join(" ");
    for (const p of a.slice(0, at)) { const lp = p.toLowerCase(); if (/^(italic|oblique)$/.test(lp)) o["font-style"] = lp; else if (/^(bold|bolder|lighter|\d+)$/.test(lp)) o["font-weight"] = lp; else if (!/^(normal|small-caps|(ultra-|extra-|semi-)?(condensed|expanded))$/.test(lp)) return false; }
  },
  
  background: (o, v) => {
    const layers = parts(v, ","), im = [], px = [], sz = [], rp = [], at = [], org = [], clp = []; let col = "transparent";
    for (let i = 0; i < layers.length; i++) {
      const [head, size] = parts(layers[i], "/"); let pic = "none", pos = [], rep = [], cut = size !== undefined ? parts(size) : [], szw = [], box = [], text = false;
      
      const after = []; for (const w of cut) { if (szw.length < 2 && (VALUE["background-size"](w) !== null) && !(szw.length === 1 && /^(cover|contain)$/i.test(szw[0]))) szw.push(w); else after.push(w); }
      for (const w of [...parts(head), ...after]) {
        const lw = w.toLowerCase();
        if (image(w) !== null && lw !== "none") pic = w; else if (lw === "none") pic = "none"; else if (REPEATS[lw]) rep.push(lw);
        else if (/^(left|right|top|bottom|center)$/.test(lw) || length(w) !== null) pos.push(w);
        else if (/^(scroll|fixed|local)$/.test(lw)) { if (lw !== "scroll") at.push(lw); }
        else if (/^(border|padding|content)-box$/.test(lw)) box.push(lw); else if (lw === "text") text = true;
        else if (i === layers.length - 1 && color(w) !== null) col = w; else return false;
      }
      im.push(pic); px.push(pos.join(" ") || "0% 0%"); sz.push(szw.join(" ") || "auto"); rp.push(rep.join(" ") || "repeat");
      
      org.push(box[0] ?? "padding-box");
      clp.push(text ? "text" : box[1] ?? box[0] ?? "border-box");
    }
    if (at.length) o["background-attachment"] = at.join(", "); o["background-origin"] = org.join(", "); o["background-clip"] = clp.join(", ");
    o["background-image"] = im.join(", "); o["background-position"] = px.join(", "); o["background-size"] = sz.join(", "); o["background-repeat"] = rp.join(", "); o["background-color"] = col;
  },
  "border-image": (o, v) => { const all = parts(parts(v, "/")[0]), src = all.find((w) => url(w) !== null), again = all.filter((w) => /^(stretch|repeat|round|space)$/i.test(w)), rest = all.filter((w) => w !== src && !again.includes(w)); if (!src) return false; o["border-image-source"] = src; o["border-image-slice"] = rest.join(" ") || "100%"; o["border-image-repeat"] = again.join(" ") || "stretch"; },
  "-webkit-backface-visibility": (o, v) => { o["backface-visibility"] = v; },
  "-webkit-backdrop-filter": (o, v) => { o["backdrop-filter"] = v; },
  "-webkit-text-stroke": (o, v) => { let wide = "0", col = "currentcolor"; for (const w of parts(v)) { if (isWidth(w)) wide = w; else if (color(w) !== null) col = w; else return false; } o["-webkit-text-stroke-width"] = wide; o["-webkit-text-stroke-color"] = col; },
  transition: timesOf(["property", "duration", "timing-function", "delay"], "transition-", { property: "all", duration: "0s", "timing-function": "ease", delay: "0s" }, ["timing-function", "property"]),
  animation: timesOf(["name", "duration", "timing-function", "delay", "iteration-count", "direction", "fill-mode", "play-state"], "animation-", { name: "none", duration: "0s", "timing-function": "ease", delay: "0s", "iteration-count": "1", direction: "normal", "fill-mode": "none", "play-state": "running" }, ["timing-function", "iteration-count", "direction", "fill-mode", "play-state", "name"]),
};


const SAID = new Map(), READ_MOST = 4096;



let anew = 0, left = null, leftAt = 0;
function kept(text, reads, ends) {
  let is = SAID.get(text);
  if (is === undefined) {
    if (anew++ !== 0 && ends?.()) return null;
    const was = owned; owned = false; is = { d: [], rules: [], keys: {}, lacks: [], owned }; reads(is); is.owned = owned; owned = was;
    if (SAID.size >= READ_MOST) SAID.clear(); SAID.set(text, is);
  }
  owned ||= is.owned; return is;
}

function read(d, out, lacks) {
  const at = d.indexOf(":"); if (at < 0) { if (d.trim()) lacks.push(d.trim()); return; }
  const key = d.slice(0, at).trim(), raw = d.slice(at + 1).trim(), said = /!\s*important$/i.test(raw) ? raw.replace(/!\s*important$/i, "").trim() : raw;
  if (key.startsWith("--")) { out.push(key, said); return; }
  const name = key.toLowerCase(); if (said !== raw) lacks.push("!important");
  if (!said || (!WAY[name] && !VALUE[name])) { lacks.push(name); return; }
  
  if (/\bvar\(/i.test(said)) { out.push(name, { late: said }); return; }
  const got = value(name, said);
  
  if (got === null && said.includes(HOLE)) { out.push(name, { late: said }); return; }
  if (got === null) lacks.push(`${name}: ${said}`); else { if ((got[0] === "filter" || got[0] === "backdrop-filter") && got[1].rest?.length > 0) lacks.push(`${got[0]}: ${got[1].rest.join(" ")}`); for (let i = 0; i < got.length; i += 2) { if (LOOSE.test(got[i]) && (got[i] === name || !idle(got[i + 1]))) lacks.push(got[i]); if (got[i] === "background-clip" && got[i + 1].includes?.(3)) lacks.push("background-clip: text"); const most = MOST[got[i]]; if (most !== undefined && Array.isArray(got[i + 1])) got[i + 1] = rowful(name, said, got[i + 1], most, lacks); } out.push(...got); }
}

const MOST = { __proto__: null, "box-shadow": SHADOWS_MOST, "text-shadow": SHADOWS_MOST, "background-image": LAYERS_MOST };
function rowful(name, said, list, most, lacks) {
  let k = 0; for (let real = 0; k < list.length; k++) if (list[k] !== "none" && ++real > most) break;
  if (k === list.length) return list;
  const texts = parts(said, ","), rest = []; for (let j = k; j < list.length; j++) if (list[j] !== "none") rest.push((texts[j] ?? "").trim());
  lacks.push(`${name}: ${rest.join(", ")}`); return list.slice(0, k);
}


export function value(name, said) {
  const lw = said.toLowerCase(), o = {}, got = [];
  if (WAY[name]) { if (WIDE[lw]) return covers(name).flatMap((k) => [k, WIDE[lw]]); if (WAY[name](o, said) === false) return null; } else o[name] = said;
  for (const k in o) { const text = o[k], w = WIDE[text.toLowerCase()] ?? VALUE[k]?.(text) ?? null; if (w === null || w !== w) return null; got.push(k, w); }
  return got;
}

const ANY = { __proto__: null, font: "0px a", transition: "0s", animation: "0s", "flex-flow": "row wrap", "grid-template": "0/0", "border-image": "url(a)" };
export function covers(name) { const o = {}; if (WAY[name]) WAY[name](o, ANY[name] ?? "0"); else o[name] = ""; return Object.keys(o); }




function selector(s) {
  const out = []; let by = "";
  for (const w of s.replace(/\s*([>+~])\s*/g, " $1 ").trim().split(/\s+/)) {
    
    if (w === ">") { if (out.length === 0) out.push({ own: 1, names: [], state: 0, by: "" }); by = ">"; continue; } if (w === "+" || w === "~") return null;
    const c = { own: 0, names: [], state: 0, by: out.length ? by || " " : "" }; by = "";
    for (const m of w.matchAll(/&|\.[-\w]+|::?[-\w]+|[^&.:]+/g)) { const t = m[0]; if (t === "&") c.own = 1; else if (t[0] === ".") c.names.push(t.slice(1)); else if (t === ":hover") c.state |= 1; else if (t === ":active") c.state |= 2; else if (/^::?(before|after)$/.test(t)) c.part = t.endsWith("before") ? 1 : 2; else if (t === "*") continue; else return null; }
    out.push(c);
  }
  return out.length && !by && out.every((c, i) => !c.part || i === out.length - 1) ? out.reverse() : null;
}

function query(s) {
  const lists = []; if (s.includes(HOLE)) return null;
  for (const one of parts(s.toLowerCase(), ",")) {
    const tests = []; let not = 0;
    for (const w of parts(one.replace(/\(/g, " (").trim())) {
      if (w === "and" || w === "screen" || w === "all" || w === "only") continue; if (w === "not") { not = 1; continue; } if (w === "print") { tests.push(["print", "is", 0, 0]); continue; }
      const m = /^\(\s*(.*?)\s*\)$/.exec(w); if (!m) return null;
      const r = /^([a-z-]+)\s*(<=|>=|<|>|=)\s*(\S+)$/.exec(m[1]) ?? /^(\S+)\s*(<=|>=|<|>|=)\s*([a-z-]+)$/.exec(m[1]), kv = m[1].split(":").map((x) => x.trim());
      let f, how, v;
      if (r) { const flip = length(r[1]) !== null || /^\d/.test(r[1]); f = flip ? r[3] : r[1]; v = flip ? r[1] : r[3]; how = flip ? { "<": ">", "<=": ">=", ">": "<", ">=": "<=", "=": "is" }[r[2]] : r[2] === "=" ? "is" : r[2]; }
      else { f = kv[0]; how = "is"; v = kv[1] ?? ""; const mm = /^(min|max)-(.*)$/.exec(f); if (mm) { how = mm[1]; f = mm[2]; } }
      const n = /^(width|height|aspect-ratio|resolution)$/.test(f) ? (f === "aspect-ratio" ? VALUE["aspect-ratio"](v) : f === "resolution" ? parseFloat(v) / (v.endsWith("dpi") ? 96 : 1) : length(v)) : v;
      if (n === null) return null;
      tests.push([f, how, n, not]); not = 0;
    }
    lists.push(tests);
  }
  return lists;
}




export function reads(text, digits, ends) {
  const go = left !== null && left.text === text ? left : null, shape = go?.shape ?? { d: [], rules: [], keys: {}, lacks: [] }, css = go?.css ?? (text.includes("/*") ? text.replace(/\/\*[^]*?\*\//g, " ") : text); owned = go !== null && go.owned; anew = 0;
  if (block(css, shape, shape, null, ends)) { left = { text, css: css.slice(leftAt), shape, owned }; return false; } if (go !== null) left = null;
  
  if (waits(shape.d) || shape.rules.some((r) => waits(r.says)) || Object.values(shape.keys).some((stops) => stops.some((stop) => waits(stop[1]))) || owned) shape.needs = true;
  
  
  if (text.includes(HOLE)) { let said = 0, met = 0; for (let i = text.indexOf(HOLE); i >= 0; i = text.indexOf(HOLE, i + 1)) said |= 1 << (text.charCodeAt(i + 1) - 48); const walk = (v) => { if (Array.isArray(v)) { if (v[0] === HOLE && typeof v[1] === "number") met |= 1 << v[1]; else for (const x of v) walk(x); } else if (v !== null && typeof v === "object") for (const k in v) walk(v[k]); }; walk(shape.d); walk(shape.rules); walk(shape.keys); if ((said & ~met) !== 0) return undefined; }
  return shape;
}
reads.mixes = mixes; reads.ramp = ramp; reads.covers = covers;
const waits = (d) => { for (let i = 1; i < d.length; i += 2) { const v = d[i]; if (v !== null && typeof v === "object" && !Array.isArray(v) && (v.late !== undefined || (d[i - 1] === MEDIA && waits(v.says)))) return true; } return false; };

export const parse = reads;

function block(css, into, top, under, ends) {
  return cuts(css, (from, to) => {
    const d = css.slice(from, to).trim(); if (!d) return false; const is = kept(d, (is) => read(d, is.d, is.lacks), ends); if (is === null) { leftAt = from; return true; }
    into.d.push(...is.d); top.lacks.push(...is.lacks); return false;
  }, (from, open, close, end) => {
    const nests = (into, top) => nest(css.slice(from, open).trim(), css.slice(open + 1, close), into, top, under); if (under !== null) { nests(into, top); return false; }
    const is = kept(css.slice(from, end), (is) => nests(is, is), ends); if (is === null) { leftAt = from; return true; }
    into.d.push(...is.d); top.rules.push(...is.rules); Object.assign(top.keys, is.keys); top.lacks.push(...is.lacks); if (is.blocks) (top.blocks ??= []).push(...is.blocks); return false;
  });
}
function nest(head, body, into, top, under) {
  const lh = head.toLowerCase();
  if (lh.startsWith("@keyframes")) {
    const name = head.slice(10).trim(), stops = [];
    for (const m of body.matchAll(/([^{}]+)\{([^}]*)\}/g)) {
      const shape = { d: [], rules: [], keys: {}, lacks: top.lacks }; block(m[2], shape, shape, null);
      for (const w of m[1].split(",")) { const t = w.trim().toLowerCase(), at = t === "from" ? 0 : t === "to" ? 1 : t.endsWith("%") ? parseFloat(t) / 100 : NaN; if (at >= 0 && at <= 1) stops.push([at, shape.d]); }
    }
    top.keys[name] = stops.sort((a, b) => a[0] - b[0]); return;
  }
  if (lh.startsWith("@media")) {
    const q = query(head.slice(6).trim()); if (!q) { top.lacks.push(head); return; }
    const shape = { d: [], rules: [], keys: top.keys, lacks: [] }; block(body, shape, shape, under);
    
    if (shape.lacks.length) (top.blocks ??= []).push({ q: [q], lacks: shape.lacks });
    if (shape.blocks) for (const b of shape.blocks) (top.blocks ??= []).push({ q: [...b.q, q], lacks: b.lacks });
    
    for (const r of shape.rules) top.rules.push({ ...r, q: r.q ? [...r.q, q] : [q] });
    if (shape.d.length) { if (under) top.rules.push({ sel: under, says: shape.d, q: [q] }); else into.d.push(MEDIA, { q, says: shape.d }); }
    return;
  }
  if (lh[0] === "@") { top.lacks.push(head.split(/\s/)[0]); return; }
  
  const sels = [];
  for (const s of parts(head, ",")) {
    const own = selector(s); if (!own || under?.some((u) => u[0].part)) { top.lacks.push(s.trim() + " { }"); continue; }
    if (!under) { sels.push(own); continue; }
    
    for (const u of under) { const last = own[own.length - 1]; if (last.own) sels.push([...own.slice(0, -1), { ...u[0], names: [...u[0].names, ...last.names], state: u[0].state | last.state, ...(last.part && { part: last.part }) }, ...u.slice(1)]); else sels.push([...own.slice(0, -1), { ...last, by: " " }, ...u]); }
  }
  if (!sels.length) return;
  const shape = { d: [], rules: [], keys: top.keys, lacks: top.lacks }; block(body, shape, top, sels);
  if (shape.d.length) top.rules.push({ sel: sels, says: shape.d });
}

;$run.rule=2;$module("boxes/reads.mjs",$m,{});
