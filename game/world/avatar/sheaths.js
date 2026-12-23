import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./sheaths.js";$run.rule=3;



import { clamp, mix, turned, turnRows } from "./forms.js";
import { cross, dot, len, norm, sub } from "../lib/vectors.mjs";
const BLADE = /\b(?:swords?|daggers?|knife|knives|katanas?|wakizashi|tanto|jian|sab(?:er|re)s?|cutlass(?:es)?|rapiers?|machetes?|blades?|sheath(?:e[ds]|s)?|scabbards?|tesak)\b/i, SHEATH = /\b(?:sheath(?:e[ds]|s)?|scabbards?|saya)\b/i, EAST = /\b(?:katanas?|wakizashi|tanto|saya|ninja\w*|samurai)\b/i, SHORT = /\b(?:daggers?|knife|knives|tanto|tesak)\b/i;
export const sheathedIn = (A) => BLADE.test(A.name), quivered = (A) => /\bquivers?\b/i.test(A.name);

export function endsIn(s) { if (s.to) return [s.at, s.to]; if (s.shape === "curve") return [s.points[0], s.points[s.points.length - 1]]; if (s.shape !== "box") return null; const k = s.size.indexOf(Math.max(...s.size)), R = turnRows(s.turn); return [1, -1].map((m) => s.at.map((v, e) => v + m * R[e][k] * s.size[k])); }

function lineOn(a, u, out, base) {
  const z = norm(sub(out, u.map((v) => v * dot(u, out)))), x = cross(u, z), turn = turned([0, 1, 2].map((i) => [x[i], u[i], z[i]]), null), up = (y) => a.map((v, k) => v + u[k] * y);
  return { up, turnedOn: (y, profile, o) => { const L = profile[profile.length - 1][1]; return { ...base, shape: "lathe", hard: true, size: undefined, points: undefined, ridges: undefined, turn, at: up(y), to: up(y + L), r: [profile[0][0], profile[profile.length - 1][0]], profile, ...o }; } };
}

export function sheathed(A, o, beside) {
  const long = (s) => { const e = endsIn(s); return e ? len(sub(e[0], e[1])) : 0; }, wide = (s) => (s.size ? [...s.size].sort((a, b) => a - b)[1] : Math.max(...[s.r].flat())), most = Math.max(...A.shapes.map(long)), is = (s) => long(s) > 0.72 * most && s.matter !== "glow" && (s.matter !== "metal" || SHEATH.test(A.name)) && wide(s) < 0.065, mains = A.shapes.filter(is); if (!mains.length || mains.length > 3) return null;
  const rest = A.shapes.filter((s) => !is(s)), spot = (s) => { const e = endsIn(s); return e ? e[0].map((v, k) => (v + e[1][k]) / 2) : s.at; }, off = (m, p) => { const [a, b] = endsIn(m), u = norm(sub(b, a)), d = sub(p, a), t = dot(d, u); return len(sub(d, u.map((v) => v * t))); }, own = mains.map(() => []); for (const s of rest) { const d = mains.map((m) => off(m, spot(s))); own[d.indexOf(Math.min(...d))].push(s); }
  const metal = rest.find((s) => s.matter === "metal")?.tone ?? o.metal(), east = EAST.test(A.name);
  return mains.flatMap((m, i) => {
     let [a, b] = endsIn(m).sort((p, q) => p[1] - q[1]); const L = long(m), past = (p, q) => Math.max(0, ...own[i].map((s) => dot(sub(spot(s), q), norm(sub(q, p))))); if (past(b, a) > past(a, b) + 0.02) [a, b] = [b, a];
    const bent = m.shape === "curve", r = [m.r ?? 0].flat(), [ra, rb] = m.size ? [wide(m), wide(m)] : sub(endsIn(m)[0], a).every((v) => Math.abs(v) < 1e-6) ? [r[0], r.at(-1)] : [r.at(-1), r[0]], near = bent ? (m.points[0] === b ? m.points[1] : m.points.at(-2)) : a, far = bent ? (m.points[0] === a ? m.points[1] : m.points.at(-2)) : b, u = norm(sub(b, near)), u0 = norm(sub(far, a)), mid = a.map((v, k) => (v + b[k]) / 2 + o.at[k]), out = A.on === "back" ? [0, 0, -1] : Math.hypot(mid[0], mid[2]) > 0.03 ? [mid[0], 0, mid[2]] : [0, 0, 1];
    const flat = bent ? (m.flat ?? 1) : east ? 0.66 : 0.5, w1 = bent ? rb : clamp(rb * 1.14, 0.015, 0.045), w0 = bent ? ra : Math.max(ra * 1.1, 0.66 * w1), at = (y) => mix(w0, w1, clamp(y / L, 0, 1)), base = { ...m, flat, sides: bent || east ? 0 : 4 }, up = lineOn(b, u, out, base), low = bent ? lineOn(a, u0, out, base) : lineOn(a, u, out, base), shapes = [], put = (s) => void shapes.push(s), told = own[i].map((s) => ({ s, t: dot(sub(spot(s), b), u), l: long(s), w: s.shape === "ring" ? s.r : wide(s) }));
     const bound = told.some((q) => q.t < -0.86 * L); if (bent) put(m); else { put(low.turnedOn(0, bound ? [[0.5 * w0, 0], [0.94 * w0, 0.4 * w0], [w1, L]] : [[0.9 * w0, 0], [w1, L]], { r: [w0, w1], till: 3 })); put(low.turnedOn(0, [[0.9 * w0, 0], [w1, L]], { r: [w0, w1], sides: 0, since: 4 })); }
    if (!bound) { const h = east ? 1.3 * w0 : clamp(0.13 * L, 0.03, 0.085), k = at(h); put(low.turnedOn(bent ? -w0 * 1.05 : -0.006, [[0.5 * w0, 0], [1.02 * w0, 0.5 * w0], [1.07 * k, h]], { tone: metal, matter: "metal", till: 3 })); }
    if (!told.some((q) => q.t > -0.07 && q.t < -0.003 && q.w < 2.4 * w1)) { const h = east ? 0.014 : clamp(0.09 * L, 0.022, 0.045), k = 1.08 * at(L - h); put(up.turnedOn(-h, [[k, 0], [1.1 * w1, h - 0.006], [1.2 * w1, h - 0.005], [1.2 * w1, h]], { tone: metal, matter: "metal", till: 3 })); }
    
    const grip = told.filter((q) => q.l > 0.045 && q.t > 0.02 && q.w < 0.034 && q.s.shape !== "box").sort((p, q) => q.l - p.l)[0], ball = told.find((q) => q.s.shape === "ball" && q.t > -0.02 && !(grip && q.t > 0.5 * grip.l)), guard = told.find((q) => q !== grip && q !== ball && q.t > -0.02 && q.t < 0.1 && (q.s.shape === "box" || q.s.shape === "ring" || (q.s.shape === "tube" && q.w > 1.1 * w1))), hilted = grip || told.some((q) => q !== ball && q !== guard && q.t > 0.03) || (!told.some((q) => q.t > -0.02) && !/\b(?:swords?|daggers?|sab(?:er|re)s?|cutlass|katanas?|knife)\b/i.test(A.name));
     const half = !guard ? 0 : guard.s.shape === "box" ? [0, 1, 2].map((k) => [Math.abs(dot(turnRows(guard.s.turn).map((row) => row[k]), u)), guard.s.size[k]]).sort((p, q) => q[0] - p[0])[0][1] : guard.s.shape === "tube" ? guard.l / 2 : guard.t, air = !guard ? 0 : clamp(guard.t - half, 0, 0.08), down = (s) => { const go = (p) => p.map((v, k) => v - u[k] * air); return { ...s, at: go(s.at), ...(s.to && { to: go(s.to) }), ...(s.points && { points: s.points.map(go) }) }; }; if (air > 0.002) for (const q of told) if (q.t > 0) { q.s = down(q.s); q.t -= air; }
    for (const q of told) {
      if (q === ball && !hilted) continue;
      if (q === guard && q.s.shape === "tube" && q.l < 0.09) {  const R = clamp(q.w * 1.2, 1.35 * w1, 0.05), c = Math.min(0.72 * R, 1.02 * w1), l = Math.max(q.l, 0.012), y = q.t - q.l / 2; put(up.turnedOn(y, [[0.96 * R, 0], [R, 0.003], [0.96 * R, 0.006], [c, 0.0065], [0.94 * c, l]], { tone: q.s.tone, matter: q.s.matter, flat: 0.85, sides: 0, till: 3 })); put({ ...q.s, since: 4 }); continue; }
      if (q === grip && q.s.shape !== "curve" && !q.s.ridges) { const [g0, g1] = endsIn(q.s).sort((p, e) => dot(sub(p, b), u) - dot(sub(e, b), u)), k = q.w; put(lineOn(g0, norm(sub(g1, g0)), out, q.s).turnedOn(0, hold(k, q.l), { flat: 0.8, sides: 0, till: 3 })); put({ ...q.s, since: 4 }); continue; }
      put(q.s);
    }
    if (!hilted) { const g = east ? (SHORT.test(A.name) ? 0.12 : 0.22) : SHORT.test(A.name) || L < 0.27 ? 0.095 : 0.135, k = clamp(0.62 * w1, 0.0105, 0.017), y = guard ? Math.max(0, guard.t) : 0, tone = ball?.s.tone ?? metal; if (!guard) put(up.turnedOn(0, east ? [[0.96 * 1.9 * w1, 0], [1.9 * w1, 0.003], [1.86 * w1, 0.006]] : [[2 * w1, 0], [2.1 * w1, 0.005], [1.9 * w1, 0.01]], { tone, matter: "metal", flat: east ? 0.85 : 0.3, sides: 0, till: 3 })); put(up.turnedOn(y, hold(k, g), { tone: beside(m.tone, 0.62), matter: "leather", flat: 0.8, sides: 0 })); put(up.turnedOn(y + g - 0.002, [[0.8 * k, 0], [1.35 * k, 0.008], [1.3 * k, 0.016], [0.6 * k, 0.022]], { tone, matter: "metal", flat: 0.85, sides: 0, till: 3 })); }
    return shapes;
  });
}

const hold = (k, l) => [[1.04 * k, 0], [0.88 * k, 0.2 * l], [k, 0.55 * l], [0.9 * k, 0.88 * l], [1.08 * k, l]];

export function quiverOf(A, beside) {
  const len9 = (s) => { const e = endsIn(s); return e ? len(sub(e[0], e[1])) : 0; }, m = A.shapes.reduce((a, b) => (len9(b) > len9(a) ? b : a)); if (!(len9(m) > 0.2) || !m.to) return null;
  const [a, b] = endsIn(m).sort((p, q) => p[1] - q[1]), r = [m.r].flat(), [ra, rb] = a === m.at ? [r[0], r.at(-1)] : [r.at(-1), r[0]], L = len9(m), u = norm(sub(b, a)), base = { ...m, flat: 0.8, sides: 0 }, line = lineOn(a, u, [0, 0, -1], base), up = (s) => dot(sub(s.at, a), u), dark = beside(m.tone, 0.62), rest = A.shapes.filter((s) => s !== m), rim = rest.find((s) => (s.shape === "ring" || (s.shape === "tube" && len9(s) < 0.05)) && Math.abs(up(s) - L) < 0.05), arrows = rest.filter((s) => s !== rim && (s.shape === "cone" || s.shape === "tube") && up(s) > L - 0.06);
  const shapes = [line.turnedOn(0, [[0.96 * ra, 0], [rb, L - 0.026]], { r: [ra, rb] }), line.turnedOn(-0.004, [[0.98 * ra, 0], [1.05 * ra, 0.045]], { tone: dark, till: 3 }), line.turnedOn(L - 0.03, [[1.05 * rb, 0], [1.1 * rb, 0.028], [0.96 * rb, 0.031], [0.9 * rb, 0.006]], { tone: rim?.tone ?? dark, matter: rim?.matter ?? m.matter, till: 3 })];
   if (arrows.length) {
    const wide = (s) => Math.max(...[s.r].flat()), by9 = arrows.slice().sort((p, q) => wide(p) - wide(q)), thin = by9[0], broad = by9.at(-1), high = clamp(Math.max(...arrows.map((s) => Math.max(up(s), up({ at: s.to })))) - L, 0.085, 0.15), R = turnRows(line.turnedOn(0, [[0, 0], [0, 1]], {}).turn), top = line.up(L), card = (yaw, A9, of) => ({ ...base, shape: "slab", size: undefined, to: undefined, r: undefined, points: undefined, flat: undefined, at: top, turn: turned(R, [0, yaw, 0]), thick: 0.0024, round: 0.001, runs: A9.map(([x, k]) => of(x * rb, high * k)) });
    const shaft = (x, h) => [x - 0.0026, -0.02, x + 0.0026, -0.02, x + 0.0026, h, x - 0.0026, h], vane = (x, h) => [x - 0.004, h - 0.058, x + 0.004, h - 0.058, x + 0.0135, h - 0.046, x + 0.0135, h - 0.014, x + 0.005, h - 0.006, x - 0.005, h - 0.006, x - 0.0135, h - 0.014, x - 0.0135, h - 0.046];
    for (const [yaw, A9] of [[14, [[-0.56, 0.9], [0.02, 1], [0.58, 0.82]]], [100, [[-0.4, 0.86], [0.42, 0.95]]]]) shapes.push({ ...card(yaw, A9, shaft), tone: wide(thin) < 0.011 && thin !== broad ? thin.tone : [168, 134, 92], matter: "wood", till: 3 }, { ...card(yaw, A9, vane), tone: broad.tone, matter: "cloth", till: 3 });
  }
   return [...shapes, ...rest.map((s) => (s === rim || arrows.includes(s) ? { ...s, since: 4 } : s))];
}

;$run.rule=2;$module("avatar/sheaths.js",$m,{});
