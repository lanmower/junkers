import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./grasp.js";$run.rule=3;
import { KNUCKLE } from "./knuckle.js";
import { FAT, FINGERS, TIPS } from "./fingers.js";
import { LIES } from "./loose.js";
import { back, by, formOf, twinOf } from "./forms.js";
import { clamp, mix, read } from "../hands/hand.js";
import { held, keysOf } from "../hands/poses.js";
const BONES = (() => { const o = [{ at: [-0.25, 0, 0], parent: -1 }, { at: [0, 0, 0], parent: 0 }]; for (const f of FINGERS) ["", "2", "3", "tip"].forEach((j, i) => { const [a, z, b] = j === "tip" ? TIPS[f] : KNUCKLE[f + j]; o.push({ at: [a, b, z], parent: i ? o.length - 1 : 1 }); }); return o; })();

const known = new Map();
export function handOf(fat) { let H = known.get(fat); if (H === undefined) { if (known.size > 15) known.clear(); known.set(fat, (H = read(BONES, 1, null, FAT[0].map((x, i) => mix(x, FAT[1][i], fat))))); } return H; }



const LEAST = 0.4, UP = [0, 0, 1];
export function closedOn(g) {
  const H = handOf(g.fat), B = back(g.R), way = g.way ?? UP, forms = g.kind === "hangs" ? null : g.shapes?.map((b) => formOf(b.m < 0 ? twinOf(b.s) : b.s)), ball = g.kind === "palm" ? g.d[0] / 2 : 0, c = ball ? by(g.R, g.mid) : g.c ? by(g.R, g.c) : [0, 0, 0], o = [0, 1, 2].map((k) => c[k] + g.at[k]);
  
  const told = (q) => [g.side * q[1], 0.07 - q[0], q[2]], handle = (q) => { const d = told(q).map((v, k) => v - o[k]), on = ball ? 0 : d[0] * way[0] + d[1] * way[1] + d[2] * way[2]; return Math.hypot(...d.map((v, k) => v - on * way[k])) - (ball || g.r); }, shaped = (q) => { const h = told(q), ks = g.k ?? 1, t = by(B, [0, 1, 2].map((k) => h[k] - g.at[k])).map((v) => v / ks); let d = Infinity; for (const f of forms) d = Math.min(d, f.d(t) * ks); return d; };
  const round = (thing) => held(H, (a, b, r) => { let d = Infinity; for (let k = 0; k <= 4; k++) d = Math.min(d, thing([0, 1, 2].map((i) => a[i] + ((b[i] - a[i]) * k) / 4)) - r); return d; }), shut = (L) => L.fingers.reduce((s, f) => s + f.num[0] + f.num[1], 0);
  let is = round(forms ? shaped : handle); if (forms && g.kind !== "tray" && g.kind !== "palm") { const bare = round(handle); if (shut(is) < LEAST * shut(bare)) is = bare; }
  return [...is.fingers.map((f) => clamp(f.num[0])), ...is.fingers.map((f) => clamp(f.num[1])), is.x];
}

let rows = null;
export function handRows() {
  if (rows !== null) return rows; const thin = handOf(0), full = handOf(1), o = [], A = Math.SQRT1_2, way = ([a, b, z], w = 0) => o.push(-A * (a + b), A * (b - a), -z, w), pad = (v) => o.push(v[0], v[1], v[2], v[3] ?? 0);
  way(thin.n, thin.fingers.reduce((s, c) => s + c.rest.reduce((x, y) => x + Math.max(0, y), 0) / c.fist.reduce((x, y) => x + y, 0), 0) / 4); thin.fingers.forEach((c, i) => { const d = full.fingers[i]; for (const j of [0, 1, 2]) way(c.hinge[j], c.rest[j]); pad([...c.fist, c.shut]); pad([...d.fist, d.shut]); }); pad(thin.fingers.map((c) => c.fan)); pad(full.fingers.map((c) => c.fan));
  for (const H of [thin, full]) for (const j of [0, 1, 2]) keysOf(H).forEach(([v, a], m) => way(m < 2 ? LIES[m][j] : j === 0 ? v : H.thumb.hinge[j].map((h) => h * a[j - 1])));
  return (rows = new Float32Array(o));
}

;$run.rule=2;$module("avatar/grasp.js",$m,{});
